import CategoryModel from "../models/Category.model.js";

import cloudinary from "../config/cloudinary.js";
import multer from "multer";
import csv from "csv-parser";
import fs from "fs";
import xlsx from "xlsx";
import SubscriptionModel from "../models/Subscription.model.js";
import ShopModel from "../models/Shop.model.js";
import { PLAN_ITEM_LIMITS } from "../config/planLimits.js";
import { ItemModel } from "../models/Item.model.js";
import mongoose from "mongoose";
//Create Item

// export const CreateItem = async (req, res) => {
//   try {
//     const {
//       categoryName,
//       itemName,
//       description,
//       price,
//       offerPrice,
//       qty,
//       unit,
//       packOf,
//       showItem,
//       shopUsername,
//       outOfStock,
//       image,
//       ImageType,
//       ImageAddress,
//       IconLink,
//     } = req.body || {};
//     const userId = req.user.id;

//     // Validation
//     if (
//       !categoryName ||
//       !itemName ||
//       !description ||
//       !price ||
//       !shopUsername ||
//       !qty
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields including shopUsername are mandatory!",
//       });
//     }

//     // Check if shop exists for the user and username
//     const ExistCategory = await CategoryModel.findOne({ userId, shopUsername });
//     if (!ExistCategory) {
//       return res.status(404).json({
//         success: false,
//         message: "Category not found!",
//       });
//     }

//     const checkItemNameExist = await ItemModel.find({ itemName: itemName });
//     if (checkItemNameExist.length > 0) {
//       return res.status(404).json({
//         success: false,
//         message: "Item Already Exist!",
//       });
//     }

//     // Create category
//     const category = await ItemModel.create({
//       userId,
//       shopId: ExistCategory._id,
//       shopUsername: ExistCategory.shopUsername,
//       categoryName,
//       itemName,
//       description,
//       price,
//       offerPrice,
//       qty,
//       unit,
//       packOf,
//       showItem,

//       outOfStock,
//       image,
//       ImageType,
//       ImageAddress,
//       IconLink,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Item created successfully",
//       category,
//     });
//   } catch (err) {
//     console.error("CreateItem Error:", err.message);
//     res.status(500).json({
//       success: false,
//       message: "Server Error while creating Item",
//     });
//   }
// };

// export const CreateItem = async (req, res) => {
//   try {
//     const {
//       categoryName,
//       itemName,
//       description,
//       price,
//       offerPrice,
//       qty,
//       unit,
//       packOf,
//       showItem,
//       shopUsername,
//       outOfStock,
//       image,
//       ImageType,
//       ImageAddress,
//       IconLink,
//       productImageName
//     } = req.body || {};

//     const userId = req.user.id;

//     // ✅ Validation
//     if (
//       !categoryName ||
//       !itemName ||
//       !description ||
//       !price ||
//       !shopUsername ||
//       !qty
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields including shopUsername are mandatory!",
//       });
//     }

//     // ✅ Check shop exists
//     const shop = await ShopModel.findOne({ userId, shopUsername });
//     if (!shop) {
//       return res.status(404).json({ success: false, message: "Shop not found!" });
//     }

//     // ✅ Check category exists inside that shop
//     const ExistCategory = await CategoryModel.findOne({
//       shopId: shop._id,
//       categoryName,
//     });
//     if (!ExistCategory) {
//       return res.status(404).json({
//         success: false,
//         message: "Category not found in this shop!",
//       });
//     }

//     // ✅ Check active subscription
//     const activeSub = await SubscriptionModel.findOne({
//       userId,
//       status: "active",
//       endDate: { $gte: new Date() },
//     });

//     if (!activeSub) {
//       return res.status(403).json({
//         success: false,
//         message: "Plan not purchased yet. Please subscribe to add items!",
//       });
//     }

//     const planName = activeSub.planName;
//     const maxItems = PLAN_ITEM_LIMITS[planName];

//     if (!maxItems) {
//       return res.status(403).json({
//         success: false,
//         message: `Your current plan (${planName}) does not support item creation.`,
//       });
//     }

//     // ✅ Count existing items in this shop
//     const currentItemCount = await ItemModel.countDocuments({ shopId: shop._id });

