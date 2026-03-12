import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, color } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ShoppingCart, Heart, Star, Eye } from "lucide-react";
import { MdAddShoppingCart } from "react-icons/md";

const ProductCard = ({
  item,
  navbarStyling,
  Categories,
  openVariantId,
  setOpenVariantId,
}) => {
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
    setActiveIndex(0);
  }, [
    selectedSize,
    selectedVariant,
    selectedFootwearSize,
    selectedFootwearColor,
  ]);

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
      (v) => v.size === selectedFootwearSize?.size,
    );
    if (!sizeGroup) return;

    const matchedVariant = sizeGroup.colors?.find(
      (c) => c.color === selectedFootwearColor?.color,
    );

    if (!matchedVariant) return;

    selectedOption = matchedVariant;
  }
  const selectedId =
    variantType === "size"
      ? selectedSize?._id
      : variantType === "variant"
        ? selectedVariant?._id
        : variantType === "footwear"
          ? selectedFootwearSize?._id
          : null;
  const selectedVariantData = variantList.find(
    (v) => String(v._id) === String(selectedId),
  );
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
    h-[350px] sm:h-auto
    hover:cursor-pointer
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
            isInWishlist(item._id, selectedOption?._id || null)
              ? "text-red-500 fill-red-500"
              : "text-gray-400"
          }
        />
      </button>
      {/* DISCOUNT BADGE */}
      {discount > 0 && (
        <div className="absolute top-1 left-1 z-10 bg-[#476F00] text-white text-[11px] px-2 py-1 rounded-none rounded-br-lg rounded-tl-lg">
          {discount}% OFF
        </div>
      )}

      <div
        className="relative w-full h-50 sm:h-50 bg-white overflow-hidden group "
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
        absolute inset-0 w-[90%] h-full sm:h-[80%]  px-5 mx-auto my-auto object-contain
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
      <motion.div className="p-1 sm:p-3 flex flex-col gap-2 sm:gap-3 flex-grow  sm:h-auto ">
        <div className="flex justify-start place-items-start flex-col">
          <small className="text-[0.6rem] text-gray-500 w-full flex place-items-center justify-start">
            {item?.productType}
          </small>
         <div className="flex justify-between items-start gap-2 w-full">

  {/* TITLE */}
  <h3
    className={`
      text-[0.7rem] sm:text-sm
      font-medium
      text-gray-800
      leading-tight
      ${item.itemName.length < 35 ? "line-clamp-1" : "line-clamp-2"}
    `}
  >
    {item.itemName}
  </h3>

  {/* SELECTED VARIANT */}
  {selectedVariantData && (
    <span className="
      text-[10px] sm:text-xs
      font-semibold
      text-[#4d4d4d]
      bg-green-50
      px-2 py-[2px]
      whitespace-nowrap
      shrink-0
    ">
      {selectedVariantData.label || selectedVariantData.size}
    </span>
  )}

</div>
        </div>

        {/* Options */}
        <div className="variants">
          {/* CUSTOM VARIANT DROPDOWN */}
          {variantType && variantList.length > 0 && (
            <div className="relative w-full">
              <button
                type="button"
                onClick={() =>
                  setOpenVariantId((prev) =>
                    prev === item._id ? null : item._id,
                  )
                }
                className="w-full border border-gray-300 bg-white px-3 py-1 text-sm flex items-center justify-between rounded hover:border-gray-400"
              >
                <span className="font-medium text-[0.8rem] text-gray-800">
                  {selectedVariantData?.label ||
                    selectedVariantData?.size ||
                    "Select Option"}
                </span>

                <span
                  className={`text-xs transition ${
                    openVariantId === item._id ? "rotate-180" : ""
                  }`}
                >
                  ▾
                </span>
              </button>

              {openVariantId === item._id && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute z-30 bottom-full mb-2 w-full bg-white border border-gray-300 rounded-none shadow-lg max-h-60 overflow-y-auto"
                >
                  {variantList.map((v) => {
                    const isSelected = String(selectedId) === String(v._id);
                    let offer;
                    let original;
                    let discount;

                    if (variantType === "footwear") {
                      const firstColor =
                        v.colors?.find((c) => c.stock > 0) || v.colors?.[0];

                      offer = firstColor?.offerPrice ?? firstColor?.price;
                      original = firstColor?.price;

                      discount =
                        firstColor?.discount ||
                        (firstColor?.price && firstColor?.offerPrice
                          ? Math.round(
                              ((firstColor.price - firstColor.offerPrice) /
                                firstColor.price) *
                                100,
                            )
                          : 0);
                    } else {
                      offer = v.offerPrice ?? v.price;
                      original = v.price;

                      discount =
                        v.discount ||
                        (v.price && v.offerPrice
                          ? Math.round(
                              ((v.price - v.offerPrice) / v.price) * 100,
                            )
                          : 0);
                    }
                    return (
                      <button
                        key={v._id}
                        type="button"
                        onClick={() => {
                          if (variantType === "size") setSelectedSize(v);
                          if (variantType === "variant") setSelectedVariant(v);

                          if (variantType === "footwear") {
                            setSelectedFootwearSize(v);
                            const nextColor =
                              v.colors?.find((c) => c.stock > 0) ||
                              v.colors?.[0] ||
                              null;
                            setSelectedFootwearColor(nextColor);
                          }

                          setOpenVariantId(null);
                        }}
                        className={`w-full text-left px-2 py-2 flex flex-col gap-1 border-b border-gray-300 last:border-none hover:bg-gray-50 transition ${
                          isSelected ? "bg-green-50" : ""
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-xs text-white bg-[#476F00] px-2 py-1">
                            {v.label || v.size}
                          </span>

                          {isSelected && (
                            <span className="text-[#476F00] text-sm font-semibold">
                              ✓
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-xs flex-wrap">
                          <span className="font-semibold font-[1rem] text-gray-900">
                            ₹{offer}
                          </span>

                          {original > offer && (
                            <span className="text-gray-400 line-through">
                              ₹{original}
                            </span>
                          )}
                          {discount > 0 && (
                            <span className="bg-green-100 text-[#476F00] px-2 py-[2px] text-[10px] font-semibold">
                              {discount}% OFF
                            </span>
                          )}
                        </div>
                        <p>
                          <span className="hidden sm:block bg-yellow-100 text-yellow-700 px-0 py-[0px] text-[10px] font-semibold rounded">
                            ● {item?.metaTitle}
                          </span>
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
        {/* ⭐ Rating */}
        <div className="flex items-center gap-2 text-xs">
          {/* RATING */}
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="flex items-center gap-1 bg-[#476F00] text-white px-2 py-[1px]">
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
                      ? "text-[#476F00] fill-[#476F00]"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
          )}
        </div>

        {/* 💰 Price */}
        <div className="flex items-center flex-wrap gap-x-1 gap-y-1">
          {/* OFFER PRICE */}
          <span className="text-md sm:text-xl font-semibold text-[#252525]">
            ₹{displayPrice}
          </span>

          {/* ORIGINAL PRICE */}
          {originalPrice && originalPrice > displayPrice && (
            <sup className="text-xs sm:text-xs text-gray-400 line-through">
              ₹{originalPrice}
            </sup>
          )}
        </div>
        <button
          type="button"
          disabled={isOutOfStock}
          onClick={(e) => {
            e.stopPropagation();

            const category = Categories.find(
              (cat) => cat._id === item.parentCategory,
            );

            if (!category) return;

            navigate(
              `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`,
            );
          }}
          className={`
    flex-1
    py-2
    text-sm
    font-semibold
    transition
    border
    ${
      isOutOfStock
        ? "bg-gray-200 text-gray-500 cursor-not-allowed border-gray-200"
        : "bg-white border-gray-300 text-gray-800 hover:bg-[#476F00] hover:text-white"
    }
  `}
        >
          {isOutOfStock ? "Unavailable" : "View Details"}
        </button>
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

  const latestSliderSettings = {
    dots: true,
    infinite: latest10.length > 1,
    speed: 600,
    slidesToShow: 4,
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
  const [openVariantId, setOpenVariantId] = useState(null);
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };
  return (
    <div className="w-full px-2 sm:px-6 py-8 bg-[#f7f7f7] relative">
      {/* HEADER WITH ARROWS */}
      <div className="flex items-center justify-between mb-6 px-2">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Fresh Arrivals
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Just dropped — handpicked styles added today
          </p>
        </div>

  {/* ARROWS */}
{latest10.length > 4 && (
  <div className="hidden sm:flex gap-3">

    {/* LEFT */}
    <button
      onClick={scrollLeft}
      className="
        w-10 h-10
        rounded-full
        bg-white
     border border-black
        shadow-sm
        flex items-center justify-center
        text-gray-700
        hover:bg-black hover:text-white
        hover:border-black
        hover:shadow-md
        transition-all duration-300
      "
    >
      <span className="text-lg font-semibold">‹</span>
    </button>

    {/* RIGHT */}
    <button
      onClick={scrollRight}
      className="
        w-10 h-10
        rounded-full
        bg-white
        text-black
        border border-black
        shadow-sm
        flex items-center justify-center
        hover:bg-gray-900
        hover:text-white
        hover:shadow-md
        transition-all duration-300
      "
    >
      <span className="text-lg font-semibold">›</span>
    </button>

  </div>
)}
      </div>

      {/* PRODUCTS SCROLL CONTAINER */}
      <div
        ref={scrollRef}
        className="
        flex
        gap-2
        sm:gap-4
        overflow-x-auto
        scroll-smooth
        no-scrollbar
        px-2
      "
      >
        {latest10.map((item) => (
          <div
            key={item._id}
            className="min-w-[250px] sm:min-w-[280px] md:min-w-[300px]"
          >
            <ProductCard
              item={item}
              navbarStyling={navbarStyling}
              Categories={Categories}
              openVariantId={openVariantId}
              setOpenVariantId={setOpenVariantId}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dynamic_LatestProducts;
