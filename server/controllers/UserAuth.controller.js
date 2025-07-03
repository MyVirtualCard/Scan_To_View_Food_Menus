import UserModel from "../models/UserAuth.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
export const RegisterUser = async (req, res) => {
  try {
    const { firstname, lastname, email, mobilenumber, password } = req.body;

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
      email,
      mobilenumber,
      password: hashedPassword,
    });

    const savedUser = await newUser.save();

    // 6. Respond
    return res.status(201).json({
      success: true,
      message: "User registered successfully!",
      data: {
        id: savedUser._id,
        firstname: savedUser.firstname,
        lastname: savedUser.lastname,
        email: savedUser.email,
        mobilenumber: savedUser.mobilenumber,
      },
    });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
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
      { expiresIn: "15m" }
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
