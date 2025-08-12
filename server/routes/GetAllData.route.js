import express from 'express';
import { GetShopDataByShopUsername } from '../controllers/GetAllData.controller.js';
import { resolveShopUsername } from '../middleware/shopResolver.middleware.js';

const router = express.Router();

// Case 1: Access via /:shopUsername
router.get('/:shopUsername', resolveShopUsername, GetShopDataByShopUsername);

// Case 2: Access via custom domain without /:shopUsername in path
router.get('/', resolveShopUsername, GetShopDataByShopUsername);

export default router;
