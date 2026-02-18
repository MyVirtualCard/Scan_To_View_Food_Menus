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

// const ProductCard = ({ item, Categories }) => {
//   const navigate = useNavigate();
//   const [activeIndex, setActiveIndex] = useState(0);
//   const intervalRef = useRef(null);
//   const [added, setAdded] = useState(false);

//   let {
//     addToCart,
//     getItemQuantity,
//     updateQuantity,
//     removeFromCart,
//     toggleWishlist,
//     isInWishlist,
//   } = useContext(AppContext);

//   const hasSizes = item?.productType === "Clothing" && item?.sizes?.length > 0;

//   // 🧠 Type checks

//   const hasVariants =
//     item?.productType === "Grocery" && item?.variants?.length > 0;

//   const hasFootwearVariants =
//     item?.productType === "Footwear" && item?.footwearVariants?.length > 0;
//   // 🧩 Selections
//   const [selectedSize, setSelectedSize] = useState(
//     hasSizes ? item.sizes.find((s) => s.stock > 0) || item.sizes[0] : null,
//   );

//   const [selectedVariant, setSelectedVariant] = useState(
//     hasVariants
//       ? item.variants.find((v) => v.stock > 0) || item.variants[0]
//       : null,
//   );
//   const [selectedFootwearSize, setSelectedFootwearSize] = useState(null);
//   const [selectedFootwearColor, setSelectedFootwearColor] = useState(null);
//   const activeSource =
//     (hasSizes && selectedSize) ||
//     (hasFootwearVariants && selectedFootwearColor) ||
//     (hasVariants && selectedVariant) ||
//     item;

//   // 💰 Dynamic pricing
//   const displayPrice =
//     activeSource?.offerPrice ?? activeSource?.price ?? item.price;

//   const originalPrice = activeSource?.price ?? item.price;

//   const discount =
//     activeSource?.discount ??
//     (activeSource?.price && activeSource?.offerPrice
//       ? Math.round(
//           ((activeSource.price - activeSource.offerPrice) /
//             activeSource.price) *
//             100,
//         )
//       : 0);

//   const isOutOfStock =
//     typeof activeSource?.stock === "number"
//       ? activeSource.stock === 0
//       : item.stock === 0;

//   // ❤️ Wishlist Handling (localStorage)
//   // likes states
//   const [likedItems, setLikedItems] = useState([]);
//   useEffect(() => {
//     // Clothing
//     if (hasSizes && item.sizes?.length) {
//       setSelectedSize(item.sizes.find((s) => s.stock > 0) || item.sizes[0]);
//     }

//     // Grocery
//     if (hasVariants && item.variants?.length) {
//       setSelectedVariant(
//         item.variants.find((v) => v.stock > 0) || item.variants[0],
//       );
//     }

//     // Footwear
//     if (hasFootwearVariants && item.footwearVariants?.length) {
//       const size =
//         item.footwearVariants.find((s) => s.colors?.some((c) => c.stock > 0)) ||
//         item.footwearVariants[0];

//       const color =
//         size.colors?.find((c) => c.stock > 0) || size.colors?.[0] || null;

//       setSelectedFootwearSize(size);
//       setSelectedFootwearColor(color);
//     }
//   }, [item?._id]);

//   useEffect(() => {
//     const storedLikes = JSON.parse(localStorage.getItem("likedItems")) || [];
//     setLikedItems(storedLikes);
//   }, []);
//   // ⭐ Ratings logic
//   const ratingOptions = [4, 4.2, 4.3, 4.5, 4.7, 4.8, 4.9, 5]; // High ratings only
//   const [avgRating, setAvgRating] = useState(item?.ratings?.average || 0);
//   const [ratingCount, setRatingCount] = useState(item?.ratings?.count || 0);

//   // Function to shuffle an array
//   const shuffleArray = (arr) => {
//     const array = [...arr];
//     for (let i = array.length - 1; i > 0; i--) {
//       const j = Math.floor(Math.random() * (i + 1));
//       [array[i], array[j]] = [array[j], array[i]];
//     }
//     return array;
//   };

//   // Function to generate realistic review counts
//   const generateRatingCount = () => {
//     const ranges = [
//       [20, 100], // low
//       [100, 300], // medium
//       [300, 500], // high
//     ];
//     const selectedRange = ranges[Math.floor(Math.random() * ranges.length)];
//     return (
//       Math.floor(Math.random() * (selectedRange[1] - selectedRange[0] + 1)) +
//       selectedRange[0]
//     );
//   };

//   useEffect(() => {
//     if (item?.ratings?.average > 0) {
//       setAvgRating(item.ratings.average);
//       setRatingCount(item.ratings.count || 0);
//       return;
//     }

