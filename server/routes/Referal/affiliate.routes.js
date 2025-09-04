import express from "express";
import { authRequired, protectAffiliate } from "../../middleware/auth.js";
import {
  applyAffiliate,
  getMyAffiliate,
  getAffiliateStats,
  requestPayout,
  trackReferralClick,
  registerConversion,
  registerAffiliate,
  loginAffiliate,
  getAffiliateDashboard,
} from "../../controllers/Referal/affiliate.controller.js";

const router = express.Router();

router.post("/register", registerAffiliate);
router.post("/login", loginAffiliate);
router.get("/dashboard", protectAffiliate, getAffiliateDashboard);

// Public: track clicks via code (redirect)
router.get("/track/:code", trackReferralClick);

// conversion endpoint (should be called server-side on signup or order completion)
router.post("/conversion", registerConversion);

// Auth required routes
router.post("/apply", authRequired, applyAffiliate);
router.get("/me", authRequired, getMyAffiliate);
router.get("/stats", authRequired, getAffiliateStats);
router.post("/request-payout", authRequired, requestPayout);

export default router;
