
import CustomDomainModel from '../models/CustomDomain.model.js';
import ShopModel from '../models/Shop.model.js';
import { verifyDNSRecords, provisionSSL, cleanupSSLCertificate } from '../services/domainService.js';

// Check domain availability
export const checkDomainAvailability = async (req, res) => {
  try {
    const { domain } = req.query;
    const exists = await CustomDomainModel.findOne({ customDomain: domain }).lean();
    res.json({ available: !exists });
  } catch (err) {
    res.status(500).json({ 
      success: false, 
      message: 'Error checking domain availability' 
    });
  }
};

// Get all domains for a shop
export const getDomains = async (req, res) => {
  try {
    const domains = await CustomDomainModel.find({ shopId: req.params.shopId })
      .sort({ isPrimary: -1, createdAt: 1 }).lean();
    res.json({ success: true, data: domains });
  } catch (err) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching domains' 
    });
  }
};

// Add custom domain
// export const addCustomDomain = async (req, res) => {
//   try {
//     const { customDomain,shopUsername } = req.body;
//     const shopId = req.params.shopId;

//     // Validate domain format
//     if (!/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/.test(customDomain)) {
//       return res.status(400).json({ 
//         success: false, 
//         message: 'Invalid domain format' 
//       });
//     }

//     // Check for existing domain
//     const exists = await CustomDomainModel.findOne({ customDomain }).lean();
//     if (exists) {
//       return res.status(409).json({ 
//         success: false, 
//         message: 'Domain already in use' 
//       });
//     }

//     const newDomain = await CustomDomainModel.create({
//       shopId,
//       customDomain,
//       shopUsername,
//       status: 'pending',

//     });

//     res.status(201).json({ 
//       success: true, 
//       data: newDomain ,
//               message: 'Domain Added SuccessFully!' 
//     });
//   } catch (err) {
//     res.status(500).json({ 
//       success: false, 
//       message: 'Error adding domain' 
//     });
//   }
// };
export const addCustomDomain = async (req, res) => {
  try {
    const { customDomain, shopUsername } = req.body;
    const shopId = req.params.shopId;

    // ✅ Validate domain format
    if (!/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/.test(customDomain)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid domain format' 
      });
    }

    // ✅ Check for existing domain
    const exists = await CustomDomainModel.findOne({ customDomain }).lean();
    if (exists) {
      return res.status(409).json({ 
        success: false, 
        message: 'Domain already in use' 
      });
    }

    // ✅ Create CustomDomain entry
    const newDomain = await CustomDomainModel.create({
      shopId,
      customDomain,
      shopUsername,
      status: 'pending', // You can update it later to "approved"
    });

    // ✅ Update the shop with customDomain
    await ShopModel.findByIdAndUpdate(shopId, {
      customDomain,
      isCustomDomainEnabled: true, // optional field
    });

    // ✅ Return response
    res.status(201).json({ 
      success: true, 
      data: newDomain,
      message: 'Domain Added Successfully!' 
    });

  } catch (err) {
    console.error("Error adding custom domain:", err);
    res.status(500).json({ 
      success: false, 
      message: 'Error adding domain' 
    });
  }
};

// Verify domain ownership
// export const verifyDomain = async (req, res) => {
//   try {
//     const domain = req.domain;
    
//     // Verify DNS records
//     const { verified, records } = await verifyDNSRecords(domain.customDomain);
    
//     if (verified) {
//       domain.status = 'verified';
//       domain.dnsRecords = records;
//       await domain.save();
      
//       // Provision SSL certificate
//       await provisionSSL(domain);
      
//       return res.json({ 
//         success: true, 
//         message: 'Domain verified successfully' 
//       });
//     }
    
//     res.status(400).json({ 
//       success: false, 
//       message: 'Domain verification failed',
//       records 
//     });
//   } catch (err) {
//     res.status(500).json({ 
//       success: false, 
//       message: 'Error verifying domain' 
//     });
//   }
// };
// Verify domain ownership
export const verifyDomain = async (req, res) => {
  try {
    const domain = req.domain;  // attached from domainOwner middleware

    // Step 1: Verify DNS Records (e.g., TXT record check)
    const { verified, records } = await verifyDNSRecords(domain.customDomain);

    if (verified) {
      domain.status = 'verified';
      domain.dnsRecords = records;
      await domain.save();

      // Step 2: Provision SSL Certificate (optional but recommended)
      await provisionSSL(domain);

      return res.json({
        success: true,
        message: 'Domain verified successfully',
        domain
      });
    }

    // If not verified, send failed response with records for debugging
    return res.status(400).json({
      success: false,
      message: 'Domain verification failed. DNS records not found/mismatched.',
      records
    });

  } catch (err) {
    console.error('Error in verifyDomain:', err);

    return res.status(500).json({
      success: false,
      message: 'Internal server error during domain verification'
    });
  }
};

