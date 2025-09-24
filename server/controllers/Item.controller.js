// import mongoose from "mongoose";
// import ShopModel from "../models/Shop.model.js";
// import CategoryModel from "../models/Category.model.js";
// import SubscriptionModel from "../models/Subscription.model.js";
// import { PLAN_ITEM_LIMITS } from "../config/planLimits.js";

// import {
//   ItemModel,
//   Clothing,
//   Grocery,
//   Electronics,
//   Furniture,
// } from "../models/Item.model.js";
import mongoose from "mongoose";
import path from "path";
import DataUriParser from "datauri/parser.js";
import { v2 as cloudinary } from "cloudinary";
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
} from "../models/Item.model.js";

const parser = new DataUriParser();

cloudinary.config({
  cloud_name: process.env.Cloud_Name,
  api_key: process.env.Cloud_API_Key,
  api_secret: process.env.Cloud_Secret_Key,
});

/**
 * CREATE ITEM (with discriminators, discount & stock handling)
 */
// export const CreateItem = async (req, res) => {
//   try {
//     const {
//       itemName,
//       description,
//       price,
//       offerPrice,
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
//     } = req.body || {};

//     const userId = req.user.id;

//     // ✅ Required fields
//     if (!itemName || !description || !productType) {
//       return res.status(400).json({
//         success: false,
//         message: "itemName, description , productType are required!",
//       });
//     }

//     // ✅ Validate shop
//     const shop = await ShopModel.findOne({ userId, shopUsername });
//     if (!shop) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Shop not found" });
//     }




//     // ✅ Parent/SubCategory ID conversion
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

//     // ✅ Subscription check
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

//     // ✅ Plan item limit check
//     const maxItems = PLAN_ITEM_LIMITS[activeSub.planName] || 0;
//     const currentItemCount = await ItemModel.countDocuments({
//       shopId: shop._id,
//     });

//     if (currentItemCount >= maxItems) {
//       return res.status(403).json({
//         success: false,
//         message: `Your ${activeSub.planName} allows only ${maxItems} items`,
//       });
//     }

//     // ✅ Discount calculation (skip clothing since discount is per size)
//     let discount = 0;
//     if (price && offerPrice && productType !== "Clothing") {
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
//       discount,
//       productLabel,
//     };

//     let item;

//     // ✅ Product-type specific validation + creation
//     switch (productType) {
//       case "Clothing": {
//         if (!clothing?.sizes || clothing.sizes.length === 0) {
//           return res.status(400).json({
//             success: false,
//             message: "Clothing sizes are required!",
//           });
//         }

//         const selectedSizes = clothing.sizes.filter(
//           (s) => s.selected || (s.price && s.price > 0)
//         );

//         if (selectedSizes.length === 0) {
//           return res.status(400).json({
//             success: false,
//             message: "At least one clothing size must be selected!",
//           });
//         }

//         for (let size of selectedSizes) {
//           if (!size.price || size.price <= 0) {
//             return res.status(400).json({
//               success: false,
//               message: `Price required for selected size: ${size.size}`,
//             });
//           }
//           if (size.stock === undefined || size.stock === null) {
//             return res.status(400).json({
//               success: false,
//               message: `Stock required for selected size: ${size.size}`,
//             });
//           }
//         }

//         item = await Clothing.create({ ...basePayload, sizes: clothing.sizes });
//         break;
//       }

//       case "Grocery": {
//         if (!grocery?.unit || grocery.price === undefined) {
//           return res.status(400).json({
//             success: false,
//             message: "Grocery must include unit and price!",
//           });
//         }

//         item = await Grocery.create({
//           ...basePayload,
//           ...grocery,
//           outOfStock: grocery.qty !== undefined ? grocery.qty <= 0 : false,
//         });
//         break;
//       }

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
//           outOfStock:
//             electronics.qty !== undefined ? electronics.qty <= 0 : false,
//         });
//         break;
//       }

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
//           outOfStock: furniture.qty !== undefined ? furniture.qty <= 0 : false,
//         });
//         break;
//       }

//       default: {
//         // Fallback → simple item
//         item = await ItemModel.create({
//           ...basePayload,
//           outOfStock: price && price > 0 ? false : true,
//         });
//         break;
//       }
//     }

