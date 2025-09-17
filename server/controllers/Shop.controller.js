import CategoryModel from "../models/Category.model.js";
import ShopModel from "../models/Shop.model.js";
import cloudinary from "../config/cloudinary.js";
import { ItemModel } from "../models/Item.model.js";
import Template_Model from "../models/Template.model.js";
import OrdersModel from "../models/Orders.model.js";
import EnquiryModel from "../models/Enquiry.model.js";
import CustomDomainModel from "../models/CustomDomain.model.js";
import mongoose from "mongoose";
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
      banner,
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
      shopUsername: shopUsername.toLowerCase().trim(),
      acceptHomeDelivery,
      acceptTakeaway,
      deliveryFee,
      takeawayFee,
      logo,
      banner,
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
    const shop = await ShopModel.findById(id);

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
// export const UpdateSpecificShopById = async (req, res) => {
//   const { shopName, id } = req.params;
//   const userId = req.user?.id || req.body.userId;

//   if (!userId) {
//     return res.status(400).json({ message: "User ID missing or unauthorized" });
//   }
//   const {
//     type,
//     themeColor,
//     description,
//     currency,
//     gst,
//     upiId,
//     addressLine1,
//     addressLine2,
//     city,
//     state,
//     pincode,
//     country,
//     phone,
//     locationUrl,
//     instagram,
//     facebook,
//     linkedin,
//     youtube,
//     zomato,
//     swiggy,
//     shopUsername,
//     acceptHomeDelivery,
//     acceptTakeaway,
//     deliveryFee,
//     takeawayFee,
//     banner,
//     logo,
//   } = req.body;
//   try {
//     const ExistShop = await ShopModel.findOne({ shopName });
//     if (!ExistShop) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Shop not found!" });
//     }
//     if (
//       logo?.public_id &&
//       ExistShop?.logo?.public_id &&
//       logo.public_id !== ExistShop.logo.public_id
//     ) {
//       await cloudinary.uploader.destroy(ExistShop.logo.public_id);
//     }

//     const updatedShop = await ShopModel.findByIdAndUpdate(
//       id,
//       {
//         shopName: req.body.shopName,
//         type,
//         themeColor,
//         description,
//         currency,
//         gst,
//         upiId,
//         addressLine1,
//         addressLine2,
//         city,
//         state,
//         pincode,
//         country,
//         phone,
//         locationUrl,
//         instagram,
//         facebook,
//         linkedin,
//         youtube,
//         zomato,
//         swiggy,

//         shopUsername: shopUsername.toLowerCase().trim(),
//         acceptHomeDelivery,
//         acceptTakeaway,
//         deliveryFee,
//         takeawayFee,
//         banner,
//         logo,
//       },
//       { new: true } // return updated document
//     );
//     if (!updatedShop) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Shop Updation Failed!" });
//     }

//     res
//       .status(200)
//       .json({ success: true, data: updatedShop, message: "Shop Updated!" });
//   } catch (err) {
//     console.error("Update Shop Error:", err.message); // log full error

//     res.status(500).json({
//       success: false,
//       message: err?.message || "Internal Server Error",
//       error: err, // optional: include full error in response (for dev only)
//     });
//   }
// };
// export const UpdateSpecificShopById = async (req, res) => {
//   const { shopName, id } = req.params;
//   const userId = req.user?.id || req.body.userId;

//   if (!userId) {
//     return res.status(400).json({ message: "User ID missing or unauthorized" });
//   }

//   const {
//     type,
//     themeColor,
//     description,
//     currency,
//     gst,
//     upiId,
//     addressLine1,
//     addressLine2,
//     city,
//     state,
//     pincode,
//     country,
//     phone,
//     locationUrl,
//     instagram,
//     facebook,
//     linkedin,
//     youtube,
//     zomato,
//     swiggy,
//     shopUsername,
//     acceptHomeDelivery,
//     acceptTakeaway,
//     deliveryFee,
//     takeawayFee,
//     banner,
//     logo,
//   } = req.body;

//   try {
//     const ExistShop = await ShopModel.findById(id);

//     if (!ExistShop) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Shop not found!" });
//     }

//     const oldUsername = ExistShop.shopUsername;
//     const newUsername = shopUsername?.toLowerCase().trim();

//     // 🛑 Check if new shopUsername already exists in another shop
//     if (newUsername !== oldUsername) {
//       const usernameExists = await ShopModel.findOne({
//         shopUsername: newUsername,
//         _id: { $ne: id }, // Exclude the current shop
//       });

//       if (usernameExists) {
//         return res.status(409).json({
//           success: false,
//           message:
//             "Shop Username already exists. Please choose a different one.",
//         });
//       }
//     }

//     // 🧹 Remove old logo if replaced
//     if (
//       logo?.public_id &&
//       ExistShop?.logo?.public_id &&
//       logo.public_id !== ExistShop.logo.public_id
//     ) {
//       await cloudinary.uploader.destroy(ExistShop.logo.public_id);
//     }

//     // 🛠 Update Shop
//     const updatedShop = await ShopModel.findByIdAndUpdate(
//       id,
//       {
//         shopName: req.body.shopName,
//         type,
//         themeColor,
//         description,
//         currency,
//         gst,
//         upiId,
//         addressLine1,
//         addressLine2,
//         city,
//         state,
//         pincode,
//         country,
//         phone,
//         locationUrl,
//         instagram,
//         facebook,
//         linkedin,
//         youtube,
//         zomato,
//         swiggy,
//         shopUsername: newUsername,
//         acceptHomeDelivery,
//         acceptTakeaway,
//         deliveryFee,
//         takeawayFee,
//         banner,
//         logo,
//       },
//       { new: true }
//     );

