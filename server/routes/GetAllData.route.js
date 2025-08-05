import express from 'express';
import { GetShopDataByShopUsername,GetMenuDataByDomain } from '../controllers/GetAllData.controller.js';


let router=express();

router.get("/:shopUsername", GetShopDataByShopUsername);
router.get('/domain', GetMenuDataByDomain);


export default router;