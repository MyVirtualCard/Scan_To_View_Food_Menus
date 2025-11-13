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

    // Normalize structure
    const formattedBanner = {
      ...bannerData,
      banner: {
        url: bannerData.banner.url || bannerData.url,
        public_id: bannerData.banner.public_id || bannerData.public_id,
        _id: bannerData.banner._id || bannerData._id,
      },
    };

    let settings = await BannerSettingModel.findOne({ userId, shopId });

    if (settings) {
      // 🔹 Find index of existing banner (by image _id)
      const existingIndex = settings.banners.findIndex(
        (b) => b.banner._id === formattedBanner.banner._id
      );

      if (existingIndex >= 0) {
        // 🔁 Update only that banner
        settings.banners[existingIndex] = formattedBanner;
      } else {
        // ➕ Add new banner if not exists
        settings.banners.push(formattedBanner);
      }

      await settings.save();

      return res.status(200).json({
        success: true,
        message: "Banner saved successfully!",
        data: settings.banners,
      });
    }

    // 🆕 Create new record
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

export const updateSpecificBanner = async (req, res) => {
  try {
    const { shopId, bannerId } = req.params;
    const updatedData = req.body; // All updated banner fields

    // Find the banner document for this shop
    const shopBanner = await BannerSettingModel.findOne({ shopId });
    if (!shopBanner) {
      return res.status(404).json({ success: false, message: "Shop not found" });
    }

    // Find the specific banner index inside the array
    const bannerIndex = shopBanner.banners.findIndex(
      (b) => b._id.toString() === bannerId
    );
    if (bannerIndex === -1) {
      return res.status(404).json({ success: false, message: "Banner not found" });
    }

    // Merge existing banner data with new values
    shopBanner.banners[bannerIndex] = {
      ...shopBanner.banners[bannerIndex]._doc,
      ...updatedData,
    };

    // Save updated document
    await shopBanner.save();

    return res.status(200).json({
      success: true,
      message: "Banner updated successfully",
      updatedBanner: shopBanner.banners[bannerIndex],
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

// ✅ Get Banner by Shop ID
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



// ✅ Delete Banner Data (for a specific shop)
export const deleteBannerByShop = async (req, res) => {
  try {
    const { shopId } = req.params;

    const settings = await BannerSettingModel.findOne({ shopId });
    if (!settings)
      return res.status(404).json({
        success: false,
        message: "No banner data found for this shop",
      });

    settings.bannerStyle = [];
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



// ✅ Get All Banners (Admin / Debugging)
export const getAllBanners = async (req, res) => {
  try {
    const banners = await BannerSettingModel.find()
      .select("shopId userId bannerStyle createdAt updatedAt")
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
