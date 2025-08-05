import express from 'express';
import {
  getDomains,
  addCustomDomain,
  verifyDomain,
  setPrimaryDomain,
  deleteDomain,
  checkDomainAvailability,
  getShopDataByCustomDomain
} from '../controllers/CustomDomain.controller.js';
import { protect, shopOwner, domainOwner, domainShopOwner, customDomainOwner,loadDomainById, deleteShopOwner, deleteDomainOwner } from '../middleware/authMiddleware.js';
import { ValidateToken } from '../middleware/ValidateTokenHandler.js';
const router = express.Router();

// Public endpoint (if truly needed)
router.get('/domains/check', checkDomainAvailability);
router.get("/custom-domain/shopdata", getShopDataByCustomDomain);
// Apply protection to all following routes
router.use(protect);

// Shop domains - must be shop owner
router.route('/shops/:shopId/domains')
  .get(shopOwner, getDomains)          // GET /shops/:shopId/domains
  .post(shopOwner, addCustomDomain);   // POST /shops/:shopId/domains

// Domain operations - must own both shop and domain
router.route('/domains/:shopId/verify')
  .post(domainShopOwner, customDomainOwner, verifyDomain);  // POST /domains/:domainId/verify

router.route('/domains/:domainId/primary')
  .put(shopOwner, domainOwner, setPrimaryDomain); // PUT /domains/:domainId/primary

router.route('/domains/:domainId')
  .delete(loadDomainById,deleteDomainOwner);  // DELETE /domains/:domainId




export default router;