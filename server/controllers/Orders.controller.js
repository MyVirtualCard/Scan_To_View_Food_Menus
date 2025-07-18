// POST /api/orders/send-to-owner
import OrdersModel from "../models/Orders.model.js";
export let CreateOrder = async (req, res) => {
  const order = req.body;

  try {
    // Save to DB or send to admin/shop dashboard
    await OrdersModel.create(order);

    // (Optional) You can also send real-time updates via socket.io or notifications

    res.status(201).json({ success: true, message: "Your Order Placed!" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Server error:" + err.message });
  }
};

export let GetOrder = async (req, res) => {
  const { orderId } = req.params;

  try {
    // Save to DB or send to admin/shop dashboard
    let order = await OrdersModel.findOne({orderId});

    // (Optional) You can also send real-time updates via socket.io or notifications

    res
      .status(201)
      .json({ success: true, data: order, message: "Your Order fetched!" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Server error:" + err.message });
  }
};

export const GetOrderFormShop=async(req,res)=>{
   const { shopUsername } = req.params;

  try {
    // Save to DB or send to admin/shop dashboard
    let order = await OrdersModel.find({shopUsername});

    // (Optional) You can also send real-time updates via socket.io or notifications

    res
      .status(201)
      .json({ success: true, data: order, message: "Your Order fetched!" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Server error:" + err.message });
  } 
}
