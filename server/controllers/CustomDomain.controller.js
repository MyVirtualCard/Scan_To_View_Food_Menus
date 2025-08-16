import dns from "dns/promises";
import CustomDomainModel from "../models/CustomDomain.model.js";
import ShopModel from "../models/Shop.model.js";
import Template_Model from "../models/Template.model.js";
import cron from "node-cron";
import { setupCustomDomain, removeCustomDomain } from "./Auto_proxy.js";
import { createDNSZone } from "./createDNSZone.js";
// import * as publicIp from 'public-ip';
import { publicIp } from "public-ip";
import fs from "fs";
import { execSync } from "child_process"; // if using execSync in removeCustomDomain

const REQUIRED_NAMESERVERS = ["ns1.onlineshop4u.in", "ns2.onlineshop4u.in"];
// export const addCustomDomain = async (req, res) => {
//   try {
//     const { shopId, customDomain, shopUsername } = req.body;

//     // 1️⃣ Validate inputs
//     if (!shopId || !customDomain || !shopUsername) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     const domainLower = customDomain.toLowerCase().trim();

//     // 2️⃣ Check if shop exists
//     const shop = await ShopModel.findById(shopId);
//         const TemplateExits = await Template_Model.findOne(shopUsername);
//     if (!shop) {
//       return res.status(404).json({ message: "Shop not found" });
//     }
//   if (!TemplateExits) {
//       return res.status(404).json({ message: "Template Data not found" });
//     }
//     // 3️⃣ Check if domain already in use
//     const exists = await CustomDomainModel.findOne({ customDomain: domainLower });
//     if (exists) {
//       return res.status(400).json({ message: "Domain already in use" });
//     }

//     // 4️⃣ Save domain record with pending status
//     const domainData = await CustomDomainModel.create({
//       shopId,
//       shopUsername,
//       customDomain: domainLower,
//       sslStatus: "pending",
//       status: "pending",
//     });

//     // 5️⃣ Update shop record
//     shop.customDomain = domainLower;
//     shop.isCustomDomainEnabled = true;
//        // 5️⃣ Update shop record
//     TemplateExits.customDomain = domainLower;
//     await shop.save();

//     // 6️⃣ Trigger automated reverse proxy + SSL setup
//     setupCustomDomain(domainLower)
//       .then(async (success) => {
//         domainData.sslStatus = success ? "active" : "failed";
//         domainData.status = success ? "active" : "error";
//         await domainData.save();
//       })
//       .catch(async (err) => {
//         console.error(`❌ Domain setup failed for ${domainLower}:`, err);
//         domainData.sslStatus = "failed";
//         domainData.status = "error";
//         await domainData.save();
//       });

//     // 7️⃣ Respond immediately (async setup continues in background)
//     return res.json({
//       message: "Custom domain saved. Setup in progress.",
//       data: domainData,
//     });

//   } catch (err) {
//     console.error("❌ Error adding custom domain:", err);
//     return res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// Fetch by Shop ID

// export const removeCustomDomain = async (req, res) => {
//   try {
//     const { domainId } = req.params;

//     // Find domain
//     const domain = await CustomDomainModel.findById(domainId);
//     if (!domain) {
//       return res.status(404).json({ message: "Domain not found" });
//     }

//     // Update ShopModel
//     await ShopModel.findByIdAndUpdate(domain.shopId, {
//       $unset: { customDomain: "" },
//       isCustomDomainEnabled: false,
//     });

//     // Remove from CustomDomainModel
//     await domain.deleteOne();

//     res.json({ message: "Custom domain removed and shop updated" });
//   } catch (err) {
//     console.error("Error removing custom domain:", err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// export const deleteCustomDomain = async (req, res) => {
//   try {
//     const { shopId, customDomain } = req.body;

//     if (!shopId || !customDomain) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     const domainLower = customDomain.toLowerCase().trim();

//     // 1️⃣ Find domain record
//     const domainRecord = await CustomDomainModel.findOne({
//       shopId,
//       customDomain: domainLower,
//     });

//     if (!domainRecord) {
//       return res.status(404).json({ message: "Custom domain not found" });
//     }

//     // 2️⃣ Remove Nginx + SSL
//     const nginxRemoved = removeCustomDomain(domainLower);

//     // 3️⃣ Delete domain record from DB
//     await CustomDomainModel.deleteOne({ _id: domainRecord._id });

//     // 4️⃣ Update shop record
//     const shop = await ShopModel.findById(shopId);
//     if (shop) {
//       shop.customDomain = null;
//       shop.isCustomDomainEnabled = false;
//       await shop.save();
//     }

