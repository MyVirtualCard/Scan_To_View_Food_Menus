// controllers/coupon.controller.js
import Coupon from "../models/Coupon.model.js";
import User from "../models/UserAuth.model.js";

// ✅ Create coupon (Super Admin only)
export const createCoupon = async (req, res) => {
  try {
    const { code, discountType, discountValue, expiryDate, usageLimit, isPublic, assignedTo } = req.body;

    const newCoupon = new Coupon({
      code,
      discountType,
      discountValue,
      expiryDate,
      usageLimit,
      isPublic,
      assignedTo: isPublic ? [] : assignedTo,
    });

    await newCoupon.save();
    res.status(201).json({ success: true, message: "Coupon created successfully", coupon: newCoupon });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error creating coupon", error: error.message });
  }
};

// ✅ Get all coupons (Admin)
export const getCoupons = async (req, res) => {
  try {
    const coupons = await Coupon.find().populate("assignedTo", "name email");
    res.json({ success: true, coupons });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching coupons", error: error.message });
  }
};

// ✅ Apply coupon (Client)
// ✅ Apply coupon (Client)
export const applyCoupon = async (req, res) => {
  try {
    const { code, userId, totalAmount } = req.body;

    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });
    if (!coupon) return res.status(404).json({ success: false, message: "Invalid coupon code!" });

    // ⏳ check expiry
    if (new Date(coupon.expiryDate) < new Date()) {
      return res.status(400).json({ success: false, message: "Coupon expired!" });
    }

    // ⏳ check usage limit (only informative here, final increment should be after payment)
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return res.status(400).json({ success: false, message: "Coupon usage limit reached!" });
    }

    // ⏳ check public or assigned
    if (!coupon.isPublic && !coupon.assignedTo.some(u => u.toString() === userId)) {
      return res.status(403).json({ success: false, message: "This coupon is not for you!" });
    }

    // ✅ calculate discount
    let discount = 0;
    if (coupon.discountType === "flat") {
      discount = coupon.discountValue;
    } else if (coupon.discountType === "percent") {
      discount = (totalAmount * coupon.discountValue) / 100;
    }

    discount = Math.min(discount, totalAmount); // prevent negative totals
    discount = Math.round(discount); // avoid decimals

    const finalAmount = totalAmount - discount;

    // 🚫 DO NOT increment usedCount here
    // Do it in verifyPayment (after success)

    res.json({
      success: true,
      message: "Coupon applied successfully",
      discount,
      finalAmount,
      coupon: {
        code: coupon.code,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        expiryDate: coupon.expiryDate,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error applying coupon", error: error.message });
  }
};


// ✅ Deactivate coupon
export const toggleCoupon = async (req, res) => {
  try {
    const { id } = req.params;
    const coupon = await Coupon.findById(id);
    if (!coupon) return res.status(404).json({ success: false, message: "Coupon not found" });

    coupon.isActive = !coupon.isActive;
    await coupon.save();

    res.json({ success: true, message: "Coupon status updated", coupon });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error updating coupon", error: error.message });
  }
};

// ✅ Delete coupon
export const deleteCoupon = async (req, res) => {
  try {
    const { id } = req.params;
    const coupon = await Coupon.findByIdAndDelete(id);

    if (!coupon) {
      return res.status(404).json({ success: false, message: "Coupon not found" });
    }

    res.json({ success: true, message: "Coupon deleted successfully", coupon });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error deleting coupon", error: error.message });
  }
};