//     return res
//       .status(201)
//       .json({ success: true, message: "Item created", item });
//   } catch (err) {
//     console.error("CreateItem Error:", err);
//     return res.status(500).json({ success: false, message: "Server Error" });
//   }
// };
//  * GET ITEMS BY SHOP
export const CreateItem = async (req, res) => {
  try {
    const {
      itemName,
      description,
      price,
      offerPrice,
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

      // 🆕 Product Codes
      sku,        // optional (manual)
      barcode,    // optional (manual)
      hsnCode,    // optional (India tax)

      // 🆕 SEO / Meta fields
      metaTitle,
      metaDescription,
      metaKeywords,
      tags,
    } = req.body || {};

    const userId = req.user.id;

    // ✅ Required fields
    if (!itemName || !description || !productType) {
      return res.status(400).json({
        success: false,
        message: "itemName, description , productType are required!",
      });
    }

    // ✅ Validate shop
    const shop = await ShopModel.findOne({ userId, shopUsername });
    if (!shop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });
    }

    // ✅ Parent/SubCategory ID conversion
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

    // ✅ Subscription check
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

    // ✅ Plan item limit check
    const maxItems = PLAN_ITEM_LIMITS[activeSub.planName] || 0;
    const currentItemCount = await ItemModel.countDocuments({
      shopId: shop._id,
    });

    if (currentItemCount >= maxItems) {
      return res.status(403).json({
        success: false,
        message: `Your ${activeSub.planName} allows only ${maxItems} items`,
      });
    }

    // ✅ Discount calculation (skip clothing since discount is per size)
    let discount = 0;
    if (price && offerPrice && productType !== "Clothing") {
      discount = Math.round(((price - offerPrice) / price) * 100);
    }

    // ✅ Base payload (now with SEO + Product codes)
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
      discount,
      productLabel,

      // 🆕 Product codes
      sku,      // if missing, pre-save hook will auto-generate
      barcode,
      hsnCode,

      // 🆕 SEO fields
      metaTitle,
      metaDescription,
      metaKeywords,
      tags,
    };

    let item;

    // ✅ Product-type specific validation + creation
    switch (productType) {
      case "Clothing": {
        if (!clothing?.sizes || clothing.sizes.length === 0) {
          return res.status(400).json({
            success: false,
            message: "Clothing sizes are required!",
          });
        }

        const selectedSizes = clothing.sizes.filter(
          (s) => s.selected || (s.price && s.price > 0)
        );

        if (selectedSizes.length === 0) {
          return res.status(400).json({
            success: false,
            message: "At least one clothing size must be selected!",
          });
        }

        for (let size of selectedSizes) {
          if (!size.price || size.price <= 0) {
            return res.status(400).json({
              success: false,
              message: `Price required for selected size: ${size.size}`,
            });
          }
          if (size.stock === undefined || size.stock === null) {
            return res.status(400).json({
              success: false,
              message: `Stock required for selected size: ${size.size}`,
            });
          }
        }

        item = await Clothing.create({ ...basePayload, sizes: clothing.sizes });
        break;
      }

      case "Grocery": {
        if (!grocery?.unit || grocery.price === undefined) {
          return res.status(400).json({
            success: false,
            message: "Grocery must include unit and price!",
          });
        }

        item = await Grocery.create({
          ...basePayload,
          ...grocery,
          outOfStock: grocery.qty !== undefined ? grocery.qty <= 0 : false,
        });
        break;
      }

      case "Electronics": {
        if (!electronics?.brand || !electronics?.model) {
          return res.status(400).json({
            success: false,
            message: "Electronics must include brand and model!",
          });
        }

        item = await Electronics.create({
          ...basePayload,
          ...electronics,
          outOfStock:
            electronics.qty !== undefined ? electronics.qty <= 0 : false,
        });
        break;
      }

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
          outOfStock: furniture.qty !== undefined ? furniture.qty <= 0 : false,
        });
        break;
      }

      default: {
        // Fallback → simple item
        item = await ItemModel.create({
          ...basePayload,
          outOfStock: price && price > 0 ? false : true,
        });
        break;
      }
    }

    return res
      .status(201)
      .json({ success: true, message: "Item created", item });
  } catch (err) {
    console.error("CreateItem Error:", err);
    return res.status(500).json({ success: false, message: "Server Error" });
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
    const { slug } = req.params;

    if (!slug) {
      return res.status(400).json({
        success: false,
        message: "Slug is required",
      });
    }

    // Find item in any collection
    let item =
      (await ItemModel.findOne({ slug })) ||
      (await Clothing.findOne({ slug })) ||
      (await Grocery.findOne({ slug })) ||
      (await Electronics.findOne({ slug })) ||
      (await Furniture.findOne({ slug }));

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    // Populate category names
    let parentCategoryName = "";
    let subCategoryName = "";

    if (item.parentCategory) {
      const parentCat = await CategoryModel.findById(item.parentCategory);
      if (parentCat) parentCategoryName = parentCat.categoryName;
    }

    if (item.subCategory) {
      const subCat = await CategoryModel.findById(item.subCategory);
      if (subCat) subCategoryName = subCat.categoryName;
    }

    // Convert item to plain object and attach category names
    const itemData = item.toObject();
    itemData.parentCategoryName = parentCategoryName;
    itemData.subCategoryName = subCategoryName;

    res.status(200).json({
      success: true,
      item: itemData,
    });
  } catch (err) {
    console.error("GetItemBySlug Error:", err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
//Update
// export const UpdateItemById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const {
//       itemName,
//       description,
//       price,
//       offerPrice,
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
//     } = req.body || {};

//     const userId = req.user.id;
//     console.log(id);
//     // ✅ Validate item ID
//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid item ID" });
//     }

//     // ✅ Find shop (must belong to current user)
//     const shop = await ShopModel.findOne({ userId });
//     if (!shop) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Shop not found" });
//     }

//     // ✅ Convert parent/subcategory names → ObjectIds if needed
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

//     // ✅ Common payload
//     const basePayload = {
//       itemName,
//       description,
//       productType,
//       shopUsername,
//       parentCategory: parentCategoryId || null,
//       subCategory: subCategoryId || null,
//       showItem,
//       image,
//       ImageType,
//       ImageAddress,
//       IconLink,
//       price,
//       offerPrice,
//       productLabel,
//       discount:
//         price && offerPrice && productType !== "Clothing"
//           ? Math.round(((price - offerPrice) / price) * 100)
//           : 0,
//     };

//     let updatedItem;

//     // ✅ Update based on product type
//     switch (productType) {
//       case "Clothing": {
//         if (!clothing?.sizes || clothing.sizes.length === 0) {
//           return res.status(400).json({
//             success: false,
//             message: "At least one clothing size must be provided!",
//           });
//         }

//         const selectedSizes = clothing.sizes.filter(
//           (s) => s.selected || (s.price && s.price > 0)
//         );

//         if (selectedSizes.length === 0) {
//           return res.status(400).json({
//             success: false,
//             message: "At least one valid clothing size must be selected!",
//           });
//         }

//         updatedItem = await Clothing.findOneAndUpdate(
//           { _id: id },
//           { ...basePayload, sizes: clothing.sizes },
//           { new: true }
//         );
//         break;
//       }

//       case "Grocery": {
//         updatedItem = await Grocery.findOneAndUpdate(
//           { _id: id },
//           { ...basePayload, ...grocery, outOfStock: grocery?.qty <= 0 },
//           { new: true }
//         );
//         break;
//       }

//       case "Electronics": {
//         updatedItem = await Electronics.findOneAndUpdate(
//           { _id: id },
//           { ...basePayload, ...electronics, outOfStock: electronics?.qty <= 0 },
//           { new: true }
//         );
//         break;
//       }

//       case "Furniture": {
//         updatedItem = await Furniture.findOneAndUpdate(
//           { _id: id },
//           { ...basePayload, ...furniture, outOfStock: furniture?.qty <= 0 },
//           { new: true }
//         );
//         break;
//       }

//       default: {
//         updatedItem = await ItemModel.findOneAndUpdate(
//           { _id: id },
//           { ...basePayload, outOfStock: price && price > 0 ? false : true },
//           { new: true }
//         );
//         break;
//       }
//     }

//     if (!updatedItem) {
//       return res.status(404).json({
//         success: false,
//         message: "Item not found or update failed",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Item updated successfully",
//       item: updatedItem,
//     });
//   } catch (err) {
//     console.error("UpdateItemById Error:", err);
//     res.status(500).json({ success: false, message: "Server Error" });
//   }
// };
export const UpdateItemById = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      itemName,
      description,
      price,
      offerPrice,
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

      // ✅ New fields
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

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid item ID" });
    }

    // ✅ Find shop
    const shop = await ShopModel.findOne({ userId });
    if (!shop) {
      return res.status(404).json({ success: false, message: "Shop not found" });
    }

    // ✅ Convert categories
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

    // ✅ Slug handling
    let finalSlug = slug;
    if (!finalSlug && itemName) {
      finalSlug = slugify(itemName, { lower: true, strict: true });
    }

    // ✅ SKU handling
    let finalSku = sku;
    if (finalSku) {
      const exists = await ItemModel.findOne({ sku: finalSku, _id: { $ne: id } });
      if (exists) {
        return res.status(400).json({
          success: false,
          message: "SKU already exists, please choose another one",
        });
      }
    } else {
      let unique = false;
      let newSku;

      while (!unique) {
        const shortId = Math.random().toString(36).substring(2, 8).toUpperCase();
        let prefix = "ITEM";
        if (shop._id) prefix = shop._id.toString().slice(-4);
        else if (itemName) prefix = itemName.substring(0, 4).toUpperCase();

        newSku = `${prefix}-${shortId}`;
        const existing = await ItemModel.findOne({ sku: newSku, _id: { $ne: id } });
        if (!existing) unique = true;
      }

      finalSku = newSku;
    }

    // ✅ Common payload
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
      productLabel,
      slug: finalSlug,
      sku: finalSku,

      // ✅ New fields
      barcode,
      hsnCode,
      metaTitle,
      metaDescription,
      metaKeywords,
      tags,

      discount:
        price && offerPrice && productType !== "Clothing"
          ? Math.round(((price - offerPrice) / price) * 100)
          : 0,
    };

    let updatedItem;

    // ✅ Update based on product type
    switch (productType) {
      case "Clothing":
        if (!clothing?.sizes || clothing.sizes.length === 0) {
          return res.status(400).json({
            success: false,
            message: "At least one clothing size must be provided!",
          });
        }

        const selectedSizes = clothing.sizes.filter(
          (s) => s.selected || (s.price && s.price > 0)
        );

        if (selectedSizes.length === 0) {
          return res.status(400).json({
            success: false,
            message: "At least one valid clothing size must be selected!",
          });
        }

        updatedItem = await Clothing.findOneAndUpdate(
          { _id: id },
          { ...basePayload, sizes: clothing.sizes },
          { new: true }
        );
        break;

      case "Grocery":
        updatedItem = await Grocery.findOneAndUpdate(
          { _id: id },
          { ...basePayload, ...grocery, outOfStock: grocery?.qty <= 0 },
          { new: true }
        );
        break;

      case "Electronics":
        updatedItem = await Electronics.findOneAndUpdate(
          { _id: id },
          { ...basePayload, ...electronics, outOfStock: electronics?.qty <= 0 },
          { new: true }
        );
        break;

      case "Furniture":
        updatedItem = await Furniture.findOneAndUpdate(
          { _id: id },
          { ...basePayload, ...furniture, outOfStock: furniture?.qty <= 0 },
          { new: true }
        );
        break;

      default:
        updatedItem = await ItemModel.findOneAndUpdate(
          { _id: id },
          { ...basePayload, outOfStock: price && price > 0 ? false : true },
          { new: true }
        );
        break;
    }

    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Item not found or update failed",
      });
    }

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      item: updatedItem,
    });
  } catch (err) {
    console.error("UpdateItemById Error:", err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ✅ Helper function to decide model based on productType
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

//  * DELETE ITEM
// DELETE ITEM by ID only
export const DeleteItemById = async (req, res) => {
  try {
    const { id } = req.params;
    // Find and delete by ID
    const item = await ItemModel.findByIdAndDelete({ _id: id });

    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    }

    // Delete from Cloudinary if image exists
    if (item.image?.public_id) {
      await cloudinary.uploader.destroy(item.image.public_id);
    }

    res.json({ success: true, message: "Item deleted", data: item });
  } catch (err) {
    console.error("Delete Item Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
