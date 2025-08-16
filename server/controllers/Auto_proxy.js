// import { execSync } from 'child_process';
// import fs from 'fs';

// export async function setupCustomDomain(domain) {
//   try {
//     const configPath = `/etc/nginx/sites-available/${domain}`;
//     const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

//     // 1️⃣ Create Nginx server block
//     const nginxConfig = `
// server {
//     listen 80;
//     server_name ${domain} www.${domain};

//     location / {
//         proxy_pass http://localhost:5001;
//         proxy_http_version 1.1;
//         proxy_set_header Upgrade $http_upgrade;
//         proxy_set_header Connection 'upgrade';
//         proxy_set_header Host $host;
//         proxy_set_header X-Real-IP $remote_addr;
//         proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//         proxy_set_header X-Forwarded-Proto $scheme;
//         proxy_cache_bypass $http_upgrade;
//     }
// }
// `;

//     // Write Nginx config file
//     fs.writeFileSync(configPath, nginxConfig, "utf-8");

//     // 2️⃣ Enable the site
//     if (!fs.existsSync(enabledPath)) {
//       execSync(`ln -s ${configPath} ${enabledPath}`);
//     }

//     // 3️⃣ Test & reload Nginx
//     execSync("nginx -t");
//     execSync("systemctl reload nginx");

//     // 4️⃣ Issue SSL certificate (Certbot)
//     execSync(
//       `certbot --nginx -d ${domain} -d www.${domain} --non-interactive --agree-tos -m admin@${domain}`
//     );

//     console.log(`✅ Custom domain ${domain} setup complete.`);
//     return true;
//   } catch (err) {
//     console.error(`❌ Failed to set up ${domain}:`, err.message);
//     return false;
//   }
// }

//New configuration

import { execSync } from "child_process";
import fs from "fs";
import CustomDomainModel from "../models/CustomDomain.model.js";
import path from "path";
import {publicIp} from 'public-ip';

// export async function setupCustomDomain(
//   domain,
//   targetUrl = "http://localhost:5001"
// ) {
//   try {
//     const configPath = `/etc/nginx/sites-available/${domain}`;
//     const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

//     const urlObj = new URL(targetUrl);
//     const backendProtocol = urlObj.protocol;
//     const backendHost = urlObj.host;
//     const backendPath = urlObj.pathname === "/" ? "" : urlObj.pathname;

//     const nginxConfig = `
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
//         proxy_http_version 1.1;
//         proxy_set_header Upgrade $http_upgrade;
//         proxy_set_header Connection "upgrade";
//         proxy_set_header Host ${backendHost};
//         proxy_set_header X-Real-IP $remote_addr;
//         proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//         proxy_set_header X-Forwarded-Proto $scheme;
//         proxy_ssl_server_name on;
//         proxy_cache_bypass $http_upgrade;
//     }

//     location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
//         proxy_pass ${backendProtocol}//${backendHost};
//         proxy_set_header Host ${backendHost};
//         proxy_ssl_server_name on;
//         proxy_redirect off;
//         access_log off;
//         expires 7d;
//         add_header Cache-Control "public";
//     }
// }
// `;

//     fs.writeFileSync(configPath, nginxConfig, "utf-8");

//     if (!fs.existsSync(enabledPath)) {
//       execSync(`ln -s ${configPath} ${enabledPath}`);
//     }

//     execSync("nginx -t");
//     execSync("systemctl reload nginx");

//     execSync(
//       `certbot --nginx -d ${domain} -d www.${domain} --non-interactive --agree-tos -m admin@${domain}`
//     );

//     console.log(`✅ Custom domain ${domain} setup complete -> ${targetUrl}`);
//     return true;
//   } catch (err) {
//     console.error(`❌ Failed to set up ${domain}:`, err.message);
//     return false;
//   }
// }