//     const storedRatings =
//       JSON.parse(localStorage.getItem("productRatings")) || {};

//     if (storedRatings[item._id]) {
//       setAvgRating(storedRatings[item._id].avgRating);
//       setRatingCount(storedRatings[item._id].ratingCount);
//     } else {
//       // Shuffle rating options and pick first value
//       const shuffledRatings = shuffleArray(ratingOptions);
//       const randomRating = shuffledRatings[0];
//       const randomCount = generateRatingCount(); // realistic count

//       storedRatings[item._id] = {
//         avgRating: randomRating,
//         ratingCount: randomCount,
//       };

//       localStorage.setItem("productRatings", JSON.stringify(storedRatings));

//       setAvgRating(randomRating);
//       setRatingCount(randomCount);
//     }
//   }, [item]);
//   const resetTimerRef = useRef(null);

//   const addItemLogic = () => {
//     let selectedOption = null;

//     // Clothing
//     if (hasSizes) {
//       if (!selectedSize) {
//         toast.error("Select size");
//         return false;
//       }
//       selectedOption = selectedSize;
//     }

//     // Grocery
//     else if (hasVariants) {
//       if (!selectedVariant) {
//         toast.error("Select variant");
//         return false;
//       }
//       selectedOption = selectedVariant;
//     }

//     // Footwear
//     else if (hasFootwearVariants) {
//       if (!selectedFootwearSize || !selectedFootwearColor) {
//         toast.error("Select size & color");
//         return false;
//       }

//       selectedOption = {
//         _id: `${selectedFootwearSize._id}-${selectedFootwearColor._id}`,

//         size: selectedFootwearSize.size,
//         color: selectedFootwearColor.color,

//         price:
//           selectedFootwearColor.offerPrice ??
//           selectedFootwearColor.price ??
//           selectedFootwearSize.offerPrice ??
//           selectedFootwearSize.price ??
//           item.offerPrice ??
//           item.price ??
//           0,

//         offerPrice:
//           selectedFootwearColor.offerPrice ??
//           selectedFootwearSize.offerPrice ??
//           item.offerPrice ??
//           null,

//         image:
//           selectedFootwearColor.image ??
//           selectedFootwearSize.image ??
//           item.image ??
//           null,
//         ImageAddress:
//           selectedFootwearColor.ImageAddress ??
//           selectedFootwearSize.ImageAddress ??
//           item.ImageAddress ??
//           null,

//         ImageType:
//           selectedFootwearColor.ImageType ??
//           selectedFootwearSize.ImageType ??
//           item.ImageType ??
//           null,
//       };
//     }

//     // Simple product → selectedOption stays null

//     addToCart(item, selectedOption);
//     return true;
//   };

//   const handleAddWithAnimation = () => {
//     if (isOutOfStock || added) return;

//     const success = addItemLogic();
//     if (!success) return;

//     setAdded(true);

//     // Clear previous timer if exists
//     if (resetTimerRef.current) {
//       clearTimeout(resetTimerRef.current);
//     }

//     resetTimerRef.current = setTimeout(() => {
//       setAdded(false);
//       resetTimerRef.current = null;
//     }, 5000);
//   };
//   useEffect(() => {
//     return () => {
//       if (resetTimerRef.current) {
//         clearTimeout(resetTimerRef.current);
//       }
//     };
//   }, []);

//   const images = useMemo(() => {
//     if (!activeSource) return [];

//     if (activeSource.ImageType === "Paste_Image_Address") {
//       if (Array.isArray(activeSource.ImageAddress))
//         return activeSource.ImageAddress;
//       if (typeof activeSource.ImageAddress === "string")
//         return [activeSource.ImageAddress];
//     }

//     if (Array.isArray(activeSource.images) && activeSource.images.length) {
//       return activeSource.images.map((img) => img.url || img);
//     }

//     if (activeSource.image?.url) {
//       return [activeSource.image.url];
//     }

//     return [];
//   }, [activeSource]);

//   const startHover = () => {
//     if (images.length <= 1 || intervalRef.current) return;

//     intervalRef.current = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % images.length);
//     }, 1500);
//   };

//   const stopHover = () => {
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//       intervalRef.current = null;
//     }
//     setActiveIndex(0);
//   };
//   useEffect(() => {
//     setActiveIndex(0);
//   }, [selectedSize, selectedVariant, selectedFootwearSize]);

//   const variantType = hasSizes
//     ? "size"
//     : hasFootwearVariants
//       ? "footwear"
//       : hasVariants
//         ? "variant"
//         : null;

