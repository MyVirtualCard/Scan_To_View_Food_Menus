import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import ItemModel from "../models/Item.model.js";

//Create Category


export const CreateCategory = async (req, res) => {
  try {
    const { categoryName, availableDays, startTime, endTime, showCategory, shopUsername } = req.body || {};
    const userId = req.user.id;

    // Validation
    if (!categoryName || !availableDays || !startTime || !endTime || !shopUsername) {
      return res.status(400).json({
        success: false,
        message: "All fields including shopUsername are mandatory!",
      });
    }

    // Check if shop exists for the user and username
    const shop = await ShopModel.findOne({ userId, shopUsername });
    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found!",
      });
    };

    const checkCategoryNameExist=await CategoryModel.find({categoryName:categoryName});
    console.log(checkCategoryNameExist)
    if(checkCategoryNameExist.length>0){
        return res.status(404).json({
        success: false,
        message: "CategoryName Already Exist!",
      });
    }

    // Create category
    const category = await CategoryModel.create({
      userId,
      shopId: shop._id,
      shopUsername:shop.shopUsername,
      categoryName,
      availableDays,
      startTime,
      endTime,
      showCategory,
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

// /Fetch Shop Category

// GET /api/category/:shopUsername
export const GetCategoriesByShop = async (req, res) => {
  const { shopUsername } = req.params;

  try {
    const shop = await ShopModel.findOne({ shopUsername });
    

    if (!shop) {
      return res.status(404).json({ success: false, message: "Shop not found" });
    }

    const categories = await CategoryModel.find({ shopId: shop._id });

    res.status(200).json({ success: true, data: categories });
  } catch (err) {
    console.error("GetCategoriesByShop Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};


//Delete Specific Category Data
// export const deleteSpecificCategoryData = async (req, res) => {
//   try {
//     const {categoryName,id} = req.params.id;

//     let ExistCategory = await ItemModel.findOne({categoryName });
//     if (ExistCategory) {
//       return res.status(404).json({
//         success: false,
//         message: "Please delete all Items before deleting this Category!",
//       });
//     }

//     const Category = await CategoryModel.findByIdAndDelete(id);

//     if (!Category) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category not yet created!" });
//     }

//     return res
//       .status(200)
//       .json({ success: true, message: "Category Removed Successfully!" });
//   } catch (error) {
//     console.error("Error fetching Category:", error);
//     return res
//       .status(500)
//       .json({ success: false, message: "Failed to fetch Category." });
//   }
// };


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
    const Category = await CategoryModel.findByIdAndDelete(id); // ✅ FIXED

    if (!Category) {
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
