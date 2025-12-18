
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
  Footwear
} from "../models/Item.model.js";
import { features } from "process";

const parser = new DataUriParser();

// ======================================================
// ✅ CREATE ITEM CONTROLLER — Updated for Grocery Variants
// ======================================================
// export const CreateItem = async (req, res) => {
//   try {
//     const {
//       itemName,
//       description,
//       price,
//       offerPrice,
//       gst,
//       gstType,
//       showItem,
//       shopUsername,
//       image,
//       ImageType,
//       ImageAddress,
//       IconLink,
//       parentCategory,
//       subCategory,
//       productType,
//       clothing,
//       grocery,
//       electronics,
//       furniture,
//       productLabel,
//       footwear,

//       // 🆕 Product Codes
//       sku,
//       barcode,
//       hsnCode,

//       // 🆕 SEO / Meta fields
//       metaTitle,
//       metaDescription,
//       metaKeywords,
//       tags,
//       slug,
//     } = req.body || {};

//     const userId = req.user.id;
//     // ✅ Required fields
//     if (!itemName || !description || !productType) {
//       return res.status(400).json({
//         success: false,
//         message: "itemName, description, and productType are required!",
//       });
//     }

//     // ✅ Validate shop
//     const shop = await ShopModel.findOne({ userId, shopUsername });
//     if (!shop) {
//       return res.status(404).json({
//         success: false,
//         message: "Shop not found!",
//       });
//     }

//     // ✅ Convert category names → ObjectIds (if passed as string)
//     let parentCategoryId = parentCategory;
//     let subCategoryId = subCategory;

//     if (parentCategory && !mongoose.Types.ObjectId.isValid(parentCategory)) {
//       const parentDoc = await CategoryModel.findOne({
//         shopId: shop._id,
//         categoryName: parentCategory,
//       });
//       if (parentDoc) parentCategoryId = parentDoc._id;
//     }
//     if (subCategory && !mongoose.Types.ObjectId.isValid(subCategory)) {
//       const subDoc = await CategoryModel.findOne({
//         shopId: shop._id,
//         categoryName: subCategory,
//       });
//       if (subDoc) subCategoryId = subDoc._id;
//     }

//     // ✅ Subscription validation
//     const activeSub = await SubscriptionModel.findOne({
//       userId,
//       status: "active",
//     });
//     if (!activeSub) {
//       return res.status(403).json({
//         success: false,
//         message: "No active subscription. Please subscribe first!",
//       });
//     }

//     if (activeSub.planName !== "Free Plan" && activeSub.endDate < new Date()) {
//       return res.status(403).json({
//         success: false,
//         message: "Your subscription expired. Please renew!",
//       });
//     }

//     // ✅ Plan limit check
//     const maxItems = PLAN_ITEM_LIMITS[activeSub.planName] || 0;
//     const currentItemCount = await ItemModel.countDocuments({
//       shopId: shop._id,
//     });

//     if (currentItemCount >= maxItems) {
//       return res.status(403).json({
//         success: false,
//         message: `Your ${activeSub.planName} allows only ${maxItems} items.`,
//       });
//     }


//     // ✅ Generate slug (auto-unique)
// let baseSlug = slug
//   ? slugify(slug, { lower: true, strict: true })
//   : slugify(itemName, { lower: true, strict: true });

// let finalSlug = baseSlug;
// let counter = 1;

// while (
//   await ItemModel.findOne({
//     shopId: shop._id,
//     slug: finalSlug,
//   })
// ) {
//   finalSlug = `${baseSlug}-${counter}`;
//   counter++;
// }


//     // ✅ Discount (for simple or variant-less products)
//     let discount = 0;
//     if (price && offerPrice && productType !== "Clothing" && productType !== "Grocery") {
//       discount = Math.round(((price - offerPrice) / price) * 100);
//     }

