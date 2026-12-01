import UserModel from "../models/UserAuth.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import ShopModel from "../models/Shop.model.js";
import AfflicateModel from "../models/Referel/Afflicate.model.js";
import crypto from "crypto";
export const RegisterUser = async (req, res) => {
  try {
    const { username, firstname, email, mobilenumber, password, role } =
      req.body;

    // 1. Validate fields
    if (!firstname || !email || !password || !mobilenumber || !username) {
      return res.status(400).json({
        success: false,
        message: "All fields are mandatory!",
      });
    }

    // 2. Check if email already exists
    const existingEmail = await UserModel.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: "Email already exists!",
      });
    }

    // 3. Check if mobile number already exists
    // const existingMobile = await UserModel.findOne({ mobilenumber });
    // if (existingMobile) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "Mobile number already exists!",
    //   });
    // }

    // 4. Hash password
    const hashedPassword = await bcryptjs.hash(password, 10);

    // 5. Create user
    const newUser = new UserModel({
      firstname,
      username: username.toLowerCase().trim(),
      email: email.toLowerCase().trim(),
      mobilenumber,
      password: hashedPassword,
      role,
    });

    const savedUser = await newUser.save();
    const referralCode = req.cookies.ref;
    if (referralCode) {
      const affiliate = await AfflicateModel.findOne({ referralCode });
      if (affiliate) {
        affiliate.signups += 1;
        affiliate.earnings += 20; // e.g., ₹20 per signup
        await affiliate.save();
      }
    }

    res.status(201).json({
      success: true,
      message: "User registered successfully!",
      data: {
        id: savedUser._id,
        firstname: savedUser.firstname,
        username: savedUser.username,
        email: savedUser.email,
        username: savedUser.username,
        mobilenumber: savedUser.mobilenumber,
        role: savedUser?.role,
      },
    });
    const verifyToken = jwt.sign(
      { email: savedUser.email, username: savedUser.username },
      process.env.JWT_ACCESS_TOKEN_SECRET, // separate from access token
      { expiresIn: "1day" },
    );

    const verifyLink = `${process.env.FRONTEND_URL}/verify-email?token=${verifyToken}`;
    // Create a transporter using SMTP details from cPanel
    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com", // Your SMTP host
      port: 465, // Use 465 for SSL or 587 for TLS
      secure: true, // true for 465, false for 587
      auth: {
        user: process.env.SMTP_USER, // Your email address
        pass: process.env.SMTP_PASSWORD, // Your email password
      },
    });
    // Function to send OTP email
    const sendEmail = async () => {
      try {
        const info = await transporter.sendMail({
          from: "noreply@aristostechindia.com",
          to: savedUser.email,
          subject: "🎉 Welcome to OnlineShop4u 🚀",
          html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; padding: 20px; max-width: 650px; margin: auto; background: #f9f9f9; border-radius: 10px; border: 1px solid #eee;">
        <!-- Logo -->
        <div style="text-align: center; padding: 20px 0;">
          <img src="https://onlineshop4u.in/shop4ufav.png" alt="OnlineShop4u" style="width: 150px; margin-bottom: 10px;" />
        </div>

        <!-- Header -->
        <div style="text-align: center; padding: 10px;">
          <h1 style="color: #2563EB; margin: 0;">Welcome to <span style="color:#111827;">OnlineShop4u</span> 🛍</h1>
          <p style="color: #6B7280; font-size: 16px; margin-top: 10px;">Hi 👋 <strong>${savedUser.firstname}</strong>, we’re excited to have you onboard! 🎉</p>
          <small>Your UserName : ${savedUser.username} </small>
        </div>
        
        <!-- Body -->
        <div style="background: #fff; padding: 25px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
          <p style="font-size: 15px; color:#374151;">Thank you for creating your online store with <strong>OnlineShop4u</strong>. 🚀<br>
          Let’s get started by verifying your email:</p>
          
          <!-- CTA Buttons -->
          <div style="text-align: center; margin: 30px 0;">
            <a href="${verifyLink}" style="background: linear-gradient(90deg,#2563EB,#3B82F6); color: #fff; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block; margin: 5px;">✅ Verify My Email</a>
            <a href="https://onlineshop4u.in/login" style="background: linear-gradient(90deg,#16A34A,#22C55E); color: #fff; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block; margin: 5px;">🔐 Login</a>
            <a href="https://onlineshop4u.in/" style="background: linear-gradient(90deg,#9333EA,#A855F7); color: #fff; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block; margin: 5px;">🏪 Visit Our Site</a>
          </div>
          
          <p style="font-size: 14px; color:#6B7280; text-align:center;">⚠️ The verification link will expire in <strong>1 hour</strong>.</p>
        </div>
        
        <!-- Footer -->
        <div style="text-align: center; font-size: 13px; color:#9CA3AF; margin-top: 20px;">
          <p>If you didn’t request this, you can safely ignore this email.</p>
          <p>Need help? Contact us at <a href="mailto:contact@aristostechindia.com" style="color:#2563EB; text-decoration:none;">contact@aristostechindia.com</a></p>
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
          <p style="font-size: 12px; color:#9CA3AF;">© 2025 OnlineShop4u. All rights reserved.</p>
        </div>
      </div>
      `,
        });
      } catch (error) {
        return res.json({ success: false, message: "Error Sending Email!" });
      }
    };

    await sendEmail();
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const VerifyEmail = async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) return res.status(400).send("Invalid link");

    // 1️⃣ Decode token
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);

    // 2️⃣ Find user by email
    const user = await UserModel.findOne({ email: decoded.email });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    // 3️⃣ If already verified, just generate token & cookie
    if (!user.isVerified) {
      user.isVerified = true;
      await user.save();
    }

    // 4️⃣ Generate JWT AccessToken (same as Login)
    const AccessToken = jwt.sign(
      {
        user: {
          firstname: user.firstname,
          username: user.username,
          email: user.email,
          mobilenumber: user.mobilenumber,
          id: user._id,
          role: user.role,
        },
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "1day" },
    );

    // 5️⃣ Store in cookie
    res.cookie("AccessToken", AccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    // 6️⃣ Respond success
    return res.status(200).json({
      success: true,
      message: "✅ Email verified successfully. You are now logged in.",
      AccessToken,
    });
  } catch (err) {
    console.error("VerifyEmail error:", err);
    return res.status(400).json({
      success: false,
      message: "❌ Verification link is invalid or expired",
    });
  }
};

export const ResendVerifyEmail = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await UserModel.findOne({ email });
    console.log(user);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found!" });
    }

    if (user.isVerified) {
      return res
        .status(400)
        .json({ success: false, message: "User is already verified!" });
    }

    const verifyToken = jwt.sign(
      { email: user.email },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "1day" },
    );

    const verifyLink = `${process.env.FRONTEND_URL}/verify-email?token=${verifyToken}`;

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
      from: "noreply@aristostechindia.com",
      to: user.email,
      subject: "🔐 Verify Your Email – OnlineShop4u",
      html: `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; padding: 20px; max-width: 600px; margin: auto; background: #f9fafb; border-radius: 10px; border: 1px solid #e5e7eb;">
      
      <!-- Header -->
      <div style="text-align: center; padding: 15px;">
        <img src="https://onlineshop4u.in/shop4ufav.png" alt="OnlineShop4u" style="width: 140px; margin-bottom: 10px;" />
        <h2 style="color: #111827; margin-bottom: 5px;">Verify Your Email</h2>
        <p style="color: #6b7280; font-size: 15px;">Hi <strong>${user.firstname}</strong>, please confirm your email to activate your account 🚀</p>
      </div>
      
      <!-- Body -->
      <div style="background: #ffffff; padding: 25px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); text-align: center;">
        <p style="color: #374151; font-size: 15px; margin-bottom: 25px;">Click the button below to verify your email address and unlock your online store.</p>
        
        <!-- Verify Button -->
        <a href="${verifyLink}" style="background: linear-gradient(90deg,#2563EB,#3B82F6); color: #fff; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold; font-size: 15px; display: inline-block; margin-bottom: 20px;">✅ Verify My Email</a>
        
        <p style="font-size: 13px; color: #6b7280;">⚠️ This link will expire in <strong>1 hour</strong>.</p>

        <!-- Extra Links -->
        <div style="margin-top: 25px; display: flex; justify-content: center; gap: 10px; flex-wrap: wrap;">
          <a href="https://onlineshop4u.in/login" style="background:#F3F4F6; color:#111827; padding: 10px 22px; border-radius: 6px; text-decoration: none; font-weight: 500; font-size: 14px; display: inline-block;">🔑 Login</a>
          <a href="https://onlineshop4u.in/" style="background:#10B981; color:#fff; padding: 10px 22px; border-radius: 6px; text-decoration: none; font-weight: 500; font-size: 14px; display: inline-block;">🏬 Visit Shop</a>
        </div>
      </div>
      
      <!-- Footer -->
      <div style="text-align: center; font-size: 13px; color:#9CA3AF; margin-top: 20px;">
        <p>If you didn’t request this, you can safely ignore this email.</p>
        <p>Need help? Contact us at <a href="mailto:contact@aristostechindia.com" style="color:#2563EB; text-decoration:none;">contact@aristostechindia.com</a></p>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
        <p style="font-size: 12px; color:#9CA3AF;">© 2025 OnlineShop4u. All rights reserved.</p>
      </div>
    </div>
  `,
    });

    return res
      .status(200)
      .json({ success: true, message: "Verification email resent!" });
  } catch (err) {
    console.error("Resend Error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Error resending verification email" });
  }
};

// export const LoginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body; // keeping "email" field name, but can be email OR username

//     // 1. Validate input
//     if (!email || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields are required!",
//       });
//     }

//     // 2. Check if input is email or username
//     const isEmail = email.includes("@"); // simple check
//     const query = isEmail ? { email } : { username: email };

//     // 3. Find user
//     const user = await UserModel.findOne(query);
//     if (!user) {
//       return res.status(400).json({
//         success: false,
//         message: "Email/Username or password is incorrect.",
//       });
//     }

//     if (!user.isVerified) {
//       return res.status(403).json({
//         success: false,
//         message: "Please verify your email before logging in!",
//       });
//     }

//     // 4. Validate password
//     const isPasswordMatch = await bcryptjs.compare(password, user.password);
//     if (!isPasswordMatch) {
//       return res.status(400).json({
//         success: false,
//         message: "Email/Username or password is incorrect.",
//       });
//     }

//     // 5. Generate JWT
//     const AccessToken = jwt.sign(
//       {
//         user: {
//           firstname: user.firstname,
//           username: user.username,
//           email: user.email,
//           mobilenumber: user.mobilenumber,
//           id: user._id,
//           role: user.role,
//         },
//       },
//       process.env.JWT_ACCESS_TOKEN_SECRET,
//       { expiresIn: "1d" }
//     );

//     // 6. Set JWT in httpOnly cookie
//     res.cookie("AccessToken", AccessToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       maxAge: 30 * 24 * 60 * 60 * 1000,
//       sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
//     });

//     // 7. Success response
//     return res.status(200).json({
//       success: true,
//       message: "Login successful!",
//       AccessToken,
//       data: user,
//     });
//   } catch (error) {
//     console.error("Login error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//     });
//   }
// };

export const LoginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate input
    if (!email?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: "Email/Username and password are required!",
      });
    }

    // 2. Check email or username
    const loginInput = email.trim();
    const isEmail = loginInput.includes("@");

    const query = isEmail
      ? { email: loginInput.toLowerCase() }
      : { username: loginInput };

    // 3. Find user and explicitly include password
    const user = await UserModel.findOne(query).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Email/Username or password is incorrect.",
      });
    }

    // 4. Verify account
    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before logging in!",
      });
    }

    // 5. Check stored password hash
    if (!user.password) {
      console.error("Password hash missing:", user._id);

      return res.status(500).json({
        success: false,
        message: "Account password data is unavailable.",
      });
    }

    // 6. Compare password
    const isPasswordMatch = await bcryptjs.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Email/Username or password is incorrect.",
      });
    }

    // 7. Generate JWT
    const AccessToken = jwt.sign(
      {
        user: {
          firstname: user.firstname,
          username: user.username,
          email: user.email,
          mobilenumber: user.mobilenumber,
          id: user._id,
          role: user.role,
        },
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "1d" },
    );

    // 8. Set secure cookie
    res.cookie("AccessToken", AccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    // 9. Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    // 10. Success response
    return res.status(200).json({
      success: true,
      message: "Login successful!",
      AccessToken,
      data: userResponse,
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Super Admin impersonates a client user
export const SuperAdminLoginAsUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // 1. Ensure only Super Admin can use this
    if (req.user.role !== "superadmin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Only Super Admin can impersonate users.",
      });
    }

    // 2. Find target user
    const user = await UserModel.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 3. Generate JWT for this user
    const AccessToken = jwt.sign(
      {
        user: {
          firstname: user.firstname,
          username: user.username,
          email: user.email,
          mobilenumber: user.mobilenumber,
          id: user._id,
          role: user.role,
          impersonatedBy: req.user.id, // track superadmin who did this
        },
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "1d" },
    );

    // 4. Set cookie
    res.cookie("AccessToken", AccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    // 5. Success response
    return res.status(200).json({
      success: true,
      message: `Super Admin logged in as ${user.username}`,
      AccessToken,
      data: user,
    });
  } catch (error) {
    console.error("SuperAdminLoginAsUser error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const LogOut = async (req, res) => {
  res.clearCookie("AccessToken", {
    httpOnly: true,
    sameSite: "Strict",
    secure: process.env.NODE_ENV === "production", // true if using HTTPS
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};
// 📌 Forgot Password
export const ForgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res
        .status(400)
        .json({ success: false, message: "Email is required!" });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found!" });
    }

    // Generate Reset Token (valid for 1h)
    const resetToken = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "1h" },
    );

    const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

    // Send reset link
    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });
    console.log(resetLink);
    await transporter.sendMail({
      from: "noreply@aristostechindia.com",
      to: user.email,
      subject: "🔐 Password Reset – OnlineShop4u",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Password Reset Request</h2>
          <p>Hello ${user.firstname},</p>
          <p>You requested to reset your password. Click the link below:</p>
          <a href="${resetLink}" style="background:#2563EB;color:#fff;padding:10px 20px;border-radius:5px;text-decoration:none;">Reset My Password</a>
          <p>If you did not request this, please ignore this email.</p>
          <p>⚠️ This link will expire in 1 hour.</p>
        </div>
      `,
    });

    return res.json({
      success: true,
      message: "Password reset link sent to your email",
    });
  } catch (error) {
    console.error("ForgotPassword Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// 📌 Reset Password
export const ResetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Token and new password are required",
        });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);

    const user = await UserModel.findById(decoded.id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    // Hash new password
    const hashedPassword = await bcryptjs.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    return res.json({
      success: true,
      message:
        "Password reset successful. Please login with your new password.",
    });
  } catch (error) {
    console.error("ResetPassword Error:", error);
    return res
      .status(400)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    // Verify reset token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    const user = await UserModel.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    await user.save();

    res.json({ message: "Password reset successful. You can now log in!" });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const CurrentUser = async (req, res) => {
  let GetExistUserData = await UserModel.findOne({ _id: req.user.id });

  res.status(200).json({ success: true, data: GetExistUserData });
};

// Middleware to get user from auth token
export const getUserPlanStatus = async (req, res) => {
  const user = await UserModel.findById(req.user.id);
  if (!user) return res.status(404).json({ error: "User not found" });

  const isActive =
    user.planDetails?.isActive &&
    new Date(user.planDetails.expiresAt) > new Date();
  res.json({ isActive });
};
// GET /api/alluser?page=1&limit=10
export const GetAllUsers = async (req, res) => {
  try {
    let { page = 1, limit = 10 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    // Fetch users with pagination
    const users = await UserModel.find()
      .sort({ createdAt: -1 }) // latest first
      .skip(skip)
      .limit(limit)
      .lean();

    // Count total documents
    const totalUsers = await UserModel.countDocuments();
    const totalPages = Math.ceil(totalUsers / limit);

    res.json({
      users,
      page,
      totalPages,
      totalUsers,
    });
  } catch (error) {
    console.error("❌ Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const AdminCreateUser = async (req, res) => {
  try {
    const {
      firstname,
      username,
      email,
      mobilenumber,
      password,
      isVerified,
      role,
    } = req.body;

    if (!firstname || !username || !email || !mobilenumber || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const existingUser = await UserModel.findOne({
      $or: [{ email }, { mobilenumber }],
    });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    const newUser = new UserModel({
      firstname,
      username,
      email: email.toLowerCase().trim(),
      mobilenumber,
      role,
      password: hashedPassword,
      isVerified: isVerified ?? false, // admin decides
    });

    const savedUser = await newUser.save();

    res.status(201).json({
      success: true,
      message: "User created successfully by Admin!",
      data: {
        id: savedUser._id,
        firstname: savedUser.firstname,
        username: savedUser.username,
        email: savedUser.email,
        mobilenumber: savedUser.mobilenumber,
        isVerified: savedUser.isVerified,
        role: savedUser.role,
      },
    });
  } catch (error) {
    console.error("Admin Create User Error:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
// routes/superAdmin.js
export const GetSpecificUserData = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await UserModel.findById({ _id: id });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Return user details + store info
    const store = await ShopModel.findOne({ userId: user._id });
    res.json({ user, store });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