export async function setupCustomDomain(domain, targetUrl = "http://localhost:5001") {
  try {
    // 1️⃣ Get VPS public IP
    const serverIp = await publicIp({ fallbackUrls: ["https://ifconfig.me/ip"] });

    // 2️⃣ Check DNS (warn only if mismatch)
    try {
      const dnsRecords = await dns.resolve4(domain);
      if (!dnsRecords.includes(serverIp)) {
        console.warn(
          `⚠️ DNS mismatch: ${domain} points to ${dnsRecords.join(", ")}, expected ${serverIp}`
        );
      }
    } catch {
      console.warn(`⚠️ DNS not found for ${domain}, proceeding anyway`);
    }

    // 3️⃣ Parse backend URL safely
    const urlObj = new URL(targetUrl);
    const backendProtocol = urlObj.protocol || "http:";
    const backendHost = urlObj.host || "localhost:5001";
    const backendPath = urlObj.pathname === "/" ? "" : urlObj.pathname;

    // 4️⃣ Nginx config paths
    const configPath = `/etc/nginx/sites-available/${domain}`;
    const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

    // 5️⃣ Generate Nginx config
//     const nginxConfig = `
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
//         proxy_http_version 1.1;
//         proxy_set_header Upgrade $http_upgrade;
//         proxy_set_header Connection "upgrade";
//         proxy_set_header Host $host;
//         proxy_set_header X-Real-IP $remote_addr;
//         proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//         proxy_set_header X-Forwarded-Proto $scheme;
//         proxy_cache_bypass $http_upgrade;
//         proxy_ssl_server_name on;
//     }
// }
// `;
const nginxConfig = `
server {
    listen 80;
    server_name ${domain} www.${domain};
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name ${domain} www.${domain};

    ssl_certificate /etc/letsencrypt/live/${domain}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${domain}/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Proxy to backend
    location / {
        proxy_pass ${backendProtocol}//${backendHost}${backendPath}/;
        proxy_http_version 1.1;
        proxy_set_header Host ${backendHost};
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_cache_bypass $http_upgrade;
        proxy_ssl_server_name on;
    }

    # Static files
    location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
        proxy_pass ${backendProtocol}//${backendHost};
        proxy_http_version 1.1;
        proxy_set_header Host ${backendHost};
        proxy_ssl_server_name on;
        proxy_redirect off;
        access_log off;
        expires 7d;
        add_header Cache-Control "public";
    }
}
`;
    // 6️⃣ Write Nginx config safely
    fs.writeFileSync(`/tmp/${domain}.conf`, nginxConfig, "utf-8");
    execSync(`sudo mv /tmp/${domain}.conf ${configPath}`);
    if (!fs.existsSync(enabledPath)) {
      execSync(`sudo ln -s ${configPath} ${enabledPath}`);
    }

    // 7️⃣ Test and reload Nginx
    execSync("sudo nginx -t");
    execSync("sudo systemctl reload nginx");

    // 8️⃣ Run Certbot for SSL
    try {
      execSync(
        `sudo certbot --nginx -d ${domain} -d www.${domain} --non-interactive --agree-tos -m admin@${domain}`
      );
    } catch (certErr) {
      console.warn(`⚠️ Certbot may have failed: ${certErr.message}`);
    }

    console.log(`✅ Custom domain ${domain} setup complete -> ${targetUrl}`);
    return { success: true, message: "Domain setup complete" };
  } catch (err) {
    console.error(`❌ Failed to set up ${domain}:`, err.message);

    // 9️⃣ Update DB as failed
    await CustomDomainModel.findOneAndUpdate(
      { customDomain: domain },
      { status: "error", sslStatus: "failed", lastError: err.message }
    );

    return { success: false, message: err.message };
  }
}
export function removeCustomDomain(domain) {
  try {
    const configPath = `/etc/nginx/sites-available/${domain}`;
    const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

    // 1️⃣ Remove symlink in sites-enabled
    if (fs.existsSync(enabledPath)) {
      fs.unlinkSync(enabledPath);
    }

    // 2️⃣ Remove config in sites-available
    if (fs.existsSync(configPath)) {
      fs.unlinkSync(configPath);
    }

    // 3️⃣ Remove SSL cert if exists
    try {
      execSync(`certbot delete --cert-name ${domain} -n`);
    } catch (sslErr) {
      console.warn(`⚠ Failed to delete SSL cert for ${domain}:`, sslErr.message);
    }

    // 4️⃣ Reload Nginx
    execSync("nginx -t");
    execSync("systemctl reload nginx");

    console.log(`✅ Custom domain ${domain} removed successfully`);
    return true;
  } catch (err) {
    console.error(`❌ Failed to remove custom domain ${domain}:`, err.message);
    return false;
  }
}