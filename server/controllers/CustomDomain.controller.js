import CustomDomainModel from "../models/CustomDomain.model.js";
import ShopModel from "../models/Shop.model.js";
import Template_Model from "../models/Template.model.js";
import { setupCustomDomain } from "./Auto_proxy.js";

export const addCustomDomain = async (req, res) => {
  try {
    const { shopId, customDomain, shopUsername } = req.body;

    // 1️⃣ Validate inputs
    if (!shopId || !customDomain || !shopUsername) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const domainLower = customDomain.toLowerCase().trim();

    // 2️⃣ Check if shop exists
    const shop = await ShopModel.findById(shopId);
        const TemplateExits = await Template_Model.findOne(shopUsername);
    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }
  if (!TemplateExits) {
      return res.status(404).json({ message: "Template Data not found" });
    }
    // 3️⃣ Check if domain already in use
    const exists = await CustomDomainModel.findOne({ customDomain: domainLower });
    if (exists) {
      return res.status(400).json({ message: "Domain already in use" });
    }

    // 4️⃣ Save domain record with pending status
    const domainData = await CustomDomainModel.create({
      shopId,
      shopUsername,
      customDomain: domainLower,
      sslStatus: "pending",
      status: "pending",
    });

    // 5️⃣ Update shop record
    shop.customDomain = domainLower;
    shop.isCustomDomainEnabled = true;
       // 5️⃣ Update shop record
    TemplateExits.customDomain = domainLower;
    await shop.save();

    // 6️⃣ Trigger automated reverse proxy + SSL setup
    setupCustomDomain(domainLower)
      .then(async (success) => {
        domainData.sslStatus = success ? "active" : "failed";
        domainData.status = success ? "active" : "error";
        await domainData.save();
      })
      .catch(async (err) => {
        console.error(`❌ Domain setup failed for ${domainLower}:`, err);
        domainData.sslStatus = "failed";
        domainData.status = "error";
        await domainData.save();
      });

    // 7️⃣ Respond immediately (async setup continues in background)
    return res.json({
      message: "Custom domain saved. Setup in progress.",
      data: domainData,
    });

  } catch (err) {
    console.error("❌ Error adding custom domain:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Fetch by Shop ID
export const getCustomDomainByShop = async (req, res) => {
  try {
    const { shopId } = req.params;

    // Find shop
    const shop = await ShopModel.findById(shopId).select("customDomain isCustomDomainEnabled");
    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }

    // Find domain details
    const domainData = await CustomDomainModel.findOne({ shopId });
    
    res.json({
      shopId,
      customDomain: shop.customDomain || null,
      isCustomDomainEnabled: shop.isCustomDomainEnabled || false,
      sslStatus: domainData?.sslStatus || "unknown",
    });

  } catch (err) {
    console.error("Error fetching custom domain:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
export const removeCustomDomain = async (req, res) => {
  try {
    const { domainId } = req.params;

    // Find domain
    const domain = await CustomDomainModel.findById(domainId);
    if (!domain) {
      return res.status(404).json({ message: "Domain not found" });
    }

    // Update ShopModel
    await ShopModel.findByIdAndUpdate(domain.shopId, {
      $unset: { customDomain: "" },
      isCustomDomainEnabled: false,
    });

    // Remove from CustomDomainModel
    await domain.deleteOne();

    res.json({ message: "Custom domain removed and shop updated" });

  } catch (err) {
    console.error("Error removing custom domain:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
