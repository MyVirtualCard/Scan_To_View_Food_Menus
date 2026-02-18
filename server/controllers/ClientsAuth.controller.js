import ClientsAuthModel from "../models/ClientsAuth.model.js";
import ShopModel from "../models/Shop.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import crypto from "crypto";
import { v4 as uuidv4 } from "uuid";
import mongoose from "mongoose";
import { resolveShop } from "./ResolveShop.js";
// Helper to generate 6-digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000);


//  const transporter = nodemailer.createTransport({
//   host: "smtp.hostinger.com",
//   port: 465,
//   secure: true,
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASSWORD,
//   },
// });

// export const registerClient = async (req, res) => {
//   try {
//     let { shopUsername } = req.params;
//     const { fullName, phone, email, password } = req.body;
// // Validate input
// if (!fullName || !email || !password) {
//   return res.status(400).json({
//     success: false,
//     message: "Missing required fields",
//   });
// }

// if (password.length < 8) {
//   return res.status(400).json({
//     success: false,
//     message: "Password must be at least 8 characters",
//   });
// }


  
//     // 1. Find shop
// // Find shop
// const shop = await ShopModel.findOne({ shopUsername });
// if (!shop) return res.status(404).json({ success: false });



//     // 2. Check existing client (by email + shopId)
//     const exist = await ClientsAuthModel.findOne({
//       email,
//       shopId: shop._id,
//     });
//     if (exist) {
//       return res.status(400).json({
//         success: false,
//         message: "Client already registered!",
//       });
//     }

//     // 3. Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // 4. Generate OTP
//     const otp = generateOTP();
//     const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiry

//     // 5. Create client (unverified initially)
// // Check if client exists
// let client = await ClientsAuthModel.findOne({
//   email,
//   shopId: shop._id,
// });

// // If exists & verified → block
// if (client && client.isVerified) {
//   return res.status(400).json({
//     success: false,
//     message: "Account already exists",
//   });
// }

// // If exists but not verified → update OTP
// if (client && !client.isVerified) {
//   client.otp = generateOTP();
//   client.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
//   await client.save();
// } else {
//   const hashedPassword = await bcrypt.hash(password, 10);

//   client = new ClientsAuthModel({
//     shopId: shop._id,
//     shopUsername: shop.shopUsername,
//     fullName,
//     phone,
//     email,
//     password: hashedPassword,
//     otp: generateOTP(),
//     otpExpiry: new Date(Date.now() + 10 * 60 * 1000),
//     isVerified: false,
//   });

//   await client.save();
// }

//     // 6. Send OTP via email
//     const transporter = nodemailer.createTransport({
//       host: "smtp.hostinger.com",
//       port: 465,
//       secure: true,
//       auth: {
//         user: process.env.SMTP_USER,
//         pass: process.env.SMTP_PASSWORD,
//       },
//     });

//     await transporter.sendMail({
//       from: "noreply@aristostechindia.com",
//       to: client.email,
//       subject: `🔐 Verify your email - ${shop.shopName}`,
//       html: `
//        <div style="
//   font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
//   max-width: 600px;
//   margin: 0 auto;
//   padding: 24px;
//   background-color: #ffffff;
//   border-radius: 8px;
//   border: 1px solid #e5e7eb;
// ">

//   <!-- Header -->
//   <div style="text-align: center; margin-bottom: 24px;">
//     <h2 style="color: #2563EB; margin: 0;">
//       ${shop.shopName}
//     </h2>
//     <p style="margin: 4px 0 0; color: #6B7280; font-size: 14px;">
//       Secure Account Verification
//     </p>
//   </div>

//   <!-- Body -->
//   <p style="font-size: 15px; color: #111827;">
//     Hello <strong>${client.fullName}</strong>,
//   </p>

//   <p style="font-size: 15px; color: #111827;">
//     Thank you for creating an account with <strong>${shop.shopName}</strong>.
//     To complete your registration, please verify your email address using the one-time password (OTP) below.
//   </p>

//   <!-- OTP Box -->
//   <div style="
//     margin: 32px 0;
//     padding: 16px;
//     text-align: center;
//     background-color: #F3F4F6;
//     border-radius: 6px;
//   ">
//     <span style="
//       display: block;
//       font-size: 28px;
//       font-weight: 700;
//       letter-spacing: 6px;
//       color: #111827;
//     ">
//       ${otp}
//     </span>
//   </div>

//   <p style="text-align: center; color: #6B7280; font-size: 14px;">
//     This OTP is valid for <strong>90 seconds</strong>.
//   </p>

//   <!-- Security Notice -->
//   <p style="font-size: 14px; color: #374151; margin-top: 24px;">
//     For your security, please do not share this OTP with anyone.
//     Our team will never ask you for this code.
//   </p>

