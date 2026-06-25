import mongoose from "mongoose";
import path from "path";
import DataUriParser from "datauri/parser.js";

import cloudinary from "../config/cloudinary.js";
import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import SubscriptionModel from "../models/Subscription.model.js";
import { PLAN_ITEM_LIMITS } from "../config/planLimits.js";
import slugify from "slugify";
import {
  ItemModel,
  Clothing,
  Grocery,
  Electronics,
  Furniture,
  Footwear,
} from "../models/Item.model.js";
import { features } from "process";

const parser = new DataUriParser();

const finalizeGroceryImages = async (variants, shopId) => {
  const finalizedVariants = [];

  for (const v of variants) {
    let finalizedImages = [];

    if (v.ImageType === "Upload_Image") {
      for (const img of v.images || []) {
        if (!img.public_id?.startsWith("temp/")) continue;

        const newPublicId = img.public_id.replace(
          "temp/items/grocery",
          `items/grocery/${shopId}`,
        );

        const result = await cloudinary.uploader.rename(
          img.public_id,
          newPublicId,
        );

        finalizedImages.push({
          url: result.secure_url,
          public_id: result.public_id,
        });
      }
    }

    finalizedVariants.push({
      ...v,
      images: finalizedImages,
    });
  }

  return finalizedVariants;
};
// 🔥 Promote temp images → permanent (same infra as grocery)

export const finalizeClothingImages = async (sizes, shopId) => {
  for (const size of sizes) {
    for (const img of size.images || []) {
      if (!img.public_id.startsWith("temp/")) continue;

      // rename only temp images
      const newId = img.public_id.replace(
        "temp/items/clothing",
        `items/${shopId}/clothing`,
      );

      if (newId === img.public_id) continue;

      const res = await cloudinary.uploader.rename(img.public_id, newId);

      img.public_id = res.public_id;
      img.url = res.secure_url;
    }
  }

  return sizes;
};
export const finalizeFootwearImages = async (variants, shopId) => {
  if (!Array.isArray(variants)) return variants;

  for (const size of variants) {
    // 🛑 HARD GUARD — THIS WAS MISSING
    if (!Array.isArray(size.colors) || size.colors.length === 0) {
      continue;
    }

    for (const color of size.colors) {
      if (!Array.isArray(color.images) || color.images.length === 0) {
        continue;
      }

      const finalizedImages = [];

      for (const img of color.images) {
        // ✅ Already finalized
        if (!img?.public_id?.startsWith("temp/items/footwear/")) {
          finalizedImages.push(img);
          continue;
        }

        const newPublicId = img.public_id.replace(
          "temp/items/footwear",
          `shops/${shopId}/footwear/items`,
        );

        try {
          await cloudinary.uploader.rename(img.public_id, newPublicId);
        } catch (err) {
          // ⚠️ Temp image already removed by cron
          if (err.http_code === 404) {
            finalizedImages.push({
              url: img.url.replace(
                "temp/items/footwear",
                `shops/${shopId}/footwear/items`,
              ),
              public_id: newPublicId,
            });
            continue;
          }
          throw err;
        }

        finalizedImages.push({
          url: img.url.replace(
            "temp/items/footwear",
            `shops/${shopId}/footwear/items`,
          ),
          public_id: newPublicId,
        });
      }

      color.images = finalizedImages;
    }
  }

  return variants;
};

export const finalizeElectricalImages = async (variants, shopId) => {
  const finalizedVariants = [];

  for (const v of variants) {
    let finalizedImages = [];

    // ================= UPLOAD MODE =================
    if (v.ImageType === "Upload_Image") {
      for (const img of v.images || []) {
        // already permanent
        if (!img.public_id?.startsWith("temp/")) {
          finalizedImages.push(img);
          continue;
        }

        // promote temp → permanent
        const newPublicId = img.public_id.replace(
          "temp/items/electronics",
          `items/electronics/${shopId}`,
        );

        const result = await cloudinary.uploader.rename(
          img.public_id,
          newPublicId,
        );

        finalizedImages.push({
          url: result.secure_url,
          public_id: result.public_id,
        });
      }
    }

    // ================= PASTE MODE =================
    if (v.ImageType === "Paste_Image_Address") {
      for (const url of v.ImageAddress || []) {
        if (!url) continue;

        // normalize pasted URL into image object
        finalizedImages.push({
          url,
          public_id: `external/${shopId}/${Buffer.from(url).toString("base64")}`,
        });
      }
    }

    // 🛑 HARD SAFETY
    if (finalizedImages.length === 0) {
      throw new Error(
        `Electronics SKU ${v.sku}: image finalization resulted in 0 images`,
      );
    }

    finalizedVariants.push({
      ...v,
      images: finalizedImages,
    });
  }

  return finalizedVariants;
};

const normalizeSize = (raw, context = "size") => {
  if (raw === null || raw === undefined) return null;

  if (typeof raw === "string") {
    const v = raw.trim();
    return v.length ? v : null;
  }

  if (typeof raw === "number") {
    return raw.toString();
  }

  if (typeof raw === "object") {
    if (raw.value !== undefined) return raw.value.toString();
    if (raw.label !== undefined) return raw.label.toString().trim();
  }

  throw new Error(`Invalid ${context} value`);
};

