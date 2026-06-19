
// // Work Both Apex and Sub Domain
// import fs from "fs";
// import { execSync } from "child_process";
// import path from "path";

// const ZONE_PATH = "/etc/bind/zones";
// const NAMED_CONF = "/etc/bind/named.conf.local";
// const VPS_IPV4 = process.env.VPS_IPV4 || "66.116.243.201";

// /**
//  * Create or update a BIND9 DNS zone for a given domain
//  * @param {string} domain - The domain to configure
//  * @returns {Promise<string>} - "created/updated"
//  */
// export async function createDNSZone(domain) {
//   try {
//     const zoneFile = path.join(ZONE_PATH, `db.${domain}`);

//     // 🔹 Generate new serial in YYYYMMDDNN format
//     const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");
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
//       console.log(`⚠️ Updating serial for existing zone: ${serial}`);
//     } else {
//       console.log(`🆕 Creating new zone file for ${domain}`);
//     }

//     // 🔹 Zone file content
//     const zoneConfig = `$TTL 3600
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

// ; A Records
// @      IN  A    ${VPS_IPV4}
// www    IN  A    ${VPS_IPV4}
// *      IN  A    ${VPS_IPV4}
// `;

//     // 🔹 Write zone file
//     fs.writeFileSync(zoneFile, zoneConfig, "utf-8");
//     console.log(`✅ Zone file written: ${zoneFile}`);

//     // 🔹 Update named.conf.local
//     let conf = fs.readFileSync(NAMED_CONF, "utf-8");

//     // Remove old zone entry if exists
//     const zoneRegex = new RegExp(`zone "${domain}" {[^}]*};\\s*`, "g");
//     conf = conf.replace(zoneRegex, "");

//     const confEntry = `zone "${domain}" {
//     type master;
//     file "${zoneFile}";
// };\n`;

//     if (!conf.includes(`zone "${domain}"`)) {
//       fs.writeFileSync(NAMED_CONF, conf + confEntry, "utf-8");
//       console.log(`✅ named.conf.local updated for ${domain}`);
//     } else {
//       console.log(`ℹ️ Zone entry already exists in named.conf.local`);
//     }

//     // 🔹 Reload only this zone (faster than full reload)
//     try {
//       execSync(`sudo rndc reload ${domain}`);
//       console.log(`✅ Zone reloaded: ${domain}`);
//     } catch (reloadErr) {
//       console.warn(`⚠️ rndc reload failed, reloading all zones...`);
//       execSync(`sudo rndc reload`);
//     }

//     return "created/updated";
//   } catch (err) {
//     console.error(`❌ Failed to create/update zone for ${domain}:`, err.message);
//     throw err;
//   }
// }



import fs from "fs";
import path from "path";
import os from "os";
import { execSync } from "child_process";

const IS_PRODUCTION = process.env.NODE_ENV === "production";

const VPS_IPV4 =
  process.env.VPS_IPV4 || "66.116.243.201";

const ZONE_PATH = IS_PRODUCTION
  ? "/etc/bind/zones"
  : path.join(process.cwd(), "bind", "zones");

const NAMED_CONF = IS_PRODUCTION
  ? "/etc/bind/named.conf.local"
  : path.join(process.cwd(), "bind", "named.conf.local");

function ensureDirectory(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function generateSerial() {
  const today = new Date()
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, "");

  return `${today}01`;
}

export async function createDNSZone(domain) {
  try {
    if (!domain) {
      throw new Error("Domain required");
    }

    const safeDomain = domain
      .toLowerCase()
      .trim();

    if (
      !/^[a-z0-9.-]+$/.test(safeDomain)
    ) {
      throw new Error("Invalid domain");
    }

    ensureDirectory(ZONE_PATH);

    if (
      !fs.existsSync(NAMED_CONF)
    ) {
      fs.writeFileSync(
        NAMED_CONF,
        "",
        "utf8"
      );
    }

    const zoneFile =
      path.join(
        ZONE_PATH,
        `db.${safeDomain}`
      );

    const serial =
      generateSerial();

    const zoneContent = `
$TTL 3600

@ IN SOA ns1.onlineshop4u.in. admin.onlineshop4u.in. (
    ${serial}
    3600
    900
    604800
    86400
)

@     IN NS ns1.onlineshop4u.in.
@     IN NS ns2.onlineshop4u.in.

@     IN A ${VPS_IPV4}
www   IN A ${VPS_IPV4}
*     IN A ${VPS_IPV4}
`;

    fs.writeFileSync(
      zoneFile,
      zoneContent,
      "utf8"
    );

    let conf =
      fs.readFileSync(
        NAMED_CONF,
        "utf8"
      );

    const zoneBlock = `
zone "${safeDomain}" {
    type master;
    file "${zoneFile}";
};
`;

    if (
      !conf.includes(
        `zone "${safeDomain}"`
      )
    ) {
      conf += zoneBlock;

      fs.writeFileSync(
        NAMED_CONF,
        conf,
        "utf8"
      );
    }

    if (IS_PRODUCTION) {
      try {
        execSync(
          "sudo named-checkconf",
          { stdio: "inherit" }
        );

        execSync(
          `sudo named-checkzone ${safeDomain} ${zoneFile}`,
          { stdio: "inherit" }
        );

        execSync(
          "sudo rndc reload",
          { stdio: "inherit" }
        );

        console.log(
          `✅ DNS zone loaded: ${safeDomain}`
        );
      } catch (err) {
        console.error(
          "BIND validation failed:",
          err.message
        );
        throw err;
      }
    } else {
      console.log(
        "⚠ Development mode - BIND reload skipped"
      );
    }

    return {
      success: true,
      zoneFile,
      domain: safeDomain
    };
  } catch (err) {
    console.error(
      `DNS Zone Error (${domain})`,
      err
    );

    throw err;
  }
}