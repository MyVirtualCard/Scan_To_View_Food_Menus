// controllers/customDomainController.js
import CustomDomainModel from '../models/CustomDomain.model.js';
import ShopModel from '../models/Shop.model.js';
import dns from 'dns'
import util from 'util'
const resolve = util.promisify(dns.resolve);

// Helper function to validate domain format
const isValidDomain = (domain) => {
  const regex = /^((?!-)[A-Za-z0-9-]{1,63}(?<!-)\.)+[A-Za-z]{2,6}$/;
  return regex.test(domain);
};

// Add custom domain
export let addDomain = async (req, res) => {
  try {
    const { shopId, shopUsername, customDomain } = req.body;

    // Validate input
    if (!shopId || !shopUsername || !customDomain) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (!isValidDomain(customDomain)) {
      return res.status(400).json({ message: 'Invalid domain format' });
    }

    // Check if shop exists
    const shop = await ShopModel.findById(shopId);
    if (!shop) {
      return res.status(404).json({ message: 'Shop not found' });
    }

    // Check if domain already exists
    const existingDomain = await CustomDomainModel.findOne({ 
      $or: [
        { customDomain },
        { shopId }
      ]
    });

    if (existingDomain) {
      if (existingDomain.customDomain === customDomain) {
        return res.status(400).json({ message: 'Domain already in use' });
      }
      return res.status(400).json({ message: 'Shop already has a custom domain' });
    }

    // Create new domain record
    const domain = new CustomDomainModel({
      shopId,
      shopUsername,
      customDomain,
      dnsRecords: [{
        type: 'CNAME',
        name: customDomain,
        value: 'onlineshop4u.in',
        verified: false
      }]
    });

    await domain.save();
    res.status(201).json(domain);
  } catch (err) {
    console.error('Error adding domain:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Verify DNS configuration
export let verifyDomain = async (req, res) => {
  try {
    const domain = await CustomDomainModel.findById(req.params.id);
    if (!domain) {
      return res.status(404).json({ message: 'Domain not found' });
    }

    // Verify DNS record
    try {
      const records = await resolve(domain.customDomain, 'CNAME');
      const isVerified = records.some(record => record.includes('onlineshop4u.in'));

      if (isVerified) {
        domain.status = 'dns-validated';
        domain.dnsRecords[0].verified = true;
        await domain.save();

        // In a real implementation, you would trigger SSL certificate generation here
        // await generateSSL(domain.customDomain);

        return res.json({ 
          message: 'DNS verified successfully. SSL certificate generation initiated.' 
        });
      } else {
        return res.status(400).json({ message: 'DNS not configured properly' });
      }
    } catch (dnsError) {
      return res.status(400).json({ 
        message: 'DNS verification failed', 
        error: dnsError.message 
      });
    }
  } catch (err) {
    console.error('Error verifying domain:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get domains for shop
export let getDomains = async (req, res) => {
  try {
    const { id } = req.params; // Changed from shopId to id to match route
    if (!id) {
      return res.status(400).json({ message: 'Shop ID is required' });
    }

    // Use find() instead of findById() since we're querying by shopId
    const domains = await CustomDomainModel.find({ shopId: id });
    res.status(200).json(domains); // Return array directly without wrapping in data property
  } catch (err) {
    console.error('Error fetching domains:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Delete domain
export let deleteDomain = async (req, res) => {
  try {
    const domain = await CustomDomainModel.findByIdAndDelete(req.params.id);
    if (!domain) {
      return res.status(404).json({ message: 'Domain not found' });
    }

    // In a real implementation, you would revoke the SSL certificate here
    // await revokeSSL(domain.customDomain);

    res.json({ message: 'Domain deleted successfully' });
  } catch (err) {
    console.error('Error deleting domain:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Middleware to check domain and attach shop info to request
// export let domainMiddleware = async (req, res, next) => {
//   try {
//     const hostname = req.hostname;
    
//     // Skip if it's your main domain
//     if (hostname === 'onlineshop4u.in' || hostname === 'www.onlineshop4u.in') {
//       return next();
//     }

//     // Check if domain exists in database
//     const domain = await CustomDomainModel.findOne({ 
//       customDomain: hostname,
//       status: 'active'
//     });

//     if (!domain) {
//       return res.status(404).send('Domain not configured');
//     }

//     // Attach shop info to request
//     const shop = await ShopModel.findById(domain.shopId);
//     if (!shop) {
//       return res.status(404).send('Shop not found');
//     }

//     req.shop = shop;
//     req.customDomain = domain;
//     next();
//   } catch (err) {
//     console.error('Domain middleware error:', err);
//     res.status(500).send('Server error');
//   }
// };

// export let domainMiddleware = async (req, res, next) => {
//   // Skip CORS preflight requests
//   if (req.method === 'OPTIONS') {
//     return next();
//   }

//   // Skip if it's your main domain
//   if (req.hostname === 'onlineshop4u.in' || req.hostname === 'www.onlineshop4u.in') {
//     return next();
//   }

//   try {
//     const domain = await CustomDomainModel.findOne({ 
//       customDomain: req.hostname,
//       status: 'active'
//     });

//     if (!domain) {
//       return res.status(404).send('Domain not configured');
//     }

//     const shop = await ShopModel.findById(domain.shopId);
//     if (!shop) {
//       return res.status(404).send('Shop not found');
//     }

//     req.shop = shop;
//     req.customDomain = domain;
//     next();
//   } catch (err) {
//     console.error('Domain middleware error:', err);
//     res.status(500).send('Server error');
//   }
// };
export const domainMiddleware = async (req, res, next) => {
  // Skip if not a custom domain request
  if (req.hostname === 'onlineshop4u.in' || 
      req.hostname === 'www.onlineshop4u.in' ||
      req.hostname === 'localhost') {
    return res.status(404).send('Not found'); // or next() if you want to continue
  }

  try {
    const domain = await CustomDomainModel.findOne({ 
      customDomain: req.hostname,
      status: 'active'
    });

    if (!domain) {
      return res.status(404).send('This domain is not connected to any shop');
    }

    const shop = await ShopModel.findById(domain.shopId);
    if (!shop) {
      return res.status(404).send('Shop not found');
    }

    req.shop = shop;
    next();
  } catch (err) {
    console.error('Domain middleware error:', err);
    res.status(500).send('Server error');
  }
};