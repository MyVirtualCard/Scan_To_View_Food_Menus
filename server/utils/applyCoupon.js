// utils/applyCouponLogic.js
import Coupon from "../models/Coupon.model.js";

export const applyCouponLogic = async (code, userId, totalAmount) => {
  // ✅ Step 1: Validate code input
  if (!code || typeof code !== "string") {
    return { success: false, message: "Invalid coupon code" };
  }

  const couponCode = code.trim().toUpperCase();

  // ✅ Step 2: Fetch coupon
  const coupon = await Coupon.findOne({ code: couponCode, isActive: true });
  if (!coupon) {
    return { success: false, message: "Coupon not found or inactive" };
  }

  // ✅ Step 3: Check expiry
  if (new Date(coupon.expiryDate) < new Date()) {
    return { success: false, message: "Coupon expired!" };
  }

  // ✅ Step 4: Check usage limit
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
    return { success: false, message: "Coupon usage limit reached!" };
  }

  // ✅ Step 5: Check public or assigned
  if (!coupon.isPublic && !coupon.assignedTo.some((u) => u.toString() === userId)) {
    return { success: false, message: "This coupon is not for you!" };
  }

  // ✅ Step 6: Calculate discount
  let discount = 0;
  if (coupon.discountType === "flat") {
    discount = coupon.discountValue;
  } else if (coupon.discountType === "percent") {
    discount = (totalAmount * coupon.discountValue) / 100;
  }

  const finalAmount = Math.max(totalAmount - discount, 0);

  return { success: true, discount, finalAmount, coupon };
};
