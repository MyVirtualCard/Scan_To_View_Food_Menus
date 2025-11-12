import express from "express";
import {
  getTopOffer,
  updateTopOffer,
  getMainNavBar,
  updateMainNavBar,
  getHomeSections,
  addHomeSection,
  updateHomeSection,
  deleteHomeSection,
} from "../../controllers/TemplateControllers/Home.controller.js";

const router = express.Router();

/* 🟣 Top Offer */
router.get("/top-offer", getTopOffer);
router.put("/top-offer", updateTopOffer);

/* 🟣 Main NavBar */
router.get("/main-navbar", getMainNavBar);
router.put("/main-navbar", updateMainNavBar);

/* 🟣 Home Sections */
router.get("/home-sections", getHomeSections);
router.post("/home-sections", addHomeSection);
router.put("/home-sections/:id", updateHomeSection);
router.delete("/home-sections/:id", deleteHomeSection);

export default router;
