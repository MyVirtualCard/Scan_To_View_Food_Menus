import ClientsAuthModel from "../models/ClientsAuth.model.js";
import ShopModel from "../models/Shop.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import crypto from "crypto";
import { v4 as uuidv4 } from "uuid";
// Helper to generate 6-digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000);




export const registerClient = async (req, res) => {
  try {
    let { shopUsername } = req.params;
    const { fullName, phone, email, password } = req.body;

    // 1. Find shop
    const shop = await ShopModel.findOne({ shopUsername });
    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found!",
      });
    }

    // 2. Check existing client (by email + shopId)
    const exist = await ClientsAuthModel.findOne({
      email,
      shopId: shop._id,
    });
    if (exist) {
      return res.status(400).json({
        success: false,
        message: "Client already registered!",
      });
    }

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Generate OTP
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiry

    // 5. Create client (unverified initially)
    const client = new ClientsAuthModel({
      shopId: shop._id,
      shopUsername: shop.shopUsername,
      fullName,
      phone,
      email,
      password: hashedPassword,
      otp,
      otpExpiry,
      isVerified: false,
    });

    await client.save();

    // 6. Send OTP via email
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
      to: client.email,
      subject: `🔐 Verify your email - ${shop.shopName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width:600px; margin:auto; padding:20px; background:#f9f9f9; border-radius:8px;">
          <h2 style="color:#2563EB;">Hello ${client.name},</h2>
          <p>Thank you for registering at <b>${shop.shopName}</b> 🛍</p>
          <p>Please verify your email using the OTP below:</p>
          <h1 style="text-align:center; color:#111827; letter-spacing:5px;">${otp}</h1>
          <p style="text-align:center; color:#6B7280;">This OTP will expire in 10 minutes.</p>
          <br/>
          <p>If you did not request this, please ignore this email.</p>
        </div>
      `,
    });

    res.status(201).json({
      success: true,
      message: "Client registered! Please verify OTP sent to your email.",
      clientId: client._id,
    });
  } catch (error) {
    console.error("Client Register Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// 1️⃣ Request OTP for Reset Password
export const resetPasswordRequest = async (req, res) => {
  try {
    let { shopUsername } = req.params;
    const { email } = req.body;

    const shop = await ShopModel.findOne({ shopUsername });
    if (!shop)
      return res
        .status(404)
        .json({ success: false, message: "Shop not found!" });

    const client = await ClientsAuthModel.findOne({ email, shopId: shop._id });
    if (!client)
      return res
        .status(404)
        .json({ success: false, message: "Client not found!" });

    // Generate OTP and expiry
    const otp = generateOTP();
    client.otp = otp;
    client.otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    await client.save();

    // Send OTP via email
    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com",
      port: 465,
      secure: true,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
    });

    await transporter.sendMail({
      from: "noreply@aristostechindia.com",
      to: client.email,
      subject: `🔑 Reset your password - ${shop.shopName}`,
      html: `
        <div style="font-family: Arial; max-width:600px; margin:auto; padding:20px; background:#f9f9f9; border-radius:8px;">
          <h2 style="color:#2563EB;">Hello ${client.name},</h2>
          <p>Use the OTP below to reset your password for <b>${shop.shopName}</b>:</p>
          <h1 style="text-align:center; letter-spacing:5px;">${otp}</h1>
          <p style="text-align:center; color:#6B7280;">OTP expires in 10 minutes</p>
        </div>
      `,
    });

    res
      .status(200)
      .json({
        success: true,
        message: "OTP sent to your email",
        clientId: client._id,
      });
  } catch (err) {
    console.error("Reset Password Request Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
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

// ✅ Verify OTP
export const verifyClientOtp = async (req, res) => {
  try {
    const { clientId, otp } = req.body;

    const client = await ClientsAuthModel.findById(clientId);
    if (!client)
      return res
        .status(404)
        .json({ success: false, message: "Client not found!" });

    if (client.isVerified)
      return res
        .status(400)
        .json({ success: false, message: "Already verified!" });

    if (client.otp !== otp || client.otpExpiry < new Date()) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid or expired OTP!" });
    }

    // ✅ Mark verified
    client.isVerified = true;
    client.otp = null;
    client.otpExpiry = null;
    await client.save();

    // ✅ Generate JWT token after verification
    const token = jwt.sign(
      {
        clientId: client._id,
        shopId: client.shopId,
        shopUsername: client.shopUsername,
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("clientToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    res.json({ success: true, message: "Email verified & logged in!", client });
  } catch (error) {
    console.error("Verify OTP Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
// ✅ Resend OTP
export const resendClientOtp = async (req, res) => {
  try {
    const { clientId } = req.body;

    const client = await ClientsAuthModel.findById(clientId);
    if (!client) {
      return res
        .status(404)
        .json({ success: false, message: "Client not found!" });
    }

    if (client.isVerified) {
      return res
        .status(400)
        .json({ success: false, message: "Client already verified!" });
    }

    // Generate new OTP
    const otp = Math.floor(100000 + Math.random() * 900000);
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    client.otp = otp;
    client.otpExpiry = otpExpiry;
    await client.save();

    // Send OTP via email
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
      to: client.email,
      subject: `🔄 Resend OTP - Verify your email`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width:600px; margin:auto; padding:20px; background:#f9f9f9; border-radius:8px;">
          <h2 style="color:#2563EB;">Hello ${client.name},</h2>
          <p>You requested a new OTP for verification.</p>
          <h1 style="text-align:center; color:#111827; letter-spacing:5px;">${otp}</h1>
          <p style="text-align:center; color:#6B7280;">This OTP will expire in 10 minutes.</p>
        </div>
      `,
    });

    res.json({ success: true, message: "New OTP sent successfully!" });
  } catch (error) {
    console.error("Resend OTP Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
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
export const loginClient = async (req, res) => {
  try {
    let { shopUsername } = req.params;
    const { email, password } = req.body;
    console.log(req.body);

    // 1. Find shop
    const shop = await ShopModel.findOne({ shopUsername });
    if (!shop)
      return res
        .status(404)
        .json({ success: false, message: "Shop not found!" });

    // 2. Find client
    const client = await ClientsAuthModel.findOne({
      email: req.body.identifier,
    });
    if (!client)
      return res
        .status(400)
        .json({ success: false, message: "User Not Found!" });

    // ✅ Must be verified first
    if (!client.isVerified) {
      return res
        .status(403)
        .json({
          success: false,
          message: "Please verify your email before login!",
        });
    }

    // 3. Compare password
    const isMatch = await bcrypt.compare(password, client.password);
    if (!isMatch)
      return res
        .status(400)
        .json({ success: false, message: "Invalid password!" });

    // 4. Generate JWT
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
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    res.json({
      success: true,
      message: "Login successful!",
      client: {
        _id: client._id,
        name: client.name,
        email: client.email,
        phone: client.phone,
      },
    });
  } catch (error) {
    console.error("Client Login Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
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






// ✅ Get current client profile
// export const createGuestClient = async (req, res) => {
//   try {
//     const { shopId, email, phone, fullName line1, line2, city, pincode } = req.body;
//     let guestId = req.cookies.guestId;
//     let client;

//     if (guestId) {
//       client = await ClientsAuthModel.findOne({ shopId, _id: guestId, isGuest: true });
//     }

//     if (!client) {
//       client = await ClientsAuthModel.create({
//         shopId,
//         email,
//         phone,
//         fullName,
//         line1,
//         line2,
//         city,
//         pincode,
//         isGuest: true,
//         isVerified: true,
//       });

//       res.cookie("guestId", client._id.toString(), {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === "production",
//         sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
//         maxAge: 30 * 24 * 60 * 60 * 1000,
//       });
//     }

//     // 🔑 Issue JWT token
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

//     res.cookie("clientToken", token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       maxAge: 30 * 24 * 60 * 60 * 1000,
//       sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
//     });

//     return res.json({
//       success: true,
//       message: "Guest client linked to browser session",
//       client,
//       token, // optionally send token in response
//     });
//   } catch (err) {
//     console.error("❌ Error creating guest client:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

export const createGuestClient = async (req, res) => {
  try {
    const { shopId, email, phone, fullName, line1, line2, city, pincode } = req.body;

    let client;

    // 1️⃣ Check if a client with this email already exists
    if (email) {
      client = await ClientsAuthModel.findOne({ email });

      if (client) {
        // ✅ Email exists → treat as "auto login"
        const token = jwt.sign(
          {
            clientId: client._id,
            shopId: client.shopId,
            isGuest: client.isGuest,
            email: client.email,
            phone: client.phone,
            fullName: client.fullName,
          
          },
          process.env.JWT_ACCESS_TOKEN_SECRET,
          { expiresIn: "7d" }
        );

        res.cookie("clientToken", token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          maxAge: 30 * 24 * 60 * 60 * 1000,
          sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        });

        return res.json({
          success: true,
          message: "Existing client logged in",
          client,
          token,
        });
      }
    }

    // 2️⃣ If no existing client → create new guest
    client = await ClientsAuthModel.create({
      shopId,
      email,
      phone,
      fullName,
 
      line1,
      line2,
      city,
      pincode,
      isGuest: true,
      isVerified: true,
    });

    // 🔑 Generate JWT for new guest
    const token = jwt.sign(
      {
        clientId: client._id,
        shopId: client.shopId,
        isGuest: client.isGuest,
        email: client.email,
        phone: client.phone,
        fullName: client.fullName,
      
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    // 💾 Set cookies
    res.cookie("guestId", client._id.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    res.cookie("clientToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    res.json({
      success: true,
      message: "Guest client created and linked",
      client,
      token,
    });
  } catch (err) {
    console.error("❌ Error creating guest client:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
// POST /api/clients/login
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

export const getClientMe = async (req, res) => {
  try {
    const client = await ClientsAuthModel.findById(req.clientId).select(
      "name email phone fullName line1 line2 city pincode  isVerified"
    );

    if (!client)
      return res
        .status(404)
        .json({ success: false, message: "User not found!" });

    res.json({ success: true, client });
  } catch (error) {
    console.error("Get Client Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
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
