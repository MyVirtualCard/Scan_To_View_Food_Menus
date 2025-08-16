import express from "express";
import {
  addCustomDomain,
  getCustomDomainByShop,
  approveCustomDomain,
  deleteCustomDomain,
} from "../controllers/CustomDomain.controller.js";
import CustomDomainModel from "../models/CustomDomain.model.js";

const router = express.Router();

router.post("/add", addCustomDomain);
router.post("/verify/:domainId", approveCustomDomain);
router.get("/:shopId", getCustomDomainByShop);
router.delete("/delete/:domainId", deleteCustomDomain);

// router.get("/:hostname", async (req, res) => {
// try {
//     const hostname = (req.params.hostname || "").toLowerCase();

//     if (!hostname) {
//       return res.status(400).json({ success: false, message: "Hostname is required" });
//     }

//     const domainRecord = await CustomDomainModel.findOne({
//       customDomain: hostname,
//       status: "active"
//     });

//     if (!domainRecord) {
//       return res.status(404).json({ success: false, message: "Domain not found" });
//     }

//     res.json({
//       success: true,
//       shopUsername: domainRecord.shopUsername
//     });

//   } catch (error) {
//     console.error("Error fetching custom domain mapping:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//       error: error.message
//     });
//   }
// });


export default router;