//     // ✅ Base payload
//     const basePayload = {
//       userId,
//       shopId: shop._id,
//       shopUsername: shop.shopUsername,
//       parentCategory: parentCategoryId || null,
//       subCategory: subCategoryId || null,
//       itemName,
//       description,
//       productType,
//       showItem,
//       image,
//       ImageType,
//       ImageAddress,
//       IconLink,
//       price,
//       offerPrice,
//       gst,
//       gstType,
//       discount,
//       productLabel,
//       sku,
//       barcode,
//       hsnCode,
//       metaTitle,
//       metaDescription,
//       metaKeywords,
//       tags,
//       slug: finalSlug,
//     };

//     let item;

//     // ✅ Product-type-specific creation
//     switch (productType) {
//       // ---------------- CLOTHING ----------------
// case "Clothing": {
//   const sizes = clothing?.sizes || req.body.sizes || [];

//   if (!sizes || sizes.length === 0) {
//     return res.status(400).json({
//       success: false,
//       message: "Clothing sizes are required!",
//     });
//   }

//   const formattedSizes = sizes.map((s) => ({
//     size: s.size,
//     brand: s.brand,
//     stock: s.stock || 0,
//     price: s.price,
//     offerPrice: s.offerPrice || null,
//     discount:
//       s.price && s.offerPrice
//         ? Math.round(((s.price - s.offerPrice) / s.price) * 100)
//         : s.discount || 0,
//     gst: s.gst || 0,
//     gstType: s.gstType || "exclusive",
//   }));

//   item = await Clothing.create({
//     ...basePayload,
//     sizes: formattedSizes,
//     outOfStock: formattedSizes.every((v) => v.stock <= 0),
//   });
//   break;
// }

//       // ---------------- GROCERY ----------------
//       case "Grocery": {
//         if (!grocery?.variants || grocery.variants.length === 0) {
//           return res.status(400).json({
//             success: false,
//             message: "Grocery variants are required (e.g. 500g, 1kg, etc.)",
//           });
//         }

//         const variants = grocery.variants.map((v) => ({
//           label: v.label, // "500g"
//           qty: v.qty, // 500
//           unit: v.unit, // "Gram"
//           price: v.price,
//           offerPrice: v.offerPrice || null,
//           gst: v.gst || 0,
//           gstType: v.gstType || "exclusive",
//           discount:
//             v.price && v.offerPrice
//               ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
//               : 0,
//           stock: v.stock || 0,
//           sku: v.sku || null,
//           barcode: v.barcode || null,
//         }));

//         item = await Grocery.create({
//           ...basePayload,
//           variants,
//           brand: grocery.brand || "",
//           organic: grocery.organic || false,
//           expiryDate: grocery.expiryDate || null,
//           manufactureDate: grocery.manufactureDate || null,
//           outOfStock: variants.every((v) => v.stock <= 0),
//         });
//         break;
//       }

//       // ---------------- ELECTRONICS ----------------
//       case "Electronics": {
//         if (!electronics?.brand || !electronics?.model) {
//           return res.status(400).json({
//             success: false,
//             message: "Electronics must include brand and model!",
//           });
//         }

//         item = await Electronics.create({
//           ...basePayload,
//           ...electronics,
//           outOfStock: electronics.stock <= 0,
//         });
//         break;
//       }

//       // ---------------- FURNITURE ----------------
//       case "Furniture": {
//         if (!furniture?.material || !furniture?.dimensions) {
//           return res.status(400).json({
//             success: false,
//             message: "Furniture must include material and dimensions!",
//           });
//         }

//         item = await Furniture.create({
//           ...basePayload,
//           ...furniture,
//           outOfStock: furniture.stock <= 0,
//         });
//         break;
//       }
// // ---------------- FOOTWEAR ----------------
// case "Footwear": {
//   if (
//     !footwear?.variants ||
//     footwear.variants.length === 0
//   ) {
//     return res.status(400).json({
//       success: false,
//       message: "Footwear variants are required!",
//     });
//   }

//   const footwearVariants = footwear.variants.map((v) => ({
//     size: v.size,
//     color: v.color,
//     stock: v.stock || 0,

