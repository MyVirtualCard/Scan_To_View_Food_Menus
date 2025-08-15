import express from 'express';
import { GetShopData } from '../controllers/GetAllData.controller.js';
import { resolveShopUsername } from '../middleware/shopResolver.middleware.js';

const router = express.Router();
// Handles BOTH: custom domain + default domain with path
router.get('/', resolveShopUsername, GetShopData);
// Handles BOTH: custom domain + default domain with path

router.get("/customShop/:hostname", GetShopData);
router.get('/:shopUsername', resolveShopUsername, GetShopData);



export default router;
