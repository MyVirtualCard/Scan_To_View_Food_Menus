import dns from "dns/promises";
import CustomDomainModel from "../models/CustomDomain.model.js";
import ShopModel from "../models/Shop.model.js";
import Template_Model from "../models/Template.model.js";
import cron from "node-cron";
import { setupCustomDomain, removeCustomDomain } from "./Auto_proxy.js";
import { createDNSZone } from "./createDNSZone.js";
// import * as publicIp from 'public-ip';

import fs from "fs";
import { execSync } from "child_process"; // if using execSync in removeCustomDomain
import {publicIp} from "public-ip";

const ipv4 = await publicIp({ fallbackUrls: ["https://ifconfig.me/ip"], family: 4 });
const ipv6 = await publicIp({ fallbackUrls: ["https://ifconfig.me/ip"], family: 6 }).catch(() => null);

const REQUIRED_NAMESERVERS = ["ns1.onlineshop4u.in", "ns2.onlineshop4u.in"];
// controllers/CustomDomain.controller.js

//Add custom domain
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

//     // 5️⃣ Save domain record with "pending_verification" status
//     const domainData = await CustomDomainModel.create({
//       shopId,
//       shopUsername,
//       customDomain: domainLower,
//       sslStatus: "not_started",
//       status: "pending_verification", // Wait for super admin approval
//       verificationDate: new Date()
//     });

//     // 6️⃣ Don't update shop/template until approved
//     return res.json({
//       message: "Custom domain request submitted. Awaiting admin verification.",
//       data: domainData
//     });

