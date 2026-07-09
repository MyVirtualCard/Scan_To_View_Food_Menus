import mongoose from "mongoose";

let UserShema = new mongoose.Schema(
  {
    firstname: {
      type: String,
      required: [true, "Please add your firstName"],
    },
    username: {
      type: String,
      required: [true, "Please add a username"],
      unique: [true, "Username already exists!"],
      lowercase: true, // store in lowercase to avoid duplicates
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
      // unique: [true, "Mobile Number already exists!"],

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
    // subscription: {
    //   planName: { type: String, default: null },
    //   paymentMethod: { type: String, default: null },
    //   duration: {
    //     type: String,
    //     enum: ["1M", "3M", "6M", "1Y"],
    //     required: false,
    //   },
    //   startDate: { type: Date, default: null },
    //   endDate: { type: Date, default: null },
    //   status: {
    //     type: String,
    //     enum: ["active", "expired", "none"],
    //     default: "none",
    //   },
    // },
    // ✅ Add role field
   subscription: {
  planName: { type: String, default: null },
  paymentMethod: { type: String, default: null },
  duration: {
    type: String,
    enum: ["30 Days","1M", "3M", "6M", "1Y"],
    required: false,
  },
  startDate: { type: Date, default: null },
  endDate: { type: Date, default: null },
  status: {
    type: String,
    enum: ["active", "expired", "none"],
    default: "none",
  },
},

// ✅ Free Demo
freeDemo: {
  used: {
    type: Boolean,
    default: false,
  },
  status: {
    type: String,
    enum: ["active", "expired", "none"],
    default: "none",
  },
  startDate: {
    type: Date,
    default: null,
  },
  endDate: {
    type: Date,
    default: null,
  },
},
    role: {
      type: String,
      enum: ["user", "super-admin","affiliate"],
      default: "user",
    },
  },
  { timestamps: true }
);

let UserModel = mongoose.model("User", UserShema);
export default UserModel;
