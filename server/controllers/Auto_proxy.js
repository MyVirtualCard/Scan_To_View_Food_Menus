// import fs from "fs";
// import { execSync } from "child_process";

// import { exec } from "child_process";
// import util from "util";

// export async function setupCustomDomain(domain, shopUsername, sslReady) {
//   try {
//     const configPath = `/etc/nginx/sites-available/${domain}`;
//     const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

//     const isSubdomain = domain.split(".").length > 2;
//     const serverNames = isSubdomain ? domain : `${domain} www.${domain}`;
// const certPath =
//   `/etc/letsencrypt/live/${domain}/fullchain.pem`;

// const keyPath =
//   `/etc/letsencrypt/live/${domain}/privkey.pem`;

// if (
//   sslReady &&
//   (!fs.existsSync(certPath) ||
//    !fs.existsSync(keyPath))
// ) {
//   throw new Error("SSL files missing");
// }
//     // ----------------------
//     // HTTP block
//     // ----------------------
//     let httpBlock = "";
//     if (sslReady) {
//       httpBlock = `
// server {
//     listen 80;
//     server_name ${serverNames};
//     return 301 https://$host$request_uri;
// }
// `;
//     } else {
//       httpBlock = `
// server {
//     listen 80;
//     server_name ${serverNames};

//     location / {
//         proxy_pass https://onlineshop4u.in/${shopUsername}/;
//         proxy_http_version 1.1;
//         proxy_set_header Host onlineshop4u.in;
//         proxy_set_header X-Real-IP $remote_addr;
//         proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//         proxy_set_header X-Forwarded-Proto $scheme;
//         proxy_ssl_server_name on;
//     }

//     location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
//         proxy_pass https://onlineshop4u.in;
//         proxy_http_version 1.1;
//         proxy_set_header Host onlineshop4u.in;
//         proxy_ssl_server_name on;
//         proxy_redirect off;
//     }
// }
// `;
//     }

//     // ----------------------
//     // HTTPS block (if SSL ready)
//     // ----------------------
//     let httpsBlock = "";
//     if (sslReady) {
//       httpsBlock = `
// server {
//     listen 443 ssl;
//     server_name ${serverNames};

//     ssl_certificate /etc/letsencrypt/live/${domain}/fullchain.pem;
//     ssl_certificate_key /etc/letsencrypt/live/${domain}/privkey.pem;

//     location / {
//         proxy_pass https://onlineshop4u.in/${shopUsername}/;
//         proxy_http_version 1.1;
//         proxy_set_header Host onlineshop4u.in;
//         proxy_set_header X-Real-IP $remote_addr;
//         proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//         proxy_set_header X-Forwarded-Proto $scheme;
//         proxy_ssl_server_name on;
//     }

//     location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
//         proxy_pass https://onlineshop4u.in;
//         proxy_http_version 1.1;
//         proxy_set_header Host onlineshop4u.in;
//         proxy_ssl_server_name on;
//         proxy_redirect off;
//     }
// }
// `;
//     }

//     const nginxConfig = httpBlock + httpsBlock;

//     fs.writeFileSync(configPath, nginxConfig, "utf-8");

//     // if (!fs.existsSync(enabledPath)) {
//     //   fs.symlinkSync(configPath, enabledPath);
//     // }
// if (fs.existsSync(enabledPath)) {
//   fs.unlinkSync(enabledPath);
// }

// fs.symlinkSync(configPath, enabledPath);
//     // execSync("sudo nginx -t && sudo systemctl reload nginx");

// const execAsync = util.promisify(exec);

// await execAsync("sudo nginx -t");
// await execAsync("sudo systemctl reload nginx");

//     return { success: true, message: `✅ Nginx config set for ${domain}` };
//   } catch (err) {
//     console.error(`❌ Nginx setup failed for ${domain}:`, err.message);
//     return { success: false, message: err.message };
//   }
// }

// export function removeCustomDomain(domain) {
//   try {
//     const configPath = `/etc/nginx/sites-available/${domain}`;
//     const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

//     if (fs.existsSync(enabledPath)) fs.unlinkSync(enabledPath);
//     if (fs.existsSync(configPath)) fs.unlinkSync(configPath);

//     try {
//       execSync(`sudo certbot delete --cert-name ${domain} -n`);
//     } catch (sslErr) {
//       console.warn(`⚠ Failed to delete SSL cert for ${domain}:`, sslErr.message);
//     }

//     execSync("sudo nginx -t");
//     execSync("sudo systemctl reload nginx");

//     console.log(`✅ Custom domain ${domain} removed successfully`);
//     return true;
//   } catch (err) {
//     console.error(`❌ Failed to remove custom domain ${domain}:`, err.message);
//     return false;
//   }
// }