//     // Pricing
//     price: v.price,
//     offerPrice: v.offerPrice || null,
//     discount:
//       v.price && v.offerPrice
//         ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
//         : v.discount || 0,

//     // Brand
//     brand: v.brand || "",

//     // GST
//     gst: v.gst || 0,
//     gstType: v.gstType || "exclusive",
//   }));

//   item = await Footwear.create({
//     ...basePayload,
//     footwearVariants,
//     outOfStock: footwearVariants.every((v) => v.stock <= 0),
//   });

//   break;
// }

//       // ---------------- DEFAULT ----------------
//       default: {
//         item = await ItemModel.create({
//           ...basePayload,
//           outOfStock: price && price > 0 ? false : true,
//         });
//         break;
//       }
//     }

//     return res.status(201).json({
//       success: true,
//       message: "Item created successfully!",
//       item,
//     });
//   } catch (err) {
//     console.error("CreateItem Error:", err);
//     return res.status(500).json({
//       success: false,
//       message: "Server Error",
//       error: err.message,
//     });
//   }
// };

// ======================================================
// ✅ CREATE ITEM CONTROLLER — Updated for Grocery Variants
// ======================================================
// export const CreateItem = async (req, res) => {
//   try {
//     const {
//       itemName,
//       description,
//       price,
//       offerPrice,
//       gst,
//       gstType,
//       showItem,
//       shopUsername,
//       image,
//       ImageType,
//       ImageAddress,
//       IconLink,
//       parentCategory,
//       subCategory,
//       productType,
//       clothing,
//       grocery,
//       electronics,
//       furniture,
//       productLabel,
//       footwear,

//       // 🆕 Product Codes
//       sku,
//       barcode,
//       hsnCode,

//       // 🆕 SEO / Meta fields
//       metaTitle,
//       metaDescription,
//       metaKeywords,
//       tags,
//       slug,
//     } = req.body || {};

//     const userId = req.user.id;
//     // ✅ Required fields
//     if (!itemName || !description || !productType) {
//       return res.status(400).json({
//         success: false,
//         message: "itemName, description, and productType are required!",
//       });
//     }

//     // ✅ Validate shop
//     const shop = await ShopModel.findOne({ userId, shopUsername });
//     if (!shop) {
//       return res.status(404).json({
//         success: false,
//         message: "Shop not found!",
//       });
//     }

//     // ✅ Convert category names → ObjectIds (if passed as string)
//     let parentCategoryId = parentCategory;
//     let subCategoryId = subCategory;

//     if (parentCategory && !mongoose.Types.ObjectId.isValid(parentCategory)) {
//       const parentDoc = await CategoryModel.findOne({
//         shopId: shop._id,
//         categoryName: parentCategory,
//       });
//       if (parentDoc) parentCategoryId = parentDoc._id;
//     }
//     if (subCategory && !mongoose.Types.ObjectId.isValid(subCategory)) {
//       const subDoc = await CategoryModel.findOne({
//         shopId: shop._id,
//         categoryName: subCategory,
//       });
//       if (subDoc) subCategoryId = subDoc._id;
//     }

//     // ✅ Subscription validation
//     const activeSub = await SubscriptionModel.findOne({
//       userId,
//       status: "active",
//     });
//     if (!activeSub) {
//       return res.status(403).json({
//         success: false,
//         message: "No active subscription. Please subscribe first!",
//       });
//     }

//     if (activeSub.planName !== "Free Plan" && activeSub.endDate < new Date()) {
//       return res.status(403).json({
//         success: false,
//         message: "Your subscription expired. Please renew!",
//       });
//     }

//     // ✅ Plan limit check
//     const maxItems = PLAN_ITEM_LIMITS[activeSub.planName] || 0;
//     const currentItemCount = await ItemModel.countDocuments({
//       shopId: shop._id,
//     });

//     if (currentItemCount >= maxItems) {
//       return res.status(403).json({
//         success: false,
//         message: `Your ${activeSub.planName} allows only ${maxItems} items.`,
//       });
//     }


