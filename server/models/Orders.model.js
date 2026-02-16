// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema(
//   {
//     clientId: { type: mongoose.Schema.Types.ObjectId, ref: "Client", required: true },
//     shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },

//     shopUsername: { type: String, required: true },
//  orderId: { type: String, unique: true }, // ✅ custom orderId
//     items: {
//       type:Array,
//       required:true
//     },

//     address: {
//       name: String,
//       phone: String,
//       line1: String,
//       city: String,
//       pincode: String,
//     },

//     totalAmount: { type: Number, required: true },

//     paymentMethod: { type: String, enum: ["cod", "razorpay", "stripe"], default: "cod" },

//     status: {
//       type: String,
//       enum: ["pending","Paid", "Confirmed", "Shipped", "Delivered", "Cancelled"],
//       default: "pending",
//     },

//     // 🔹 OTP for delivery confirmation
//     deliveryOtp: { type: String },

//     // 🔹 Delivery log/batch
//     deliveryLog: [
//       {
//         deliveredAt: { type: Date },
//         deliveryPerson: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // optional
//         note: String,
//       },
//     ],
//   },
//   { timestamps: true }
// );

// // 🔹 Generate per-client incremental orderId
// orderSchema.pre("save", async function (next) {
//   if (!this.orderId) {
//     const lastOrder = await mongoose.models.Order.findOne({ clientId: this.clientId })
//       .sort({ createdAt: -1 })
//       .select("orderId");

//     let nextNumber = 1;
//     if (lastOrder && lastOrder.orderId) {
//       // take the numeric part after the last '-' (handles formats like "shopu-001")
//       const parts = lastOrder.orderId.split("-");
//       const numPart = parts[parts.length - 1];
//       const parsed = parseInt(numPart, 10);
//       if (!isNaN(parsed)) nextNumber = parsed + 1;
//     }

//     this.orderId = `${(this.shopUsername || "").slice(0, 5)}-${String(nextNumber).padStart(3, "0")}`;
//   }
//   next();
// });

// export default mongoose.model("Order", orderSchema);
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: true,
    },
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
    },
    shopUsername: { type: String, required: true },

    orderId: { type: String, unique: true },

    items: { type: Array, required: true },
    // ✅ raw version (for auditing/debugging, not used in UI)
    clothItems: { type: Array, default: [] },
      groceryItems: { type: Array, default: [] },
    address: {
      name: String,
      phone: String,
      line1: String,
      city: String,
      pincode: String,
    },

    // Billing breakdown
    subTotal: Number,
    discount: Number,
    deliveryCharge: Number,
    gst: Number,
    grandTotal: Number,

    totalAmount: { type: Number, required: true }, // kept for backward compatibility

    paymentMethod: {
      type: String,
      enum: ["cod", "razorpay", "stripe"],
      default: "cod",
    },
    paymentInfo: {
      razorpay_order_id: String,
      razorpay_payment_id: String,
      razorpay_signature: String,
      stripe_session_id: String,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "Paid",
        "Confirmed",
        "Shipped",
        "Delivered",
        "Cancelled",
        "confirmed",
        "paid",
        "shipped",
        "delivered",
        "cancelled"
      ],
      default: "pending",
    },

    deliveryOtp: { type: String },
    deliveryLog: [
      {
        deliveredAt: { type: Date },
        deliveryPerson: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        note: String,
      },
    ],

    isGuest: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Per-shop incremental orderId
orderSchema.pre("save", async function (next) {
  if (!this.orderId) {
    const lastOrder = await mongoose.models.Order.findOne({
      shopId: this.shopId,
    })
      .sort({ createdAt: -1 })
      .select("orderId");

    let nextNumber = 1;
    if (lastOrder && lastOrder.orderId) {
      const parts = lastOrder.orderId.split("-");
      const numPart = parts[parts.length - 1];
      const parsed = parseInt(numPart, 10);
      if (!isNaN(parsed)) nextNumber = parsed + 1;
    }

    this.orderId = `${(this.shopUsername || "").slice(0, 5)}-${String(
      nextNumber
    ).padStart(3, "0")}`;
  }
  next();
});

orderSchema.index({ shopId: 1, createdAt: -1 });
orderSchema.index({ clientId: 1, createdAt: -1 });
orderSchema.index({ orderId: 1 }, { unique: true });
export default mongoose.model("Order", orderSchema);