import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const NGINX_AVAILABLE = "/etc/nginx/sites-available";
const NGINX_ENABLED = "/etc/nginx/sites-enabled";
const MAIN_DOMAIN = "onlineshop4u.in";
const BACKEND_URL = "http://127.0.0.1:5001";

const runCommand = async (command, args) => {
  return execFileAsync(command, args, {
    timeout: 30000,
    maxBuffer: 1024 * 1024,
  });
};

const validateDomain = (domain) => {
  if (
    typeof domain !== "string" ||
    domain.length > 253 ||
    domain !== domain.toLowerCase() ||
    domain.endsWith(".") ||
    !domain.includes(".")
  ) {
    throw new Error("Invalid domain name");
  }

  const labels = domain.split(".");

  const valid = labels.every(
    (label) =>
      label.length >= 1 &&
      label.length <= 63 &&
      /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(label),
  );

  if (!valid) {
    throw new Error("Invalid domain name");
  }

  if (domain === MAIN_DOMAIN || domain === `www.${MAIN_DOMAIN}`) {
    throw new Error("The main platform domain cannot be configured here");
  }

  return domain;
};

const validateShopUsername = (shopUsername) => {
  if (
    typeof shopUsername !== "string" ||
    shopUsername.length > 100 ||
    !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(shopUsername)
  ) {
    throw new Error("Invalid shop username");
  }

  return shopUsername;
};

const getServerNames = (domain) => {
  // Preserve your existing behavior:
  // subdomains use one hostname; root domains also include www.
  return domain.split(".").length > 2 ? domain : `${domain} www.${domain}`;
};

const createApiLocation = () => `
    # Send API requests directly to the application backend.
    # No trailing slash on proxy_pass: preserve the original API URI.
    location ^~ /api/ {
        proxy_pass ${BACKEND_URL};
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Original-Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_connect_timeout 10s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
`;

const createStorefrontLocations = (shopUsername) => `
    # Storefront pages.
    location / {
        proxy_pass https://${MAIN_DOMAIN}/${shopUsername}/;
        proxy_http_version 1.1;

        proxy_set_header Host ${MAIN_DOMAIN};
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_ssl_server_name on;
        proxy_ssl_name ${MAIN_DOMAIN};
        proxy_redirect off;
    }

    # Static assets.
    location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
        proxy_pass https://${MAIN_DOMAIN};
        proxy_http_version 1.1;

        proxy_set_header Host ${MAIN_DOMAIN};
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_ssl_server_name on;
        proxy_ssl_name ${MAIN_DOMAIN};
        proxy_redirect off;
    }
`;

const createNginxConfig = (domain, shopUsername, sslReady) => {
  const serverNames = getServerNames(domain);

  const httpBlock = sslReady
    ? `
server {
    listen 80;
    server_name ${serverNames};

    return 301 https://$host$request_uri;
}
`
    : `
server {
    listen 80;
    server_name ${serverNames};

${createApiLocation()}
${createStorefrontLocations(shopUsername)}
}
`;

  const httpsBlock = sslReady
    ? `
server {
    listen 443 ssl;
    server_name ${serverNames};

    ssl_certificate /etc/letsencrypt/live/${domain}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${domain}/privkey.pem;

${createApiLocation()}
${createStorefrontLocations(shopUsername)}
}
`
    : "";

  return httpBlock + httpsBlock;
};