//     // ✅ Generate slug (auto-unique)
// let baseSlug = slug
//   ? slugify(slug, { lower: true, strict: true })
//   : slugify(itemName, { lower: true, strict: true });

// let finalSlug = baseSlug;
// let counter = 1;

// while (
//   await ItemModel.findOne({
//     shopId: shop._id,
//     slug: finalSlug,
//   })
// ) {
//   finalSlug = `${baseSlug}-${counter}`;
//   counter++;
// }


//     // ✅ Discount (for simple or variant-less products)
//     let discount = 0;
//     if (price && offerPrice && productType !== "Clothing" && productType !== "Grocery") {
//       discount = Math.round(((price - offerPrice) / price) * 100);
//     }

//     // ✅ Base payload
//     const basePayload = {
//       userId,
//       shopId: shop._id,
//       shopUsername: shop.shopUsername,
//       parentCategory: parentCategoryId || null,
//       subCategory: subCategoryId || null,
//       itemName,
//       description,
//       productType,
//       showItem,
//       image,
//       ImageType,
//       ImageAddress,
//       IconLink,
//       price,
//       offerPrice,
//       gst,
//       gstType,
//       discount,
//       productLabel,
//       sku,
//       barcode,
//       hsnCode,
//       metaTitle,
//       metaDescription,
//       metaKeywords,
//       tags,
//       slug: finalSlug,
//     };

//     let item;

//     // ✅ Product-type-specific creation
//     switch (productType) {

//       // ---------------- CLOTHING ----------------
// case "Clothing": {
//   // ✅ support both nested and direct sizes array
//   const sizes = clothing?.sizes || req.body.sizes || [];

//   if (!Array.isArray(sizes) || sizes.length === 0) {
//     return res.status(400).json({
//       success: false,
//       message: "Clothing sizes are required!",
//     });
//   }

//   // ✅ Format sizes cleanly before saving
//   const formattedSizes = sizes.map((s) => ({
//     size: s.size,
//     brand: s.brand?.trim() || "",
//     stock: Number(s.stock) || 0,
//     price: Number(s.price) || 0,
//     offerPrice: s.offerPrice ? Number(s.offerPrice) : null,
//     discount:
//       s.price && s.offerPrice
//         ? Math.round(((s.price - s.offerPrice) / s.price) * 100)
//         : s.discount || 0,
//     gst: Number(s.gst) || 0,
//     gstType: s.gstType || "exclusive",
//   }));

//   // ✅ Create the clothing product
//   item = await Clothing.create({
//     ...basePayload,
//     sizes: formattedSizes,
//     outOfStock: formattedSizes.every((v) => v.stock <= 0),
//   });

//   break;
// }


//       // ---------------- GROCERY ----------------
//       case "Grocery": {
//         if (!grocery?.variants || grocery.variants.length === 0) {
//           return res.status(400).json({
//             success: false,
//             message: "Grocery variants are required (e.g. 500g, 1kg, etc.)",
//           });
//         }

//         const variants = grocery.variants.map((v) => ({
//           label: v.label, // "500g"
//           qty: v.qty, // 500
//           unit: v.unit, // "Gram"
//           price: v.price,
//           offerPrice: v.offerPrice || null,
//           gst: v.gst || 0,
//           gstType: v.gstType || "exclusive",
//           discount:
//             v.price && v.offerPrice
//               ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
//               : 0,
//           stock: v.stock || 0,
//           sku: v.sku || null,
//           barcode: v.barcode || null,
//         }));

//         item = await Grocery.create({
//           ...basePayload,
//           variants,
//           brand: grocery.brand || "",
//           organic: grocery.organic || false,
//           expiryDate: grocery.expiryDate || null,
//           manufactureDate: grocery.manufactureDate || null,
//           outOfStock: variants.every((v) => v.stock <= 0),
//         });
//         break;
//       }


// // ---------------- ELECTRONICS ----------------
// case "Electronics": {
//   if (!electronics) {
//     return res.status(400).json({
//       success: false,
//       message: "Electronics data is required!",
//     });
//   }

