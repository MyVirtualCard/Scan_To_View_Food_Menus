import express from 'express';
import { GetShopDataByShopUsername,GetMenuDataByDomain } from '../controllers/GetAllData.controller.js';

import { resolveShopUsername } from '../middleware/shopResolver.middleware.js';

let router=express();

router.get("/:shopUsername",resolveShopUsername, GetShopDataByShopUsername);
router.get('/domain', GetMenuDataByDomain);


export default router;