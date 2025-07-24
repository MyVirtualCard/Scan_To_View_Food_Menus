import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
  },
  orderMethod: {
    type: String,
  },
  fullname: {
    type: String,
  },
  address: {
    type: String,
    required: true,
  },
  mobilenumber: {
    type: String,
  },
  shopUsername: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    required: true,
  },
  paymentType: {
    type: String,
    enum: ["CASH", "CARD", "UPI", "WALLET", "OTHER"],
    default: "CASH",
  },
  price: {
    type: Number,
    required: true,
  },
  discount: {
    type: Number,
    default: 0,
  },
  logo: {
    type: String,
    default: "",
  },
  subTotal: {
    type: Number,
    required: true,
  },
  tax: {
    gst: {
      type: Number,
      default: 0,
    },
    cgst: {
      type: Number,
      default: 0,
    },
    sgst: {
      type: Number,
      default: 0,
    },
  },
  totalAmount: {
    type: Number,
    required: true,
  },
  amountInWords: {
    type: String,
  },
  date: {
    type: String,
    default: "",
  },
  time: {
    type: String,
    default: "",
  },
});

export default mongoose.model("Order", orderSchema);
