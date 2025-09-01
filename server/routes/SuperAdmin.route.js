import express from "express";
import { getDashboardStats, GetSpecificUserFullDetails } from "../controllers/SuperAdmin.controller.js";
let router = express.Router();

// superAdminRoutes.js

router.get("/manage/:username", GetSpecificUserFullDetails);

// Super Admin Dashboard Data
router.get("/dashboard-data", getDashboardStats);

export default router;
