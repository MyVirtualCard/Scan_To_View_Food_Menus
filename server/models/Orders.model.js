
// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema(
//   {
//     clientId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Client",
//       required: true,
//     },
//     shopId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Shop",
//       required: true,
//     },
//     shopUsername: { type: String, required: true },

//     orderId: { type: String, unique: true },

//     // items: { type: Array, required: true },
//     items: [
//   {
//     productId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Item",
//       required: true,
//     },
//     name: String,
//     image: String,

//     variantId: mongoose.Schema.Types.ObjectId,
//     variantName: String,

//     price: Number,
//     quantity: Number,
//     total: Number,
//   }
// ],
//     // ✅ raw version (for auditing/debugging, not used in UI)
//     clothItems: { type: Array, default: [] },
//       groceryItems: { type: Array, default: [] },
//     deliveryAddress: {
//   fullName: { type: String, required: true },
//   phone: { type: String, required: true },

//   line1: { type: String, required: true },
//   line2: { type: String },

//   city: { type: String, required: true },
//   state: { type: String, required: true },
//   country: { type: String, default: "India" },
//   pincode: { type: String, required: true },

//   landmark: { type: String },

//   geo: {
//     lat: Number,
//     lng: Number,
//   },
// },

//     // Billing breakdown
//     subTotal: Number,
//     discount: Number,
//     deliveryCharge: Number,
//     gst: Number,
//     grandTotal: Number,

//     totalAmount: { type: Number, required: true }, // kept for backward compatibility

//     paymentMethod: {
//       type: String,
//       enum: ["cod", "razorpay", "stripe"],
//       default: "cod",
//     },
//     paymentInfo: {
//       razorpay_order_id: String,
//       razorpay_payment_id: String,
//       razorpay_signature: String,
//       stripe_session_id: String,
//     },
//     status: {
//   type: String,
//   enum: [
//     "pending",
//     "paid",
//     "confirmed",
//     "shipped",
//     "out_for_delivery",
//     "delivered",
//     "cancelled",
//     "refunded",
//     "failed"
//   ],
//   default: "pending",
// },

//     deliveryOtp: { type: String },
//     deliveryLog: [
//       {
//         deliveredAt: { type: Date },
//         deliveryPerson: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//         note: String,
//       },
//     ],

//     isGuest: { type: Boolean, default: false },
//   },
//   { timestamps: true }
// );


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

items: [
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    productType: String,
    name: String,
    image: String,
    price: Number,
    quantity: Number,
    selectedVariant: {
      type: Object,
      default: null,
    },
  },
],

    deliveryAddress: {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },

      line1: { type: String, required: true },
      line2: String,

      city: { type: String, required: true },
      state: { type: String, required: true },
      country: { type: String, default: "India" },
      pincode: { type: String, required: true },

      landmark: String,

      geo: {
        lat: Number,
        lng: Number,
      },
    },

    // Billing
    subTotal: Number,
    discount: Number,
    deliveryCharge: Number,
    gst: Number,
    grandTotal: Number,
    totalAmount: { type: Number, required: true },

    currency: { type: String, default: "INR" },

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
        "paid",
        "confirmed",
        "shipped",
        "out_for_delivery",
        "delivered",
        "cancelled",
        "refunded",
        "failed",
      ],
      default: "pending",
    },

    deliveryOtp: String,

    deliveryLog: [
      {
        deliveredAt: Date,
        deliveryPerson: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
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
orderSchema.index({ shopId: 1, orderId: 1 }, { unique: true });
orderSchema.index({ shopId: 1, createdAt: -1 });
orderSchema.index({ clientId: 1, createdAt: -1 });
orderSchema.index({ orderId: 1 }, { unique: true });

export default mongoose.model("Order", orderSchema);