//   } catch (err) {
//     console.error("❌ Error adding custom domain:", err);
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

    // ✅ 0️⃣ Skip NS check if subdomain of onlineshop4u.in
    const isOurSubdomain = domainLower.endsWith(".onlineshop4u.in");

    if (!isOurSubdomain) {
      // 1️⃣ Check if domain uses our nameservers
      let nsRecordsLower = [];
      try {
        const nsRecords = await dns.resolveNs(domainLower);
        nsRecordsLower = nsRecords.map(ns => ns.toLowerCase().replace(/\.$/, ""));
      } catch (dnsErr) {
        return res.status(400).json({
          message: `DNS lookup failed for ${domainLower}. Please ensure the domain is registered and nameservers are set to: ${REQUIRED_NAMESERVERS.join(", ")}`,
          error: dnsErr.code
        });
      }

      const allNsMatch = REQUIRED_NAMESERVERS.every(reqNs =>
        nsRecordsLower.includes(reqNs)
      );

      if (!allNsMatch) {
        return res.status(400).json({
          message: `Nameservers not set correctly. Please update to: ${REQUIRED_NAMESERVERS.join(", ")}`,
          current: nsRecordsLower
        });
      }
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
    const exists = await CustomDomainModel.findOne({ customDomain: domainLower });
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
      verificationDate: new Date()
    });

    return res.json({
      message: "Custom domain request submitted. Awaiting admin verification.",
      data: domainData
    });

  } catch (err) {
    console.error("❌ Error adding custom domain:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

//Get custom domain data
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
const VPS_IPV4 = process.env.VPS_IPV4;
const MAX_RETRIES = 5;
const RETRY_INTERVAL_MS = 60000; // 1 min
//custom domain base approve controller
// export const approveCustomDomain = async (req, res) => {
//   try {
//     const { domainId } = req.params;
//     if (!domainId || domainId.length !== 24) {
//       return res.status(400).json({ message: "❌ Invalid domain ID" });
//     }

//     // 1️⃣ Find domain record
//     const domainRecord = await CustomDomainModel.findById(domainId);
//     if (!domainRecord) return res.status(404).json({ message: "❌ Domain not found" });
//     if (domainRecord.status === "active") {
//       return res.status(400).json({ message: "⚠️ Domain already active" });
//     }

//     // 2️⃣ Find shop & template
//     const shop = await ShopModel.findById(domainRecord.shopId);
//     if (!shop) return res.status(404).json({ message: "❌ Shop not found" });

//     const template = await Template_Model.findOne({ shopUsername: shop.shopUsername });
//     if (!template) return res.status(404).json({ message: "❌ Template not found" });

//     // 3️⃣ Create DNS zone
//     await createDNSZone(domainRecord.customDomain);

//     if (!domainRecord.sslRetry) domainRecord.sslRetry = {};

//     // 🔄 Recursive retry loop
//     const checkDnsAndRetry = async (retryCount = 0) => {
//       try {
//         // 4️⃣ DNS Check
//         const addresses = await dns.lookup(domainRecord.customDomain, { all: true });
//         const dnsOk = addresses.some(a => a.address === VPS_IPV4);

//         domainRecord.sslRetry = {
//           inProgress: !dnsOk,
//           lastAttempt: new Date(),
//           nextAttempt: dnsOk ? null : new Date(Date.now() + RETRY_INTERVAL_MS),
//           retryCount,
//         };
//         await domainRecord.save();

//         if (!dnsOk) {
//           if (retryCount >= MAX_RETRIES) {
//             domainRecord.sslRetry.inProgress = false;
//             domainRecord.sslStatus = "failed";
//             domainRecord.status = "error";
//             await domainRecord.save();
//             console.warn(`❌ DNS never resolved for ${domainRecord.customDomain}`);
//             return;
//           }
//           console.log(`⚠️ DNS not ready for ${domainRecord.customDomain}. Retrying in 1m...`);
//           return setTimeout(() => checkDnsAndRetry(retryCount + 1), RETRY_INTERVAL_MS);
//         }

//         // 5️⃣ DNS OK → Generate SSL
//         let sslReady = false;
//         try {
//           execSync(
//             `sudo certbot certonly --non-interactive --agree-tos --email admin@onlineshop4u.in --nginx -d ${domainRecord.customDomain} -d www.${domainRecord.customDomain}`,
//             { stdio: "ignore" }
//           );

//           const fullchain = `/etc/letsencrypt/live/${domainRecord.customDomain}/fullchain.pem`;
//           const privkey = `/etc/letsencrypt/live/${domainRecord.customDomain}/privkey.pem`;
//           sslReady = fs.existsSync(fullchain) && fs.existsSync(privkey);
//         } catch (err) {
//           console.warn(`⚠️ SSL generation failed for ${domainRecord.customDomain}: ${err.message}`);
//         }

//         // 6️⃣ Setup Nginx
//         const setupResult = await setupCustomDomain(
//           domainRecord.customDomain,
//           shop.shopUsername,
//           sslReady
//         );

//   if (setupResult && setupResult.success) {
//   execSync("sudo systemctl reload nginx");
// }

//         domainRecord.sslStatus = sslReady ? (setupResult.success ? "active" : "failed") : "pending";
//         domainRecord.status = setupResult.success ? "active" : "error";
//         domainRecord.lastError = setupResult.success ? null : setupResult.message;
//         domainRecord.sslRetry.inProgress = !setupResult.success && retryCount < MAX_RETRIES;
//         domainRecord.sslRetry.nextAttempt = setupResult.success
//           ? null
//           : new Date(Date.now() + RETRY_INTERVAL_MS);

//         await domainRecord.save();

//         if (setupResult.success) {
//           // 7️⃣ Update shop & template
//           shop.customDomain = domainRecord.customDomain;
//           shop.isCustomDomainEnabled = true;
//           await shop.save();

//           template.customDomain = domainRecord.customDomain;
//           await template.save();

//           console.log(`✅ Domain ${domainRecord.customDomain} is live with SSL`);
//         } else if (retryCount < MAX_RETRIES) {
//           console.log(`⚠️ Setup not ready. Retrying in 1m...`);
//           return setTimeout(() => checkDnsAndRetry(retryCount + 1), RETRY_INTERVAL_MS);
//         }
//       } catch (err) {
//         console.error("❌ Error during DNS/SSL setup:", err);
//       }
//     };

//     // Start loop
//     checkDnsAndRetry();

//     return res.json({
//       message: "⚡ Domain approval started. DNS + SSL setup running in background.",
//       data: domainRecord,
//     });
//   } catch (err) {
//     console.error("❌ Error approving custom domain:", err);
//     return res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

//both apex and sub domain base consfiguration
export const approveCustomDomain = async (req, res) => {
  try {
    const { domainId } = req.params;
    if (!domainId || domainId.length !== 24) {
      return res.status(400).json({ message: "❌ Invalid domain ID" });
    }

    // 1️⃣ Find domain record
    const domainRecord = await CustomDomainModel.findById(domainId);
    if (!domainRecord) return res.status(404).json({ message: "❌ Domain not found" });
    if (domainRecord.status === "active") {
      return res.status(400).json({ message: "⚠️ Domain already active" });
    }

    // 2️⃣ Find shop & template
    const shop = await ShopModel.findById(domainRecord.shopId);
    if (!shop) return res.status(404).json({ message: "❌ Shop not found" });

    const template = await Template_Model.findOne({ shopUsername: shop.shopUsername });
    if (!template) return res.status(404).json({ message: "❌ Template not found" });

    // 3️⃣ Create DNS zone for custom domains (not your base domain)
    if (!domainRecord.customDomain.includes("." + process.env.BASE_DOMAIN)) {
      await createDNSZone(domainRecord.customDomain);
    }

    if (!domainRecord.sslRetry) domainRecord.sslRetry = {};

    // 🔄 Recursive retry loop
    const checkDnsAndRetry = async (retryCount = 0) => {
      try {
        // 4️⃣ DNS Check
        let dnsOk = false;
        try {
          const addresses = await dns.lookup(domainRecord.customDomain, { all: true });
          dnsOk = addresses.some(a => a.address === VPS_IPV4);
        } catch {
          dnsOk = false;
        }

        domainRecord.sslRetry = {
          inProgress: !dnsOk,
          lastAttempt: new Date(),
          nextAttempt: dnsOk ? null : new Date(Date.now() + RETRY_INTERVAL_MS),
          retryCount,
        };
        await domainRecord.save();

        if (!dnsOk) {
          if (retryCount >= MAX_RETRIES) {
            domainRecord.sslRetry.inProgress = false;
            domainRecord.sslStatus = "failed";
            domainRecord.status = "error";
            await domainRecord.save();
            console.warn(`❌ DNS never resolved for ${domainRecord.customDomain}`);
            return;
          }
          console.log(`⚠️ DNS not ready for ${domainRecord.customDomain}. Retrying in 1m...`);
          return setTimeout(() => checkDnsAndRetry(retryCount + 1), RETRY_INTERVAL_MS);
        }

        // 5️⃣ DNS OK → Try SSL
        let sslReady = false;
        try {
          const certDomains = domainRecord.customDomain.split(".").length > 2
            ? `-d ${domainRecord.customDomain}`
            : `-d ${domainRecord.customDomain} -d www.${domainRecord.customDomain}`;

          execSync(
            `sudo certbot certonly --non-interactive --agree-tos --email admin@onlineshop4u.in --nginx ${certDomains}`,
            { stdio: "ignore" }
          );

          const fullchain = `/etc/letsencrypt/live/${domainRecord.customDomain}/fullchain.pem`;
          const privkey = `/etc/letsencrypt/live/${domainRecord.customDomain}/privkey.pem`;
          sslReady = fs.existsSync(fullchain) && fs.existsSync(privkey);
        } catch (err) {
          console.warn(`⚠️ SSL generation failed for ${domainRecord.customDomain}: ${err.message}`);
        }

        // 6️⃣ Always set up Nginx for port 80 (HTTP), add 443 if SSL is ready
        const setupResult = await setupCustomDomain(
          domainRecord.customDomain,
          shop.shopUsername,
          sslReady
        );

        if (setupResult && setupResult.success) {
          execSync("sudo systemctl reload nginx");
        }

        domainRecord.sslStatus = sslReady ? (setupResult.success ? "active" : "failed") : "pending";
        domainRecord.status = setupResult.success ? "active" : "error";
        domainRecord.lastError = setupResult.success ? null : setupResult.message;
        domainRecord.sslRetry.inProgress = !setupResult.success && retryCount < MAX_RETRIES;
        domainRecord.sslRetry.nextAttempt = setupResult.success
          ? null
          : new Date(Date.now() + RETRY_INTERVAL_MS);

        await domainRecord.save();

        if (setupResult.success) {
          // 7️⃣ Update shop & template
          shop.customDomain = domainRecord.customDomain;
          shop.isCustomDomainEnabled = true;
          await shop.save();

          template.customDomain = domainRecord.customDomain;
          await template.save();

          console.log(`✅ Domain ${domainRecord.customDomain} is live (HTTP${sslReady ? "+HTTPS" : ""})`);
        } else if (retryCount < MAX_RETRIES) {
          console.log(`⚠️ Setup not ready. Retrying in 1m...`);
          return setTimeout(() => checkDnsAndRetry(retryCount + 1), RETRY_INTERVAL_MS);
        }
      } catch (err) {
        console.error("❌ Error during DNS/SSL setup:", err);
      }
    };

    // Start loop
    checkDnsAndRetry();

    return res.json({
      message: "⚡ Domain approval started. HTTP + SSL setup running in background.",
      data: domainRecord,
    });
  } catch (err) {
    console.error("❌ Error approving custom domain:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};
//Delete custom domain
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


