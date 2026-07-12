import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import { ItemModel } from "../models/Item.model.js";
import SubscriptionModel from "../models/Subscription.model.js";
import cloudinary from "../config/cloudinary.js";
import { PLAN_CATEGORY_LIMITS } from "../config/planLimits.js";
import mongoose from "mongoose";
import slugify from "slugify";
import { generateUniqueCategorySlug } from "../utils/generateUniqueSlug.js";
//Create Category
// Utility to generate a unique slug
const generateUniqueSlug = async (Model, shopId, baseSlug) => {
  let slug = baseSlug;
  let counter = 1;
  while (await Model.findOne({ shopId, slug })) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }
  return slug;
};
export const finalizeCategoryImage = async (image, categoryId) => {
  if (!image?.public_id) return null;

  if (!image.public_id.startsWith("temp/")) return image;

  const filename = image.public_id.split("/").pop();
  const newPublicId = `categories/${categoryId}/image/${filename}`;

  if (image.public_id === newPublicId) return image;

  const result = await cloudinary.uploader.rename(
    image.public_id,
    newPublicId,
    { overwrite: true, invalidate: true }
  );

  return {
    url: result.secure_url,
    public_id: result.public_id,
  };
};



export const finalizeCategoryBanners = async (banners = [], categoryId) => {
  if (!Array.isArray(banners)) return [];

  const finalized = [];

  for (const banner of banners) {
    if (!banner?.public_id) continue;

    // already permanent
    if (!banner.public_id.startsWith("temp/")) {
      finalized.push(banner);
      continue;
    }

    // 🔑 extract filename safely
    const filename = banner.public_id.split("/").pop();

    const newPublicId = `categories/${categoryId}/banner/${filename}`;

    // ⛔ avoid rename-to-same-id
    if (banner.public_id === newPublicId) {
      finalized.push(banner);
      continue;
    }

    const result = await cloudinary.uploader.rename(
      banner.public_id,
      newPublicId,
      {
        overwrite: true,
        invalidate: true,
      }
    );

    finalized.push({
      url: result.secure_url,
      public_id: result.public_id,
    });
  }

  return finalized;
};


export const CreateCategory = async (req, res) => {
  try {
    const {
      categoryName,
      categoryImageName,
      showCategory = true,
      shopUsername,
      image,
      ImageType,
      ImageAddress,
      banner = [],
      BannerImageType,
      BannerImageAddress,
      description,
      slug,
      sortOrder = 0,
      status = "active",
      metaTitle,
      metaDescription,
      metaKeywords,
      parentCategory,
      categoryType
    } = req.body || {};

    const userId = req.user.id;

    /* ---------------- BASIC VALIDATION ---------------- */
    if (!categoryName || !shopUsername) {
      return res.status(400).json({
        success: false,
        message: "Category name and shopUsername are mandatory!",
      });
    }

    if (ImageType === "Upload_Image" && !image?.public_id) {
      return res.status(400).json({
        success: false,
        message: "Category image is required",
      });
    }

    /* ---------------- SHOP CHECK ---------------- */
    const shop = await ShopModel.findOne({ userId, shopUsername });
    if (!shop) {
      return res.status(404).json({ success: false, message: "Shop not found!" });
    }

    /* ---------------- SUBSCRIPTION ---------------- */
    const activeSub = await SubscriptionModel.findOne({
      userId,
      status: "active",
    });

    if (!activeSub) {
      return res.status(403).json({
        success: false,
        message: "Plan not purchased yet.",
      });
    }

    if (
      activeSub.planName !== "Free Plan" &&
      new Date(activeSub.endDate) < new Date()
    ) {
      return res.status(403).json({
        success: false,
        message: "Subscription expired.",
      });
    }

    const maxCategories = PLAN_CATEGORY_LIMITS[activeSub.planName];
    const currentCount = await CategoryModel.countDocuments({
      shopId: shop._id,
    });

    if (currentCount >= maxCategories) {
      return res.status(403).json({
        success: false,
        message: `Plan limit reached (${maxCategories})`,
      });
    }

    /* ---------------- SLUG ---------------- */
    const baseSlug =
      slug?.trim() ||
      slugify(categoryName, { lower: true, strict: true });

    let parentCategoryId = null;
    if (parentCategory) {
      const parent = await CategoryModel.findOne({
        _id: parentCategory,
        shopId: shop._id,
      });
      if (!parent) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid parent category" });
      }
      parentCategoryId = parent._id;
    }

    const finalSlug = await generateUniqueSlug(
      CategoryModel,
      shop._id,
      baseSlug
    );
const existingCategory = await CategoryModel.findOne({
  shopId: shop._id,
  categoryName: categoryName.trim()
});

if (existingCategory) {
  return res.status(400).json({
    success: false,
    message: "Category already exists in this shop"
  });
}
    /* ---------------- CREATE CATEGORY (NO ASSETS) ---------------- */
    const category = await CategoryModel.create({
      userId,
      shopId: shop._id,
      shopUsername: shop.shopUsername,
      categoryName,
      categoryImageName,
      showCategory,
      ImageType,
      ImageAddress,
      BannerImageType,
      BannerImageAddress,
      description,
      slug: finalSlug,
      sortOrder,
      status,
      metaTitle,
      metaDescription,
      metaKeywords,
      parentCategory: parentCategoryId,
      image: null,
      banner: [],
      categoryType
    });

    /* ---------------- FINALIZE ASSETS ---------------- */
    try {
      category.image = image
        ? await finalizeCategoryImage(image, category._id)
        : null;

      category.banner = Array.isArray(banner)
        ? await finalizeCategoryBanners(banner, category._id)
        : [];

      await category.save();
    } catch (assetErr) {
      console.error("Asset finalize failed:", assetErr);

      // rollback category if asset finalization fails
      await CategoryModel.findByIdAndDelete(category._id);

      return res.status(500).json({
        success: false,
        message: "Failed to finalize category assets",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
      category,
    });
  } catch (err) {

  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: "Category already exists in this shop"
    });
  }

  console.error("CreateCategory Error:", err);

  return res.status(500).json({
    success: false,
    message: "Server Error while creating category"
  });
}
};