//     if (currentItemCount >= maxItems) {
//       return res.status(403).json({
//         success: false,
//         message: `Your ${planName} allows only ${maxItems} items. Upgrade your plan to add more.`,
//       });
//     }

//     // ✅ Prevent duplicate item name inside same category + shop
//     const checkItemExist = await ItemModel.findOne({
//       shopId: shop._id,
//       categoryName,
//       itemName,
//     });

//     if (checkItemExist) {
//       return res.status(400).json({
//         success: false,
//         message: "Item name already exists in this category!",
//       });
//     }

//     // ✅ Create item
//     const item = await ItemModel.create({
//       userId,
//       shopId: shop._id,
//       shopUsername: shop.shopUsername,
//       categoryName,
//       itemName,
//       description,
//       price,
//       offerPrice,
//       qty,
//       unit,
//       packOf,
//       showItem,
//       outOfStock,
//       image,
//       ImageType,
//       ImageAddress,
//       IconLink,
//       productImageName
//     });

//     res.status(201).json({
//       success: true,
//       message: "Item created successfully",
//       item,
//     });
//   } catch (err) {
//     console.error("CreateItem Error:", err.message);
//     res.status(500).json({
//       success: false,
//       message: "Server Error while creating item",
//     });
//   }
// };

// /Fetch Shop All Items
// GET /api/item/:shopUsername

// export const GetItemByShop = async (req, res) => {
//   const { shopUsername } = req.params;

//   try {
//     const Category = await CategoryModel.findOne({
//       shopUsername: shopUsername,
//     });

//     if (!Category) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category not found!" });
//     }

//     const Items = await ItemModel.find({ shopId: Category._id });

//     res.status(200).json({ success: true, data: Items });
//   } catch (err) {
//     console.error("Get Items ByShop Error:", err.message);
//     res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// };

// export const CreateItem = async (req, res) => {
//   try {
//     const {
//       categoryName,
//       itemName,
//       description,
//       price,
//       offerPrice,
//       qty,
//       unit,
//       packOf,
//       showItem,
//       shopUsername,
//       outOfStock,
//       image,
//       ImageType,
//       ImageAddress,
//       IconLink,
//       productImageName,
//       parentCategory,
//       subCategory,
//       productType,

//       // 🟢 Type-specific fields
//       clothing,
//       grocery,
//       electronics,
//       furniture,
//       discount,
//     } = req.body || {};

//     const userId = req.user.id;

//     // ✅ Validation (generic)
//     if (!categoryName || !itemName || !description || !price || !shopUsername || !qty) {
//       return res.status(400).json({
//         success: false,
//         message: "All mandatory fields (categoryName, itemName, description, price, qty, shopUsername) are required!",
//       });
//     }

//     // ✅ Check shop exists
//     const shop = await ShopModel.findOne({ userId, shopUsername });
//     if (!shop) {
//       return res.status(404).json({ success: false, message: "Shop not found!" });
//     }

//     // ✅ Ensure category exists in this shop
//     const category = await CategoryModel.findOne({ shopId: shop._id, categoryName });
//     if (!category) {
//       return res.status(404).json({ success: false, message: "Category not found in this shop!" });
//     }

//     // ✅ Convert parentCategory & subCategory
//     let parentCategoryId = parentCategory;
//     let subCategoryId = subCategory;

//     if (parentCategory && !mongoose.Types.ObjectId.isValid(parentCategory)) {
//       const parentCatDoc = await CategoryModel.findOne({
//         shopId: shop._id,
//         categoryName: parentCategory,
//       });
//       if (parentCatDoc) parentCategoryId = parentCatDoc._id;
//     }

//     if (subCategory && !mongoose.Types.ObjectId.isValid(subCategory)) {
//       const subCatDoc = await CategoryModel.findOne({
//         shopId: shop._id,
//         categoryName: subCategory,
//       });
//       if (subCatDoc) subCategoryId = subCatDoc._id;
//     }

//     // ✅ Subscription check
//     let activeSub = await SubscriptionModel.findOne({ userId, status: "active" });
//     if (!activeSub) {
//       return res.status(403).json({
//         success: false,
//         message: "Plan not purchased yet. Please subscribe to add items!",
//       });
//     }