// ======================================================
// ✅ CREATE ITEM CONTROLLER — Updated for Grocery Variants
// ======================================================
export const CreateItem = async (req, res) => {
  try {
    const {
      itemName,
      description,
      price,
      offerPrice,
      gst,
      gstType,
      showItem,
      shopUsername,
      image,
      ImageType,
      ImageAddress,
      IconLink,
      parentCategory,
      subCategory,
      productType,
      clothing,
      grocery,
      electronics,
      furniture,
      gender,

      footwear,

      // 🆕 Product Codes
      sku,
      barcode,
      hsnCode,

      // 🆕 SEO / Meta fields
      metaTitle,
      metaDescription,
      metaKeywords,
      tags,
      slug,
    } = req.body || {};

    const userId = req.user.id;
    // ✅ Required fields
    if (!itemName || !description || !productType) {
      return res.status(400).json({
        success: false,
        message: "itemName, description, and productType are required!",
      });
    }

    // ✅ Validate shop
    const shop = await ShopModel.findOne({ userId, shopUsername });
    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found!",
      });
    }

    // ✅ Convert category names → ObjectIds (if passed as string)
    let parentCategoryId = parentCategory;
    let subCategoryId = subCategory;

    if (parentCategory && !mongoose.Types.ObjectId.isValid(parentCategory)) {
      const parentDoc = await CategoryModel.findOne({
        shopId: shop._id,
        categoryName: parentCategory,
      });
      if (parentDoc) parentCategoryId = parentDoc._id;
    }
    if (subCategory && !mongoose.Types.ObjectId.isValid(subCategory)) {
      const subDoc = await CategoryModel.findOne({
        shopId: shop._id,
        categoryName: subCategory,
      });
      if (subDoc) subCategoryId = subDoc._id;
    }

    // ✅ Subscription validation
    const activeSub = await SubscriptionModel.findOne({
      userId,
      status: "active",
    });
    if (!activeSub) {
      return res.status(403).json({
        success: false,
        message: "No active subscription. Please subscribe first!",
      });
    }

    if (activeSub.planName !== "Free Plan" && activeSub.endDate < new Date()) {
      return res.status(403).json({
        success: false,
        message: "Your subscription expired. Please renew!",
      });
    }

    // ✅ Plan limit check
    const maxItems = PLAN_ITEM_LIMITS[activeSub.planName] || 0;
    const currentItemCount = await ItemModel.countDocuments({
      shopId: shop._id,
    });

    if (currentItemCount >= maxItems) {
      return res.status(403).json({
        success: false,
        message: `Your ${activeSub.planName} allows only ${maxItems} items.`,
      });
    }

    // ✅ Generate slug (auto-unique)
    let baseSlug = slug
      ? slugify(slug, { lower: true, strict: true })
      : slugify(itemName, { lower: true, strict: true });

    let finalSlug = baseSlug;
    let counter = 1;

    while (
      await ItemModel.findOne({
        shopId: shop._id,
        slug: finalSlug,
      })
    ) {
      finalSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    // ✅ Discount (for simple or variant-less products)
    let discount = 0;
    if (
      price &&
      offerPrice &&
      productType !== "Clothing" &&
      productType !== "Grocery"
    ) {
      discount = Math.round(((price - offerPrice) / price) * 100);
    }

    // ✅ Base payload
    const basePayload = {
      userId,
      shopId: shop._id,
      shopUsername: shop.shopUsername,
      parentCategory: parentCategoryId || null,
      subCategory: subCategoryId || null,
      itemName,
      description,
      productType,
      price,
      offerPrice,
      gst,
      gstType,
      discount,
      showItem,
      gender,
      sku,
      barcode,
      hsnCode,
      metaTitle,
      metaDescription,
      metaKeywords,
      tags,
      slug: finalSlug,
    };

    let item;

    // ✅ Product-type-specific creation
    switch (productType) {
      // ---------------- GROCERY ----------------
      // case "Grocery": {
      //   if (
      //     !grocery?.variants ||
      //     !Array.isArray(grocery.variants) ||
      //     grocery.variants.length === 0
      //   ) {
      //     return res.status(400).json({
      //       success: false,
      //       message: "Grocery variants are required (e.g. 500g, 1kg, etc.)",
      //     });
      //   }

      //   const variants = grocery.variants.map((v, index) => {
      //     // 🛑 HARD validation (fail fast)
      //     if (!v.label || !v.qty || !v.unit || !v.price) {
      //       throw new Error(
      //         `Invalid grocery variant at index ${index}. label, qty, unit, price required`
      //       );
      //     }

      //     return {
      //       label: v.label.trim(),
      //       qty: Number(v.qty),
      //       unit: v.unit,

      //       // 💰 Pricing
      //       price: Number(v.price),
      //       offerPrice: v.offerPrice ? Number(v.offerPrice) : null,
      //       discount:
      //         v.price && v.offerPrice && v.offerPrice < v.price
      //           ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
      //           : 0,
      //       gst: v.gst ? Number(v.gst) : 0,
      //       gstType: v.gstType || "exclusive",
      //       stock: v.stock ? Number(v.stock) : 0,

      //       // 🔢 Codes
      //       sku: v.sku || null,
      //       barcode: v.barcode || null,
      //       productLabel:v.productLabel || 'None',
      //       // 🖼️ IMAGE HANDLING (NEW – REQUIRED)
      //       ImageType: v.ImageType || "Upload_Image",

      //       // ✅ MULTIPLE pasted URLs
      //       ImageAddress: Array.isArray(v.ImageAddress)
      //         ? v.ImageAddress.filter(Boolean)
      //         : [],

      //       // ✅ MULTIPLE uploaded images
      //       images: Array.isArray(v.images)
      //         ? v.images.map(img => ({
      //             url: img.url,
      //             public_id: img.public_id,
      //           }))
      //         : [],

      //               outOfStock:v.outOfStock,
      //     };
      //   });
      // // 🔥 Promote temp images → permanent
      // const finalizedVariants = await finalizeGroceryImages(
      //   variants,
      //   shop._id
      // );

      // item = await Grocery.create({
      //   ...basePayload,

      //   // 🚫 no item-level image fields
      //   image: undefined,
      //   ImageType: undefined,
      //   ImageAddress: undefined,
      //   IconLink: undefined,

      //   variants: finalizedVariants,

      //   brand: grocery.brand || "",
      //   organic: Boolean(grocery.organic),
      //   expiryDate: grocery.expiryDate || null,
      //   manufactureDate: grocery.manufactureDate || null,

      //   outOfStock: finalizedVariants.every(v => v.stock <= 0),
      // });

      //   break;
      // }
      case "Grocery": {
        if (
          !grocery?.variants ||
          !Array.isArray(grocery.variants) ||
          grocery.variants.length === 0
        ) {
          return res.status(400).json({
            success: false,
            message: "Grocery variants are required (e.g. 500g, 1kg, etc.)",
          });
        }

        const variants = grocery.variants.map((v, index) => {
          // 🛑 HARD validation
          if (!v.label || !v.qty || !v.unit || !v.price) {
            throw new Error(
              `Invalid grocery variant at index ${index}. label, qty, unit, price required`,
            );
          }

          // 🚨 DELIVERY VALIDATION (NEW)
          if (v.freeDelivery && v.deliveryCharge > 0) {
            throw new Error(
              `Variant ${index}: Cannot have deliveryCharge when freeDelivery is enabled`,
            );
          }

          return {
            label: v.label.trim(),
            qty: Number(v.qty),
            unit: v.unit,

            // 💰 Pricing
            price: Number(v.price),
            offerPrice: v.offerPrice ? Number(v.offerPrice) : null,
            discount:
              v.price && v.offerPrice && v.offerPrice < v.price
                ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
                : 0,
            gst: v.gst ? Number(v.gst) : 0,
            gstType: v.gstType || "exclusive",
            stock: v.stock ? Number(v.stock) : 0,

            // 🔢 Codes
            sku: v.sku || null,
            barcode: v.barcode || null,
            productLabel: v.productLabel || "None",

            // 🖼️ Images
            ImageType: v.ImageType || "Upload_Image",

            ImageAddress: Array.isArray(v.ImageAddress)
              ? v.ImageAddress.filter(Boolean)
              : [],

            images: Array.isArray(v.images)
              ? v.images.map((img) => ({
                  url: img.url,
                  public_id: img.public_id,
                }))
              : [],

            outOfStock: Boolean(v.outOfStock),

            // 🚚 DELIVERY (NEW FEATURE)
            deliveryType: ["default", "free", "custom"].includes(v.deliveryType)
              ? v.deliveryType
              : "default",
            deliveryCharge:
              v.deliveryType === "custom" ? Number(v.deliveryCharge) || 0 : 0,

            deliveryNote: v.deliveryNote?.trim() || "",
          };
        });

        // 🔥 Promote temp images → permanent
        const finalizedVariants = await finalizeGroceryImages(
          variants,
          shop._id,
        );

        item = await Grocery.create({
          ...basePayload,

          // 🚫 remove item-level image junk
          image: undefined,
          ImageType: undefined,
          ImageAddress: undefined,
          IconLink: undefined,

          variants: finalizedVariants,

          brand: grocery.brand || "",
          organic: Boolean(grocery.organic),
          expiryDate: grocery.expiryDate || null,
          manufactureDate: grocery.manufactureDate || null,

          // 🔥 Global stock logic
          outOfStock: finalizedVariants.every((v) => v.stock <= 0),
        });

        break;
      }
      // ---------------- CLOTHING ----------------
      case "Clothing": {
        const rawSizes = clothing?.sizes || req.body.sizes;

        if (!Array.isArray(rawSizes) || rawSizes.length === 0) {
          return res.status(400).json({
            success: false,
            message: "At least one clothing size variant is required",
          });
        }

        // 🛑 HARD VALIDATION + NORMALIZATION
        const variants = rawSizes.map((s, index) => {
          if (!s.size) {
            throw new Error(`Clothing variant ${index}: size is required`);
          }

          if (!s.price && !s.offerPrice) {
            throw new Error(
              `Clothing variant ${index}: price or offerPrice is required`,
            );
          }

          const price = s.price ? Number(s.price) : null;
          const offerPrice = s.offerPrice ? Number(s.offerPrice) : null;

          const normalizedSize = normalizeSize(
            s.size,
            `Clothing size at index ${index}`,
          );
          if (!normalizedSize) {
            throw new Error(`Clothing variant ${index}: size is required`);
          }

          return {
            // 🔹 Identity
            size: normalizedSize,
            brand: s.brand?.trim() || "",
            // 🔹 Pricing
            price,
            offerPrice,
            discount:
              price && offerPrice && offerPrice < price
                ? Math.round(((price - offerPrice) / price) * 100)
                : 0,

            gst: Number(s.gst) || 0,
            gstType: s.gstType || "exclusive",

            // 🔹 Inventory
            stock: Number(s.stock) || 0,

            // 🔹 Codes
            sku: s.sku || null,
            barcode: s.barcode || null,
            productLabel: s.productLabel || "",

            // 🔹 Image Handling (MATCHES GROCERY)
            ImageType: s.ImageType || "Upload_Image",

            ImageAddress: Array.isArray(s.ImageAddress)
              ? s.ImageAddress.filter(Boolean)
              : [],

            images: Array.isArray(s.images)
              ? s.images.map((img) => ({
                  url: img.url,
                  public_id: img.public_id,
                }))
              : [],

            outOfStock: s.outOfStock,
            
            // 🚚 DELIVERY (NEW FEATURE)
            deliveryType: ["default", "free", "custom"].includes(s.deliveryType)
              ? s.deliveryType
              : "default",
            deliveryCharge:
              s.deliveryType === "custom" ? Number(s.deliveryCharge) || 0 : 0,

            deliveryNote: s.deliveryNote?.trim() || "",
          };
        });

        // 🔥 Promote temp images → permanent
        const finalizedVariants = await finalizeClothingImages(
          variants,
          shop._id,
        );

        item = await Clothing.create({
          ...basePayload,
          sizes: finalizedVariants,

          outOfStock: finalizedVariants.every((v) => v.stock <= 0),
        });

        break;
      }

      // ---------------- FOOTWEAR ----------------
      case "Footwear": {
        if (
          !footwear?.variants ||
          !Array.isArray(footwear.variants) ||
          footwear.variants.length === 0
        ) {
          return res.status(400).json({
            success: false,
            message: "At least one footwear size variant is required",
          });
        }

        let totalStock = 0;

        const sizeVariants = [];

        for (let i = 0; i < footwear.variants.length; i++) {
          const sizeBlock = footwear.variants[i];

          const normalizedSize = normalizeSize(
            sizeBlock.size,
            `Footwear size at index ${i}`,
          );

          if (!normalizedSize) {
            throw new Error(`Footwear size variant ${i}: size is required`);
          }

          if (
            !Array.isArray(sizeBlock.colors) ||
            sizeBlock.colors.length === 0
          ) {
            throw new Error(
              `Footwear size ${normalizedSize}: at least one color is required`,
            );
          }

          const colors = [];

          for (let j = 0; j < sizeBlock.colors.length; j++) {
            const c = sizeBlock.colors[j];

            if (!c.colorName || !c.price || c.stock === undefined) {
              throw new Error(
                `Footwear size ${normalizedSize}, color ${j}: colorName, price, stock required`,
              );
            }

            // if (!Array.isArray(c.images) || c.images.length === 0) {
            //   throw new Error(
            //     `Footwear size ${normalizedSize}, color ${c.colorName}: at least one image required`
            //   );
            // }
            const hasUploadImages =
              Array.isArray(c.images) && c.images.length > 0;

            const hasPasteImages =
              Array.isArray(c.ImageAddress) && c.ImageAddress.length > 0;

            if (!hasUploadImages && !hasPasteImages) {
              throw new Error(
                `Footwear size ${normalizedSize}, color ${c.colorName}: at least one image required`,
              );
            }

            // const finalizedImages = await finalizeFootwearImages(c.images, shop._id);
            let finalizedImages = [];

            if (Array.isArray(c.images) && c.images.length > 0) {
              finalizedImages = await finalizeFootwearImages(
                c.images,
                shop._id,
              );
            }

            const price = Number(c.price);
            const offerPrice = c.offerPrice ? Number(c.offerPrice) : null;

            colors.push({
              colorName: c.colorName.trim(),
              colorCode: c.colorCode || "",

              price,
              offerPrice,
              discount:
                price && offerPrice && offerPrice < price
                  ? Math.round(((price - offerPrice) / price) * 100)
                  : 0,

              stock: Number(c.stock),
              gst: Number(c.gst) || 0,
              gstType: c.gstType || "exclusive",

              sku: c.sku || null,
              barcode: c.barcode || null,
              productLabel: c.productLabel || "none",

              ImageType: c.ImageType || "Upload_Image",
              ImageAddress: Array.isArray(c.ImageAddress)
                ? c.ImageAddress.filter(Boolean)
                : [],

              images: finalizedImages,

              outOfStock: Boolean(c.outOfStock),
              
            // 🚚 DELIVERY (NEW FEATURE)
            deliveryType: ["default", "free", "custom"].includes(c.deliveryType)
              ? c.deliveryType
              : "default",
            deliveryCharge:
              c.deliveryType === "custom" ? Number(c.deliveryCharge) || 0 : 0,

            deliveryNote: c.deliveryNote?.trim() || "",
            });

            totalStock += Number(c.stock);
          }

          sizeVariants.push({
            size: normalizedSize,
            skuBase: `${itemName}-${normalizedSize}`
              .toUpperCase()
              .replace(/\s+/g, "-")
              .replace(/[^A-Z0-9-]/g, ""),
            colors,
          });
        }

        item = await Footwear.create({
          ...basePayload,
          footwearVariants: sizeVariants,
          totalStock,
          outOfStock: totalStock === 0,
        });

        break;
      }

      // ---------------- ELECTRONICS ----------------
      case "Electronics": {
        if (
          !electronics?.variants ||
          !Array.isArray(electronics.variants) ||
          electronics.variants.length === 0
        ) {
          return res.status(400).json({
            success: false,
            message: "At least one electronics variant is required!",
          });
        }

        // 🔥 FINALIZE IMAGES ONCE
        const finalizedVariants = await finalizeElectricalImages(
          electronics.variants,
          shop._id,
        );

        let totalStock = 0;
        const variants = [];

        for (let i = 0; i < finalizedVariants.length; i++) {
          const v = finalizedVariants[i];

          // 🛑 HARD VALIDATION (POST-FINALIZATION)
          if (!v.brand || !v.model) {
            throw new Error(
              `Electronics variant ${i}: brand and model are required!`,
            );
          }

          if (!v.price) {
            throw new Error(
              `Electronics ${v.brand} ${v.model}: price is required!`,
            );
          }

          if (!v.sku) {
            throw new Error(
              `Electronics ${v.brand} ${v.model}: SKU is required!`,
            );
          }

          if (!Array.isArray(v.images) || v.images.length === 0) {
            throw new Error(
              `Electronics SKU ${v.sku}: at least one image is required!`,
            );
          }

          const price = Number(v.price);
          const offerPrice = v.offerPrice ? Number(v.offerPrice) : null;
          const stock = Number(v.stock) || 0;

          variants.push({
            // 🔹 DOMAIN
            brand: v.brand.trim(),
            model: v.model.trim(),
            colorName: v.colorName || "",
            colorCode: v.colorCode || "#000000",
            warranty: v.warranty || "",

            features: Array.isArray(v.features) ? v.features : [],

            // 🔹 PRICING
            price,
            offerPrice,
            discount:
              price && offerPrice && offerPrice < price
                ? Math.round(((price - offerPrice) / price) * 100)
                : 0,

            // 🔹 TAX
            gst: Number(v.gst) || 0,
            gstType: v.gstType || "exclusive",

            // 🔹 INVENTORY
            stock,
            outOfStock: stock <= 0,
            _lastStock: stock > 0 ? stock : null,

            // 🔹 IDENTIFIERS
            skuMode: v.skuMode || "auto",
            sku: v.sku.toUpperCase(),
            barcode: v.barcode || null,

            // 🔹 UI
            productLabel: v.productLabel || "none",

            // 🔹 IMAGES (CORRECT)
            ImageType: v.ImageType || "Upload_Image",
            ImageAddress: Array.isArray(v.ImageAddress)
              ? v.ImageAddress.filter(Boolean)
              : [],
            images: v.images,
            
            // 🚚 DELIVERY (NEW FEATURE)
            deliveryType: ["default", "free", "custom"].includes(v.deliveryType)
              ? v.deliveryType
              : "default",
            deliveryCharge:
              v.deliveryType === "custom" ? Number(v.deliveryCharge) || 0 : 0,

            deliveryNote: v.deliveryNote?.trim() || "",
          });

          totalStock += stock;
        }

        item = await Electronics.create({
          ...basePayload,
          electronicsVariants: variants,
          totalStock,
          outOfStock: totalStock === 0,
        });

        break;
      }

      // ---------------- FURNITURE ----------------
      case "Furniture": {
        if (!furniture?.material || !furniture?.dimensions) {
          return res.status(400).json({
            success: false,
            message: "Furniture must include material and dimensions!",
          });
        }

        item = await Furniture.create({
          ...basePayload,
          ...furniture,
          outOfStock: furniture.stock <= 0,
        });
        break;
      }

      // ---------------- DEFAULT ----------------
      default: {
        item = await ItemModel.create({
          ...basePayload,
          outOfStock: price && price > 0 ? false : true,
        });
        break;
      }
    }

    return res.status(201).json({
      success: true,
      message: "Item created successfully!",
      item,
    });
  } catch (err) {
    console.error("CreateItem Error:", err);

    // 🧹 CLEANUP TEMP IMAGES ON FAILURE
    try {
      const variants = req.body?.grocery?.variants || [];

      for (const v of variants) {
        for (const img of v.images || []) {
          if (img.public_id?.startsWith("temp/")) {
            await cloudinary.uploader.destroy(img.public_id);
          }
        }
      }
    } catch (cleanupErr) {
      console.error("Temp image cleanup failed:", cleanupErr.message);
    }

    return res.status(500).json({
      success: false,
      message: "Server Error",
      error: err.message,
    });
  }
};

