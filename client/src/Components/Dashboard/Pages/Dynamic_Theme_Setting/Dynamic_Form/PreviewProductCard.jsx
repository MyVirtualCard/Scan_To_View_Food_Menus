import React from "react";
import { Heart, Star, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

const PreviewProductCard = ({ theme }) => {
  const t = theme?.productCard || {};

const {
  background = "#ffffff",
  subTitleColor = "#000",
  titleColor = "#1f2937",
  priceColor = "#1f2937",
  ratingColor = "#476F00",
  offerBadgeBackground = "#476F00",
  offerBadgeText = "#ffffff",

  buttonBackground = "#476F00",
   buttontextColor = "#ffff",
  buttonHoverBackground = "#5f9404",
  buttonHovertextColor = "#ffff",
  savedPriceColor = "#476F00",

  borderRadius = 12,
  shadow = true,
} = t;
  return (
<motion.div
  whileHover={{ y: -4 }}
  className={`relative flex flex-col overflow-hidden transition-all duration-300 ${
    shadow
      ? "shadow-md hover:shadow-xl"
      : "border border-gray-200"
  }`}
  style={{
    backgroundColor: background,
    borderRadius: `${borderRadius}px`,
  }}
>
      {/* OFFER BADGE */}

  <div
    className="absolute top-1 left-1 text-xs px-3 py-1 font-semibold z-10  rounded-none rounded-br-lg rounded-tl-lg"
    style={{
      backgroundColor: offerBadgeBackground,
      color: offerBadgeText,
      // borderRadius: `${borderRadius / 2}px`,
    }}
  >
    25% OFF
  </div>


      {/* WISHLIST */}
<div
  className="absolute top-3 right-3 rounded-full p-2 shadow z-10"
  style={{
    backgroundColor: "#ffffff",
    borderRadius: `${borderRadius}px`,
  }}
>
  <Heart size={16} style={{ color: subTitleColor }} />
</div>

      {/* IMAGE */}
      <div className="h-50 overflow-hidden">
        <img
          src="data:image/jpeg;base64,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"
          alt="Preview Product"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* CONTENT */}
      <div className="p-1 flex flex-col gap-3">

 <div className="p-0 flex flex-col gap-1">

  {/* SUB TITLE */}
  <p
    className="text-[0.6rem] font-medium uppercase tracking-wide"
    style={{ color: subTitleColor }}
  >
    Organic Category
  </p>

  {/* TITLE */}
  <h3
    className="text-sm font-semibold line-clamp-2"
    style={{ color: titleColor }}
  >
    Fresh Organic Grocery Product
  </h3>
  </div>

        {/* RATING */}
      <div className="flex items-center gap-2 text-xs">
  <div
    className="flex items-center gap-1 px-2 py-1"
    style={{
      backgroundColor: ratingColor,
      color: buttontextColor,
      borderRadius: `${borderRadius / 2}px`,
    }}
  >
    <Star size={12} />
    4.5
  </div>
  <span style={{ color: subTitleColor }}>(441)</span>
</div>

        {/* PRICE */}
<div className="flex items-baseline gap-2">
  <span
    className="text-lg font-bold"
    style={{ color: priceColor }}
  >
    ₹399
  </span>

  <span
    className="text-xs line-through"
    style={{ color: subTitleColor }}
  >
    ₹599
  </span>
</div>

        {/* SAVE TEXT */}
<div
  className="text-xs font-semibold"
  style={{ color: savedPriceColor }}
>
  You save ₹200
</div>
        {/* CTA */}
<motion.button
  whileTap={{ scale: 0.95 }}
  className="mt-2 w-full py-2 text-sm font-semibold transition-colors duration-300"
  style={{
    backgroundColor: buttonBackground,
    color: buttontextColor,
    borderRadius: `${borderRadius / 2}px`,
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.backgroundColor =
      buttonHoverBackground;
    e.currentTarget.style.color =
      buttonHovertextColor;
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.backgroundColor =
      buttonBackground;
    e.currentTarget.style.color =
      buttontextColor;
  }}
>
  <div className="flex items-center justify-center gap-2">
    <ShoppingBag size={16} />
    Add to Bag
  </div>
</motion.button>
      </div>
    </motion.div>
  );
};

export default PreviewProductCard;