import ShopModel from "../../models/Shop.model.js";

// GET Google Analytics Settings
export const getGoogleAnalyticsSettings = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login again.",
      });
    }

    const shop = await ShopModel.findOne({
      userId,
    })
      .select(
        "shopName shopUsername customDomain googleAnalyticsId googleAnalyticsEnabled",
      )
      .lean();

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Google Analytics settings fetched successfully.",
      settings: {
        googleAnalyticsId: shop.googleAnalyticsId || "",
        googleAnalyticsEnabled: Boolean(shop.googleAnalyticsEnabled),
      },
    });
  } catch (error) {
    console.error("Get Google Analytics Settings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch Google Analytics settings.",
    });
  }
};

// UPDATE Google Analytics Settings
export const updateGoogleAnalyticsSettings = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login again.",
      });
    }

    const { googleAnalyticsId, googleAnalyticsEnabled } = req.body;

    if (typeof googleAnalyticsEnabled !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Google Analytics enabled status is required.",
      });
    }

    const measurementId = String(googleAnalyticsId || "")
      .trim()
      .toUpperCase();

    // Validate GA4 Measurement ID
    if (googleAnalyticsEnabled && !/^G-[A-Z0-9]+$/.test(measurementId)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid GA4 Measurement ID.",
      });
    }

    // Find the authenticated merchant's shop
    const shop = await ShopModel.findOne({
      userId,
    });

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found.",
      });
    }

    // Do not enable tracking without a Measurement ID
    shop.googleAnalyticsId = measurementId;
    shop.googleAnalyticsEnabled = googleAnalyticsEnabled;

    await shop.save();

    return res.status(200).json({
      success: true,
      message: googleAnalyticsEnabled
        ? "Google Analytics connected successfully."
        : "Google Analytics tracking disabled successfully.",

      settings: {
        googleAnalyticsId: shop.googleAnalyticsId,
        googleAnalyticsEnabled: shop.googleAnalyticsEnabled,
      },
    });
  } catch (error) {
    console.error("Update Google Analytics Settings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update Google Analytics settings.",
    });
  }
};