//   const variantList = useMemo(() => {
//     if (!variantType) return [];
//     if (variantType === "size") return item.sizes || [];
//     if (variantType === "footwear") return item.footwearVariants || [];
//     if (variantType === "variant") return item.variants || [];
//     return [];
//   }, [variantType, item]);
//   useEffect(() => {
//     if (!variantType) return;
//     if (variantList.length !== 1) return;

//     const onlyVariant = variantList[0];

//     if (variantType === "size") {
//       if (!selectedSize || selectedSize.size !== onlyVariant.size) {
//         setSelectedSize(onlyVariant);
//       }
//     }

//     if (variantType === "footwear") {
//       if (
//         !selectedFootwearSize ||
//         selectedFootwearSize._id !== onlyVariant._id
//       ) {
//         setSelectedFootwearSize(onlyVariant);
//       }
//     }

//     if (variantType === "variant") {
//       if (!selectedVariant || selectedVariant._id !== onlyVariant._id) {
//         setSelectedVariant(onlyVariant);
//       }
//     }
//   }, [
//     variantType,
//     variantList,
//     selectedSize,
//     selectedVariant,
//     selectedFootwearSize,
//   ]);

    
// let selectedOption = null;

// // Clothing
// if (hasSizes) {
//   selectedOption = selectedSize;
// }

// // Grocery
// else if (hasVariants) {
//   selectedOption = selectedVariant;
// }

//    // Footwear
// else if (hasFootwearVariants) {

//   const sizeGroup = item.footwearVariants?.find(
//     (v) => v.size === selectedFootwearSize?.size
//   );
//   if (!sizeGroup) return;

//   const matchedVariant = sizeGroup.colors?.find(
//     (c) => c.color === selectedFootwearColor?.color
//   );

//   if (!matchedVariant) return;

//   selectedOption = matchedVariant;
// }





//   return (
//     <motion.div
//       whileHover={{ y: -3 }}
//       className="
//     group bg-white
//     border border-gray-300
//     shadow-sm hover:shadow-lg
//     transition-all duration-300
//     h-[370px]
//     sm:h-[450px]
//     flex flex-col
//     overflow-hidden
//     sm:pb-3
//     gap-3
//   "
//     >
//       {/* HOT OFFER BADGE */}

//       {discount > 0 && (
//         <motion.div
//           className="absolute top-0 sm:top-1 left-1 sm:left-0 z-10"
//           initial={{ opacity: 0, scale: 0.85, y: -9 }}
//           animate={{ opacity: 1, scale: 0.9, y: 0 }}
//           transition={{ type: "spring", stiffness: 260, damping: 18 }}
//         >
//           <motion.div
//             className={`
//         relative overflow-hidden
//         flex items-center gap-1 px-2
//         sm:px-2.5 py-1 text-[9px]
//         sm:text-[11px] font-bold tracking-wide
//         text-white
//         bg-gradient-to-r from-red-500 via-rose-400 to-orange-500
//         shadow-md
//         rounded-none
  

//       `}
//             animate={{ scale: [1, 1.04, 1] }}
//             transition={{
//               duration: 2.2,
//               ease: "easeInOut",
//               repeat: Infinity,
//               repeatDelay: 3,
//             }}
//           >
//             🔥{discount}% OFF
//             {/* SHIMMER */}
//             <motion.span
//               className="
//           absolute inset-0
//           bg-gradient-to-r from-transparent via-white/40 to-transparent
//         "
//               initial={{ x: "-120%" }}
//               animate={{ x: "120%" }}
//               transition={{
//                 duration: 1.2,
//                 ease: "easeInOut",
//                 repeat: Infinity,
//                 repeatDelay: 4,
//               }}
//             />
//           </motion.div>
//         </motion.div>
//       )}

//       {/* WISHLIST */}
//   <button
//   onClick={(e) => {
//     e.stopPropagation();
//     toggleWishlist(item, selectedOption);
 
//   }}
//   className="absolute top-2 right-2 z-10 bg-white shadow rounded-full w-8 h-8 flex items-center justify-center"
// >
//   <Heart
//     size={18}
//     className={
//       isInWishlist(
//         item._id,
//         selectedOption?._id || null
//       )
//         ? "text-red-500 fill-red-500"
//         : "text-gray-400"
//     }
//   />
// </button>


//       {/* IMAGE */}
//       <div
//         className="relative h-[50%] sm:h-[60%]  overflow-hidden cursor-pointer group"
//         onMouseEnter={startHover}
//         onMouseLeave={stopHover}
//         onClick={() => {
//           const category = Categories.find(
//             (cat) => cat._id === item.parentCategory,
//           );

//           if (!category) return;

