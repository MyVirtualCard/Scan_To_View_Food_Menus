


import React, { useContext, useEffect, useMemo, useState } from "react";
import './LatestProducts.scss'
import { motion,AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../../Context/Global_Context";
import toast from "react-hot-toast";
import { ShoppingCart, Heart, Star } from "lucide-react";
const ProductCard = ({ item }) => {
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
  whileHover={{ scale: 1.02 }}
  className="relative bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col"
>

  {/* Discount Badge */}
  {discount > 0 && (
    <div className="absolute top-2 left-2 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-md shadow">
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

  {/* Image */}
  <div
    className="w-full h-40 md:h-44 flex items-center justify-center overflow-hidden bg-white"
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
  <div className="p-3 flex flex-col gap-2 flex-grow">

    {/* Title */}
    <h4
      className="text-sm font-semibold text-gray-800 line-clamp-2 h-[38px]"
      onClick={() =>
        navigate(`/${item.shopUsername}/product/${item.slug || item._id}`)
      }
    >
      {item.itemName}
    </h4>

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
    setShowVariantDropdown(true);
    setShowSizeDropdown(!showSizeDropdown);
  }}
  className="px-3 py-2 bg-gray-100 rounded-md text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-200 transition flex justify-between items-center"
>
  <span>{item.itemName} - {selectedVariant?.label}</span>
  <motion.span
    animate={{ rotate: showVariantDropdown || showSizeDropdown ? 180 : 0 }}
    transition={{ duration: 0.2 }}
    className="text-gray-600 text-xs"
  >
    ▼
  </motion.span>
</div>


    {/* Dropdown */}
<AnimatePresence>
  {(showVariantDropdown || showSizeDropdown) && (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25 }}
      className="mt-2 p-2 bg-gray-50 border rounded-md shadow-sm space-y-3"
      onClick={(e) => e.stopPropagation()}
    >
      {/* VARIANTS */}
      {showVariantDropdown && (
        <div>
          <p className="text-xs text-gray-500 font-semibold mb-1">Variants</p>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {item.variants.map((variant) => (
              <motion.button
                key={variant._id}
                onClick={() => {setSelectedVariant(variant),setShowVariantDropdown(false)}}
                whileTap={{ scale: 0.92 }}
                className={`px-3 py-1 text-xs rounded-full border whitespace-nowrap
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

      {/* SIZES */}
      {hasSizes && (
        <div>
          <p className="text-xs text-gray-500 font-semibold mb-1">Sizes</p>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {item.sizes.map((sz) => (
              <motion.button
                key={sz.size}
                onClick={() => setSelectedSize(sz)}
                whileTap={{ scale: 0.92 }}
                className={`px-3 py-1 text-xs rounded-full border whitespace-nowrap
                  ${
                    selectedSize?.size === sz.size
                      ? "bg-black text-white border-black"
                      : "bg-white text-gray-700 border-gray-300"
                  }
                  ${sz.stock === 0 ? "opacity-40 cursor-not-allowed" : ""}
                `}
              >
                {sz.size}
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
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowSizeDropdown(!showSizeDropdown);
          }}
          className="w-full px-3 py-2 text-sm border rounded flex justify-between items-center bg-white shadow-sm"
        >
          <span>{selectedSize?.size || "Select Size"}</span>
          <span className="text-gray-500">▼</span>
        </button>

        {showSizeDropdown && (
          <div className="absolute left-0 right-0 bg-white border rounded shadow-lg mt-1 z-50 max-h-44 overflow-y-auto">
            {item.sizes.map((sz) => (
              <button
                key={sz.size}
                onClick={() => {
                  setSelectedSize(sz);
                  setShowSizeDropdown(false);
                }}
                disabled={sz.stock === 0}
                className={`w-full text-left px-3 py-2 text-sm ${
                  selectedSize?.size === sz.size
                    ? "bg-black text-white"
                    : "hover:bg-gray-100"
                } ${sz.stock === 0 ? "opacity-40" : ""}`}
              >
                {sz.size}
              </button>
            ))}
          </div>
        )}
      </div>
    )}

  </div>
</motion.div>


  );
};


import Slider from "react-slick";

const LatestProducts = ({ Items = [] }) => {
  // Get latest 10
  const latest10 = useMemo(() => {
    return [...Items]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 10);
  }, [Items]);

const settings = {
  dots: true,
  infinite: latest10.length > 5,
  speed: 550,                     // smoother animation
  cssEase: "ease-in-out",         // smoother easing
  slidesToShow: 5,
  slidesToScroll: 1,              // smoother scroll (not jump 5 at once)
  arrows: true,
  swipeToSlide: true,             // smooth mobile dragging
  autoplay: false,
  autoplaySpeed: 3000,

  // Perfect responsive behaviour
  responsive: [
    {
      breakpoint: 1280,
      settings: {
        slidesToShow: 5,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 4,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
      },
    },
  ],

  // Better dots
  appendDots: dots => (
    <div>
      <ul className="mt-3 flex justify-center gap-2">{dots}</ul>
    </div>
  ),
  customPaging: () => (
    <div className="h-3 w-3 rounded-full bg-gray-300"></div>
  ),
};


  return (
    <div className="w-full px-4 py-6 min-h-[500px]">
      <h2 className="text-xl font-semibold mb-4">Latest Products</h2>

      <Slider {...settings}>
        {latest10.map((item, idx) => (
          <div key={idx} className="h-full items-center place-content-center">
            <ProductCard item={item} />
          </div>
        ))}
      </Slider>
    </div>
  );
};



export default LatestProducts;
