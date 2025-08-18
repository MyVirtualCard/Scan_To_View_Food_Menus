// import fs from "fs";
// import { execSync } from "child_process";
// import path from "path";

// const ZONE_PATH = "/etc/bind/zones";
// const NAMED_CONF = "/etc/bind/named.conf.local";
// const VPS_IPV4 = process.env.VPS_IPV4;

// export async function createDNSZone(domain) {
//   try {
//     const zoneFile = path.join(ZONE_PATH, `db.${domain}`);

//     // 🔹 Serial number YYYYMMDDNN
//     let today = new Date().toISOString().slice(0, 10).replace(/-/g, ""); // YYYYMMDD
//     let serial = today + "01";

//     if (fs.existsSync(zoneFile)) {
//       const content = fs.readFileSync(zoneFile, "utf-8");
//       const match = content.match(/(\d{8})(\d{2})\s*; Serial/);

//       if (match) {
//         const fileDate = match[1];
//         let counter = parseInt(match[2], 10);

//         if (fileDate === today) {
//           counter++;
//         } else {
//           counter = 1;
//         }
//         serial = today + String(counter).padStart(2, "0");
//       }
//       console.log(`⚠️ Zone exists. Updating serial to ${serial}`);
//     }

//     // 🔹 Zone content
//     const zoneConfig = `$TTL 3600
// @   IN  SOA ns1.onlineshop4u.in. admin.onlineshop4u.in. (
//         ${serial} ; Serial
//         3600      ; Refresh
//         900       ; Retry
//         604800    ; Expire
//         86400     ; Negative Cache TTL
// )

// ; Delegated Nameservers
// @   IN  NS  ns1.onlineshop4u.in.
// @   IN  NS  ns2.onlineshop4u.in.

// ; A records
// @    IN  A    ${VPS_IPV4}
// www  IN  A    ${VPS_IPV4}
// `;

//     // 🔹 Write zone file
//     fs.writeFileSync(zoneFile, zoneConfig, "utf-8");
//     console.log(`✅ Zone file created/updated for ${domain}`);

//     // 🔹 Update named.conf.local
//     let conf = fs.readFileSync(NAMED_CONF, "utf-8");
//     const zoneRegex = new RegExp(`zone "${domain}" {[^}]*};\\s*`, "g");
//     conf = conf.replace(zoneRegex, ""); // remove old entry

//     const confEntry = `zone "${domain}" {
//     type master;
//     file "${zoneFile}";
// };
// `;
//     fs.writeFileSync(NAMED_CONF, conf + confEntry, "utf-8");
//     console.log(`✅ named.conf.local updated for ${domain}`);

//     // 🔹 Reload only this zone
//     execSync(`sudo rndc reload ${domain}`);
//     console.log(`✅ Zone for ${domain} reloaded.`);

//     return "created/updated";
//   } catch (err) {
//     console.error(`❌ Error creating zone for ${domain}:`, err.message);
//     throw err;
//   }
// }



// Work Both Apex and Sub Domain


import fs from "fs";
import { execSync } from "child_process";
import path from "path";

const ZONE_PATH = "/etc/bind/zones";
const NAMED_CONF = "/etc/bind/named.conf.local";
const VPS_IPV4 = process.env.VPS_IPV4 || "185.199.53.125";

/**
 * Create or update a BIND9 DNS zone for a given domain
 * @param {string} domain - The domain to configure
 * @returns {Promise<string>} - "created/updated"
 */
export async function createDNSZone(domain) {
  try {
    const zoneFile = path.join(ZONE_PATH, `db.${domain}`);

    // 🔹 Generate new serial in YYYYMMDDNN format
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    let serial = today + "01";

    if (fs.existsSync(zoneFile)) {
      const content = fs.readFileSync(zoneFile, "utf-8");
      const match = content.match(/(\d{8})(\d{2})\s*; Serial/);

      if (match) {
        const fileDate = match[1];
        let counter = parseInt(match[2], 10);

        if (fileDate === today) {
          counter++;
        } else {
          counter = 1;
        }
        serial = today + String(counter).padStart(2, "0");
      }
      console.log(`⚠️ Updating serial for existing zone: ${serial}`);
    } else {
      console.log(`🆕 Creating new zone file for ${domain}`);
    }

    // 🔹 Zone file content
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

; A Records
@      IN  A    ${VPS_IPV4}
www    IN  A    ${VPS_IPV4}
*      IN  A    ${VPS_IPV4}
`;

    // 🔹 Write zone file
    fs.writeFileSync(zoneFile, zoneConfig, "utf-8");
    console.log(`✅ Zone file written: ${zoneFile}`);

    // 🔹 Update named.conf.local
    let conf = fs.readFileSync(NAMED_CONF, "utf-8");

    // Remove old zone entry if exists
    const zoneRegex = new RegExp(`zone "${domain}" {[^}]*};\\s*`, "g");
    conf = conf.replace(zoneRegex, "");

    const confEntry = `zone "${domain}" {
    type master;
    file "${zoneFile}";
};\n`;

    if (!conf.includes(`zone "${domain}"`)) {
      fs.writeFileSync(NAMED_CONF, conf + confEntry, "utf-8");
      console.log(`✅ named.conf.local updated for ${domain}`);
    } else {
      console.log(`ℹ️ Zone entry already exists in named.conf.local`);
    }

    // 🔹 Reload only this zone (faster than full reload)
    try {
      execSync(`sudo rndc reload ${domain}`);
      console.log(`✅ Zone reloaded: ${domain}`);
    } catch (reloadErr) {
      console.warn(`⚠️ rndc reload failed, reloading all zones...`);
      execSync(`sudo rndc reload`);
    }

    return "created/updated";
  } catch (err) {
    console.error(`❌ Failed to create/update zone for ${domain}:`, err.message);
    throw err;
  }
}

