import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import { ItemModel } from "../models/Item.model.js";
import SubscriptionModel from "../models/Subscription.model.js";
import cloudinary from "../config/cloudinary.js";
import { PLAN_CATEGORY_LIMITS } from "../config/planLimits.js";
import mongoose from "mongoose";
import slugify from "slugify";
//Create Category



// export const CreateCategory = async (req, res) => {
//   try {
//     const {
//       categoryName,
//       availableDays,
//       categoryImageName,
//       startTime,
//       endTime,
//       showCategory,
//       shopUsername,
//       image,
//       ImageType,
//       ImageAddress,
//       banner,
//       BannerImageType,
//       BannerImageAddress,
//       description,
//       IconLink,
//     } = req.body || {};

//     const userId = req.user.id;

  

//     // ✅ Validation
//     if (!categoryName || !shopUsername) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields including shopUsername are mandatory!",
//       });
//     }

//     // ✅ Check if shop exists
//     const shop = await ShopModel.findOne({ userId, shopUsername });
//     if (!shop) {
//       return res.status(404).json({
//         success: false,
//         message: "Shop not found!",
//       });
//     }

//     // ✅ Get active subscription (Free Plan shouldn't require endDate check)
//     let activeSub = await SubscriptionModel.findOne({
//       userId,
//       status: "active",
//     });

//     if (!activeSub) {
//       return res.status(403).json({
//         success: false,
//         message: "Plan not purchased yet. Please subscribe to create categories!",
//       });
//     }

//     // ✅ If not Free Plan → ensure still valid (endDate check)
//     if (activeSub.planName !== "Free Plan" && activeSub.endDate < new Date()) {
//       return res.status(403).json({
//         success: false,
//         message: "Your subscription has expired. Please renew to create categories!",
//       });
//     }

//     const planName = activeSub.planName;
//     const maxCategories = PLAN_CATEGORY_LIMITS[planName];

//     if (!maxCategories) {
//       return res.status(403).json({
//         success: false,
//         message: `Your current plan (${planName}) does not support category creation.`,
//       });
//     }

//     // ✅ Count existing categories for this shop
//     const currentCategoryCount = await CategoryModel.countDocuments({
//       shopId: shop._id,
//     });

//     if (currentCategoryCount >= maxCategories) {
//       return res.status(403).json({
//         success: false,
//         message: `Your ${planName} allows only ${maxCategories} categories. Upgrade your plan to add more.`,
//       });
//     }

//     // ✅ Prevent duplicate category names
//     const duplicateCategory = await CategoryModel.findOne({
//       shopId: shop._id,
//       categoryName,
//     });

//     if (duplicateCategory) {
//       return res.status(400).json({
//         success: false,
//         message: "Category name already exists!",
//       });
//     }

