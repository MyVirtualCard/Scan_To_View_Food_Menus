// routes/customDomainRoutes.js
import express from 'express'
const router = express.Router();



import { addDomain,verifyDomain,getDomains,deleteDomain } from '../controllers/CustomDomain.controller.js';
// Add custom domain
router.post('/', addDomain);

// Verify DNS configuration
router.post('/:id/verify', verifyDomain);

// Get domains for shop
router.get('/:id', getDomains);

// Delete domain
router.delete('/:id', deleteDomain);

export default router;