export const ImportCategories = async (req, res) => {
  // const session = await mongoose.startSession();

  try {
    // session.startTransaction();

    const userId = req.user.id;
    const { shopUsername } = req.body;

    if (!shopUsername) {
      return res.status(400).json({
        success: false,
        message: "shopUsername is required",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "JSON file is required",
      });
    }

    /* ---------------- SHOP ---------------- */

    const shop = await ShopModel.findOne({
      userId,
      shopUsername,
    });

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    /* ---------------- SUBSCRIPTION ---------------- */

    const activeSub = await SubscriptionModel.findOne({
      userId,
      status: "active",
    });

    if (!activeSub) {
      return res.status(403).json({
        success: false,
        message: "No active subscription found",
      });
    }

    if (
      activeSub.planName !== "Free Plan" &&
      new Date(activeSub.endDate) < new Date()
    ) {
      return res.status(403).json({
        success: false,
        message: "Subscription expired",
      });
    }

    /* ---------------- READ JSON ---------------- */

    let categories;

    try {
      categories = JSON.parse(req.file.buffer.toString("utf8"));
    } catch (err) {
      return res.status(400).json({
        success: false,
        message: "Invalid JSON file",
      });
    }

    if (!Array.isArray(categories)) {
      return res.status(400).json({
        success: false,
        message: "JSON must contain an array of categories",
      });
    }

    /* ---------------- PLAN LIMIT ---------------- */

    const maxCategories =
      PLAN_CATEGORY_LIMITS[activeSub.planName] || Infinity;

    const currentCount = await CategoryModel.countDocuments({
      shopId: shop._id,
    });

    if (currentCount >= maxCategories) {
      return res.status(403).json({
        success: false,
        message: `Category limit reached (${maxCategories})`,
      });
    }

    /* ---------------- GENERATE NEW IDS ---------------- */

    const idMap = {};

    categories.forEach((cat) => {
      if (cat._id) {
        idMap[cat._id] = new mongoose.Types.ObjectId();
      }
    });

    const newCategories = [];
    const skipped = [];

    /* ---------------- BUILD NEW DATA ---------------- */

    for (const cat of categories) {
      const exists = await CategoryModel.findOne({
        shopId: shop._id,
        categoryName: cat.categoryName.trim(),
      });

      if (exists) {
        skipped.push(cat.categoryName);
        continue;
      }

      if (currentCount + newCategories.length >= maxCategories) {
        break;
      }

      const baseSlug =
        cat.slug ||
        slugify(cat.categoryName, {
          lower: true,
          strict: true,
        });

      const slug = await generateUniqueSlug(
        CategoryModel,
        shop._id,
        baseSlug
      );

      newCategories.push({
        _id: idMap[cat._id],

        userId,

        shopId: shop._id,

        shopUsername: shop.shopUsername,

        categoryName: cat.categoryName,

        categoryImageName: cat.categoryImageName || "",

        showCategory:
          cat.showCategory === undefined
            ? true
            : cat.showCategory,

        ImageType: cat.ImageType,

        ImageAddress: cat.ImageAddress,

        BannerImageType: cat.BannerImageType,

        BannerImageAddress: cat.BannerImageAddress,

        image: cat.image || null,

        banner: Array.isArray(cat.banner)
          ? cat.banner
          : [],

        description: cat.description,

        slug,

        sortOrder: cat.sortOrder || 0,

        status: cat.status || "active",

        metaTitle: cat.metaTitle,

        metaDescription: cat.metaDescription,

        metaKeywords: cat.metaKeywords,

        categoryType: cat.categoryType,

        parentCategory: cat.parentCategory
          ? idMap[cat.parentCategory]
          : null,
      });
    }

    /* ---------------- INSERT ---------------- */

    if (newCategories.length > 0) {
      // await CategoryModel.insertMany(newCategories, {
      //   session,
      // });
      await CategoryModel.insertMany(newCategories);
    }

    // await session.commitTransaction();
    // session.endSession();

    return res.status(201).json({
      success: true,
      imported: newCategories.length,
      skipped: skipped.length,
      skippedCategories: skipped,
      message: `${newCategories.length} categories imported successfully`,
    });
  } catch (err) {
    // await session.abortTransaction();
    // session.endSession();

    console.error("Import Categories Error:", err);

    return res.status(500).json({
      success: false,
      message: "Failed to import categories",
    });
  }
};
export const GetCategoryNamesByShop = async (req, res) => {
  try {
    const { shopUsername } = req.params;
    const { categoryType } = req.query; // ✅ from frontend
    const userId = req.user?.id;

    if (!shopUsername) {
      return res.status(400).json({
        success: false,
        message: "shopUsername is required!",
      });
    }

    // 1️⃣ Find shop
    const shop = await ShopModel.findOne({ shopUsername, userId }).lean();

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found!",
      });
    }

    // 2️⃣ Build filter
    const filter = {
      shopId: shop._id,
      status: "active",
    };

    // ✅ Apply categoryType filter if provided
    if (categoryType) {
      filter.categoryType = categoryType;
    }

    // 3️⃣ Fetch categories
    const categories = await CategoryModel.find(filter, {
      categoryName: 1,
      parentCategory: 1,
      ImageType: 1,
      image: 1,
      ImageAddress: 1,
      categoryType: 1,
    }).lean();

    if (!categories.length) {
      return res.status(200).json({
        success: true,
        categoryTree: [],
      });
    }