//   <p style="font-size: 14px; color: #374151;">
//     If you did not initiate this request, you can safely ignore this email.
//   </p>

//   <!-- Footer -->
//   <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 24px 0;" />

//   <p style="font-size: 12px; color: #9CA3AF; text-align: center;">
//     © ${new Date().getFullYear()} ${shop.shopName}. All rights reserved.
//   </p>
// </div>

//       `,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Client registered! Please verify OTP sent to your email.",
//       clientId: client._id,
//     });
//   } catch (error) {
//     console.error("Client Register Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// };

// 1️⃣ Request OTP for Reset Password
const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 465,
  secure: true, // true for 465
  pool: true,   // reuse connections
  maxConnections: 5,
  maxMessages: 100,
  connectionTimeout: 60000,
  greetingTimeout: 60000,
  socketTimeout: 60000,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

// export const registerClient = async (req, res) => {
//   try {
//     const { shopUsername } = req.params;

//     const shop = await resolveShop(req);
// console.log(shop)
//     if (!shop) {
//       return res.status(404).json({
//         success: false,
//         message: "Shop not found",
//       });
//     }

//     let { fullName, phone, email, password } = req.body;

//     /* ------------ VALIDATION ------------ */

//     if (!fullName || !email || !password)
//       return res.status(400).json({ success: false, message: "Missing fields" });

//     if (password.length < 8)
//       return res.status(400).json({ success: false, message: "Weak password" });

//     email = email.toLowerCase().trim();

//     /* ------------ FIND SHOP ------------ */

//     const shopData = await ShopModel.findOne({ shopUsername }).select("_id shopName");
//     if (!shopData)
//       return res.status(404).json({ success: false, message: "Shop not found" });

//     /* ------------ CHECK EXISTING ------------ */

//     const existing = await ClientsAuthModel.findOne({
//       email,
//       shopId: shopData._id,
//       isVerified: true,
//     });

//     if (existing)
//       return res.status(400).json({
//         success: false,
//         message: "Account already exists",
//       });

//     /* ------------ PREPARE AUTH ------------ */

//     const rawOtp = crypto.randomInt(100000, 999999).toString();

//     /* ------------ SEND EMAIL FIRST ------------ */

//     await transporter.sendMail({
//       from: `"${shopData.shopName}" <${process.env.SMTP_USER}>`,
//       to: email,
//       subject: `🔐 Verify your email - ${shopData.shopName}`,
//       html: `
//             <div style="
//   font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
//   max-width: 600px;
//   margin: 0 auto;
//   padding: 24px;
//   background-color: #ffffff;
//   border-radius: 8px;
//   border: 1px solid #e5e7eb;
// ">

//   <!-- Header -->
//   <div style="text-align: center; margin-bottom: 24px;">
//     <h2 style="color: #2563EB; margin: 0;">
//       ${shopData.shopName}
//     </h2>
//     <p style="margin: 4px 0 0; color: #6B7280; font-size: 14px;">
//       Secure Account Verification
//     </p>
//   </div>

//   <!-- Body -->
//   <p style="font-size: 15px; color: #111827;">
//     Hello <strong>${fullName}</strong>,
//   </p>

//   <p style="font-size: 15px; color: #111827;">
//     Thank you for creating an account with <strong>${shopData.shopName}</strong>.
//     To complete your registration, please verify your email address using the one-time password (OTP) below.
//   </p>

//   <!-- OTP Box -->
//   <div style="
//     margin: 32px 0;
//     padding: 16px;
//     text-align: center;
//     background-color: #F3F4F6;
//     border-radius: 6px;
//   ">
//     <span style="
//       display: block;
//       font-size: 28px;
//       font-weight: 700;
//       letter-spacing: 6px;
//       color: #111827;
//     ">
//       ${rawOtp}
//     </span>
//   </div>

//   <p style="text-align: center; color: #6B7280; font-size: 14px;">
//     This OTP is valid for <strong>90 seconds</strong>.
//   </p>

//   <!-- Security Notice -->
//   <p style="font-size: 14px; color: #374151; margin-top: 24px;">
//     For your security, please do not share this OTP with anyone.
//     Our team will never ask you for this code.
//   </p>

//   <p style="font-size: 14px; color: #374151;">
//     If you did not initiate this request, you can safely ignore this email.
//   </p>

//   <!-- Footer -->
//   <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 24px 0;" />

//   <p style="font-size: 12px; color: #9CA3AF; text-align: center;">
//     © ${new Date().getFullYear()} ${shopData.shopName}. All rights reserved.
//   </p>
// </div>
//       `,
//     });


//     /* ------------ IF MAIL SUCCESS → SAVE ------------ */

//     const hashedPassword = await bcrypt.hash(password, 12);
//     const hashedOtp = await bcrypt.hash(rawOtp, 8);

//     const otpExpiry = new Date(Date.now() + 90 * 1000);

