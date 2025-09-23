
import express from 'express';
import { GetShopData,GetProductsByCategory,GetProductsBySubCategory,GetSingleProduct, GetRelatedProducts } from '../controllers/GetAllData.controller.js';
import { resolveShopUsername } from '../middleware/shopResolver.middleware.js';

const router = express.Router();
// Handles BOTH: custom domain + default domain with path
router.get('/', resolveShopUsername, GetShopData);
// Handles BOTH: custom domain + default domain with path

router.get("/customShop/:hostname", GetShopData);

router.get('/:shopUsername', resolveShopUsername, GetShopData);

// Parent category products
router.get("/:shopUsername/category/:categorySlug", GetProductsByCategory);

// Subcategory products
router.get("/:shopUsername/category/:categorySlug/:subSlug", GetProductsBySubCategory);

// Single product
router.get("/:shopUsername/product/:productSlug", GetSingleProduct);


// Related products by productSlug
router.get("/:shopUsername/product/:productSlug/related", GetRelatedProducts);

export default router;