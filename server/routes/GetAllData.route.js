import express from 'express';
import { GetShopDataByShopUsername } from '../controllers/GetAllData.controller.js';
import { resolveShopUsername } from '../middleware/shopResolver.middleware.js';

const router = express.Router();

// Path-based shop
router.get('/:shopUsername', resolveShopUsername, GetShopDataByShopUsername);

// Domain/subdomain-based shop
router.get('/', resolveShopUsername, GetShopDataByShopUsername);

export default router;