//     let client = await ClientsAuthModel.findOne({
//       email,
//       shopId: shopData._id,
//     });

//     if (client) {
//       client.fullName = fullName;
//       client.phone = phone;
//       client.password = hashedPassword;
//       client.otp = hashedOtp;
//       client.otpExpiry = otpExpiry;
//       client.isVerified = false;
//     } else {
//       client = new ClientsAuthModel({
//         shopId: shopData._id,
//         fullName,
//         phone,
//         email,
//         password: hashedPassword,
//         otp: hashedOtp,
//         otpExpiry,
//         isVerified: false,
//       });
//     }

//     await client.save();

//     return res.status(201).json({
//       success: true,
//       message: "OTP sent successfully",
//       clientId: client._id,
//     });

//   } catch (error) {
//     console.error("Register Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Unable to send verification email. Try again.",
//     });
//   }
// };
export const registerClient = async (req, res) => {
  try {
    /* ------------ RESOLVE SHOP (username OR custom domain) ------------ */

    const shop = await resolveShop(req);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    let { fullName, phone, email, password } = req.body;

    /* ------------ VALIDATION ------------ */

    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Missing fields",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    email = email.toLowerCase().trim();

    /* ------------ CHECK EXISTING VERIFIED USER ------------ */

    const existing = await ClientsAuthModel.findOne({
      shopId: shop._id,
      email,
      isVerified: true,
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Account already exists",
      });
    }

    /* ------------ GENERATE OTP ------------ */

    const rawOtp = crypto.randomInt(100000, 999999).toString();

    /* ------------ SEND EMAIL FIRST ------------ */

    await transporter.sendMail({
      from: `"${shop.shopName}" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Verify your email - ${shop.shopName}`,
       html: `
            <div style="
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
  max-width: 600px;
  margin: 0 auto;
  padding: 24px;
  background-color: #ffffff;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
">

  <!-- Header -->
  <div style="text-align: center; margin-bottom: 24px;">
    <h2 style="color: #2563EB; margin: 0;">
      ${shop.shopName}
    </h2>
    <p style="margin: 4px 0 0; color: #6B7280; font-size: 14px;">
      Secure Account Verification
    </p>
  </div>

  <!-- Body -->
  <p style="font-size: 15px; color: #111827;">
    Hello <strong>${fullName}</strong>,
  </p>

  <p style="font-size: 15px; color: #111827;">
    Thank you for creating an account with <strong>${shop.shopName}</strong>.
    To complete your registration, please verify your email address using the one-time password (OTP) below.
  </p>

  <!-- OTP Box -->
  <div style="
    margin: 32px 0;
    padding: 16px;
    text-align: center;
    background-color: #F3F4F6;
    border-radius: 6px;
  ">
    <span style="
      display: block;
      font-size: 28px;
      font-weight: 700;
      letter-spacing: 6px;
      color: #111827;
    ">
      ${rawOtp}
    </span>
  </div>

  <p style="text-align: center; color: #6B7280; font-size: 14px;">
    This OTP is valid for <strong>90 seconds</strong>.
  </p>

  <!-- Security Notice -->
  <p style="font-size: 14px; color: #374151; margin-top: 24px;">
    For your security, please do not share this OTP with anyone.
    Our team will never ask you for this code.
  </p>

  <p style="font-size: 14px; color: #374151;">
    If you did not initiate this request, you can safely ignore this email.
  </p>

  <!-- Footer -->
  <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 24px 0;" />

  <p style="font-size: 12px; color: #9CA3AF; text-align: center;">
    © ${new Date().getFullYear()} ${shop.shopName}. All rights reserved.
  </p>
</div>
      `,
    });

    /* ------------ SAVE / UPDATE CLIENT ------------ */

    const hashedPassword = await bcrypt.hash(password, 12);
    const hashedOtp = await bcrypt.hash(rawOtp, 8);

    const otpExpiry = new Date(Date.now() + 90 * 1000);

    let client = await ClientsAuthModel.findOne({
      shopId: shop._id,
      email,
    });

    if (client) {
      client.fullName = fullName;
      client.phone = phone;
      client.password = hashedPassword;
      client.otp = hashedOtp;
      client.otpExpiry = otpExpiry;
      client.isVerified = false;
    } else {
      client = new ClientsAuthModel({
        shopId: shop._id,
        fullName,
        phone,
        email,
        password: hashedPassword,
        otp: hashedOtp,
        otpExpiry,
        isVerified: false,
      });
    }

    await client.save();

    return res.status(201).json({
      success: true,
      message: "OTP sent successfully",
      clientId: client._id,
    });

  } catch (error) {
    console.error("Register Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to send verification email. Try again.",
    });
  }
};

