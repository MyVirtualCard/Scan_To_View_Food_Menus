
//New configuration
import { execSync } from "child_process";
import fs from "fs";
import CustomDomainModel from "../models/CustomDomain.model.js";
import path from "path";
import {publicIp} from 'public-ip';
import dns from "dns/promises";

// export async function setupCustomDomain(domain, targetUrl = "http://localhost:5001") {
//   try {
//     // 1️⃣ Get VPS public IP
//     const serverIp = await publicIp({ fallbackUrls: ["https://ifconfig.me/ip"] });

//     // 2️⃣ Check DNS (warn only if mismatch)
//     try {
//       const dnsRecords = await dns.resolve4(domain);
//       if (!dnsRecords.includes(serverIp)) {
//         console.warn(
//           `⚠️ DNS mismatch: ${domain} points to ${dnsRecords.join(", ")}, expected ${serverIp}`
//         );
//       }
//     } catch {
//       console.warn(`⚠️ DNS not found for ${domain}, proceeding anyway`);
//     }

//     // 3️⃣ Parse backend URL safely
//     const urlObj = new URL(targetUrl);
//     const backendProtocol = urlObj.protocol || "http:";
//     const backendHost = urlObj.host || "localhost:5001";
//     const backendPath = urlObj.pathname === "/" ? "" : urlObj.pathname;

//     // 4️⃣ Nginx config paths
//     const configPath = `/etc/nginx/sites-available/${domain}`;
//     const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

//     // 5️⃣ Generate Nginx config
// //     const nginxConfig = `
// // server {
// //     listen 80;
// //     server_name ${domain} www.${domain};
// //     return 301 https://$host$request_uri;
// // }

// // server {
// //     listen 443 ssl http2;
// //     server_name ${domain} www.${domain};

// //     ssl_certificate /etc/letsencrypt/live/${domain}/fullchain.pem;
// //     ssl_certificate_key /etc/letsencrypt/live/${domain}/privkey.pem;
// //     ssl_protocols TLSv1.2 TLSv1.3;
// //     ssl_ciphers HIGH:!aNULL:!MD5;

// //     location / {
// //         proxy_pass ${backendProtocol}//${backendHost}${backendPath}/;
// //         proxy_http_version 1.1;
// //         proxy_set_header Upgrade $http_upgrade;
// //         proxy_set_header Connection "upgrade";
// //         proxy_set_header Host $host;
// //         proxy_set_header X-Real-IP $remote_addr;
// //         proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
// //         proxy_set_header X-Forwarded-Proto $scheme;
// //         proxy_cache_bypass $http_upgrade;
// //         proxy_ssl_server_name on;
// //     }
// // }
// // `;
// const nginxConfig = `
// server {
//     listen 80;
//     server_name ${domain} www.${domain};
//     return 301 https://$host$request_uri;
// }

// server {
//     listen 443 ssl http2;
//     server_name ${domain} www.${domain};

//     ssl_certificate /etc/letsencrypt/live/${domain}/fullchain.pem;
//     ssl_certificate_key /etc/letsencrypt/live/${domain}/privkey.pem;
//     ssl_protocols TLSv1.2 TLSv1.3;
//     ssl_ciphers HIGH:!aNULL:!MD5;

//     # Proxy to backend
//     location / {
//         proxy_pass ${backendProtocol}//${backendHost}${backendPath}/;
//         proxy_http_version 1.1;
//         proxy_set_header Host ${backendHost};
//         proxy_set_header X-Real-IP $remote_addr;
//         proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//         proxy_set_header X-Forwarded-Proto $scheme;
//         proxy_set_header Upgrade $http_upgrade;
//         proxy_set_header Connection "upgrade";
//         proxy_cache_bypass $http_upgrade;
//         proxy_ssl_server_name on;
//     }

