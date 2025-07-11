import express from 'express';
import { GetMenuDataByShopUsername } from '../controllers/GetAllData.controller.js';


let router=express();

router.get("/:shopUsername", GetMenuDataByShopUsername);



export default router;