import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    username: {
      type: String,
      required: [true, "Please add a username"],
      // unique: [true, "Username already exists!"],
      lowercase: true, // store in lowercase to avoid duplicates
      trim: true,
    },

    planName: { type: String, required: true }, // Welcome, Starter, Business, Premium

    duration: {
      type: String,
        enum: ["30 Days","1M", "3M", "6M", "1Y", "UNLIMITED","Life_Time"], // 👈 add UNLIMITED
      required: true,
    },

    basePrice: { type: Number, required: true }, // ✅ store base amount before GST
    gst: { type: Number, required: true }, // ✅ GST (18%)
    amount: { type: Number, required: true }, // ✅ final amount = base + GST

    // Payment Info
    orderId: { type: String }, // Razorpay / PhonePe order id
    paymentId: { type: String }, // Razorpay paymentId / PhonePe txnId / offline ref

    paymentMethod: {
      type: String,
      enum: ["razorpay","online", "offline", "free","free-demo"], // 👈 add free
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "expired", "pending", "failed"],
      default: "pending",
    },
    couponCode: { type: String, default: null },
    discount: { type: Number, default: 0 },

    startDate: { type: Date, default: Date.now },
    endDate: { type: Date },

    // Invoice & Receipts
    invoiceNumber: { type: String }, // ✅ helpful for download & tracking
    receiptUrl: { type: String },

    // Notifications
    notifiedBeforeExpiry: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Subscription", subscriptionSchema);