//     # Static files
//     location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
//         proxy_pass ${backendProtocol}//${backendHost};
//         proxy_http_version 1.1;
//         proxy_set_header Host ${backendHost};
//         proxy_ssl_server_name on;
//         proxy_redirect off;
//         access_log off;
//         expires 7d;
//         add_header Cache-Control "public";
//     }
// }
// `;
//     // 6️⃣ Write Nginx config safely
//     fs.writeFileSync(`/tmp/${domain}.conf`, nginxConfig, "utf-8");
//     execSync(`sudo mv /tmp/${domain}.conf ${configPath}`);
//     if (!fs.existsSync(enabledPath)) {
//       execSync(`sudo ln -s ${configPath} ${enabledPath}`);
//     }

//     // 7️⃣ Test and reload Nginx
//     execSync("sudo nginx -t");
//     execSync("sudo systemctl reload nginx");

//     // 8️⃣ Run Certbot for SSL
//     try {
//       execSync(
//         `sudo certbot --nginx -d ${domain} -d www.${domain} --non-interactive --agree-tos -m admin@${domain}`
//       );
//     } catch (certErr) {
//       console.warn(`⚠️ Certbot may have failed: ${certErr.message}`);
//     }

//     console.log(`✅ Custom domain ${domain} setup complete -> ${targetUrl}`);
//     return { success: true, message: "Domain setup complete" };
//   } catch (err) {
//     console.error(`❌ Failed to set up ${domain}:`, err.message);

//     // 9️⃣ Update DB as failed
//     await CustomDomainModel.findOneAndUpdate(
//       { customDomain: domain },
//       { status: "error", sslStatus: "failed", lastError: err.message }
//     );

//     return { success: false, message: err.message };
//   }
// }
// export async function setupCustomDomain(domain, targetUrl = "http://localhost:5001") {
//   try {
//     // 1️⃣ Get VPS public IP
//     const serverIp = await publicIp({ fallbackUrls: ["https://ifconfig.me/ip"] });

//     // 2️⃣ Check DNS (warn only if mismatch)
//     try {
//       const dnsRecords = await dns.resolve4(domain);
//       if (!dnsRecords.includes(serverIp)) {
//         console.warn(
//           `⚠️ DNS mismatch: ${domain} points to ${dnsRecords.join(", ")}, expected ${serverIp}`
//         );
//       }
//     } catch {
//       console.warn(`⚠️ DNS not found for ${domain}, proceeding anyway`);
//     }

//     // 3️⃣ Parse backend URL safely
//     const urlObj = new URL(targetUrl);
//     const backendProtocol = urlObj.protocol || "http:";
//     const backendHost = urlObj.host || "localhost:5001";
//     const backendPath = urlObj.pathname === "/" ? "" : urlObj.pathname;

//     // 4️⃣ Nginx config paths
//     const configPath = `/etc/nginx/sites-available/${domain}`;
//     const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

//     // 5️⃣ Step 1: Write HTTP-only Nginx config
//     const nginxConfigHTTP = `
// server {
//     listen 80;
//     server_name ${domain} www.${domain};

//     location / {
//         proxy_pass ${backendProtocol}//${backendHost}${backendPath}/;
//         proxy_set_header Host ${backendHost};
//         proxy_set_header X-Real-IP $remote_addr;
//         proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//         proxy_set_header X-Forwarded-Proto $scheme;
//     }
// }
// `;
//     fs.writeFileSync(`/tmp/${domain}.conf`, nginxConfigHTTP, "utf-8");
//     execSync(`sudo mv /tmp/${domain}.conf ${configPath}`);
//     if (!fs.existsSync(enabledPath)) {
//       execSync(`sudo ln -s ${configPath} ${enabledPath}`);
//     }

//     // Test & reload Nginx
//     execSync("sudo nginx -t");
//     execSync("sudo systemctl reload nginx");

//     // 6️⃣ Step 2: Run Certbot (automatically converts to HTTPS)
//     try {
//       execSync(
//         `sudo certbot --nginx -d ${domain} -d www.${domain} --non-interactive --agree-tos -m admin@${domain}`
//       );
//       console.log(`✅ SSL issued for ${domain}`);
//     } catch (certErr) {
//       console.warn(`⚠️ Certbot may have failed: ${certErr.message}`);
//     }

