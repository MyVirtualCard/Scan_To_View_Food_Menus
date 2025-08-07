import express from "express";
import {
  getTemplateData,
  postTemplateData,
  getSpecificUserAllData,
  getSpecificUserNameData,
  updateSpecificUserData_id,
  updateSpecificUserData,
  deleteSpecificUserAllData,
  deleteSpecificUserData,
} from "../controllers/Template.controller.js";

import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
let router = express.Router();

//Read Specific user all Data:
router.get("/specificAll", ValidateToken, getTemplateData);
//Read Specific ID Data:
router.get("/specific/:userName", ValidateToken, getSpecificUserNameData);
router.get("/:shopUsername", getSpecificUserAllData);
router.post("/:shopUsername", ValidateToken, postTemplateData);


//Update Specific user Single Data:
router.put(
  "/update_with_URL/:shopUsername",
  ValidateToken,
  updateSpecificUserData
);
//Update Specific user Single Data:
router.put("/update_with_id/:id", ValidateToken, updateSpecificUserData_id);
//Delete Specific user all Data in Basic Detail:
router.delete(
  "/deleteAll/:shopUsername",
  ValidateToken,
  deleteSpecificUserAllData
);
//Delete Specific user document Data in Basic Detail:
router.delete("/delete/:id", ValidateToken, deleteSpecificUserData);

export default router;
