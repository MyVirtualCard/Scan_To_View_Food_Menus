import fs from "fs";
import { execSync } from "child_process";
import path from "path";

const ZONE_PATH = "/etc/bind/zones";
const NAMED_CONF = "/etc/bind/named.conf.local";

const VPS_IPV4 = "185.199.53.125";
const VPS_IPV6 = "2a02:4780:12:2f38::1";

export async function createDNSZone(domain) {
  try {
    const zoneFile = path.join(ZONE_PATH, `db.${domain}`);
    let serial = new Date().toISOString().replace(/[-T:]/g, "").slice(0, 10) + "01";

    // ✅ If zone exists, read current serial and increment
    if (fs.existsSync(zoneFile)) {
      const content = fs.readFileSync(zoneFile, "utf-8");
      const match = content.match(/(\d{10})(\d{2}) ; Serial/);
      if (match) {
        const newSerial = parseInt(match[1] + match[2], 10) + 1;
        serial = newSerial.toString();
      }
      console.log(`⚠️ Zone file exists. Updating serial to ${serial}`);
    }

    // Generate zone content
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

; A / AAAA records for nameservers
${VPS_IPV4 ? `ns1 IN  A    ${VPS_IPV4}\nns2 IN  A    ${VPS_IPV4}` : ""}
${VPS_IPV6 ? `ns1 IN  AAAA ${VPS_IPV6}\nns2 IN  AAAA ${VPS_IPV6}` : ""}

; A / AAAA records for domain
${VPS_IPV4 ? `@    IN  A    ${VPS_IPV4}\nwww  IN  A    ${VPS_IPV4}` : ""}
${VPS_IPV6 ? `@    IN  AAAA ${VPS_IPV6}\nwww  IN  AAAA ${VPS_IPV6}` : ""}
`;

    // Write or overwrite zone file
    fs.writeFileSync(zoneFile, zoneConfig, "utf-8");
    console.log(`✅ Zone file created/updated for ${domain}`);

    // Update named.conf.local: remove old entry first
    let conf = fs.readFileSync(NAMED_CONF, "utf-8");
    const zoneRegex = new RegExp(`zone "${domain}" {[^}]*};\\s*`, "g");
    conf = conf.replace(zoneRegex, ""); // Remove old entry if exists

    const confEntry = `zone "${domain}" {
    type master;
    file "${zoneFile}";
};
`;
    fs.writeFileSync(NAMED_CONF, conf + confEntry, "utf-8");
    console.log(`✅ named.conf.local updated for ${domain}`);

    // Reload BIND
    execSync("sudo rndc reload");
    console.log(`✅ Zone for ${domain} loaded & BIND reloaded.`);

    return "created/updated";
  } catch (err) {
    console.error(`❌ Error creating zone for ${domain}:`, err.message);
    throw err;
  }
}




// export async function createDNSZone(domain) {
//   try {
//     const zoneFile = path.join(ZONE_PATH, `db.${domain}`);
//     let serial = new Date().toISOString().replace(/[-T:]/g, "").slice(0, 8) + "01";

//     let existingZone = fs.existsSync(zoneFile) ? fs.readFileSync(zoneFile, "utf-8") : "";

//     if (existingZone) {
//       // Increment serial if exists
//       const match = existingZone.match(/(\d{10})(\d{2}) ; Serial/);
//       if (match) {
//         const newSerial = parseInt(match[1] + match[2], 10) + 1;
//         serial = newSerial.toString();
//       }
//       console.log(`⚠️ Zone file exists. Replacing with new serial: ${serial}`);
//     }

//     // Build zone file content
//     const zoneContent = `$TTL 3600
// @   IN  SOA ns1.onlineshop4u.in. admin.onlineshop4u.in. (
//         ${serial} ; Serial
//         3600      ; Refresh
//         900       ; Retry
//         604800    ; Expire
//         86400     ; Negative Cache TTL
// )

// ; Nameservers
// @   IN  NS  ns1.onlineshop4u.in.
// @   IN  NS  ns2.onlineshop4u.in.

// ; A / AAAA records for nameservers
// ${VPS_IPV4 ? `ns1 IN  A    ${VPS_IPV4}\nns2 IN  A    ${VPS_IPV4}` : ""}
// ${VPS_IPV6 ? `ns1 IN  AAAA ${VPS_IPV6}\nns2 IN  AAAA ${VPS_IPV6}` : ""}

// ; A / AAAA records for domain
// ${VPS_IPV4 ? `@    IN  A    ${VPS_IPV4}\nwww  IN  A    ${VPS_IPV4}` : ""}
// ${VPS_IPV6 ? `@    IN  AAAA ${VPS_IPV6}\nwww  IN  AAAA ${VPS_IPV6}` : ""}
// `;

//     // Write or replace zone file
//     fs.writeFileSync(zoneFile, zoneContent, "utf-8");
//     console.log(`✅ Zone file written for ${domain}`);

//     // Update named.conf.local
//     const confEntry = `zone "${domain}" {\n\ttype master;\n\tfile "${zoneFile}";\n};\n`;
//     let namedConf = fs.readFileSync(NAMED_CONF, "utf-8");
//     if (namedConf.includes(`zone "${domain}"`)) {
//       // Replace existing entry
//       namedConf = namedConf.replace(
//         new RegExp(`zone "${domain}" {[^}]+};`, "g"),
//         confEntry.trim()
//       );
//       fs.writeFileSync(NAMED_CONF, namedConf, "utf-8");
//       console.log(`⚠️ Updated zone entry in named.conf.local for ${domain}`);
//     } else {
//       fs.appendFileSync(NAMED_CONF, confEntry);
//       console.log(`✅ Added new zone entry to named.conf.local for ${domain}`);
//     }

//     // Reload BIND
//     execSync("sudo rndc reload");
//     console.log(`✅ BIND reloaded successfully for ${domain}`);
//     return { success: true, message: "Zone created/updated successfully" };

//   } catch (err) {
//     console.error(`❌ Error creating/updating zone for ${domain}:`, err.message);
//     return { success: false, message: err.message };
//   }
// }