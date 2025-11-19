// // models/BannerSettingModel.js
// import mongoose from "mongoose";

// const bannerSchema = new mongoose.Schema({
//   banner: {
//     url: { type: String, required: true },
//     public_id: { type: String, required: true },
//     _id: { type: String, required: true },
//   },
//   offerQuote: String,
//   offerFontSize: Number,
//   offerFontWeight: Number,
//   offerFontFamily: String,
//   offerColor: String,
//   offerTop: Number,
//   offerLeft: Number,

//   title: String,
//   titleFontSize: Number,
//   titleFontWeight: Number,
//   titleFontFamily: String,
//   titleColor: String,
//   titleTop: Number,
//   titleLeft: Number,

//   description: String,
//   descFontSize: Number,
//   descFontWeight: Number,
//   descFontFamily: String,
//   descColor: String,
//   descTop: Number,
//   descLeft: Number,

//   buttons: [
//     {
//       text: String,
//       link: String,
//       bgColor: String,
//       textColor: String,
//       borderRadius: Number,
//       top: Number,
//       left: Number,
//     },
//   ],
// });

// const BannerSettingSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, required: true },
//   shopId: { type: mongoose.Schema.Types.ObjectId, required: true },
//   banners: [bannerSchema],
// });

// export const BannerSettingModel =
//   mongoose.models.BannerSetting ||
//   mongoose.model("BannerSetting", BannerSettingSchema);
// models/BannerSettingModel.js
import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema({
  banner: {
    url: { type: String, required: true },
    public_id: { type: String, required: true },
    _id: { type: String, required: true },
  },

  // ===== Desktop Offer Text =====
  offerQuote: String,
  offerFontSize: Number,
  offerFontWeight: Number,
  offerFontFamily: String,
  offerColor: String,
  offerTop: Number,
  offerLeft: Number,

  // ===== Mobile Offer Text =====
  mobileOfferFontSize: Number,
  mobileOfferColor: String,
  mobileOfferTop: Number,
  mobileOfferLeft: Number,

  // ===== Desktop Title Text =====
  title: String,
  titleFontSize: Number,
  titleFontWeight: Number,
  titleFontFamily: String,
  titleColor: String,
  titleTop: Number,
  titleLeft: Number,

  // ===== ✅ Mobile Title Text =====
  mobileTitleFontSize: Number,
  mobileTitleFontWeight: Number,
  mobileTitleFontFamily: String,
  mobileTitleColor: String,
  mobileTitleTop: Number,
  mobileTitleLeft: Number,

  // ===== Desktop Description =====
  description: String,
  descFontSize: Number,
  descFontWeight: Number,
  descFontFamily: String,
  descColor: String,
  descTop: Number,
  descLeft: Number,

  // ===== Mobile Description =====
  mobileDescFontSize: Number,
  mobileDescFontWeight: Number,
  mobileDescFontFamily: String,
  mobileDescColor: String,
  mobileDescTop: Number,
  mobileDescLeft: Number,

  // ===== Buttons =====
  buttons: [
    {
      text: String,
      link: String,
      bgColor: String,
      textColor: String,
      borderRadius: Number,
      top: Number,
      left: Number,

      // ✅ Mobile-specific button styling
      mobileTop: Number,
      mobileLeft: Number,
      mobileBgColor: String,
      mobileTextColor: String,
      mobileBorderRadius: Number,
    },
  ],
});

const BannerSettingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  shopId: { type: mongoose.Schema.Types.ObjectId, required: true },
    shopUsername: { type: String, required: true }, // For easy filtering
  banners: [bannerSchema],
});

export const BannerSettingModel =
  mongoose.models.BannerSetting ||
  mongoose.model("BannerSetting", BannerSettingSchema);
