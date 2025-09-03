// routes/coupon.routes.js
import express from "express";
import {
  createCoupon,
  getCoupons,
  applyCoupon,
  toggleCoupon,
  deleteCoupon,
} from "../controllers/Coupon.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
// import { verifyAdmin } from "../middleware/authMiddleware.js";
// middleware/authMiddleware.js
const verifyAdmin = (req, res, next) => {
  try {
    console.log(req.user)
    if (req.user && req.user.role === "superadmin") {
      next();
    } else {
      res
        .status(403)
        .json({ success: false, message: "Admin access required" });
    }
  } catch (error) {
    res.status(401).json({ success: false, message: "Unauthorized" });
  }
};

const router = express.Router();

// Super Admin routes
router.post("/create", createCoupon);
router.get("/", getCoupons);
router.patch("/toggle/:id", toggleCoupon);
router.delete("/:id", deleteCoupon);
// Client route
router.post("/apply",ValidateToken, applyCoupon);

export default router;
