import express from 'express';
import { GetShopDataByShopUsername } from '../controllers/GetAllData.controller.js';

import { resolveShopUsername } from '../middleware/shopResolver.middleware.js';

let router=express.Router();

router.get("/:shopUsername",resolveShopUsername, GetShopDataByShopUsername);


export default router;