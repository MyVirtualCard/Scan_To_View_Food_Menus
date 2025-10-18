import mongoose from "mongoose";
// Top Offer Bar schema
const topOfferSchema = new mongoose.Schema({
  title: { type: String, default: "" },
  description: { type: String, default: "" },
  coupon: { type: String, default: "" },
  rightLinks: [
    {
      name: String,
      url: String,
    },
  ],
  isActive: { type: Boolean, default: true },
});

// Navbar Section
const mainNavBarSchema = new mongoose.Schema({
  logoUrl: { type: String, default: "" },
  menuItems: [
    {
      label: String,
      path: String,
    },
  ],
  rightIcons: [
    {
      type: { type: String }, 
      link: String,
    },
  ],
});

// Homepage Sections
const homeSectionSchema = new mongoose.Schema({
  sectionName: { type: String, required: true },
  title: String,
  subtitle: String,
  items: [
    {
      image: String,
      label: String,
      link: String,
    },
  ],
  isActive: { type: Boolean, default: true },
});

/* 🔸 Combine All into One HomePage Document */
const homePageSchema = new mongoose.Schema(
  {
    topOffer: topOfferSchema,
    mainNavBar: mainNavBarSchema,
    homeSections: [homeSectionSchema], // multiple dynamic sections
  },
  { timestamps: true }
);

export default mongoose.model("HomePage", homePageSchema);
