import UserModel from "../models/UserAuth.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import ShopModel from "../models/Shop.model.js";
export const RegisterUser = async (req, res) => {
  try {
    const { firstname, lastname, email, mobilenumber, password,role} = req.body;
   

    // 1. Validate fields
    if (!firstname || !lastname || !email || !password || !mobilenumber) {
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
    const existingMobile = await UserModel.findOne({ mobilenumber });
    if (existingMobile) {
      return res.status(400).json({
        success: false,
        message: "Mobile number already exists!",
      });
    }

    // 4. Hash password
    const hashedPassword = await bcryptjs.hash(password, 10);

    // 5. Create user
    const newUser = new UserModel({
      firstname,
      lastname,
      email:email.toLowerCase().trim(),
      mobilenumber,
      password: hashedPassword,
      role
    });

    const savedUser = await newUser.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully!",
      data: {
        id: savedUser._id,
        firstname: savedUser.firstname,
        lastname: savedUser.lastname,
        email: savedUser.email,
        mobilenumber: savedUser.mobilenumber,
        role:savedUser?.role
      },
    });
    const verifyToken = jwt.sign(
      { email: savedUser.email },
      process.env.JWT_ACCESS_TOKEN_SECRET, // separate from access token
      { expiresIn: "1day" }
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
          subject: "Welcome to ZAP DINE🫂",
          html: `
   <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: auto;">
      <h2 style="color: #4CAF50;">Hi👋, ${savedUser.firstname} ${savedUser.lastname} ! 🎉</h2>
      <p>Thank you for joining <strong>Zap Dine Menu</strong>. We’re excited to have you onboard!</p>
       <p>Click below to verify your email:</p>
      <a href="${verifyLink}" style="color: #fff; background: #4CAF50; padding: 10px 20px; text-decoration: none;">Verify Email</a>
      <p>This link expires in 1 hour.</p>
      <p>If you didn’t request this, please ignore this email.</p>
      <p>If you have any questions, feel free to contact us at <a href="mailto:contact@aristostechindia.com">contact@aristostechindia.com</a>.</p>
      <hr>
      <p style="font-size: 12px; color: gray;">© 2025 Zap-Dine. All rights reserved.</p>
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

    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);
    const user = await UserModel.findOne({ email: decoded.email });

    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    user.isVerified = true;
    await user.save();

    res
      .status(201)
      .json({
        success: true,
        message: "✅ Email verified successfully. You can now login.",
      });
  } catch (err) {
    res
      .status(400)
      .json({
        success: false,
        message: "❌ Verification link is invalid or expired",
      });
  }
};
export const ResendVerifyEmail=async (req, res) => {
  const { email } = req.body;

  try {
    const user = await UserModel.findOne({ email });


    if (!user) {
      return res.status(404).json({ success: false, message: "User not found!" });
    }

    if (user.isVerified) {
      return res.status(400).json({ success: false, message: "User is already verified!" });
    }

    const verifyToken = jwt.sign(
      { email: user.email },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "1day" }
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
      subject: "Account Verification – ZAP DINE",
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2>Hi ${user.firstname},</h2>
          <p>Click the button below to verify your email again:</p>
          <a href="${verifyLink}" style="color: white; background: green; padding: 10px 15px; border-radius: 5px; text-decoration: none;">Verify Email</a>
          <p>This link will expire in 1 hour.</p>
           <p>If you didn’t request this, please ignore this email.</p>
      <p>If you have any questions, feel free to contact us at <a href="mailto:contact@aristostechindia.com">contact@aristostechindia.com</a>.</p>
      <hr>
      <p style="font-size: 12px; color: gray;">© 2025 Zap-Dine. All rights reserved.</p>
        </div>
      `,
    });

    return res.status(200).json({ success: true, message: "Verification email resent!" });
  } catch (err) {
    console.error("Resend Error:", err);
    return res.status(500).json({ success: false, message: "Error resending verification email" });
  }
};


export const LoginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required!",
      });
    }

    // 2. Check if user exists
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Email or password is incorrect.",
      });
    }
    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before logging in!",
      });
    }

    // 3. Validate password
    const isPasswordMatch = await bcryptjs.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(400).json({
        success: false,
        message: "Email or password is incorrect.",
      });
    }

    // 4. Generate JWT
    const AccessToken = jwt.sign(
      {
        user: {
          firstname: user.firstname,
          lastname: user.lastname,
          email: user.email,
          mobilenumber: user.mobilenumber,
          id: user._id,
        },
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "1day" }
    );

    // 5. Set JWT in httpOnly cookie
    res.cookie("AccessToken", AccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    // 6. Success response
    return res.status(200).json({
      success: true,
      message: "Login successful!",
      AccessToken: AccessToken,
    });
  } catch (error) {
    console.error("Login error:", error);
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

export const CurrentUser = async (req, res) => {
  let GetExistUserData = await UserModel.findOne({ _id: req.user.id });

  res.status(200).json({ success: true, data: GetExistUserData });
};

// Middleware to get user from auth token
export const getUserPlanStatus = async (req, res) => {
  const user = await UserModel.findById(req.user.id);
  if (!user) return res.status(404).json({ error: "User not found" });

  const isActive = user.planDetails?.isActive && new Date(user.planDetails.expiresAt) > new Date();
  res.json({ isActive });
};


// 📌 Get All Users (with pagination & search)
// export const GetAllUsers = async (req, res) => {
//   try {
//     const { page = 1, limit = 10, search = "" } = req.query;

//     // Convert to numbers
//     const pageNum = parseInt(page, 10);
//     const limitNum = parseInt(limit, 10);

//     // Search filter (by name, email, or mobile)
//     const searchFilter = search
//       ? {
//           $or: [
//             { firstname: { $regex: search, $options: "i" } },
//             { lastname: { $regex: search, $options: "i" } },
//             { email: { $regex: search, $options: "i" } },
//             { mobilenumber: { $regex: search, $options: "i" } },
//           ],
//         }
//       : {};

//     // Fetch users with pagination & exclude password
//     const users = await UserModel.find(searchFilter)
//       .select("-password") // exclude password field
//       .skip((pageNum - 1) * limitNum)
//       .limit(limitNum)
//       .sort({ createdAt: -1 });

//     // Count total documents for pagination
//     const totalUsers = await UserModel.countDocuments(searchFilter);

//     res.status(200).json({
//       success: true,
//       data: users,
//       pagination: {
//         totalUsers,
//         totalPages: Math.ceil(totalUsers / limitNum),
//         currentPage: pageNum,
//         pageSize: limitNum,
//       },
//     });
//   } catch (error) {
//     console.error("GetAllUsers Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//     });
//   }
// };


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
    const { firstname, lastname, email, mobilenumber, password, isVerified } = req.body;

    if (!firstname || !lastname || !email || !mobilenumber || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const existingUser = await UserModel.findOne({ $or: [{ email }, { mobilenumber }] });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    const newUser = new UserModel({
      firstname,
      lastname,
      email: email.toLowerCase().trim(),
      mobilenumber,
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
        lastname: savedUser.lastname,
        email: savedUser.email,
        mobilenumber: savedUser.mobilenumber,
        isVerified: savedUser.isVerified,
      },
    });
  } catch (error) {
    console.error("Admin Create User Error:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};


// routes/superAdmin.js

export const GetSpecificUserData= async (req, res) => {
  try {
    const { id } = req.params;
    const user = await UserModel.findById(id);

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