const productTypeAvailability = {
  Grocery: false,
  Clothing: false,
  Footwear: false,
  Electronics: false,
};

// mark available types
categories.forEach((cat) => {
  if (cat.categoryType) {
    const type = cat.categoryType;

    if (productTypeAvailability.hasOwnProperty(type)) {
      productTypeAvailability[type] = true;
    }
  }
});
    // 4️⃣ Image helper
    const getImage = (cat) => {
   console.log(cat.image)
      if (cat.ImageType === "Upload_Image") {
        return cat.image?.url || null;
      }
      return Array.isArray(cat.ImageAddress)
        ? cat.ImageAddress[0]
        : cat.ImageAddress || null;
    };

    // 5️⃣ Separate parent & child
    const parentCategories = categories.filter((cat) => !cat.parentCategory);
    const childCategories = categories.filter((cat) => cat.parentCategory);

    // 6️⃣ Build tree
    const categoryTree = parentCategories.map((parent) => ({
      _id: String(parent._id),
      name: parent.categoryName,
      image: getImage(parent),
      categoryType: parent.categoryType,

      children: childCategories
        .filter(
          (child) =>
            String(child.parentCategory) === String(parent._id)
        )
        .map((child) => ({
          _id: String(child._id),
          name: child.categoryName,
          image: getImage(child),
          categoryType: child.categoryType,
        })),
    }));

    return res.status(200).json({
      success: true,
      categoryTree,
      productTypeAvailability
    });

  } catch (err) {
    console.error("GetCategoryNamesByShop Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error fetching categories",
    });
  }
};