//           navigate(
//             `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`,
//           );
//         }}
//       >
//         {/* PRODUCT IMAGES */}
//         {images.map((img, i) => (
//           <img
//             key={i}
//             src={img}
//             alt={item.itemName}
//             className={`
//         absolute inset-0 w-full h-[90%] object-contain my-auto
//         transition-opacity duration-500
//         ${i === activeIndex ? "opacity-100" : "opacity-0"}
//       `}
//           />
//         ))}

//         {/* OUT OF STOCK */}
//         {isOutOfStock && (
//           <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
//             <span className="bg-red-600 text-white text-xs px-3 py-1">
//               Out of Stock
//             </span>
//           </div>
//         )}

//         {/* BOTTOM HOVER BAR */}
//         {!isOutOfStock && (
//           <div
//             className="
//     absolute bottom-0 left-0 right-0
//     px-2 py-2 sm:px-3
//     flex items-end justify-between gap-2
 
//      bg-gradient-to-t from-black/20 via-black/20
//     sm:border-none
//     sm:bg-gradient-to-t sm:from-black/50 sm:via-black/30 sm:to-transparent
//     translate-y-0 opacity-100
//     sm:translate-y-full sm:opacity-0
//     sm:group-hover:translate-y-0 sm:group-hover:opacity-100
//     transition-all duration-400
//     ease-[cubic-bezier(0.22,1,0.36,1)]
//     w-full
//   "
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* VARIANTS */}
//             {variantType && variantList.length > 0 && (
//               <div
//                 className="
//       flex gap-2
//       overflow-x-auto no-scrollbar
//       sm:flex-wrap sm:overflow-visible
//       max-w-[60%]
//     "
//               >
//                 {variantList.slice(0, 6).map((v) => {
//                   const isSelected =
//                     (variantType === "size" && selectedSize?.size === v.size) ||
//                     (variantType === "footwear" &&
//                       selectedFootwearSize?._id === v._id) ||
//                     (variantType === "variant" &&
//                       selectedVariant?._id === v._id);

//                   return (
//                     <button
//                       key={v._id || v.size}
//                       onClick={() => {
//                         if (variantType === "size") {
//                           setSelectedSize(v);
//                         }

//                         if (variantType === "footwear") {
//                           setSelectedFootwearSize(v);

//                           const nextColor =
//                             v.colors?.find((c) => c.stock > 0) ||
//                             v.colors?.[0] ||
//                             null;

//                           setSelectedFootwearColor(nextColor);
//                         }

//                         if (variantType === "variant") {
//                           setSelectedVariant(v);
//                         }
//                       }}
//                       className={`
//             sm:min-w-[36px]
//             py-0.5
//             px-2 sm:px-2 sm:py-1
//             text-[0.6rem]
//             sm:text-xs font-semibold
//             rounded-none
//             border
//             transition-all duration-200
//             ${
//               isSelected
//                 ? "bg-gray-700 text-white border border-gray-700"
//                 : "bg-white text-gray-800 border-gray-300 hover:bg-gray-100"
//             }
//           `}
//                     >
//                       {v.label || v.size}
//                     </button>
//                   );
//                 })}
//               </div>
//             )}

//             {/* VIEW PRODUCT CTA (RIGHT) */}
//             <button
//               onClick={() =>
//                 navigate(
//                   `/${item.shopUsername}/product/${item.slug || item._id}`,
//                 )
//               }
//               className="
//            item-end sm:items-center gap-1
//           text-xs font-semibold
//           text-white
//           hover:underline
//           hidden sm:flex
//         "
//             >
//               View Product →
//             </button>
//           </div>
//         )}

//         {/* IMAGE DOTS */}
//         {images.length > 1 && (
//           <div className="absolute  bottom-2 sm:bottom-2 left-1/2 -translate-x-1/2 hidden sm:flex gap-1">
//             {images.map((_, i) => (
//               <span
//                 key={i}
//                 className={`h-1.5 w-1.5 rounded-full ${
//                   i === activeIndex ? "bg-white" : "bg-white/40"
//                 }`}
//               />
//             ))}
//           </div>
//         )}
//       </div>

//       {/* SLIDING CONTENT */}
//       <div
//         className="h-[50%] sm:h-[40%]
//     flex flex-col
//     gap-2
//     sm:transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
//     translate-y-0
//   sm:group-hover:-translate-y-[40px] sm:pb-2 
//   "
//       >
//         {/* INFO */}
//         <div className="px-2 sm:px-4 sm:group-hover:pt-7 pb-0 flex flex-col gap-1 sm:gap-2">
//           <p className="text-[9px] font-semibold sm:text-[11px] uppercase tracking-wide text-gray-500 block sm:group-hover:hidden">
//             {(hasSizes && selectedSize?.brand) || "Product"}
//           </p>

