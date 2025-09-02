// GET /api/support/all

import Support from "../models/Support.model.js";


export let AskQN=async (req, res) => {
  try {
    const { userId, question } = req.body;

    const newSupport = await Support.create({ userId, question });
    res.json({ success: true, data: newSupport });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};


export let GetAllSupport=async (req, res) => {
  try {
    const tickets = await Support.find().populate("userId", "name email");
    res.json({ success: true, data: tickets });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}



export let ReplyAnswer= async (req, res) => {
  try {
    const { answer } = req.body;
    const support = await Support.findByIdAndUpdate(
      req.params.id,
      { answer, status: "answered" },
      { new: true }
    );
    res.json({ success: true, data: support });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  };

};

export let GetQA=async (req, res) => {
  try {
    const tickets = await Support.find({ userId: req.params.userId });
    res.json({ success: true, data: tickets });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};







