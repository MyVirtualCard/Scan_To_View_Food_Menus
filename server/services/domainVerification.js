// services/domainVerification.js
import dns from 'dns';
import CustomDomainModel from '../models/CustomDomain.model.js';``
import { provisionSSL } from './sslService.js';
export const verifyDomainOwnership = async (domainId) => {
  const customDomain = await CustomDomainModel.findById(domainId);
  if (!customDomain) throw new Error('Domain not found');

  // Check all required DNS records
  const verificationPromises = customDomain.dnsRecords
    .filter(record => record.required)
    .map(record => verifyDNSRecord(customDomain.customDomain, record));

  const results = await Promise.all(verificationPromises);
  const allVerified = results.every(r => r.verified);

  if (allVerified) {
    customDomain.status = 'verified';
    customDomain.verificationData.verifiedAt = new Date();
    await customDomain.save();
    
    // Start SSL provisioning
    await provisionSSL(customDomain);
    return { success: true, domain: customDomain };
  } else {
    customDomain.status = 'failed';
    await customDomain.save();
    return { 
      success: false, 
      errors: results.filter(r => !r.verified) 
    };
  }
};

const verifyDNSRecord = async (domain, record) => {
  try {
    switch (record.type) {
      case 'TXT':
        const txtRecords = await resolveDNS(domain, 'TXT');
        const isVerified = txtRecords.some(txt => txt.includes(record.value));
        return { ...record, verified: isVerified };
      
      case 'CNAME':
        const cnameRecords = await resolveDNS(record.name || domain, 'CNAME');
        const cnameVerified = cnameRecords.includes(record.value);
        return { ...record, verified: cnameVerified };
      
      default:
        return { ...record, verified: false };
    }
  } catch (err) {
    return { ...record, verified: false, error: err.message };
  }
};

const resolveDNS = (hostname, type) => {
  return new Promise((resolve, reject) => {
    dns.resolve(hostname, type, (err, records) => {
      if (err) reject(err);
      else resolve(records.flat());
    });
  });
};