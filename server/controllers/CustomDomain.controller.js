import CustomDomainModel from "../models/CustomDomain.model.js";
import ShopModel from "../models/Shop.model.js";

export const addCustomDomain = async (req, res) => {
  try {
    const { shopId, customDomain, shopUsername } = req.body;

    if (!shopId || !customDomain || !shopUsername) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check if shop exists
    const shop = await ShopModel.findById(shopId);
    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }

    // Check if custom domain is already taken
    const exists = await CustomDomainModel.findOne({ customDomain });
    if (exists) {
      return res.status(400).json({ message: "Domain already in use" });
    }

    // Save to CustomDomainModel
    const domainData = await CustomDomainModel.create({
      shopId,
      shopUsername,
      customDomain,
      sslStatus: "pending", // You can change this later
    });

    // Update ShopModel
    shop.customDomain = customDomain;
    shop.isCustomDomainEnabled = true;
    await shop.save();

    res.json({
      message: "Custom domain saved and shop updated",
      data: domainData,
    });

  } catch (err) {
    console.error("Error adding custom domain:", err);
    res.status(500).json({ message: "Server error", error: err.message });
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
