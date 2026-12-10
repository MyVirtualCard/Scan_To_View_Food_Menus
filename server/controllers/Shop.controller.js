import CategoryModel from "../models/Category.model.js";
import ShopModel from "../models/Shop.model.js";
import cloudinary from "../config/cloudinary.js";
import { ItemModel } from "../models/Item.model.js";
import Template_Model from "../models/Template.model.js";
import OrdersModel from "../models/Orders.model.js";
import EnquiryModel from "../models/Enquiry.model.js";
import CustomDomainModel from "../models/CustomDomain.model.js";
import mongoose from "mongoose";
import { BannerSettingModel } from "../models/Dynamic_Template_Models/Banner.model.js";

export const finalizeShopBanners = async (banners = [], shopId) => {
  if (!Array.isArray(banners) || !shopId) return [];

  const finalized = [];

  for (const banner of banners) {
    // already finalized
    if (!banner?.public_id?.startsWith("temp/")) {
      finalized.push(banner);
      continue;
    }

    try {
      const newPublicId = banner.public_id.replace(
        /^temp\/banners\/[^/]+/,
        `shops/${shopId}/banners`,
      );

      const result = await cloudinary.uploader.rename(
        banner.public_id,
        newPublicId,
      );

      finalized.push({
        url: result.secure_url,
        public_id: result.public_id,
        size: banner.size || null,
      });
    } catch (err) {
      console.error(
        "❌ Failed to finalize banner:",
        banner.public_id,
        err.message,
      );
    }
  }

  return finalized;
};
export const finalizeShopLogo = async (logo, shopId) => {
  if (!logo?.public_id?.startsWith("temp/")) return logo;

  const newPublicId = logo.public_id.replace(
    /^temp\/logos\/[^/]+/,
    `shops/${shopId}/logo`,
  );

  const result = await cloudinary.uploader.rename(logo.public_id, newPublicId);

  return {
    url: result.secure_url,
    public_id: result.public_id,
  };
};

