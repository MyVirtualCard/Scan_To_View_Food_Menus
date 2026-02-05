import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, color } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../../Context/Global_Context";
import toast from "react-hot-toast";
import { ShoppingCart, Heart, Star, ShoppingBag, Check } from "lucide-react";
import { MdAddShoppingCart } from "react-icons/md";
import { FaRegEye } from "react-icons/fa";
import { Eye } from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ProductCard = ({ item, navbarStyling }) => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef(null);
  const [added, setAdded] = useState(false);

  let {
    addToCart,

    getItemQuantity,
    updateQuantity,
    removeFromCart,
    toggleWishlist,
    isInWishlist,
  } = useContext(AppContext);

  const hasSizes = item?.productType === "Clothing" && item?.sizes?.length > 0;

  // 🧠 Type checks

  const hasVariants =
    item?.productType === "Grocery" && item?.variants?.length > 0;

  const hasSizeVariants =
    item?.productType === "Footwear" && item?.footwearVariants?.length > 0;
  // 🧩 Selections
  const [selectedSize, setSelectedSize] = useState(
    hasSizes ? item.sizes.find((s) => s.stock > 0) || item.sizes[0] : null,
  );
  const [showSizeDropdown, setShowSizeDropdown] = useState(false);
  const [showVariantDropdown, setShowVariantDropdown] = useState(false);

  const [selectedVariant, setSelectedVariant] = useState(
    hasVariants
      ? item.variants.find((v) => v.stock > 0) || item.variants[0]
      : null,
  );
  const [selectedSizeVariant, setSelectedSizeVariant] = useState(
    hasSizeVariants
      ? item.footwearVariants.find((v) => v.stock > 0) ||
          item.footwearVariants[0]
      : null,
  );
  // 💰 Dynamic pricing
  const displayPrice =
    (hasSizes && (selectedSize?.offerPrice || selectedSize?.price)) ||
    (hasVariants && (selectedVariant?.offerPrice || selectedVariant?.price)) ||
    (hasSizeVariants &&
      (selectedSizeVariant?.offerPrice || selectedSizeVariant?.price)) ||
    item.offerPrice ||
    item.price;

  const originalPrice = hasSizes
    ? selectedSize?.price
    : hasVariants
      ? selectedVariant?.price
      : hasSizeVariants
        ? selectedSizeVariant?.price
        : item.price;

  const discount = hasSizes
    ? selectedSize?.discount ||
      (selectedSize?.price && selectedSize?.offerPrice
        ? Math.round(
            ((selectedSize.price - selectedSize.offerPrice) /
              selectedSize.price) *
              100,
          )
        : 0)
    : hasVariants
      ? selectedVariant?.discount ||
        (selectedVariant?.price && selectedVariant?.offerPrice
          ? Math.round(
              ((selectedVariant.price - selectedVariant.offerPrice) /
                selectedVariant.price) *
                100,
            )
          : 0)
      : hasSizeVariants
        ? selectedSizeVariant?.discount ||
          (selectedSizeVariant?.price && selectedSizeVariant?.offerPrice
            ? Math.round(
                ((selectedSizeVariant.price - selectedSizeVariant.offerPrice) /
                  selectedSizeVariant.price) *
                  100,
              )
            : 0)
        : item.price && item.offerPrice
          ? Math.round(((item.price - item.offerPrice) / item.price) * 100)
          : 0;

  const isOutOfStock = hasSizes
    ? selectedSize?.stock === 0
    : hasVariants
      ? selectedVariant?.stock === 0
      : hasSizeVariants
        ? selectedSizeVariant?.stock === 0
        : item.stock === 0;

  // ❤️ Wishlist Handling (localStorage)
  // likes states
  const [likedItems, setLikedItems] = useState([]);
  useEffect(() => {
    if (hasVariants && item.variants?.length > 0) {
      setSelectedVariant(item.variants[0]); // default first variant
    }
    if (hasSizeVariants && item.footwearVariants?.length > 0) {
      setSelectedSizeVariant(item.footwearVariants[0]); // default first variant
    }
  }, [item]);

  useEffect(() => {
    const storedLikes = JSON.parse(localStorage.getItem("likedItems")) || [];
    setLikedItems(storedLikes);
  }, []);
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
  const resetTimerRef = useRef(null);

  // const handleAddToCart = (e) => {
  //   e?.stopPropagation();

  //   if (hasSizes) {
  //     if (!selectedSize) return toast.error("Please select a size");
  //     // Each size is unique (separate entry)
  //     addToCart(item, selectedSize, "size");
  //   } else if (hasVariants) {
  //     if (!selectedVariant) return toast.error("Please select a variant");
  //     // All variants are same item (replace/update)
  //     addToCart(item, selectedVariant, "variant");
  //   } else {
  //     addToCart(item, null, "default");
  //   }
  // };
  //   const handleAddWithAnimation = () => {
  //   if (isOutOfStock || added) return;

  //   handleAddToCart(); // your existing logic

  //   setAdded(true);

  //   setTimeout(() => {
  //     setAdded(false);
  //   }, 5000); // 5 seconds
  // };
  const addItemLogic = () => {
    if (hasSizes) {
      if (!selectedSize) {
        toast.error("Please select a size");
        return false;
      }
      addToCart(item, selectedSize, "size");
      return true;
    }

    if (hasVariants) {
      if (!selectedVariant) {
        toast.error("Please select a variant");
        return false;
      }
      addToCart(item, selectedVariant, "variant");
      return true;
    }

    addToCart(item, null, "default");
    return true;
  };
  const handleAddToCart = (e) => {
    e?.stopPropagation();
    addItemLogic();
  };
  const handleAddWithAnimation = () => {
    if (isOutOfStock || added) return;

    const success = addItemLogic();
    if (!success) return;

    setAdded(true);

    // Clear previous timer if exists
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }

    resetTimerRef.current = setTimeout(() => {
      setAdded(false);
      resetTimerRef.current = null;
    }, 5000);
  };
  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const images = useMemo(() => {
    // 🟢 1. SIZE LEVEL (Clothing)
    if (hasSizes && selectedSize) {
      if (selectedSize.ImageType === "Paste_Image_Address") {
        if (Array.isArray(selectedSize.ImageAddress))
          return selectedSize.ImageAddress;
        if (typeof selectedSize.ImageAddress === "string")
          return [selectedSize.ImageAddress];
      }

      if (
        Array.isArray(selectedSize.images) &&
        selectedSize.images.length > 0
      ) {
        return selectedSize.images.map((img) => img.url || img);
      }
    }

    // 🟢 2. VARIANT LEVEL (Grocery / Footwear)
    if (hasVariants && selectedVariant) {
      if (Array.isArray(selectedVariant.ImageAddress))
        return selectedVariant.ImageAddress;
    }

    if (hasSizeVariants && selectedSizeVariant) {
      if (Array.isArray(selectedSizeVariant.ImageAddress))
        return selectedSizeVariant.ImageAddress;
    }

    // 🟢 3. PRODUCT LEVEL
    if (item.ImageType === "Paste_Image_Address") {
      if (Array.isArray(item.ImageAddress)) return item.ImageAddress;
      if (typeof item.ImageAddress === "string") return [item.ImageAddress];
    }

    if (item.ImageType === "Upload_Image" && item.image?.url) {
      return [item.image.url];
    }

    // 🟢 4. FALLBACK
    if (item.IconLink) return [item.IconLink];

    return [];
  }, [
    item,
    hasSizes,
    hasVariants,
    hasSizeVariants,
    selectedSize,
    selectedVariant,
    selectedSizeVariant,
  ]);

  const startHover = () => {
    if (images.length <= 1 || intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 1500);
  };

  const stopHover = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setActiveIndex(0);
  };
  useEffect(() => {
    setActiveIndex(0);
  }, [selectedSize, selectedVariant, selectedSizeVariant]);

  const variantType = hasSizes
    ? "size"
    : hasSizeVariants
      ? "footwear"
      : hasVariants
        ? "variant"
        : null;

  const variantList = useMemo(() => {
    if (!variantType) return [];
    if (variantType === "size") return item.sizes || [];
    if (variantType === "footwear") return item.footwearVariants || [];
    if (variantType === "variant") return item.variants || [];
    return [];
  }, [variantType, item]);
  useEffect(() => {
    if (!variantType) return;
    if (variantList.length !== 1) return;

    const onlyVariant = variantList[0];

    if (variantType === "size") {
      if (!selectedSize || selectedSize.size !== onlyVariant.size) {
        setSelectedSize(onlyVariant);
      }
    }

    if (variantType === "footwear") {
      if (!selectedSizeVariant || selectedSizeVariant._id !== onlyVariant._id) {
        setSelectedSizeVariant(onlyVariant);
      }
    }

    if (variantType === "variant") {
      if (!selectedVariant || selectedVariant._id !== onlyVariant._id) {
        setSelectedVariant(onlyVariant);
      }
    }
  }, [
    variantType,
    variantList,
    selectedSize,
    selectedVariant,
    selectedSizeVariant,
  ]);
  const badgeLabel =
    discount >= 60 ? "MEGA DEAL" : discount >= 40 ? "HOT DEAL" : "SALE";

  return (
    //     <motion.div
    //   whileHover={{ y: -4 }}
    //   className="
    //     relative bg-white
    //     rounded-none
    //     border border-gray-200
    //     shadow-sm hover:shadow-md
    //     transition-all duration-50
    //     flex flex-col
    //     overflow-hidden
    //   "
    // >
    // {discount > 0 && (
    //   <div className="
    //     absolute top-2 left-2 z-10
    //     bg-gradient-to-r from-rose-500 to-pink-600
    //     text-white text-[0.65rem] sm:text-xs
    //     font-bold px-2 py-1 rounded-none
    //     shadow
    //   ">
    //     {discount}% OFF
    //   </div>
    // )}

    //       {/* Wishlist */}
    //       <button
    //         onClick={(e) => {
    //           e.stopPropagation();
    //           toggleWishlist(item._id);
    //         }}
    //         className="absolute top-1 right-1 bg-white shadow-md rounded-full p-1 sm:p-2 hover:scale-110 transition z-10"
    //       >
    //         <Heart
    //           size={window.innerWidth > 767 ? 18 : 15}
    //           className={
    //             isInWishlist(item._id)
    //               ? "text-red-500 fill-red-500"
    //               : "text-gray-400"
    //           }
    //         />
    //       </button>

    // {/* IMAGE + VARIANT HOVER */}
    // <div
    //   className="relative w-full h-30 sm:h-70 bg-white overflow-hidden group border-b border-gray-300"
    //   onMouseEnter={startHover}
    //   onMouseLeave={stopHover}
    //   onClick={() =>
    //     navigate(`/${item.shopUsername}/product/${item.slug || item._id}`)
    //   }
    // >
    //   {/* IMAGE FALLBACK */}
    //   {images.length === 0 && (
    //     <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
    //       No Image
    //     </div>
    //   )}

    //   {/* IMAGE SLIDES */}
    //   {images.map((img, index) => (
    //     <img
    //       key={index}
    //       src={img}
    //       alt={item.itemName}
    //       loading="lazy"
    //       className={`
    //         absolute inset-0 w-full h-full object-contain
    //         transition-all duration-500 ease-out
    //         ${index === activeIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"}
    //         ${isOutOfStock ? "opacity-40" : ""}
    //       `}
    //     />
    //   ))}

    //   {/* OUT OF STOCK OVERLAY */}
    //   {isOutOfStock && (
    //     <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
    //       <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full">
    //         Out of Stock
    //       </span>
    //     </div>
    //   )}

    //   {/* HOVER OVERLAY */}
    //   {!isOutOfStock && images.length > 0 && (
    //     <div
    //       className="
    //         absolute inset-0
    //         flex flex-col items-center justify-center gap-3
    //         bg-black/0 opacity-0 translate-y-70
    //         group-hover:bg-black/20 group-hover:translate-y-0 group-hover:opacity-100
    //         transition-all duration-300
    //         pointer-events-none group-hover:pointer-events-auto
    //       "
    //       onClick={(e) => e.stopPropagation()}
    //     >

    //       {/* VIEW CTA */}
    //       <button
    //         onClick={() =>
    //           navigate(
    //             `/${item.shopUsername}/product/${item.slug || item._id}`,
    //           )
    //         }
    //         className="
    //           w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white
    //           flex items-center justify-center
    //           shadow hover:scale-110 transition
    //         "
    //       >
    //         <Eye size={16} className="text-violet-600" />
    //       </button>
    //     </div>
    //   )}

    //   {/* IMAGE DOTS */}
    //   {images.length > 1 && (
    //     <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
    //       {images.map((_, i) => (
    //         <span
    //           key={i}
    //           className={`h-1.5 w-1.5 rounded-full ${
    //             i === activeIndex ? "bg-gray-800" : "bg-gray-300"
    //           }`}
    //         />
    //       ))}
    //     </div>
    //   )}
    // </div>

    //       {/* OUT OF STOCK */}
    //       {isOutOfStock && (
    //         <div className="absolute inset-0 flex items-center justify-center bg-black/20">
    //           <div className="bg-red-500 text-white text-xs px-3 py-1 rounded-full shadow">
    //             Out of Stock
    //           </div>
    //         </div>
    //       )}

    //       {/* Content */}
    // <motion.div className="p-3 flex flex-col gap-2 flex-grow">

    //         <div className="flex justify-between place-items-center">
    //           {/* Title */}
    //     <h4
    //   className="text-sm font-medium text-gray-800 line-clamp-2 min-h-[36px]"
    //   onClick={() =>
    //     navigate(`/${item.shopUsername}/product/${item.slug || item._id}`)
    //   }
    // >
    //   {item.itemName}
    // </h4>

    //         </div>

    //    {/* ⭐ Rating */}
    // <div className="flex items-center gap-2 text-xs">

    //   {/* Rating Badge */}
    // <div className="flex items-center gap-2 text-xs text-gray-600">
    //   <div className="flex items-center gap-1 bg-emerald-600 text-white px-2 py-[1px] rounded-none">
    //     {avgRating.toFixed(1)}
    //     <Star size={11} className="fill-white" />
    //   </div>
    //   <span>({ratingCount})</span>
    // </div>

    //   {/* Stars */}
    // {window.innerWidth >766 &&   <div className="flex items-center gap-1">
    //     {[...Array(5)].map((_, i) => (
    //       <Star
    //         key={i}
    //         size={12}
    //         className={
    //           i < Math.round(avgRating)
    //             ? "text-green-800 fill-green-800"
    //             : "text-gray-300"
    //         }
    //       />
    //     ))}
    //   </div>}
    // </div>

    //      {/* 💰 Price */}
    // <div className="flex items-center gap-2 flex-wrap">
    //   <span className="text-lg font-bold text-gray-900">
    //     ₹{displayPrice}
    //   </span>

    //   {originalPrice > displayPrice && (
    //     <span className="text-sm text-gray-400 line-through">
    //       ₹{originalPrice}
    //     </span>
    //   )}
    // </div>

    //             {/* VARIANT SELECTOR */}
    //       {variantType && variantList.length > 1 && (
    //         <div className="flex flex-wrap gap-2 px-1 justify-start">
    //           {variantList.map((v) => {
    //             const key = v._id || v.size;

    //             const isSelected =
    //               (variantType === "size" && selectedSize?.size === v.size) ||
    //               (variantType === "footwear" &&
    //                 selectedSizeVariant?._id === v._id) ||
    //               (variantType === "variant" &&
    //                 selectedVariant?._id === v._id);

    //             const isOut = v.stock === 0;

    //             return (
    //               <button
    //                 key={key}
    //                 disabled={isOut}
    //                 onClick={() => {
    //                   if (isOut) return;
    //                   if (variantType === "size") setSelectedSize(v);
    //                   if (variantType === "footwear") setSelectedSizeVariant(v);
    //                   if (variantType === "variant") setSelectedVariant(v);
    //                 }}
    //                 className={`
    //                   relative px-3 py-0.5 sm:px-5 sm:py-1.5 text-[0.7rem] sm:text-xs rounded-none border
    //                   transition-all duration-150
    //                   ${
    //                     isSelected
    //                       ? "bg-violet-600 text-white border-violet-600 shadow font-semibold"
    //                       : "bg-white text-gray-800 border-gray-300 hover:border-gray-300"
    //                   }
    //                   ${isOut ? "opacity-40 line-through cursor-not-allowed" : ""}
    //                 `}
    //               >
    //                 {v.label || v.size}

    //                 {!isOut && v.stock <= 3 && (
    //                   <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[9px] px-1 rounded-full">
    //                     {v.stock}
    //                   </span>
    //                 )}
    //               </button>
    //             );
    //           })}
    //         </div>
    //       )}

    // <button
    //   onClick={handleAddToCart}
    //   disabled={isOutOfStock}
    //   className="
    //     mt-auto w-full
    //     py-2 text-sm font-semibold
    //     rounded-none
    //     transition
    //     bg-violet-600 text-white
    //     hover:bg-violet-700
    //     disabled:bg-gray-300 disabled:text-gray-600
    //   "
    // >
    //   {isOutOfStock ? "Unavailable" : "Add to Cart"}
    // </button>

    //       </motion.div>
    //     </motion.div>
    <motion.div
      whileHover={{ y: -3 }}
      className="
    group bg-white
    border border-gray-300
    shadow-sm hover:shadow-lg
    transition-all duration-300
    h-[380px]
    sm:h-[450px]
    flex flex-col
    overflow-hidden
    sm:pb-3
    gap-5
  "
    >
      {/* HOT OFFER BADGE */}

      {discount > 0 && (
        <motion.div
          className="absolute top-1 left-0 z-10"
          initial={{ opacity: 0, scale: 0.85, y: -9 }}
          animate={{ opacity: 1, scale: 0.9, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <motion.div
            className={`
        relative overflow-hidden
        flex items-center gap-1 px-2
        sm:px-2.5 py-1 text-[9px]
        sm:text-[11px] font-bold tracking-wide
        text-white
        bg-gradient-to-r from-red-500 via-rose-400 to-orange-500
        shadow-md
        rounded-none
  

      `}
            animate={{ scale: [1, 1.04, 1] }}
            transition={{
              duration: 2.2,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 3,
            }}
          >
            🔥{discount}% OFF
            {/* SHIMMER */}
            <motion.span
              className="
          absolute inset-0
          bg-gradient-to-r from-transparent via-white/40 to-transparent
        "
              initial={{ x: "-120%" }}
              animate={{ x: "120%" }}
              transition={{
                duration: 1.2,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: 4,
              }}
            />
          </motion.div>
        </motion.div>
      )}

      {/* WISHLIST */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(item._id);
        }}
        className="absolute top-2 right-2 z-10 bg-white  shadow rounded-full w-8 h-8 flex place-items-center justify-center"
      >
        <Heart
          size={18}
          className={
            isInWishlist(item._id)
              ? "text-red-500 fill-red-500"
              : "text-gray-400"
          }
        />
      </button>

      {/* IMAGE */}
      <div
        className="relative h-[40%] sm:h-[60%] overflow-hidden cursor-pointer group"
        onMouseEnter={startHover}
        onMouseLeave={stopHover}
        onClick={() =>
          navigate(`/${item.shopUsername}/product/${item.slug || item._id}`)
        }
      >
        {/* PRODUCT IMAGES */}
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={item.itemName}
            className={`
        absolute inset-0 w-full h-full object-contain
        transition-opacity duration-500
        ${i === activeIndex ? "opacity-100" : "opacity-0"}
      `}
          />
        ))}

        {/* OUT OF STOCK */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <span className="bg-red-600 text-white text-xs px-3 py-1">
              Out of Stock
            </span>
          </div>
        )}

        {/* BOTTOM HOVER BAR */}
        {!isOutOfStock && (
          <div
            className="
        absolute bottom-0 left-0 right-0 px-1
        sm:px-3 py-2
        flex items-center justify-between gap-2
        bg-gradient-to-t from-black/70 via-black/40 to-transparent
        translate-y-full opacity-0
        group-hover:translate-y-0 group-hover:opacity-100
        transition-all duration-400
        ease-[cubic-bezier(0.22,1,0.36,1)]
      "
            onClick={(e) => e.stopPropagation()}
          >
    
                   {/* VARIANTS (LEFT) */}
            {variantType && variantList.length > 1 && (
              <div className="flex gap-1 flex-wrap max-w-[75%]">
                {variantList.slice(0, 5).map((v) => {
                  const isSelected =
                    (variantType === "size" && selectedSize?.size === v.size) ||
                    (variantType === "footwear" &&
                      selectedSizeVariant?._id === v._id) ||
                    (variantType === "variant" &&
                      selectedVariant?._id === v._id);

                  return (
                    <button
                      key={v._id || v.size}
                      onClick={() => {
                        if (variantType === "size") setSelectedSize(v);
                        if (variantType === "footwear")
                          setSelectedSizeVariant(v);
                        if (variantType === "variant") setSelectedVariant(v);
                      }}
                      className={`
                  px-2 py-[2px] text-[10px] border
                  ${
                    isSelected
                      ? "bg-white text-black border-white"
                      : "bg-black/40 text-white border-white/30"
                  }
                `}
                    >
                      {v.label || v.size}
                    </button>
                  );
                })}
              </div>
            )}
 
            {/* VIEW PRODUCT CTA (RIGHT) */}
            <button
              onClick={() =>
                navigate(
                  `/${item.shopUsername}/product/${item.slug || item._id}`,
                )
              }
              className="
          flex items-center gap-1
          text-xs font-semibold
          text-white
          hover:underline
        "
            >
              View Product →
            </button>
          </div>
        )}

        {/* IMAGE DOTS */}
        {images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full ${
                  i === activeIndex ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* SLIDING CONTENT */}
      <div
        className="h-[60%] sm:h-[40%]
    flex flex-col
    gap-2
    sm:transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
    translate-y-0
  sm:group-hover:-translate-y-[40px] sm:pb-2 
  "
      >
        {/* INFO */}
        <div className="px-2 sm:px-4 sm:group-hover:pt-7 pb-0 flex flex-col gap-2">
          <p className="text-[9px] font-semibold sm:text-[11px] uppercase tracking-wide text-gray-500 block sm:group-hover:hidden">
            {(hasSizes && selectedSize?.brand) || "Product"}
          </p>

          <h3 className="text-[0.7rem] sm:text-sm font-medium text-gray-800 line-clamp-2 min-h-[36px]">
            {item.itemName}
          </h3>

          {/* RATING */}
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="flex items-center gap-1 bg-emerald-600 text-white px-2 py-[1px]">
              {avgRating.toFixed(1)}
              <Star size={11} className="fill-white" />
            </div>
            <span>({ratingCount})</span>
          </div>

          {/* PRICE – MODERN STYLE */}
          <div className="flex items-baseline gap-3 mt-1">
            <span className="text-lg sm:text-xl font-bold text-gray-900">
              ₹{displayPrice}
            </span>
            {originalPrice > displayPrice && (
              <span className="text-xs text-gray-500">
                MRP <span className="line-through">₹{originalPrice}</span>
              </span>
            )}
          </div>

          {/* SAVINGS */}
          {discount > 0 && (
            <div className="text-xs text-green-700 font-semibold">
              You save ₹{originalPrice - displayPrice}
            </div>
          )}
        </div>

        {/* CTA AREA (REVEALED ON HOVER) */}
        <div
          className="h-auto
    sm:px-4 sm:pb-4 flex flex-col gap-2 px-2
    opacity-100
    sm:opacity-0 
    pointer-events-none
    transition-all duration-400 delay-75
    ease-[cubic-bezier(0.22,1,0.36,1)]
    group-hover:opacity-100
 
    group-hover:pointer-events-auto
 
    justify-center
  "
        >
          <motion.button
            onClick={handleAddWithAnimation}
            disabled={isOutOfStock}
            className={`
    mt-2 w-full py-2.5 px-4
    rounded-sm
    text-sm font-semibold
    flex items-center justify-center
    transition-all duration-300
    shadow-sm

    ${
      added
        ? "bg-emerald-100 text-emerald-700"
        : "  bg-gradient-to-r from-red-500 via-rose-500 to-orange-500 text-white hover:from-orange-500 hover:to-red-500"
    }

    ${isOutOfStock ? "bg-gray-300 text-gray-600" : ""}
    
    sm:opacity-0 sm:translate-y-3
    group-hover:opacity-100 sm:group-hover:translate-y-0
  `}
            whileTap={{ scale: 0.96 }}
          >
            <AnimatePresence mode="wait">
              {!added ? (
                <motion.span
                  key="add"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2"
                >
                  <ShoppingBag size={16} />
                  Add to Bag
                </motion.span>
              ) : (
                <motion.span
                  key="added"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="flex items-center gap-2"
                >
                  <Check size={18} />
                  Added
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

import { Link } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";
// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Dynamic_Offers_Products = ({ Items = [], DynamicStyling }) => {
  const swiperRef = useRef(null);
  const navbarStyling =
    DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};

  /* OFFER LOGIC */
  const getBestDiscount = (item) => {
    let best = 0;

    if (item?.sizes?.length > 0) {
      item.sizes.forEach((s) => {
        if (s.price && s.offerPrice) {
          const d = Math.round(((s.price - s.offerPrice) / s.price) * 100);
          if (d > best) best = d;
        }
      });
    }

    if (item?.variants?.length > 0) {
      item.variants.forEach((v) => {
        if (v.price && v.offerPrice) {
          const d = Math.round(((v.price - v.offerPrice) / v.price) * 100);
          if (d > best) best = d;
        }
      });
    }

    if (item.price && item.offerPrice) {
      const d = Math.round(((item.price - item.offerPrice) / item.price) * 100);
      if (d > best) best = d;
    }

    return best;
  };

  const offerProducts = Items.map((item) => ({
    ...item,
    bestDiscount: getBestDiscount(item),
  }))
    .filter((i) => i.bestDiscount > 0)
    .sort((a, b) => b.bestDiscount - a.bestDiscount);

  const { hours, minutes, seconds } = useOfferCountdown(6 * 60 * 60 * 1000); // 6 hrs

  const STORAGE_KEY = "GLOBAL_OFFER_END_TIME";

  function useOfferCountdown(durationMs) {
    const endTimeRef = useRef(null);
    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
      // 1️⃣ Load existing end time
      const storedEnd = localStorage.getItem(STORAGE_KEY);

      if (storedEnd && Number(storedEnd) > Date.now()) {
        endTimeRef.current = Number(storedEnd);
      } else {
        // 2️⃣ Create new end time ONLY if expired or missing
        const newEnd = Date.now() + durationMs;
        endTimeRef.current = newEnd;
        localStorage.setItem(STORAGE_KEY, newEnd);
      }

      // 3️⃣ Tick every second
      const interval = setInterval(() => {
        const diff = endTimeRef.current - Date.now();

        if (diff <= 0) {
          // Restart next cycle
          const nextEnd = Date.now() + durationMs;
          endTimeRef.current = nextEnd;
          localStorage.setItem(STORAGE_KEY, nextEnd);
          setTimeLeft(nextEnd - Date.now());
        } else {
          setTimeLeft(diff);
        }
      }, 1000);

      return () => clearInterval(interval);
    }, [durationMs]);

    const hours = Math.floor(timeLeft / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
    const seconds = Math.floor((timeLeft / 1000) % 60);

    return { hours, minutes, seconds };
  }

  return (
    <div
      className="
  sm:px-4 sm:py-10 px-1


"
    >
      <div className="absolute inset-0 bg-white/10 pointer-events-none" />
      {/* OFFERS HEADER */}
      <div className="flex flex-wrap gap-4 justify-between items-center mb-6 px-3">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 leading-tight">
            Today’s Hot Offers 🔥
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {offerProducts.length} deals live · Limited time only
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-3">
          {/* COUNTDOWN */}
          <div
            className="
  flex items-center gap-2
  sm:px-3 py-1.5
  rounded-full
  bg-red-50
  text-red-700
  text-xs font-semibold
"
          >
            <span className="flex items-center gap-1">⏳ Ends in</span>

            <span className="font-mono tabular-nums">
              {String(hours).padStart(2, "0")}:
              {String(minutes).padStart(2, "0")}:
              {String(seconds).padStart(2, "0")}
            </span>
          </div>

          {/* CTA */}
          <Link
            to="offers"
            className="
      group inline-flex items-center gap-2
      text-sm font-semibold
      text-violet-600
      hover:text-violet-800
    "
          >
            Grab Deals
            <span className="transition-transform group-hover:translate-x-1">
              <IoIosArrowForward />
            </span>
          </Link>
        </div>
      </div>

      {/* SWIPER */}
      <div className="custom-swiper-wrapper">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 7000,
            disableOnInteraction: false,
          }}
          spaceBetween={window.innerWidth > 767 ? 20 : 4}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="offer-swiper"
        >
          {offerProducts.map((item, index) => (
            <SwiperSlide key={item._id}>
              <motion.div
                className="slide-box"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
                onMouseLeave={() => swiperRef.current?.autoplay?.start()}
              >
                <ProductCard item={item} navbarStyling={navbarStyling} />
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* CUSTOM ARROWS */}
        <button
          className="
    custom-prev
    absolute top-1/2 -left-3 z-20
    -translate-y-1/2
    w-10 h-10
    rounded-full
    hidden items-center justify-center
    backdrop-blur-md
    bg-white/70
    shadow-lg
    transition-all duration-300
    hover:scale-110 hover:shadow-xl
    active:scale-95 sm:flex
  "
          style={{
            backgroundColor: navbarStyling?.backgroundColor + "cc",
            color: navbarStyling?.textColor,
          }}
        >
          <ChevronLeft size={18} />
        </button>

        <button
          className="
    custom-next
    absolute top-1/2 -right-3 z-20
    -translate-y-1/2
    w-10 h-10
    rounded-full
    hidden items-center justify-center
    backdrop-blur-md
    bg-white/70
    shadow-lg
    transition-all duration-300
    hover:scale-110 hover:shadow-xl
    active:scale-95 sm:flex
  "
          style={{
            backgroundColor: navbarStyling?.backgroundColor + "cc",
            color: navbarStyling?.textColor,
          }}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default Dynamic_Offers_Products;
