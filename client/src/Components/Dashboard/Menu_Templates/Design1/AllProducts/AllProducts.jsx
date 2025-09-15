import React, { useState, useEffect } from "react";
import "./AllProducts.scss";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, Star } from "lucide-react";

const ProductCard = ({ item, onAddToCart }) => {
  const navigate = useNavigate();

  const hasUnits = item.productType === "Grocery";
  const hasSizes = item.productType === "Clothing" && item.sizes?.length > 0;

  const [selectedSize, setSelectedSize] = useState(
    hasSizes ? item?.sizes[0] || item?.sizes[1]  || item?.sizes[2] || item?.sizes[3]: null
  );

  const displayPrice = hasSizes
    ? selectedSize?.offerPrice || selectedSize?.price
    : item.offerPrice || item.price;

  const originalPrice = hasSizes ? selectedSize?.price : item.price;

  const discount = hasSizes
    ? selectedSize?.discount ||
      (selectedSize?.price && selectedSize?.offerPrice
        ? Math.round(
            ((selectedSize.price - selectedSize.offerPrice) /
              selectedSize.price) *
              100
          )
        : 0)
    : item.price && item.offerPrice
    ? Math.round(((item.price - item.offerPrice) / item.price) * 100)
    : 0;

  const isOutOfStock = hasSizes ? selectedSize?.stock === 0 : item.stock === 0;


  // ❤️ Wishlist Handling (localStorage)
  const [wishlist, setWishlist] = useState(false);

  useEffect(() => {
    const storedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(storedWishlist.includes(item._id));
  }, [item._id]);

  const toggleWishlist = (e) => {
    e.stopPropagation();
    let storedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (wishlist) {
      // remove
      storedWishlist = storedWishlist.filter((id) => id !== item._id);
    } else {
      // add
      storedWishlist.push(item._id);
    }

    localStorage.setItem("wishlist", JSON.stringify(storedWishlist));
    setWishlist(!wishlist);
  };
// ⭐ Ratings logic
const ratingOptions = [1, 1.5, 2.5, 3, 3.5, 4, 4.5, 4.8];
 const [avgRating, setAvgRating] = useState(item?.ratings?.average || 0);
  const [ratingCount, setRatingCount] = useState(item?.ratings?.count || 0);

  useEffect(() => {
    // If product already has rating → keep it
    if (item?.ratings?.average > 0) {
      setAvgRating(item.ratings.average);
      setRatingCount(item.ratings.count || 0);
      return;
    }

    // Check if we already stored a fake rating for this product
    const storedRatings = JSON.parse(localStorage.getItem("productRatings")) || {};
    if (storedRatings[item._id]) {
      setAvgRating(storedRatings[item._id].avgRating);
      setRatingCount(storedRatings[item._id].ratingCount);
    } else {
      // Generate and store random rating
      const randomRating =
        ratingOptions[Math.floor(Math.random() * ratingOptions.length)];
      const randomCount = Math.floor(Math.random() * 500) + 1; // 1–500 reviews

      storedRatings[item._id] = {
        avgRating: randomRating,
        ratingCount: randomCount,
      };

      localStorage.setItem("productRatings", JSON.stringify(storedRatings));

      setAvgRating(randomRating);
      setRatingCount(randomCount);
    }
  }, [item]);
  return (
 <motion.div
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.98 }}
  className="relative product_card bg-white shadow-md rounded-2xl overflow-hidden cursor-pointer border border-gray-100 hover:shadow-lg transition"
  onClick={() =>
    navigate(`/${item.shopUsername}/product/${item.slug || item._id}`)
  }
