import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, color } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ShoppingCart, Heart, Star, Eye } from "lucide-react";
import { MdAddShoppingCart } from "react-icons/md";

const ProductCard = ({ item, navbarStyling, Categories }) => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef(null);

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
  const [showSizeDropdown, setShowSizeDropdown] = useState(false);
  const [showVariantDropdown, setShowVariantDropdown] = useState(false);

  const [selectedVariant, setSelectedVariant] = useState(
    hasVariants
      ? item.variants.find((v) => v.stock > 0) || item.variants[0]
      : null,
  );
  const [selectedFootwearSize, setSelectedFootwearSize] = useState(null);
  const [selectedFootwearColor, setSelectedFootwearColor] = useState(null);
  useEffect(() => {
    if (!item?.footwearVariants?.length) return;

    // find first size that has at least one in-stock color
    const sizeWithStock = item.footwearVariants.find((size) =>
      size.colors?.some((c) => c.stock > 0),
    );

    if (!sizeWithStock) {
      setSelectedFootwearSize(item.footwearVariants[0]);
      setSelectedFootwearColor(item.footwearVariants[0]?.colors?.[0] || null);
      return;
    }

    const colorWithStock =
      sizeWithStock.colors.find((c) => c.stock > 0) || sizeWithStock.colors[0];

    setSelectedFootwearSize(sizeWithStock);
    setSelectedFootwearColor(colorWithStock);
  }, [item]);
  const activeSource =
    (hasSizes && selectedSize) ||
    (hasFootwearVariants && selectedFootwearColor) ||
    (hasVariants && selectedVariant) ||
    item;

  const [selectedFootWearVariant, setSelectedFootWearVariant] = useState(
    hasFootwearVariants
      ? item.footwearVariants.find((v) => v.stock > 0) ||
          item.footwearVariants[0]
      : null,
  );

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
    if (hasVariants && item.variants?.length > 0) {
      setSelectedVariant(item.variants[0]); // default first variant
    }
    if (hasFootwearVariants && item.footwearVariants?.length > 0) {
      setSelectedFootWearVariant(item.footwearVariants[0]); // default first variant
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
  }, [selectedSize, selectedVariant, selectedFootWearVariant]);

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
        !selectedFootWearVariant ||
        selectedFootWearVariant._id !== onlyVariant._id
      ) {
        setSelectedFootWearVariant(onlyVariant);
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
    selectedFootWearVariant,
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
      whileHover={{ y: 0 }}
      className="
    relative bg-white
    border border-gray-300
    hover:border-gray-300
    shadow-sm hover:shadow-lg
    transition-all
    flex flex-col
    gap-1
    h-[250px] sm:h-auto
  "
    >


           {/* WISHLIST */}
        <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(item, selectedOption);
        }}
        className="absolute top-2 right-2 z-10 bg-white shadow rounded-full w-8 h-8 flex items-center justify-center"
      >
        <Heart
          size={18}
          className={
            isInWishlist(
              item._id,
              selectedOption?._id || null
            )
              ? "text-red-500 fill-red-500"
              : "text-gray-400"
          }
        />
      </button>

      <div
        className="relative w-full h-50 sm:h-70 bg-white overflow-hidden group "
        onMouseEnter={startHover}
        onMouseLeave={stopHover}
        onClick={() => {
          const category = Categories.find(
            (cat) => cat._id === item.parentCategory,
          );

          if (!category) return;

          navigate(
            `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`,
          );
        }}
      >
        {/* IMAGE FALLBACK */}
        {images.length === 0 && (
          <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
            No Image
          </div>
        )}

        {/* IMAGE SLIDES */}
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={item.itemName}
            loading="lazy"
            className={`
        absolute inset-0 w-full h-[90%] my-auto object-contain
        transition-all duration-500 ease-out
        ${index === activeIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"}
        ${isOutOfStock ? "opacity-40" : ""}
      `}
          />
        ))}

        {/* OUT OF STOCK OVERLAY */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full">
              Out of Stock
            </span>
          </div>
        )}

        {/* HOVER OVERLAY */}
        {!isOutOfStock && images.length > 0 && (
          <div
            className={`
        absolute bottom-0 left-0 right-0
        px-3 py-2
        flex items-center justify-between gap-2
        bg-gradient-to-t ${variantList.length > 1 && 'from-black/20 via-black/40'}  to-transparent
        translate-y-full opacity-0
        group-hover:translate-y-0 group-hover:opacity-100
        transition-all duration-400
        ease-[cubic-bezier(0.22,1,0.36,1)]
      `}
            onClick={(e) => e.stopPropagation()}
          >
     
            {/* VARIANTS (LEFT) */}
            {variantType && variantList.length > 1 && (
              <div className="flex gap-1 flex-wrap w-full md:max-w-[75%]">
                {variantList.slice(0, 5).map((v) => {
                  const isSelected =
                    (variantType === "size" && selectedSize?.size === v.size) ||
                    (variantType === "variant" &&
                      selectedVariant?._id === v._id) ||
                    (variantType === "footwear" &&
                      selectedFootwearSize?._id === v._id);

                  return (
                    <button
                      key={v._id || v.size}
                      onClick={() => {
                        if (variantType === "size") {
                          setSelectedSize(v);
                        }

                        if (variantType === "variant") {
                          setSelectedVariant(v);
                        }

                        if (variantType === "footwear") {
                          // 1️⃣ change size
                          setSelectedFootwearSize(v);

                          // 2️⃣ auto-select a valid color
                          const colorWithStock =
                            v.colors?.find((c) => c.stock > 0) ||
                            v.colors?.[0] ||
                            null;

                          setSelectedFootwearColor(colorWithStock);
                        }
                      }}
                      className={`
            px-2 py-[2px] text-[10px] border transition-all
            ${
              isSelected
                ? "bg-white text-black border-white"
                : "bg-black/40 text-white border-white/30 hover:bg-black/60"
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
              className=" hidden  md:flex
           items-center gap-1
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
          <div className="hidden md:flex absolute bottom-2 left-1/2 -translate-x-1/2  gap-1">
            {images.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full ${
                  i === activeIndex ? "bg-gray-800" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        )}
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
      <motion.div className="p-1 sm:p-3 flex flex-col gap-2 sm:gap-3 flex-grow ">
        <div className="flex justify-between place-items-center">
          {/* Title */}
          <h4
            className=" text-[0.9rem] sm:text-sm  text-gray-800 line-clamp-1  h-[20px] sm:h-[20px]"
            onClick={() =>
              navigate(`/${item.shopUsername}/product/${item.slug || item._id}`)
            }
          >
            {item.itemName.slice(0, 55)}
            {item.itemName.length >= 55 ? "..." : ""}
          </h4>
        </div>

        {/* ⭐ Rating */}
        <div className="flex items-center gap-2 text-xs">
          {/* RATING */}
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="flex items-center gap-1 bg-emerald-600 text-white px-2 py-[1px]">
              {avgRating.toFixed(1)}
              <Star size={11} className="fill-white" />
            </div>
            <span>({ratingCount})</span>
          </div>
          {/* Stars */}
          {window.innerWidth > 766 && (
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={
                    i < Math.round(avgRating)
                      ? "text-emerald-600 fill-emerald-600"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
          )}

          {/* Review Count */}
          {/* <span className="text-gray-600">
    ({ratingCount})
  </span> */}
        </div>

        {/* 💰 Price */}
        <div className="flex items-center flex-wrap gap-x-2 gap-y-1">
          {/* OFFER PRICE */}
          <span className="text-md sm:text-lg font-semibold text-[#252525]">
            ₹{displayPrice}
          </span>

          {/* ORIGINAL PRICE */}
          {originalPrice && originalPrice > displayPrice && (
            <span className="text-sm sm:text-md text-gray-400 line-through">
              ₹{originalPrice}
            </span>
          )}

          {/* DISCOUNT BADGE */}
          {discount > 0 && (
            <span className="text-[0.7rem] sm:text-xs font-semibold text-green-700">
              {discount}% off
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

import Slider from "react-slick";
import { AppContext } from "../../../../../../../Context/Global_Context";

const Dynamic_LatestProducts = ({ Items, DynamicStyling, Categories }) => {
  const navbarStyling =
    DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};
  // Get latest 10
  const latest10 = useMemo(() => {
    return [...Items]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 10);
  }, [Items]);
  // CUSTOM NEXT ARROW
  const NextArrow = ({ onClick }) => {
    return (
      <button
        onClick={onClick}
        className="absolute right-[-10px] top-1/2 -translate-y-1/2 
             shadow-lg border border-gray-200 
             w-8 h-8 rounded-full flex items-center justify-center
             hover:bg-gray-100 transition z-20"
        style={{
          backgroundColor: navbarStyling?.backgroundColor,
          color: navbarStyling?.textColor,
        }}
      >
        <span className=" text-3xl">›</span>
      </button>
    );
  };

  // CUSTOM PREV ARROW
  const PrevArrow = ({ onClick }) => {
    return (
      <button
        onClick={onClick}
        className="absolute left-[-10px] top-1/2 -translate-y-1/2 
       shadow-lg border border-gray-200 
      w-8 h-8 rounded-full flex items-center justify-center
      hover:bg-gray-100 transition z-20"
        style={{
          backgroundColor: navbarStyling?.backgroundColor,
          color: navbarStyling?.textColor,
        }}
      >
        <span className=" text-3xl">‹</span>
      </button>
    );
  };

  // const latestSliderSettings = {
  //   dots: true,
  //   infinite: true,
  //   speed: 500,
  //   slidesToShow: 4,
  //   slidesToScroll: 2,
  //   arrows: true,
  //   autoplay: true,
  //   autoplaySpeed: 5000,
  //   cssEase: "ease-in-out",
  //   pauseOnHover: true,
  //   responsive: [
  //     {
  //       breakpoint: 1280,
  //       settings: {
  //         slidesToShow: 4,
  //       },
  //     },
  //     {
  //       breakpoint: 1024,
  //       settings: {
  //         slidesToShow: 3,
  //       },
  //     },
  //     {
  //       breakpoint: 768,
  //       settings: {
  //         slidesToShow: 2,
  //       },
  //     },
  //     {
  //       breakpoint: 480,
  //       settings: {
  //         slidesToShow: 2,
  //         arrows: false,
  //       },
  //     },
  //   ],
  // };
const latestSliderSettings = {
  dots: true,
  infinite: latest10.length > 1,
  speed: 600,
  slidesToShow:4, 
  slidesToScroll: 1,
  arrows: true,
  autoplay: true,
  autoplaySpeed: 4500,
  cssEase: "ease",
  pauseOnHover: true,

  responsive: [
    {
      breakpoint: 1280,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false,
      },
    },
  ],
};

  return (
    <div className="w-full px-1 sm:px-4 py-6 min-h-[400px] bg-[#f7f7f7] relative place-content-center overflow-hidden">
      <div className="title pb-4 px-2">
        <h2 className="text-3xl font-bold text-gray-800">Fresh Arrivals</h2>
        <p className="text-sm text-gray-500 mt-1">
          Just dropped — handpicked styles added today
        </p>
      </div>

      <div className="w-full px-0 sm:px-2 md:px-2">
        {/* <Slider {...latestSliderSettings} className="latest-slider">
          {latest10.map((item) => (
            <div key={item._id} className="px-0 sm:px-2 py-1 sm:py-4">
              <div
                className="
            h-full
            transition-all duration-300
            sm:hover:-translate-y-1 sm:hover:shadow-md
          "
              >
                <ProductCard item={item} navbarStyling={navbarStyling} Categories={Categories}/>
              </div>
            </div>
          ))}
        </Slider> */}
        {latest10.length === 1 ? (
  <div className="max-w-sm mx-auto">
    <ProductCard
      item={latest10[0]}
      navbarStyling={navbarStyling}
      Categories={Categories}
    />
  </div>
) : (
  <Slider {...latestSliderSettings} className="latest-slider">
    {latest10.map((item) => (
      <div key={item._id} className="px-2 py-4">
        <ProductCard
          item={item}
          navbarStyling={navbarStyling}
          Categories={Categories}
        />
      </div>
    ))}
  </Slider>
)}
      </div>
    </div>
  );
};

export default Dynamic_LatestProducts;
