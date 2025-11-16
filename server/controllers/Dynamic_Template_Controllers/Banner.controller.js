// import { BannerSettingModel } from "../../models/Dynamic_Template_Models/Banner.model.js";
// // ✅ Create or Update Banner (for specific shop & user)
// export const saveOrUpdateBanner = async (req, res) => {
//   try {
//     const { userId, shopId, bannerData } = req.body;

//     if (!userId || !shopId) {
//       return res.status(400).json({
//         success: false,
//         message: "userId and shopId are required!",
//       });
//     }

//     if (!bannerData?.banner?.url) {
//       return res.status(400).json({
//         success: false,
//         message: "Banner image is required!",
//       });
//     }

//     // Normalize structure
//     const formattedBanner = {
//       ...bannerData,
//       banner: {
//         url: bannerData.banner.url || bannerData.url,
//         public_id: bannerData.banner.public_id || bannerData.public_id,
//         _id: bannerData.banner._id || bannerData._id,
//       },
//     };

//     let settings = await BannerSettingModel.findOne({ userId, shopId });

//     if (settings) {
//       // 🔹 Find index of existing banner (by image _id)
//       const existingIndex = settings.banners.findIndex(
//         (b) => b.banner._id === formattedBanner.banner._id
//       );

//       if (existingIndex >= 0) {
//         // 🔁 Update only that banner
//         settings.banners[existingIndex] = formattedBanner;
//       } else {
//         // ➕ Add new banner if not exists
//         settings.banners.push(formattedBanner);
//       }

//       await settings.save();

//       return res.status(200).json({
//         success: true,
//         message: "Banner saved successfully!",
//         data: settings.banners,
//       });
//     }

//     // 🆕 Create new record
//     const newBanner = await BannerSettingModel.create({
//       userId,
//       shopId,
//       banners: [formattedBanner],
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Banner created successfully!",
//       data: newBanner.banners,
//     });
//   } catch (error) {
//     console.error("saveOrUpdateBanner Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server Error",
//       error: error.message,
//     });
//   }
// };

// export const updateSpecificBanner = async (req, res) => {
//   try {
//     const { shopId, bannerId } = req.params;
//     const updatedData = req.body; // All updated banner fields

//     // Find the banner document for this shop
//     const shopBanner = await BannerSettingModel.findOne({ shopId });
//     if (!shopBanner) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     // Find the specific banner index inside the array
//     const bannerIndex = shopBanner.banners.findIndex(
//       (b) => b._id.toString() === bannerId
//     );
//     if (bannerIndex === -1) {
//       return res.status(404).json({ success: false, message: "Banner not found" });
//     }

//     // Merge existing banner data with new values
//     shopBanner.banners[bannerIndex] = {
//       ...shopBanner.banners[bannerIndex]._doc,
//       ...updatedData,
//     };

//     // Save updated document
//     await shopBanner.save();

//     return res.status(200).json({
//       success: true,
//       message: "Banner updated successfully",
//       updatedBanner: shopBanner.banners[bannerIndex],
//     });
//   } catch (error) {
//     console.error("Error updating banner:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Server error while updating banner",
//       error: error.message,
//     });
//   }
// };

// // ✅ Get Banner by Shop ID
// export const getBannerByShop = async (req, res) => {
//   try {
//     const { shopId } = req.params;
//     const data = await BannerSettingModel.findOne({ shopId });
//     res.json({
//       success: true,
//       data: data?.banners || [],
//     });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };



// // ✅ Delete Banner Data (for a specific shop)
// export const deleteBannerByShop = async (req, res) => {
//   try {
//     const { shopId } = req.params;

//     const settings = await BannerSettingModel.findOne({ shopId });
//     if (!settings)
//       return res.status(404).json({
//         success: false,
//         message: "No banner data found for this shop",
//       });

//     settings.bannerStyle = [];
//     await settings.save();

//     res.status(200).json({
//       success: true,
//       message: "All banners removed successfully",
//     });
//   } catch (error) {
//     console.error("deleteBannerByShop Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server Error",
//       error: error.message,
//     });
//   }
// };



// // ✅ Get All Banners (Admin / Debugging)
// export const getAllBanners = async (req, res) => {
//   try {
//     const banners = await BannerSettingModel.find()
//       .select("shopId userId bannerStyle createdAt updatedAt")
//       .populate("shopId", "shopName")
//       .populate("userId", "name email");

