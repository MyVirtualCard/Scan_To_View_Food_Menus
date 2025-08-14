import express from 'express';
import { GetShopData } from '../controllers/GetAllData.controller.js';
import { resolveShopUsername } from '../middleware/shopResolver.middleware.js';

const router = express.Router();

// Case 1: Custom domain - no :shopUsername
router.get('/', resolveShopUsername, GetShopData);

// Case 2: Default domain with /:shopUsername
router.get('/:shopUsername', resolveShopUsername, GetShopData);

export default router;
