// // POST /api/orders/send-to-owner
// import OrdersModel from "../models/Orders.model.js";
// export let CreateOrder = async (req, res) => {
//   const order = req.body;

//   try {
//     // Save to DB or send to admin/shop dashboard
//     await OrdersModel.create(order);

//     // (Optional) You can also send real-time updates via socket.io or notifications

//     res.status(201).json({ success: true, message: "Your Order Placed!" });
//   } catch (err) {
//     console.error(err);
//     res
//       .status(500)
//       .json({ success: false, message: "Server error:" + err.message });
//   }
// };

// export let GetOrder = async (req, res) => {
//   const { orderId } = req.params;

//   try {
//     // Save to DB or send to admin/shop dashboard
//     let order = await OrdersModel.findOne({orderId});

//     // (Optional) You can also send real-time updates via socket.io or notifications

//     res
//       .status(201)
//       .json({ success: true, data: order, message: "Your Order fetched!" });
//   } catch (err) {
//     console.error(err);
//     res
//       .status(500)
//       .json({ success: false, message: "Server error:" + err.message });
//   }
// };

// export const GetOrderFormShop=async(req,res)=>{
//    const { shopUsername } = req.params;

//   try {
//     // Save to DB or send to admin/shop dashboard
//     let order = await OrdersModel.find({shopUsername});

//     // (Optional) You can also send real-time updates via socket.io or notifications

//     res
//       .status(201)
//       .json({ success: true, data: order, message: "Your Order fetched!" });
//   } catch (err) {
//     console.error(err);
//     res
//       .status(500)
//       .json({ success: false, message: "Server error:" + err.message });
//   } 
// }

//..................................................................

import Order from "../models/Orders.model.js";
import crypto from "crypto";

// 🔹 Create new order
export const createOrder = async (req, res) => {
  try {
    const { clientId, shopId, shopUsername, items, address, totalAmount, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: "No items in order" });
    }

    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 999999).toString();

    const newOrder = new Order({
      clientId,
      shopId,
      shopUsername,
      items,
      address,
      totalAmount,
      paymentMethod,
      deliveryOtp: otp,
    });

    await newOrder.save();

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order: newOrder,
    });

    // 👉 You can also trigger SMS/Email/WhatsApp with OTP here
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔹 Get all orders (Admin/Shop)
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("clientId shopId");
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔹 Get single order by ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("clientId shopId");
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



// 🔹 Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { status, otp } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order)
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });

    const STATUS_FLOW = ["Confirmed", "Shipped", "Delivered"];
    const currentIndex = STATUS_FLOW.indexOf(order.status);
    const nextIndex = STATUS_FLOW.indexOf(status);

    // ❌ Validate status transition
    if (nextIndex === -1 || nextIndex !== currentIndex + 1) {
      return res.status(400).json({
        success: false,
        message: `Invalid status transition from ${order.status} to ${status}`,
      });
    }

    // 🔹 OTP check for Delivered status
    if (status === "Delivered") {
      if (!otp) {
        return res
          .status(400)
          .json({ success: false, message: "OTP is required to mark as Delivered" });
      }
      if (otp !== order.deliveryOtp) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid OTP" });
      }
    }

    order.status = status;
    // Clear OTP if delivered
    if (status === "Delivered") order.deliveryOtp = null;

    await order.save();

    res.json({ success: true, message: `Order marked as ${status}`, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// 🔹 Confirm delivery with OTP
export const confirmDelivery = async (req, res) => {
  try {
    const { otp, deliveryPerson, note } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    if (order.deliveryOtp !== otp) {
      return res.status(400).json({ success: false, message: "Invalid OTP!" });
    }

    order.status = "delivered";
    order.deliveryLog.push({
      deliveredAt: new Date(),
      deliveryPerson,
      note,
    });

    await order.save();

    res.json({ success: true, message: "Order delivered successfully", order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// controllers/orderController.js
export const verifyOrderOtp = async (req, res) => {
  try {
    const { orderId, otp } = req.body;

    const order = await Order.findById({_id:orderId});
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    if (order.deliveryOtp === otp) {
      order.status = "Delivered";
      order.deliveryOtp = null; // clear otp after success
      await order.save();
      return res.json({ success: true, message: "OTP Verified, Order Delivered", order });
    } else {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
