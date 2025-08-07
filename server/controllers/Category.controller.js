import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import ItemModel from "../models/Item.model.js";

import cloudinary from "../config/cloudinary.js";
//Create Category

export const CreateCategory = async (req, res) => {
  try {
    const {
      categoryName,
      availableDays,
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

    // Validation
    if (
      !categoryName ||
      // !availableDays ||
      // !startTime ||
      // !endTime ||
      !shopUsername
    ) {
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
    }

    const checkCategoryNameExist = await CategoryModel.find({
      categoryName: categoryName,
    });
    console.log(checkCategoryNameExist);
    if (checkCategoryNameExist.length > 0) {
      return res.status(404).json({
        success: false,
        message: "CategoryName Already Exist!",
      });
    }

    // Create category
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
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });
    }

    const categories = await CategoryModel.find({ shopId: shop.id });

    res.status(200).json({ success: true, data: categories });
  } catch (err) {
    console.error("GetCategoriesByShop Error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// GET /api/SingleCategory/:CategorName/:id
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

export const UpdateSpecificCategoryById = async (req, res) => {
  const { id } = req.params;
  // Extract fields you want to allow to update (recommended)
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
  } = req.body;
  try {
    // const Category = await ShopModel.findOne({ shopUsername });
    // if (!Category) {
    //   return res
    //     .status(404)
    //     .json({ success: false, message: "Category not found!" });
    // }
    const selectedItem = await CategoryModel.findOne({ _id: id });
    if (!selectedItem) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found!" });
    }

    if (selectedItem.ImageType == "Upload_Image") {
      if (
        image?.public_id &&
        selectedItem?.image?.public_id &&
        image.public_id !== selectedItem.image.public_id
      ) {
        await cloudinary.uploader.destroy(selectedItem.image.public_id);
      }
    }

    if (selectedItem.BannerImageType == "Upload_Image") {
      if (
        banner?.public_id &&
        selectedItem?.banner?.public_id &&
        banner.public_id !== selectedItem.banner.public_id
      ) {
        await cloudinary.uploader.destroy(selectedItem.banner.public_id);
      }
    }

    const FinalshowCategory = showCategory === "on" || showCategory === true;

    const updatedItem = await CategoryModel.findByIdAndUpdate(
      id,
      {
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
      },
      { new: true } // return updated document
    );
    if (!updatedItem) {
      return res
        .status(404)
        .json({ success: false, message: "Category Updation Failed!" });
    }

    res
      .status(200)
      .json({ success: true, data: updatedItem, message: "Category Updated!" });
  } catch (err) {
    console.error("Update Category Error:", err); // log full error

    res.status(500).json({
      success: false,
      message: err?.message || "Internal Server Error",
      error: err, // optional: include full error in response (for dev only)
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
