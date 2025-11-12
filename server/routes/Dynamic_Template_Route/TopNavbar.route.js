import express from "express";
import {
  saveOrUpdateNavbar,
  getNavbarByShop,
  deleteNavbar,
  getAllNavbars,
} from "../../controllers/Dynamic_Template_Controllers/TopNavbar.controller.js";

const router = express.Router();

router.post("/navbar", saveOrUpdateNavbar); // POST /api/theme/navbar
router.put("/navbar/update", saveOrUpdateNavbar); // POST /api/theme/navbar
router.get("/navbar/:shopId", getNavbarByShop); // GET /api/theme/navbar/:shopId
router.delete("/navbar/:shopId", deleteNavbar); // DELETE /api/theme/navbar/:shopId
router.get("/navbar", getAllNavbars); // GET /api/theme/navbar

export default router;
