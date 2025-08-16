import dns from "dns/promises";
import fs from "fs";
import { exec } from "child_process";
import {publicIp} from "public-ip";



// Paths for BIND
const ZONE_PATH = "/etc/bind/zones";
const NAMED_CONF = "/etc/bind/named.conf.local";

// Utility: Create DNS zone for new domain
export async function createDNSZone(domain, vpsIp) {
  return new Promise((resolve, reject) => {
    const zoneFile = `${ZONE_PATH}/db.${domain}`;

    // ✅ Check if zone file already exists
    if (fs.existsSync(zoneFile)) {
      console.log(`⚠️ Zone file already exists for ${domain}`);
      return resolve("exists");
    }

    const zoneConfig = `
$TTL    3600
@       IN      SOA     ns1.onlineshop4u.in. admin.onlineshop4u.in. (
                        ${Date.now()} ; Serial
                        3600       ; Refresh
                        1800       ; Retry
                        1209600    ; Expire
                        86400 )    ; Minimum TTL
;
        IN      NS      ns1.onlineshop4u.in.
        IN      NS      ns2.onlineshop4u.in.

@       IN      A       ${vpsIp}
www     IN      A       ${vpsIp}
`;

    // 1️⃣ Write zone file
    fs.writeFileSync(zoneFile, zoneConfig);

    // 2️⃣ Add to named.conf.local if not already present
    const confEntry = `zone "${domain}" {\n\ttype master;\n\tfile "${zoneFile}";\n};\n`;
    let conf = fs.readFileSync(NAMED_CONF, "utf-8");
    if (!conf.includes(`zone "${domain}"`)) {
      fs.appendFileSync(NAMED_CONF, confEntry);
    } else {
      console.log(`⚠️ Zone entry already exists in named.conf.local for ${domain}`);
    }

    // 3️⃣ Reload BIND
    exec("rndc reload", (err, stdout, stderr) => {
      if (err) {
        return reject(stderr);
      }
      console.log(`✅ Zone for ${domain} created & BIND reloaded.`);
      resolve("created");
    });
  });
}