//     res.status(200).json({
//       success: true,
//       data: banners,
//     });
//   } catch (error) {
//     console.error("getAllBanners Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server Error",
//       error: error.message,
//     });
//   }
// };


import { BannerSettingModel } from "../../models/Dynamic_Template_Models/Banner.model.js";

// ✅ Create or Update Banner (for specific shop & user)
export const saveOrUpdateBanner = async (req, res) => {
  try {
    const { userId, shopId, bannerData } = req.body;

    if (!userId || !shopId) {
      return res.status(400).json({
        success: false,
        message: "userId and shopId are required!",
      });
    }

    if (!bannerData?.banner?.url) {
      return res.status(400).json({
        success: false,
        message: "Banner image is required!",
      });
    }

    // ✅ Normalize structure (handle both desktop & mobile properties)
    const formattedBanner = {
      ...bannerData,
      banner: {
        url: bannerData.banner.url || bannerData.url,
        public_id: bannerData.banner.public_id || bannerData.public_id,
        _id: bannerData.banner._id || bannerData._id,
      },

      // Ensure all numeric fields are properly casted
      offerFontSize: Number(bannerData.offerFontSize) || 0,
      offerTop: Number(bannerData.offerTop) || 0,
      offerLeft: Number(bannerData.offerLeft) || 0,
      mobileOfferFontSize: Number(bannerData.mobileOfferFontSize) || 0,
      mobileOfferTop: Number(bannerData.mobileOfferTop) || 0,
      mobileOfferLeft: Number(bannerData.mobileOfferLeft) || 0,

      titleFontSize: Number(bannerData.titleFontSize) || 0,
      titleTop: Number(bannerData.titleTop) || 0,
      titleLeft: Number(bannerData.titleLeft) || 0,
      mobileTitleFontSize: Number(bannerData.mobileTitleFontSize) || 0,
      mobileTitleTop: Number(bannerData.mobileTitleTop) || 0,
      mobileTitleLeft: Number(bannerData.mobileTitleLeft) || 0,

      descFontSize: Number(bannerData.descFontSize) || 0,
      descTop: Number(bannerData.descTop) || 0,
      descLeft: Number(bannerData.descLeft) || 0,
      mobileDescFontSize: Number(bannerData.mobileDescFontSize) || 0,
      mobileDescTop: Number(bannerData.mobileDescTop) || 0,
      mobileDescLeft: Number(bannerData.mobileDescLeft) || 0,

      // Normalize buttons (desktop + mobile)
      buttons: (bannerData.buttons || []).map((btn) => ({
        text: btn.text || "",
        link: btn.link || "",
        bgColor: btn.bgColor || "#000000",
        textColor: btn.textColor || "#ffffff",
        borderRadius: Number(btn.borderRadius) || 6,
        top: Number(btn.top) || 0,
        left: Number(btn.left) || 0,

        // ✅ mobile fields
        mobileTop: Number(btn.mobileTop) || 0,
        mobileLeft: Number(btn.mobileLeft) || 0,
        mobileBgColor: btn.mobileBgColor || btn.bgColor || "#000000",
        mobileTextColor: btn.mobileTextColor || btn.textColor || "#ffffff",
        mobileBorderRadius: Number(btn.mobileBorderRadius) || Number(btn.borderRadius) || 6,
      })),
    };

    let settings = await BannerSettingModel.findOne({ userId, shopId });

    if (settings) {
      // 🔹 Check if banner already exists (by _id)
      const existingIndex = settings.banners.findIndex(
        (b) => b.banner._id === formattedBanner.banner._id
      );

      if (existingIndex >= 0) {
        // 🔁 Update that banner
        settings.banners[existingIndex] = {
          ...settings.banners[existingIndex]._doc,
          ...formattedBanner,
        };
      } else {
        // ➕ Add new banner
        settings.banners.push(formattedBanner);
      }

      await settings.save();

      return res.status(200).json({
        success: true,
        message: "Banner saved successfully!",
        data: settings.banners,
      });
    }

    // 🆕 Create new shop banner set
    const newBanner = await BannerSettingModel.create({
      userId,
      shopId,
      banners: [formattedBanner],
    });

    return res.status(201).json({
      success: true,
      message: "Banner created successfully!",
      data: newBanner.banners,
    });
  } catch (error) {
    console.error("saveOrUpdateBanner Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

// ✅ Update a specific banner by ID (Atomic Update - No VersionError)
export const updateSpecificBanner = async (req, res) => {
  try {
    const { shopId, bannerId } = req.params;
    const updatedData = req.body;

    const updated = await BannerSettingModel.findOneAndUpdate(
      { shopId, "banners._id": bannerId },
      {
        $set: Object.fromEntries(
          Object.entries(updatedData).map(([key, value]) => [
            `banners.$.${key}`,
            value,
          ])
        ),
      },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Banner not found for update",
      });
    }

    const banner = updated.banners.find((b) => b._id.toString() === bannerId);

    return res.status(200).json({
      success: true,
      message: "Banner updated successfully",
      updatedBanner: banner,
    });

  } catch (error) {
    console.error("Error updating banner:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while updating banner",
      error: error.message,
    });
  }
};


