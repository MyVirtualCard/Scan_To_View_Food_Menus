import Affiliate from "../../models/Referel/Afflicate.model.js";
import Payout from "../../models/Referel/Payout.model.js";

export const listAffiliates = async (req, res) => {
  try {
    const affiliates = await Affiliate.find().populate("userId", "firstname lastname email");
    res.json({ success: true, data: affiliates });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};

export const approveAffiliate = async (req, res) => {
  try {
    const { id } = req.params;
    const affiliate = await Affiliate.findById(id);
    if (!affiliate) return res.status(404).json({ success: false, message: "Not found" });

    affiliate.status = "approved";
    await affiliate.save();
    return res.json({ success: true, data: affiliate });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};

export const rejectAffiliate = async (req, res) => {
  try {
    const { id } = req.params;
    const affiliate = await Affiliate.findById(id);
    if (!affiliate) return res.status(404).json({ success: false, message: "Not found" });

    affiliate.status = "rejected";
    await affiliate.save();
    return res.json({ success: true, data: affiliate });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};

// optionally process payout (admin marks payout as paid)
export const processPayout = async (req, res) => {
  try {
    const { payoutId } = req.params;
    const payout = await Payout.findById(payoutId);
    if (!payout) return res.status(404).json({ success: false, message: "Payout not found" });

    payout.status = "paid";
    payout.processedAt = new Date();
    await payout.save();

    // update affiliate record: reduce commissionEarned, append history
    const affiliate = await Affiliate.findById(payout.affiliateId);
    if (affiliate) {
      affiliate.commissionEarned -= payout.amount;
      affiliate.payoutRequested = false;
      affiliate.payoutHistory.push({ amount: payout.amount, method: payout.method, details: payout.details, status: "paid", requestedAt: payout.requestedAt, processedAt: payout.processedAt });
      await affiliate.save();
    }

    return res.json({ success: true, data: payout });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
