// services/sslService.js
import { exec } from 'child_process';
import util from 'util';
import fs from 'fs';
import CustomDomainModel from '../models/CustomDomain.model.js';
const execPromise = util.promisify(exec);

export const provisionSSL = async (customDomain) => {
  try {
    // Update domain status
    await CustomDomainModel.findByIdAndUpdate(customDomain._id, {
      sslStatus: 'processing'
    });

    const { customDomain: domain } = customDomain;
    const isSubdomain = domain.endsWith('onlineshop4u.in');
    
    // Different commands for subdomains vs custom domains
    const command = isSubdomain
      ? `certbot certonly --nginx -d ${domain} --non-interactive --agree-tos --email admin@onlineshop4u.in`
      : `certbot certonly --manual --preferred-challenges=dns -d ${domain} --non-interactive --agree-tos --email admin@onlineshop4u.in`;

    const { stdout, stderr } = await execPromise(command);
    
    if (stderr) throw new Error(stderr);

    // Update domain with SSL info
    const updatedDomain = await CustomDomainModel.findByIdAndUpdate(
      customDomain._id,
      {
        sslStatus: 'active',
        sslCertificate: {
          issuedAt: new Date(),
          expiresAt: getCertExpiry(domain),
          renewAt: getRenewalDate(),
          certificatePath: `/etc/letsencrypt/live/${domain}/fullchain.pem`,
          keyPath: `/etc/letsencrypt/live/${domain}/privkey.pem`
        },
        status: 'active'
      },
      { new: true }
    );

    // Configure Nginx
    await configureNginx(updatedDomain);
    
    return updatedDomain;
  } catch (error) {
    await CustomDomainModel.findByIdAndUpdate(customDomain._id, {
      sslStatus: 'failed',
      status: 'failed'
    });
    throw error;
  }
};

export const cleanupSSLCertificate = async (domain) => {
  try {
    await execPromise(`certbot delete --cert-name ${domain}`);
    return true;
  } catch (error) {
    console.error(`Failed to delete SSL for ${domain}:`, error);
    return false;
  }
};

const getCertExpiry = (domain) => {
  const certPath = `/etc/letsencrypt/live/${domain}/cert.pem`;
  if (fs.existsSync(certPath)) {
    const cert = fs.readFileSync(certPath, 'utf8');
    const matches = cert.match(/Not After : (.+)/);
    return matches ? new Date(matches[1]) : null;
  }
  return null;
};

const getRenewalDate = () => {
  const renewDate = new Date();
  renewDate.setDate(renewDate.getDate() + 60); // Renew 60 days before expiry
  return renewDate;
};

const configureNginx = async (customDomain) => {
  const config = `
server {
  listen 443 ssl;
  server_name ${customDomain.customDomain};
  
  ssl_certificate ${customDomain.sslCertificate.certificatePath};
  ssl_certificate_key ${customDomain.sslCertificate.keyPath};
  
  location / {
    proxy_pass http://localhost:${process.env.APP_PORT || 3000};
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Real-IP $remote_addr;
  }
}`;

  const configPath = `/etc/nginx/sites-available/${customDomain.customDomain}`;
  
  fs.writeFileSync(configPath, config);
  fs.symlinkSync(configPath, `/etc/nginx/sites-enabled/${customDomain.customDomain}`);
  
  await execPromise('nginx -s reload');
};