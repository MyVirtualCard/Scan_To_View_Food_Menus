import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import { motion } from "framer-motion";
import { Heart, Star, Eye } from "lucide-react";
import { MdAddShoppingCart } from "react-icons/md";

function ProductCard({ item }) {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useContext(AppContext);

  const isClothing =
    item?.productType === "Clothing" && item?.sizes?.length > 0;
  const isFootwear =
    item?.productType === "Footwear" && item?.footwearVariants?.length > 0;
  const isGrocery = item?.variants?.length > 0;

  const [selectedSize, setSelectedSize] = useState(
    isClothing ? item.sizes.find((s) => s.stock > 0) : null
  );
  const [selectedFootwear, setSelectedFootwear] = useState(
    isFootwear ? item.footwearVariants.find((v) => v.stock > 0) : null
  );
  const [selectedBrand, setSelectedBrand] = useState(selectedFootwear?.brand);
  const [selectedClothBrand, setSelectedClothBrand] = useState(
    selectedSize?.brand
  );
  const [selectedVariant, setSelectedVariant] = useState(
    isGrocery ? item.variants[0] : null
  );

  const activeVariant =
    (isClothing && selectedSize) ||
    (isFootwear && selectedFootwear) ||
    (isGrocery && selectedVariant) ||
    {};

  const displayPrice =
    activeVariant.offerPrice ||
    activeVariant.price ||
    item.offerPrice ||
    item.price;
  const originalPrice = activeVariant.price || item.price;
  const discount =
    originalPrice > displayPrice
      ? Math.round(((originalPrice - displayPrice) / originalPrice) * 100)
      : 0;

  const handleAdd = (e) => {
    e.stopPropagation();
    if (isClothing) addToCart(item, selectedSize, "size");
    else if (isFootwear) addToCart(item, selectedFootwear, "footwear");
    else if (isGrocery) addToCart(item, selectedVariant, "variant");
    else addToCart(item, null, "default");
  };
  // ⭐ Ratings logic
  const ratingOptions = [4, 4.2, 4.3, 4.5, 4.7, 4.8, 4.9, 5]; // High ratings only
  const [avgRating, setAvgRating] = useState(item?.ratings?.average || 0);
  const [ratingCount, setRatingCount] = useState(item?.ratings?.count || 0);

  // Function to shuffle an array
  const shuffleArray = (arr) => {
    const array = [...arr];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };

  // Function to generate realistic review counts
  const generateRatingCount = () => {
    const ranges = [
      [20, 100], // low
      [100, 300], // medium
      [300, 500], // high
    ];
    const selectedRange = ranges[Math.floor(Math.random() * ranges.length)];
    return (
      Math.floor(Math.random() * (selectedRange[1] - selectedRange[0] + 1)) +
      selectedRange[0]
    );
  };

  useEffect(() => {
    if (item?.ratings?.average > 0) {
      setAvgRating(item.ratings.average);
      setRatingCount(item.ratings.count || 0);
      return;
    }

    const storedRatings =
      JSON.parse(localStorage.getItem("productRatings")) || {};

    if (storedRatings[item._id]) {
      setAvgRating(storedRatings[item._id].avgRating);
      setRatingCount(storedRatings[item._id].ratingCount);
    } else {
      // Shuffle rating options and pick first value
      const shuffledRatings = shuffleArray(ratingOptions);
      const randomRating = shuffledRatings[0];
      const randomCount = generateRatingCount(); // realistic count

      storedRatings[item._id] = {
        avgRating: randomRating,
        ratingCount: randomCount,
      };

      localStorage.setItem("productRatings", JSON.stringify(storedRatings));

      setAvgRating(randomRating);
      setRatingCount(randomCount);
    }
  }, [item]);

  const [added, setAdded] = useState(false);

  const handleAddAnimated = (e) => {
    e.stopPropagation();
    handleAdd(e);

    // play animation
    setAdded(true);

    setTimeout(() => setAdded(false), 1000);
  };
  console.log(selectedFootwear?.brand);
  return (
    <motion.div
      whileHover={{ scale: 1 }}
      className="
    group relative
    bg-white border border-gray-300 
    rounded-sm shadow-sm 
    hover:shadow-sm 
    hover:border-gray-300
    transition-all duration-300 ease-in-out
    flex flex-col overflow-hidden cursor-pointer
    h-[430px] w-full
  "
      // onClick={() => navigate(`/${item.shopUsername}/product/${item.slug || item._id}`)}
    >
      {/* IMAGE SECTION */}
      <div className="relative w-full min-h-[220px] bg-white overflow-hidden">
        {/* IMAGE */}
        <img
          src={
            item.ImageType === "Upload_Image"
              ? item.image?.url
              : item.ImageType === "Paste_Image_Address"
              ? item.ImageAddress
              : item.IconLink
          }
          className="
        w-full h-full object-contain p-0
        transition-transform duration-500
        group-hover:scale-102
      "
        />

        {/* DARK OVERLAY ON HOVER */}
        <div
          className="
        absolute inset-0 
        bg-black/20
        opacity-0 group-hover:opacity-100
        transition-opacity duration-300
      "
        ></div>

        {/* Wishlist Heart */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(item._id);
          }}
          className="
        absolute top-3 right-3
        bg-white/90 backdrop-blur-lg
        p-2 rounded-full shadow
        hover:scale-110 transition
      "
        >
          <Heart
            size={18}
            className={
              isInWishlist(item._id)
                ? "text-red-500 fill-red-500"
                : "text-gray-600"
            }
          />
        </button>

        {/* Quick View Button — Slide Up */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="
        absolute bottom-3 left-1/2 -translate-x-1/2
        bg-black/80 text-white text-xs
        px-4 py-2 rounded-full shadow 
        opacity-0 translate-y-4
        font-semibold
        group-hover:opacity-100 group-hover:translate-y-0
        transition-all duration-100
      "
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/${item.shopUsername}/product/${item.slug || item._id}`);
          }}
        >
          Quick View
        </motion.button>
      </div>

      {/* CONTENT */}
      <div className="flex relative flex-col justify-between flex-1 p-2 gap-2">
        {isClothing && (
          <p className="absolute right-2 -top-1">
            <small className="text-[0.7rem] font-medium text-gray-500">
              {selectedClothBrand || ""}
            </small>
          </p>
        )}
        {isFootwear && (
          <p className="absolute right-2 -top-1">
            <small className="text-[0.7rem] font-medium text-gray-500">
              {selectedBrand}
            </small>
          </p>
        )}
        {/* TITLE */}
        <h3 className="text-[0.9rem] font-semibold text-gray-900 line-clamp-2 min-h-[auto]">
          {item.itemName?.slice(0, 25) + "..."}
        </h3>

        {/* RATING */}
        <div className="flex items-center gap-1 text-xs text-gray-600">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              className={
                i < Math.round(avgRating)
                  ? "text-green-600 fill-green-600"
                  : "text-gray-400"
              }
            />
          ))}
          <span className="ml-1 font-medium">{avgRating.toFixed(1)}</span>
          <span className="text-gray-500">({ratingCount})</span>
        </div>

        {/* PRICE */}
        <div className="flex items-center gap-3">
          <span className="text-lg font-semibold text-gray-900">
            ₹{displayPrice}
          </span>

          {discount > 0 && (
            <span className="text-md line-through text-gray-400">
              ₹{originalPrice}
            </span>
          )}
          {discount > 0 && (
            <small className="text-[0.8rem] text-green-600 font-semibold">
              {discount}% Off
            </small>
          )}
        </div>

        {/* SIZE SELECTOR */}
        {(isClothing || isFootwear) && (
          <div className="flex gap-2 place-items-end overflow-x-auto no-scrollbar pb-1 min-h-[50px]">
            {(isClothing ? item.sizes : item.footwearVariants).map((v) => (
              <button
                key={v.size || v.label}
                onClick={(e) => {
                  e.stopPropagation();

                  if (isClothing) {
                    setSelectedSize(v);
                    setSelectedClothBrand(v.brand);
                  } else {
                    setSelectedFootwear(v);
                    setSelectedBrand(v.brand);
                  }
                }}
                className={`
              px-4 py-2 rounded-sm border text-xs font-medium
              transition-all whitespace-nowrap
              ${
                (
                  isClothing
                    ? selectedSize?.size === v.size
                    : selectedFootwear?._id === v._id
                )
                  ? "bg-gray-600 text-white border-gray-600"
                  : "bg-white text-gray-700 border-gray-300"
              }
            `}
              >
                {v.size || v.label}
              </button>
            ))}
          </div>
        )}

        {/* ADD TO CART – SLIDE UP ON HOVER */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={handleAddAnimated}
          className={`
    relative mt-auto w-full py-2 rounded-none
    flex items-center justify-center gap-2 font-semibold
    overflow-hidden
    transition-all duration-300
    ${added ? "bg-green-600" : "bg-gray-700 hover:bg-gray-[900]"}
    text-white
  `}
        >
          {/* ✨ RIPPLES */}
          <span
            className={`
      absolute inset-0 opacity-0 pointer-events-none
      bg-white/20 rounded-md
      ${added ? "animate-ripple" : ""}
    `}
          ></span>

          {/* 🛒 ICON WITH JUMP ANIMATION */}
          <motion.div
            animate={added ? { y: [-2, -8, 0], rotate: [0, -20, 0] } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            {added ? (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                ✓
              </motion.span>
            ) : (
              <MdAddShoppingCart className="text-lg" />
            )}
          </motion.div>

          {/* TEXT */}
          <motion.span
            animate={added ? { opacity: [1, 0] } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
            className={`${added ? "absolute opacity-0" : "opacity-100"}`}
          >
            Add to Cart
          </motion.span>

          {/* ✔ SUCCESS TEXT */}
          {added && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="absolute"
            >
              Added!
            </motion.span>
          )}

          {/* 🔹 PARTICLE BURST */}
          {added &&
            [...Array(6)].map((_, i) => (
              <motion.span
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full"
                initial={{ opacity: 1, x: 0, y: 0 }}
                animate={{
                  opacity: 0,
                  x: (i % 3 === 0 ? -1 : 1) * (10 + i * 6),
                  y: (i % 2 === 0 ? -1 : 1) * (10 + i * 6),
                }}
                transition={{ duration: 0.7 }}
              />
            ))}
        </motion.button>
      </div>
    </motion.div>
  );
}

export default ProductCard;