export const verifyClientOtp = async (req, res) => {
  try {
    const { clientId, otp } = req.body;

    if (!clientId || !otp)
      return res.status(400).json({
        success: false,
        message: "ClientId and OTP required",
      });

    // Fetch with otp field explicitly
    const client = await ClientsAuthModel.findById(clientId).select("+otp");

    if (!client)
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });

    if (!client.otp || !client.otpExpiry)
      return res.status(400).json({
        success: false,
        message: "No active OTP found",
      });

    if (client.otpExpiry < new Date())
      return res.status(400).json({
        success: false,
        message: "OTP expired",
      });

    // 🔐 Compare hashed OTP
    const isMatch = await bcrypt.compare(otp, client.otp);

    if (!isMatch)
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });

    /* ------------ OTP VERIFIED ------------ */

    client.isVerified = true;
    client.otp = null;
    client.otpExpiry = null;

    await client.save();

    /* ------------ GENERATE TOKEN ------------ */

    const token = jwt.sign(
      {
        clientId: client._id,
        shopId: client.shopId,
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("clientToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      success: true,
      message: "Email verified & logged in",
      client: {
        _id: client._id,
        fullName: client.fullName,
        email: client.email,
        phone: client.phone,
        shopId: client.shopId,
      },
    });

  } catch (error) {
    console.error("Verify OTP Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getClientFullData = async (req, res) => {
  try {
    if (!req.clientId)
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });

    const client = await ClientsAuthModel.findOne({
      _id: req.clientId,
      isDeleted: false,
    })
      .populate("shopId", "shopName shopUsername")
      .select(
        "-password -otp -otpExpiry -failedLoginAttempts -lockUntil -__v"
      );

    if (!client)
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });

    return res.json({
      success: true,
      client,
    });

  } catch (error) {
    console.error("Get Client Full Data Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const resetPasswordRequest = async (req, res) => {
  try {
    const { shopUsername } = req.params;
    const { email } = req.body;

    if (!email) {
      return res
        .status(400)
        .json({ success: false, message: "Email is required" });
    }

    const shop = await ShopModel.findOne({ shopUsername });
    if (!shop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });
    }

    const client = await ClientsAuthModel.findOne({
      email: email.toLowerCase(),
      shopId: shop._id,
    });

    if (!client) {
      return res
        .status(404)
        .json({ success: false, message: "Client not found" });
    }

    const otp = generateOTP();
    client.otp = otp;
    client.otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min
    await client.save();

    await transporter.sendMail({
      from: `"${shop.shopName}" <noreply@aristostechindia.com>`,
      to: client.email,
      subject: `Reset your password – ${shop.shopName}`,
      html: `
        <div style="
          font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;
          max-width:600px;margin:0 auto;padding:24px;
          background:#ffffff;border-radius:8px;border:1px solid #e5e7eb;
        ">
          <h2 style="color:#2563EB;margin-top:0;">
            Reset your password
          </h2>

          <p>Hello <strong>${client.fullName}</strong>,</p>

          <p>
            Use the one-time password (OTP) below to reset your password for
            <strong>${shop.shopName}</strong>.
          </p>

          <div style="margin:28px 0;padding:16px;text-align:center;
                      background:#f3f4f6;border-radius:6px;">
            <span style="font-size:28px;font-weight:700;letter-spacing:6px;">
              ${otp}
            </span>
          </div>

          <p style="text-align:center;color:#6B7280;">
            This code expires in <strong>10 minutes</strong>.
          </p>

          <p style="font-size:14px;color:#374151;">
            If you didn’t request this, you can safely ignore this email.
          </p>

          <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0;" />
          <p style="font-size:12px;color:#9CA3AF;text-align:center;">
            This is an automated message. Please do not reply.
          </p>
        </div>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "OTP sent to your email",
      clientId: client._id,
    });
  } catch (err) {
    console.error("❌ Reset Password Request Error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error" });
  }
};


// 2️⃣ Create New Password
export const createNewPassword = async (req, res) => {
  try {
    const { clientId, otp, newPassword } = req.body;

    if (!clientId || !otp || !newPassword)
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });

    const client = await ClientsAuthModel.findById(clientId);
    if (!client)
      return res
        .status(404)
        .json({ success: false, message: "Client not found" });

    // ✅ Compare OTP as string and trim spaces
    if (client.otp !== otp.trim())
      return res.status(400).json({ success: false, message: "Invalid OTP" });

    // Check OTP expiry
    if (client.otpExpiry < new Date())
      return res.status(400).json({ success: false, message: "OTP expired" });

    // Hash new password
    client.password = await bcrypt.hash(newPassword, 10);

    // Reset OTP fields
    client.otp = null;
    client.otpExpiry = null;
    client.isVerified = true;

    await client.save();

    res
      .status(200)
      .json({ success: true, message: "Password updated successfully" });
  } catch (err) {
    console.error("Create New Password Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// export const verifyClientOtp = async (req, res) => {
//   try {
//     const { clientId, otp } = req.body;

//     if (!clientId || !otp) {
//       return res
//         .status(400)
//         .json({ success: false, message: "ClientId and OTP required" });
//     }

//     const client = await ClientsAuthModel.findById(clientId);
//     if (!client) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Client not found" });
//     }

//     if (!client.otp || !client.otpExpiry) {
//       return res
//         .status(400)
//         .json({ success: false, message: "No active OTP found" });
//     }

//     if (client.otpExpiry < new Date()) {
//       return res
//         .status(400)
//         .json({ success: false, message: "OTP expired" });
//     }

//     if (String(client.otp) !== String(otp)) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid OTP" });
//     }

//     // ✅ Handle OTP purpose
//     if (client.otpPurpose === "verify_account") {
//       client.isVerified = true;
//     }

//     // ✅ Clear OTP
//     client.otp = null;
//     client.otpExpiry = null;
//     client.otpPurpose = null;
//     await client.save();

//     // ✅ Only login if verifying account
//     if (client.isVerified) {
//       const token = jwt.sign(
//         {
//           clientId: client._id,
//           shopId: client.shopId,
//           shopUsername: client.shopUsername,
//         },
//         process.env.JWT_ACCESS_TOKEN_SECRET,
//         { expiresIn: "7d" }
//       );

//       res.cookie("clientToken", token, {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === "production",
//         sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
//         maxAge: 7 * 24 * 60 * 60 * 1000,
//       });

//       return res.json({
//         success: true,
//         message: "Email verified & logged in",
//         client,
//         purpose: "verify_account",
//       });
//     }

//     // ✅ For password reset → just verify OTP
//     return res.json({
//       success: true,
//       message: "OTP verified",
//       purpose: "reset_password",
//       clientId: client._id,
//       client: {
//         _id: client._id,
//         name: client.name,
//         email: client.email,
//         phone: client.phone,
//       },
//     });
//   } catch (error) {
//     console.error("Verify OTP Error:", error);
//     return res
//       .status(500)
//       .json({ success: false, message: "Server error" });
//   }
// };

// ✅ Resend OTP



export const resendClientOtp = async (req, res) => {
  try {
    const { clientId, email } = req.body;

    if (!clientId && !email) {
      return res.status(400).json({
        success: false,
        message: "Client ID or email is required",
      });
    }

    // 🔍 Find client (priority: clientId > email)
    const client = clientId
      ? await ClientsAuthModel.findById(clientId)
      : await ClientsAuthModel.findOne({ email });

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });
    }

    if (client.isVerified) {
      return res.status(400).json({
        success: false,
        message: "Client already verified",
      });
    }

    // 🔐 Generate OTP (90 seconds)
    const otp = Math.floor(100000 + Math.random() * 900000);
    const otpExpiry = new Date(Date.now() + 90 * 1000);

    client.otp = otp;
    client.otpExpiry = otpExpiry;
    await client.save();

    // ✉️ Send email (use shared transporter in real prod)
    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"${process.env.APP_NAME}" <noreply@aristostechindia.com>`,
      to: client.email,
      subject: "Verify your email – OTP",
      html: `
        <div style="
          font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;
          max-width:600px;margin:0 auto;padding:24px;background:#ffffff;
          border-radius:8px;border:1px solid #e5e7eb;
        ">
          <h2 style="color:#2563EB;margin-top:0;">Verify your email address</h2>

          <p style="font-size:15px;color:#111827;">
            Hello <strong>${client.fullName}</strong>,
          </p>

          <p style="font-size:15px;color:#111827;">
            We received a request to resend your verification code.
          </p>

          <div style="margin:28px 0;padding:16px;text-align:center;
                      background:#f3f4f6;border-radius:6px;">
            <span style="font-size:28px;font-weight:700;letter-spacing:6px;">
              ${otp}
            </span>
          </div>

          <p style="text-align:center;color:#6B7280;font-size:14px;">
            This code will expire in <strong>90 seconds</strong>.
          </p>

          <p style="font-size:14px;color:#374151;margin-top:24px;">
            Do not share this code with anyone. Our team will never ask for it.
          </p>

          <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0;" />
          <p style="font-size:12px;color:#9CA3AF;text-align:center;">
            This is an automated message. Please do not reply.
          </p>
        </div>
      `,
    });

    return res.json({
      success: true,
      message: "OTP resent successfully",
      clientId: client._id, // useful for frontend
    });
  } catch (error) {
    console.error("❌ Resend OTP Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


// ✅ Get specific client (after login)
export const getClientDetails = async (req, res) => {
  try {
    const { clientId } = req.params;

    const client = await ClientsAuthModel.findById({ _id: clientId }).select(
      "-password -otp -otpExpiry"
    ); // hide sensitive fields

    if (!client) {
      return res
        .status(404)
        .json({ success: false, message: "Client not found!" });
    }

    res.json({ success: true, client });
  } catch (error) {
    console.error("Get Client Details Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
// ✅ Client Login (only if verified)
// export const loginClient = async (req, res) => {
//   try {
//     let { shopUsername } = req.params;
//     const { email, password } = req.body;
//     console.log(req.body);

//     // 1. Find shop
//     const shop = await ShopModel.findOne({ shopUsername });
//     if (!shop)
//       return res
//         .status(404)
//         .json({ success: false, message: "Shop not found!" });

//     // 2. Find client
//     const client = await ClientsAuthModel.findOne({
//       email: req.body.identifier,
//     });
//     if (!client)
//       return res
//         .status(400)
//         .json({ success: false, message: "User Not Found!" });

//     // ✅ Must be verified first
//     if (!client.isVerified) {
//       return res
//         .status(403)
//         .json({
//           success: false,
//           message: "Please verify your email before login!",
//         });
//     }

//     // 3. Compare password
//     const isMatch = await bcrypt.compare(password, client.password);
//     if (!isMatch)
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid password!" });

//     // 4. Generate JWT
//     const token = jwt.sign(
//       {
//         clientId: client._id,
//         shopId: shop._id,
//         shopUsername: shop.shopUsername,
//       },
//       process.env.JWT_ACCESS_TOKEN_SECRET,
//       { expiresIn: "7d" }
//     );

//     res.cookie("clientToken", token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       maxAge: 30 * 24 * 60 * 60 * 1000,
//       sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
//     });

//     res.json({
//       success: true,
//       message: "Login successful!",
//       client: {
//         _id: client._id,
//         name: client.name,
//         email: client.email,
//         phone: client.phone,
//       },
//     });
//   } catch (error) {
//     console.error("Client Login Error:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };
export const loginClient = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        message: "Missing credentials",
      });
    }

    /* ------------ RESOLVE SHOP ------------ */

    const shop = await resolveShop(req);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    const normalizedIdentifier = identifier.trim().toLowerCase();

    /* ------------ FIND CLIENT (EMAIL OR PHONE) ------------ */

    const client = await ClientsAuthModel.findOne({
      shopId: shop._id, // 🔥 CRITICAL
      $or: [
        { email: normalizedIdentifier },
        { phone: normalizedIdentifier },
      ],
    });

    if (!client) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    if (!client.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before login",
      });
    }

    /* ------------ PASSWORD CHECK ------------ */

    const isMatch = await bcrypt.compare(password, client.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }

    /* ------------ GENERATE TOKEN ------------ */

    const token = jwt.sign(
      {
        clientId: client._id,
        shopId: shop._id,
        shopUsername: shop.shopUsername,
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("clientToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      success: true,
      message: "Login successful",
      client: {
        _id: client._id,
        fullName: client.fullName,
        email: client.email,
        phone: client.phone,
      },
    });

  } catch (error) {
    console.error("Client Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


// ✅ Get all clients by shop (for shop owner)
export const getClientsByShop = async (req, res) => {
  try {
    const { shopUsername } = req.params;
    const shop = await ShopModel.findOne({ shopUsername });
    if (!shop)
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });

    const clients = await ClientsAuthModel.find({ shopId: shop._id }).select(
      "-password -otp -otpExpiry"
    );
    res.json({ success: true, clients });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// export const addToWishlist = async (req, res) => {
//   try {
// const clientId = req.clientId;
//     const { productId, variantId } = req.body;

//     if (!productId) {
//       return res.status(400).json({
//         success: false,
//         message: "Product ID is required",
//       });
//     }

//     const client = await ClientsAuthModel.findById(clientId);

//     if (!client) {
//       return res.status(404).json({
//         success: false,
//         message: "Client not found",
//       });
//     }

//     const exists = client?.wishlist?.find(
//       (item) =>
//         item.productId.toString() === productId &&
//         (item.variantId?.toString() || null) === (variantId || null)
//     );

//     if (exists) {
//       return res.status(200).json({
//         success: true,
//         message: "Already in wishlist",
//       });
//     }

//     client.wishlist.push({
//       productId,
//       variantId: variantId || null,
//     });

//     await client.save();

//     res.status(200).json({
//       success: true,
//       message: "Added to wishlist",
//       wishlistCount: client.wishlist.length,
//     });
//   } catch (error) {
//     console.error("Add Wishlist Error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

export const addToWishlist = async (req, res) => {
  try {
    const clientId = req.clientId;
    const { productId, variantId } = req.body;

    // Validate productId
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    // Strict variant validation
    let finalVariantId = null;

    if (variantId) {
      if (!mongoose.Types.ObjectId.isValid(variantId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid variant ID format",
        });
      }
      finalVariantId = new mongoose.Types.ObjectId(variantId);
    }

    const client = await ClientsAuthModel.findById(clientId);

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });
    }

    const alreadyExists = client.wishlist.some((item) => {
      return (
        item.productId.toString() === productId &&
        (item.variantId?.toString() || null) ===
          (finalVariantId?.toString() || null)
      );
    });

    if (alreadyExists) {
      return res.status(200).json({
        success: true,
        message: "Already in wishlist",
        wishlistCount: client.wishlist.length,
      });
    }

    client.wishlist.push({
      productId: new mongoose.Types.ObjectId(productId),
      variantId: finalVariantId,
    });

    await client.save();

    return res.status(200).json({
      success: true,
      message: "Added to wishlist",
      wishlistCount: client.wishlist.length,
    });

  } catch (error) {
    console.error("Add Wishlist Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const removeFromWishlist = async (req, res) => {
  try {
  const clientId = req.clientId;
    const { productId, variantId } = req.body;

    const client = await ClientsAuthModel.findById(clientId);

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });
    }

    client.wishlist = client.wishlist.filter(
      (item) =>
        !(
          item.productId.toString() === productId &&
          (item.variantId?.toString() || null) === (variantId || null)
        )
    );

    await client.save();

    res.status(200).json({
      success: true,
      message: "Removed from wishlist",
      wishlistCount: client.wishlist.length,
    });
  } catch (error) {
    console.error("Remove Wishlist Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getWishlist = async (req, res) => {
  try {
  const clientId = req.clientId;

    const client = await ClientsAuthModel.findById(clientId)
      .populate("wishlist.productId");

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });
    }

    res.status(200).json({
      success: true,
      wishlist: client.wishlist,
    });
  } catch (error) {
    console.error("Get Wishlist Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};





// export const createGuestClient = async (req, res) => {
//   try {
//     const { shopId, email, phone, fullName,addresses} = req.body;

//     let client;

//     // 1️⃣ Check if a client with this email already exists
//     if (email) {
//       client = await ClientsAuthModel.findOne({ email });

//       if (client) {
//         // ✅ Email exists → treat as "auto login"
//         const token = jwt.sign(
//           {
//             clientId: client._id,
//             shopId: client.shopId,
//             isGuest: client.isGuest,
//             email: client.email,
//             phone: client.phone,
//             fullName: client.fullName,
          
//           },
//           process.env.JWT_ACCESS_TOKEN_SECRET,
//           { expiresIn: "7d" }
//         );

//         res.cookie("clientToken", token, {
//           httpOnly: true,
//           secure: process.env.NODE_ENV === "production",
//           maxAge: 30 * 24 * 60 * 60 * 1000,
//           sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
//         });

//         return res.json({
//           success: true,
//           message: "Existing client logged in",
//           client,
//           token,
//         });
//       }
//     }

//     // 2️⃣ If no existing client → create new guest
//     client = await ClientsAuthModel.create({
//       shopId,
//       email,
//       phone,
//       fullName,
//  addresses,
//       isGuest: true,
//       isVerified: true,
//     });

//     // 🔑 Generate JWT for new guest
//     const token = jwt.sign(
//       {
//         clientId: client._id,
//         shopId: client.shopId,
//         isGuest: client.isGuest,
//         email: client.email,
//         phone: client.phone,
//         fullName: client.fullName,
      
//       },
//       process.env.JWT_ACCESS_TOKEN_SECRET,
//       { expiresIn: "7d" }
//     );

//     // 💾 Set cookies
//     res.cookie("guestId", client._id.toString(), {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
//       maxAge: 30 * 24 * 60 * 60 * 1000,
//     });

//     res.cookie("clientToken", token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       maxAge: 30 * 24 * 60 * 60 * 1000,
//       sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
//     });

//     res.json({
//       success: true,
//       message: "Guest client created and linked",
//       client,
//       token,
//     });
//   } catch (err) {
//     console.error("❌ Error creating guest client:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// POST /api/clients/login
export const createGuestClient = async (req, res) => {
  try {
    const { shopId, email, phone, fullName, addresses } = req.body;

    if (!shopId || !fullName || !phone) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    let client = null;

    if (email) {
      client = await ClientsAuthModel.findOne({
        email,
        shopId,
      });

      if (client && !client.isGuest) {
        return res.status(400).json({
          success: false,
          message: "Account already exists. Please login.",
        });
      }
    }

    if (!client) {
      client = await ClientsAuthModel.create({
        shopId,
        email,
        phone,
        fullName,
        addresses,
        isGuest: true,
        isVerified: true,
      });
    }

    const token = jwt.sign(
      {
        clientId: client._id,
        shopId: client.shopId,
        isGuest: true,
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("clientToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      client,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const loginGuestClient = async (req, res) => {
  try {
    const { identifier } = req.body; // can be email or phone

    if (!identifier) {
      return res.status(400).json({ success: false, message: "Email or phone required" });
    }

    // find by email OR phone
    const client = await ClientsAuthModel.findOne({
      $or: [{ email: identifier }, { phone: identifier }]
    });

    if (!client) {
      return res.status(404).json({ success: false, message: "Client not found" });
    }

    // generate JWT or OTP flow
    const token = jwt.sign(
      { clientId: client._id, shopId: client.shopId, email: client.email, phone: client.phone },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("clientToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    res.json({ success: true, message: "Login successful", client, token });

  } catch (err) {
    console.error("❌ Guest login error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/clients/set-password
export const setGuestPassword = async (req, res) => {
  try {
    const { clientId, password } = req.body;

    if (!clientId || !password) {
      return res.status(400).json({ success: false, message: "Client ID and password are required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const client = await ClientsAuthModel.findByIdAndUpdate(
      clientId,
      { password, isGuest: false },
      { new: true }
    );

    res.json({ success: true, message: "Password set successfully", client });

  } catch (err) {
    console.error("❌ Set password error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// export const getClientMe = async (req, res) => {
//   try {
//     const client = await ClientsAuthModel.findById(req.clientId).select(
//       "name email phone fullName line1 line2 city pincode  isVerified"
//     );
// console.log(client)
//     if (!client)
//       return res
//         .status(404)
//         .json({ success: false, message: "User not found!" });

//     res.json({ success: true, client });
//   } catch (error) {
//     console.error("Get Client Error:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };
export const getClientMe = async (req, res) => {
  try {
    if (!req.clientId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const client = await ClientsAuthModel.findOne({
      _id: req.clientId,
      isDeleted: false,
    }).select(
      "_id fullName email phone isVerified shopId addresses createdAt"
    );
console.log(client)
    if (!client) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.json({
      success: true,
      client,
    });

  } catch (error) {
    console.error("Get Client Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getAllClients = async (req, res) => {
  try {
    const clients = await ClientsAuthModel.find({})

    if (!clients)
      return res
        .status(404)
        .json({ success: false, message: "Clients not found!" });

    res.json({ success: true, clients });
  } catch (error) {
    console.error("Get All Clients Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
// ✏️ Edit Client Auth Details
export const editClientAuthDetails = async (req, res) => {
  try {
    const clientId = req.user?.clientId || req.body.clientId; 
    // req.user should come from JWT middleware
    if (!clientId) {
      return res.status(400).json({ success: false, message: "Client ID missing" });
    }

    const {
      email,
      phone,
      fullName,
      line1,
      line2,
      city,
      pincode,
    } = req.body;

    // 🔄 Update allowed fields
    const updatedClient = await ClientsAuthModel.findByIdAndUpdate(
      clientId,
      {
        ...(email && { email }),
        ...(phone && { phone }),
        ...(fullName && { fullName }),
        ...(line1 && { line1 }),
        ...(line2 && { line2 }),
        ...(city && { city }),
        ...(pincode && { pincode }),
      },
      { new: true } // return updated doc
    );

    if (!updatedClient) {
      return res.status(404).json({ success: false, message: "Client not found" });
    }

    // 🔑 Refresh JWT with new details
    const token = jwt.sign(
      {
        clientId: updatedClient._id,
        shopId: updatedClient.shopId,
        isGuest: updatedClient.isGuest,
        email: updatedClient.email,
        phone: updatedClient.phone,
        fullName: updatedClient.fullName,
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    // 🍪 Reset cookie
    res.cookie("clientToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    res.json({
      success: true,
      message: "Client details updated successfully",
      client: updatedClient,
      token,
    });
  } catch (err) {
    console.error("❌ Error updating client details:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Get client by email (login if exists)
export const getClientByEmail = async (req, res) => {
  try {
    const { email } = req.params;

    if (!email) {
      return res
        .status(400)
        .json({ success: false, message: "Email is required!" });
    }

    // 🔍 Search client by email
    const client = await ClientsAuthModel.findOne({ email }).select(
      "name email phone fullName line1 line2 city pincode isVerified shopId shopUsername"
    );

    if (!client) {
      return res
        .status(404)
        .json({ success: false, message: "User not found!" });
    }

    // 🔑 Generate JWT token
    const token = jwt.sign(
      {
        clientId: client._id,
        shopId: client.shopId,
        shopUsername: client.shopUsername,
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    // 💾 Save token in cookie
    res.cookie("clientToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    // ✅ Return client data + optional token in response
    res.json({ success: true, client, token });
  } catch (error) {
    console.error("Get Client by Email Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Logout client
export const logoutClient = async (req, res) => {
  try {
    res.clearCookie("clientToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    res.clearCookie("guestId", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" });

    res.status(200).json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