//   const {
//     brand,
//     model,
//     warranty,
//     color,
//     features,
//     sku: electronicsSku,
//     price,
//     offerPrice,
//     stock,
//     qty,
//   } = electronics;

//   // 🔒 Hard validations
//   if (!brand || !model) {
//     return res.status(400).json({
//       success: false,
//       message: "Electronics must include brand and model!",
//     });
//   }

//   if (!price || Number(price) <= 0) {
//     return res.status(400).json({
//       success: false,
//       message: "Valid electronics price is required!",
//     });
//   }

//   if (stock === undefined || Number(stock) < 0) {
//     return res.status(400).json({
//       success: false,
//       message: "Valid electronics stock is required!",
//     });
//   }

//   // 🔹 Normalize numbers
//   const normalizedPrice = Number(price);
//   const normalizedOffer =
//     offerPrice && Number(offerPrice) > 0 ? Number(offerPrice) : null;
//   const normalizedStock = Number(stock);
//   const normalizedQty = qty && qty > 0 ? Number(qty) : 1;

//   // 🔹 Offer sanity check
//   if (normalizedOffer && normalizedOffer >= normalizedPrice) {
//     return res.status(400).json({
//       success: false,
//       message: "Offer price must be less than price!",
//     });
//   }

//   // 🔹 Backend discount (single source of truth)
//   const electronicsDiscount =
//     normalizedOffer && normalizedPrice
//       ? Math.round(
//           ((normalizedPrice - normalizedOffer) / normalizedPrice) * 100
//         )
//       : 0;

//   item = await Electronics.create({
//     ...basePayload,

//     // Core
//     brand: brand.trim(),
//     model: model.trim(),
//     warranty: warranty || "",
//     color: color || "",
//     features: features || "",
//     sku: electronicsSku || null,

//     // Pricing
//     price: normalizedPrice,
//     offerPrice: normalizedOffer,
//     discount: electronicsDiscount,

//     // Stock
//     stock: normalizedStock,
//     qty: normalizedQty,
//     outOfStock: normalizedStock <= 0,
//   });

//   break;
// }


//       // ---------------- FURNITURE ----------------
//       case "Furniture": {
//         if (!furniture?.material || !furniture?.dimensions) {
//           return res.status(400).json({
//             success: false,
//             message: "Furniture must include material and dimensions!",
//           });
//         }

//         item = await Furniture.create({
//           ...basePayload,
//           ...furniture,
//           outOfStock: furniture.stock <= 0,
//         });
//         break;
//       }
// // ---------------- FOOTWEAR ----------------
// case "Footwear": {
//   if (
//     !footwear?.variants ||
//     footwear.variants.length === 0
//   ) {
//     return res.status(400).json({
//       success: false,
//       message: "Footwear variants are required!",
//     });
//   }

//   const footwearVariants = footwear.variants.map((v) => ({
//     size: v.size,
//     color: v.color,
//     stock: v.stock || 0,

//     // Pricing
//     price: v.price,
//     offerPrice: v.offerPrice || null,
//     discount:
//       v.price && v.offerPrice
//         ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
//         : v.discount || 0,

//     // Brand
//     brand: v.brand || "",

//     // GST
//     gst: v.gst || 0,
//     gstType: v.gstType || "exclusive",
//   }));

//   item = await Footwear.create({
//     ...basePayload,
//     footwearVariants,
//     outOfStock: footwearVariants.every((v) => v.stock <= 0),
//   });

//   break;
// }

//       // ---------------- DEFAULT ----------------
//       default: {
//         item = await ItemModel.create({
//           ...basePayload,
//           outOfStock: price && price > 0 ? false : true,
//         });
//         break;
//       }
//     }

