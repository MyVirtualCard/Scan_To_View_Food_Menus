


import React, { useContext, useEffect, useMemo, useState } from "react";
import { motion,AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { Heart, Star } from "lucide-react";
import { MdAddShoppingCart } from "react-icons/md";
import toast from "react-hot-toast";

const LABEL_STYLES = {
  "limited-time": {
    icon: "⏳",
    text: "Limited Time",
    color: "text-blue-600",
    bg: "bg-blue-50 border-blue-300",
  },
  "limited-stock": {
    icon: "🧱",
    text: "Limited Stock",
    color: "text-red-600",
    bg: "bg-red-50 border-red-300",
  },
  "new-arrival": {
    icon: "🆕",
    text: "New Arrival",
    color: "text-green-600",
    bg: "bg-green-50 border-green-300",
  },
  "best-seller": {
    icon: "🔥",
    text: "Best Seller",
    color: "text-orange-600",
    bg: "bg-orange-50 border-orange-300",
  },
};

const ProductCard = ({ item, navbarStyling }) => {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useContext(AppContext);

//   const hasSizes = item?.productType === "Clothing";
//   const hasVariants = item?.productType === "Grocery";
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

  const ratingOptions = [4, 4.2, 4.3, 4.5, 4.7, 4.8, 4.9, 5];
  const [avgRating, setAvgRating] = useState(item?.ratings?.average || 0);
  const [ratingCount, setRatingCount] = useState(item?.ratings?.count || 0);

  const shuffleArray = (arr) => [...arr].sort(() => Math.random() - 0.5);

// const [selectedSize, setSelectedSize] = useState(
//   hasSizes && item.sizes?.length > 0 ? item.sizes[0] : null
// );

// const [selectedVariant, setSelectedVariant] = useState(
//   hasVariants && item.variants?.length > 0 ? item.variants[0] : null
// );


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
      const randomRating = shuffleArray(ratingOptions)[0];
      const randomCount = Math.floor(Math.random() * 300) + 50;

      storedRatings[item._id] = {
        avgRating: randomRating,
        ratingCount: randomCount,
      };

      localStorage.setItem("productRatings", JSON.stringify(storedRatings));

      setAvgRating(randomRating);
      setRatingCount(randomCount);
    }
  }, [item]);


const price = hasSizes
  ? selectedSize?.offerPrice ?? selectedSize?.price ?? item.offerPrice ?? item.price
  : hasVariants
  ? selectedVariant?.offerPrice ?? selectedVariant?.price ?? item.offerPrice ?? item.price
  : item.offerPrice ?? item.price;



  
const isOutOfStock = hasSizes
  ? selectedSize?.stock === 0
  : hasVariants
  ? selectedVariant?.stock === 0
  : item.stock === 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (isOutOfStock) return toast.error("Out of stock!");

    if (hasSizes) addToCart(item, selectedSize, "size");
    else if (hasVariants) addToCart(item, selectedVariant, "variant");
    else addToCart(item, null, "default");
  };

  const labelInfo = LABEL_STYLES[item.productLabel];

  return (
    <motion.div
      whileHover={{ scale: 1.00 }}
      className="relative bg-white rounded-lg border border-gray-300  transition cursor-pointer flex flex-col min-h-[350px]"
   
    >
      {/* PRODUCT LABEL BADGE */}
      {labelInfo && (
        <div
          className={`absolute top-0 left-0 px-2 py-1 text-[0.6rem] font-semibold rounded border ${labelInfo.bg} ${labelInfo.color}`}
        >
          {labelInfo.icon} {labelInfo.text}
        </div>
      )}

      {/* OUT OF STOCK */}
      {isOutOfStock && (
        <div className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1 rounded">
          SOLD OUT
        </div>
      )}

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(item._id);
        }}
        className="absolute top-2 right-2 p-2 bg-white rounded-full shadow"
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
      <div className="w-full h-40 flex items-center justify-center bg-white  border-b border-gray-200 overflow-hidden">
        <img
          src={
            item.ImageType === "Upload_Image"
              ? item.image?.url
              : item.ImageType === "Paste_Image_Address"
              ? item.ImageAddress
              : item.IconLink
          }
          alt={item.itemName}
          className="object-contain h-full"
        />
      </div>

      {/* CONTENT */}
      <div className="py-2 px-3 flex flex-col gap-2 flex-grow relative h-60">
        <p className="text-xs text-gray-400 uppercase tracking-wide">
          {item.category || item.productType}
        </p>

        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2"     >
          {item.itemName} {hasVariants && selectedVariant ? `- ${selectedVariant?.label}` : ''}
          {hasSizes && selectedSize ? `- ${selectedSize?.size}` : ''}
        
         
        </h3>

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
          <span className="ml-1"  >{avgRating.toFixed(1)}</span>
          <span  >({ratingCount})</span>
        </div>

        {/* PRICE */}
        <div className="flex items-center gap-2">
          <p className="text-[1.2rem] font-bold text-[#24378d]">₹{price}</p>
          {discount > 0 && (
            <p className="line-through text-gray-600 text-sm">
              ₹{originalPrice}
            </p>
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
        {/* ADD TO CART */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleAddToCart}
          className="w-full absolute bottom-0 left-0 py-3 mt-2 flex items-center justify-center gap-2 bg-[#9661c2] text-white rounded-b-md font-semibold hover:bg-[#8c30d6] transition"
        >
          <MdAddShoppingCart size={20} />
          Add To Cart
        </motion.button>
      </div>
    </motion.div>
  );
};





