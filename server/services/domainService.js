import dns from 'dns';
import { exec } from 'child_process';
import { promisify } from 'util';
// Promisify the exec function
const execAsync = promisify(exec);

export const verifyDNSRecords = async (domain) => {
  const isSubdomain = domain.endsWith('onlineshop4u.in');
  const records = [];
  
  if (!isSubdomain) {
    // Verify CNAME record
    const cnameVerified = await verifyRecord(domain, 'CNAME', 'onlineshop4u.in');
    records.push({
      type: 'CNAME',
      name: domain,
      value: 'onlineshop4u.in',
      verified: cnameVerified
    });
    
    // Verify TXT record for SSL
    const txtToken = generateToken();
    const txtVerified = await verifyRecord(`_acme-challenge.${domain}`, 'TXT', txtToken);
    records.push({
      type: 'TXT',
      name: `_acme-challenge.${domain}`,
      value: txtToken,
      verified: txtVerified
    });
  }
  
  return {
    verified: isSubdomain || records.every(r => r.verified),
    records
  };
};

export const provisionSSL = async (domain) => {
  try {
    const { customDomain } = domain;
    const isSubdomain = customDomain.endsWith('onlineshop4u.in');
    
    const cmd = isSubdomain
      ? `certbot certonly --nginx -d ${customDomain} --non-interactive --agree-tos`
      : `certbot certonly --manual --preferred-challenges=dns -d ${customDomain} --non-interactive --agree-tos`;
    
    await execAsync(cmd);
    
    domain.sslStatus = 'active';
    domain.status = 'active';
    await domain.save();
    
    return true;
  } catch (err) {
    domain.sslStatus = 'failed';
    await domain.save();
    throw err;
  }
};

export const cleanupSSLCertificate = (domain) => {
  return new Promise((resolve, reject) => {
    exec(`certbot delete --cert-name ${domain} --non-interactive`, (error, stdout, stderr) => {
      if (error) {
        return reject(new Error(stderr || stdout || error.message));
      }
      resolve(stdout);
    });
  });
};

// Helper functions
const verifyRecord = (hostname, type, expectedValue) => {
  return new Promise((resolve) => {
    dns.resolve(hostname, type, (err, records) => {
      if (err) return resolve(false);
      const found = records.flat().some(r => r.includes(expectedValue));
      resolve(found);
    });
  });
};

const generateToken = () => {
  return crypto.randomBytes(16).toString('hex');
};