//     console.log(`✅ Custom domain ${domain} setup complete -> ${targetUrl}`);
//     return { success: true, message: "Domain setup complete" };
//   } catch (err) {
//     console.error(`❌ Failed to set up ${domain}:`, err.message);

//     // 7️⃣ Update DB as failed
//     await CustomDomainModel.findOneAndUpdate(
//       { customDomain: domain },
//       { status: "error", sslStatus: "failed", lastError: err.message }
//     );

//     return { success: false, message: err.message };
//   }
// }

const VPS_IPV6 = "2a02:4780:12:2f38::1"; // from your zone file

// export async function setupCustomDomain(domain, targetUrl = "http://localhost:5001") {
//   try {
//     // 1️⃣ Check A and AAAA records
//     let dnsOk = false;
//     try {
//       const aRecords = await dns.resolve4(domain).catch(() => []);
//       const aaaaRecords = await dns.resolve6(domain).catch(() => []);

//       if ([...aRecords, ...aaaaRecords].includes(VPS_IPV6)) {
//         dnsOk = true;
//         console.log(`✅ DNS points correctly to ${VPS_IPV6}`);
//       } else {
//         console.warn(`⚠️ DNS mismatch: ${domain} points to ${[...aRecords, ...aaaaRecords].join(", ")}, expected ${VPS_IPV6}`);
//       }
//     } catch {
//       console.warn(`⚠️ DNS not found for ${domain}, proceeding with HTTP only`);
//     }

//     const urlObj = new URL(targetUrl);
//     const backendProtocol = urlObj.protocol || "http:";
//     const backendHost = urlObj.host || "localhost:5001";
//     const backendPath = urlObj.pathname === "/" ? "" : urlObj.pathname;

//     const configPath = `/etc/nginx/sites-available/${domain}`;
//     const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

//     // 2️⃣ Generate Nginx config
//     const nginxConfig = dnsOk ? `
// server {
//     listen 80;
//     server_name ${domain} www.${domain};
//     return 301 https://$host$request_uri;
// }

// server {
//     listen 443 ssl http2;
//     server_name ${domain} www.${domain};

//     ssl_certificate /etc/letsencrypt/live/${domain}/fullchain.pem;
//     ssl_certificate_key /etc/letsencrypt/live/${domain}/privkey.pem;
//     ssl_protocols TLSv1.2 TLSv1.3;
//     ssl_ciphers HIGH:!aNULL:!MD5;

//     location / {
//         proxy_pass ${backendProtocol}//${backendHost}${backendPath}/;
//         proxy_set_header Host ${backendHost};
//         proxy_set_header X-Real-IP $remote_addr;
//         proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//         proxy_set_header X-Forwarded-Proto $scheme;
//         proxy_set_header Upgrade $http_upgrade;
//         proxy_set_header Connection "upgrade";
//         proxy_cache_bypass $http_upgrade;
//     }
// }
// ` : `
// server {
//     listen 80;
//     server_name ${domain} www.${domain};

//     location / {
//         proxy_pass ${backendProtocol}//${backendHost}${backendPath}/;
//         proxy_set_header Host ${backendHost};
//         proxy_set_header X-Real-IP $remote_addr;
//         proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//         proxy_set_header X-Forwarded-Proto $scheme;
//         proxy_set_header Upgrade $http_upgrade;
//         proxy_set_header Connection "upgrade";
//         proxy_cache_bypass $http_upgrade;
//     }
// }
// `;

//     fs.writeFileSync(`/tmp/${domain}.conf`, nginxConfig, "utf-8");
//     execSync(`sudo mv /tmp/${domain}.conf ${configPath}`);
//     if (!fs.existsSync(enabledPath)) {
//       execSync(`sudo ln -s ${configPath} ${enabledPath}`);
//     }

//     execSync("sudo nginx -t");
//     execSync("sudo systemctl reload nginx");

//     // 3️⃣ Issue SSL only if DNS matches
//     if (dnsOk) {
//       try {
//         execSync(`sudo certbot --nginx -d ${domain} -d www.${domain} --non-interactive --agree-tos -m admin@${domain}`);
//       } catch (sslErr) {
//         console.warn(`⚠️ Certbot may have failed: ${sslErr.message}`);
//       }
//     }

