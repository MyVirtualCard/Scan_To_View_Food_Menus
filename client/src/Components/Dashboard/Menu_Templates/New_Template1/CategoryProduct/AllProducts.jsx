import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, color } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import toast from "react-hot-toast";
import { ShoppingCart, Heart, Star, ShoppingBag, Check } from "lucide-react";
import { MdAddShoppingCart } from "react-icons/md";
import { FaRegEye } from "react-icons/fa";
import { Eye } from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

//Product Card

const ProductCard = ({ item, navbarStyling,Categories}) => {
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

const originalPrice =
  activeSource?.price ?? item.price;

const discount =
  activeSource?.discount ??
  (activeSource?.price && activeSource?.offerPrice
    ? Math.round(
        ((activeSource.price - activeSource.offerPrice) /
          activeSource.price) * 100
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
    setSelectedSize(item.sizes.find(s => s.stock > 0) || item.sizes[0]);
  }

  // Grocery
  if (hasVariants && item.variants?.length) {
    setSelectedVariant(
      item.variants.find(v => v.stock > 0) || item.variants[0]
    );
  }

  // Footwear
  if (hasFootwearVariants && item.footwearVariants?.length) {
    const size =
      item.footwearVariants.find(s =>
        s.colors?.some(c => c.stock > 0)
      ) || item.footwearVariants[0];

    const color =
      size.colors?.find(c => c.stock > 0) ||
      size.colors?.[0] ||
      null;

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
 
  const resolveFootwearVariant = () => {
    console.log(selectedFootwearColor, selectedFootwearSize);
    if (!selectedFootwearSize || !selectedFootwearColor) return null;

    // Find correct size group
    const sizeGroup = item.footwearVariants.find(
      (s) => s._id === selectedFootwearSize._id,
    );

    if (!sizeGroup) return null;

    // Find correct color inside size
    const colorVariant = sizeGroup.colors.find(
      (c) => c._id === selectedFootwearColor._id,
    );

    if (!colorVariant) return null;

    return {
      type: "Footwear",

      // IDs
      sizeId: sizeGroup._id,
      colorId: colorVariant._id,

      // Display values
      size: sizeGroup.size,
      colorName: colorVariant.colorName,
      colorCode: colorVariant.colorCode,

      label: `${sizeGroup.size} / ${colorVariant.colorName}`,

      // Pricing snapshot (FROM COLOR)
      price: colorVariant.offerPrice,
      originalPrice: colorVariant.price,
      offerPrice: colorVariant.offerPrice ?? null,
      discount: colorVariant.discount ?? 0,

      // Inventory snapshot (FROM COLOR)
      stock: colorVariant.stock,
      sku: colorVariant.sku,
      barcode: colorVariant.barcode,

      // Tax snapshot
      gst: colorVariant.gst,
      gstType: colorVariant.gstType,

      // Media snapshot
      ImageType: colorVariant.ImageType,
      ImageAddress: colorVariant.ImageAddress ?? [],
      images: colorVariant.images ?? [],
    };
  };
  const resolveSelectedOption = () => {
    switch (item.productType) {
      case "Clothing": {
        if (!selectedSize) return null;

        return {
          type: "Clothing",
          variantId: selectedSize._id,
          label: selectedSize.size,

          price: selectedSize.offerPrice,
          originalPrice: selectedSize.price,
          discount: selectedSize.discount ?? 0,

          stock: selectedSize.stock,
          sku: selectedSize.sku,
          gst: selectedSize.gst,
          gstType: selectedSize.gstType,

          ImageType: selectedSize.ImageType,
          ImageAddress: selectedSize.ImageAddress ?? [],
                 images:selectedSize.images ?? [],
        };
      }

      case "Grocery": {
        if (!selectedVariant) return null;

        return {
          type: "Grocery",
          variantId: selectedVariant._id,
          label: selectedVariant.label,

          price: selectedVariant.offerPrice,
          originalPrice: selectedVariant.price,
          discount: selectedVariant.discount ?? 0,

          stock: selectedVariant.stock,
          sku: selectedVariant.sku,
          gst: selectedVariant.gst,
          gstType: selectedVariant.gstType,

          ImageType: selectedVariant.ImageType,
          ImageAddress: selectedVariant.ImageAddress ?? [],
          images:selectedVariant.images ?? [],
        };
      }
      case "Footwear":
        return resolveFootwearVariant();

      // case "Electronics": {
      //   if (!selectedElectronicVariant) return null;

      //   return {
      //     type: "Electronics",
      //     variantId: selectedElectronicVariant._id,
      //     label: `${selectedElectronicVariant.brand} ${selectedElectronicVariant.model}`,

      //     price:
      //       selectedElectronicVariant.offerPrice ??
      //       selectedElectronicVariant.price,
      //     originalPrice: selectedElectronicVariant.price,
      //     discount: selectedElectronicVariant.discount ?? 0,

      //     stock: selectedElectronicVariant.stock,
      //     sku: selectedElectronicVariant.sku,
      //     gst: selectedElectronicVariant.gst,
      //     gstType: selectedElectronicVariant.gstType,

      //     ImageType: selectedElectronicVariant.ImageType,
      //     ImageAddress: selectedElectronicVariant.ImageAddress ?? [],
      //   };
      // }

      default:
        return null;
    }
  };

 
  const addItemLogic = () => {
    const resolvedOption = resolveSelectedOption();

    // Variant-required product types
    const variantRequiredTypes = [
      "Clothing",
      "Grocery",
      "Footwear",
      "Electronics",
    ];

    if (variantRequiredTypes.includes(item.productType) && !resolvedOption) {
      switch (item.productType) {
        case "Clothing":
          toast.error("Select size");
          break;
        case "Grocery":
          toast.error("Select variant");
          break;
        case "Footwear":
          toast.error("Select size & color");
          break;
        case "Electronics":
          toast.error("Select variant");
          break;
        default:
          toast.error("Select variant");
      }

      return false;
    }

    addToCart(item, resolvedOption);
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
    return activeSource.images.map(img => img.url || img);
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
      if (!selectedFootwearSize || selectedFootwearSize._id !== onlyVariant._id) {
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
    h-[360px]
    sm:h-[450px]
    flex flex-col
    overflow-hidden
    sm:pb-3
    gap-3
    relative


  "
    >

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

          console.log(category)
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
        (variantType === "footwear" && selectedFootwearSize?._id === v._id) ||
        (variantType === "variant" && selectedVariant?._id === v._id);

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
  sm:group-hover:-translate-y-[40px] sm:pb-2 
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
            <div className="text-xs text-green-700 font-semibold">
              You save ₹{originalPrice - displayPrice}
            </div>
          )}
        </div>

        {/* CTA AREA (REVEALED ON HOVER) */}
        {/* <div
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
    mt-2 w-full sm:py-2.5 sm:px-4 px-2 py-2
    sm:rounded-sm
    text-sm font-semibold
    flex items-center justify-center
    transition-all duration-300
    shadow-sm

    ${
      added
        ? "bg-emerald-100 text-emerald-700"
        : "  bg-gradient-to-r from-green-500 via-green-700 to-green-800 text-white hover:from-green-800 hover:to-green-500"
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
        </div> */}
        {/* CTA AREA */}
<div
  className="
    h-auto
    px-2 sm:px-4 sm:pb-4
    flex flex-col gap-2
    justify-center
    transition-all duration-300

    /* Mobile: always clickable */
    opacity-100 pointer-events-auto

    /* Desktop: reveal on hover */
    sm:opacity-0 sm:pointer-events-none
    sm:group-hover:opacity-100
    sm:group-hover:pointer-events-auto
  "
>
  <motion.button
    onClick={(e) => {
      e.stopPropagation(); // prevent card click conflicts
      if (isOutOfStock) {
        toast.error("This product is out of stock.");
        return;
      }
      handleAddWithAnimation();
    }}
    disabled={isOutOfStock}
    whileTap={{ scale: 0.95 }}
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



//Suffled products parent

import { Link } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";
import { LayoutGrid, List, SlidersHorizontal } from "lucide-react";

const AllProducts = ({ items = [], Shop, isMainDomain,filters,viewType,setViewType,title,subtitle,selectedCategory ,Categories }) => {
  const [sortType, setSortType] = useState("latest");



  const productsPath = isMainDomain
    ? `/${Shop?.shopUsername}/products`
    : `/products`;

  /* ---------- SORTING ---------- */
  const sortedProducts = useMemo(() => {
    if (!items?.length) return [];

    let copy = [...items];

    if (sortType === "priceLow") {
      copy.sort((a, b) => (a.price || 0) - (b.price || 0));
    }

    if (sortType === "priceHigh") {
      copy.sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    if (sortType === "latest") {
      copy.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    }

    return copy;
  }, [items, sortType]);




  if (!sortedProducts.length) return null;

  return (
    <section className="px-0 sm:px-1 sm:py-2 max-w-9xl mx-auto">
      
      {/* HEADER */}
  <div className="border-b border-gray-200 pb-0 mb-3">

  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">


{/* LEFT SIDE */}
<div className="flex flex-col gap-1">

  {/* TITLE ROW */}
  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">

    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
        {selectedCategory?.categoryName || "All Products"}
      </h1>

      {/* Subtitle */}
      <p className="text-sm text-gray-500 mt-1">
        {items.length}{" "}
        {items.length === 1 ? "product" : "products"} available
      </p>
    </div>
  </div>

  {/* Informational Note */}
  <div className="text-xs text-gray-400">
    Browse quality items carefully selected for this category.
  </div>

</div>



    {/* RIGHT SIDE CONTROLS */}
    <div className="hidden sm:flex flex-wrap items-center gap-4">
      {/* VIEW TOGGLE */}
      <div className="flex border border-gray-300 rounded-sm overflow-hidden">

        <button
          onClick={() => setViewType("grid")}
          className={`
            px-3 py-2
            flex items-center justify-center
            transition
            ${
              viewType === "grid"
                ? "bg-violet-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }
          `}
        >
          <LayoutGrid size={16} />
        </button>

        <button
          onClick={() => setViewType("compact")}
          className={`
            px-3 py-2
            flex items-center justify-center
            transition
            ${
              viewType === "compact"
                ? "bg-violet-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }
          `}
        >
          <List size={16} />
        </button>

      </div>

    </div>

  </div>

</div>


      {/* PRODUCT GRID */}
      <div
        className={`
          grid sm:gap-6 gap-x-3 gap-y-6  
          ${
            viewType === "grid"
              ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4"
              : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
          }
        `}
      >
        {sortedProducts.map((item) => (
          <ProductCard
            key={item._id}
            item={item}
            Categories={Categories}
          />
        ))}
      </div>
    </section>
  );
};

export default AllProducts;