// ✅ Get Banners by Shop ID
export const getBannerByShop = async (req, res) => {
  try {
    const { shopId } = req.params;
    const data = await BannerSettingModel.findOne({ shopId });

    res.json({
      success: true,
      data: data?.banners || [],
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Delete all banners for a shop
export const deleteBannerByShop = async (req, res) => {
  try {
    const { shopId } = req.params;
    const settings = await BannerSettingModel.findOne({ shopId });

    if (!settings) {
      return res.status(404).json({
        success: false,
        message: "No banner data found for this shop",
      });
    }

    // 🧹 Corrected: should clear banners, not bannerStyle
    settings.banners = [];
    await settings.save();

    res.status(200).json({
      success: true,
      message: "All banners removed successfully",
    });
  } catch (error) {
    console.error("deleteBannerByShop Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};
// ✅ Delete a specific banner by index
export const deleteSpecificBannerDetails = async (req, res) => {
  try {
    const { shopId, index } = req.params;
    console.log(req.params)
    const bannerIndex = Number(index);

    const settings = await BannerSettingModel.findOne({ shopId });
    if (!settings) {
      return res.status(404).json({
        success: false,
        message: "No banner data found for this shop",
      });
    }

    if (bannerIndex < 0 || bannerIndex >= settings.banners.length) {
      return res.status(400).json({
        success: false,
        message: "Invalid banner index",
      });
    }

    // Step 1: Unset the specific banner (set to null)
    await BannerSettingModel.updateOne(
      { shopId },
      {
        $unset: { [`banners.${bannerIndex}`]: 1 },
      }
    );

    // Step 2: Pull all null entries
    const updated = await BannerSettingModel.findOneAndUpdate(
      { shopId },
      { $pull: { banners: null } },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: "Banner deleted successfully",
      banners: updated.banners,
    });

  } catch (error) {
    console.error("deleteSpecificBanner Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

// ✅ Delete specific banner by bannerId
export const deleteBannerById = async (req, res) => {
  try {
    const { shopId, bannerId } = req.params;

    const settings = await BannerSettingModel.findOne({ shopId });

    if (!settings) {
      return res.status(404).json({
        success: false,
        message: "No banner data found for this shop",
      });
    }

    const beforeDeleteLength = settings.banners.length;

    // 🗑 Filter out the banner
    settings.banners = settings.banners.filter(
      (banner) => banner._id.toString() !== bannerId.toString()
    );

    // If nothing removed → banner not found
    if (settings.banners.length === beforeDeleteLength) {
      return res.status(404).json({
        success: false,
        message: "Banner not found",
      });
    }

    await settings.save();

    res.status(200).json({
      success: true,
      message: "Banner deleted successfully",
      banners: settings.banners,
    });

  } catch (error) {
    console.error("deleteBannerById Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

// ✅ Get All Banners (Admin / Debug)
export const getAllBanners = async (req, res) => {
  try {
    const banners = await BannerSettingModel.find()
      .select("shopId userId banners createdAt updatedAt")
      .populate("shopId", "shopName")
      .populate("userId", "name email");

    res.status(200).json({
      success: true,
      data: banners,
    });
  } catch (error) {
    console.error("getAllBanners Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};