//     if (activeSub.planName !== "Free Plan" && activeSub.endDate < new Date()) {
//       return res.status(403).json({
//         success: false,
//         message: "Your subscription has expired. Please renew to add items!",
//       });
//     }

//     const planName = activeSub.planName;
//     const maxItems = PLAN_ITEM_LIMITS[planName];

//     const currentItemCount = await ItemModel.countDocuments({ shopId: shop._id });
//     if (currentItemCount >= maxItems) {
//       return res.status(403).json({
//         success: false,
//         message: `Your ${planName} allows only ${maxItems} items. Upgrade your plan to add more.`,
//       });
//     }

//     // ✅ Prevent duplicate items in same category
//     const duplicateItem = await ItemModel.findOne({
//       shopId: shop._id,
//       categoryName,
//       itemName,
//     });
//     if (duplicateItem) {
//       return res.status(400).json({
//         success: false,
//         message: "Item name already exists in this category!",
//       });
//     }

//     // ✅ Build item payload
//     const itemPayload = {
//       userId,
//       shopId: shop._id,
//       shopUsername: shop.shopUsername,
//       categoryName,
//       parentCategory: parentCategoryId,
//       subCategory: subCategoryId,
//       itemName,
//       description,
//       price,
//       offerPrice,
//       qty,
//       unit,
//       packOf,
//       showItem,
//       outOfStock,
//       image,
//       ImageType,
//       ImageAddress,
//       IconLink,
//       productImageName,
//       productType,
//       discount,
//     };

//     // ✅ Add type-specific data
//     if (productType === "Clothing") {
//       itemPayload.clothing = clothing;
//     }
//     if (productType === "Grocery") {
//       itemPayload.grocery = grocery;
//     }
//     if (productType === "Electronics") {
//       itemPayload.electronics = electronics;
//     }
//     if (productType === "Furniture") {
//       itemPayload.furniture = furniture;
//     }

//     // ✅ Create item
//     const item = await ItemModel.create(itemPayload);

//     res.status(201).json({
//       success: true,
//       message: "Item created successfully",
//       item,
//     });
//   } catch (err) {
//     console.error("CreateItem Error:", err.message);
//     res.status(500).json({
//       success: false,
//       message: "Server Error while creating item",
//     });
//   }
// };

