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
// 1️⃣ Request OTP for Reset Password
const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 465,
  secure: true, // true for 465
  pool: true, // reuse connections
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
//     /* ------------ RESOLVE SHOP ------------ */
//     const shop = await resolveShop(req);

//     if (!shop) {
//       return res.status(404).json({
//         success: false,
//         message: "Shop not found!",
//       });
//     }

//     let { fullName, phone, email, password } = req.body;

//     /* ------------ VALIDATION ------------ */
//     if (!fullName || !email || !phone || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields are required!",
//       });
//     }

//     if (fullName.trim().length < 3) {
//       return res.status(400).json({
//         success: false,
//         message: "FullName too short!",
//       });
//     }

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid email format!",
//       });
//     }

//     email = email.toLowerCase().trim();

//     /* ------------ CHECK EXISTING VERIFIED USER ------------ */
//     const existing = await ClientsAuthModel.findOne({
//       shopId: shop._id,
//       email,
//       isVerified: true,
//     });

//     if (existing) {
//       return res.status(400).json({
//         success: false,
//         message: "Account already exists",
//       });
//     }

//     /* ------------ FIND OR CREATE CLIENT ------------ */
//     let client = await ClientsAuthModel.findOne({
//       shopId: shop._id,
//       email,
//     });

//     /* ------------ RESEND CONTROL (IMPORTANT) ------------ */
//     if (client?.otpLastSentAt) {
//       const diff = Date.now() - new Date(client.otpLastSentAt).getTime();

//       if (diff < 60 * 1000) {
//         return res.status(429).json({
//           success: false,
//           message: "Please wait before requesting another OTP",
//         });
//       }
//     }

//     /* ------------ GENERATE OTP ------------ */
//     const rawOtp = crypto.randomInt(100000, 999999).toString();
//     const hashedOtp = await bcrypt.hash(rawOtp, 8);

//     const otpExpiry = new Date(Date.now() + 120 * 1000);

//     /* ------------ PREPARE CLIENT DATA ------------ */
//     if (client) {
//       client.fullName = fullName;
//       client.phone = phone;
//       client.otp = hashedOtp;
//       client.otpExpiry = otpExpiry;
//       client.otpAttempts = 0;
//       client.otpLastSentAt = new Date();
//       client.isVerified = false;
//     } else {
//       client = new ClientsAuthModel({
//         shopId: shop._id,
//         fullName,
//         phone,
//         email,
//         password: await bcrypt.hash(password, 8),
//         otp: hashedOtp,
//         otpExpiry,
//         otpAttempts: 0,
//         otpLastSentAt: new Date(),
//         isVerified: false,
//       });
//     }

//     /* ------------ SAVE FIRST (IMPORTANT FIX) ------------ */
//     await client.save();

//     /* ------------ SEND EMAIL ------------ */
//     const logoUrl =
//       shop?.logo?.url ||
//       "https://img.freepik.com/free-vector/online-shopping-cart-logo-shopping-basket-design_460848-10303.jpg?uid=R128523969&ga=GA1.1.870031494.1768617188&semt=ais_user_personalization&w=740&q=80";

//     try {
//       const shopName = shop?.shopName || "Our Store";
//       const brandColor = shop?.theme?.core?.primary || "#15803d";
//       const year = new Date().getFullYear();
//       await transporter.sendMail({
//         from: `"${shopName}" <${process.env.SMTP_USER}>`,
//         to: email,
//         subject: `Welcome to ${shopName} — Verify your email`,
//         html: `
// <!DOCTYPE html>
// <html>
// <head>
//   <meta charset="UTF-8" />
//   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//   <title>Verify your email</title>
// </head>

// <body style="margin:0;padding:0;background:#f3f5f4;font-family:Arial,Helvetica,sans-serif;">

//   <table width="100%" cellpadding="0" cellspacing="0" border="0"
//     style="background:#f3f5f4;padding:35px 12px;">

//     <tr>
//       <td align="center">

//         <table width="100%" cellpadding="0" cellspacing="0" border="0"
//           style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e7eb;">

//           <!-- Brand header -->
//           <tr>
//             <td align="center"
//               style="padding:30px 24px 24px;background:#ffffff;">

//               ${
//                 logoUrl
//                   ? `<img src="${logoUrl}" alt="${shopName}"
//                       style="max-width:170px;max-height:65px;object-fit:contain;display:block;margin:0 auto 14px;" />`
//                   : `<div style="font-size:23px;font-weight:700;color:${brandColor};">${shopName}</div>`
//               }

//               <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#94a3b8;font-weight:700;">
//                 ACCOUNT VERIFICATION
//               </div>

//             </td>
//           </tr>

//           <!-- Green accent -->
//           <tr>
//             <td height="5" style="background:${brandColor};font-size:0;line-height:0;">
//               &nbsp;
//             </td>
//           </tr>

//           <!-- Main content -->
//           <tr>
//             <td style="padding:35px 30px 15px;">