//     // ✅ Create category
//     const category = await CategoryModel.create({
//       userId,
//       shopId: shop._id,
//       shopUsername: shop.shopUsername,
//       categoryName,
//       availableDays,
//       startTime,
//       endTime,
//       showCategory,
//       image,
//       ImageType,
//       ImageAddress,
//       IconLink,
//       banner,
//       BannerImageType,
//       BannerImageAddress,
//       description,
//       categoryImageName,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Category created successfully",
//       category,
//     });
//   } catch (err) {
//     console.error("CreateCategory Error:", err.message);
//     res.status(500).json({
//       success: false,
//       message: "Server Error while creating category",
//     });
//   }
// };
export const CreateCategory = async (req, res) => {
  try {
    const {
      categoryName,
    
      categoryImageName,
     
      showCategory,
      shopUsername,
      image,
      ImageType,
      ImageAddress,
      banner,
      BannerImageType,
      BannerImageAddress,
      description,
      IconLink,
      slug,
      sortOrder,
      status,
      metaTitle,
      metaDescription,
      metaKeywords,
      parentCategory,
    } = req.body || {};

    const userId = req.user.id;

    // ✅ Mandatory validation
    if (!categoryName || !shopUsername) {
      return res.status(400).json({
        success: false,
        message: "Category name and shopUsername are mandatory!",
      });
    }

    // ✅ Find shop
    const shop = await ShopModel.findOne({ userId, shopUsername });
    if (!shop) {
      return res.status(404).json({ success: false, message: "Shop not found!" });
    }

    // ✅ Validate subscription
    const activeSub = await SubscriptionModel.findOne({ userId, status: "active" });
    if (!activeSub) {
      return res.status(403).json({
        success: false,
        message: "Plan not purchased yet. Please subscribe to create categories!",
      });
    }

    if (activeSub.planName !== "Free Plan" && activeSub.endDate < new Date()) {
      return res.status(403).json({
        success: false,
        message: "Your subscription has expired. Please renew to create categories!",
      });
    }

    const planName = activeSub.planName;
    const maxCategories = PLAN_CATEGORY_LIMITS[planName];
    if (!maxCategories) {
      return res.status(403).json({
        success: false,
        message: `Your current plan (${planName}) does not support category creation.`,
      });
    }

    const currentCategoryCount = await CategoryModel.countDocuments({ shopId: shop._id });
    if (currentCategoryCount >= maxCategories) {
      return res.status(403).json({
        success: false,
        message: `Your ${planName} allows only ${maxCategories} categories. Upgrade to add more.`,
      });
    }

    // ✅ Generate slug
    let finalSlug = slug?.trim() || slugify(categoryName, { lower: true, strict: true });

    // ✅ Handle parentCategory
    let parentCategoryId = null;
    if (parentCategory) {
      if (mongoose.Types.ObjectId.isValid(parentCategory)) {
        const parent = await CategoryModel.findById(parentCategory);
        if (!parent) {
          return res.status(400).json({ success: false, message: "Invalid parent category ID" });
        }
        parentCategoryId = parent._id;
        // finalSlug = `${parent.slug}/${finalSlug}`;
            finalSlug = `${finalSlug}`;
      } else {
        // If it's a name string, find category by name in this shop
        const parent = await CategoryModel.findOne({
          categoryName: parentCategory,
          shopId: shop._id,
        });
        if (!parent) {
          return res.status(400).json({ success: false, message: "Invalid parent category name" });
        }
        parentCategoryId = parent._id;
        finalSlug = `${parent.slug}/${finalSlug}`;
      }
    }

    // ✅ Prevent duplicate slug
    const existingSlug = await CategoryModel.findOne({ shopId: shop._id, slug: finalSlug });
    if (existingSlug) {
      return res.status(400).json({ success: false, message: "Slug already exists for this shop." });
    }

    // ✅ Prevent duplicate category name
    const duplicateCategory = await CategoryModel.findOne({ shopId: shop._id, categoryName });
    if (duplicateCategory) {
      return res.status(400).json({ success: false, message: "Category name already exists!" });
    }

    // ✅ Create category
    const category = await CategoryModel.create({
      userId,
      shopId: shop._id,
      shopUsername: shop.shopUsername,
      categoryName,
      categoryImageName,
      
      showCategory,
      image,
      ImageType,
      ImageAddress,
      banner,
      BannerImageType,
      BannerImageAddress,
      description,
      IconLink,
      slug: finalSlug,
      sortOrder: sortOrder || 0,
      status: status || "active",
      metaTitle,
      metaDescription,
      metaKeywords,
      parentCategory: parentCategoryId,
    });

    res.status(201).json({ success: true, message: "Category created successfully", category });
  } catch (err) {
    console.error("CreateCategory Error:", err);
    res.status(500).json({ success: false, message: "Server Error while creating category" });
  }
};

// export const GetCategoryNamesByShop = async (req, res) => {
//   try {
//     const { shopUsername } = req.params; // or req.query
//     const userId = req.user?.id; // ✅ safe access
//     if (!shopUsername) {
//       return res.status(400).json({
//         success: false,
//         message: "shopUsername is required!",
//       });
//     }

//     // Find the shop first
//     const shop = await ShopModel.findOne({ shopUsername,userId });
//     if (!shop) {
//       return res.status(404).json({
//         success: false,
//         message: "Shop not found!",
//       });
//     }