export async function setupCustomDomain(
  inputDomain,
  inputShopUsername,
  sslReady = false,
) {
  let domain;
  let shopUsername;

  let configPath;
  let enabledPath;
  let previousConfig = null;
  let previousSymlink = null;
  let previousConfigExisted = false;
  let previousEnabledExisted = false;
  let committed = false;

  const temporarySuffix = `.tmp-${process.pid}`;
  let tempConfigPath;
  let tempEnabledPath;

  try {
    domain = validateDomain(inputDomain);
    shopUsername = validateShopUsername(inputShopUsername);

    if (typeof sslReady !== "boolean") {
      throw new Error("sslReady must be a boolean");
    }

    configPath = path.join(NGINX_AVAILABLE, domain);
    enabledPath = path.join(NGINX_ENABLED, domain);
    tempConfigPath = `${configPath}${temporarySuffix}`;
    tempEnabledPath = `${enabledPath}${temporarySuffix}`;

    const certPath = `/etc/letsencrypt/live/${domain}/fullchain.pem`;
    const keyPath = `/etc/letsencrypt/live/${domain}/privkey.pem`;

    // Verify certificate files before generating HTTPS configuration.
    if (sslReady && (!fs.existsSync(certPath) || !fs.existsSync(keyPath))) {
      throw new Error("SSL certificate or private key is missing");
    }

    // Record existing state for rollback.
    previousConfigExisted = fs.existsSync(configPath);

    if (previousConfigExisted) {
      previousConfig = fs.readFileSync(configPath);
    }

    previousEnabledExisted = fs.existsSync(enabledPath);

    if (previousEnabledExisted) {
      const stat = fs.lstatSync(enabledPath);

      if (!stat.isSymbolicLink()) {
        throw new Error(`Refusing to replace non-symlink: ${enabledPath}`);
      }

      previousSymlink = fs.readlinkSync(enabledPath);
    }

    // Build and stage the new configuration.
    const nginxConfig = createNginxConfig(domain, shopUsername, sslReady);

    fs.writeFileSync(tempConfigPath, nginxConfig, {
      encoding: "utf8",
      mode: 0o644,
    });

    // Atomically replace the available configuration file.
    fs.renameSync(tempConfigPath, configPath);

    // Prepare a replacement symlink. Rename replaces an existing symlink.
    fs.symlinkSync(configPath, tempEnabledPath);
    fs.renameSync(tempEnabledPath, enabledPath);

    // Validate before reloading Nginx.
    await runCommand("sudo", ["nginx", "-t"]);

    await runCommand("sudo", ["systemctl", "reload", "nginx"]);

    committed = true;

    console.log(`Nginx configured successfully for ${domain}`);

    return {
      success: true,
      message: `Nginx configuration set for ${domain}`,
      domain,
      sslReady,
    };
  } catch (error) {
    console.error(`Nginx setup failed for ${inputDomain}:`, error.message);

    // Restore previous files if the new configuration was not activated.
    if (!committed && configPath && enabledPath) {
      try {
        if (previousConfigExisted && previousConfig !== null) {
          const restorePath = `${configPath}.restore-${process.pid}`;

          fs.writeFileSync(restorePath, previousConfig, {
            mode: 0o644,
          });

          fs.renameSync(restorePath, configPath);
        } else if (fs.existsSync(configPath)) {
          fs.unlinkSync(configPath);
        }

        if (fs.existsSync(enabledPath)) {
          fs.unlinkSync(enabledPath);
        }

        if (previousEnabledExisted && previousSymlink !== null) {
          fs.symlinkSync(previousSymlink, enabledPath);
        }

        // Restore service configuration after file rollback.
        await runCommand("sudo", ["nginx", "-t"]);
        await runCommand("sudo", ["systemctl", "reload", "nginx"]);
      } catch (rollbackError) {
        console.error(
          "CRITICAL: Nginx rollback failed:",
          rollbackError.message,
        );
      }
    }

    return {
      success: false,
      message: error.message,
    };
  } finally {
    // Remove temporary files if any operation failed midway.
    for (const file of [tempConfigPath, tempEnabledPath]) {
      if (file && fs.existsSync(file)) {
        try {
          fs.unlinkSync(file);
        } catch (cleanupError) {
          console.error(
            `Could not remove temporary file ${file}:`,
            cleanupError.message,
          );
        }
      }
    }
  }
}

export async function removeCustomDomain(inputDomain) {
  let domain;

  try {
    domain = validateDomain(inputDomain);

    const configPath = path.join(NGINX_AVAILABLE, domain);
    const enabledPath = path.join(NGINX_ENABLED, domain);

    const hadConfig = fs.existsSync(configPath);
    const hadEnabled = fs.existsSync(enabledPath);

    let previousSymlink = null;
    let previousConfig = null;

    if (hadEnabled) {
      if (!fs.lstatSync(enabledPath).isSymbolicLink()) {
        throw new Error(`Refusing to remove non-symlink: ${enabledPath}`);
      }

      previousSymlink = fs.readlinkSync(enabledPath);
    }

    if (hadConfig) {
      previousConfig = fs.readFileSync(configPath);
    }

    try {
      // Disable this domain before removing its configuration.
      if (hadEnabled) fs.unlinkSync(enabledPath);
      if (hadConfig) fs.unlinkSync(configPath);

      await runCommand("sudo", ["nginx", "-t"]);
      await runCommand("sudo", ["systemctl", "reload", "nginx"]);
    } catch (error) {
      // Restore the domain if removal fails.
      if (hadConfig && previousConfig !== null) {
        fs.writeFileSync(configPath, previousConfig, {
          mode: 0o644,
        });
      }

      if (hadEnabled && previousSymlink !== null) {
        fs.symlinkSync(previousSymlink, enabledPath);
      }

      await runCommand("sudo", ["nginx", "-t"]);
      await runCommand("sudo", ["systemctl", "reload", "nginx"]);

      throw error;
    }

    console.log(`Custom domain ${domain} removed successfully`);

    // SSL certificates are intentionally retained.
    // Delete them separately only when you explicitly want to.
    return true;
  } catch (error) {
    console.error(
      `Failed to remove custom domain ${inputDomain}:`,
      error.message,
    );

    return false;
  }
}