//     // 5️⃣ Update template record
//     const template = await Template_Model.findOne({ shopUsername: shop?.shopUsername });
//     if (template) {
//       template.customDomain = null;
//       await template.save();
//     }

//     return res.json({
//       message: `Custom domain ${domainLower} deleted successfully`,
//       nginxRemoved,
//     });

//   } catch (err) {
//     console.error("❌ Error deleting custom domain:", err);
//     return res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// export const addCustomDomain = async (req, res) => {
//   try {
//     const { shopId, customDomain, shopUsername } = req.body;

//     if (!shopId || !customDomain || !shopUsername) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     const domainLower = customDomain.toLowerCase().trim();

//     // 1️⃣ Check if domain uses our nameservers
//     let nsRecordsLower = [];
//     try {
//       const nsRecords = await dns.resolveNs(domainLower);
//       nsRecordsLower = nsRecords.map(ns => ns.toLowerCase().replace(/\.$/, ""));
//     } catch (dnsErr) {
//       return res.status(400).json({
//         message: `DNS lookup failed for ${domainLower}. Please ensure the domain is registered and nameservers are set to: ${REQUIRED_NAMESERVERS.join(", ")}`,
//         error: dnsErr.code
//       });
//     }

//     const allNsMatch = REQUIRED_NAMESERVERS.every(reqNs =>
//       nsRecordsLower.includes(reqNs)
//     );

//     if (!allNsMatch) {
//       return res.status(400).json({
//         message: `Nameservers not set correctly. Please update to: ${REQUIRED_NAMESERVERS.join(", ")}`,
//         current: nsRecordsLower
//       });
//     }

//     // 2️⃣ Check shop exists
//     const shop = await ShopModel.findById(shopId);
//     if (!shop) {
//       return res.status(404).json({ message: "Shop not found" });
//     }

//     // 3️⃣ Check template exists
//     const templateExists = await Template_Model.findOne({ shopUsername });
//     if (!templateExists) {
//       return res.status(404).json({ message: "Template data not found" });
//     }

//     // 4️⃣ Check if domain already in use
//     const exists = await CustomDomainModel.findOne({ customDomain: domainLower });
//     if (exists) {
//       return res.status(400).json({ message: "Domain already in use" });
//     }

//     // 5️⃣ Save domain record with pending status
//     const domainData = await CustomDomainModel.create({
//       shopId,
//       shopUsername,
//       customDomain: domainLower,
//       sslStatus: "pending",
//       status: "pending",
//     });

//     // 6️⃣ Update shop & template
//     shop.customDomain = domainLower;
//     shop.isCustomDomainEnabled = true;
//     await shop.save();

//     templateExists.customDomain = domainLower;
//     await templateExists.save();

//     // 7️⃣ Trigger setup (dynamic subpath)
//     const targetUrl = `https://onlineshop4u.in/${shopUsername}`;
//     setupCustomDomain(domainLower, targetUrl)
//       .then(async (success) => {
//         domainData.sslStatus = success ? "active" : "failed";
//         domainData.status = success ? "active" : "error";
//         await domainData.save();
//       })
//       .catch(async (err) => {
//         console.error(`❌ Domain setup failed for ${domainLower}:`, err);
//         domainData.sslStatus = "failed";
//         domainData.status = "error";
//         await domainData.save();
//       });

//     // 8️⃣ Respond immediately (async setup continues in background)
//     return res.json({
//       message: "Custom domain saved. Setup in progress.",
//       data: domainData,
//     });

//   } catch (err) {
//     console.error("❌ Error adding custom domain:", err);
//     return res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// export const getCustomDomainByShop = async (req, res) => {
//   try {
//     const { shopId } = req.params;

//     // Find shop
//     const shop = await ShopModel.findById(shopId).select(
//       "customDomain isCustomDomainEnabled"
//     );
//     if (!shop) {
//       return res.status(404).json({ message: "Shop not found" });
//     }

//     // Find domain details
//     const domainData = await CustomDomainModel.findOne({ shopId });

//     res.json({
//       shopId,
//       customDomain: shop.customDomain || null,
//       isCustomDomainEnabled: shop.isCustomDomainEnabled || false,
//       sslStatus: domainData?.sslStatus || "unknown",
//     });
//   } catch (err) {
//     console.error("Error fetching custom domain:", err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };
// export const deleteCustomDomain = async (req, res) => {
//   try {
//     const { domainId } = req.params;

