import Affiliate from "../../models/Referel/Afflicate.model.js";
import Referral from "../../models/Referel/ReferralEvent.model.js";
import Payout from "../../models/Referel/Payout.model.js";
import { generateReferralCode } from "../../utils/codeGen.js";
import UserModel from "../../models/UserAuth.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const COOKIE_NAME = process.env.AFFILIATE_COOKIE_NAME || "referral_code";
const COOKIE_AGE = parseInt(process.env.COOKIE_MAX_AGE || "2592000000", 10); // 30d

const JWT_SECRET = process.env.JWT_ACCESS_TOKEN_SECRET || "dfdffsd234tfdh56ysf23xcv";


// ✅ Register Affiliate
export const registerAffiliate = async (req, res) => {
  try {
    const { fullName, email, password, phone, payoutMethod, payoutDetails } = req.body;

    if (!fullName || !email || !password || !phone || !payoutMethod || !payoutDetails) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // Check duplicate
    let user = await UserModel.findOne({ email });
    if (user) return res.status(400).json({ success: false, message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate unique username
    const baseUsername = fullName.split(" ")[0].toLowerCase();
    const username = baseUsername + Math.floor(1000 + Math.random() * 9000);

    // Create user
    user = await UserModel.create({
      firstname: fullName,
      username,               // ✅ now included
      email,
      mobilenumber: phone,
      password: hashedPassword,
      role: "affiliate",      // ✅ valid now
    });

    // Generate affiliate code
    const code = "AFF" + Math.floor(100000 + Math.random() * 900000);

    // Create affiliate profile
    const affiliate = await Affiliate.create({
      userId: user._id,
      code,
      payoutMethod,
      payoutDetails,
      status: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Affiliate registered successfully. Pending approval.",
      affiliate,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


// ✅ Login Affiliate
export const loginAffiliate = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const affiliate = await Affiliate.findOne({ userId: user._id });
    if (!affiliate) return res.status(400).json({ success: false, message: "Not an affiliate" });

    const token = jwt.sign({ id: user._id, role: "affiliate" }, JWT_SECRET, { expiresIn: "7d" });

    res.status(200).json({ success: true, message: "Login successful", token, affiliate });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Get Affiliate Dashboard (protected route)
export const getAffiliateDashboard = async (req, res) => {
  try {
    const affiliate = await Affiliate.findOne({ userId: req.user.id }).populate("userId", "firstname email username");
    if (!affiliate) return res.status(404).json({ success: false, message: "Affiliate not found" });

    res.json({ success: true, affiliate });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// // ✅ Get Stats
// export const getAffiliateStats = async (req, res) => {
//   try {
//     const { id } = req.user; // assuming you’ll add auth middleware
//     const affiliate = await Affiliate.findById(id);
//     if (!affiliate) return res.status(404).json({ success: false, message: "Affiliate not found" });

//     res.json({ success: true, affiliate });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

export const applyAffiliate = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    // prevent re-applying
    const existing = await Affiliate.findOne({ userId });
    if (existing) return res.status(400).json({ success: false, message: "Already applied or affiliate exists." });

    const code = generateReferralCode(userId);
    const affiliate = await Affiliate.create({ userId, code, status: "pending" });
    return res.json({ success: true, data: affiliate });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getMyAffiliate = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const affiliate = await Affiliate.findOne({ userId });
    if (!affiliate) return res.status(404).json({ success: false, message: "No affiliate account found" });
    return res.json({ success: true, data: affiliate });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getAffiliateStats = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const affiliate = await Affiliate.findOne({ userId });
    if (!affiliate) return res.status(404).json({ success: false, message: "No affiliate account found" });

    // fetch last 100 referrals
    const referrals = await Referral.find({ affiliateId: affiliate._id }).sort({ createdAt: -1 }).limit(200);
    return res.json({ success: true, data: { affiliate, referrals } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const requestPayout = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const { amount, method, details } = req.body;
    if (!amount || amount <= 0) return res.status(400).json({ success: false, message: "Invalid amount" });

    const affiliate = await Affiliate.findOne({ userId });
    if (!affiliate) return res.status(404).json({ success: false, message: "No affiliate account found" });
    if (amount > affiliate.commissionEarned) return res.status(400).json({ success: false, message: "Amount exceeds available commission" });

    // create payout record
    const payout = await Payout.create({ affiliateId: affiliate._id, amount, method, details, status: "requested" });

    // mark affiliate payoutRequested true or deduct immediate? We'll mark request and keep balance until admin approves
    affiliate.payoutRequested = true;
    affiliate.payoutHistory.push({ amount, method, details, status: "requested", requestedAt: new Date() });
    await affiliate.save();

    return res.json({ success: true, data: payout });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// public endpoint to track referral clicks (use in front-end links)
export const trackReferralClick = async (req, res) => {
  try {
    const { code } = req.params;
    const affiliate = await Affiliate.findOne({ code, status: "approved" });
    if (!affiliate) {
      // still redirect to homepage or product
      return res.redirect(req.query.redirect || "/");
    }

    // increment clicks and create referral record
    affiliate.totalClicks += 1;
    await affiliate.save();
    await Referral.create({ affiliateId: affiliate._id, type: "click", metadata: { ip: req.ip, ua: req.headers["user-agent"], refQuery: req.query } });

    // set cookie so subsequent signup or purchase from same visitor is attributed
    res.cookie(COOKIE_NAME, code, { maxAge: COOKIE_AGE, httpOnly: false, sameSite: "lax" });

    // redirect user to provided redirect or root
    return res.redirect(req.query.redirect || "/");
  } catch (err) {
    console.error(err);
    return res.redirect(req.query.redirect || "/");
  }
};

/**
 * conversionType: 'signup' or 'sale'
 * For signup: when a new user completes registration and you detect cookie with ref code — call this endpoint to attribute signup
 * For sale: when new order is created, call this endpoint with order amount (server-side ideally)
 */
export const registerConversion = async (req, res) => {
  try {
    const { type, referredUserId, amount } = req.body; // type: 'signup'|'sale'
    // Attempt to get referral code: prefer cookie > body code
    const code = req.cookies?.[process.env.AFFILIATE_COOKIE_NAME || "referral_code"] || req.body.code;
    if (!code) return res.status(400).json({ success: false, message: "No referral code found" });

    const affiliate = await Affiliate.findOne({ code, status: "approved" });
    if (!affiliate) return res.status(404).json({ success: false, message: "Affiliate not found or not approved" });

    if (type === "signup") {
      affiliate.totalSignups += 1;
      const signupReward = Number(process.env.AFFILIATE_SIGNUP_REWARD || 0);
      affiliate.commissionEarned += signupReward;

      await affiliate.save();
      await Referral.create({ affiliateId: affiliate._id, type: "signup", amount: signupReward, referredUserId, metadata: { ip: req.ip } });

      return res.json({ success: true, message: "Signup recorded", commission: signupReward });
    } else if (type === "sale") {
      if (!amount || Number(amount) <= 0) return res.status(400).json({ success: false, message: "Invalid sale amount" });
      const salePercent = Number(process.env.AFFILIATE_SALE_PERCENT || 0);
      const commission = (Number(amount) * salePercent) / 100;

      affiliate.totalSales += Number(amount);
      affiliate.commissionEarned += commission;

      await affiliate.save();
      await Referral.create({ affiliateId: affiliate._id, type: "sale", amount: Number(amount), metadata: { commission } });

      return res.json({ success: true, message: "Sale recorded", commission });
    } else {
      return res.status(400).json({ success: false, message: "Invalid conversion type" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