//     // Fetch all category names for this shop
//     const categories = await CategoryModel.find(
//       { shopId: shop._id },
//       { categoryName: 1, _id: 0 } // only return categoryName
//     ).sort({ categoryName: 1 }); // optional: sort alphabetically

//     // Map to array of names
//     const categoryNames = categories.map(cat => cat.categoryName);

//     res.status(200).json({
//       success: true,
//       categoryNames,
//     });
//   } catch (err) {
//     console.error("GetCategoryNamesByShop Error:", err);
//     res.status(500).json({
//       success: false,
//       message: "Server error fetching categories",
//     });
//   }
// };


// controllers/Category.controller.js
export const GetCategoryNamesByShop = async (req, res) => {
  try {
    const { shopUsername } = req.params;
    const userId = req.user?.id;

 

    if (!shopUsername) {
      return res.status(400).json({
        success: false,
        message: "shopUsername is required!",
      });
    }

    // 1️⃣ Find the shop
    const shop = await ShopModel.findOne({ shopUsername, userId });
    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found!",
      });
    }

    // 2️⃣ Fetch all categories for this shop
    const categories = await CategoryModel.find(
      { shopId: shop._id },
      { categoryName: 1, parentCategory: 1 }
    ).lean();

    // 3️⃣ Separate parent & child
    const parentCategories = categories.filter((cat) => !cat.parentCategory);
    const childCategories = categories.filter((cat) => cat.parentCategory);

    // 4️⃣ Build category tree
    const categoryTree = parentCategories.map((parent) => ({
      parentCategory: parent.categoryName,
      children: childCategories
        .filter((child) => String(child.parentCategory) === String(parent._id))
        .map((child) => child.categoryName),
    }));


    // 5️⃣ Return everything
    res.status(200).json({
      success: true,
      allCategories: categories.map((c) => c.categoryName),
      parentCategories: parentCategories.map((p) => p.categoryName),
      childCategories: childCategories.map((c) => c.categoryName),
      categoryTree,
    });
  } catch (err) {
    console.error("GetCategoryNamesByShop Error:", err);
    res.status(500).json({
      success: false,
      message: "Server error fetching categories",
    });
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
//     const Category = await ShopModel.findOne({
//       shopUsername: shopUsername,
//     });
//     if (!Category) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category not found!" });
//     }

//     const category = await CategoryModel.find({ _id: id });

//      // 3️⃣ If it has a parentCategory ID, fetch its name
//     if (category.parentCategory) {
//       const parent = await CategoryModel.findById(category.parentCategory).select("categoryName");
//       category.parentCategoryName = parent ? parent.categoryName : null;
//     } else {
//       category.parentCategoryName = null;
//     }


//     res.status(200).json({ success: true, data: category });
//   } catch (err) {
//     console.error("Get Items ByCategory Error:", err.message);
//     res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// };

// export const UpdateSpecificCategoryById = async (req, res) => {
//   const { id } = req.params;
//   const {
//     availableDays,
//     startTime,
//     endTime,
//     showCategory,
//     image,
//     ImageType,
//     ImageAddress,
//     IconLink,
//     banner,
//     BannerImageType,
//     BannerImageAddress,
//     description,
//     categoryName, // ✅ allow categoryName update
//     categoryImageName
//   } = req.body;

//   try {
//     const selectedItem = await CategoryModel.findById(id);
//     if (!selectedItem) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category not found!" });
//     }

//     // ✅ Remove old images if updated
//     if (selectedItem.ImageType === "Upload_Image") {
//       if (
//         image?.public_id &&
//         selectedItem?.image?.public_id &&
//         image.public_id !== selectedItem.image.public_id
//       ) {
//         await cloudinary.uploader.destroy(selectedItem.image.public_id);
//       }
//     }

//     if (selectedItem.BannerImageType === "Upload_Image") {
//       if (
//         banner?.public_id &&
//         selectedItem?.banner?.public_id &&
//         banner.public_id !== selectedItem.banner.public_id
//       ) {
//         await cloudinary.uploader.destroy(selectedItem.banner.public_id);
//       }
//     }

//     const FinalshowCategory = showCategory === "on" || showCategory === true;

//     // ✅ Update Category
//     const updatedItem = await CategoryModel.findByIdAndUpdate(
//       id,
//       {
//         availableDays,
//         startTime,
//         endTime,
//         showCategory: FinalshowCategory,
//         image,
//         ImageType,
//         ImageAddress,
//         IconLink,
//         banner,
//         BannerImageType,
//         BannerImageAddress,
//         description,
//         categoryName, // ✅ update new name
//         categoryImageName
//       },
//       { new: true }
//     );

//     if (!updatedItem) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category Updation Failed!" });
//     }

//     // ✅ Update all items belonging to this category (by shopId + old categoryName)
//     if (categoryName && categoryName !== selectedItem.categoryName) {
//       await ItemModel.updateMany(
//         { shopId: selectedItem.shopId, categoryName: selectedItem.categoryName },
//         { $set: { categoryName: categoryName } }
//       );
//     }

//     res.status(200).json({
//       success: true,
//       data: updatedItem,
//       message: "Category & related items updated!",
//     });
//   } catch (err) {
//     console.error("Update Category Error:", err);

//     res.status(500).json({
//       success: false,
//       message: err?.message || "Internal Server Error",
//       error: err,
//     });
//   }
// };

export const GetSpecificCategoryById = async (req, res) => {
  const { shopUsername, id } = req.params;

  try {
    // 1️⃣ Find the shop
    const shop = await ShopModel.findOne({ shopUsername });
    if (!shop) {
      return res.status(404).json({ success: false, message: "Shop not found!" });
    }

    // 2️⃣ Find the category and populate parentCategory
    const category = await CategoryModel.findById(id)
      .populate({ path: "parentCategory", select: "categoryName -_id" }) // only return categoryName
      .lean(); // plain JS object

    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found!" });
    }

    // 3️⃣ Replace parentCategory object with just name for frontend
    category.parentCategoryName = category.parentCategory ? category.parentCategory.categoryName : null;
    delete category.parentCategory; // remove the ID/object

    res.status(200).json({ success: true, data: category });
  } catch (err) {
    console.error("Get Category ById Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// Utility function to recursively update child slugs
const updateChildSlugs = async (parentId, parentSlug) => {
  const children = await CategoryModel.find({ parentCategory: parentId });

  for (const child of children) {
    const oldSlug = child.slug;
    const newSlug = `${parentSlug}/${slugify(child.categoryName, { lower: true, strict: true })}`;

    if (newSlug !== oldSlug) {
      // Update child slug
      await CategoryModel.findByIdAndUpdate(child._id, { slug: newSlug });

      // 🔁 Recursively update deeper children
      await updateChildSlugs(child._id, newSlug);
    }
  }
};


// export const UpdateSpecificCategoryById = async (req, res) => {
//   const { id } = req.params;
//   const {
//     availableDays,
//     startTime,
//     endTime,
//     showCategory,
//     image,
//     ImageType,
//     ImageAddress,
//     IconLink,
//     banner,
//     BannerImageType,
//     BannerImageAddress,
//     description,
//     categoryName, // may change
//     categoryImageName,
//     parentCategory, // new field
//     slug, // optional
//     sortOrder,
//     status,
//     metaTitle,
//     metaDescription,
//     metaKeywords,
//   } = req.body;

//   try {
//     // ✅ Fetch current category
//     const selectedItem = await CategoryModel.findById(id);
//     if (!selectedItem) {
//       return res.status(404).json({ success: false, message: "Category not found!" });
//     }

//     // ✅ Remove old images if replaced
//     if (selectedItem.ImageType === "Upload_Image" && image?.public_id && selectedItem.image?.public_id && image.public_id !== selectedItem.image.public_id) {
//       await cloudinary.uploader.destroy(selectedItem.image.public_id);
//     }

//     if (selectedItem.BannerImageType === "Upload_Image" && banner?.public_id && selectedItem.banner?.public_id && banner.public_id !== selectedItem.banner.public_id) {
//       await cloudinary.uploader.destroy(selectedItem.banner.public_id);
//     }

//     const finalShowCategory = showCategory === "on" || showCategory === true;

//     // ✅ Handle parentCategory
//     let parentCategoryId = null;
//     let parentSlug = "";
//     if (parentCategory) {
//       if (mongoose.Types.ObjectId.isValid(parentCategory)) {
//         const parent = await CategoryModel.findById(parentCategory);
//         if (!parent) return res.status(400).json({ success: false, message: "Invalid parent category ID" });
//         parentCategoryId = parent._id;
//         parentSlug = parent.slug;
//       } else {
//         const parent = await CategoryModel.findOne({ categoryName: parentCategory, shopId: selectedItem.shopId });
//         if (!parent) return res.status(400).json({ success: false, message: "Invalid parent category name" });
//         parentCategoryId = parent._id;
//         parentSlug = parent.slug;
//       }
//     }

//     // ✅ Build final slug
//     let finalSlug = slug?.trim() || categoryName?.trim() || selectedItem.categoryName;
//     finalSlug = slugify(finalSlug, { lower: true, strict: true });
//     if (parentSlug) finalSlug = `${parentSlug}/${finalSlug}`;

//     // ✅ Check duplicate slug
//     const slugExists = await CategoryModel.findOne({ shopId: selectedItem.shopId, slug: finalSlug, _id: { $ne: id } });
//     if (slugExists) return res.status(400).json({ success: false, message: "Slug already exists for this shop." });

//     // ✅ Check duplicate categoryName
//     if (categoryName && categoryName !== selectedItem.categoryName) {
//       const nameExists = await CategoryModel.findOne({ shopId: selectedItem.shopId, categoryName, _id: { $ne: id } });
//       if (nameExists) return res.status(400).json({ success: false, message: "Category name already exists for this shop." });
//     }

//     // ✅ Update category
//     const updatedItem = await CategoryModel.findByIdAndUpdate(
//       id,
//       {
//         availableDays,
//         startTime,
//         endTime,
//         showCategory: finalShowCategory,
//         image,
//         ImageType,
//         ImageAddress,
//         IconLink,
//         banner,
//         BannerImageType,
//         BannerImageAddress,
//         description,
//         categoryName,
//         categoryImageName,
//         parentCategory: parentCategoryId,
//         slug: finalSlug,
//         sortOrder: sortOrder || selectedItem.sortOrder,
//         status: status || selectedItem.status,
//         metaTitle,
//         metaDescription,
//         metaKeywords,
//       },
//       { new: true }
//     );

//     // ✅ Update all related items if categoryName changed
//     if (categoryName && categoryName !== selectedItem.categoryName) {
//       await ItemModel.updateMany(
//         { shopId: selectedItem.shopId, categoryName: selectedItem.categoryName },
//         { $set: { categoryName } }
//       );
//     }

//     res.status(200).json({
//       success: true,
//       data: updatedItem,
//       message: ` ${selectedItem.categoryName} updated successfully!`,
//     });
//   } catch (err) {
//     console.error("Update Category Error:", err);
//     res.status(500).json({ success: false, message: "Server Error while updating category", error: err });
//   }
// };
export const UpdateSpecificCategoryById = async (req, res) => {
  const { id } = req.params;
  const {
   
    showCategory,
    image,
    ImageType,
    ImageAddress,
    IconLink,
    banner,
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
  } = req.body;

  try {
    const selectedItem = await CategoryModel.findById(id);
    if (!selectedItem) {
      return res.status(404).json({ success: false, message: "Category not found!" });
    }

    // ✅ Handle parentCategory lookup
    let parentCategoryId = null;
    let parentSlug = "";
    if (parentCategory) {
      if (mongoose.Types.ObjectId.isValid(parentCategory)) {
        const parent = await CategoryModel.findById(parentCategory);
        if (!parent) return res.status(400).json({ success: false, message: "Invalid parent category ID" });
        parentCategoryId = parent._id;
        parentSlug = parent.slug;
      } else {
        const parent = await CategoryModel.findOne({ categoryName: parentCategory, shopId: selectedItem.shopId });
        if (!parent) return res.status(400).json({ success: false, message: "Invalid parent category name" });
        parentCategoryId = parent._id;
        parentSlug = parent.slug;
      }
    }

    // ✅ Build new slug
    let finalSlug = slug?.trim() || categoryName?.trim() || selectedItem.categoryName;
    finalSlug = slugify(finalSlug, { lower: true, strict: true });
    if (parentSlug) finalSlug = `${finalSlug}`;

    // ✅ Check duplicate slug
    const slugExists = await CategoryModel.findOne({ shopId: selectedItem.shopId, slug: finalSlug, _id: { $ne: id } });
    if (slugExists) return res.status(400).json({ success: false, message: "Slug already exists for this shop." });

    // ✅ Update category
    const updatedItem = await CategoryModel.findByIdAndUpdate(
      id,
      {
       
        showCategory: showCategory === "on" || showCategory === true,
        image,
        ImageType,
        ImageAddress,
        IconLink,
        banner,
        BannerImageType,
        BannerImageAddress,
        description,
        categoryName,
        categoryImageName,
        parentCategory: parentCategoryId,
        slug: finalSlug,
        sortOrder: sortOrder || selectedItem.sortOrder,
        status: status || selectedItem.status,
        metaTitle,
        metaDescription,
        metaKeywords,
      },
      { new: true }
    );

    // ✅ Update child slugs recursively if slug changed
    if (selectedItem.slug !== finalSlug) {
      await updateChildSlugs(updatedItem._id, finalSlug);
    }

    // ✅ Update related items if categoryName changed
    if (categoryName && categoryName !== selectedItem.categoryName) {
      await ItemModel.updateMany(
        { shopId: selectedItem.shopId, categoryName: selectedItem.categoryName },
        { $set: { categoryName } }
      );
    }

    res.status(200).json({
      success: true,
      data: updatedItem,
      message: `${selectedItem.categoryName} updated successfully!`,
    });
  } catch (err) {
    console.error("Update Category Error:", err);
    res.status(500).json({ success: false, message: "Server Error while updating category", error: err });
  }
};

// export const deleteSpecificCategoryData = async (req, res) => {
//   try {
//     const { categoryName, id } = req.params; // ✅ FIXED

//     // Check if items exist in the category
//     const ExistCategory = await ItemModel.findOne({ categoryName });
//     if (ExistCategory) {
//       return res.status(404).json({
//         success: false,
//         message: "Please delete all Items before deleting this Category!",
//       });
//     }

//     // Delete the category
//     const Category = await CategoryModel.findById(id); // ✅ FIXED

//     if(Category){
//         if (Category.ImageType == "Upload_Image") {
//       if (
    
//         Category?.image?.public_id
 
//       ) {
//         await cloudinary.uploader.destroy(Category.image.public_id);
//       }
//     }

//     if (Category.BannerImageType == "Upload_Image") {
//       if (
 
//         Category?.banner?.public_id 
     
//       ) {
//         await cloudinary.uploader.destroy(Category.banner.public_id);
//       }
//     };
//  await CategoryModel.findByIdAndDelete(id); // ✅ FIXED
//     }else{
//       return res
//         .status(404)
//         .json({ success: false, message: "Category not yet created!" });
//     }

//     return res.status(200).json({
//       success: true,
//       message: "Category Removed Successfully!",
//     });
//   } catch (error) {
//     console.error("Error fetching Category:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch Category.",
//     });
//   }
// };
export const deleteSpecificCategoryData = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Find the category
    const Category = await CategoryModel.findById(id);
    if (!Category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
    }

    // ✅ Check if products exist under this category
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

    // ✅ Optionally: check if this is a parent with subcategories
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

      // Optionally auto-delete subcategories too
      await CategoryModel.deleteMany({ parentCategory: id });
    }

    // ✅ Delete Category Images if uploaded
    if (Category.ImageType === "Upload_Image" && Category?.image?.public_id) {
      await cloudinary.uploader.destroy(Category.image.public_id);
    }

    if (
      Category.BannerImageType === "Upload_Image" &&
      Category?.banner?.public_id
    ) {
      await cloudinary.uploader.destroy(Category.banner.public_id);
    }

    // ✅ Finally delete category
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