import { Link } from "react-router-dom";
import Slider from "react-slick";
import { IoIosArrowForward } from "react-icons/io";

const PRODUCT_LABELS = [
  { key: "best-seller", title: "Best Selling" },
  { key: "limited-stock", title: "Limited Stock" },
  { key: "new-arrival", title: "New Arrival" },
  { key: "limited-time", title: "Limited Time" },
];

const HighLightProducts = ({ Items = [], DynamicStyling }) => {
  const navbarStyling =
    DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};

  // Selected Label State
  const [selectedLabel, setSelectedLabel] = useState("best-seller");
useEffect(() => {
  if (!Items || Items.length === 0) return;

  // Count products by label
  const labelCounts = PRODUCT_LABELS.map((label) => {
    const count = Items.filter((item) => item.productLabel === label.key).length;
    return { key: label.key, count };
  });

  // Labels that exist in items
  const validLabels = labelCounts.filter((l) => l.count > 0);

  if (validLabels.length === 0) return;

  // Sort: highest count first
  validLabels.sort((a, b) => b.count - a.count);

  // Highest label
  const highestLabel = validLabels[0].key;

  // Always update IF highest label is different
  if (selectedLabel !== highestLabel) {
    setSelectedLabel(highestLabel);
  }
}, [Items]);


  // Filter items dynamically based on selected label
  const filteredItems = useMemo(() => {
    return Items.filter((item) => item.productLabel === selectedLabel);
  }, [Items, selectedLabel]);

  // Get Title dynamically based on selected label
  const currentLabelTitle =
    PRODUCT_LABELS.find((l) => l.key === selectedLabel)?.title || "Products";

  const settings = {
    dots: false,
    infinite: filteredItems.length > 4,
    slidesToShow: 5,
    slidesToScroll: 1,
    speed: 500,
    arrows: true,
    swipeToSlide: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="w-full px-4 py-10 bg-white">
      {/* HEADER WITH LABEL FILTER BUTTONS */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex justify-start place-items-center gap-6">
 <h2 className="text-3xl font-bold text-gray-900">{currentLabelTitle} Products</h2>
     
        <Link to={'products'} className="text-[0.9rem] flex justify-start place-items-center gap-2 text-blue-600 hover:text-blue-800">
        See All Products <IoIosArrowForward/>
        </Link>
  
        </div>
       

        {/* LABEL BUTTONS */}
        <div className="flex gap-2">
          {PRODUCT_LABELS.filter(label =>
  Items.some(item => item.productLabel === label.key)
).map((label) => (
            <button
              key={label.key}
              onClick={() => setSelectedLabel(label.key)}
              className={`px-4 py-2 text-sm rounded-full border border-gray-400 transition font-semibold
                ${
                  selectedLabel === label.key
                    ? "bg-black text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }
              `}
              style={selectedLabel === label.key ?{background:navbarStyling?.backgroundColor || '#000',color:navbarStyling?.textColor || '#fff' }:{}}
            >
              {label.title}
            </button>
          ))}
        </div>
      </div>

      {/* SLIDER */}
      <Slider {...settings}>
        {filteredItems.map((item, idx) => (
          <div key={idx} className="px-2">
            <ProductCard item={item} navbarStyling={navbarStyling} />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HighLightProducts;

