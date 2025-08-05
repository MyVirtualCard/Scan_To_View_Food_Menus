// middleware/domainMiddleware.js

import CustomDomainModel from '../models/CustomDomain.model.js';
export const resolveDomain = async (req, res, next) => {
  const host = req.headers.host;
  
  try {
    // Skip if it's the main domain
    if (host === 'onlineshop4u.in' || host === 'www.onlineshop4u.in') {
      return next();
    }

    // Find active domain mapping
    const domainMapping = await CustomDomainModel.findOne({
      customDomain: host,
      status: 'active',
      sslStatus: 'active'
    }).populate('shopId');

    if (domainMapping) {
      req.shop = domainMapping.shopId;
      req.shopUsername = domainMapping.shopUsername;
      req.isCustomDomain = !host.endsWith('onlineshop4u.in');
    }

    next();
  } catch (err) {
    console.error('Domain resolution error:', err);
    next();
  }
};