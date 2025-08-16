import fs from "fs";
import { execSync } from "child_process";
import path from "path";

const ZONE_PATH = "/etc/bind/zones";
const NAMED_CONF = "/etc/bind/named.conf.local";

const VPS_IPV4 = "185.199.53.125";
const VPS_IPV6 = "2a02:4780:12:2f38::1";

/**
 * Create or update a DNS zone for a custom domain
 * Updates serial if already exists
 *
 * @param {string} domain
 */
export async function createDNSZone(domain) {
  try {
    const zoneFile = path.join(ZONE_PATH, `db.${domain}`);
    let serial = new Date().toISOString().replace(/[-T:]/g, "").slice(0, 10) + "01";

    // ✅ If zone exists, parse serial and update
    if (fs.existsSync(zoneFile)) {
      let content = fs.readFileSync(zoneFile, "utf-8");

      // Try to extract existing serial
      const match = content.match(/(\d{10})(\d{2}) ; Serial/);
      if (match) {
        const newSerial = parseInt(match[1] + match[2], 10) + 1;
        serial = newSerial.toString();
      }
      console.log(`⚠️ Zone file exists. Updating serial to ${serial}`);
    }

    // Generate updated zone content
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
ns1 IN  A    ${VPS_IPV4}
ns2 IN  A    ${VPS_IPV4}
ns1 IN  AAAA ${VPS_IPV6}
ns2 IN  AAAA ${VPS_IPV6}

; A / AAAA records for domain
@    IN  A    ${VPS_IPV4}
www  IN  A    ${VPS_IPV4}
@    IN  AAAA ${VPS_IPV6}
www  IN  AAAA ${VPS_IPV6}
`;

    // ✅ Write (overwrite) zone file
    fs.writeFileSync(zoneFile, zoneConfig, "utf-8");
    console.log(`✅ Zone file created/updated at ${zoneFile}`);

    // Update named.conf.local entry if missing
    const confEntry = `zone "${domain}" {\n\ttype master;\n\tfile "${zoneFile}";\n};\n`;
    let conf = fs.readFileSync(NAMED_CONF, "utf-8");

    if (!conf.includes(`zone "${domain}"`)) {
      fs.appendFileSync(NAMED_CONF, confEntry);
      console.log(`✅ Added zone entry for ${domain} to named.conf.local`);
    } else {
      // If entry exists, optionally replace it (overwrite)
      conf = conf.replace(
        new RegExp(`zone "${domain}" {[^}]*};`, "s"),
        confEntry.trim()
      );
      fs.writeFileSync(NAMED_CONF, conf, "utf-8");
      console.log(`⚠️ Updated existing zone entry for ${domain} in named.conf.local`);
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