import CustomDomainModel from "../models/CustomDomain.model.js";

/**
 * Middleware to resolve shopUsername from URL param or custom domain.
 * Sets req.shopUsername for downstream handlers.
 */
export const resolveShopUsername = async (req, res, next) => {
  try {
    let shopUsername = req.params.shopUsername;

    // Fallback to domain lookup if not in params
    if (!shopUsername) {
      const rawHost = req.headers.host.split(':')[0].toLowerCase(); // remove port
      const domainEntry = await CustomDomainModel.findOne({
        customDomain: rawHost,
      });

      if (domainEntry) {
        shopUsername = domainEntry.shopUsername;
      }
    }

    if (!shopUsername) {
      return res.status(404).json({ message: 'Shop not found' });
    }

    // Attach to req for downstream use
    req.shopUsername = shopUsername;

    next();
  } catch (err) {
    console.error('Error resolving shopUsername:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
