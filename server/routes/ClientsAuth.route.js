import express from "express";
import {
  registerClient,
  verifyClientOtp,
  getClientsByShop,
  logoutClient,
  getClientMe,
  loginClient,
  resendClientOtp,
  getClientDetails,
} from "../controllers/ClientsAuth.controller.js";
import { ValidateClientToken } from "../middleware/ValidateTokenHandler.js";

const router = express.Router();

// ✅ Client auth routes
router.post("/register", registerClient);
router.post("/verify-otp", verifyClientOtp); // 🔑 OTP verification
router.post("/login", loginClient);
router.get("/:shopUsername/clients", getClientsByShop);
router.get("/me", ValidateClientToken, getClientMe);
router.post("/logout", logoutClient);
router.post("/client/resend-otp", resendClientOtp);
router.get("/client/:clientId", ValidateClientToken, getClientDetails);
export default router;
