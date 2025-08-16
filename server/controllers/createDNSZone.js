import fs from "fs";
import { execSync } from "child_process";
import path from "path";

const ZONE_PATH = "/etc/bind/zones";
const NAMED_CONF = "/etc/bind/named.conf.local";

/**
 * Create or update a DNS zone for a custom domain
 * Supports both IPv4 and IPv6
 *
 * @param {string} domain - Domain name (e.g., bazzaroffers.com)
 * @param {string|null} VPS_IPV4 - IPv4 address of VPS (or null)
 * @param {string|null} VPS_IPV6 - IPv6 address of VPS (or null)
 */
const VPS_IPV4 = "185.199.53.125";
const VPS_IPV6 = "2a02:4780:12:2f38::1";


export async function createDNSZone(domain) {
  try {
    const zoneFile = path.join(ZONE_PATH, `db.${domain}`);
    let serial = new Date().toISOString().replace(/[-T:]/g, "").slice(0, 10) + "01";

    // ✅ If zone exists, increment serial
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

    // Write zone file
    fs.writeFileSync(zoneFile, zoneConfig, "utf-8");

    // Add to named.conf.local if not present
    const confEntry = `zone "${domain}" {\n\ttype master;\n\tfile "${zoneFile}";\n};\n`;
    let conf = fs.readFileSync(NAMED_CONF, "utf-8");
    if (!conf.includes(`zone "${domain}"`)) {
      fs.appendFileSync(NAMED_CONF, confEntry);
      console.log(`✅ Added zone entry for ${domain} to named.conf.local`);
    } else {
      console.log(`⚠️ Zone entry already exists in named.conf.local for ${domain}`);
    }

    // Reload BIND
    execSync("sudo rndc reload");
    console.log(`✅ Zone for ${domain} created/updated & BIND reloaded.`);
    return "created";
  } catch (err) {
    console.error(`❌ Error creating zone for ${domain}:`, err.message);
    throw err;
  }
}