//               <div style="font-size:13px;font-weight:700;color:${brandColor};letter-spacing:1px;text-transform:uppercase;margin-bottom:12px;">
//                 Welcome aboard!
//               </div>

//               <h1 style="margin:0 0 14px;color:#17251b;font-size:27px;line-height:1.3;font-weight:700;">
//                 Verify your email address
//               </h1>

//               <p style="margin:0;color:#64748b;font-size:15px;line-height:1.8;">
//                 Hi <strong style="color:#1e293b;">${fullName}</strong>,
//                 <br/><br/>
//                 Thank you for creating an account with
//                 <strong style="color:#1e293b;">${shopName}</strong>.
//                 We're excited to have you here!
//                 <br/><br/>
//                 To activate your account and start shopping,
//                 please enter the verification code below.
//               </p>

//             </td>
//           </tr>

//           <!-- OTP section -->
//           <tr>
//             <td align="center" style="padding:20px 30px 10px;">

//               <div style="font-size:12px;color:#64748b;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:14px;">
//                 YOUR VERIFICATION CODE
//               </div>

//               <table cellpadding="0" cellspacing="0" border="0"
//                 style="background:#f0fdf4;border:1px dashed ${brandColor};border-radius:12px;">
//                 <tr>
//                   <td align="center"
//                     style="padding:20px 30px;font-size:34px;line-height:1;font-weight:800;letter-spacing:9px;color:#14532d;font-family:Arial,sans-serif;">
//                     ${rawOtp}
//                   </td>
//                 </tr>
//               </table>

//               <p style="margin:17px 0 0;color:#64748b;font-size:13px;line-height:1.6;">
//                 This code expires in
//                 <strong style="color:#dc2626;">2 minutes</strong>.
//                 Please verify your email before it expires.
//               </p>

//             </td>
//           </tr>

//           <!-- Security notice -->
//           <tr>
//             <td style="padding:25px 30px 30px;">

//               <table width="100%" cellpadding="0" cellspacing="0" border="0"
//                 style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;">
//                 <tr>
//                   <td style="padding:14px 16px;">

//                     <div style="font-size:13px;font-weight:700;color:#92400e;margin-bottom:5px;">
//                       Keep your account secure
//                     </div>

//                     <div style="font-size:12px;line-height:1.7;color:#a16207;">
//                       Never share this verification code with anyone.
//                       ${shopName} will never ask you to disclose your OTP.
//                       If you did not create this account, you can safely ignore this email.
//                     </div>

//                   </td>
//                 </tr>
//               </table>

//             </td>
//           </tr>

//           <!-- Footer -->
//           <tr>
//             <td align="center"
//               style="padding:23px 20px;background:#f8faf9;border-top:1px solid #e5e7eb;">

//               <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#334155;">
//                 Thank you for choosing ${shopName}
//               </p>

//               <p style="margin:0 0 12px;font-size:11px;line-height:1.6;color:#94a3b8;">
//                 This is an automated account verification email.
//                 Please do not reply to this message.
//               </p>

//               <p style="margin:0;font-size:11px;color:#94a3b8;">
//                 &copy; ${year} ${shopName}. All rights reserved.
//               </p>

//             </td>
//           </tr>

//         </table>

//         <p style="margin:18px 0 0;font-size:11px;color:#94a3b8;text-align:center;">
//           Secure registration · Trusted shopping experience
//         </p>

//       </td>
//     </tr>
//   </table>

// </body>
// </html>
//   `,
//       });
//     } catch (err) {
//       console.error("Mail Error:", err);

//       return res.status(500).json({
//         success: false,
//         message: "Failed to send OTP email",
//       });
//     }

//     /* ------------ SUCCESS ------------ */
//     return res.status(201).json({
//       success: true,
//       message: "OTP sent successfully",
//       clientId: client._id,
//       client: client,
//     });
//   } catch (error) {
//     console.error("Register Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Something went wrong",
//     });
//   }
// };

// Escape dynamic values before inserting them into HTML.
const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });

