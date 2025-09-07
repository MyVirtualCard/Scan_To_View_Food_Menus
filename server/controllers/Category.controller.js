import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import ItemModel from "../models/Item.model.js";
import SubscriptionModel from "../models/Subscription.model.js";
import cloudinary from "../config/cloudinary.js";
//Create Category

// Plan category limits
const PLAN_CATEGORY_LIMITS = {
  "Welcome Plan": 5,
  "Starter Plan": 10,
  "Business Plan": 15,
  "Premium Plan": 25,
  "Free Plan":25,
};


// GET /api/category/:shopUsername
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

//     // Validation
//     if (!categoryName || !shopUsername) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields including shopUsername are mandatory!",
//       });
//     }

//     // ✅ Check if shop exists for this user
//     const shop = await ShopModel.findOne({ userId, shopUsername });
//     if (!shop) {
//       return res.status(404).json({
//         success: false,
//         message: "Shop not found!",
//       });
//     }

//     // ✅ Get user's active subscription
//     const activeSub = await SubscriptionModel.findOne({
//       userId,
//       status: "active",
//       endDate: { $gte: new Date() },
//     });

//     if (!activeSub) {
//       return res.status(403).json({
//         success: false,
//         message: "Plan not purchased yet. Please subscribe to create categories!",
//       });
//     }

//     const planName = activeSub.planName; // e.g., Welcome, Starter, Business, Premium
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
//         message: `Your ${planName}  allows only ${maxCategories} categories. Upgrade your plan to add more.`,
//       });
//     }

//     // ✅ Prevent duplicate category names
//     const checkCategoryNameExist = await CategoryModel.findOne({
//       shopId: shop._id,
//       categoryName,
//     });

//     if (checkCategoryNameExist) {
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
//       categoryImageName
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
      availableDays,
      categoryImageName,
      startTime,
      endTime,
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
    } = req.body || {};

    const userId = req.user.id;

  

    // ✅ Validation
    if (!categoryName || !shopUsername) {
      return res.status(400).json({
        success: false,
        message: "All fields including shopUsername are mandatory!",
      });
    }

    // ✅ Check if shop exists
    const shop = await ShopModel.findOne({ userId, shopUsername });
    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found!",
      });
    }

    // ✅ Get active subscription (Free Plan shouldn't require endDate check)
    let activeSub = await SubscriptionModel.findOne({
      userId,
      status: "active",
    });

    if (!activeSub) {
      return res.status(403).json({
        success: false,
        message: "Plan not purchased yet. Please subscribe to create categories!",
      });
    }

    // ✅ If not Free Plan → ensure still valid (endDate check)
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

    // ✅ Count existing categories for this shop
    const currentCategoryCount = await CategoryModel.countDocuments({
      shopId: shop._id,
    });

    if (currentCategoryCount >= maxCategories) {
      return res.status(403).json({
        success: false,
        message: `Your ${planName} allows only ${maxCategories} categories. Upgrade your plan to add more.`,
      });
    }

    // ✅ Prevent duplicate category names
    const duplicateCategory = await CategoryModel.findOne({
      shopId: shop._id,
      categoryName,
    });

    if (duplicateCategory) {
      return res.status(400).json({
        success: false,
        message: "Category name already exists!",
      });
    }

    // ✅ Create category
    const category = await CategoryModel.create({
      userId,
      shopId: shop._id,
      shopUsername: shop.shopUsername,
      categoryName,
      availableDays,
      startTime,
      endTime,
      showCategory,
      image,
      ImageType,
      ImageAddress,
      IconLink,
      banner,
      BannerImageType,
      BannerImageAddress,
      description,
      categoryImageName,
    });

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      category,
    });
  } catch (err) {
    console.error("CreateCategory Error:", err.message);
    res.status(500).json({
      success: false,
      message: "Server Error while creating category",
    });
  }
};

// export const GetCategoriesByShop = async (req, res) => {
//   const { shopUsername } = req.params;

//   try {
//     const shop = await ShopModel.findOne({ shopUsername });

//     if (!shop) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Shop not found" });
//     }

//     const categories = await CategoryModel.find({ shopId: shop.id });

//     res.status(200).json({ success: true, data: categories });
//   } catch (err) {
//     console.error("GetCategoriesByShop Error:", err.message);
//     res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// };

// GET /api/SingleCategory/:CategorName/:id
// controllers/Category.controller.js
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



