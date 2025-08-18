// services/sslService.js
import { execSync } from "child_process";
import { setupCustomDomain } from "../controllers/Auto_proxy.js";

export async function provisionSSL(domain, shopUsername) {
  try {
    console.log(`🔑 Requesting SSL for ${domain}...`);

    // Run certbot (you must have certbot + nginx plugin installed)
    execSync(`sudo certbot certonly --nginx -d ${domain} --non-interactive --agree-tos -m admin@${domain}`, { stdio: "inherit" });

    console.log(`✅ SSL issued for ${domain}`);

    // Re-setup Nginx with sslReady = true
    await setupCustomDomain(domain, shopUsername, true);

    return { success: true, message: `SSL provisioned for ${domain}` };
  } catch (err) {
    console.error(`❌ SSL failed for ${domain}:`, err.message);
    return { success: false, message: err.message };
  }
}
