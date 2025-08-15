import express from "express";
import {
  addCustomDomain,
  getCustomDomainByShop,
  removeCustomDomain,
} from "../controllers/CustomDomain.controller.js";
import CustomDomainModel from "../models/CustomDomain.model.js";

const router = express.Router();

router.post("/add", addCustomDomain);
router.get("/:shopId", getCustomDomainByShop);
router.delete("/:domainId", removeCustomDomain);

router.get("/:hostname", async (req, res) => {
  try {
    const hostname = req.params.hostname.toLowerCase();
    const domain = await CustomDomainModel.findOne({
      customDomain: hostname,
      status: "active"
    });

    if (!domain) {
      return res.status(404).json({ message: "Domain not found" });
    }

    res.json({ shopUsername: domain.shopUsername });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
export default router;