export const GetItemByShop = async (req, res) => {
  try {
    const { shopUsername } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const shop = await ShopModel.findOne({ shopUsername, userId });
    if (!shop)
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });

    const activeSub = await SubscriptionModel.findOne({
      userId,
      status: "active",
    });
    if (!activeSub) {
      return res
        .status(403)
        .json({ success: false, message: "Subscribe to view items" });
    }
    if (activeSub.planName !== "Free Plan" && activeSub.endDate < new Date()) {
      return res
        .status(403)
        .json({ success: false, message: "Subscription expired" });
    }

    const items = await ItemModel.find({ shopId: shop._id });
    res.json({
      success: true,
      data: items,
      usage: items.length,
      limit: PLAN_ITEM_LIMITS[activeSub.planName] || 0,
      planName: activeSub.planName,
    });
  } catch (err) {
    console.error("GetItemByShop Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
export const GetItemBySlug = async (req, res) => {
  try {
    const { slug, shopId } = req.params;
    if (!slug) {
      return res.status(400).json({
        success: false,
        message: "Slug is required!",
      });
    }

    // Make sure shopId is valid (24-char hex string)
    const isValidShopId = shopId && /^[a-f\d]{24}$/i.test(shopId);

    const collections = [ItemModel, Clothing, Grocery, Electronics, Furniture];

    const results = await Promise.all(
      collections.map((col) =>
        isValidShopId ? col.findOne({ slug, shopId }) : col.findOne({ slug }),
      ),
    );

    const item = results.find((i) => i !== null);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    const categoryIds = [item.parentCategory, item.subCategory].filter(Boolean);
    const categories = await CategoryModel.find({ _id: { $in: categoryIds } });

    const parentCategoryName =
      categories.find((c) => c._id.equals(item.parentCategory))?.categoryName ||
      "";
    const subCategoryName =
      categories.find((c) => c._id.equals(item.subCategory))?.categoryName ||
      "";

    const itemData = item.toObject();
    itemData.parentCategoryName = parentCategoryName;
    itemData.subCategoryName = subCategoryName;

    return res.status(200).json({
      success: true,
      item: itemData,
    });
  } catch (err) {
    console.error("GetItemBySlug Error:", err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};
export const SearchProducts = async (req, res) => {
  try {
    const { shopUsername } = req.params;
    const q = req.query.q?.trim();

    if (!shopUsername) {
      return res.status(400).json({
        success: false,
        message: "Shop username is required",
      });
    }

    const shop = await ShopModel.findOne({ shopUsername })
      .select("_id");

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    // Show popular products when search is empty
    if (!q) {
      const popularItems = await ItemModel.find({
        shopId: shop._id,
      })
        .sort({ createdAt: -1 })
        .limit(10);

      return res.status(200).json({
        success: true,
        items: popularItems,
        suggestions: [],
      });
    }

    const regex = new RegExp(
      q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      "i"
    );

    const collections = [
      ItemModel,
      Grocery,
      Clothing,
      Electronics,
      Furniture,
    ];

    const results = await Promise.all(
      collections.map((Model) =>
        Model.find({
          shopId: shop._id,
          $or: [
            { itemName: regex },
            { productName: regex },
            { slug: regex },
            { description: regex },
            { brand: regex },
            { sku: regex },
          ],
        })
         .select(`
  _id
  shopUsername
  itemName
  productName
  slug
  image
  images
  ImageType
  ImageAddress
  itemImages
  offerPrice
  price
  productType
  parentCategory
  subCategory
  variants
  sizes
  footwearVariants
  electronicsVariants
`)
          .limit(20)
          .lean()
      )
    );

    let items = results.flat();

    // Remove duplicates
    items = Array.from(
      new Map(
        items.map((item) => [
          item._id.toString(),
          item,
        ])
      ).values()
    );

    // Rank results
    items.sort((a, b) => {
      const aName = (
        a.itemName ||
        a.productName ||
        ""
      ).toLowerCase();

      const bName = (
        b.itemName ||
        b.productName ||
        ""
      ).toLowerCase();

      const search = q.toLowerCase();

      const aExact = aName.startsWith(search);
      const bExact = bName.startsWith(search);

      if (aExact && !bExact) return -1;
      if (!aExact && bExact) return 1;

      return aName.localeCompare(bName);
    });

    const suggestions = items
      .slice(0, 8)
      .map(
        (item) =>
          item.itemName ||
          item.productName
      );

    return res.status(200).json({
      success: true,
      count: items.length,
      suggestions,
      items,
    });
  } catch (error) {
    console.error("SearchProducts Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
async function deleteRemovedClothingImages(oldSizes, newSizes) {
  const oldIds = [];
  const newIds = [];

  oldSizes.forEach((s) =>
    s.images?.forEach((i) => i.public_id && oldIds.push(i.public_id)),
  );

  newSizes.forEach((s) =>
    s.images?.forEach((i) => i.public_id && newIds.push(i.public_id)),
  );

  const toDelete = oldIds.filter((id) => !newIds.includes(id));

  await Promise.allSettled(
    toDelete.map((id) => cloudinary.uploader.destroy(id)),
  );
}

export const UpdateItemById = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      itemName,
      description,
      price,
      offerPrice,
      gst,
      gstType,
      showItem,
      shopUsername,
      parentCategory,
      subCategory,
      productType,
      clothing,
      grocery,
      electronics,
      furniture,
      productLabel,
      footwear,
      gender,
      slug,
      sku,
      barcode,
      hsnCode,
      metaTitle,
      metaDescription,
      metaKeywords,
      tags,
    } = req.body || {};

    const userId = req.user.id;

    if (!mongoose.Types.ObjectId.isValid(id))
      return res
        .status(400)
        .json({ success: false, message: "Invalid item ID" });

    // ✅ Find shop
    const shop = await ShopModel.findOne({ userId, shopUsername });

    if (!shop)
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });

    // ✅ Convert category names → ObjectIds
    let parentCategoryId = parentCategory;
    let subCategoryId = subCategory;

    if (parentCategory && !mongoose.Types.ObjectId.isValid(parentCategory)) {
      const parentDoc = await CategoryModel.findOne({
        shopId: shop._id,
        categoryName: parentCategory,
      });
      if (parentDoc) parentCategoryId = parentDoc._id;
    }
    if (subCategory && !mongoose.Types.ObjectId.isValid(subCategory)) {
      const subDoc = await CategoryModel.findOne({
        shopId: shop._id,
        categoryName: subCategory,
      });
      if (subDoc) subCategoryId = subDoc._id;
    }

    // ✅ Fetch existing item
    const existingItem = await ItemModel.findById(id);
    if (!existingItem)
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });

    // ✅ Slug handling
    let finalSlug = slug
      ? slugify(slug, { lower: true, strict: true })
      : slugify(itemName || existingItem.itemName, {
          lower: true,
          strict: true,
        });

    const slugExists = await ItemModel.findOne({
      shopId: shop._id,
      slug: finalSlug,
      _id: { $ne: id },
    });
    if (slugExists) {
      return res.status(400).json({
        success: false,
        message: `Slug "${finalSlug}" already exists for this shop.`,
      });
    }

    // ✅ SKU handling
    let finalSku = sku || existingItem.sku;
    if (finalSku) {
      const skuExists = await ItemModel.findOne({
        sku: finalSku,
        _id: { $ne: id },
      });
      if (skuExists)
        return res
          .status(400)
          .json({ success: false, message: "SKU already exists!" });
    } else {
      // Generate SKU if missing
      let unique = false;
      while (!unique) {
        const shortId = Math.random()
          .toString(36)
          .substring(2, 8)
          .toUpperCase();
        const prefix =
          shop._id?.toString().slice(-4) ||
          itemName.substring(0, 4).toUpperCase();
        const newSku = `${prefix}-${shortId}`;
        const existing = await ItemModel.findOne({
          sku: newSku,
          _id: { $ne: id },
        });
        if (!existing) {
          finalSku = newSku;
          unique = true;
        }
      }
    }

    // ✅ Discount
    const discount =
      price &&
      offerPrice &&
      productType !== "Clothing" &&
      productType !== "Grocery"
        ? Math.round(((price - offerPrice) / price) * 100)
        : 0;

    // ✅ Base payload
    const basePayload = {
      itemName,
      description,
      productType,
      shopUsername,
      parentCategory: parentCategoryId || null,
      subCategory: subCategoryId || null,
      price,
      offerPrice,
      gender,
      gst,
      gstType,
      discount,
      productLabel,
      sku: finalSku,
      barcode,
      hsnCode,
      metaTitle,
      metaDescription,
      metaKeywords,
      tags,
      slug: finalSlug,
      showItem,
    };

    let updatedItem;

    // ✅ Product-type-specific updates
    switch (productType) {
      // ---------------- GROCERY ----------------
      case "Grocery": {
        if (!grocery?.variants || grocery.variants.length === 0) {
          return res.status(400).json({
            success: false,
            message: "Grocery variants are required!",
          });
        }

        // 🔥 Existing item (important)
        const existingGrocery = await Grocery.findById(id);
        if (!existingGrocery) {
          return res.status(404).json({
            success: false,
            message: "Grocery item not found",
          });
        }

        // ✅ Map variants cleanly
        const variants = grocery.variants.map((v) => ({
          _id: v._id, // 🔥 REQUIRED

          label: v.label,
          qty: Number(v.qty),
          unit: v.unit,

          price: Number(v.price),
          offerPrice: v.offerPrice ? Number(v.offerPrice) : null,

          discount:
            v.price && v.offerPrice
              ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
              : 0,

          gst: v.gst || 0,
          gstType: v.gstType || "exclusive",

          stock: v.stock || 0,

          sku: v.sku || null,
          barcode: v.barcode || null,
          productLabel: v.productLabel || "none",
          ImageType: v.ImageType || "Upload_Image",
          ImageAddress: Array.isArray(v.ImageAddress) ? v.ImageAddress : [],

          images: Array.isArray(v.images)
            ? v.images.map((img) => ({
                url: img.url,
                public_id: img.public_id,
              }))
            : [],

          outOfStock: v.outOfStock,

          // 🚚 DELIVERY (NEW FEATURE)
          deliveryType: ["default", "free", "custom"].includes(v.deliveryType)
            ? v.deliveryType
            : "default",
          deliveryCharge:
            v.deliveryType === "custom" ? Number(v.deliveryCharge) || 0 : 0,

          deliveryNote: v.deliveryNote?.trim() || "",
        }));

        updatedItem = await Grocery.findByIdAndUpdate(
          id,
          {
            ...basePayload,
            variants,
            brand: grocery.brand || "",
            organic: Boolean(grocery.organic),
            expiryDate: grocery.expiryDate || null,
            manufactureDate: grocery.manufactureDate || null,
            outOfStock: variants.every((v) => v.stock <= 0),
          },
          { new: true },
        );

        break;
      }
      // ---------------- CLOTHING ----------------
      case "Clothing": {
        if (!clothing?.sizes || clothing.sizes.length === 0) {
          return res.status(400).json({
            success: false,
            message: "Clothing sizes are required!",
          });
        }

        // 🔥 Existing item check
        const existingClothing = await Clothing.findById(id);
        if (!existingClothing) {
          return res.status(404).json({
            success: false,
            message: "Clothing item not found!",
          });
        }
        const existingSizeMap = new Map(
          existingClothing.sizes.map((s) => [s._id.toString(), s]),
        );
        const oldPublicIds = [];

        existingClothing.sizes.forEach((size) => {
          size.images?.forEach((img) => {
            if (img.public_id) oldPublicIds.push(img.public_id);
          });
        });

        // ✅ Normalize sizes (safe + stable)
        const sizes = clothing.sizes.map((s, index) => {
          const existing = s._id ? existingSizeMap.get(s._id.toString()) : null;

          const price = s.price ? Number(s.price) : null;
          const offerPrice = s.offerPrice ? Number(s.offerPrice) : null;

          return {
            _id: s._id || undefined,

            size: s.size.trim(),
            brand: s.brand?.trim() || "",

            price,
            offerPrice,

            discount:
              price && offerPrice && offerPrice < price
                ? Math.round(((price - offerPrice) / price) * 100)
                : 0,

            gst: Number(s.gst) || 0,
            gstType: s.gstType || "exclusive",

            stock: Number(s.stock) || 0,

            sku: s.sku || null,
            barcode: s.barcode || null,

            productLabel: s.productLabel || "none",

            ImageType: s.ImageType || existing?.ImageType || "Upload_Image",

            // ✅ MERGE, NOT REPLACE
            ImageAddress: s.ImageAddress?.length
              ? s.ImageAddress.filter(Boolean)
              : existing?.ImageAddress || [],

            images: s.images?.length ? s.images : existing?.images || [],
            showItem: s.showItem,
            outOfStock: s.outOfStock,
            
          // 🚚 DELIVERY (NEW FEATURE)
          deliveryType: ["default", "free", "custom"].includes(s.deliveryType)
            ? s.deliveryType
            : "default",
          deliveryCharge:
            s.deliveryType === "custom" ? Number(s.deliveryCharge) || 0 : 0,

          deliveryNote: s.deliveryNote?.trim() || "",
          };
        });

        // 🔥 Promote temp images → permanent (SAFE)
        const finalizedSizes = await finalizeClothingImages(
          sizes,
          existingClothing.shopId,
        );
        const newPublicIds = [];

        sizes.forEach((size) => {
          size.images?.forEach((img) => {
            if (img.public_id) newPublicIds.push(img.public_id);
          });
        });
        const imagesToDelete = oldPublicIds.filter(
          (pid) => !newPublicIds.includes(pid),
        );
        // 🔥 CLOUDINARY CLEANUP (CRITICAL)
        await deleteRemovedClothingImages(
          existingClothing.sizes,
          finalizedSizes,
        );

        updatedItem = await Clothing.findByIdAndUpdate(
          id,
          {
            ...basePayload,
            sizes: finalizedSizes,
            outOfStock: finalizedSizes.every((s) => s.stock <= 0),
          },
          { new: true },
        );

        break;
      }

      // ---------------- Footwear ----------------
      case "Footwear": {
        if (
          !Array.isArray(footwear?.variants) ||
          footwear.variants.length === 0
        ) {
          return res.status(400).json({
            success: false,
            message: "Footwear variants are required!",
          });
        }

        const existingFootwear = await Footwear.findById(id);
        if (!existingFootwear) {
          return res.status(404).json({
            success: false,
            message: "Footwear item not found",
          });
        }

        /* ---------------- EXISTING IMAGE SNAPSHOT ---------------- */
        const oldPublicIds = [];
        existingFootwear.footwearVariants.forEach((size) => {
          size.colors?.forEach((color) => {
            color.images?.forEach((img) => {
              if (img.public_id) oldPublicIds.push(img.public_id);
            });
          });
        });

        /* ---------------- NORMALIZE VARIANTS ---------------- */
        const normalizedVariants = footwear.variants.map(
          (sizeBlock, sizeIndex) => {
            const normalizedSize = normalizeSize(sizeBlock.size);

            if (!normalizedSize) {
              throw new Error(`Footwear size missing at index ${sizeIndex}`);
            }

            if (
              !Array.isArray(sizeBlock.colors) ||
              sizeBlock.colors.length === 0
            ) {
              throw new Error(
                `Footwear size ${normalizedSize}: colors required`,
              );
            }

            const colors = sizeBlock.colors.map((c, colorIndex) => {
              if (
                !c.colorName ||
                c.price === undefined ||
                c.stock === undefined
              ) {
                throw new Error(
                  `Footwear size ${normalizedSize}, color ${colorIndex}: invalid data`,
                );
              }
              const hasUploadedImages =
                Array.isArray(c.images) && c.images.length > 0;

              const hasPasteImages =
                Array.isArray(c.ImageAddress) && c.ImageAddress.length > 0;

              if (!hasUploadedImages && !hasPasteImages) {
                throw new Error(
                  `Footwear size ${normalizedSize}, color ${c.colorName || colorIndex}: at least one image is required`,
                );
              }

              return {
                _id: c._id || undefined,

                colorName: c.colorName.trim(),
                colorCode: c.colorCode || null,

                price: Number(c.price),
                offerPrice: c.offerPrice ? Number(c.offerPrice) : null,

                discount:
                  c.price && c.offerPrice && c.offerPrice < c.price
                    ? Math.round(((c.price - c.offerPrice) / c.price) * 100)
                    : 0,

                gst: Number(c.gst) || 0,
                gstType: c.gstType || "exclusive",

                stock: Number(c.stock) || 0,

                sku: c.sku || null,
                barcode: c.barcode || null,
                productLabel: c.productLabel || "none",

                ImageType: c.ImageType || "Upload_Image",

                ImageAddress: Array.isArray(c.ImageAddress)
                  ? c.ImageAddress.filter(Boolean)
                  : [],

                images:
                  Array.isArray(c.images) && c.images.length > 0
                    ? c.images.map((img) => ({
                        url: img.url,
                        public_id: img.public_id,
                      }))
                    : [],
                    
          // 🚚 DELIVERY (NEW FEATURE)
          deliveryType: ["default", "free", "custom"].includes(c.deliveryType)
            ? c.deliveryType
            : "default",
          deliveryCharge:
            c.deliveryType === "custom" ? Number(c.deliveryCharge) || 0 : 0,

          deliveryNote: c.deliveryNote?.trim() || "",
              };
            });

            return {
              _id: sizeBlock._id || undefined,
              size: normalizedSize,
              colors,
            };
          },
        );

        /* ---------------- FINALIZE TEMP IMAGES ---------------- */
        const finalizedVariants = await finalizeFootwearImages(
          normalizedVariants,
          existingFootwear.shopId,
        );

        /* ---------------- DELETE REMOVED IMAGES ---------------- */
        const newPublicIds = [];
        finalizedVariants.forEach((size) => {
          size.colors.forEach((color) => {
            color.images.forEach((img) => {
              if (img.public_id) newPublicIds.push(img.public_id);
            });
          });
        });

        const removedPublicIds = oldPublicIds.filter(
          (pid) => !newPublicIds.includes(pid),
        );

        if (removedPublicIds.length) {
          await cloudinary.api.delete_resources(removedPublicIds);
        }

        /* ---------------- STOCK STATUS ---------------- */
        const outOfStock =
          finalizedVariants.length === 0 ||
          finalizedVariants.every(
            (size) =>
              size.colors.length === 0 ||
              size.colors.every((c) => c.stock <= 0),
          );

        updatedItem = await Footwear.findByIdAndUpdate(
          id,
          {
            ...basePayload,
            footwearVariants: finalizedVariants,
            outOfStock,
          },
          { new: true },
        );

        break;
      }
      // ---------------- ELECTRONICS ----------------
      case "Electronics": {
        if (
          !electronics?.variants ||
          !Array.isArray(electronics.variants) ||
          electronics.variants.length === 0
        ) {
          return res.status(400).json({
            success: false,
            message: "At least one electronics variant is required!",
          });
        }

        // 🔥 FINALIZE IMAGES ONCE (same as CREATE)
        const finalizedVariants = await finalizeElectricalImages(
          electronics.variants,
          shop._id,
        );

        let totalStock = 0;
        const variants = [];

        for (let i = 0; i < finalizedVariants.length; i++) {
          const v = finalizedVariants[i];

          // 🛑 HARD VALIDATION (SAME AS CREATE)
          if (!v.brand || !v.model) {
            throw new Error(
              `Electronics variant ${i}: brand and model are required`,
            );
          }

          if (!v.price) {
            throw new Error(
              `Electronics ${v.brand} ${v.model}: price is required`,
            );
          }

          if (!v.sku) {
            throw new Error(
              `Electronics ${v.brand} ${v.model}: SKU is required`,
            );
          }

          if (!Array.isArray(v.images) || v.images.length === 0) {
            throw new Error(
              `Electronics SKU ${v.sku}: at least one image is required`,
            );
          }

          const price = Number(v.price);
          const offerPrice = v.offerPrice ? Number(v.offerPrice) : null;
          const stock = Number(v.stock) || 0;

          variants.push({
            // 🔹 DOMAIN
            brand: v.brand.trim(),
            model: v.model.trim(),
            colorName: v.colorName || "",
            colorCode: v.colorCode || "#000000",
            warranty: v.warranty || "",

            features: Array.isArray(v.features) ? v.features : [],

            // 🔹 PRICING
            price,
            offerPrice,
            discount:
              price && offerPrice && offerPrice < price
                ? Math.round(((price - offerPrice) / price) * 100)
                : 0,

            // 🔹 TAX
            gst: Number(v.gst) || 0,
            gstType: v.gstType || "exclusive",

            // 🔹 INVENTORY
            stock,
            outOfStock: stock <= 0,
            _lastStock: stock > 0 ? stock : null,

            // 🔹 IDENTIFIERS
            skuMode: v.skuMode || "auto",
            sku: v.sku.toUpperCase(),
            barcode: v.barcode || null,

            // 🔹 UI
            productLabel: v.productLabel || "none",

            // 🔹 IMAGES
            ImageType: v.ImageType || "Upload_Image",
            ImageAddress: Array.isArray(v.ImageAddress)
              ? v.ImageAddress.filter(Boolean)
              : [],
            images: v.images,
            
          // 🚚 DELIVERY (NEW FEATURE)
          deliveryType: ["default", "free", "custom"].includes(v.deliveryType)
            ? v.deliveryType
            : "default",
          deliveryCharge:
            v.deliveryType === "custom" ? Number(v.deliveryCharge) || 0 : 0,

          deliveryNote: v.deliveryNote?.trim() || "",
          });

          totalStock += stock;
        }

        const outOfStock = totalStock === 0;

        updatedItem = await Electronics.findByIdAndUpdate(
          id,
          {
            ...basePayload,
            electronicsVariants: variants,
            totalStock,
            outOfStock,
          },
          { new: true },
        );

        break;
      }

      // ---------------- FURNITURE ----------------
      case "Furniture": {
        if (!furniture?.material || !furniture?.dimensions)
          return res.status(400).json({
            success: false,
            message: "Furniture must include material and dimensions!",
          });

        updatedItem = await Furniture.findByIdAndUpdate(
          id,
          {
            ...basePayload,
            ...furniture,
            outOfStock: furniture.stock <= 0,
          },
          { new: true },
        );
        break;
      }

      // ---------------- DEFAULT ----------------
      default: {
        updatedItem = await ItemModel.findByIdAndUpdate(
          id,
          { ...basePayload, outOfStock: price && price > 0 ? false : true },
          { new: true },
        );
        break;
      }
    }

    if (!updatedItem)
      return res.status(404).json({
        success: false,
        message: "Item update failed",
      });

    res.status(200).json({
      success: true,
      message: "Item updated successfully!",
      item: updatedItem,
    });
  } catch (err) {
    console.error("UpdateItemById Error:", err);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: err.message,
    });
  }
};

