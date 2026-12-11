import express from "express";

import {
  getGoogleAnalyticsSettings,
  updateGoogleAnalyticsSettings,
} from "../../controllers/Analytics/GoogleAnalyticsController.js";

import { ValidateToken } from "../../middleware/ValidateTokenHandler.js";
const router = express.Router();

router.get("/settings", ValidateToken, getGoogleAnalyticsSettings);

router.put("/settings", ValidateToken, updateGoogleAnalyticsSettings);

export default router;
