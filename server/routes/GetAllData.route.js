import express from 'express';
import { GetShopDataByShopUsername,GetMenuDataByDomain, getShopDataByCustomDomain } from '../controllers/GetAllData.controller.js';

import { resolveShopUsername } from '../middleware/shopResolver.middleware.js';

let router=express();

router.get("/:shopUsername",resolveShopUsername, GetShopDataByShopUsername);
router.get("/custom-domain/shopdata", getShopDataByCustomDomain);


export default router;