export const CreateItem = async (req, res) => {
  try {
    const {
      categoryName,
      itemName,
      description,
      price,
      offerPrice,
      qty,
      unit,
      packOf,
      showItem,
      shopUsername,
      image,
      ImageType,
      ImageAddress,
      IconLink,
      productImageName,
      parentCategory,
      subCategory,
      productType,
      clothing,
      grocery,
      electronics,
      furniture,
    } = req.body || {};

    const userId = req.user.id;

    // ✅ Base validation
    if (!categoryName || !itemName || !description || !shopUsername) {
      return res.status(400).json({
        success: false,
        message:
          "All mandatory fields (categoryName, itemName, description, shopUsername) are required!",
      });
    }

    // ✅ Non-clothing requires top-level price & qty
    if (productType !== "Clothing") {
      if (!price || qty === undefined || qty === null) {
        return res.status(400).json({
          success: false,
          message: "Price & Qty are required for non-clothing products!",
        });
      }
    }

    // ✅ Clothing validation
    if (productType === "Clothing") {
      if (!clothing || !Array.isArray(clothing.sizes)) {
        return res.status(400).json({
          success: false,
          message: "Clothing sizes data is required!",
        });
      }

      const selectedSizes = clothing.sizes.filter((s) => s.selected);

      if (selectedSizes.length === 0) {
        return res.status(400).json({
          success: false,
          message: "At least one size must be selected for Clothing!",
        });
      }

      for (let size of selectedSizes) {
        if (!size.price || size.price <= 0) {
          return res.status(400).json({
            success: false,
            message: `Price is required for selected size: ${size.size}`,
          });
        }
        if (size.stock === undefined || size.stock === null) {
          return res.status(400).json({
            success: false,
            message: `Stock is required for selected size: ${size.size}`,
          });
        }
      }
    }

    // ✅ Check shop exists
    const shop = await ShopModel.findOne({ userId, shopUsername });
    if (!shop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not found!" });
    }

    // ✅ Ensure category exists in this shop
    const category = await CategoryModel.findOne({
      shopId: shop._id,
      categoryName,
    });
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found in this shop!",
      });
    }

    // ✅ Convert parentCategory & subCategory to ObjectId if needed
    let parentCategoryId = parentCategory;
    let subCategoryId = subCategory;

    if (parentCategory && !mongoose.Types.ObjectId.isValid(parentCategory)) {
      const parentCatDoc = await CategoryModel.findOne({
        shopId: shop._id,
        categoryName: parentCategory,
      });
      if (parentCatDoc) parentCategoryId = parentCatDoc._id;
    }

    if (subCategory && !mongoose.Types.ObjectId.isValid(subCategory)) {
      const subCatDoc = await CategoryModel.findOne({
        shopId: shop._id,
        categoryName: subCategory,
      });
      if (subCatDoc) subCategoryId = subCatDoc._id;
    }

    // ✅ Subscription check
    const activeSub = await SubscriptionModel.findOne({
      userId,
      status: "active",
    });

    if (!activeSub) {
      return res.status(403).json({
        success: false,
        message: "Plan not purchased yet. Please subscribe to add items!",
      });
    }

    if (activeSub.planName !== "Free Plan" && activeSub.endDate < new Date()) {
      return res.status(403).json({
        success: false,
        message:
          "Your subscription has expired. Please renew to add items!",
      });
    }

    const planName = activeSub.planName;
    const maxItems = PLAN_ITEM_LIMITS[planName];

    const currentItemCount = await ItemModel.countDocuments({
      shopId: shop._id,
    });

    if (currentItemCount >= maxItems) {
      return res.status(403).json({
        success: false,
        message: `Your ${planName} allows only ${maxItems} items. Upgrade your plan to add more.`,
      });
    }

    // ✅ Auto-calculate discount for non-clothing
    let discount = 0;
    if (productType !== "Clothing" && price && offerPrice) {
      discount = Math.round(((price - offerPrice) / price) * 100);
    }

    // ✅ Build item payload
    const itemPayload = {
      userId,
      shopId: shop._id,
      shopUsername: shop.shopUsername,
      categoryName,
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
      productImageName,
    };

    if (productType !== "Clothing") {
      itemPayload.price = price;
      itemPayload.offerPrice = offerPrice;
      itemPayload.qty = qty;
      itemPayload.unit = unit;
      itemPayload.packOf = packOf;
      itemPayload.discount = discount;
      itemPayload.outOfStock = qty <= 0;
    }

    if (productType === "Clothing" && clothing) {
      itemPayload.clothing = { sizes: clothing.sizes }; // ✅ must wrap in { sizes: [...] }
    }

    if (productType === "Grocery" && grocery) {
      itemPayload.grocery = grocery;
    }

    if (productType === "Electronics" && electronics) {
      itemPayload.electronics = electronics;
    }

    if (productType === "Furniture" && furniture) {
      itemPayload.furniture = furniture;
    }

    // ✅ Save item
    const item = await ItemModel.create(itemPayload);

    res.status(201).json({
      success: true,
      message: "Item created successfully",
      item,
    });
  } catch (err) {
    console.error("CreateItem Error:", err);
    res.status(500).json({
      success: false,
      message: "Server Error while creating item",
    });
  }
};

