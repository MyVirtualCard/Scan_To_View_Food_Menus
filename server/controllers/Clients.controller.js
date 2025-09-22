import Client from "../models/ClientsAuth.model.js";
import Order from "../models/Orders.model.js";

// ✅ Fetch all clients of a shop
export const getClientsByShop = async (req, res) => {
  try {
    const { shopId } = req.params;
    const clients = await Client.find({ shopId }).select("-password -otp -otpExpiry");
    res.json({ success: true, clients });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Fetch orders of a specific client
export const getClientOrders = async (req, res) => {
  try {
    const { clientId } = req.params;
    const orders = await Order.find({ clientId }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
