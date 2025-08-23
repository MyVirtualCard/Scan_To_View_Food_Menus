import mongoose from "mongoose";

let ShopSchema = new mongoose.Schema({});

let UserShema = new mongoose.Schema(
  {
    firstname: {
      type: String,
      required: [true, "Please add your firstName"],
    },
    lastname: {
      type: String,
      required: [true, "Please add your lastName"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Please add the user Email Address"],
      unique: [true, "Email Address already exists!"],
      lowercase: true, // ✅ This automatically stores it in lowercase
      trim: true,
    },
    mobilenumber: {
      type: Number,
      required: [true, "Please add the user Mobile Number"],
      unique: [true, "Mobile Number already exists!"],

      trim: true,
    },
    password: {
      type: String,
      required: [true, "Please add the user password"],
      trim: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    planDetails: {
      isActive: { type: Boolean, default: false },
      planName: {
        type: String,
        enum: ["Welcome", "Starter", "Business", "Premium"],
        required: false,
        enum: ["pending", "paid"],
        default:'pending'
      },
      paymentMode: { type: String, enum: ["online", "manual"], required: false },
      paymentStatus: {
        type: String,
        enum: ["pending", "paid"],
        default: "pending",
      },
      transactionId: { type: String }, // Razorpay ID or manual receipt
      purchasedAt: Date,
      expiresAt: Date,
    },
  },
  { timestamps: true }
);

let UserModel = mongoose.model("User", UserShema);
export default UserModel;