//           <h3 className="text-[0.7rem] sm:text-sm font-medium text-gray-800 line-clamp-1 sm:line-clamp-2 sm:min-h-[36px]">
//             {item.itemName}
//           </h3>

//           {/* RATING */}
//           <div className="flex items-center gap-2 text-xs text-gray-500">
//             <div className="flex items-center gap-1 bg-emerald-600 text-white px-2 py-[1px]">
//               {avgRating.toFixed(1)}
//               <Star size={11} className="fill-white" />
//             </div>
//             <span>({ratingCount})</span>
//           </div>

//           {/* PRICE – MODERN STYLE */}
//           <div className="flex items-baseline gap-3 sm:mt-1">
//             <span className="text-lg sm:text-xl font-bold text-gray-900">
//               ₹{displayPrice}
//             </span>
//             {originalPrice > displayPrice && (
//               <span className="text-xs text-gray-500">
//                 MRP <span className="line-through">₹{originalPrice}</span>
//               </span>
//             )}
//           </div>

//           {/* SAVINGS */}
//           {discount > 0 && (
//             <div className="text-xs text-green-700 font-semibold">
//               You save ₹{originalPrice - displayPrice}
//             </div>
//           )}
//         </div>

 
//         {/* CTA AREA */}
//         <div
//           className="
//     w-full
//     px-2 sm:px-4 pb-3 sm:pb-4
//     flex flex-col gap-2
//     transition-all duration-300

//     /* Desktop hover behavior */
//     sm:opacity-0 sm:translate-y-3
//     sm:group-hover:opacity-100
//     sm:group-hover:translate-y-0
//   "
//         >
//           <motion.button
//             onClick={(e) => {
//               e.stopPropagation();
//               if (isOutOfStock) {
//                 toast.error("This product is currently out of stock.");
//                 return;
//               }
//               handleAddWithAnimation();
//             }}
//             disabled={isOutOfStock}
//             whileTap={{ scale: 0.95 }}

//       className={`
//   mt-2 w-full sm:py-2.5 sm:px-4 px-2 py-2
//   sm:rounded-sm
//   text-sm font-semibold
//   flex items-center justify-center
//   transition-all duration-300
//   shadow-sm touch-manipulation

//   ${
//     added
//       ? "bg-emerald-100 text-emerald-700"
//       : "bg-gradient-to-r from-red-500 via-rose-500 to-orange-500 text-white hover:from-orange-500  hover:to-red-500"
//   }

//   ${isOutOfStock ? "bg-gray-300 text-gray-600 pointer-events-none" : ""}

//   /* 🔥 Desktop animation only */
//   sm:opacity-0 sm:translate-y-3
//   sm:group-hover:opacity-100
//   sm:group-hover:translate-y-0
// `}
// style={{ WebkitTapHighlightColor: "transparent" }}
//           >
//             <AnimatePresence mode="wait">
//               {!added ? (
//                 <motion.span
//                   key="add"
//                   initial={{ opacity: 0, y: 6 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -6 }}
//                   transition={{ duration: 0.2 }}
//                   className="flex justify-center place-items-center gap-2"
//                 >
//                   <ShoppingBag size={16} />
//                   Add to Bag
//                 </motion.span>
//               ) : (
//                 <motion.span
//                   key="added"
//                   initial={{ scale: 0.7, opacity: 0 }}
//                   animate={{ scale: 1, opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   transition={{ type: "spring", stiffness: 260, damping: 20 }}
//                   className="flex justify-center place-items-center gap-2"
//                 >
//                   <Check size={18} />
//                   Added
//                 </motion.span>
//               )}
//             </AnimatePresence>
//           </motion.button>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

//Product Card