export const createShop = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    if (!userId) {
      return res.status(400).json({ message: "Unauthorized" });
    }

    const {
      shopName,
      type,

      description,
      currency,
      gst,
      deliveryType,
      deliveryPrice,
      freeDeliveryLimit,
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
      whatsapp,
      youtube,

      shopUsername,
      acceptHomeDelivery,
      acceptTakeaway,
      deliveryFee,
      takeawayFee,
      logo,
      banner = [],
    } = req.body;

    // username check
    const exists = await ShopModel.findOne({ shopUsername });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: "Shop username already taken",
      });
    }

    // logo required
    if (!logo?.public_id) {
      return res.status(400).json({
        success: false,
        message: "Logo is required",
      });
    }
    // normalize whatsapp
    let whatsappData = null;

    if (req.body.whatsapp && typeof req.body.whatsapp === "object") {
      const { countryCode, number } = req.body.whatsapp;

      if (countryCode && number) {
        whatsappData = {
          countryCode: String(countryCode).trim(),
          number: String(number).trim(),
        };
      }
    }
    if (whatsappData?.number && !/^[0-9]{6,14}$/.test(whatsappData.number)) {
      return res.status(400).json({
        success: false,
        message: "Invalid WhatsApp number",
      });
    }

    // 1️⃣ Create shop first (NO assets yet)
    const shop = await ShopModel.create({
      userId,
      shopName,
      type,

      description,
      currency,
      gst,
      deliveryType,
      deliveryPrice,
      freeDeliveryLimit,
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
      whatsapp: whatsappData,
      youtube,
      shopUsername: shopUsername.toLowerCase().trim(),
      acceptHomeDelivery,
      acceptTakeaway,
      deliveryFee,
      takeawayFee,
      banner: [],
      logo: null,
    });

    // 2️⃣ Finalize assets
    const finalizedLogo = await finalizeShopLogo(logo, shop._id);
    const finalizedBanners = await finalizeShopBanners(banner, shop._id);

    // 3️⃣ Update shop with assets
    // shop.logo = finalizedLogo;
    // shop.banner = finalizedBanners;
    // await shop.save();

    // 3. Save finalized assets
    shop.logo = finalizedLogo;
    shop.banner = finalizedBanners;
    await shop.save();

    // 4. Automatically sync shop to CRM
    try {
      const { syncShopWithCRM } =
        await import("../services/crmClient.service.js");

      const user = req.user;
      console.log("OnlineShop4U integration payload:", {
        externalUserId: String(user?._id || user?.id),
        externalShopId: String(shop._id),
      });
      const crmResult = await syncShopWithCRM({
        user,
        shop,
      });

      console.log("CRM client sync successful:", crmResult.client?._id);
    } catch (crmError) {
      console.error(
        "CRM client sync failed:",
        crmError.response?.data || crmError.message,
      );
    }

    // 4️⃣ Auto assign default template
    const existingTemplate = await Template_Model.findOne({
      shopUsername: shop.shopUsername,
    });

    if (!existingTemplate) {
      await Template_Model.create({
        userId,
        shopUsername: shop.shopUsername,
        SelectedTemplate: 1,
      });
    }
    return res.status(201).json({
      success: true,
      message: "Shop created successfully",
      shop,
    });
  } catch (err) {
    console.error("Create shop error:", err);
    return res.status(500).json({
      success: false,
      message: err.message || "Internal server error",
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

// Get All Shops - Super Admin
export const getAllShops = async (req, res) => {
  try {
    // Pagination
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 10, 1),
      100,
    );

    const skip = (page - 1) * limit;

    // Search
    const search = req.query.search?.trim();

    // Filters
    const { templateId } = req.query;

    const query = {};

    // Search by shop name, username or custom domain
    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      query.$or = [
        { shopName: { $regex: escapedSearch, $options: "i" } },
        { shopUsername: { $regex: escapedSearch, $options: "i" } },
        { username: { $regex: escapedSearch, $options: "i" } },
        { customDomain: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    // Filter by template
    if (templateId) {
      query.templateId = Number(templateId);
    }

    // Fetch shops and total count
    const [shops, totalShops] = await Promise.all([
      ShopModel.find(query)
        .populate("userId", "name email phone")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      ShopModel.countDocuments(query),
    ]);

    return res.status(200).json({
      success: true,
      message: "All shops fetched successfully.",
      data: shops,
      pagination: {
        totalShops,
        currentPage: page,
        totalPages: Math.ceil(totalShops / limit),
        limit,
        hasNextPage: page * limit < totalShops,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error("Error fetching all shops:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch all shops.",
    });
  }
};

// Get All Custom Domain Shops - Super Admin
export const getAllCustomDomainShops = async (req, res) => {
  try {
    // Pagination
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);

    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 10, 1),
      100,
    );

    const skip = (page - 1) * limit;

    // Search
    const search = req.query.search?.trim();

    // Filters
    const { templateId, domainStatus } = req.query;

    // Only shops with a configured custom domain
    const query = {
      customDomain: {
        $exists: true,
        $nin: ["", null],
      },
    };

    // Search by shop name, username or custom domain
    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      query.$or = [
        { shopName: { $regex: escapedSearch, $options: "i" } },
        { shopUsername: { $regex: escapedSearch, $options: "i" } },
        { username: { $regex: escapedSearch, $options: "i" } },
        { customDomain: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    // Filter by template
    if (templateId) {
      const parsedTemplateId = Number(templateId);

      if (!Number.isFinite(parsedTemplateId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid template ID.",
        });
      }

      query.templateId = parsedTemplateId;
    }

    // Filter by custom domain status
    if (domainStatus === "enabled") {
      query.isCustomDomainEnabled = true;
    } else if (domainStatus === "disabled") {
      query.isCustomDomainEnabled = false;
    } else if (domainStatus && domainStatus !== "all") {
      return res.status(400).json({
        success: false,
        message: "Invalid domain status. Use enabled, disabled or all.",
      });
    }

    // Fetch shops and counts
    const [shops, totalShops, enabledDomains, disabledDomains] =
      await Promise.all([
        ShopModel.find(query)
          .populate("userId", "name email phone")
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit)
          .lean(),

        ShopModel.countDocuments(query),

        ShopModel.countDocuments({
          customDomain: { $exists: true, $nin: ["", null] },
          isCustomDomainEnabled: true,
        }),

        ShopModel.countDocuments({
          customDomain: { $exists: true, $nin: ["", null] },
          isCustomDomainEnabled: false,
        }),
      ]);

    const totalPages = Math.ceil(totalShops / limit);

    return res.status(200).json({
      success: true,
      message: "Custom domain shops fetched successfully.",

      data: shops,

      stats: {
        totalCustomDomainShops: enabledDomains + disabledDomains,
        enabledDomains,
        disabledDomains,
      },

      pagination: {
        totalShops,
        currentPage: page,
        totalPages,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error("Error fetching custom domain shops:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch custom domain shops.",
      error: error.message,
    });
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
export const getPublicShopData = async (req, res) => {
  try {
    // const { identifier } = req.params;

    const host = req.headers.host?.split(":")[0];
    const identifier = req.params.identifier;

    const shop = await ShopModel.findOne({
      $or: [
        { customDomain: host },
        { shopUsername: identifier },
        { customDomain: identifier },
      ],
    });

    // const shop = await ShopModel.findOne({
    //   $or: [
    //     { shopUsername: identifier.toLowerCase() },
    //     { customDomain: identifier.toLowerCase() },
    //     { customDomain: host.toLowerCase() }, // supports custom domain
    //   ],
    // }).select("-__v");

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    return res.json({
      success: true,
      shop,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const UpdateSpecificShopById = async (req, res) => {
  const { id } = req.params;
  const userId = req.user?.id || req.body.userId;

  if (!userId) {
    return res.status(400).json({ message: "User ID missing or unauthorized" });
  }

  try {
    const ExistShop = await ShopModel.findById(id);
    if (!ExistShop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found!",
      });
    }
    /* ---------------- WHATSAPP NORMALIZATION ---------------- */
    let whatsappData = ExistShop.whatsapp || null;

    if (req.body.whatsapp && typeof req.body.whatsapp === "object") {
      const { countryCode, number } = req.body.whatsapp;

      if (countryCode && number) {
        const cleanNumber = String(number).replace(/\D/g, "");

        if (!/^[0-9]{6,14}$/.test(cleanNumber)) {
          return res.status(400).json({
            success: false,
            message: "Invalid WhatsApp number",
          });
        }

        whatsappData = {
          countryCode: String(countryCode).trim(),
          number: cleanNumber,
        };
      } else {
        // explicitly clear whatsapp if empty object sent
        whatsappData = null;
      }
    }

    const {
      shopName,
      type,
      description,
      currency,
      gst,
      deliveryType,
      deliveryPrice,
      freeDeliveryLimit,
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
      whatsapp,
      youtube,
      shopUsername,
      acceptHomeDelivery,
      acceptTakeaway,
      deliveryFee,
      takeawayFee,
      banner, // optional
      logo,
      theme,
    } = req.body;

    const oldUsername = ExistShop.shopUsername;
    const newUsername = shopUsername?.toLowerCase().trim();

    /* ---------------- USERNAME CHECK ---------------- */
    if (newUsername && newUsername !== oldUsername) {
      const usernameExists = await ShopModel.findOne({
        shopUsername: newUsername,
        _id: { $ne: id },
      });

      if (usernameExists) {
        return res.status(409).json({
          success: false,
          message: "Shop Username already exists",
        });
      }
    }

    /* ---------------- LOGO CLEANUP ---------------- */
    if (
      logo?.public_id &&
      ExistShop.logo?.public_id &&
      logo.public_id !== ExistShop.logo.public_id
    ) {
      await cloudinary.uploader.destroy(ExistShop.logo.public_id);
    }

    /* ---------------- BANNER FINALIZATION ---------------- */
    let finalizedBanners = ExistShop.banner;

    if (Array.isArray(banner)) {
      // 1️⃣ Finalize temp → permanent
      finalizedBanners = await finalizeShopBanners(banner, ExistShop._id);

      // 2️⃣ Cleanup removed banners
      const newPublicIds = finalizedBanners.map((b) => b.public_id);

      const bannersToDelete = (ExistShop.banner || []).filter(
        (oldB) => oldB?.public_id && !newPublicIds.includes(oldB.public_id),
      );

      for (const b of bannersToDelete) {
        await cloudinary.uploader.destroy(b.public_id);
      }

      if (bannersToDelete.length) {
        await BannerSettingModel.updateMany(
          { shopId: id },
          {
            $pull: {
              banners: {
                "banner.public_id": {
                  $in: bannersToDelete.map((b) => b.public_id),
                },
              },
            },
          },
        );
      }
    }
    /* ---------------- THEME MERGE ---------------- */
    let updatedTheme = ExistShop.theme || {};

    if (theme && typeof theme === "object") {
      updatedTheme = {
        ...updatedTheme,
        ...theme,
      };
    }
    /* ---------------- UPDATE SHOP ---------------- */
    const updatedShop = await ShopModel.findByIdAndUpdate(
      id,
      {
        shopName,
        type,

        description,
        currency,
        gst,
        deliveryType,
        deliveryPrice,
        freeDeliveryLimit,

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
        whatsapp: whatsappData,
        youtube,
        shopUsername: newUsername,
        acceptHomeDelivery,
        acceptTakeaway,
        deliveryFee,
        takeawayFee,
        banner: finalizedBanners,
        logo,

        theme: updatedTheme, // ✅ ADD THIS
      },
      { new: true },
    );

    /* ---------------- CASCADE USERNAME ---------------- */
    if (newUsername && oldUsername !== newUsername) {
      await Promise.all([
        CategoryModel.updateMany(
          { shopUsername: oldUsername },
          { $set: { shopUsername: newUsername } },
        ),
        ItemModel.updateMany(
          { shopUsername: oldUsername },
          { $set: { shopUsername: newUsername } },
        ),
        Template_Model.updateOne(
          { shopUsername: oldUsername },
          { $set: { shopUsername: newUsername } },
        ),
        OrdersModel.updateMany(
          { shopUsername: oldUsername },
          { $set: { shopUsername: newUsername } },
        ),
        CustomDomainModel.updateOne(
          { shopUsername: oldUsername },
          { $set: { shopUsername: newUsername } },
        ),
        BannerSettingModel.updateMany(
          { shopUsername: oldUsername },
          { $set: { shopUsername: newUsername } },
        ),
      ]);
    }

    return res.status(200).json({
      success: true,
      data: updatedShop,
      message: "Shop updated successfully",
    });
  } catch (err) {
    console.error("Update Shop Error:", err);
    return res.status(500).json({
      success: false,
      message: err.message || "Internal Server Error",
    });
  }
};
export const updateNavbarTheme = async (req, res) => {
  const { id } = req.params;
  const { navbar } = req.body;

  if (!navbar || typeof navbar !== "object") {
    return res.status(400).json({
      success: false,
      message: "Navbar theme data is required",
    });
  }

  try {
    const shop = await ShopModel.findById(id);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    // Ensure theme object exists
    if (!shop.theme) {
      shop.theme = {};
    }

    // Ensure navbar object exists
    if (!shop.theme.navbar) {
      shop.theme.navbar = {};
    }

    // Allowed navbar fields
    const allowedFields = [
      "background",
      "text",
      "hoverText",
      "iconColor",
      "fontFamily",
      "fontWeight",
      "fontSize",
      "paddingVertical",
      "paddingHorizontal",
      "logoWidth",
      "logoHeight",
      "logoRadius",
      "logoRadiusUnit",
      "showShopInfo",
    ];
    // Safe merge
    for (const key of Object.keys(navbar)) {
      if (!allowedFields.includes(key)) continue;

      shop.theme.navbar[key] = navbar[key];
    }

    await shop.save();

    return res.status(200).json({
      success: true,
      message: "Navbar theme updated successfully",
      data: shop.theme.navbar,
    });
  } catch (error) {
    console.error("Navbar theme update error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
export const updateProductCardTheme = async (req, res) => {
  const { id } = req.params;
  const { productCard } = req.body;

  try {
    const shop = await ShopModel.findById(id);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    if (!shop.theme) shop.theme = {};
    if (!shop.theme.productCard) shop.theme.productCard = {};

    const allowedFields = [
      "background",
      "subTitleColor",
      "titleColor",
      "priceColor",
      "ratingColor",
      "offerBadgeBackground",
      "offerBadgeText",
      "borderRadius",
      "shadow",
      "buttonBackground",
      "buttontextColor",
      "buttonHoverBackground",
      "buttonHovertextColor",
      "savedPriceColor",
    ];

    for (const key of Object.keys(productCard)) {
      if (allowedFields.includes(key)) {
        shop.theme.productCard[key] = productCard[key];
      }
    }

    await shop.save();

    return res.status(200).json({
      success: true,
      data: shop.theme.productCard,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const deleteSpecificShopData = async (req, res) => {
  try {
    const id = req.params.id;

    // ✅ Step 1: Check if shop has categories
    const ExistCategory = await CategoryModel.findOne({ shopId: id });
    if (ExistCategory) {
      return res.status(400).json({
        success: false,
        message: "Please delete all categories before deleting this shop!",
      });
    }

    // ✅ Step 2: Find shop
    const shop = await ShopModel.findById(id);
    if (!shop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not yet created!" });
    }

    // ✅ Step 3: Delete banners from Cloudinary & Dynamic Banner settings
    if (Array.isArray(shop.banner) && shop.banner.length > 0) {
      const bannerIds = [];

      await Promise.all(
        shop.banner
          .filter((b) => b?.public_id)
          .map(async (b) => {
            bannerIds.push(b._id?.toString());
            await cloudinary.uploader.destroy(b.public_id);
          }),
      );

      // 🧹 Remove these banners from BannerSettingModel
      await BannerSettingModel.updateMany(
        { shopId: id },
        { $pull: { banners: { "banner._id": { $in: bannerIds } } } },
      );
    }

    // ✅ Step 4: Delete logo if exists
    if (shop.logo?.public_id) {
      await cloudinary.uploader.destroy(shop.logo.public_id);
    }

    // ✅ Step 5: Delete the actual shop
    await ShopModel.findByIdAndDelete(id);

    // ✅ Step 6: Optional - remove empty banner settings document
    await BannerSettingModel.deleteMany({
      shopId: id,
      $or: [{ banners: { $size: 0 } }, { banners: { $exists: false } }],
    });

    return res.status(200).json({
      success: true,
      message: "Shop and related banners removed successfully!",
    });
  } catch (error) {
    console.error("Error deleting shop:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete shop.",
      error: error.message,
    });
  }
};

export const deleteShopBanner = async (req, res) => {
  try {
    const { shopId } = req.params;
    const { public_id } = req.body;

    if (!public_id) {
      return res.status(400).json({
        success: false,
        message: "public_id is required",
      });
    }

    const shop = await ShopModel.findById(shopId);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    if (!Array.isArray(shop.banner) || shop.banner.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No banner image to delete",
      });
    }

    const bannerIndex = shop.banner.findIndex((b) => b.public_id === public_id);

    if (bannerIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Banner image not found",
      });
    }

    // 🔥 DELETE FROM CLOUDINARY
    await cloudinary.uploader.destroy(public_id);

    // 🔥 REMOVE ONLY THAT BANNER
    shop.banner.splice(bannerIndex, 1);
    await shop.save();

    return res.status(200).json({
      success: true,
      message: "Banner deleted successfully",
    });
  } catch (err) {
    console.error("Delete banner error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const deleteShopLogo = async (req, res) => {
  try {
    const { shopId } = req.params;

    const shop = await ShopModel.findById(shopId);
    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    if (!shop.logo?.public_id) {
      return res.status(400).json({
        success: false,
        message: "No logo to delete",
      });
    }

    await cloudinary.uploader.destroy(shop.logo.public_id);

    shop.logo = null;
    await shop.save();

    return res.status(200).json({
      success: true,
      message: "Logo deleted successfully",
    });
  } catch (err) {
    console.error("Delete logo error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
