import fs from "fs";
import { exec } from "child_process";

const ZONE_PATH = "/etc/bind/zones";
const NAMED_CONF = "/etc/bind/named.conf.local";

// Utility: Create DNS zone for new domain
export async function createDNSZone(domain, vpsIp) {
  return new Promise((resolve, reject) => {
    try {
      const zoneFile = `${ZONE_PATH}/db.${domain}`;

      // ✅ Check if zone file already exists
      if (fs.existsSync(zoneFile)) {
        console.log(`⚠️ Zone file already exists for ${domain}`);
        return resolve("exists");
      }

      const serial = new Date()
        .toISOString()
        .replace(/[-T:]/g, "")
        .slice(0, 10) + "01"; // e.g., 2025081301

      const zoneConfig = `$TTL 3600
@   IN  SOA ns1.onlineshop4u.in. admin.onlineshop4u.in. (
        ${serial} ; Serial
        3600      ; Refresh
        900       ; Retry
        604800    ; Expire
        86400     ; Negative Cache TTL
)

; Nameservers
@   IN  NS  ns1.onlineshop4u.in.
@   IN  NS  ns2.onlineshop4u.in.

; A records for nameservers
ns1 IN  A   ${vpsIp}
ns2 IN  A   ${vpsIp}

; A record for domain
@    IN  A   ${vpsIp}
www  IN  A   ${vpsIp}
`;

      // 1️⃣ Write zone file
      fs.writeFileSync(zoneFile, zoneConfig, "utf-8");

      // 2️⃣ Add to named.conf.local if not already present
      const confEntry = `zone "${domain}" {\n\ttype master;\n\tfile "${zoneFile}";\n};\n`;
      let conf = fs.readFileSync(NAMED_CONF, "utf-8");
      if (!conf.includes(`zone "${domain}"`)) {
        fs.appendFileSync(NAMED_CONF, confEntry);
      } else {
        console.log(`⚠️ Zone entry already exists in named.conf.local for ${domain}`);
      }

      // 3️⃣ Reload BIND
      exec("sudo rndc reload", (err, stdout, stderr) => {
        if (err) {
          console.error(`❌ BIND reload failed: ${stderr}`);
          return reject(stderr);
        }
        console.log(`✅ Zone for ${domain} created & BIND reloaded.`);
        resolve("created");
      });
    } catch (err) {
      console.error(`❌ Error creating zone for ${domain}:`, err.message);
      reject(err.message);
    }
  });
}