const ProductCard = ({ item, navbarStyling, Categories }) => {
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

  const hasFootwearVariants =
    item?.productType === "Footwear" && item?.footwearVariants?.length > 0;
  // 🧩 Selections
  const [selectedSize, setSelectedSize] = useState(
    hasSizes ? item.sizes.find((s) => s.stock > 0) || item.sizes[0] : null,
  );

  const [selectedVariant, setSelectedVariant] = useState(
    hasVariants
      ? item.variants.find((v) => v.stock > 0) || item.variants[0]
      : null,
  );
  const [selectedFootwearSize, setSelectedFootwearSize] = useState(null);
  const [selectedFootwearColor, setSelectedFootwearColor] = useState(null);
  const activeSource =
    (hasSizes && selectedSize) ||
    (hasFootwearVariants && selectedFootwearColor) ||
    (hasVariants && selectedVariant) ||
    item;

  // 💰 Dynamic pricing
  const displayPrice =
    activeSource?.offerPrice ?? activeSource?.price ?? item.price;

  const originalPrice = activeSource?.price ?? item.price;

  const discount =
    activeSource?.discount ??
    (activeSource?.price && activeSource?.offerPrice
      ? Math.round(
          ((activeSource.price - activeSource.offerPrice) /
            activeSource.price) *
            100,
        )
      : 0);

  const isOutOfStock =
    typeof activeSource?.stock === "number"
      ? activeSource.stock === 0
      : item.stock === 0;

  // ❤️ Wishlist Handling (localStorage)
  // likes states
  const [likedItems, setLikedItems] = useState([]);
  useEffect(() => {
    // Clothing
    if (hasSizes && item.sizes?.length) {
      setSelectedSize(item.sizes.find((s) => s.stock > 0) || item.sizes[0]);
    }

    // Grocery
    if (hasVariants && item.variants?.length) {
      setSelectedVariant(
        item.variants.find((v) => v.stock > 0) || item.variants[0],
      );
    }

    // Footwear
    if (hasFootwearVariants && item.footwearVariants?.length) {
      const size =
        item.footwearVariants.find((s) => s.colors?.some((c) => c.stock > 0)) ||
        item.footwearVariants[0];

      const color =
        size.colors?.find((c) => c.stock > 0) || size.colors?.[0] || null;

      setSelectedFootwearSize(size);
      setSelectedFootwearColor(color);
    }
  }, [item?._id]);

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
  const addItemLogic = () => {
    let selectedOption = null;

    // Clothing
    if (hasSizes) {
      if (!selectedSize) {
        toast.error("Select size");
        return false;
      }
      selectedOption = selectedSize;
    }

    // Grocery
    else if (hasVariants) {
      if (!selectedVariant) {
        toast.error("Select variant");
        return false;
      }
      selectedOption = selectedVariant;
    }

    // Footwear
    else if (hasFootwearVariants) {
      if (!selectedFootwearSize || !selectedFootwearColor) {
        toast.error("Select size & color");
        return false;
      }

      selectedOption = {
        _id: `${selectedFootwearSize._id}-${selectedFootwearColor._id}`,

        size: selectedFootwearSize.size,
        color: selectedFootwearColor.color,

        price:
          selectedFootwearColor.offerPrice ??
          selectedFootwearColor.price ??
          selectedFootwearSize.offerPrice ??
          selectedFootwearSize.price ??
          item.offerPrice ??
          item.price ??
          0,

        offerPrice:
          selectedFootwearColor.offerPrice ??
          selectedFootwearSize.offerPrice ??
          item.offerPrice ??
          null,

        image:
          selectedFootwearColor.image ??
          selectedFootwearSize.image ??
          item.image ??
          null,
        ImageAddress:
          selectedFootwearColor.ImageAddress ??
          selectedFootwearSize.ImageAddress ??
          item.ImageAddress ??
          null,

        ImageType:
          selectedFootwearColor.ImageType ??
          selectedFootwearSize.ImageType ??
          item.ImageType ??
          null,
      };
    }

    // Simple product → selectedOption stays null

    addToCart(item, selectedOption);
    return true;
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
    if (!activeSource) return [];

    if (activeSource.ImageType === "Paste_Image_Address") {
      if (Array.isArray(activeSource.ImageAddress))
        return activeSource.ImageAddress;
      if (typeof activeSource.ImageAddress === "string")
        return [activeSource.ImageAddress];
    }

    if (Array.isArray(activeSource.images) && activeSource.images.length) {
      return activeSource.images.map((img) => img.url || img);
    }

    if (activeSource.image?.url) {
      return [activeSource.image.url];
    }

    return [];
  }, [activeSource]);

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
  }, [selectedSize, selectedVariant, selectedFootwearSize]);

  const variantType = hasSizes
    ? "size"
    : hasFootwearVariants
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
      if (
        !selectedFootwearSize ||
        selectedFootwearSize._id !== onlyVariant._id
      ) {
        setSelectedFootwearSize(onlyVariant);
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
    selectedFootwearSize,
  ]);

  let selectedOption = null;

  // Clothing
  if (hasSizes) {
    selectedOption = selectedSize;
  }

  // Grocery
  else if (hasVariants) {
    selectedOption = selectedVariant;
  }


   // Footwear
