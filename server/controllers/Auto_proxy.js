import fs from "fs";
import { execSync } from "child_process";

//only custom domain base adding a record
// export async function setupCustomDomain(domain, shopUsername, sslReady) {
//   try {
//     const configPath = `/etc/nginx/sites-available/${domain}`;
//     const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

//     const nginxConfig = `
// server {
//     listen 443 ssl;
//     server_name ${domain} www.${domain};

//     ${sslReady ? `
//     ssl_certificate /etc/letsencrypt/live/${domain}/fullchain.pem;
//     ssl_certificate_key /etc/letsencrypt/live/${domain}/privkey.pem;
//     ` : ""}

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

//     fs.writeFileSync(configPath, nginxConfig, "utf-8");

//     if (!fs.existsSync(enabledPath)) {
//       fs.symlinkSync(configPath, enabledPath);
//     }

//     execSync("sudo nginx -t");

//     return { success: true, message: `✅ Nginx config set for ${domain}` };
//   } catch (err) {
//     console.error(`❌ Nginx setup failed for ${domain}:`, err.message);
//     return { success: false, message: err.message };
//   }
// }

export async function setupCustomDomain(domain, shopUsername, sslReady) {
  try {
    const configPath = `/etc/nginx/sites-available/${domain}`;
    const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

    const isSubdomain = domain.split(".").length > 2;
    const serverNames = isSubdomain ? domain : `${domain} www.${domain}`;

    // ----------------------
    // HTTP block
    // ----------------------
    let httpBlock = "";
    if (sslReady) {
      httpBlock = `
server {
    listen 80;
    server_name ${serverNames};
    return 301 https://$host$request_uri;
}
`;
    } else {
      httpBlock = `
server {
    listen 80;
    server_name ${serverNames};

    location / {
        proxy_pass https://onlineshop4u.in/${shopUsername}/;
        proxy_http_version 1.1;
        proxy_set_header Host onlineshop4u.in;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_ssl_server_name on;
    }

    location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
        proxy_pass https://onlineshop4u.in;
        proxy_http_version 1.1;
        proxy_set_header Host onlineshop4u.in;
        proxy_ssl_server_name on;
        proxy_redirect off;
    }
}
`;
    }

    // ----------------------
    // HTTPS block (if SSL ready)
    // ----------------------
    let httpsBlock = "";
    if (sslReady) {
      httpsBlock = `
server {
    listen 443 ssl;
    server_name ${serverNames};

    ssl_certificate /etc/letsencrypt/live/${domain}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${domain}/privkey.pem;

    location / {
        proxy_pass https://onlineshop4u.in/${shopUsername}/;
        proxy_http_version 1.1;
        proxy_set_header Host onlineshop4u.in;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_ssl_server_name on;
    }

    location ~* \\.(?:ico|css|js|gif|jpe?g|png|woff2?|ttf|svg|mp4|webm)$ {
        proxy_pass https://onlineshop4u.in;
        proxy_http_version 1.1;
        proxy_set_header Host onlineshop4u.in;
        proxy_ssl_server_name on;
        proxy_redirect off;
    }
}
`;
    }

    const nginxConfig = httpBlock + httpsBlock;

    fs.writeFileSync(configPath, nginxConfig, "utf-8");

    if (!fs.existsSync(enabledPath)) {
      fs.symlinkSync(configPath, enabledPath);
    }

    execSync("sudo nginx -t && sudo systemctl reload nginx");

    return { success: true, message: `✅ Nginx config set for ${domain}` };
  } catch (err) {
    console.error(`❌ Nginx setup failed for ${domain}:`, err.message);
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
