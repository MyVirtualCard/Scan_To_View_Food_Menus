// utils/applyCouponLogic.js
import Coupon from "../models/Coupon.model.js";

export const applyCouponLogic = async (code, userId, totalAmount, planName) => {
  if (!code || typeof code !== "string") {
    return { success: false, message: "Invalid coupon code" };
  }

  const couponCode = code.trim().toUpperCase();
  const coupon = await Coupon.findOne({ code: couponCode, isActive: true });
  if (!coupon) return { success: false, message: "Coupon not found or inactive" };

  if (new Date(coupon.expiryDate) < new Date()) {
    return { success: false, message: "Coupon expired!" };
  }

  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
    return { success: false, message: "Coupon usage limit reached!" };
  }

  if (!coupon.isPublic && !coupon.assignedTo.some((u) => u.toString() === userId)) {
    return { success: false, message: "This coupon is not for you!" };
  }

  if (coupon.plans.length > 0 && !coupon.plans.includes(planName)) {
    return { success: false, message: `This coupon is not valid for ${planName} plan` };
  }

  let discount = 0;
  if (coupon.discountType === "flat") {
    discount = coupon.discountValue;
  } else if (coupon.discountType === "percent") {
    discount = (totalAmount * coupon.discountValue) / 100;
  }

  const finalAmount = Math.max(totalAmount - discount, 0);

  return { success: true, discount, finalAmount, coupon };
};

