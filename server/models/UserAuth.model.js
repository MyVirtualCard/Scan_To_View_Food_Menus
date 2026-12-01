// import mongoose from "mongoose";

// let UserShema = new mongoose.Schema(
//   {
//     firstname: {
//       type: String,
//       required: [true, "Please add your firstName"],
//     },
//     username: {
//       type: String,
//       required: [true, "Please add a username"],
//       unique: [true, "Username already exists!"],
//       lowercase: true, // store in lowercase to avoid duplicates
//       trim: true,
//     },
//     email: {
//       type: String,
//       required: [true, "Please add the user Email Address"],
//       unique: [true, "Email Address already exists!"],
//       lowercase: true, // ✅ This automatically stores it in lowercase
//       trim: true,
//     },
//     mobilenumber: {
//       type: Number,
//       required: [true, "Please add the user Mobile Number"],
//       // unique: [true, "Mobile Number already exists!"],

//       trim: true,
//     },
//     password: {
//       type: String,
//       required: [true, "Please add the user password"],
//       trim: true,
//     },
//     isVerified: {
//       type: Boolean,
//       default: false,
//     },

//     // ✅ Add role field
//     subscription: {
//       planName: { type: String, default: null },
//       paymentMethod: { type: String, default: null },
//       duration: {
//         type: String,
//         enum: ["30 Days", "1M", "3M", "6M", "1Y"],
//         required: false,
//       },
//       startDate: { type: Date, default: null },
//       endDate: { type: Date, default: null },
//       status: {
//         type: String,
//         enum: ["active", "expired", "none"],
//         default: "none",
//       },
//     },

//     // ✅ Free Demo
//     freeDemo: {
//       used: {
//         type: Boolean,
//         default: false,
//       },
//       status: {
//         type: String,
//         enum: ["active", "expired", "none"],
//         default: "none",
//       },
//       startDate: {
//         type: Date,
//         default: null,
//       },
//       endDate: {
//         type: Date,
//         default: null,
//       },
//     },
//     role: {
//       type: String,
//       enum: ["user", "super-admin", "affiliate"],
//       default: "user",
//     },
//   },
//   { timestamps: true },
// );

// let UserModel = mongoose.model("User", UserShema);
// export default UserModel;

import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    firstname: {
      type: String,
      required: [true, "Please add your first name"],
      trim: true,
    },

    username: {
      type: String,
      required: [true, "Please add a username"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Please add the user email address"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    mobilenumber: {
      type: String,
      required: [true, "Please add the user mobile number"],
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Please add the user password"],
      trim: true,
      select: false,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    // =========================================
    // SUBSCRIPTION SUMMARY
    // Full details are stored in Subscription collection
    // =========================================

    subscription: {
      subscriptionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subscription",
        default: null,
      },

      planName: {
        type: String,
        default: null,
      },

      purchaseType: {
        type: String,
        enum: ["base", "renewal"],
        default: "base",
      },

      billingCycle: {
        type: String,
        enum: ["monthly", "yearly"],
        default: null,
      },

      duration: {
        type: String,
        enum: ["30 Days", "1M", "3M", "6M", "1Y"],
        default: null,
      },

      paymentMode: {
        type: String,
        enum: ["full", "installment"],
        default: null,
      },

      paymentMethod: {
        type: String,
        default: null,
      },

      // Financial summary
      basePrice: {
        type: Number,
        default: 0,
        min: 0,
      },

      gstRate: {
        type: Number,
        default: 18,
      },

      gst: {
        type: Number,
        default: 0,
        min: 0,
      },

      amount: {
        type: Number,
        default: 0,
        min: 0,
      },

      paidAmount: {
        type: Number,
        default: 0,
        min: 0,
      },

      balanceAmount: {
        type: Number,
        default: 0,
        min: 0,
      },

      paymentStatus: {
        type: String,
        enum: ["unpaid", "partially_paid", "paid", "refunded"],
        default: "unpaid",
      },

      // Subscription access dates
      startDate: {
        type: Date,
        default: null,
      },

      endDate: {
        type: Date,
        default: null,
      },

      accessStartDate: {
        type: Date,
        default: null,
      },

      accessEndDate: {
        type: Date,
        default: null,
      },

      contractEndDate: {
        type: Date,
        default: null,
      },

      nextDueDate: {
        type: Date,
        default: null,
      },

      lastPaymentDate: {
        type: Date,
        default: null,
      },

      invoiceNumber: {
        type: String,
        default: null,
      },

      status: {
        type: String,
        enum: [
          "none",
          "pending",
          "active",
          "grace",
          "suspended",
          "expired",
          "cancelled",
          "failed",
        ],
        default: "none",
      },
    },

    // =========================================
    // FREE DEMO
    // =========================================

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

    // =========================================
    // USER ROLE
    // =========================================

    role: {
      type: String,
      enum: ["user", "super-admin", "affiliate"],
      default: "user",
    },
  },
  {
    timestamps: true,
  },
);

const UserModel = mongoose.model("User", UserSchema);

export default UserModel;