export const registerClient = async (req, res) => {
  let client;

  try {
    // 1. Resolve tenant shop
    const shop = await resolveShop(req);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found!",
      });
    }

    // 2. Validate input
    let { fullName, phone, email, password } = req.body;

    fullName = String(fullName || "").trim();
    phone = String(phone || "").trim();
    email = String(email || "")
      .trim()
      .toLowerCase();
    password = String(password || "");

    if (!fullName || !phone || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required!",
      });
    }

    if (fullName.length < 3 || fullName.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Name must be between 3 and 100 characters.",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format!",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    if (password.length > 128) {
      return res.status(400).json({
        success: false,
        message: "Password is too long.",
      });
    }

    // 3. Check existing customer in this shop
    const existing = await ClientsAuthModel.findOne({
      shopId: shop._id,
      email,
      isGuest: false,
      isDeleted: false,
    });

    if (existing?.isVerified) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    // 4. Find existing unverified customer or create new one
    client = existing;

    if (!client) {
      client = new ClientsAuthModel({
        shopId: shop._id,
        fullName,
        email,
        phone,
        isGuest: false,
        isVerified: false,
      });
    }

    // 5. Resend cooldown
    if (client.otpLastSentAt) {
      const elapsed = Date.now() - new Date(client.otpLastSentAt).getTime();

      const cooldown = 60 * 1000;

      if (elapsed < cooldown) {
        const remainingSeconds = Math.ceil((cooldown - elapsed) / 1000);

        return res.status(429).json({
          success: false,
          message: `Please wait ${remainingSeconds} seconds before requesting another OTP.`,
          remainingSeconds,
        });
      }
    }

    // 6. Generate OTP
    const rawOtp = crypto.randomInt(100000, 1000000).toString();

    const hashedOtp = await bcrypt.hash(rawOtp, 10);

    const otpExpiry = new Date(Date.now() + 120 * 1000);

    // 7. Prepare customer information
    client.fullName = fullName;
    client.phone = phone;
    client.email = email;

    // Always update password when an unverified customer retries registration.
    client.password = await bcrypt.hash(password, 10);

    client.otp = hashedOtp;
    client.otpExpiry = otpExpiry;
    client.otpPurpose = "verify_account";
    client.otpAttempts = 0;
    client.otpBlockedUntil = null;
    client.otpLastSentAt = new Date();

    client.isGuest = false;
    client.isVerified = false;
    client.isDeleted = false;

    // 8. Save customer
    await client.save();

    // 9. Shop branding
    const shopName = String(shop.shopName || "Our Store")
      .replace(/[\r\n"]/g, "")
      .trim();

    // Only accept a safe hex color for inline email styles.
    const requestedColor = shop?.theme?.core?.primary;

    const brandColor =
      typeof requestedColor === "string" &&
      /^#[0-9a-fA-F]{6}$/.test(requestedColor)
        ? requestedColor
        : "#15803d";

    const safeShopName = escapeHtml(shopName);
    const safeFullName = escapeHtml(fullName);

    const year = new Date().getFullYear();

    // Use a publicly accessible HTTPS logo URL.
    const rawLogoUrl = shop?.logo?.url || "";

    let safeLogoUrl = "";

    try {
      const parsedLogo = new URL(rawLogoUrl);

      if (parsedLogo.protocol === "https:") {
        safeLogoUrl = escapeHtml(parsedLogo.href);
      }
    } catch {
      safeLogoUrl = "";
    }

    const logoHtml = safeLogoUrl
      ? `
        <img
          src="${safeLogoUrl}"
          alt="${safeShopName}"
          width="150"
          style="max-width:150px;max-height:60px;object-fit:contain;display:block;margin:0 auto 14px;"
        />
      `
      : `
        <div style="font-size:24px;font-weight:700;color:${brandColor};">
          ${safeShopName}
        </div>
      `;

    // 10. Send registration email
    try {
      await transporter.sendMail({
        from: `"${shopName}" <${process.env.SMTP_USER}>`,
        to: email,
        subject: `Welcome to ${shopName} - Verify your email`,
        text: `
Hi ${fullName},

Welcome to ${shopName}!

Your email verification code is: ${rawOtp}

This code expires in 2 minutes.

Do not share this code with anyone.
        `.trim(),

        html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify your email</title>
</head>

<body style="margin:0;padding:0;background:#f3f5f4;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" border="0"
  style="background:#f3f5f4;padding:30px 12px;">
  <tr>
    <td align="center">

      <table width="100%" cellpadding="0" cellspacing="0" border="0"
        style="max-width:560px;background:#ffffff;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden;">

        <tr>
          <td align="center" style="padding:30px 20px 24px;">
            ${logoHtml}

            <p style="margin:0;font-size:11px;letter-spacing:2px;color:#94a3b8;font-weight:bold;">
              ACCOUNT VERIFICATION
            </p>
          </td>
        </tr>

        <tr>
          <td height="5" style="background:${brandColor};font-size:0;">
            &nbsp;
          </td>
        </tr>

        <tr>
          <td style="padding:32px 28px 15px;">

            <p style="margin:0 0 12px;font-size:13px;font-weight:bold;color:${brandColor};letter-spacing:1px;">
              WELCOME ABOARD!
            </p>

            <h1 style="margin:0 0 15px;font-size:26px;line-height:1.3;color:#17251b;">
              Verify your email address
            </h1>

            <p style="margin:0;color:#64748b;font-size:15px;line-height:1.8;">
              Hi <strong style="color:#1e293b;">${safeFullName}</strong>,
              <br><br>
              Thank you for joining
              <strong style="color:#1e293b;">${safeShopName}</strong>.
              We're excited to have you as our customer!
              <br><br>
              Enter the verification code below to activate your account.
            </p>

          </td>
        </tr>

        <tr>
          <td align="center" style="padding:22px 20px 10px;">

            <p style="margin:0 0 15px;font-size:12px;font-weight:bold;letter-spacing:1.5px;color:#64748b;">
              YOUR VERIFICATION CODE
            </p>

            <table cellpadding="0" cellspacing="0" border="0"
              style="background:#f0fdf4;border:1px dashed ${brandColor};border-radius:12px;">
              <tr>
                <td align="center"
                  style="padding:20px 28px;font-size:32px;line-height:1.2;font-weight:bold;letter-spacing:8px;color:#14532d;">
                  ${rawOtp}
                </td>
              </tr>
            </table>

            <p style="margin:17px 0 0;font-size:13px;color:#64748b;line-height:1.6;">
              This verification code expires in
              <strong style="color:#dc2626;">2 minutes</strong>.
            </p>

          </td>
        </tr>

        <tr>
          <td style="padding:25px 28px 30px;">

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;">
              <tr>
                <td style="padding:15px;">

                  <p style="margin:0 0 6px;font-size:13px;font-weight:bold;color:#92400e;">
                    Keep your account secure
                  </p>

                  <p style="margin:0;font-size:12px;line-height:1.7;color:#a16207;">
                    Never share this verification code with anyone.
                    ${safeShopName} will never ask you to disclose your OTP.
                    If you did not create this account, please ignore this email.
                  </p>

                </td>
              </tr>
            </table>

          </td>
        </tr>

        <tr>
          <td align="center"
            style="padding:24px 20px;background:#f8faf9;border-top:1px solid #e5e7eb;">

            <p style="margin:0 0 8px;font-size:13px;font-weight:bold;color:#334155;">
              Thank you for choosing ${safeShopName}
            </p>

            <p style="margin:0 0 12px;font-size:11px;line-height:1.7;color:#94a3b8;">
              This is an automated account verification email.
              Please do not reply to this message.
            </p>

            <p style="margin:0;font-size:11px;color:#94a3b8;">
              &copy; ${year} ${safeShopName}. All rights reserved.
            </p>

          </td>
        </tr>

      </table>

    </td>
  </tr>
</table>

</body>
</html>
        `,
      });
    } catch (mailError) {
      console.error("Registration OTP email error:", mailError);

      // 11. Clear OTP so the customer can retry immediately.
      client.otp = undefined;
      client.otpExpiry = null;
      client.otpPurpose = undefined;
      client.otpAttempts = 0;
      client.otpLastSentAt = null;

      await client.save();

      return res.status(502).json({
        success: false,
        message: "Unable to send verification email. Please try again.",
      });
    }

    // 12. Success response
    return res.status(201).json({
      success: true,
      message: "Verification code sent successfully.",
      clientId: client._id,
      email: client.email,
      fullName: client.fullName,
      expiresIn: 120,
      resendAfter: 60,
    });
  } catch (error) {
    console.error("Register Client Error:", error);

    // Handle concurrent registration / duplicate index conflicts.
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with these details already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Something went wrong during registration.",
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
      { expiresIn: "7d" },
    );

    res.cookie("clientToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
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
      .select("-password -otp -otpExpiry -failedLoginAttempts -lockUntil -__v");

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

export const updateClientProfile = async (req, res) => {
  try {
    /* ------------ RESOLVE SHOP ------------ */
    const shop = await resolveShop(req);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    /* ------------ AUTH CHECK ------------ */
    const clientId = req.clientId; // from auth middleware

    if (!clientId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    /* ------------ FIND CLIENT ------------ */
    const client = await ClientsAuthModel.findOne({
      _id: clientId,
      shopId: shop._id,
    });

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });
    }

    let { fullName, phone, gender } = req.body;

    /* ------------ VALIDATION ------------ */

    if (!fullName || fullName.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: "Full name must be at least 3 characters",
      });
    }

    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Invalid phone number",
      });
    }

    if (gender && !["male", "female", "other"].includes(gender)) {
      return res.status(400).json({
        success: false,
        message: "Invalid gender value",
      });
    }

    /* ------------ UPDATE FIELDS ------------ */

    client.fullName = fullName.trim();
    client.phone = phone;
    client.gender = gender || null;

    await client.save();

    /* ------------ SUCCESS ------------ */
    return res.json({
      success: true,
      message: "Profile updated successfully",
      client,
    });
  } catch (error) {
    console.error("Update Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// export const addAddress = async (req, res) => {
//   try {
//     const clientId = req.clientId; // from auth middleware
//     const newAddress = req.body;
//     const client = await ClientsAuthModel.findById(clientId);

//     if (!client) {
//       return res.status(404).json({
//         success: false,
//         message: "Client not found!",
//       });
//     }

//     // If first address → auto default
//     if (client.addresses.length === 0) {
//       newAddress.isDefault = true;
//     }

//     // If user explicitly sets default
//     if (newAddress.isDefault) {
//       client.addresses.forEach(addr => {
//         addr.isDefault = false;
//       });
//     }

//     client.addresses.push(newAddress);

//     await client.save();

//     return res.status(201).json({
//       success: true,
//       message: "Address added successfully",
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// };
export const addAddress = async (req, res) => {
  try {
    const clientId = req.clientId;

    if (!clientId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const client = await ClientsAuthModel.findById(clientId);

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found!",
      });
    }

    const {
      label,
      fullName,
      phone,
      line1,
      line2,
      city,
      state,
      country,
      pincode,
      landmark,
      geo,
      isDefault,
      email,
    } = req.body;

    if (!fullName || !phone || !line1 || !city || !state || !pincode) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing",
      });
    }

    const makeDefault = client.addresses.length === 0 || isDefault;

    if (makeDefault) {
      client.addresses.forEach((addr) => {
        addr.isDefault = false;
      });
    }
    let locationData;

    if (geo?.lng && geo?.lat) {
      locationData = {
        type: "Point",
        coordinates: [geo.lng, geo.lat], // IMPORTANT: [lng, lat]
      };
    }
    client.addresses.push({
      label,
      fullName,
      phone,
      line1,
      line2,
      city,
      state,
      country,
      pincode,
      landmark,
      geo,
      email,
      location: locationData, // only if exists
      isDefault: makeDefault,
    });

    await client.save();

    return res.status(201).json({
      success: true,
      message: "Address added successfully",
    });
  } catch (error) {
    console.error("Add Address Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const clientId = req.clientId;
    const updatedData = req.body;
    // 🔒 Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(addressId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid address ID",
      });
    }

    const client = await ClientsAuthModel.findById(clientId);

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });
    }

    const address = client.addresses.find(
      (addr) => addr._id.toString() === addressId,
    );

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    if (address.isDeleted) {
      return res.status(400).json({
        success: false,
        message: "Cannot update deleted address",
      });
    }

    // 🔥 Allowed fields only (protect schema integrity)
    const allowedFields = [
      "fullName",
      "phone",
      "line1",
      "line2",
      "city",
      "state",
      "country",
      "pincode",
      "location",
      "label",
      "isDefault",
      "landmark",
      "geo",
      "email",
    ];

    allowedFields.forEach((field) => {
      if (updatedData[field] !== undefined) {
        address[field] = updatedData[field];
      }
    });

    // 🔥 Handle default logic
    if (updatedData.isDefault === true) {
      client.addresses.forEach((addr) => {
        if (!addr.isDeleted) {
          addr.isDefault = false;
        }
      });

      address.isDefault = true;
    }

    // 🔥 Ensure at least one default exists
    const activeAddresses = client.addresses.filter((a) => !a.isDeleted);

    const hasDefault = activeAddresses.some((a) => a.isDefault);

    if (!hasDefault && activeAddresses.length > 0) {
      activeAddresses[0].isDefault = true;
    }

    await client.save();

    return res.json({
      success: true,
      message: "Address updated successfully",
    });
  } catch (error) {
    console.error("Update Address Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
export const setDefaultAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const clientId = req.clientId;

    const client = await ClientsAuthModel.findById(clientId);

    if (!client) {
      return res.status(404).json({ success: false });
    }

    client.addresses.forEach((addr) => {
      addr.isDefault = addr._id.toString() === addressId;
    });

    await client.save();

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};

export const deleteAddress = async (req, res) => {
  try {
    const { addressId } = req.params;

    if (!addressId) {
      return res.status(400).json({
        success: false,
        message: "Address ID required",
      });
    }

    const client = await ClientsAuthModel.findById(req.clientId);

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });
    }

    const address = client.addresses.id(addressId);

    if (!address || address.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    const activeAddresses = client.addresses.filter((addr) => !addr.isDeleted);

    // 🚨 Prevent deleting last active address
    if (activeAddresses.length === 1) {
      return res.status(400).json({
        success: false,
        message: "At least one address must remain",
      });
    }

    const wasDefault = address.isDefault;

    // 🔥 Soft delete
    address.isDeleted = true;
    address.isDefault = false;

    // 🔥 Reassign default safely
    if (wasDefault) {
      const nextAddress = client.addresses.find((addr) => !addr.isDeleted);

      if (nextAddress) {
        nextAddress.isDefault = true;
      }
    }

    await client.save();

    return res.json({
      success: true,
      message: "Address removed successfully",
    });
  } catch (err) {
    console.error("Delete Address Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const restoreAddress = async (req, res) => {
  try {
    const { addressId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(addressId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid address ID",
      });
    }

    const client = await ClientsAuthModel.findById(req.clientId);

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });
    }

    // 🔥 Find specific address manually (more explicit)
    const address = client.addresses.find(
      (addr) => addr._id.toString() === addressId,
    );

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    if (!address.isDeleted) {
      return res.status(400).json({
        success: false,
        message: "Address is already active",
      });
    }

    // 🔥 Restore
    address.isDeleted = false;

    // 🔥 Ensure single default rule
    const activeAddresses = client.addresses.filter((a) => !a.isDeleted);

    const hasDefault = activeAddresses.some((a) => a.isDefault);

    if (!hasDefault) {
      address.isDefault = true;
    }

    await client.save();

    return res.json({
      success: true,
      message: "Address restored successfully",
    });
  } catch (err) {
    console.error("Restore Address Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// export const resetPasswordRequest = async (req, res) => {
//   try {
//     const { shopUsername } = req.params;
//     const { email } = req.body;

//     if (!email) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Email is required" });
//     }

//     const shop = await ShopModel.findOne({ shopUsername });
//     if (!shop) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Shop not found" });
//     }

//     const client = await ClientsAuthModel.findOne({
//       email: email.toLowerCase(),
//       shopId: shop._id,
//     });

//     if (!client) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Client not found" });
//     }

//     const otp = generateOTP();
//     client.otp = otp;
//     client.otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min
//     await client.save();

//     await transporter.sendMail({
//       from: `"${shop.shopName}" <noreply@aristostechindia.com>`,
//       to: client.email,
//       subject: `Reset your password – ${shop.shopName}`,
//       html: `
//         <div style="
//           font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;
//           max-width:600px;margin:0 auto;padding:24px;
//           background:#ffffff;border-radius:8px;border:1px solid #e5e7eb;
//         ">
//           <h2 style="color:#2563EB;margin-top:0;">
//             Reset your password
//           </h2>

//           <p>Hello <strong>${client.fullName}</strong>,</p>

//           <p>
//             Use the one-time password (OTP) below to reset your password for
//             <strong>${shop.shopName}</strong>.
//           </p>

//           <div style="margin:28px 0;padding:16px;text-align:center;
//                       background:#f3f4f6;border-radius:6px;">
//             <span style="font-size:28px;font-weight:700;letter-spacing:6px;">
//               ${otp}
//             </span>
//           </div>

//           <p style="text-align:center;color:#6B7280;">
//             This code expires in <strong>10 minutes</strong>.
//           </p>

//           <p style="font-size:14px;color:#374151;">
//             If you didn’t request this, you can safely ignore this email.
//           </p>

//           <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0;" />
//           <p style="font-size:12px;color:#9CA3AF;text-align:center;">
//             This is an automated message. Please do not reply.
//           </p>
//         </div>
//       `,
//     });

//     return res.status(200).json({
//       success: true,
//       message: "OTP sent to your email",
//       clientId: client._id,
//     });
//   } catch (err) {
//     console.error("❌ Reset Password Request Error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

export const resetPasswordRequest = async (req, res) => {
  let client = null;

  try {
    const { shopUsername } = req.params;
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const shop = await ShopModel.findOne({ shopUsername });

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    client = await ClientsAuthModel.findOne({
      email,
      shopId: shop._id,
    });

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });
    }
    const otp = crypto.randomInt(100000, 1000000).toString();

    client.otp = otp;
    client.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    client.otpPurpose = "password_reset";

    await client.save();
    try {
      const senderEmail = process.env.MAIL_FROM;

      if (!senderEmail) {
        throw new Error("MAIL_FROM is not configured");
      }

      await transporter.sendMail({
        from: `"${shop.shopName}" <${senderEmail}>`,
        to: client.email,
        subject: `Reset your password - ${shop.shopName}`,
        html: `
          <div style="
            font-family:Arial,sans-serif;
            max-width:600px;
            margin:0 auto;
            padding:24px;
            background:#ffffff;
            border-radius:8px;
            border:1px solid #e5e7eb;
          ">
            <h2 style="color:#2563EB;margin-top:0;">
              Reset your password
            </h2>

            <p>Hello <strong>${client.fullName || "Customer"}</strong>,</p>

            <p>
              Use this one-time password to reset your password for
              <strong>${shop.shopName}</strong>.
            </p>

            <div style="
              margin:28px 0;
              padding:16px;
              text-align:center;
              background:#f3f4f6;
              border-radius:6px;
            ">
              <span style="
                font-size:28px;
                font-weight:700;
                letter-spacing:6px;
              ">
                ${otp}
              </span>
            </div>

            <p style="text-align:center;color:#6B7280;">
              This code expires in <strong>10 minutes</strong>.
            </p>

            <p style="font-size:14px;color:#374151;">
              If you didn't request this, you can safely ignore this email.
            </p>

            <hr style="
              border:none;
              border-top:1px solid #e5e7eb;
              margin:24px 0;
            " />

            <p style="
              font-size:12px;
              color:#9CA3AF;
              text-align:center;
            ">
              This is an automated message. Please do not reply.
            </p>
          </div>
        `,
      });
    } catch (mailError) {
      console.error("OTP email delivery failed:", mailError.message);

      // Do not leave an unusable OTP in the database.
      client.otp = null;
      client.otpExpiry = null;
      await client.save();

      return res.status(503).json({
        success: false,
        message: "Unable to send OTP email. Please try again later.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "OTP sent to your email",
      clientId: client._id,
    });
  } catch (error) {
    console.error("Reset Password Request Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process password reset request",
    });
  }
};

// 2️⃣ Create New Password
// export const createNewPassword = async (req, res) => {
//   try {
//     const { clientId, otp, newPassword } = req.body;

//     if (!clientId || !otp || !newPassword)
//       return res
//         .status(400)
//         .json({ success: false, message: "All fields are required" });

//     const client = await ClientsAuthModel.findById(clientId);
//     if (!client)
//       return res
//         .status(404)
//         .json({ success: false, message: "Client not found" });

//     // ✅ Compare OTP as string and trim spaces
//     if (client.otp !== otp.trim())
//       return res.status(400).json({ success: false, message: "Invalid OTP" });

//     // Check OTP expiry
//     if (client.otpExpiry < new Date())
//       return res.status(400).json({ success: false, message: "OTP expired" });

//     // Hash new password
//     client.password = await bcrypt.hash(newPassword, 10);

//     // Reset OTP fields
//     client.otp = null;
//     client.otpExpiry = null;
//     client.isVerified = true;

//     await client.save();

//     res
//       .status(200)
//       .json({ success: true, message: "Password updated successfully" });
//   } catch (err) {
//     console.error("Create New Password Error:", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

export const createNewPassword = async (req, res) => {
  try {
    const { clientId, otp, newPassword } = req.body;

    if (!clientId || !otp || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (String(newPassword).length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters",
      });
    }

    // Explicitly select OTP fields in case schema uses select: false.
    const client = await ClientsAuthModel.findById(clientId).select(
      "+otp +otpExpiry +otpPurpose",
    );

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });
    }

    // Check OTP availability
    if (!client.otp || !client.otpExpiry) {
      return res.status(400).json({
        success: false,
        message: "No active OTP found. Request a new password reset OTP.",
      });
    }

    // OTP must belong to password reset
    if (client.otpPurpose !== "password_reset") {
      return res.status(400).json({
        success: false,
        message: "This OTP is not valid for password reset. Request a new OTP.",
      });
    }

    // Verify OTP
    if (String(client.otp).trim() !== String(otp).trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // Verify expiry
    if (new Date(client.otpExpiry).getTime() <= Date.now()) {
      return res.status(400).json({
        success: false,
        message: "OTP expired. Request a new OTP.",
      });
    }

    // Hash password
    client.password = await bcrypt.hash(String(newPassword), 10);

    // Clear OTP after successful password reset
    client.otp = null;
    client.otpExpiry = null;
    client.otpPurpose = null;

    await client.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (error) {
    console.error("Create New Password Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update password",
    });
  }
};

