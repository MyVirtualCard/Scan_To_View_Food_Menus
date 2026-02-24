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
  resetPasswordRequest,
  createNewPassword,
  createGuestClient,
  getClientByEmail,
  loginGuestClient,
  editClientAuthDetails,
  getAllClients,
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  getClientFullData,
  updateClientProfile,
} from "../controllers/ClientsAuth.controller.js";
import {
  ValidateClientToken,
  ValidateToken,
} from "../middleware/ValidateTokenHandler.js";

const router = express.Router();

// ✅ Client auth routes
router.post("/guest/:shopUsername", createGuestClient);
// Edit client details (requires login or clientId)
router.put("/guest/edit", ValidateClientToken, editClientAuthDetails);
// router.post("/:shopUsername/register", registerClient);
router.post("/register", registerClient);
router.post("/verify-otp", verifyClientOtp); // 🔑 OTP verification
router.post("/login", loginClient);
router.put("/client/update-profile", ValidateClientToken, updateClientProfile);



router.post("/:shopUsername/guestlogin", loginGuestClient);
router.post("/:shopUsername/forgot-password", resetPasswordRequest);
router.post("/create-new-password", createNewPassword);
router.get("/:shopUsername/clients", ValidateToken, getClientsByShop);
router.get("/me", ValidateClientToken, getClientMe);
router.get("/allUsers", ValidateToken, getAllClients);
router.get("/byEmail/:email", getClientByEmail);
router.get("/logout", logoutClient);
router.post("/client/resend-otp", resendClientOtp);
router.get("/client/:clientId", ValidateClientToken, getClientDetails);
router.get("/clientFullData", ValidateClientToken, getClientFullData);
router.post("/wishlist/add", ValidateClientToken, addToWishlist);
router.post("/wishlist/remove", ValidateClientToken, removeFromWishlist);
router.get("/wishlist", ValidateClientToken, getWishlist);

export default router;
