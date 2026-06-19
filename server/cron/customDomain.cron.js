import cron from "node-cron";
import dns from "dns/promises";
import CustomDomainModel from "../models/CustomDomain.model.js";
import { setupCustomDomain } from "../controllers/Auto_proxy.js";

// Helper: check if domain points to your server IP
async function verifyDNS(domain, expectedIp) {
  try {
    const records = await dns.lookup(domain);
    return records.address === expectedIp;
  } catch (err) {
    console.error(`❌ DNS check failed for ${domain}:`, err.message);
    return false;
  }
}

export function startCustomDomainCron(serverIp = "YOUR_SERVER_PUBLIC_IP") {
  // Runs every 5 minutes
  cron.schedule("*/5 * * * *", async () => {
    console.log("🔄 Custom domain cron running...");

    try {
      const domains = await CustomDomainModel.find({
  status: {
    $in: [
      "pending_verification",
      "dns_pending",
      "pending"
    ]
  }
});

      for (const domainRecord of domains) {
        const { customDomain, status } = domainRecord;

        if (status === "pending_verification") {
          // Step 1: Verify DNS is pointing correctly
          const ok = await verifyDNS(customDomain, serverIp);

          if (ok) {
            console.log(`✅ DNS verified for ${customDomain}, moving to setup...`);
            domainRecord.status = "pending"; // now ready for nginx+ssl
            await domainRecord.save();
          } else {
            console.log(`⏳ DNS not yet pointing for ${customDomain}`);
            domainRecord.lastCheckedAt = new Date();
            await domainRecord.save();
          }
        }

        if (domainRecord.status === "pending") {
          // Step 2: Run Nginx + SSL setup
          const success = await setupCustomDomain(
            customDomain,
            `https://onlineshop4u.in/${domainRecord.shopUsername}`
          );

          domainRecord.sslStatus = success ? "active" : "failed";
          domainRecord.status = success ? "active" : "error";
          domainRecord.lastCheckedAt = new Date();
          domainRecord.lastError = success ? null : "Nginx/SSL setup failed";
          await domainRecord.save();

          console.log(
            success
              ? `🌍 ${customDomain} is now live`
              : `❌ Failed to activate ${customDomain}`
          );
        }
      }
    } catch (err) {
      console.error("❌ Cron error:", err.message);
    }
  });

  console.log("✅ Custom domain cron started (runs every 5 mins)");
}