export const deleteGroceryVariant = async (req, res) => {
  try {
    const { id } = req.params; // Item ID
    const { variantId } = req.body; // Variant ID

    if (!variantId) {
      return res.status(400).json({
        success: false,
        message: "variantId is required",
      });
    }

    const item = await Grocery.findById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    const variant = item.variants.id(variantId);
    if (!variant) {
      return res.status(404).json({
        success: false,
        message: "Variant not found",
      });
    }

    // 🔥 DELETE ALL VARIANT IMAGES
    const publicIds = (variant.images || [])
      .map((img) => img?.public_id)
      .filter(Boolean);

    if (publicIds.length > 0) {
      await cloudinary.api.delete_resources(publicIds, {
        resource_type: "image",
      });
    }

    // 🔥 REMOVE VARIANT ITSELF
    variant.deleteOne(); // Mongoose subdoc removal

    await item.save();

    res.status(200).json({
      success: true,
      message: "Variant and images deleted successfully",
    });
  } catch (err) {
    console.error("deleteGroceryVariant Error:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
export const deleteClothingSizeVariant = async (req, res) => {
  try {
    const { id } = req.params;
    const { sizeId } = req.body;

    const item = await Clothing.findById(id);
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found!" });
    }

    if (item.sizes.length === 1) {
      return res.status(400).json({
        success: false,
        message: "At least one size is required!",
      });
    }

    const sizeVariant = item.sizes.id(sizeId);
    if (!sizeVariant) {
      return res
        .status(404)
        .json({ success: false, message: "Size not found!" });
    }

    const publicIds = (sizeVariant.images || [])
      .map((i) => i.public_id)
      .filter(Boolean);

    if (publicIds.length) {
      await cloudinary.api.delete_resources(publicIds);
    }

    sizeVariant.deleteOne();
    await item.save();

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
export const deleteFootwearColor = async (req, res) => {
  try {
    const { id } = req.params;
    const { sizeId, colorId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid item id" });
    }

    if (!sizeId || !colorId) {
      return res.status(400).json({
        success: false,
        message: "sizeId and colorId are required",
      });
    }

    const item = await Footwear.findById(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    // 🔐 Ownership check (DO NOT SKIP)
    if (!item.userId.equals(req.user.id)) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const size = item.footwearVariants.id(sizeId);
    if (!size) {
      return res.status(404).json({
        success: false,
        message: "Size not found",
      });
    }

    // 🚫 At least one color must remain
    if (size.colors.length <= 1) {
      return res.status(400).json({
        success: false,
        message: "At least one color is required for this size",
      });
    }

    const color = size.colors.id(colorId);
    if (!color) {
      return res.status(404).json({
        success: false,
        message: "Color not found",
      });
    }

    // 🔥 COLLECT ALL IMAGE PUBLIC IDs
    const publicIds = (color.images || [])
      .map((img) => img.public_id)
      .filter(Boolean);

    // ☁️ DELETE FROM CLOUDINARY
    if (publicIds.length) {
      await cloudinary.api.delete_resources(publicIds);
    }

    // 🗑 REMOVE COLOR
    color.deleteOne();
    await item.save();

    return res.status(200).json({
      success: true,
      message: "Color and images deleted successfully",
    });
  } catch (err) {
    console.error("deleteFootwearColor Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const deleteFootwearSizeVariant = async (req, res) => {
  try {
    const { id } = req.params;
    const { sizeId } = req.body;

    const item = await Footwear.findById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found!",
      });
    }

    if (item.footwearVariants.length === 1) {
      return res.status(400).json({
        success: false,
        message: "At least one size is required!",
      });
    }

    const sizeVariant = item.footwearVariants.id(sizeId);
    if (!sizeVariant) {
      return res.status(404).json({
        success: false,
        message: "Size not found!",
      });
    }

    // 🔥 COLLECT ALL COLOR IMAGES
    const publicIds = [];

    sizeVariant.colors.forEach((color) => {
      color.images?.forEach((img) => {
        if (img.public_id) publicIds.push(img.public_id);
      });
    });

    // ☁️ DELETE FROM CLOUDINARY
    if (publicIds.length) {
      await cloudinary.api.delete_resources(publicIds);
    }

    // 🗑 DELETE SIZE
    sizeVariant.deleteOne();
    await item.save();

    return res.json({
      success: true,
      message: "Footwear size deleted successfully!",
    });
  } catch (err) {
    console.error("deleteFootwearSizeVariant Error:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const deleteElectronicsVariant = async (req, res) => {
  try {
    const { id } = req.params; // Item ID
    const { variantId } = req.body; // Electronics Variant ID

    if (!variantId) {
      return res.status(400).json({
        success: false,
        message: "variantId is required",
      });
    }

    const item = await Electronics.findById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    const variant = item.electronicsVariants.id(variantId);
    if (!variant) {
      return res.status(404).json({
        success: false,
        message: "Variant not found",
      });
    }

    /* 🔥 DELETE ALL VARIANT IMAGES FROM CLOUDINARY */
    const publicIds = (variant.images || [])
      .map((img) => img?.public_id)
      .filter(Boolean);

    if (publicIds.length > 0) {
      await cloudinary.api.delete_resources(publicIds, {
        resource_type: "image",
      });
    }

    /* 🔥 REMOVE VARIANT FROM DOCUMENT */
    variant.deleteOne();

    /* 🔄 RECALCULATE TOTAL STOCK */
    item.totalStock = item.electronicsVariants.reduce(
      (sum, v) => sum + (Number(v.stock) || 0),
      0,
    );

    item.outOfStock = item.totalStock <= 0;

    await item.save();

    res.status(200).json({
      success: true,
      message: "Electronics variant and images deleted successfully",
    });
  } catch (err) {
    console.error("deleteElectronicsVariant Error:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const getModelByType = (type) => {
  switch (type) {
    case "Clothing":
      return Clothing;
    case "Grocery":
      return Grocery;
    case "Electronics":
      return Electronics;
    case "Furniture":
      return Furniture;
    default:
      return ItemModel;
  }
};
// 🔹 Get All Products (initial load or reset)
export const getAllProducts = async (req, res) => {
  try {
    const { shopId } = req.params;

    const products = await ItemModel.find({ shopId }).lean();

    return res.status(200).json({ success: true, data: products });
  } catch (err) {
    console.error("getAllProducts Error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
// ✅ 1. Fetch Items by Parent Category
export const getItemsByParentCategory = async (req, res) => {
  try {
    const { parentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(parentId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid parent category ID" });
    }

    const items = await ItemModel.find({ parentCategory: parentId }).lean();

    return res
      .status(200)
      .json({ success: true, count: items.length, data: items });
  } catch (err) {
    console.error("getItemsByParentCategory Error:", err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ✅ 2. Fetch Items by Sub Category
export const getItemsBySubCategory = async (req, res) => {
  try {
    const { subId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(subId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid sub category ID" });
    }

    const items = await ItemModel.find({ subCategory: subId }).lean();

    return res
      .status(200)
      .json({ success: true, count: items.length, data: items });
  } catch (err) {
    console.error("getItemsBySubCategory Error:", err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};
// ✅ 3. Fetch Items by Product Type
export const getItemsByProductType = async (req, res) => {
  try {
    const { type } = req.params;
    const Model = getModelByType(type);

    const items = await Model.find().lean();

    return res
      .status(200)
      .json({ success: true, count: items.length, data: items });
  } catch (err) {
    console.error("getItemsByProductType Error:", err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const filterProductsByCategories = async (req, res) => {
  try {
    const { categories, shopId } = req.body;

    if (!categories || categories.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No categories provided",
      });
    }

    // ✅ Convert string IDs to ObjectId
    const categoryObjectIds = categories.map(
      (id) => new mongoose.Types.ObjectId(id),
    );

    const products = await ItemModel.find({
      shopId,
      parentCategory: { $in: categoryObjectIds }, // ✅ match ObjectIds
    }).lean();

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (err) {
    console.error("Filter Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// export const DeleteItemById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const item = await ItemModel.findById(id);
//     if (!item) {
//       return res.status(404).json({
//         success: false,
//         message: "Item not found",
//       });
//     }

//     const deletions = [];

//     const collectImages = (images = []) => {
//       if (!Array.isArray(images)) return;
//       for (const img of images) {
//         if (img?.public_id) {
//           deletions.push(
//             cloudinary.uploader.destroy(img.public_id)
//           );
//         }
//       }
//     };

//     /* ---------------- GROCERY ---------------- */
//     if (Array.isArray(item.variants)) {
//       for (const v of item.variants) {
//         collectImages(v.images);
//       }
//     }

//     /* ---------------- CLOTHING ---------------- */
//     if (Array.isArray(item.sizes)) {
//       for (const s of item.sizes) {
//         collectImages(s.images);
//       }
//     }

//     /* ---------------- FOOTWEAR (CRITICAL) ---------------- */
//     if (Array.isArray(item.footwearVariants)) {
//       for (const size of item.footwearVariants) {
//         if (!Array.isArray(size.colors)) continue;

//         for (const color of size.colors) {
//           collectImages(color.images);
//         }
//       }
//     }

//     /* ---------------- OPTIONAL FUTURE TYPES ---------------- */
//     // Electronics / Furniture images can be added here later

//     /* ---------------- CLOUDINARY DELETE ---------------- */
//     if (deletions.length > 0) {
//       const results = await Promise.allSettled(deletions);

//       results.forEach((r) => {
//         if (r.status === "rejected") {
//           console.error("Cloudinary delete failed:", r.reason);
//         }
//       });
//     }

//     await ItemModel.findByIdAndDelete(id);

//     return res.status(200).json({
//       success: true,
//       message: "Item and all related images deleted successfully",
//     });
//   } catch (err) {
//     console.error("Delete Item Error:", err);
//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// };
export const DeleteItemById = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await ItemModel.findById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    const deletions = [];

    const collectImages = (images = []) => {
      if (!Array.isArray(images)) return;

      for (const img of images) {
        if (img?.public_id) {
          deletions.push(cloudinary.uploader.destroy(img.public_id));
        }
      }
    };

    /* ---------------- GROCERY ---------------- */
    if (Array.isArray(item.variants)) {
      for (const v of item.variants) {
        collectImages(v.images);
      }
    }

    /* ---------------- CLOTHING ---------------- */
    if (Array.isArray(item.sizes)) {
      for (const s of item.sizes) {
        collectImages(s.images);
      }
    }

    /* ---------------- FOOTWEAR ---------------- */
    if (Array.isArray(item.footwearVariants)) {
      for (const size of item.footwearVariants) {
        if (!Array.isArray(size.colors)) continue;

        for (const color of size.colors) {
          collectImages(color.images);
        }
      }
    }

    /* ---------------- ELECTRONICS (🔥 REQUIRED) ---------------- */
    if (Array.isArray(item.electronicsVariants)) {
      for (const v of item.electronicsVariants) {
        collectImages(v.images);
      }
    }

    /* ---------------- CLOUDINARY DELETE ---------------- */
    if (deletions.length > 0) {
      const results = await Promise.allSettled(deletions);

      results.forEach((r) => {
        if (r.status === "rejected") {
          console.error("Cloudinary delete failed:", r.reason);
        }
      });
    }

    await ItemModel.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Item and all related images deleted successfully",
    });
  } catch (err) {
    console.error("Delete Item Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