export const GetItemByShop = async (req, res) => {
  const { shopUsername } = req.params;
  const userId = req.user?.id; // ✅ Ensure logged-in user

  try {
    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized. Please login." });
    }

    // ✅ Find shop by username
    const shop = await ShopModel.findOne({ shopUsername, userId });
    if (!shop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not found!" });
    }

    // ✅ Get subscription without endDate restriction
    let activeSub = await SubscriptionModel.findOne({
      userId,
      status: "active",
    });

    if (!activeSub) {
      return res.status(403).json({
        success: false,
        message: "Plan not purchased yet. Please subscribe to view items!",
      });
    }

    // ✅ If not Free Plan → enforce expiry check
    if (activeSub.planName !== "Free Plan" && activeSub.endDate < new Date()) {
      return res.status(403).json({
        success: false,
        message: "Your subscription has expired. Please renew to view items!",
      });
    }

    // ✅ Plan limits
    const PLAN_ITEM_LIMITS = {
      "Free Plan": 50, // 🆓 Example: Free Plan = 50 items
      "Welcome Plan": 30,
      "Starter Plan": 75,
      "Business Plan": 150,
      "Premium Plan": 300,
         "Free Demo": 300,
    };

    const planName = activeSub.planName;
    const planLimit = PLAN_ITEM_LIMITS[planName] || 0;

    // ✅ Get all items for this shop
    const Items = await ItemModel.find({ shopId: shop._id });
    const usageCount = Items.length;

    res.status(200).json({
      success: true,
      data: Items,
      usage: usageCount,
      limit: planLimit,
      planName,
    });
  } catch (err) {
    console.error("❌ GetItemByShop Error:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal Server Error while fetching items",
    });
  }
};

export const GetItemByCategoryName = async (req, res) => {
  const { categoryName } = req.params;
  const userId = req.user?.id; // ✅ Safe access

  try {
    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized. Please login." });
    }

    // ✅ Check category exists for this user
    const Category = await CategoryModel.findOne({ categoryName, userId });
    if (!Category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
    }

    // ✅ Active subscription
    const activeSub = await SubscriptionModel.findOne({
      userId,
      status: "active",
      endDate: { $gte: new Date() },
    });

    // ✅ Plan limits for items
    const PLAN_ITEM_LIMITS = {
      "Welcome Plan": 30,
      "Starter Plan": 75,
      "Business Plan": 150,
      "Premium Plan": 300,
      "Free Plan": 300,
         "Free Demo": 300,
    };

    const planName = activeSub?.planName || "none";
    const planLimit = PLAN_ITEM_LIMITS[planName] || 0;

    // ✅ Current usage (all items under this shop/category)
    const Items = await ItemModel.find({
      categoryName,
      shopId: Category.shopId,
    });
    const usageCount = Items.length;

    res.status(200).json({
      success: true,
      data: Items,
      usage: usageCount,
      limit: planLimit,
      planName,
    });
  } catch (err) {
    console.error("❌ Get Items ByCategory Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const GetSpecificItemById = async (req, res) => {
  const { categoryName, id } = req.params;

  try {
    // Check if category exists
    const category = await CategoryModel.findOne({ categoryName });
    if (!category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
    }

    // Validate if ID is a valid MongoDB ObjectId
    if (!id || id === "null") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid item ID!" });
    }

    // Use findById instead of find with _id
    const item = await ItemModel.findById({ _id: id });
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found!" });
    }

    res.status(200).json({ success: true, data: item });
  } catch (err) {
    console.error("GetSpecificItemById Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// GET /api/item/:id
export const UpdateSpecificItemById = async (req, res) => {
  const { categoryName, id } = req.params;
  // Extract fields you want to allow to update (recommended)
  const {
    itemName,
    description,
    price,
    offerPrice,
    image,
    qty,
    unit,
    packOf,
    ImageType,
    ImageAddress,
    IconLink,
    showItem,
    outOfStock,
    productImageName,
  } = req.body;
  try {
    const Category = await CategoryModel.findOne({ categoryName });
    if (!Category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
    }
    const selectedItem = await ItemModel.findOne({ _id: id });
    if (!selectedItem) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found!" });
    }

    if (
      image?.public_id &&
      selectedItem?.image?.public_id &&
      image.public_id !== selectedItem.image.public_id
    ) {
      await cloudinary.uploader.destroy(selectedItem.image.public_id);
    }

    const updatedItem = await ItemModel.findByIdAndUpdate(
      id,
      {
        itemName,
        description,
        price,
        offerPrice,
        qty,
        unit,
        packOf,
        image,
        showItem,
        outOfStock,
        categoryName,
        ImageType,
        ImageAddress,
        IconLink,
        productImageName,
      },
      { new: true } // return updated document
    );
    if (!updatedItem) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found!" });
    }

    res
      .status(200)
      .json({ success: true, data: updatedItem, message: "Item Updated!" });
  } catch (err) {
    console.error("Update Item Error:", err); // log full error

    res.status(500).json({
      success: false,
      message: err?.message || "Internal Server Error",
      error: err, // optional: include full error in response (for dev only)
    });
  }
};

