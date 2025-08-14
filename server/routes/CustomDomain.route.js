import express from "express";
import {
  addCustomDomain,
  getCustomDomainByShop,
  removeCustomDomain,
} from "../controllers/CustomDomain.controller.js";

const router = express.Router();

router.post("/add", addCustomDomain);
router.get("/:shopId", getCustomDomainByShop);
router.delete("/:domainId", removeCustomDomain);

export default router;
