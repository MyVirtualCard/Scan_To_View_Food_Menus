


import React, { useContext, useEffect, useMemo, useState } from "react";
import "./DiscountProducts.scss";
import { motion, AnimatePresence, color } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../../Context/Global_Context";
import toast from "react-hot-toast";
import { ShoppingCart, Heart, Star } from "lucide-react";
import { MdAddShoppingCart } from "react-icons/md";
import { FaRegEye } from "react-icons/fa";

const ProductCard = ({ item, navbarStyling }) => {
  const navigate = useNavigate();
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
  // 🧩 Selections
  const [selectedSize, setSelectedSize] = useState(
    hasSizes ? item.sizes.find((s) => s.stock > 0) || item.sizes[0] : null
  );
  const [showSizeDropdown, setShowSizeDropdown] = useState(false);
  const [showVariantDropdown, setShowVariantDropdown] = useState(false);

  const [selectedVariant, setSelectedVariant] = useState(
    hasVariants
      ? item.variants.find((v) => v.stock > 0) || item.variants[0]
      : null
  );
  // 💰 Dynamic pricing
  const displayPrice = hasSizes
    ? selectedSize?.offerPrice || selectedSize?.price
    : hasVariants
    ? selectedVariant?.offerPrice || selectedVariant?.price
    : item.offerPrice || item.price;

  const originalPrice = hasSizes
    ? selectedSize?.price
    : hasVariants
    ? selectedVariant?.price
    : item.price;

  const discount = hasSizes
    ? selectedSize?.discount ||
      (selectedSize?.price && selectedSize?.offerPrice
        ? Math.round(
            ((selectedSize.price - selectedSize.offerPrice) /
              selectedSize.price) *
              100
          )
        : 0)
    : hasVariants
    ? selectedVariant?.discount ||
      (selectedVariant?.price && selectedVariant?.offerPrice
        ? Math.round(
            ((selectedVariant.price - selectedVariant.offerPrice) /
              selectedVariant.price) *
              100
          )
        : 0)
    : item.price && item.offerPrice
    ? Math.round(((item.price - item.offerPrice) / item.price) * 100)
    : 0;
  const isOutOfStock = hasSizes
    ? selectedSize?.stock === 0
    : hasVariants
    ? selectedVariant?.stock === 0
    : item.stock === 0;

  // ❤️ Wishlist Handling (localStorage)
  // likes states
  const [likedItems, setLikedItems] = useState([]);
  useEffect(() => {
    if (hasVariants && item.variants?.length > 0) {
      setSelectedVariant(item.variants[0]); // default first variant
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

  const handleAddToCart = (e) => {
    e.stopPropagation();

    if (hasSizes) {
      if (!selectedSize) return toast.error("Please select a size");
      // Each size is unique (separate entry)
      addToCart(item, selectedSize, "size");
    } else if (hasVariants) {
      if (!selectedVariant) return toast.error("Please select a variant");
      // All variants are same item (replace/update)
      addToCart(item, selectedVariant, "variant");
    } else {
      addToCart(item, null, "default");
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="relative group bg-white  border border-gray-300 shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col min-h-[300px]"
    >
      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute top-0 left-0 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-none shadow">
          {discount}% OFF
        </div>
      )}

      {/* Wishlist */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(item._id);
        }}
        className="absolute top-2 right-2 bg-white shadow-md rounded-full p-2 hover:scale-110 transition"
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

     {/* Eye */}
<button
  onClick={(e) => {
    e.stopPropagation();
  }}
  className="
    absolute 
    top-20 
    right-1/2 
    translate-x-1/2 
    -translate-y-1/2
    bg-white 
    shadow-md 
    rounded-full 
    p-2 
    hover:scale-110 
    transition 
    hidden 
    group-hover:flex
    group-hover:opacity-100
  "
  style={{backgroundColor:navbarStyling?.backgroundColor , color:navbarStyling?.textColor}}
>
  <FaRegEye
    size={18}
  
  />
</button>


      {/* Image */}
      <div
        className="w-full h-30 md:h-34 flex items-center justify-center overflow-hidden bg-white"
        onClick={() =>
          navigate(`/${item.shopUsername}/product/${item.slug || item._id}`)
        }
      >
        <img
          src={
            item.ImageType === "Upload_Image"
              ? item.image?.url
              : item.ImageType === "Paste_Image_Address"
              ? item.ImageAddress
              : item.IconLink
          }
          alt={item.itemName}
          className={`w-full h-full object-contain transition ${
            isOutOfStock ? "opacity-40" : ""
          }`}
        />
      </div>

      {/* OUT OF STOCK */}
      {isOutOfStock && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
          <div className="bg-red-500 text-white text-xs px-3 py-1 rounded-full shadow">
            Out of Stock
          </div>
        </div>
      )}

      {/* Content */}
      <motion.div className="p-3 flex flex-col gap-2 flex-grow">
        <div className="flex justify-between place-items-center">
          {/* Title */}
          <h4
            className="text-sm font-semibold text-gray-800 line-clamp-2 h-[38px]"
            onClick={() =>
              navigate(`/${item.shopUsername}/product/${item.slug || item._id}`)
            }
          >
            {item.itemName}
          </h4>
       <motion.button
  type="button"
  className="cart"
  whileHover={{ scale: 1.1 }}
  onClick={handleAddToCart}
>
  <motion.span
    style={{ color: navbarStyling?.backgroundColor }}
    whileHover={{ color: '#4c4c4c' }}
  >
    <MdAddShoppingCart className="text-2xl" />
  </motion.span>
</motion.button>

        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 text-xs text-gray-600">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              className={
                i < Math.round(avgRating)
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-300"
              }
            />
          ))}
          <span className="ml-1">{avgRating.toFixed(1)}</span>
          <span>({ratingCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-[#3c6e2f]">
            ₹{displayPrice}
          </span>
          {discount > 0 && (
            <span className="text-sm line-through text-gray-400">
              ₹{originalPrice}
            </span>
          )}
        </div>

               {/* Variant Dropdown */}
               {hasVariants && (
                 <div className="relative">
                   {/* Expand Options Section Trigger */}
                   <div
                     onClick={(e) => {
                       e.stopPropagation();
                       setShowVariantDropdown(!showVariantDropdown);
                       setShowSizeDropdown(!showSizeDropdown);
                     }}
                    className="px-3 py-2 bg-gray-200 border border-gray-300  text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-200 transition flex justify-between items-center"
                   >
                     <span>
                       {item.itemName} - {selectedVariant?.label}
                     </span>
                     <motion.span
                       animate={{
                         rotate: showVariantDropdown || showSizeDropdown ? 180 : 0,
                       }}
                       transition={{ duration: 0.2 }}
                       className="text-gray-600 text-xs"
                     >
                       ▼
                     </motion.span>
                   </div>
       
                   {/* Dropdown */}
                   <AnimatePresence>
                     {showVariantDropdown && (
                             <motion.div
         initial={{ opacity: 0, height: 0 }}
         animate={{ opacity: 1, height: "auto" }}
         exit={{ opacity: 0, height: 0 }}
         transition={{ duration: 0.15 }}
         className="mt-2 p-2 bg-gray-50 border border-gray-300 shadow-sm space-y-3 
                    absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full overflow-x-auto no-scrollbar"
         onClick={(e) => e.stopPropagation()}
       >
                         {/* VARIANTS */}
                         {hasVariants && (
                           <div>
                             <p className="text-xs text-gray-500 font-semibold mb-1">
                               Variants
                             </p>
                             <div className="flex gap-2 overflow-x-auto no-scrollbar">
                               {item.variants.map((variant) => (
                                 <motion.button
                                   key={variant._id}
                                   onClick={() => {
                                     setSelectedVariant(variant),
                                       setShowVariantDropdown(false);
                                   }}
                                   whileTap={{ scale: 0.92 }}
                                   className={`px-2 py-1 text-xs rounded-full border whitespace-nowrap text-[0.6rem]
                         ${
                           selectedVariant?._id === variant._id
                             ? "bg-black text-white border-black"
                             : "bg-white text-gray-700 border-gray-300"
                         }
                         ${variant.stock === 0 ? "opacity-40 cursor-not-allowed" : ""}
                       `}
                                 >
                                   {variant.label}
                                 </motion.button>
                               ))}
                             </div>
                           </div>
                         )}
                       </motion.div>
                     )}
                   </AnimatePresence>
                 </div>
               )}
       
               {/* Size Dropdown */}
       
               {hasSizes && (
                 <div className="relative">
                   {/* Expand Options Section Trigger */}
                 <div
         onClick={(e) => {
           e.stopPropagation();
           setShowSizeDropdown((prev) => !prev);
           setShowVariantDropdown(false);
         }}
         className="px-3 py-2 bg-gray-200 border border-gray-300  text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-200 transition flex justify-between items-center"
       >
         <span>
           {item.itemName} - {selectedSize?.size}
         </span>
       
         <motion.span
           animate={{ rotate: showSizeDropdown ? 180 : 0 }}
           transition={{ duration: 0.2 }}
           className="text-gray-600 text-xs"
         >
           ▼
         </motion.span>
       </div>
       
       
                   {/* Dropdown */}
                   <AnimatePresence>
                     {showSizeDropdown && (
                 <motion.div
         initial={{ opacity: 0, height: 0 }}
         animate={{ opacity: 1, height: "auto" }}
         exit={{ opacity: 0, height: 0 }}
         transition={{ duration: 0.15 }}
         className="mt-2 p-2 bg-gray-50 border border-gray-300 shadow-sm space-y-3 
                    absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full overflow-x-auto no-scrollbar"
         onClick={(e) => e.stopPropagation()}
       >
                         {/* VARIANTS */}
                         {hasSizes && (
                           <div>
                             <p className="text-xs text-gray-500 font-semibold mb-1">
                               Sizes
                             </p>
                             <div className="flex gap-2 overflow-x-auto no-scrollbar">
                               {item.sizes.map((variant) => (
                                 <motion.button
                                   key={variant.size}
                                onClick={() => {
         setSelectedSize(variant);
         setShowSizeDropdown(false); // hide after selecting size
       }}
       
                                   whileTap={{ scale: 0.92 }}
                                   className={`px-2 py-1 text-xs rounded-full border whitespace-nowrap text-[0.6rem]
                         ${
                           selectedSize?.size === variant.size
                             ? "bg-black text-white border-black"
                             : "bg-white text-gray-700 border-gray-300"
                         }
                         ${variant.stock === 0 ? "opacity-40 cursor-not-allowed" : ""}
                       `}
                                 >
                                   {variant.size}
                                 </motion.button>
                               ))}
                             </div>
                           </div>
                         )}
                       </motion.div>
                     )}
                   </AnimatePresence>
                 </div>
               )}
      </motion.div>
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

import "./DiscountProducts.scss";

const DiscountProducts = ({ Items = [], DynamicStyling }) => {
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

  const offerProducts = Items
    .map((item) => ({
      ...item,
      bestDiscount: getBestDiscount(item),
    }))
    .filter((i) => i.bestDiscount > 0)
    .sort((a, b) => b.bestDiscount - a.bestDiscount);

  return (
    <div className="deal-container px-4 py-10">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900">
          Deal Of the Week
        </h2>

        <Link
          to={"/"}
          className="text-[0.9rem] flex items-center gap-2 text-blue-600 hover:text-blue-800"
        >
          See All Products <IoIosArrowForward />
        </Link>
      </div>

      {/* SWIPER */}
      <div className="custom-swiper-wrapper">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 7000, disableOnInteraction: false }}
          spaceBetween={20}
          slidesPerView={1.2}
          slidesPerGroup={1}
          breakpoints={{
            640: { slidesPerView: 2, slidesPerGroup: 2 },
            768: { slidesPerView: 3, slidesPerGroup: 3 },
            1024: { slidesPerView: 4, slidesPerGroup: 4 },
            1280: { slidesPerView: 5, slidesPerGroup: 5 },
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
              >
                <ProductCard item={item} navbarStyling={navbarStyling} />
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* CUSTOM ARROWS */}
        <button className="custom-prev glass-arrow text-4xl"   style={{backgroundColor:navbarStyling?.backgroundColor , color:navbarStyling?.textColor}}>‹</button>
        <button className="custom-next glass-arrow text-4xl"   style={{backgroundColor:navbarStyling?.backgroundColor , color:navbarStyling?.textColor}}>›</button>
      </div>
    </div>
  );
};

export default DiscountProducts;