//     console.log(`✅ Custom domain ${domain} setup complete -> ${targetUrl}`);
//     return { success: true, message: "Domain setup complete" };
//   } catch (err) {
//     console.error(`❌ Failed to set up ${domain}:`, err.message);

//     await CustomDomainModel.findOneAndUpdate(
//       { customDomain: domain },
//       { status: "error", sslStatus: "failed", lastError: err.message }
//     );

//     return { success: false, message: err.message };
//   }
// }

export async function setupCustomDomain(domain, targetUrl, sslReady = false) {
  try {
    const urlObj = new URL(targetUrl);
    const backendHost = urlObj.host;
    const backendProtocol = urlObj.protocol;

    const configPath = `/etc/nginx/sites-available/${domain}`;
    const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

    let nginxConfig = "";

    if (sslReady) {
      // HTTPS config (only applied if SSL certificate exists)
      nginxConfig = `
server {
    listen 443 ssl;
    server_name ${domain} www.${domain};

    ssl_certificate /etc/letsencrypt/live/${domain}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${domain}/privkey.pem;

    location / {
        proxy_pass ${backendProtocol}//${backendHost}${urlObj.pathname};
        proxy_http_version 1.1;
        proxy_set_header Host ${backendHost};
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_ssl_server_name on;
    }

    # Static files
    location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
        proxy_pass ${backendProtocol}//${backendHost};
        proxy_http_version 1.1;
        proxy_set_header Host ${backendHost};
        proxy_ssl_server_name on;
        proxy_redirect off;
    }
}
`;
    } else {
      // HTTP fallback (keep site live until SSL is ready)
      // Only overwrite existing config if none exists
      if (!fs.existsSync(configPath)) {
        nginxConfig = `
server {
    listen 80;
    server_name ${domain} www.${domain};

    location / {
        proxy_pass ${backendProtocol}//${backendHost}${urlObj.pathname};
        proxy_http_version 1.1;
        proxy_set_header Host ${backendHost};
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Static files
    location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
        proxy_pass ${backendProtocol}//${backendHost};
        proxy_http_version 1.1;
        proxy_set_header Host ${backendHost};
        proxy_redirect off;
    }
}
`;
      } else {
        console.log(`⚠️ Existing config for ${domain} kept. HTTP fallback preserved until SSL is ready.`);
      }
    }

    // Write config if new content generated
    if (nginxConfig) {
      fs.writeFileSync(`/tmp/${domain}.conf`, nginxConfig, "utf-8");
      execSync(`sudo mv /tmp/${domain}.conf ${configPath}`);

      if (!fs.existsSync(enabledPath)) {
        execSync(`sudo ln -s ${configPath} ${enabledPath}`);
      }

      // Test and reload Nginx safely
      execSync("sudo nginx -t");
      execSync("sudo systemctl reload nginx");

      console.log(`✅ Nginx config created for ${domain} (${sslReady ? "HTTPS" : "HTTP-only"})`);
    }

    return { success: true };
  } catch (err) {
    console.error(`❌ Failed to setup domain ${domain}:`, err.message);
    return { success: false, message: err.message };
  }
}
export function removeCustomDomain(domain) {
  try {
    const configPath = `/etc/nginx/sites-available/${domain}`;
    const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

    if (fs.existsSync(enabledPath)) fs.unlinkSync(enabledPath);
    if (fs.existsSync(configPath)) fs.unlinkSync(configPath);

    try {
      execSync(`sudo certbot delete --cert-name ${domain} -n`);
    } catch (sslErr) {
      console.warn(`⚠ Failed to delete SSL cert for ${domain}:`, sslErr.message);
    }

    execSync("sudo nginx -t");
    execSync("sudo systemctl reload nginx");

    console.log(`✅ Custom domain ${domain} removed successfully`);
    return true;
  } catch (err) {
    console.error(`❌ Failed to remove custom domain ${domain}:`, err.message);
    return false;
  }
}