// export const DeleteItemByCategoryName = async (req, res) => {
//   const { categoryName, itemId } = req.params;

//   try {
//     // 1️⃣ Check category existence
//     const category = await CategoryModel.findOne({ categoryName });
//     if (!category) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category not found!" });
//     }

//     // 2️⃣ Find and delete the item
//     const deletedItem = await ItemModel.findOneAndDelete({
//       _id: itemId,
//       categoryName,
//     });

//     if (!deletedItem) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Item not found in this category!" });
//     }

//     // 3️⃣ Delete Cloudinary image if exists
//     if (deletedItem.image?.public_id) {
//       await cloudinary.uploader.destroy(deletedItem.image.public_id);
//     }

//     // 4️⃣ Send response
//     res.status(200).json({
//       success: true,
//       message: "Item deleted successfully",
//       data: deletedItem,
//     });
//   } catch (err) {
//     console.error("Delete Item Error:", err.message);
//     res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// };

//Get Single Product By Id
export const DeleteItemByCategoryName = async (req, res) => {
  const { categoryName, itemId } = req.params;

  try {
    // 1️⃣ Check category existence
    const category = await CategoryModel.findOne({ categoryName });
    if (!category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
    }

    // 2️⃣ Find and delete the item
    const deletedItem = await ItemModel.findOneAndDelete({
      _id: itemId,
      categoryName,
    });

    if (!deletedItem) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found in this category!" });
    }

    // 3️⃣ Delete Cloudinary image(s) if exists
    if (deletedItem.image) {
      if (Array.isArray(deletedItem.image)) {
        // Multiple images
        await Promise.all(
          deletedItem.image
            .filter((img) => img?.public_id)
            .map((img) => cloudinary.uploader.destroy(img.public_id))
        );
      } else if (deletedItem.image?.public_id) {
        // Single image
        await cloudinary.uploader.destroy(deletedItem.image.public_id);
      }
    }

    // 4️⃣ Send response
    res.status(200).json({
      success: true,
      message: "Item deleted successfully",
      data: deletedItem,
    });
  } catch (err) {
    console.error("Delete Item Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const GetSpecificProductById = async (req, res) => {
  const { id } = req.params;

  try {
    // Validate if ID is a valid MongoDB ObjectId

    if (!id || id === "null") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Product Id!" });
    }

    // Use findById instead of find with _id
    const item = await ItemModel.findById(id);
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found!" });
    }

    res.status(200).json({ success: true, data: item });
  } catch (err) {
    console.error("GetSpecificItemById Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const GetSpecificCategoryProducts = async (req, res) => {
  const { id } = req.params;

  try {
    if (!id || id === "null") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Product ID!" });
    }

    // Get the current product
    const currentItem = await ItemModel.findById(id);
    if (!currentItem) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found!" });
    }

    // Find all items in the same category (excluding the current one)
    const relatedItems = await ItemModel.find({
      categoryName: currentItem.categoryName,
      _id: { $ne: id },
    });

    res.status(200).json({
      success: true,
      item: currentItem,
      relatedItems: relatedItems || [],
    });
  } catch (err) {
    console.error("GetSpecificCategoryProducts Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};



// Fetch multiple products by IDs
// Fetch multiple products by IDs
export const GetMultipleProductsByIds = async (req, res) => {
  const { ids } = req.body; // Expecting { "ids": ["id1", "id2", ...] }

  try {
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No product IDs provided!" });
    }

    // Validate IDs (remove null/undefined/empty)
    const validIds = ids.filter((id) => id && id !== "null");

    if (validIds.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No valid product IDs!" });
    }

    const products = await ItemModel.find({ _id: { $in: validIds } });

    res.status(200).json({
      success: true,
      products: products || [],
    });
  } catch (err) {
    console.error("GetMultipleProductsByIds Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
