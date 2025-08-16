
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
const VPS_IPV4 = "185.199.53.125"; // from your zone file
// export async function setupCustomDomain(domain, targetPath, sslReady = false) {
//   try {
//     const backendHost = "onlineshop4u.in";
//     const backendProtocol = "https";

//     const configPath = `/etc/nginx/sites-available/${domain}`;
//     const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

//     // Ensure targetPath does not start with a slash
//     if (targetPath.startsWith("/")) targetPath = targetPath.slice(1);

//     let nginxConfig = "";

//     if (sslReady) {
//       // HTTPS ready → redirect HTTP → HTTPS + HTTPS block
//       nginxConfig = `
// server {
//     listen 80;
//     server_name ${domain} www.${domain};
//     return 301 https://$host$request_uri;
// }

// server {
//     listen 443 ssl;
//     server_name ${domain} www.${domain};

//     ssl_certificate /etc/letsencrypt/live/${domain}/fullchain.pem;
//     ssl_certificate_key /etc/letsencrypt/live/${domain}/privkey.pem;

// location / {
//     proxy_pass https://onlineshop4u.in/${targetPath}/;
//     proxy_http_version 1.1;
//     proxy_set_header Host onlineshop4u.in;
//     proxy_set_header X-Real-IP $remote_addr;
//     proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//     proxy_set_header X-Forwarded-Proto $scheme;
//     proxy_ssl_server_name on;
// }

//  location ~* \.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
//     proxy_pass https://onlineshop4u.in;
//     proxy_http_version 1.1;
//     proxy_set_header Host onlineshop4u.in;
//     proxy_ssl_server_name on;
//     proxy_redirect off;
//     access_log off;
//     expires 7d;
//     add_header Cache-Control "public";
// }
// }
//       `;
//     } else {
//       // SSL not ready → HTTP only
//       nginxConfig = `
// server {
//     listen 80;
//     server_name ${domain} www.${domain};

// location / {
//     proxy_pass https://onlineshop4u.in/${targetPath}/;
//     proxy_http_version 1.1;
//     proxy_set_header Host onlineshop4u.in;
//     proxy_set_header X-Real-IP $remote_addr;
//     proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//     proxy_set_header X-Forwarded-Proto $scheme;
//     proxy_ssl_server_name on;
// }
//  location ~* \.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
//     proxy_pass https://onlineshop4u.in;
//     proxy_http_version 1.1;
//     proxy_set_header Host onlineshop4u.in;
//     proxy_ssl_server_name on;
//     proxy_redirect off;
//     access_log off;
//     expires 7d;
//     add_header Cache-Control "public";
// }
// }
//       `;
//     }

//     // Write temp config
//     fs.writeFileSync(`/tmp/${domain}.conf`, nginxConfig, "utf-8");

//     // Move to sites-available
//     try { execSync(`sudo mv /tmp/${domain}.conf ${configPath}`); } 
//     catch(err) { throw new Error(`Failed to move Nginx config: ${err.message}`); }

//     // Enable site if not already
//     if (!fs.existsSync(enabledPath)) {
//       try { execSync(`sudo ln -s ${configPath} ${enabledPath}`); }
//       catch(err) { throw new Error(`Failed to enable site: ${err.message}`); }
//     }

//     // Only reload Nginx if syntax is ok
//     try {
//       execSync("sudo nginx -t");
//       execSync("sudo systemctl reload nginx");
//     } catch(err) {
//       throw new Error(`Nginx test/reload failed: ${err.message}`);
//     }

//     console.log(`✅ Nginx config applied for ${domain} (${sslReady ? "HTTPS + redirect" : "HTTP-only"})`);
//     return { success: true };
//   } catch (err) {
//     console.error(`❌ Failed to setup domain ${domain}:`, err.message);
//     return { success: false, message: err.message };
//   }
// }
export async function setupCustomDomain(domain, targetPath, sslReady = false) {
  try {
    const backendHost = "onlineshop4u.in"; // main backend
    const backendProtocol = "https";

    const configPath = `/etc/nginx/sites-available/${domain}`;
    const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

    let nginxConfig = "";

    if (sslReady) {
      // HTTPS ready → redirect HTTP to HTTPS + HTTPS server block
      nginxConfig = `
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

    # Reverse proxy all requests to backend /globalkart
    location / {
        proxy_pass ${backendProtocol}://${backendHost}/${targetPath}/;
        proxy_http_version 1.1;
        proxy_set_header Host ${backendHost};
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_ssl_server_name on;
    }

    # Serve static assets efficiently
    location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
        proxy_pass ${backendProtocol}://${backendHost};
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
    } else {
      // SSL not ready → HTTP only
      nginxConfig = `
server {
    listen 80;
    server_name ${domain} www.${domain};

    location / {
        proxy_pass ${backendProtocol}://${backendHost}/${targetPath}/;
        proxy_http_version 1.1;
        proxy_set_header Host ${backendHost};
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
        proxy_pass ${backendProtocol}://${backendHost};
        proxy_http_version 1.1;
        proxy_set_header Host ${backendHost};
        proxy_redirect off;
        access_log off;
        expires 7d;
        add_header Cache-Control "public";
    }
}
`;
    }

    // Write temporary config
    fs.writeFileSync(`/tmp/${domain}.conf`, nginxConfig, "utf-8");

    // Move to sites-available
    execSync(`sudo mv /tmp/${domain}.conf ${configPath}`);

    // Enable site if not already
    if (!fs.existsSync(enabledPath)) {
      execSync(`sudo ln -s ${configPath} ${enabledPath}`);
    }

    // Test and reload Nginx
    execSync("sudo nginx -t");
    execSync("sudo systemctl reload nginx");

    console.log(`✅ Nginx config applied for ${domain} (${sslReady ? "HTTPS + redirect" : "HTTP-only"})`);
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