//     // 1️⃣ Find the domain record by ID
//     const domainRecord = await CustomDomainModel.findById(domainId);
//     if (!domainRecord) {
//       return res.status(404).json({ message: "Custom domain not found" });
//     }

//     const domainLower = domainRecord.customDomain.toLowerCase();

//     // 2️⃣ Remove Nginx + SSL
//     const nginxRemoved = removeCustomDomain(domainLower);

//     // 3️⃣ Delete domain record
//     await CustomDomainModel.deleteOne({ _id: domainId });

//     // 4️⃣ Update shop
//     const shop = await ShopModel.findById(domainRecord.shopId);
//     if (shop) {
//       shop.customDomain = null;
//       shop.isCustomDomainEnabled = false;
//       await shop.save();
//     }

//     // 5️⃣ Update template
//     const template = await Template_Model.findOne({ shopUsername: shop?.shopUsername });
//     if (template) {
//       template.customDomain = null;
//       await template.save();
//     }

//     return res.json({
//       message: `Custom domain ${domainLower} deleted successfully`,
//       nginxRemoved,
//     });

//   } catch (err) {
//     console.error("❌ Error deleting custom domain:", err);
//     return res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

export const addCustomDomain = async (req, res) => {
  try {
    const { shopId, customDomain, shopUsername } = req.body;

    if (!shopId || !customDomain || !shopUsername) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const domainLower = customDomain.toLowerCase().trim();

    // 1️⃣ Check if domain uses our nameservers
    let nsRecordsLower = [];
    try {
      const nsRecords = await dns.resolveNs(domainLower);
      nsRecordsLower = nsRecords.map((ns) =>
        ns.toLowerCase().replace(/\.$/, "")
      );
    } catch (dnsErr) {
      return res.status(400).json({
        message: `DNS lookup failed for ${domainLower}. Please ensure the domain is registered and nameservers are set to: ${REQUIRED_NAMESERVERS.join(
          ", "
        )}`,
        error: dnsErr.code,
      });
    }

    const allNsMatch = REQUIRED_NAMESERVERS.every((reqNs) =>
      nsRecordsLower.includes(reqNs)
    );

    if (!allNsMatch) {
      return res.status(400).json({
        message: `Nameservers not set correctly. Please update to: ${REQUIRED_NAMESERVERS.join(
          ", "
        )}`,
        current: nsRecordsLower,
      });
    }

    // 2️⃣ Check shop exists
    const shop = await ShopModel.findById(shopId);
    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }

    // 3️⃣ Check template exists
    const templateExists = await Template_Model.findOne({ shopUsername });
    if (!templateExists) {
      return res.status(404).json({ message: "Template data not found" });
    }

    // 4️⃣ Check if domain already in use
    const exists = await CustomDomainModel.findOne({
      customDomain: domainLower,
    });
    if (exists) {
      return res.status(400).json({ message: "Domain already in use" });
    }

    // 5️⃣ Save domain record with "pending_verification" status
    const domainData = await CustomDomainModel.create({
      shopId,
      shopUsername,
      customDomain: domainLower,
      sslStatus: "not_started",
      status: "pending_verification", // Wait for super admin approval
      verificationDate: new Date(),
    });

    // 6️⃣ Don't update shop/template until approved
    return res.json({
      message: "Custom domain request submitted. Awaiting admin verification.",
      data: domainData,
    });
  } catch (err) {
    console.error("❌ Error adding custom domain:", err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

// controllers/CustomDomain.controller.js
export const getCustomDomainByShop = async (req, res) => {
  try {
    const { shopId } = req.params;

    // Find shop
    const shop = await ShopModel.findById(shopId).select(
      "shopName customDomain isCustomDomainEnabled"
    );

    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }

    // Get domain record
    const domainData = await CustomDomainModel.findOne({ shopId }).select(
      "domainName sslStatus verificationStatus createdAt updatedAt"
    );

    res.json({
      shopId,
      shopName: shop.shopName,
      customDomain: shop.customDomain || null,
      isCustomDomainEnabled: shop.isCustomDomainEnabled || false,
      domainName: domainData?.domainName || null,
      sslStatus: domainData?.sslStatus || "unknown", // pending | active | failed
      verificationStatus: domainData?.verificationStatus || "unverified", // verified | unverified
      createdAt: domainData?.createdAt || null,
      updatedAt: domainData?.updatedAt || null,
    });
  } catch (err) {
    console.error("Error fetching custom domain:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// export const approveCustomDomain = async (req, res) => {
//   try {
//     const { domainId } = req.params;

//     const domainRecord = await CustomDomainModel.findById(domainId);
//     if (!domainRecord) {
//       return res.status(404).json({ message: "Custom domain not found" });
//     }

//     if (domainRecord.status === "active") {
//       return res.status(400).json({ message: "Domain already active" });
//     }

//     const shop = await ShopModel.findById(domainRecord.shopId);
//     if (!shop) {
//       return res.status(404).json({ message: "Shop not found" });
//     }

//     const template = await Template_Model.findOne({ shopUsername: shop.shopUsername });
//     if (!template) {
//       return res.status(404).json({ message: "Template not found" });
//     }

//     // 🔹 Trigger Nginx + SSL setup
//     const targetUrl = `https://onlineshop4u.in/${shop.shopUsername}`;
//     setupCustomDomain(domainRecord.customDomain, targetUrl)
//       .then(async (success) => {
//         domainRecord.sslStatus = success ? "active" : "failed";
//         domainRecord.status = success ? "active" : "error";
//         await domainRecord.save();

//         if (success) {
//           shop.customDomain = domainRecord.customDomain;
//           shop.isCustomDomainEnabled = true;
//           await shop.save();

//           template.customDomain = domainRecord.customDomain;
//           await template.save();
//         }
//       })
//       .catch(async (err) => {
//         console.error(`❌ Domain setup failed for ${domainRecord.customDomain}:`, err);
//         domainRecord.sslStatus = "failed";
//         domainRecord.status = "error";
//         await domainRecord.save();
//       });

//     return res.json({
//       message: "Domain approval started. Setup running in background.",
//       data: domainRecord
//     });

//   } catch (err) {
//     console.error("❌ Error approving custom domain:", err);
//     return res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

export const approveCustomDomain = async (req, res) => {
  try {
    const { domainId } = req.params;

    // 1️⃣ Validate domainId
    if (!domainId || domainId.length !== 24) {
      return res.status(400).json({ message: "❌ Invalid domain ID" });
    }

    // 2️⃣ Fetch domain record
    const domainRecord = await CustomDomainModel.findById(domainId);
    if (!domainRecord)
      return res.status(404).json({ message: "❌ Custom domain not found" });

    // 3️⃣ Fetch shop
    const shop = await ShopModel.findById(domainRecord.shopId);
    if (!shop) return res.status(404).json({ message: "❌ Shop not found" });

    // 4️⃣ Fetch template
    const template = await Template_Model.findOne({
      shopUsername: shop.shopUsername,
    });
    if (!template)
      return res.status(404).json({ message: "❌ Template not found" });

    // 5️⃣ Get VPS public IP
    const serverIp = await publicIp({
      fallbackUrls: ["https://ifconfig.me/ip"],
    });

    // 6️⃣ Create DNS Zone (BIND)
    const zoneStatus = await createDNSZone(domainRecord.customDomain, serverIp);

    // 7️⃣ Setup Nginx + SSL
    const targetUrl = `https://onlineshop4u.in/${shop.shopUsername}`;
    const setupResult = await setupCustomDomain(
      domainRecord.customDomain,
      targetUrl
    );
    const success = setupResult.success;

    // 8️⃣ Update domain record
    domainRecord.sslStatus = success ? "active" : "failed";
    domainRecord.status = success ? "active" : "error";
    domainRecord.lastError = success ? null : setupResult.message;
    await domainRecord.save();

    // 9️⃣ Update shop and template if success
    if (success) {
      shop.customDomain = domainRecord.customDomain;
      shop.isCustomDomainEnabled = true;
      await shop.save();

      template.customDomain = domainRecord.customDomain;
      await template.save();
    }

    // 10️⃣ Send response
    return res.json({
      message:
        zoneStatus === "exists"
          ? `⚠️ Zone already existed. Domain ${domainRecord.customDomain} approved.`
          : success
          ? `✅ Domain ${domainRecord.customDomain} approved, DNS created, SSL active.`
          : `❌ Domain setup failed: ${setupResult.message}`,
      data: domainRecord,
    });
  } catch (err) {
    console.error("❌ Error approving custom domain:", err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

// export const deleteCustomDomain = async (req, res) => {
//   try {
//     const { shopId, customDomain } = req.body;

//     if (!shopId || !customDomain) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     const domainLower = customDomain.toLowerCase().trim();

//     // 1️⃣ Find domain record
//     const domainRecord = await CustomDomainModel.findOne({
//       shopId,
//       customDomain: domainLower,
//     });

//     if (!domainRecord) {
//       return res.status(404).json({ message: "Custom domain Data not found!" });
//     }

//     // 2️⃣ Remove Nginx + SSL
//     const nginxRemoved = removeCustomDomain(domainLower);
//     if (!nginxRemoved) {
//       return res
//         .status(500)
//         .json({ message: "Failed to remove Nginx config for this domain" });
//     }
//     // 3️⃣ Test & reload Nginx to apply removal
//     try {
//       execSync("sudo nginx -t"); // test syntax
//       execSync("sudo systemctl reload nginx"); // reload
//     } catch (nginxErr) {
//       console.warn(`⚠️ Failed to reload Nginx: ${nginxErr.message}`);
//     }

//     // 4️⃣ Remove BIND zone file
//     const zoneFile = `/etc/bind/zones/db.${domainLower}`;
//     let bindRemoved = false;
//     if (fs.existsSync(zoneFile)) {
//       fs.unlinkSync(zoneFile);
//       try {
//         execSync("sudo rndc reload"); // reload BIND safely
//         bindRemoved = true;
//       } catch (bindErr) {
//         console.warn(`⚠️ Failed to reload BIND: ${bindErr.message}`);
//       }
//     }

//     // 5️⃣ Delete domain record from DB
//     await CustomDomainModel.deleteOne({ _id: domainRecord._id });

//     // 6️⃣ Update shop record
//     const shop = await ShopModel.findById(shopId);
//     if (shop) {
//       shop.customDomain = null;
//       shop.isCustomDomainEnabled = false;
//       await shop.save();
//     }

//     // 7️⃣ Update template record
//     const template = await Template_Model.findOne({
//       shopUsername: shop?.shopUsername,
//     });
//     if (template) {
//       template.customDomain = null;
//       await template.save();
//     }

//     return res.json({
//       message: `Custom domain ${domainLower} deleted successfully`,
//       nginxRemoved,
//       bindRemoved,
//     });
//   } catch (err) {
//     console.error("❌ Error deleting custom domain:", err);
//     return res
//       .status(500)
//       .json({ message: "Server error", error: err.message });
//   }
// };


export const deleteCustomDomain = async (req, res) => {
  try {
    const { shopId } = req.params;

    if (!shopId || shopId.length !== 24) {
      return res.status(400).json({ message: "❌ Invalid domain ID" });
    }

    // 1️⃣ Find domain record
    const domainRecord = await CustomDomainModel.findOne({shopId:shopId});
    console.log(domainRecord)
    if (!domainRecord) {
      return res.status(404).json({ message: "Custom domain not found" });
    }

    const domainLower = domainRecord.customDomain.toLowerCase().trim();

    // 2️⃣ Remove Nginx + SSL
    const configPath = `/etc/nginx/sites-available/${domainLower}`;
    const enabledPath = `/etc/nginx/sites-enabled/${domainLower}`;

    if (fs.existsSync(enabledPath)) fs.unlinkSync(enabledPath);
    if (fs.existsSync(configPath)) fs.unlinkSync(configPath);

    // Remove SSL cert
    try {
      execSync(`sudo certbot delete --cert-name ${domainLower} -n`);
    } catch (sslErr) {
      console.warn(`⚠ Failed to delete SSL cert for ${domainLower}:`, sslErr.message);
    }

    // Remove BIND zone file
    const zoneFile = `/etc/bind/zones/db.${domainLower}`;
    if (fs.existsSync(zoneFile)) fs.unlinkSync(zoneFile);

    // Reload Nginx
    execSync("sudo nginx -t");
    execSync("sudo systemctl reload nginx");

    // Reload BIND
    try {
      execSync("sudo rndc reload");
    } catch (bindErr) {
      console.warn(`⚠ Failed to reload BIND: ${bindErr.message}`);
    }

    // 3️⃣ Delete domain record from DB
    await CustomDomainModel.deleteOne({ shopId: shopId });

    // 4️⃣ Update shop record
    const shop = await ShopModel.findById(domainRecord.shopId);
    if (shop) {
      shop.customDomain = null;
      shop.isCustomDomainEnabled = false;
      await shop.save();
    }

    // 5️⃣ Update template record
    const template = await Template_Model.findOne({ shopUsername: shop?.shopUsername });
    if (template) {
      template.customDomain = null;
      await template.save();
    }

    return res.json({
      message: `Custom domain ${domainLower} deleted successfully`,
    });

  } catch (err) {
    console.error("❌ Error deleting custom domain:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};