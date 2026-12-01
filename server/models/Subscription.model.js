// import mongoose from "mongoose";

// const subscriptionSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     username: {
//       type: String,
//       required: [true, "Please add a username"],
//       // unique: [true, "Username already exists!"],
//       lowercase: true, // store in lowercase to avoid duplicates
//       trim: true,
//     },

//     planName: { type: String, required: true }, // Welcome, Starter, Business, Premium

//     duration: {
//       type: String,
//         enum: ["30 Days","1M", "3M", "6M", "1Y", "UNLIMITED","Life_Time"], // 👈 add UNLIMITED
//       required: true,
//     },

//     basePrice: { type: Number, required: true }, // ✅ store base amount before GST
//     gst: { type: Number, required: true }, // ✅ GST (18%)
//     amount: { type: Number, required: true }, // ✅ final amount = base + GST

//     // Payment Info
//     orderId: { type: String }, // Razorpay / PhonePe order id
//     paymentId: { type: String }, // Razorpay paymentId / PhonePe txnId / offline ref

//     paymentMethod: {
//       type: String,
//       enum: ["razorpay","online", "offline", "free","free-demo"], // 👈 add free
//       required: true,
//     },

//     status: {
//       type: String,
//       enum: ["active", "expired", "pending", "failed"],
//       default: "pending",
//     },
//     couponCode: { type: String, default: null },
//     discount: { type: Number, default: 0 },

//     startDate: { type: Date, default: Date.now },
//     endDate: { type: Date },

//     // Invoice & Receipts
//     invoiceNumber: { type: String }, // ✅ helpful for download & tracking
//     receiptUrl: { type: String },

//     // Notifications
//     notifiedBeforeExpiry: { type: Boolean, default: false },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Subscription", subscriptionSchema);

// const installmentSchema = new mongoose.Schema(
//   {
//     number: {
//       type: Number,
//       required: true,
//       min: 1,
//       max: 6,
//     },
//     dueDate: {
//       type: Date,
//       required: true,
//     },
//     baseAmount: {
//       type: Number,
//       required: true,
//       min: 0,
//     },
//     gstAmount: {
//       type: Number,
//       required: true,
//       min: 0,
//     },
//     totalAmount: {
//       type: Number,
//       required: true,
//       min: 0,
//     },
//     status: {
//       type: String,
//       enum: ["pending", "order_created", "paid", "failed", "overdue"],
//       default: "pending",
//     },
//     orderId: {
//       type: String,
//       default: null,
//     },
//     paymentId: {
//       type: String,
//       default: null,
//     },
//     paidAt: {
//       type: Date,
//       default: null,
//     },
//     failureReason: {
//       type: String,
//       default: null,
//     },
//   },
//   { _id: false },
// );

// const paymentSchema = new mongoose.Schema(
//   {
//     orderId: {
//       type: String,
//       required: true,
//     },
//     paymentId: {
//       type: String,
//       required: true,
//     },
//     installmentNumber: {
//       type: Number,
//       min: 1,
//       max: 6,
//     },
//     amount: {
//       type: Number,
//       required: true,
//       min: 0,
//     },
//     currency: {
//       type: String,
//       default: "INR",
//     },
//     method: {
//       type: String,
//       default: "razorpay",
//     },
//     paidAt: {
//       type: Date,
//       default: Date.now,
//     },
//   },
//   { _id: false },
// );

import mongoose from "mongoose";

const installmentSchema = new mongoose.Schema(
  {
    number: {
      type: Number,
      required: true,
      min: 1,
      max: 6,
    },

    // Monthly payment due date
    dueDate: {
      type: Date,
      required: true,
    },

    // Two-month access granted after successful payment
    accessStartDate: {
      type: Date,
      default: null,
    },
    accessEndDate: {
      type: Date,
      default: null,
    },

    baseAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    gstAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: ["pending", "order_created", "paid", "failed", "overdue"],
      default: "pending",
    },

    orderId: {
      type: String,
      default: null,
    },
    paymentId: {
      type: String,
      default: null,
    },
    paidAt: {
      type: Date,
      default: null,
    },
    failureReason: {
      type: String,
      default: null,
    },
  },
  { _id: false },
);

const paymentSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
    },
    paymentId: {
      type: String,
      required: true,
    },
    installmentNumber: {
      type: Number,
      min: 1,
      max: 6,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: "INR",
    },
    method: {
      type: String,
      default: "razorpay",
    },
    paidAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);

const subscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    username: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    planName: {
      type: String,
      enum: [
        "Welcome",
        "Starter",
        "Business",
        "Premium",
        "Free Plan",
        "Free Demo",
        "Welcome Plan",
        "Starter Plan",
        "Business Plan",
        "Premium Plan",
      ],
      required: true,
    },

    duration: {
      type: String,
      enum: ["30 Days", "1M", "3M", "6M", "1Y", "UNLIMITED", "Life_Time"],
      required: true,
    },

    // Purchase / renewal tracking
    purchaseType: {
      type: String,
      enum: ["base", "renewal", "upgrade", "admin"],
      default: "base",
      index: true,
    },

    renewalOf: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subscription",
      default: null,
    },

    billingCycle: {
      type: String,
      enum: ["monthly", "yearly", "lifetime", "demo"],
      default: "yearly",
    },

    paymentMode: {
      type: String,
      enum: ["full", "installment", "offline", "free"],
      default: "full",
    },

    // Pricing (INR)
    basePrice: {
      type: Number,
      required: true,
      min: 0,
    },

    gstRate: {
      type: Number,
      default: 18,
    },

    gst: {
      type: Number,
      required: true,
      min: 0,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    discount: {
      type: Number,
      default: 0,
      min: 0,
    },

    couponCode: {
      type: String,
      default: null,
    },

    // Payment totals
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
      enum: ["unpaid", "partially_paid", "paid", "refunded", "cancelled"],
      default: "unpaid",
      index: true,
    },

    paymentMethod: {
      type: String,
      enum: ["razorpay", "online", "offline", "free", "free-demo"],
      required: true,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "active",
        "expired",
        "failed",
        "cancelled",
        "suspended",
      ],
      default: "pending",
      index: true,
    },

    // Full payment compatibility
    orderId: {
      type: String,
      default: null,
    },

    paymentId: {
      type: String,
      default: null,
    },

    // Installment schedule
    installments: {
      type: [installmentSchema],
      default: [],
    },

    // Verified payment history
    payments: {
      type: [paymentSchema],
      default: [],
    },

    // Planned contract period
    contractEndDate: {
      type: Date,
      default: null,
    },

    // Actual paid entitlement period
    accessStartDate: {
      type: Date,
      default: null,
    },

    accessEndDate: {
      type: Date,
      default: null,
    },

    startDate: {
      type: Date,
      default: null,
    },

    endDate: {
      type: Date,
      default: null,
    },

    nextDueDate: {
      type: Date,
      default: null,
    },

    invoiceNumber: {
      type: String,
      default: null,
    },

    receiptUrl: {
      type: String,
      default: null,
    },

    notifiedBeforeExpiry: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

// Indexes
subscriptionSchema.index({
  userId: 1,
  createdAt: -1,
});

subscriptionSchema.index({
  endDate: 1,
});

subscriptionSchema.index({
  userId: 1,
  paymentMode: 1,
  status: 1,
  accessEndDate: 1,
});

export default mongoose.models.Subscription ||
  mongoose.model("Subscription", subscriptionSchema);
