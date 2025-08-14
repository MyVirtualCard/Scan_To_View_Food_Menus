import { execSync } from 'child_process';
import fs from 'fs';

export async function setupCustomDomain(domain) {
  try {
    const configPath = `/etc/nginx/sites-available/${domain}`;
    const enabledPath = `/etc/nginx/sites-enabled/${domain}`;

    // 1️⃣ Create Nginx server block
    const nginxConfig = `
server {
    listen 80;
    server_name ${domain} www.${domain};

    location / {
        proxy_pass http://localhost:5001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
`;

    // Write Nginx config file
    fs.writeFileSync(configPath, nginxConfig, "utf-8");

    // 2️⃣ Enable the site
    if (!fs.existsSync(enabledPath)) {
      execSync(`ln -s ${configPath} ${enabledPath}`);
    }

    // 3️⃣ Test & reload Nginx
    execSync("nginx -t");
    execSync("systemctl reload nginx");

    // 4️⃣ Issue SSL certificate (Certbot)
    execSync(
      `certbot --nginx -d ${domain} -d www.${domain} --non-interactive --agree-tos -m admin@${domain}`
    );

    console.log(`✅ Custom domain ${domain} setup complete.`);
    return true;
  } catch (err) {
    console.error(`❌ Failed to set up ${domain}:`, err.message);
    return false;
  }
}
