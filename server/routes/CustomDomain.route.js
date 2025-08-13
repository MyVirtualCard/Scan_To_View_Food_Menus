import express from "express";
import {
  addCustomDomain,
  removeCustomDomain,
} from "../controllers/CustomDomain.controller.js";

const router = express.Router();

router.post("/add", addCustomDomain);
router.delete("/:domainId", removeCustomDomain);

export default router;
