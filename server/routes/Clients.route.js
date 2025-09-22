import express from "express";
import { getClientsByShop, getClientOrders } from "../controllers/Clients.controller.js";

const router = express.Router();

// 🔹 GET all clients of a shop
router.get("/shop/:shopId", getClientsByShop);

// 🔹 GET all orders of a specific client
router.get("/:clientId/orders", getClientOrders);

export default router;
