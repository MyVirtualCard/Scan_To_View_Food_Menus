import express from 'express';

import { CreateCategory,GetCategoriesByShop } from '../controllers/Category.controller.js';
import { ValidateToken } from '../middleware/ValidateTokenHandler.js';

let router=express.Router();


router.post('/',ValidateToken,CreateCategory);
router.get("/:shopUsername", GetCategoriesByShop);

export default router;
