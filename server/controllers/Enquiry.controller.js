// POST /api/orders/send-to-owner

import EnquiryModel from "../models/Enquiry.model.js";
export let CreateEnquiry = async (req, res) => {
  const order = req.body;

  try {
    // Save to DB or send to admin/shop dashboard
    await EnquiryModel.create(order);

    // (Optional) You can also send real-time updates via socket.io or notifications

    res.status(201).json({ success: true, message: "Your Enquiry Sended!" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Server error:" + err.message });
  }
};

export let GetEnquiry = async (req, res) => {
  const { enquiryId } = req.params;

  try {
    // Save to DB or send to admin/shop dashboard
    let order = await EnquiryModel.findOne({enquiryId});

    // (Optional) You can also send real-time updates via socket.io or notifications

    res
      .status(201)
      .json({ success: true, data: order, message: "Your Enquiry fetched!" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Server error:" + err.message });
  }
};

export const GetEnquiryFormShop=async(req,res)=>{
   const { shopUsername } = req.params;

  try {
    // Save to DB or send to admin/shop dashboard
    let order = await EnquiryModel.find({shopUsername});

    // (Optional) You can also send real-time updates via socket.io or notifications

    res
      .status(201)
      .json({ success: true, data: order, message: "Your Enquiry fetched!" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Server error:" + err.message });
  } 
}