// export const GetCategoryNamesByShop = async (req, res) => {
//   try {
//     const { shopUsername } = req.params;
//     const userId = req.user?.id;

//     if (!shopUsername) {
//       return res.status(400).json({
//         success: false,
//         message: "shopUsername is required!",
//       });
//     }

//     // 1️⃣ Find shop
//     const shop = await ShopModel.findOne({ shopUsername, userId }).lean();

//     if (!shop) {
//       return res.status(404).json({
//         success: false,
//         message: "Shop not found!",
//       });
//     }

//     // 2️⃣ Fetch categories (include image fields)
//     const categories = await CategoryModel.find(
//       { shopId: shop._id },
//       {
//         categoryName: 1,
//         parentCategory: 1,
//         imageType: 1,
//         images: 1,
//         ImageAddress: 1,
//       }
//     ).lean();

//     if (!categories.length) {
//       return res.status(200).json({
//         success: true,
//         categoryTree: [],
//       });
//     }

//     // 3️⃣ Helper → get image safely
//     const getImage = (cat) => {
//       if (cat.imageType === "Upload_Image") {
//         return cat.images?.[0]?.url || null;
//       }
//       return Array.isArray(cat.ImageAddress)
//         ? cat.ImageAddress[0]
//         : cat.ImageAddress || null;
//     };

//     // 4️⃣ Separate parent & child
//     const parentCategories = categories.filter((cat) => !cat.parentCategory);
//     const childCategories = categories.filter((cat) => cat.parentCategory);

//     // 5️⃣ Build tree (clean structure)
//     const categoryTree = parentCategories.map((parent) => ({
//       _id: String(parent._id),
//       name: parent.categoryName,
//       image: getImage(parent),
//       imageType: parent.imageType || "none",

//       children: childCategories
//         .filter(
//           (child) =>
//             String(child.parentCategory) === String(parent._id)
//         )
//         .map((child) => ({
//           _id: String(child._id),
//           name: child.categoryName,
//           image: getImage(child),
//           imageType: child.imageType || "none",
//         })),
//     }));

//     // 6️⃣ Send clean response
//     return res.status(200).json({
//       success: true,
//       categoryTree,
//     });

//   } catch (err) {
//     console.error("GetCategoryNamesByShop Error:", err);
//     return res.status(500).json({
//       success: false,
//       message: "Server error fetching categories",
//     });
//   }
// };
//Update Catwgory form base build this

export const GetCategoriesForEdit = async (req, res) => {
  try {
    const { shopUsername } = req.params;
    const userId = req.user?.id;

    if (!shopUsername) {
      return res.status(400).json({
        success: false,
        message: "shopUsername is required!",
      });
    }

    // 1️⃣ Find shop
    const shop = await ShopModel.findOne({ shopUsername, userId }).lean();
    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found!",
      });
    }

    // 2️⃣ Fetch categories (KEEP IDS)
    const categories = await CategoryModel.find(
      { shopId: shop._id },
      {
        categoryName: 1,
        parentCategory: 1,
        slug: 1,
      }
    ).lean();

    // 3️⃣ Normalize response for frontend
    const normalized = categories.map((c) => ({
      _id: c._id,
      categoryName: c.categoryName,
      parentCategory: c.parentCategory || null,
      slug: c.slug,
    }));

    return res.status(200).json({
      success: true,
      categories: normalized,
    });
  } catch (err) {
    console.error("GetCategoriesForEdit Error:", err);
    res.status(500).json({
      success: false,
      message: "Server error fetching categories",
    });
  }
};

export const GetCategoriesForRelation = async (req, res) => {
  try {
    const { shopUsername } = req.params;
    const userId = req.user.id;

    const shop = await ShopModel.findOne({ shopUsername, userId });
    if (!shop) {
      return res.status(404).json({ success: false });
    }

    const categories = await CategoryModel.find(
      { shopId: shop._id },
      { _id: 1, categoryName: 1 }
    ).sort({ categoryName: 1 });

    res.status(200).json({
      success: true,
      categories,
    });
  } catch (err) {
    console.error("GetCategoriesForRelation Error:", err);
    res.status(500).json({ success: false });
  }
};

