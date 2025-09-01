import express from "express";
import { GetSpecificUserFullDetails } from "../controllers/SuperAdmin.controller.js";
let router = express.Router();

// superAdminRoutes.js

router.get("/manage/:username", GetSpecificUserFullDetails);


export default router;