export const resendClientOtp = async (req, res) => {
  try {
    const { clientId, email } = req.body;

    /* ------------ RESOLVE SHOP ------------ */
    const shop = await resolveShop(req);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    if (!clientId && !email) {
      return res.status(400).json({
        success: false,
        message: "Client ID or email is required",
      });
    }

    /* ------------ FIND CLIENT (SHOP SAFE) ------------ */
    let client;

    if (clientId) {
      client = await ClientsAuthModel.findOne({
        _id: clientId,
        shopId: shop._id,
      });
    } else {
      client = await ClientsAuthModel.findOne({
        email: email.toLowerCase().trim(),
        shopId: shop._id,
      });
    }

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found for this shop",
      });
    }

    if (client.isVerified) {
      return res.status(400).json({
        success: false,
        message: "Already verified",
      });
    }

    /* ------------ RESEND CONTROL ------------ */
    if (client.otpLastSentAt) {
      const diff = Date.now() - new Date(client.otpLastSentAt).getTime();

      if (diff < 60 * 1000) {
        return res.status(429).json({
          success: false,
          message: "Please wait before requesting another OTP",
        });
      }
    }

    /* ------------ GENERATE OTP ------------ */
    const rawOtp = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedOtp = await bcrypt.hash(rawOtp, 8);
    const otpExpiry = new Date(Date.now() + 120 * 1000);

    client.otp = hashedOtp;
    client.otpExpiry = otpExpiry;
    client.otpAttempts = 0;
    client.otpLastSentAt = new Date();

    await client.save();

    /* ------------ EMAIL TEMPLATE ------------ */
    const logoUrl =
      shop?.logo?.url || "https://via.placeholder.com/120x40?text=Shop";

    await transporter.sendMail({
      from: `"${shop.shopName}" <${process.env.SMTP_USER}>`,
      to: client.email,
      subject: `Your new OTP - ${shop.shopName}`,
      html: `
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;padding:20px 0;">
<tr>
<td align="center">

<table width="100%" cellpadding="0" cellspacing="0"
style="max-width:600px;background:#ffffff;border-radius:10px;border:1px solid #e5e7eb;font-family:Arial,sans-serif;padding:24px;">

<tr>
<td align="center" style="padding-bottom:20px;">
<img src="${logoUrl}" style="max-height:50px;display:block;" />
</td>
</tr>

<tr>
<td align="center">
<h2 style="margin:0;color:#111827;">New Verification Code</h2>
<p style="color:#6b7280;font-size:14px;margin-top:5px;">
You requested a new OTP for ${shop.shopName}
</p>
</td>
</tr>

<tr>
<td style="padding-top:20px;font-size:15px;color:#111827;">
Hello <strong>${client.fullName}</strong>,
</td>
</tr>

<tr>
<td style="padding-top:10px;font-size:15px;color:#111827;">
Here is your new verification code:
</td>
</tr>

<tr>
<td align="center" style="padding:30px 0;">
<div style="display:inline-block;background:#f3f4f6;padding:15px 25px;border-radius:8px;font-size:30px;font-weight:bold;letter-spacing:8px;color:#111827;">
${rawOtp}
</div>
</td>
</tr>

<tr>
<td align="center" style="font-size:13px;color:#6b7280;">
Valid for <strong>120 seconds</strong>
</td>
</tr>

<tr>
<td style="padding-top:20px;font-size:13px;color:#374151;">
If you didn’t request this, you can safely ignore this email.
</td>
</tr>

<tr>
<td style="padding-top:20px;">
<hr style="border:none;border-top:1px solid #e5e7eb;">
</td>
</tr>

<tr>
<td align="center" style="font-size:12px;color:#9ca3af;">
© ${new Date().getFullYear()} ${shop.shopName}
</td>
</tr>

</table>

</td>
</tr>
</table>
`,
    });

    return res.json({
      success: true,
      message: "OTP resent successfully",
      clientId: client._id,
    });
  } catch (error) {
    console.error("❌ Resend OTP Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to resend OTP",
    });
  }
};