export const GetCategoriesByShop = async (req, res) => {
  try {
    const { shopUsername } = req.params;
    const userId = req.user?.id; // ✅ safe access

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login.",
      });
    }

    // ✅ Fetch shop
    const shop = await ShopModel.findOne({ shopUsername, userId });
    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found!",
      });
    }

    // ✅ Get subscription without expiry filter
    let activeSub = await SubscriptionModel.findOne({
      userId,
      status: "active",
    });

    if (!activeSub) {
      return res.status(403).json({
        success: false,
        message:
          "Plan not purchased yet. Please subscribe to access categories!",
      });
    }

    // ✅ If NOT Free Plan → enforce expiry check
    if (activeSub.planName !== "Free Plan" && activeSub.endDate < new Date()) {
      return res.status(403).json({
        success: false,
        message:
          "Your subscription has expired. Please renew to access categories!",
      });
    }

    // ✅ Category limits
    const PLAN_CATEGORY_LIMITS = {
      "Free Plan": 25,
      "Welcome Plan": 5,
      "Starter Plan": 10,
      "Business Plan": 15,
      "Premium Plan": 25,
       "Free Demo": 25,
    };

    const planName = activeSub.planName;
    const planLimit = PLAN_CATEGORY_LIMITS[planName] || 0;

    // ✅ Current usage
    const categories = await CategoryModel.find({ shopId: shop._id });
    const usageCount = categories.length;

    res.json({
      success: true,
      data: categories,
      usage: usageCount,
      limit: planLimit,
      planName,
    });
  } catch (err) {
    console.error("❌ GetCategoriesByShop Error:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal Server Error while fetching categories",
    });
  }
};
export const GetAllTypeCategories= async (req, res) => {
  try {
    const { shopUsername } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized. Please login." });
    }

    // ✅ Fetch shop
    const shop = await ShopModel.findOne({ shopUsername, userId });
    if (!shop) {
      return res.status(404).json({ success: false, message: "Shop not found!" });
    }

    // ✅ Subscription check
    let activeSub = await SubscriptionModel.findOne({ userId, status: "active" });
    if (!activeSub) {
      return res.status(403).json({ success: false, message: "Plan not purchased yet." });
    }

    if (activeSub.planName !== "Free Plan" && activeSub.endDate < new Date()) {
      return res.status(403).json({ success: false, message: "Your subscription has expired." });
    }

    // ✅ Category limits
    const PLAN_CATEGORY_LIMITS = {
      "Free Plan": 25,
      "Welcome Plan": 5,
      "Starter Plan": 10,
      "Business Plan": 15,
      "Premium Plan": 25,
         "Free Demo": 25,
    };
    const planName = activeSub.planName;
    const planLimit = PLAN_CATEGORY_LIMITS[planName] || 0;

    // ✅ Fetch all categories
    const allCategories = await CategoryModel.find({ shopId: shop._id }).lean();

    // ✅ Split into parent + child
    const parentCategories = allCategories.filter(cat => !cat.parentCategory);
    const childCategories = allCategories.filter(cat => cat.parentCategory);

    res.json({
      success: true,
      data: {
        allCategories,
        parentCategories,
        childCategories,
      },
      usage: allCategories.length,
      limit: planLimit,
      planName,
    });
  } catch (err) {
    console.error("❌ GetCategoriesByShop Error:", err.message);
    res.status(500).json({
      success: false,
      message: "Internal Server Error while fetching categories",
    });
  }
};

// export const GetSpecificCategoryById = async (req, res) => {
//   const { shopUsername, id } = req.params;

//   try {
//     // 1️⃣ Find the shop
//     const shop = await ShopModel.findOne({ shopUsername });
//     if (!shop) {
//       return res.status(404).json({ success: false, message: "Shop not found!" });
//     }

//     // 2️⃣ Find the category and populate parentCategory
//     const category = await CategoryModel.findById(id)
//       .populate({ path: "parentCategory", select: "categoryName -_id" }) // only return categoryName
//       .lean(); // plain JS object

//     if (!category) {
//       return res.status(404).json({ success: false, message: "Category not found!" });
//     }

