import express from 'express';
import { GetShopDataByShopUsername,GetMenuDataByDomain } from '../controllers/GetAllData.controller.js';
import domainResolver from '../middleware/domainResolver.js';

let router=express();

router.get("/:shopUsername",domainResolver, GetShopDataByShopUsername);
router.get('/domain', GetMenuDataByDomain);


export default router;