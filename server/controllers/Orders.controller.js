// POST /api/orders/send-to-owner
import OrdersModel from "../models/Orders.model.js";
export let CreateOrder=async (req, res) => {
  const order = req.body;

  try {
    // Save to DB or send to admin/shop dashboard
    await OrdersModel.create(order);

    // (Optional) You can also send real-time updates via socket.io or notifications

    res.json({ success: true, message: "Order sent to owner" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


