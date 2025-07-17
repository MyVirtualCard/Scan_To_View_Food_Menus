import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
  },
  shopUsername: {
    type: String,
    required: true,
  },
  items:{
    type:Array,
    required:true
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
  subTotal: {
    type: Number,
    required: true,
  },
  tax: {
    cgst: {
      type: Number,
      default: 0,
    },
    sgst: {
      type: Number,
      default: 0,
    }
  },
  totalAmount: {
    type: Number,
    required: true,
  },
  amountInWords: {
    type: String,
  },
  date: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model("Order", orderSchema);