// ✅ Get specific client (after login)
export const getClientDetails = async (req, res) => {
  try {
    const { clientId } = req.params;

    const client = await ClientsAuthModel.findById({ _id: clientId }).select(
      "-password -otp -otpExpiry",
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

export const loginClient = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    // 1. Validate input
    if (!identifier?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: "Email/Phone and password are required.",
      });
    }

    // 2. Resolve tenant shop
    const shop = await resolveShop(req);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found.",
      });
    }

    // 3. Normalize identifier
    const normalizedIdentifier = identifier.trim().toLowerCase();

    // 4. Find customer within this shop
    // Password is select:false in your schema, so explicitly select it.
    const client = await ClientsAuthModel.findOne({
      shopId: shop._id,
      isDeleted: false,
      isGuest: false,
      $or: [{ email: normalizedIdentifier }, { phone: normalizedIdentifier }],
    }).select("+password");

    if (!client) {
      return res.status(401).json({
        success: false,
        message: "Invalid email/phone or password.",
      });
    }

    // 5. Verify password
    if (!client.password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email/phone or password.",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, client.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email/phone or password.",
      });
    }

    // 6. Check email verification AFTER password validation
    if (!client.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before login.",
        clientId: client._id,
      });
    }

    // 7. Generate JWT
    const token = jwt.sign(
      {
        clientId: client._id,
        shopId: shop._id,
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      {
        expiresIn: "7d",
      },
    );

    // 8. Set secure cookie
    res.cookie("clientToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    // 9. Safe response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      client: {
        _id: client._id,
        fullName: client.fullName,
        email: client.email,
        phone: client.phone,
        profileImage: client.profileImage,
        isVerified: client.isVerified,
      },
    });
  } catch (error) {
    console.error("Client Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong during login.",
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
      "-password -otp -otpExpiry",
    );
    res.json({ success: true, clients });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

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
        ),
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

    const client =
      await ClientsAuthModel.findById(clientId).populate("wishlist.productId");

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
      { expiresIn: "7d" },
    );

    res.cookie("clientToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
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
      return res
        .status(400)
        .json({ success: false, message: "Email or phone required" });
    }

    // find by email OR phone
    const client = await ClientsAuthModel.findOne({
      $or: [{ email: identifier }, { phone: identifier }],
    });

    if (!client) {
      return res
        .status(404)
        .json({ success: false, message: "Client not found" });
    }

    // generate JWT or OTP flow
    const token = jwt.sign(
      {
        clientId: client._id,
        shopId: client.shopId,
        email: client.email,
        phone: client.phone,
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "7d" },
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
      return res.status(400).json({
        success: false,
        message: "Client ID and password are required",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const client = await ClientsAuthModel.findByIdAndUpdate(
      clientId,
      { password, isGuest: false },
      { new: true },
    );

    res.json({ success: true, message: "Password set successfully", client });
  } catch (err) {
    console.error("❌ Set password error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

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
      "_id fullName email phone isVerified shopId addresses createdAt wishlist",
    );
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
    const clients = await ClientsAuthModel.find({});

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
      return res
        .status(400)
        .json({ success: false, message: "Client ID missing" });
    }

    const { email, phone, fullName, line1, line2, city, pincode } = req.body;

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
      { new: true }, // return updated doc
    );

    if (!updatedClient) {
      return res
        .status(404)
        .json({ success: false, message: "Client not found" });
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
      { expiresIn: "7d" },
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
      "name email phone fullName line1 line2 city pincode isVerified shopId shopUsername",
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
      { expiresIn: "7d" },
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
    res.clearCookie("guestId", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    res.status(200).json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
