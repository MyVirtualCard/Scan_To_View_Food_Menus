import express from "express";
import {
  saveOrUpdateNavbar,
  getNavbarByShop,
  deleteNavbar,
  getAllNavbars,
 
} from "../../controllers/Dynamic_Template_Controllers/TopNavbar.controller.js";

import {  saveOrUpdateBanner,
  getBannerByShop,
  deleteBannerByShop,getAllBanners, 
  updateSpecificBanner,
  deleteSpecificBannerDetails,
  deleteBannerById} from "../../controllers/Dynamic_Template_Controllers/Banner.controller.js";
  
const router = express.Router();

//Navbar Routes
router.post("/navbar", saveOrUpdateNavbar); // POST /api/theme/navbar
router.put("/navbar/update", saveOrUpdateNavbar); // POST /api/theme/navbar
router.get("/navbar/:shopId", getNavbarByShop); // GET /api/theme/navbar/:shopId
router.delete("/navbar/:shopId", deleteNavbar); // DELETE /api/theme/navbar/:shopId
router.get("/navbar", getAllNavbars); // GET /api/theme/navbar


//BannerRoutes
/* ---------------------- 🖼️ Banner Routes ---------------------- */
router.post("/banner", saveOrUpdateBanner);          // POST /api/theme/banner
router.put("/banner/update", saveOrUpdateBanner);    // PUT /api/theme/banner/update
router.get("/banner/:shopUsername", getBannerByShop);      // GET /api/theme/banner/:shopId
router.delete("/banner/:shopUsername", deleteBannerByShop);// DELETE /api/theme/banner/:shopId
router.get("/banner", getAllBanners);                // GET /api/theme/banner

// ✅ Update specific banner
router.put("/banner/:shopId/:bannerId", updateSpecificBanner);
router.delete("/banner/delete/:shopId/:index", deleteSpecificBannerDetails);
// router.delete("/banner/:shopId/:bannerId", deleteBannerById);


export default router;
