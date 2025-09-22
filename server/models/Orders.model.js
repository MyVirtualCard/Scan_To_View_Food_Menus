// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema({
//   orderId: {
//     type: String,
//     required: true,
//   },
//   orderMethod: {
//     type: String,
//   },
//   fullname: {
//     type: String,
//   },
//   address: {
//     type: String,
//     required: true,
//   },
//   mobilenumber: {
//     type: String,
//   },
//   shopUsername: {
//     type: String,
//     required: true,
//   },
//   items: {
//     type: Array,
//     required: true,
//   },
//   paymentType: {
//     type: String,
//     enum: ["CASH", "CARD", "UPI", "WALLET", "OTHER"],
//     default: "CASH",
//   },
//   price: {
//     type: Number,
//     required: true,
//   },
//   discount: {
//     type: Number,
//     default: 0,
//   },
//   logo: {
//     type: String,
//     default: "",
//   },
//   subTotal: {
//     type: Number,
//     required: true,
//   },
//   tax: {
//     gst: {
//       type: Number,
//       default: 0,
//     },
//     cgst: {
//       type: Number,
//       default: 0,
//     },
//     sgst: {
//       type: Number,
//       default: 0,
//     },
//   },
//   totalAmount: {
//     type: Number,
//     required: true,
//   },
//   amountInWords: {
//     type: String,
//   },
//   date: {
//     type: String,
//     default: "",
//   },
//   time: {
//     type: String,
//     default: "",
//   },
// });

// export default mongoose.model("Order", orderSchema);

//...................................................

import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: "Client", required: true },
    shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },
    shopUsername: { type: String, required: true },

    items: {
      type:Array,
      required:true
    },

    address: {
      name: String,
      phone: String,
      line1: String,
      city: String,
      pincode: String,
    },

    totalAmount: { type: Number, required: true },

    paymentMethod: { type: String, enum: ["cod", "razorpay", "stripe"], default: "cod" },

    status: {
      type: String,
      enum: ["pending", "Confirmed", "Shipped", "Delivered", "Cancelled"],
      default: "pending",
    },

    // 🔹 OTP for delivery confirmation
    deliveryOtp: { type: String },

    // 🔹 Delivery log/batch
    deliveryLog: [
      {
        deliveredAt: { type: Date },
        deliveryPerson: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // optional
        note: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