else if (hasFootwearVariants) {

  const sizeGroup = item.footwearVariants?.find(
    (v) => v.size === selectedFootwearSize?.size
  );
  if (!sizeGroup) return;

  const matchedVariant = sizeGroup.colors?.find(
    (c) => c.color === selectedFootwearColor?.color
  );

  if (!matchedVariant) return;

  selectedOption = matchedVariant;
}


  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="
    group bg-white
    border border-gray-300
    shadow-sm hover:shadow-lg
    transition-all duration-300
    h-[370px]
    sm:h-[450px]
    flex flex-col
    overflow-hidden
    sm:pb-3
    gap-3
    relative
    z-1
  "
    >
{discount > 0 && (
  <div className="absolute top-0 left-0 z-1">
    <div className="
      bg-red-600
      text-white
      text-[10px]
      font-bold
      px-3 py-1
      rounded-br-md z-[1]
    ">
      {discount}% OFF
    </div>
  </div>
)}




      {/* WISHLIST */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(item, selectedOption);
        }}
        className="absolute top-2 right-2 z-10 bg-white  shadow rounded-full w-8 h-8 flex place-items-center justify-center"
      >
        <Heart
          size={18}
          className={
            isInWishlist(item._id, selectedOption?._id || null)
              ? "text-red-500 fill-red-500"
              : "text-gray-400"
          }
        />
      </button>

      {/* IMAGE */}
      <div
        className="relative h-[50%] sm:h-[60%]  overflow-hidden cursor-pointer group"
        onMouseEnter={startHover}
        onMouseLeave={stopHover}
        onClick={() => {
          const category = Categories.find(
            (cat) => cat._id === item.parentCategory,
          );

          console.log(category);
          if (!category) return;

          navigate(
            `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`,
          );
        }}
      >
        {/* PRODUCT IMAGES */}
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={item.itemName}
            className={`
        absolute inset-0 w-full h-[90%] object-contain my-auto
        transition-opacity duration-500 -z-1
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
    absolute bottom-0 left-0 right-0
    px-2 py-2 sm:px-3
    flex items-end justify-between gap-2
 
     bg-gradient-to-t from-black/20 via-black/20
    sm:border-none
    sm:bg-gradient-to-t sm:from-black/50 sm:via-black/30 sm:to-transparent
    translate-y-0 opacity-100
    sm:translate-y-full sm:opacity-0
    sm:group-hover:translate-y-0 sm:group-hover:opacity-100
    transition-all duration-400
    ease-[cubic-bezier(0.22,1,0.36,1)]
    w-full
  "
            onClick={(e) => e.stopPropagation()}
          >
            {/* VARIANTS */}
            {variantType && variantList.length > 0 && (
              <div
                className="
      flex gap-2
      overflow-x-auto no-scrollbar
      sm:flex-wrap sm:overflow-visible
      max-w-[60%]
    "
              >
                {variantList.slice(0, 6).map((v) => {
                  const isSelected =
                    (variantType === "size" && selectedSize?.size === v.size) ||
                    (variantType === "footwear" &&
                      selectedFootwearSize?._id === v._id) ||
                    (variantType === "variant" &&
                      selectedVariant?._id === v._id);

                  return (
                    <button
                      key={v._id || v.size}
                      onClick={() => {
                        if (variantType === "size") {
                          setSelectedSize(v);
                        }

                        if (variantType === "footwear") {
                          setSelectedFootwearSize(v);

                          const nextColor =
                            v.colors?.find((c) => c.stock > 0) ||
                            v.colors?.[0] ||
                            null;

                          setSelectedFootwearColor(nextColor);
                        }

                        if (variantType === "variant") {
                          setSelectedVariant(v);
                        }
                      }}
                      className={`
            sm:min-w-[36px]
            py-0.5
            px-2 sm:px-2 sm:py-1
            text-[0.6rem]
            sm:text-xs font-semibold
            rounded-none
            border
            transition-all duration-200
            ${
              isSelected
                ? "bg-gray-700 text-white border border-gray-700"
                : "bg-white text-gray-800 border-gray-300 hover:bg-gray-100"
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
           item-end sm:items-center gap-1
          text-xs font-semibold
          text-white
          hover:underline
          hidden sm:flex
        "
            >
              View Product →
            </button>
          </div>
        )}

        {/* IMAGE DOTS */}
        {images.length > 1 && (
          <div className="absolute  bottom-2 sm:bottom-2 left-1/2 -translate-x-1/2 hidden sm:flex gap-1">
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
        className="h-[50%] sm:h-[40%]
    flex flex-col
    gap-2
    sm:transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
    translate-y-0
  sm:group-hover:-translate-y-[40px] sm:pb-2 relative
  "
      >
        {/* INFO */}
        <div className="px-2 sm:px-4 sm:group-hover:pt-7 pb-0 flex flex-col gap-1 sm:gap-2">
          <p className="text-[9px] font-semibold sm:text-[11px] uppercase tracking-wide text-gray-500 block sm:group-hover:hidden">
            {(hasSizes && selectedSize?.brand) || "Product"}
          </p>

          <h3 className="text-[0.7rem] sm:text-sm font-medium text-gray-800 line-clamp-1 sm:line-clamp-2 sm:min-h-[36px]">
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
          <div className="flex items-baseline gap-3 sm:mt-1">
            <span className="text-lg sm:text-xl font-bold text-gray-900">
              ₹{displayPrice}
            </span>
            {originalPrice > displayPrice && (
              <span className="text-xs text-gray-500">
                MRP <span className="line-through">₹{originalPrice}</span>
              </span>
            )}

            {/* DISCOUNT BADGE */}
            {discount > 0 && (
              <span className="hidden sm:block text-[0.7rem] sm:text-xs font-semibold text-green-700">
                {discount}% off
              </span>
            )}
          </div>

          {/* SAVINGS */}
          {discount > 0 && (
            <div className="flex  place-items-center justify-start gap-2">
              <div className="text-xs text-gray-600 sm:text-green-700 font-semibold">
                You save ₹{originalPrice - displayPrice}
              </div>

              {/* <span className="block sm:hidden text-[0.7rem] sm:text-xs font-semibold text-green-700">
                ({discount}% off)
              </span> */}
            </div>
          )}
        </div>

        {/* CTA AREA (REVEALED ON HOVER) */}
        <div
          className="
    h-auto
    sm:px-4 sm:pb-4
    flex flex-col gap-2 px-2
    opacity-100
    sm:opacity-0

    sm:group-hover:opacity-100
    sm:group-hover:pointer-events-auto

    pointer-events-auto
    sm:pointer-events-none

    transition-all duration-300
    ease-[cubic-bezier(0.22,1,0.36,1)]

    justify-center
  "
        >
          <motion.button
            onClick={handleAddWithAnimation}
            disabled={isOutOfStock}
className={`
  mt-2 w-full
  py-2.5 px-4
  text-sm font-semibold
  flex items-center justify-center
  rounded-none
  transition-all duration-200
  touch-manipulation
  disabled:cursor-not-allowed

  ${
    added
      ? "bg-green-50 text-green-700 border border-green-200"
      : "bg-gray-900 text-white hover:bg-black"
  }

  ${
    isOutOfStock
      ? "bg-gray-200 text-gray-500 border border-gray-200"
      : ""
  }

  sm:opacity-0 sm:translate-y-3
  sm:group-hover:opacity-100
  sm:group-hover:translate-y-0
`}

style={{ WebkitTapHighlightColor: "transparent" }}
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

const Dynamic_Offers_Products = ({
  Items = [],
  DynamicStyling,
  Categories,
}) => {
  const swiperRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 640);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const navbarStyling =
    DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};

  /* OFFER LOGIC */
  const getBestDiscount = (item) => {
    let best = 0;

    // 🟢 Clothing (sizes)
    if (item?.sizes?.length) {
      item.sizes.forEach((s) => {
        if (s?.price && s?.offerPrice && s.offerPrice < s.price) {
          const d = Math.round(((s.price - s.offerPrice) / s.price) * 100);
          best = Math.max(best, d);
        }
      });
    }

    // 🟢 Grocery (variants)
    if (item?.variants?.length) {
      item.variants.forEach((v) => {
        if (v?.price && v?.offerPrice && v.offerPrice < v.price) {
          const d = Math.round(((v.price - v.offerPrice) / v.price) * 100);
          best = Math.max(best, d);
        }
      });
    }

    // 🟢 Footwear (size → colors)
    if (item?.footwearVariants?.length) {
      item.footwearVariants.forEach((size) => {
        size.colors?.forEach((color) => {
          if (
            color?.price &&
            color?.offerPrice &&
            color.offerPrice < color.price
          ) {
            const d = Math.round(
              ((color.price - color.offerPrice) / color.price) * 100,
            );
            best = Math.max(best, d);
          }
        });
      });
    }

    // 🟢 Product-level fallback
    if (item?.price && item?.offerPrice && item.offerPrice < item.price) {
      const d = Math.round(((item.price - item.offerPrice) / item.price) * 100);
      best = Math.max(best, d);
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
  sm:px-4 sm:py-10 px-0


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

      <div className="custom-swiper-wrapper relative px-2">
        {/* MOBILE VIEW → 3 ROW GRID */}
        {isMobile ? (
          <div className="grid grid-cols-2 gap-3 gap-y-6">
            {offerProducts.slice(0, 10).map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard item={item} Categories={Categories} />
              </motion.div>
            ))}
          </div>
        ) : (
          <>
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
                spaceBetween={window.innerWidth > 767 ? 20 : 2}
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
                      <ProductCard item={item} Categories={Categories} />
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
          </>
        )}
      </div>
    </div>
  );
};

export default Dynamic_Offers_Products;