//     return res.status(201).json({
//       success: true,
//       message: "Item created successfully!",
//       item,
//     });
//   } catch (err) {
//     console.error("CreateItem Error:", err);
//     return res.status(500).json({
//       success: false,
//       message: "Server Error",
//       error: err.message,
//     });
//   }
// };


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
      productLabel,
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
    if (price && offerPrice && productType !== "Clothing" && productType !== "Grocery") {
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
      showItem,
      image,
      ImageType,
      ImageAddress,
      IconLink,
      price,
      offerPrice,
      gst,
      gstType,
      discount,
      productLabel,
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

      // ---------------- CLOTHING ----------------
case "Clothing": {
  // ✅ support both nested and direct sizes array
  const sizes = clothing?.sizes || req.body.sizes || [];

  if (!Array.isArray(sizes) || sizes.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Clothing sizes are required!",
    });
  }

  // ✅ Format sizes cleanly before saving
  const formattedSizes = sizes.map((s) => ({
    size: s.size,
    brand: s.brand?.trim() || "",
    stock: Number(s.stock) || 0,
    price: Number(s.price) || 0,
    offerPrice: s.offerPrice ? Number(s.offerPrice) : null,
    discount:
      s.price && s.offerPrice
        ? Math.round(((s.price - s.offerPrice) / s.price) * 100)
        : s.discount || 0,
    gst: Number(s.gst) || 0,
    gstType: s.gstType || "exclusive",
  }));

  // ✅ Create the clothing product
  item = await Clothing.create({
    ...basePayload,
    sizes: formattedSizes,
    outOfStock: formattedSizes.every((v) => v.stock <= 0),
  });

  break;
}


      // ---------------- GROCERY ----------------
      case "Grocery": {
        if (!grocery?.variants || grocery.variants.length === 0) {
          return res.status(400).json({
            success: false,
            message: "Grocery variants are required (e.g. 500g, 1kg, etc.)",
          });
        }

        const variants = grocery.variants.map((v) => ({
          label: v.label, // "500g"
          qty: v.qty, // 500
          unit: v.unit, // "Gram"
          price: v.price,
          offerPrice: v.offerPrice || null,
          gst: v.gst || 0,
          gstType: v.gstType || "exclusive",
          discount:
            v.price && v.offerPrice
              ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
              : 0,
          stock: v.stock || 0,
          sku: v.sku || null,
          barcode: v.barcode || null,
        }));

        item = await Grocery.create({
          ...basePayload,
          variants,
          brand: grocery.brand || "",
          organic: grocery.organic || false,
          expiryDate: grocery.expiryDate || null,
          manufactureDate: grocery.manufactureDate || null,
          outOfStock: variants.every((v) => v.stock <= 0),
        });
        break;
      }

      // ---------------- ELECTRONICS ----------------