//     if (!updatedShop) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Shop update failed!" });
//     }

//     // 🔁 Update shopUsername in related categories/items
//     if (oldUsername !== newUsername) {
//       await CategoryModel.updateMany(
//         { shopUsername: oldUsername },
//         { $set: { shopUsername: newUsername } }
//       );
//       await ItemModel.updateMany(
//         { shopUsername: oldUsername },
//         { $set: { shopUsername: newUsername } }
//       );
//       await Template_Model.updateOne(
//         { shopUsername: oldUsername },
//         { $set: { shopUsername: newUsername } }
//       );
//       await OrdersModel.updateMany(
//         { shopUsername: oldUsername },
//         { $set: { shopUsername: newUsername } }
//       );
//     }

//     return res.status(200).json({
//       success: true,
//       data: updatedShop,
//       message: "Shop updated successfully!",
//     });
//   } catch (err) {
//     console.error("Update Shop Error:", err);
//     return res.status(500).json({
//       success: false,
//       message: err?.message || "Internal Server Error",
//       error: err,
//     });
//   }
// };
export const UpdateSpecificShopById = async (req, res) => {
  const { id } = req.params;
  const userId = req.user?.id || req.body.userId;

  if (!userId) {
    return res.status(400).json({ message: "User ID missing or unauthorized" });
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
    banner,
    logo,
  } = req.body;

  try {
    const ExistShop = await ShopModel.findById(id);

    if (!ExistShop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not found!" });
    }

    const oldUsername = ExistShop.shopUsername;
    const newUsername = shopUsername?.toLowerCase().trim();

    // 🛑 Check if new shopUsername already exists
    if (newUsername !== oldUsername) {
      const usernameExists = await ShopModel.findOne({
        shopUsername: newUsername,
        _id: { $ne: id },
      });

      if (usernameExists) {
        return res.status(409).json({
          success: false,
          message:
            "Shop Username already exists. Please choose a different one.",
        });
      }
    }

    // 🧹 Remove old logo if replaced
    if (
      logo?.public_id &&
      ExistShop?.logo?.public_id &&
      logo.public_id !== ExistShop.logo.public_id
    ) {
      await cloudinary.uploader.destroy(ExistShop.logo.public_id);
    }

    // 🧹 Remove old banners if replaced
    if (Array.isArray(banner) && Array.isArray(ExistShop.banner)) {
      // Collect all new public_ids
      const newPublicIds = banner.map((b) => b.public_id);

      // Find which old banners are no longer present
      const bannersToDelete = ExistShop.banner.filter(
        (oldB) => oldB?.public_id && !newPublicIds.includes(oldB.public_id)
      );

      // Delete them from Cloudinary
      for (const b of bannersToDelete) {
        await cloudinary.uploader.destroy(b.public_id);
      }
    }

    // 🛠 Update Shop
    const updatedShop = await ShopModel.findByIdAndUpdate(
      id,
      {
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
        shopUsername: newUsername,
        acceptHomeDelivery,
        acceptTakeaway,
        deliveryFee,
        takeawayFee,
        banner,
        logo,
      },
      { new: true }
    );

    if (!updatedShop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop update failed!" });
    }

    // 🔁 Cascade updates if username changed
    if (oldUsername !== newUsername) {
      await Promise.all([
        CategoryModel.updateMany(
          { shopUsername: oldUsername },
          { $set: { shopUsername: newUsername } }
        ),
        ItemModel.updateMany(
          { shopUsername: oldUsername },
          { $set: { shopUsername: newUsername } }
        ),
        Template_Model.updateOne(
          { shopUsername: oldUsername },
          { $set: { shopUsername: newUsername } }
        ),
        OrdersModel.updateMany(
          { shopUsername: oldUsername },
          { $set: { shopUsername: newUsername } }
        ),
        CustomDomainModel.updateMany(
          // ✅ NEW
          { shopUsername: oldUsername },
          { $set: { shopUsername: newUsername } }
        ),
      ]);
    }

    return res.status(200).json({
      success: true,
      data: updatedShop,
      message: "Shop updated successfully!",
    });
  } catch (err) {
    console.error("Update Shop Error:", err);
    return res.status(500).json({
      success: false,
      message: err?.message || "Internal Server Error",
      error: err,
    });
  }
};
//Delete Specific Shop Data
export const deleteSpecificShopData = async (req, res) => {
  try {
    const id = req.params.id;

    // ✅ Check if shop has categories
    const ExistCategory = await CategoryModel.findOne({ shopId: id });
    if (ExistCategory) {
      return res.status(404).json({
        success: false,
        message: "Please delete all categories before deleting this shop!",
      });
    }

    // ✅ Find and delete shop
    const shop = await ShopModel.findByIdAndDelete(id);
    if (!shop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not yet created!" });
    }

    // ✅ Delete multiple banner images in parallel
    if (Array.isArray(shop.banner) && shop.banner.length > 0) {
      await Promise.all(
        shop.banner
          .filter((b) => b?.public_id) // only valid ones
          .map((b) => cloudinary.uploader.destroy(b.public_id))
      );
    }

    // ✅ Delete logo if exists
    if (shop.logo?.public_id) {
      await cloudinary.uploader.destroy(shop.logo.public_id);
    }

    return res
      .status(200)
      .json({ success: true, message: "Shop Removed Successfully!" });
  } catch (error) {
    console.error("Error deleting shop:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to delete shop." });
  }
};
