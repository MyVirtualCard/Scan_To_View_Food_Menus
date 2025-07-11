import CategoryModel from "../models/Category.model.js";
import ShopModel from "../models/Shop.model.js";
import cloudinary from "../config/cloudinary.js";
//Create New Shop
export const createShop = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;

    if (!userId) {
      return res
        .status(400)
        .json({ message: "User ID missing or unauthorized" });
    }
    const {
      shopName,
      type,
      themeColor,
      description,
      currency,
      gst,
      upiId,
      addressLine1,
      addressLine2,
      city,
      state,
      pincode,
      country,
      phone,
      locationUrl,
      instagram,
      facebook,
      linkedin,
      youtube,
      zomato,
      swiggy,
      shopUsername,
      acceptHomeDelivery,
      acceptTakeaway,
      deliveryFee,
      takeawayFee,
      logo,
    } = req.body;

    // Optional: Check if username already exists
    const existingShop = await ShopModel.findOne({ shopUsername });
    if (existingShop) {
      return res
        .status(400)
        .json({ success: false, message: "Shop username already taken" });
    }

    const newShop = new ShopModel({
      userId: req.user?._id || req.body.userId,
      shopName,
      type,
      themeColor,
      description,
      currency,
      gst,
      upiId,
      addressLine1,
      addressLine2,
      city,
      state,
      pincode,
      country,
      phone,
      locationUrl,
      instagram,
      facebook,
      linkedin,
      youtube,
      zomato,
      swiggy,
      shopUsername,
      acceptHomeDelivery,
      acceptTakeaway,
      deliveryFee,
      takeawayFee,
      logo,
    });

    console.log(logo);
    await newShop.save();
    res.status(201).json({
      success: true,
      message: "Shop created successfully",
      shop: newShop,
    });
  } catch (error) {
    console.error("Shop creation error:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong while creating shop",
    });
  }
};

//Get Shop Details

export const getShopData = async (req, res) => {
  try {
    const userId = req.user.id;
    const shop = await ShopModel.findOne({ userId });

    if (!shop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not yet created!" });
    }

    res.status(200).json({ success: true, data: [shop] });
  } catch (error) {
    console.error("Error fetching shop:", error);
    res.status(500).json({ success: false, message: "Failed to fetch shop." });
  }
};
//Get Specific Shop Data

export const getSpecificShopData = async (req, res) => {
  try {
    const id = req.params.id;
    const shop = await ShopModel.findById({ _id: id });

    if (!shop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not yet created!" });
    }

    res.status(200).json({ success: true, data: [shop] });
  } catch (error) {
    console.error("Error fetching shop:", error);
    res.status(500).json({ success: false, message: "Failed to fetch shop." });
  }
};

//Delete Specific Shop Data
export const deleteSpecificShopData = async (req, res) => {
  try {
    const id = req.params.id;

    let ExistCategory = await CategoryModel.findOne({ shopId: id });
    if (ExistCategory) {
      return res.status(404).json({
        success: false,
        message: "Please delete all categories before deleting this shop!",
      });
    }

    const shop = await ShopModel.findByIdAndDelete({ _id: id });
    // ✅ Delete Cloudinary image if public_id exists
    if (shop.logo?.public_id) {
      await cloudinary.uploader.destroy(shop.logo.public_id);
    }

    if (!shop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not yet created!" });
    }

    return res
      .status(200)
      .json({ success: true, message: "Shop Removed Successfully!" });
  } catch (error) {
    console.error("Error fetching shop:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch shop." });
  }
};