// ---------------- ELECTRONICS ----------------
case "Electronics": {
  if (
    !electronics?.variants ||
    !Array.isArray(electronics.variants) ||
    electronics.variants.length === 0
  ) {
    return res.status(400).json({
      success: false,
      message: "At least one electronics variant is required",
    });
  }

  const electronicsVariants = electronics.variants
    .filter(v => v.brand && v.model && v.price)
    .map(v => ({
      brand: v.brand,
      model: v.model,
      warranty: v.warranty || "",
      color: v.color || "",
      features: v.features || "",

      price: Number(v.price),
      offerPrice: v.offerPrice ? Number(v.offerPrice) : null,

      discount:
        v.price && v.offerPrice && v.offerPrice < v.price
          ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
          : 0,

      gst: v.gst ? Number(v.gst) : 0,
      gstType: v.gstType || "exclusive",

      stock: v.stock ? Number(v.stock) : 0,

      sku: v.sku || null,
      barcode: v.barcode || null,
    }));

  if (electronicsVariants.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid electronics variants",
    });
  }

  const outOfStock = electronicsVariants.every(v => v.stock === 0);

  item = await Electronics.create({
    ...basePayload,
    electronicsVariants,
    outOfStock,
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
// ---------------- FOOTWEAR ----------------
case "Footwear": {
  if (
    !footwear?.variants ||
    footwear.variants.length === 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Footwear variants are required!",
    });
  }

  const footwearVariants = footwear.variants.map((v) => ({
    size: v.size,
    color: v.color,
    stock: v.stock || 0,

    // Pricing
    price: v.price,
    offerPrice: v.offerPrice || null,
    discount:
      v.price && v.offerPrice
        ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
        : v.discount || 0,

    // Brand
    brand: v.brand || "",

    // GST
    gst: v.gst || 0,
    gstType: v.gstType || "exclusive",
  }));

  item = await Footwear.create({
    ...basePayload,
    footwearVariants,
    outOfStock: footwearVariants.every((v) => v.stock <= 0),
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
        isValidShopId
          ? col.findOne({ slug, shopId })
          : col.findOne({ slug })
      )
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
      categories.find((c) => c._id.equals(item.parentCategory))?.categoryName || "";
    const subCategoryName =
      categories.find((c) => c._id.equals(item.subCategory))?.categoryName || "";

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
      productLabel,
      footwear,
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
      return res.status(400).json({ success: false, message: "Invalid item ID" });

    // ✅ Find shop
    const shop = await ShopModel.findOne({ userId, shopUsername });
    
    if (!shop)
      return res.status(404).json({ success: false, message: "Shop not found" });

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
      return res.status(404).json({ success: false, message: "Item not found" });

    // ✅ Delete replaced image from Cloudinary
    if (
      ImageType === "Upload_Image" &&
      image?.public_id &&
      existingItem.image?.public_id &&
      image.public_id !== existingItem.image.public_id
    ) {
      await cloudinary.uploader.destroy(existingItem.image.public_id);
    }

    // ✅ Slug handling
    let finalSlug = slug
      ? slugify(slug, { lower: true, strict: true })
      : slugify(itemName || existingItem.itemName, { lower: true, strict: true });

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
      const skuExists = await ItemModel.findOne({ sku: finalSku, _id: { $ne: id } });
      if (skuExists)
        return res.status(400).json({ success: false, message: "SKU already exists!" });
    } else {
      // Generate SKU if missing
      let unique = false;
      while (!unique) {
        const shortId = Math.random().toString(36).substring(2, 8).toUpperCase();
        const prefix =
          shop._id?.toString().slice(-4) || itemName.substring(0, 4).toUpperCase();
        const newSku = `${prefix}-${shortId}`;
        const existing = await ItemModel.findOne({ sku: newSku, _id: { $ne: id } });
        if (!existing) {
          finalSku = newSku;
          unique = true;
        }
      }
    }

    // ✅ Discount
    const discount =
      price && offerPrice && productType !== "Clothing" && productType !== "Grocery"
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
      showItem,
      image,
      ImageType,
      ImageAddress,
      IconLink,
      price,
      offerPrice,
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
    };

    let updatedItem;

    // ✅ Product-type-specific updates
    switch (productType) {
      // ---------------- CLOTHING ----------------
      case "Clothing": {
        if (!clothing?.sizes || clothing.sizes.length === 0)
          return res
            .status(400)
            .json({ success: false, message: "Clothing sizes are required!" });

        const mappedSizes = clothing.sizes.map((s) => ({
          size: s.size,
          brand:s.brand,
          stock: s.stock || 0,
          price: s.price,
          offerPrice: s.offerPrice || null,
          discount:
            s.discount ??
            (s.price && s.offerPrice
              ? Math.round(((s.price - s.offerPrice) / s.price) * 100)
              : 0),
          gst: s.gst || 0,
          gstType: s.gstType || "exclusive",
        }));

        updatedItem = await Clothing.findByIdAndUpdate(
          id,
          { ...basePayload, sizes: mappedSizes },
          { new: true }
        );
        break;
      }

      // ---------------- GROCERY ----------------
      case "Grocery": {
        if (!grocery?.variants || grocery.variants.length === 0)
          return res.status(400).json({
            success: false,
            message: "Grocery variants are required!",
          });

        const variants = grocery.variants.map((v) => ({
          label: v.label,
          qty: v.qty,
          unit: v.unit,
          price: v.price,
          offerPrice: v.offerPrice || null,
          gst: v.gst || 0,
          gstType: v.gstType || "exclusive",
          discount:
            v.price && v.offerPrice
              ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
              : 0,
          stock: v.stock || 0,
          sku: v.sku || null,
          barcode: v.barcode || null,
        }));

        updatedItem = await Grocery.findByIdAndUpdate(
          id,
          {
            ...basePayload,
            variants,
            brand: grocery.brand || "",
            organic: grocery.organic || false,
            expiryDate: grocery.expiryDate || null,
            manufactureDate: grocery.manufactureDate || null,
            outOfStock: variants.every((v) => v.stock <= 0),
          },
          { new: true }
        );
        break;
      }
  // ---------------- GROCERY ----------------
      case "Footwear": {
        if (!footwear?.variants || footwear.variants.length === 0)
          return res.status(400).json({
            success: false,
            message: "Footer variants are required!",
          });

        const footwearVariants = footwear.variants.map((v) => ({
          size: v.size,
          color: v.color,
          brand: v.brand,
          price: v.price,
          offerPrice: v.offerPrice || null,
          gst: v.gst || 0,
          gstType: v.gstType || "exclusive",
          discount:
            v.price && v.offerPrice
              ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
              : 0,
          stock: v.stock || 0,
          sku: v.sku || null,
          barcode: v.barcode || null,
        }));

        updatedItem = await Footwear.findByIdAndUpdate(
          id,
          {
            ...basePayload,
            footwearVariants,
            brand: footwear.brand || "",
            organic: footwear.organic || false,
            expiryDate: footwear.expiryDate || null,
            manufactureDate: footwear.manufactureDate || null,
            outOfStock: footwearVariants.every((v) => v.stock <= 0),
          },
          { new: true }
        );
        break;
      }
      // ---------------- ELECTRONICS ----------------
   // ---------------- ELECTRONICS ----------------
case "Electronics": {
  if (
    !electronics?.variants ||
    !Array.isArray(electronics.variants) ||
    electronics.variants.length === 0
  ) {
    return res.status(400).json({
      success: false,
      message: "At least one electronics variant is required",
    });
  }

  const electronicsVariants = electronics.variants
    .filter(v => v.brand && v.model && v.price)
    .map(v => ({
      brand: v.brand,
      model: v.model,
      warranty: v.warranty || "",
      color: v.color || "",
      features: v.features || "",

      price: Number(v.price),
      offerPrice: v.offerPrice ? Number(v.offerPrice) : null,

      discount:
        v.price && v.offerPrice && v.offerPrice < v.price
          ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
          : 0,

      gst: v.gst ? Number(v.gst) : 0,
      gstType: v.gstType || "exclusive",

      stock: v.stock ? Number(v.stock) : 0,

      sku: v.sku || null,
      barcode: v.barcode || null,
    }));

  if (electronicsVariants.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid electronics variants",
    });
  }

  const outOfStock = electronicsVariants.every(v => v.stock <= 0);

  updatedItem = await Electronics.findByIdAndUpdate(
    id,
    {
      ...basePayload,
      electronicsVariants,
      outOfStock,
    },
    { new: true }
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
          { new: true }
        );
        break;
      }

      // ---------------- DEFAULT ----------------
      default: {
        updatedItem = await ItemModel.findByIdAndUpdate(
          id,
          { ...basePayload, outOfStock: price && price > 0 ? false : true },
          { new: true }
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
    const categoryObjectIds = categories.map((id) =>
      new mongoose.Types.ObjectId(id)
    );

    const products = await ItemModel.find({
      shopId,
      parentCategory: { $in: categoryObjectIds },  // ✅ match ObjectIds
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


// DELETE ITEM by ID only
export const DeleteItemById = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the item first
    const item = await ItemModel.findById(id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    // Delete image from Cloudinary if uploaded
    if (item.image?.public_id) {
      try {
        await cloudinary.uploader.destroy(item.image.public_id);
      } catch (err) {
        console.error("Cloudinary deletion error:", err);
      }
    }

    // Delete the item from DB
    await ItemModel.findByIdAndDelete(id);

    res.status(200).json({ success: true, message: "Item deleted successfully", data: item });
  } catch (err) {
    console.error("Delete Item Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
