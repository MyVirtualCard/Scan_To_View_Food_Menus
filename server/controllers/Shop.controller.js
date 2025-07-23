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
      customDomain,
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
      customDomain: customDomain.toLowerCase().trim(),
      shopUsername: shopUsername.toLowerCase().trim(),
      acceptHomeDelivery,
      acceptTakeaway,
      deliveryFee,
      takeawayFee,
      logo,
    });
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
    const shop = await ShopModel.findById( id );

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

// GET /api/shop/:id
export const UpdateSpecificShopById = async (req, res) => {
  const { shopName, id } = req.params;
  const userId = req.user?.id || req.body.userId;

  if (!userId) {
    return res.status(400).json({ message: "User ID missing or unauthorized" });
  }
  const {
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
    customDomain,
    shopUsername,
    acceptHomeDelivery,
    acceptTakeaway,
    deliveryFee,
    takeawayFee,
    logo,
  } = req.body;
  try {
    const ExistShop = await ShopModel.findOne({ shopName });
    if (!ExistShop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not found!" });
    }
    if (
      logo?.public_id &&
      ExistShop?.logo?.public_id &&
      logo.public_id !== ExistShop.logo.public_id
    ) {
      await cloudinary.uploader.destroy(ExistShop.logo.public_id);
    }

    const updatedShop = await ShopModel.findByIdAndUpdate(
      id,
      {
        shopName: req.body.shopName,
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
        customDomain: customDomain.toLowerCase().trim(),
        shopUsername: shopUsername.toLowerCase().trim(),
        acceptHomeDelivery,
        acceptTakeaway,
        deliveryFee,
        takeawayFee,
        logo,
      },
      { new: true } // return updated document
    );
    if (!updatedShop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop Updation Failed!" });
    }

    res
      .status(200)
      .json({ success: true, data: updatedShop, message: "Shop Updated!" });
  } catch (err) {
    console.error("Update Shop Error:", err.message); // log full error

    res.status(500).json({
      success: false,
      message: err?.message || "Internal Server Error",
      error: err, // optional: include full error in response (for dev only)
    });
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