//     // 3️⃣ Replace parentCategory object with just name for frontend
//     category.parentCategoryName = category.parentCategory ? category.parentCategory.categoryName : null;
//     delete category.parentCategory; // remove the ID/object

//     res.status(200).json({ success: true, data: category });
//   } catch (err) {
//     console.error("Get Category ById Error:", err.message);
//     res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// };
// Utility function to recursively update child slugs
export const GetSpecificCategoryById = async (req, res) => {
  const { shopUsername, id } = req.params;

  try {
    // 1️⃣ Find shop
    const shop = await ShopModel.findOne({ shopUsername }).lean();
    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found!",
      });
    }

    // 2️⃣ Find category (KEEP parentCategory ID)
    const category = await CategoryModel.findOne({
      _id: id,
      shopId: shop._id,
    })
      .populate({
        path: "parentCategory",
        select: "categoryName", // keep _id by default
      })
      .lean();

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found!",
      });
    }

    // 3️⃣ Normalize response (SAFE)
    res.status(200).json({
      success: true,
      data: {
        ...category,

        // explicit fields for frontend clarity
        parentCategoryId: category.parentCategory?._id || "",
        parentCategoryName: category.parentCategory?.categoryName || "",
      },
    });
  } catch (err) {
    console.error("Get Category ById Error:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const updateChildSlugs = async (parentId, parentSlug) => {
  const children = await CategoryModel.find({ parentCategory: parentId });

  for (const child of children) {
    const oldSlug = child.slug;
    // const newSlug = `${parentSlug}/${slugify(child.categoryName, { lower: true, strict: true })}`;
   const newSlug = `${slugify(child.categoryName, { lower: true, strict: true })}`;
    if (newSlug !== oldSlug) {
      // Update child slug
      await CategoryModel.findByIdAndUpdate(child._id, { slug: newSlug });

      // 🔁 Recursively update deeper children
      await updateChildSlugs(child._id, newSlug);
    }
  }
};

export const UpdateSpecificCategoryById = async (req, res) => {
  const { id } = req.params;
  const {
    showCategory,
    image,
    ImageType,
    ImageAddress,
    banner = [],
    BannerImageType,
    BannerImageAddress,
    description,
    categoryName,
    categoryImageName,
    parentCategory,
    slug,
    sortOrder,
    status,
    metaTitle,
    metaDescription,
    metaKeywords,
categoryType
  } = req.body;

  try {
    const category = await CategoryModel.findById(id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found!" });
    }

    /* ---------------- PARENT CATEGORY ---------------- */
    let parentCategoryId = null;
    if (parentCategory) {
      const parent = await CategoryModel.findOne({
        _id: parentCategory,
        shopId: category.shopId,
      });
      if (!parent) {
        return res.status(400).json({ success: false, message: "Invalid parent category" });
      }
      parentCategoryId = parent._id;
    }

    /* ---------------- SLUG ---------------- */
    let finalSlug = slugify(
      slug?.trim() || categoryName || category.categoryName,
      { lower: true, strict: true }
    );

    const slugExists = await CategoryModel.findOne({
      shopId: category.shopId,
      slug: finalSlug,
      _id: { $ne: id },
    });

    if (slugExists) {
      return res.status(400).json({
        success: false,
        message: "Slug already exists for this shop.",
      });
    }

    /* ================= IMAGE FINALIZE ================= */
    let finalizedImage = category.image;

    if (image?.public_id) {
      finalizedImage = await finalizeCategoryImage(image, category._id);

      // delete old image if replaced
      if (
        category.image?.public_id &&
        category.image.public_id !== finalizedImage?.public_id
      ) {
        await cloudinary.uploader.destroy(category.image.public_id);
      }
    }

    /* ================= BANNERS FINALIZE ================= */
    const finalizedBanners = await finalizeCategoryBanners(
      Array.isArray(banner) ? banner : [],
      category._id
    );

    // delete removed banners
    const oldBannerIds = (category.banner || []).map(b => b.public_id);
    const newBannerIds = finalizedBanners.map(b => b.public_id);

    const bannersToDelete = oldBannerIds.filter(
      id => !newBannerIds.includes(id)
    );

    for (const public_id of bannersToDelete) {
      await cloudinary.uploader.destroy(public_id);
    }

    /* ================= UPDATE CATEGORY ================= */
    const updatedCategory = await CategoryModel.findByIdAndUpdate(
      id,
      {
        showCategory: showCategory === true || showCategory === "on",
        categoryName,
        categoryType,
        categoryImageName,
        description,
        ImageType,
        ImageAddress,
        BannerImageType,
        BannerImageAddress,
        image: finalizedImage,
        banner: finalizedBanners,
        parentCategory: parentCategoryId,
        slug: finalSlug,
        sortOrder: Number(sortOrder ?? category.sortOrder),
        status: status || category.status,
        metaTitle,
        metaDescription,
        metaKeywords,
      },
      { new: true }
    );

    /* ================= UPDATE CHILD SLUGS ================= */
    if (category.slug !== finalSlug) {
      await updateChildSlugs(updatedCategory._id, finalSlug);
    }

    /* ================= UPDATE ITEMS ================= */
    if (categoryName && categoryName !== category.categoryName) {
      await ItemModel.updateMany(
        { shopId: category.shopId, categoryName: category.categoryName },
        { $set: { categoryName } }
      );
    }

    return res.status(200).json({
      success: true,
      data: updatedCategory,
      message: "Category updated successfully",
    });
  } catch (err) {
    console.error("Update Category Error:", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const deleteSpecificCategoryData = async (req, res) => {
  try {
    const { id } = req.params;

    const Category = await CategoryModel.findById(id);
    if (!Category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
    }

    // Check for items under this category or subcategories
    const ExistItems = await ItemModel.findOne({
      $or: [{ parentCategory: id }, { subCategory: id }],
    });
    if (ExistItems) {
      return res.status(400).json({
        success: false,
        message:
          "Please delete all products under this Category or Subcategory before deleting it!",
      });
    }

    // Delete subcategories and check items under them
    const SubCategories = await CategoryModel.find({ parentCategory: id });
    if (SubCategories.length > 0) {
      const subCategoryIds = SubCategories.map((s) => s._id);
      const ExistSubItems = await ItemModel.findOne({
        subCategory: { $in: subCategoryIds },
      });
      if (ExistSubItems) {
        return res.status(400).json({
          success: false,
          message:
            "Please delete all products under Subcategories before deleting this Category!",
        });
      }
      await CategoryModel.deleteMany({ parentCategory: id });
    }

    // Delete main image if uploaded
    if (Category.ImageType === "Upload_Image") {
      if (Array.isArray(Category.image)) {
        for (const img of Category.image) {
          if (img.public_id) await cloudinary.uploader.destroy(img.public_id);
        }
      } else if (Category.image?.public_id) {
        await cloudinary.uploader.destroy(Category.image.public_id);
      }
    }

    // Delete banner(s) if uploaded
    if (Category.BannerImageType === "Upload_Image") {
      if (Array.isArray(Category.banner)) {
        for (const b of Category.banner) {
          if (b.public_id) await cloudinary.uploader.destroy(b.public_id);
        }
      } else if (Category.banner?.public_id) {
        await cloudinary.uploader.destroy(Category.banner.public_id);
      }
    }

    // Finally delete the category
    await CategoryModel.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully!",
    });
  } catch (error) {
    console.error("Error deleting Category:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete Category.",
    });
  }
};


export const deleteCategoryBanner = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { public_id } = req.body;

    if (!public_id) {
      return res.status(400).json({
        success: false,
        message: "public_id is required",
      });
    }

    const category = await CategoryModel.findById(categoryId);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    if (!Array.isArray(category.banner) || category.banner.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No category banners to delete",
      });
    }

    const bannerIndex = category.banner.findIndex(
      (b) => b.public_id === public_id
    );

    if (bannerIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Banner not found in category",
      });
    }

    /* ---------------- CLOUDINARY DELETE ---------------- */
    try {
      await cloudinary.uploader.destroy(public_id);
    } catch (cloudErr) {
      // 🔥 DO NOT FAIL HARD — log only
      console.error("Cloudinary delete failed:", cloudErr.message);
    }

    /* ---------------- REMOVE FROM DB ---------------- */
    category.banner.splice(bannerIndex, 1);
    await category.save();

    return res.status(200).json({
      success: true,
      message: "Category banner deleted successfully",
      bannerCount: category.banner.length,
    });
  } catch (err) {
    console.error("Delete category banner error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error while deleting category banner",
    });
  }
};