export const GetSpecificCategoryById = async (req, res) => {
  const { shopUsername, id } = req.params;

  try {
    const Category = await ShopModel.findOne({
      shopUsername: shopUsername,
    });
    if (!Category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
    }

    const Item = await CategoryModel.find({ _id: id });
    res.status(200).json({ success: true, data: Item });
  } catch (err) {
    console.error("Get Items ByCategory Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
// GET /api/category/:id

// export const UpdateSpecificCategoryById = async (req, res) => {
//   const { id } = req.params;
//   // Extract fields you want to allow to update (recommended)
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
//     categoryName,
//   } = req.body;
//   try {
//     // const Category = await ShopModel.findOne({ shopUsername });
//     // if (!Category) {
//     //   return res
//     //     .status(404)
//     //     .json({ success: false, message: "Category not found!" });
//     // }
//     const selectedItem = await CategoryModel.findOne({ _id: id });
//     if (!selectedItem) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category not found!" });
//     }

//     if (selectedItem.ImageType == "Upload_Image") {
//       if (
//         image?.public_id &&
//         selectedItem?.image?.public_id &&
//         image.public_id !== selectedItem.image.public_id
//       ) {
//         await cloudinary.uploader.destroy(selectedItem.image.public_id);
//       }
//     }

//     if (selectedItem.BannerImageType == "Upload_Image") {
//       if (
//         banner?.public_id &&
//         selectedItem?.banner?.public_id &&
//         banner.public_id !== selectedItem.banner.public_id
//       ) {
//         await cloudinary.uploader.destroy(selectedItem.banner.public_id);
//       }
//     }

//     const FinalshowCategory = showCategory === "on" || showCategory === true;

//     const updatedItem = await CategoryModel.findByIdAndUpdate(
//       id,
//       {
//         availableDays,
//         startTime,
//         endTime,
//         showCategory,
//         image,
//         ImageType,
//         ImageAddress,
//         IconLink,
//         banner,
//         BannerImageType,
//         BannerImageAddress,
//         description,
//         categoryName,
//       },
//       { new: true } // return updated document
//     );
//     if (!updatedItem) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category Updation Failed!" });
//     }

//     res
//       .status(200)
//       .json({ success: true, data: updatedItem, message: "Category Updated!" });
//   } catch (err) {
//     console.error("Update Category Error:", err); // log full error

//     res.status(500).json({
//       success: false,
//       message: err?.message || "Internal Server Error",
//       error: err, // optional: include full error in response (for dev only)
//     });
//   }
// };
export const UpdateSpecificCategoryById = async (req, res) => {
  const { id } = req.params;
  const {
    availableDays,
    startTime,
    endTime,
    showCategory,
    image,
    ImageType,
    ImageAddress,
    IconLink,
    banner,
    BannerImageType,
    BannerImageAddress,
    description,
    categoryName, // ✅ allow categoryName update
    categoryImageName
  } = req.body;

  try {
    const selectedItem = await CategoryModel.findById(id);
    if (!selectedItem) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
    }

    // ✅ Remove old images if updated
    if (selectedItem.ImageType === "Upload_Image") {
      if (
        image?.public_id &&
        selectedItem?.image?.public_id &&
        image.public_id !== selectedItem.image.public_id
      ) {
        await cloudinary.uploader.destroy(selectedItem.image.public_id);
      }
    }

    if (selectedItem.BannerImageType === "Upload_Image") {
      if (
        banner?.public_id &&
        selectedItem?.banner?.public_id &&
        banner.public_id !== selectedItem.banner.public_id
      ) {
        await cloudinary.uploader.destroy(selectedItem.banner.public_id);
      }
    }

    const FinalshowCategory = showCategory === "on" || showCategory === true;

    // ✅ Update Category
    const updatedItem = await CategoryModel.findByIdAndUpdate(
      id,
      {
        availableDays,
        startTime,
        endTime,
        showCategory: FinalshowCategory,
        image,
        ImageType,
        ImageAddress,
        IconLink,
        banner,
        BannerImageType,
        BannerImageAddress,
        description,
        categoryName, // ✅ update new name
        categoryImageName
      },
      { new: true }
    );

    if (!updatedItem) {
      return res
        .status(404)
        .json({ success: false, message: "Category Updation Failed!" });
    }

    // ✅ Update all items belonging to this category (by shopId + old categoryName)
    if (categoryName && categoryName !== selectedItem.categoryName) {
      await ItemModel.updateMany(
        { shopId: selectedItem.shopId, categoryName: selectedItem.categoryName },
        { $set: { categoryName: categoryName } }
      );
    }

    res.status(200).json({
      success: true,
      data: updatedItem,
      message: "Category & related items updated!",
    });
  } catch (err) {
    console.error("Update Category Error:", err);

    res.status(500).json({
      success: false,
      message: err?.message || "Internal Server Error",
      error: err,
    });
  }
};


export const deleteSpecificCategoryData = async (req, res) => {
  try {
    const { categoryName, id } = req.params; // ✅ FIXED

    // Check if items exist in the category
    const ExistCategory = await ItemModel.findOne({ categoryName });
    if (ExistCategory) {
      return res.status(404).json({
        success: false,
        message: "Please delete all Items before deleting this Category!",
      });
    }

    // Delete the category
    const Category = await CategoryModel.findById(id); // ✅ FIXED

    if(Category){
        if (Category.ImageType == "Upload_Image") {
      if (
    
        Category?.image?.public_id
 
      ) {
        await cloudinary.uploader.destroy(Category.image.public_id);
      }
    }

    if (Category.BannerImageType == "Upload_Image") {
      if (
 
        Category?.banner?.public_id 
     
      ) {
        await cloudinary.uploader.destroy(Category.banner.public_id);
      }
    };
 await CategoryModel.findByIdAndDelete(id); // ✅ FIXED
    }else{
      return res
        .status(404)
        .json({ success: false, message: "Category not yet created!" });
    }

    return res.status(200).json({
      success: true,
      message: "Category Removed Successfully!",
    });
  } catch (error) {
    console.error("Error fetching Category:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch Category.",
    });
  }
};