>
  {/* 🔥 Badge */}
  {discount > 0 && (
    <div className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md z-1">
      {discount}% OFF
    </div>
  )}
  {item?.isHot && (
    <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md z-1">
      HOT
    </div>
  )}

  {/* ❤️ Wishlist */}
  <button
    onClick={toggleWishlist}
    className="absolute top-3 right-3 p-2 rounded-full bg-white shadow z-1"
  >
    <Heart
      size={18}
      className={wishlist ? "text-red-500 fill-red-500" : "text-gray-500"}
    />
  </button>

  {/* 🖼 Product Image */}
  <div className="h-44 md:h-52 w-full flex items-center justify-center bg-gray-50 p-4">
    <img
      src={
        item.ImageType === "Upload_Image"
          ? item.image?.url
          : item.ImageType === "Paste_Image_Address"
          ? item.ImageAddress
          : item.IconLink
      }
      alt={item.itemName}
      className="max-h-full max-w-full object-contain hover:opacity-85"
    />
  </div>

  {/* 📦 Product Details */}
  <div className="p-4 space-y-2">
    <h4 className="text-base font-semibold text-gray-800 line-clamp-1">
      {item.itemName}
    </h4>

    {/* ⭐ Rating */}
    <div className="flex items-center gap-1 text-sm">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          className={
            i < Math.round(avgRating)
              ? "text-yellow-400 fill-yellow-400"
              : "text-gray-300"
          }
        />
      ))}
      <span className="text-gray-500 text-xs ml-1">
        {avgRating.toFixed(1)} ({ratingCount})
      </span>
    </div>

    {/* 📏 Units */}
    {hasUnits && (
      <p className="text-xs text-gray-500 font-medium">
        {item?.packOf} {item?.unit}
      </p>
    )}

    {/* 📏 Sizes */}
    {hasSizes && (
      <div
        className="flex gap-1 mt-2"
        onClick={(e) => e.stopPropagation()}
      >
        {item.sizes.map((sz) => (
          <button
            key={sz.size}
            disabled={sz.stock === 0}
            onClick={() => setSelectedSize(sz)}
            className={`px-3 py-1 rounded-sm text-xs font-medium transition-all duration-200
              ${
                selectedSize?.size === sz.size
                  ? "bg-gray-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }
              ${sz.stock === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {sz.size}
          </button>
        ))}
      </div>
    )}

    {/* 💰 Price */}
    <div className="mt-2 flex items-center gap-2">
      <span className="text-lg text-green-600 font-bold">
        ₹{displayPrice}
      </span>
      {discount > 0 && (
        <span className="text-sm text-gray-400 line-through">
          ₹{originalPrice}
        </span>
      )}
    </div>

{/* 🛒 Add to Cart */}
<motion.button
  whileTap={{ scale: 0.95 }}
  disabled={isOutOfStock}
  onClick={(e) => {
    e.stopPropagation();
    onAddToCart({
      ...item,
      selectedSize: hasSizes ? selectedSize?.size : null,
      finalPrice: displayPrice,
    });
  }}
  className={`group w-full mt-3 py-2 flex items-center justify-center gap-2 rounded-sm text-sm font-medium transition
    ${
      isOutOfStock
        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
        : "bg-green-600 opacity-70 text-white hover:bg-green-600 hover:opacity-100"
    }`}
>
  {/* 🛒 Icon with animation */}
  <motion.div
    variants={{
      initial: { x: 0, rotate: 0, scale: 1 },
      hover: { x: [0, 5, 0], rotate: [0, 15, 0], scale: [1, 1.2, 1] },
    }}
    initial="initial"
    whileHover="hover"
    transition={{ duration: 0.4, ease: "easeInOut" }}
  >
    <ShoppingCart size={16} />
  </motion.div>

  {isOutOfStock ? "Out of Stock" : "Add to Cart"}
</motion.button>


  </div>
</motion.div>

  );
};



const AllProducts = ({
  Categories,
  Items,
  onAddToCart,
  activeCategory,
  setActiveCategory,
  CategoryName,
}) => {
  const [displayItems, setDisplayItems] = useState([]);

  // ✅ Find category name from ID
  const getCategoryName = (id, item) => {
    const category = Categories.find((cat) => cat._id === id);
    if (category) return category.categoryName;

    // fallback to names already in item
    if (item?.subCategoryName) return item.subCategoryName;
    if (item?.parentCategoryName) return item.parentCategoryName;

    return "Unknown";
  };

  useEffect(() => {
    if (activeCategory) {
      const filtered = Items.filter(
        (item) =>
          item.parentCategory === activeCategory ||
          item.subCategory === activeCategory
      );
      setDisplayItems(filtered);
    } else {
      setDisplayItems([...Items].sort(() => Math.random() - 0.5));
    }
  }, [Items, activeCategory]);

  const handleClearFilter = () => {
    setActiveCategory(null); // ✅ Reset category in parent
  };

  return (
    <div className="all_product_container my-6 md:my-4 px-2 md:px-0">
      {/* Header */}
      <div className="header mb-4 flex items-center justify-between">
        <h3 className="md:text-2xl text-black text-2xl font-bold mb-6 capitalize">
          {CategoryName ? `Products in ${CategoryName}` : "All Products"}
        </h3>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {displayItems.length > 0 ? (
          displayItems.map((item, idx) => (
            <ProductCard key={idx} item={item} onAddToCart={onAddToCart} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products found
          </p>
        )}
      </div>
    </div>
  );
};

export default AllProducts;
