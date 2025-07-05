import express from "express";
const router = express.Router();

import { createShop, getShopData,getSpecificShopData } from "../controllers/Shop.controller.js";

import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
// POST /api/shop
router.use(ValidateToken);
router.route("/").post(createShop).get(getShopData);
router.route("/:id").get(getSpecificShopData);
export default router;
