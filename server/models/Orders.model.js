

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

// items: [
//   {
//     productId: {
//       type: mongoose.Schema.Types.ObjectId,
//       required: true,
//     },
//     productType: String,
//     name: String,
//     image: String,
//     price: Number,
//     quantity: Number,
//     selectedVariant: {
//       type: Object,
//       default: null,
//     },
//   },
// ],

//     deliveryAddress: {
//       fullName: { type: String, required: true },
//       phone: { type: String, required: true },

//       line1: { type: String, required: true },
//       line2: String,

//       city: { type: String, required: true },
//       state: { type: String, required: true },
//       country: { type: String, default: "India" },
//       pincode: { type: String, required: true },

//       landmark: String,

//       geo: {
//         lat: Number,
//         lng: Number,
//       },
//     },

//     // Billing
//     subTotal: Number,
//     discount: Number,
//     deliveryCharge: Number,
//     gst: Number,
//     grandTotal: Number,
//     totalAmount: { type: Number, required: true },

//     currency: { type: String, default: "INR" },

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
//       type: String,
//       enum: [
//         "pending",
//         "paid",
//         "confirmed",
//         "shipped",
//         "out_for_delivery",
//         "delivered",
//         "cancelled",
//         "refunded",
//         "failed",
//       ],
//       default: "pending",
//     },

//     deliveryOtp: String,

//     deliveryLog: [
//       {
//         deliveredAt: Date,
//         deliveryPerson: {
//           type: mongoose.Schema.Types.ObjectId,
//           ref: "User",
//         },
//         note: String,
//       },
//     ],

//     isGuest: { type: Boolean, default: false },
//   },
//   { timestamps: true }
// );
// // Per-shop incremental orderId
// orderSchema.pre("save", async function (next) {
//   if (!this.orderId) {
//     const lastOrder = await mongoose.models.Order.findOne({
//       shopId: this.shopId,
//     })
//       .sort({ createdAt: -1 })
//       .select("orderId");

//     let nextNumber = 1;
//     if (lastOrder && lastOrder.orderId) {
//       const parts = lastOrder.orderId.split("-");
//       const numPart = parts[parts.length - 1];
//       const parsed = parseInt(numPart, 10);
//       if (!isNaN(parsed)) nextNumber = parsed + 1;
//     }

//     this.orderId = `${(this.shopUsername || "").slice(0, 5)}-${String(
//       nextNumber
//     ).padStart(3, "0")}`;
//   }
//   next();
// });
// orderSchema.index({ shopId: 1, orderId: 1 }, { unique: true });
// orderSchema.index({ shopId: 1, createdAt: -1 });
// orderSchema.index({ clientId: 1, createdAt: -1 });
// orderSchema.index({ orderId: 1 }, { unique: true });

// export default mongoose.model("Order", orderSchema);


import mongoose from "mongoose";

// const orderItemSchema = new mongoose.Schema(
//   {
//     productId: {
//       type: mongoose.Schema.Types.ObjectId,
//       required: true,
//     },

//     productType: String,
//     name: String,
//     image: String,

//     quantity: {
//       type: Number,
//       required: true,
//       min: 1,
//     },

//     unitPrice: {
//       type: Number,
//       required: true,
//     },

//     finalPrice: {
//       type: Number,
//       required: true,
//     },

//     variantId: {
//       type: mongoose.Schema.Types.ObjectId,
//       default: null,
//     },

//     selectedVariant: {
//       type: Object,
//       default: null,
//     },
//   },
//   { _id: false }
// );
const orderItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    productName: {
      type: String,
      required: true,
    },

    productSlug: {
      type: String,
    },

    productType: {
      type: String,
    },

    variantId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    selectedVariant: {
      type: String,   // 👈 store readable snapshot string
      default: null,
    },

    sku: {
      type: String,
      default: null,
    },

    image: {
      type: String,
      default: null,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    unitPrice: {
      type: Number,
      required: true,
    },

    mrp: {
      type: Number,
      required: true,
    },

    discount: {
      type: Number,
      default: 0,
    },

    gst: {
      type: Number,
      default: 0,
    },

    gstAmount: {
      type: Number,
      default: 0,
    },

    finalPrice: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);
const orderSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      default: null, // 🔥 guest allowed
    },

    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
    },

    shopUsername: {
      type: String,
      required: true,
    },

    orderId: {
      type: String,
      unique: true,
    },

    items: {
      type: [orderItemSchema],
      required: true,
      validate: v => Array.isArray(v) && v.length > 0,
    },

    // 🔥 DELIVERY ADDRESS (Conditional Required)
    deliveryAddress: {
      fullName: {
        type: String,
        required: function () {
          return this.status !== "pending";
        },
      },

      phone: {
        type: String,
        required: function () {
          return this.status !== "pending";
        },
      },

      line1: {
        type: String,
        required: function () {
          return this.status !== "pending";
        },
      },

      line2: String,

      city: {
        type: String,
        required: function () {
          return this.status !== "pending";
        },
      },

      state: {
        type: String,
        required: function () {
          return this.status !== "pending";
        },
      },

      country: {
        type: String,
        default: "India",
      },

      pincode: {
        type: String,
        required: function () {
          return this.status !== "pending";
        },
      },

      landmark: String,

      geo: {
        lat: Number,
        lng: Number,
      },
    },

    subTotal: {
      type: Number,
      default: 0,
    },

    discount: {
      type: Number,
      default: 0,
    },

    deliveryCharge: {
      type: Number,
      default: 0,
    },

    gst: {
      type: Number,
      default: 0,
    },

    grandTotal: {
      type: Number,
      default: 0,
    },

    totalAmount: {
      type: Number,
      required: true,
    },

    currency: {
      type: String,
      default: "INR",
    },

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

    isGuest: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);
// orderSchema.pre("save", async function (next) {
//   if (!this.orderId) {
//     const count = await mongoose.models.Order.countDocuments({
//       shopId: this.shopId,
//     });

//     this.orderId = `${(this.shopUsername || "")
//       .slice(0, 5)
//       .toUpperCase()}-${String(count + 1).padStart(4, "0")}`;
//   }
//   next();
// });
orderSchema.index({ shopId: 1, orderId: 1 }, { unique: true });
orderSchema.index({ shopId: 1, createdAt: -1 });
orderSchema.index({ clientId: 1, createdAt: -1 });
orderSchema.index({ status: 1 });

export default mongoose.model("Order", orderSchema);