// Set primary domain
export const setPrimaryDomain = async (req, res) => {
  try {
    // Unset current primary
    await CustomDomainModel.updateMany(
      { shopId: req.shop._id, isPrimary: true },
      { isPrimary: false }
    );
    
    // Set new primary
    const domain = await CustomDomainModel.findByIdAndUpdate(
      req.params.domainId,
      { isPrimary: true },
      { new: true }
    ).lean();
    
    res.json({ 
      success: true, 
      data: domain 
    });
  } catch (err) {
    res.status(500).json({ 
      success: false, 
      message: 'Error setting primary domain' 
    });
  }
};

// Delete domain
export const deleteDomain = async (req, res) => {
  try {
    if (!req.domain) {
      return res.status(404).json({
        success: false,
        message: 'Domain not found'
      });
    }

    if (req.domain.isPrimary) {
      return res.status(400).json({ 
        success: false, 
        message: 'Cannot delete primary domain' 
      });
    }

    // Cleanup SSL Certificate (handle failure gracefully)
    try {
      await cleanupSSLCertificate(req.domain.customDomain);
    } catch (sslError) {
      console.error(`SSL Cleanup failed for ${req.domain.customDomain}:`, sslError);
      // Not blocking deletion due to SSL cleanup failure
    }

    // Delete domain from DB
    await req.domain.remove();

    res.json({ 
      success: true, 
      message: 'Domain deleted successfully' 
    });

  } catch (err) {
    console.error("Error deleting domain:", err);
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting domain' 
    });
  }
};


// ✅ GET shop data via custom domain (e.g. glamkart.onlineshop4u.in)
// export const getShopDataByCustomDomain = async (req, res) => {
//   try {
//     const host = req.headers.host?.toLowerCase(); // glamkart.onlineshop4u.in
//     if (!host) {
//       return res.status(400).json({ message: 'Host header missing' });
//     }

//     const shop = await ShopModel.findOne({ customDomain: host, isCustomDomainEnabled: true });
// console.log(host)
//     if (!shop) {
//       return res.status(404).json({ message: 'Shop not found for this domain' });
//     }

//     const categories = await CategoryModel.find({ shopId: shop._id });
//     const categoryNames = categories.map((cat) => cat.categoryName);

//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     });

//     const categorizedItems = categories.map((cat) => ({
//       ...cat.toObject(),
//       items: allItems.filter((item) => item.categoryName === cat.categoryName),
//     }));

//     res.json({
//       shop,
//       categories: categorizedItems,
//       allItems,
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };
export const getShopDataByCustomDomain = async (req, res) => {
  try {
    // Extract the Host header (e.g., glamkart.onlineshop4u.in)
    let host = req.headers.host?.toLowerCase();
    if (!host) {
      return res.status(400).json({ message: 'Host header missing' });
    }

    // Optional: Remove 'www.' prefix if present
    host = host.replace(/^www\./, '');

    console.log("🔍 Incoming host:", host);

    // Find the shop by custom domain
    const shop = await ShopModel.findOne({
      customDomain: host,
      isCustomDomainEnabled: true,
    });

    if (!shop) {
      console.log("❌ No shop found for custom domain:", host);
      return res.status(404).json({ message: 'Shop not found for this domain' });
    }

    // Get all categories for this shop
    const categories = await CategoryModel.find({ shopId: shop._id });
    const categoryNames = categories.map(cat => cat.categoryName);

    // Get all items under these categories
    const allItems = await ItemModel.find({
      categoryName: { $in: categoryNames },
      shopUsername: shop.shopUsername,
    });

    // Merge items into their respective categories
    const categorizedItems = categories.map(cat => ({
      ...cat.toObject(),
      items: allItems.filter(item => item.categoryName === cat.categoryName),
    }));

    // Send the full shop data
    return res.json({
      shop,
      categories: categorizedItems,
      allItems,
    });

  } catch (err) {
    console.error("❌ Internal server error:", err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
