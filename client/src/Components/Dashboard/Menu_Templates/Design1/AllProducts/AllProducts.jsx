import React, { useState, useEffect, useContext } from "react";
import "./AllProducts.scss";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, Star } from "lucide-react";
import { AppContext } from "../../../../../../Context/Global_Context";
import CheckoutBar from "../Cart/PurchaseProductSession/CheckoutBar";

const ProductCard = ({ item, onAddToCart, setshowBillModal }) => {
  const navigate = useNavigate();
  let {
    backendUrl,
    addToCart,
    totalItems,
    offerAmount,
    totalAmount,
    cart,
    setCart,
    addedItemId,
    setAddedItemId,
    handleAdd,
    getItemQuantity,
    updateQuantity,
    removeFromCart,
  } = useContext(AppContext);

  const hasUnits = item?.productType === "Grocery";
  const hasSizes = item?.productType === "Clothing" && item?.sizes?.length > 0;

  const [selectedSize, setSelectedSize] = useState(
    hasSizes && item?.sizes?.length > 0 ? item.sizes[0] : null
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
  // likes states
  const [likedItems, setLikedItems] = useState([]);

  const toggleLike = (itemId) => {
    let updatedLikes = [...likedItems];

    if (likedItems.includes(itemId)) {
      updatedLikes = updatedLikes.filter((id) => id !== itemId);
    } else {
      updatedLikes.push(itemId);
    }

    setLikedItems(updatedLikes);
    localStorage.setItem("likedItems", JSON.stringify(updatedLikes));
  };
  useEffect(() => {
    const storedLikes = JSON.parse(localStorage.getItem("likedItems")) || [];
    setLikedItems(storedLikes);
  }, []);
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
    const storedRatings =
      JSON.parse(localStorage.getItem("productRatings")) || {};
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
      className="relative group product_card bg-white  rounded-md overflow-hidden cursor-pointer border border-gray-100 hover:shadow-lg transition"
    >
      {/* 🔥 Badge */}
      {discount > 0 && (
        <div className="absolute top-37 right-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md z-10">
          {discount}% OFF
        </div>
      )}

      {/* ❤️ Wishlist */}
      <button
        type="button"
        onClick={() => toggleLike(item._id)}
        className="absolute top-3 right-3 p-2 rounded-full bg-white shadow z-10"
      >
        <Heart
          size={18}
          className={
            likedItems.includes(item._id)
              ? "text-red-500 fill-red-500"
              : "text-gray-500"
          }
        />
      </button>
      {/* 🏷️ Product Label Badge */}
      {item.productLabel && (
        <div
          className={`relative max-w-fit ml-1 mb-2 px-1 sm:px-3 py-1 rounded-xs text-xs font-semibold text-white shadow-md z-100
      ${
        item.productLabel === "limited-time" &&
        "bg-gradient-to-r from-blue-500 to-indigo-500"
      }
      ${
        item.productLabel === "limited-stock" &&
        "bg-gradient-to-r from-red-500 to-pink-500"
      }
      ${
        item.productLabel === "new-arrival" &&
        "bg-gradient-to-r from-green-500 to-emerald-500"
      }
      ${
        item.productLabel === "best-seller" &&
        "bg-gradient-to-r from-orange-500 to-yellow-500"
      }
    `}
        >
          {item.productLabel === "limited-time" && "⏳ Limited Time"}
          {item.productLabel === "limited-stock" && "📦 Limited Stock"}
          {item.productLabel === "new-arrival" && "🆕 New Arrival"}
          {item.productLabel === "best-seller" && "🔥 Best Seller"}
        </div>
      )}
      {/* 🖼 Product Image */}
      <div className="relative w-full h-40 md:h-55 overflow-hidden bg-white sm:transition-all duration-300 ">
        <img
          src={
            item.ImageType === "Upload_Image"
              ? item.image?.url
              : item.ImageType === "Paste_Image_Address"
              ? item.ImageAddress
              : item.IconLink
          }
          alt={item.itemName}
          className="w-full h-full object-contain transition-all duration-300"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/${item.shopUsername}/product/${item.slug || item._id}`);
          }}
        />
      </div>

      {/* 📦 Product Content */}
      <div className="relative flex flex-col h-[60%] justify-end sm:h-[70%] px-1 sm:px-4 py-2 overflow-hidden ">
        <div className="sm:transition-transform duration-500 ease-in-out sm:group-hover:-translate-y-10">
          {/* 🔝 Product Info */}
          <h4
            className="text-base font-semibold text-gray-800 line-clamp-1 cursor-pointer"
            onClick={() => {
              navigate(
                `/${item.shopUsername}/product/${item.slug || item._id}`
              );
            }}
          >
            {item.itemName}
          </h4>

          {/* ⭐ Rating */}
          <div className="flex items-center sm:gap-1 text-sm mt-1">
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
            <span className="text-gray-500 text-xs sm:ml-1">
              {avgRating.toFixed(1)} ({ratingCount})
            </span>
          </div>

          {/* 📏 Units */}
          {hasUnits && (
            <p className="text-sm text-gray-500 font-medium mt-1">
              {item?.packOf} {item?.unit}
            </p>
          )}

          {/* 📏 Sizes */}
          {hasSizes && (
            <div
              className="flex gap-1 mt-1"
              onClick={(e) => e.stopPropagation()}
            >
              {item.sizes.map((sz) => (
                <button
                  type="button"
                  key={sz.size}
                  disabled={sz.stock === 0}
                  onClick={() => setSelectedSize(sz)}
                  className={`px-3 py-1 rounded-sm text-xs font-medium sm:transition-all duration-200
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
          <div className="my-2 flex items-center gap-2">
            <span className="text-lg text-[#80AB5E] font-medium">
              ₹{displayPrice}
            </span>
            {discount > 0 && (
              <span className="text-sm text-gray-400 line-through">
                ₹{originalPrice}
              </span>
            )}
          </div>
        </div>
        {/* 🔽 Add to Cart Section */}
        <div className="sm:absolute sm:bottom-2 sm:left-0 w-full sm:px-4 transition-all duration-500 ease-in-out sm:opacity-0 sm:translate-y-8 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          {isOutOfStock ? (
            <button
              disabled
              className="w-full py-2 rounded-sm bg-gray-300 text-gray-600 cursor-not-allowed flex items-center justify-center gap-2 text-sm font-medium"
            >
              <ShoppingCart size={16} /> Out of Stock
            </button>
          ) : getItemQuantity(item._id, selectedSize?._id) === 0 ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                const hasSizes = item.productType === "Clothing";

                // Block adding clothing without selecting size
                if (hasSizes && !selectedSize) {
                  alert("Please select a size before adding to cart.");
                  return;
                }

                // Calculate final price safely
                const finalPrice = hasSizes
                  ? Number(selectedSize.offerPrice ?? selectedSize.price ?? 0)
                  : Number(item.offerPrice ?? item.price ?? 0);

                // Pass full selectedSize object, not just size string
                addToCart(item, hasSizes ? selectedSize : null);
              }}
              className="w-full py-2 flex items-center justify-center gap-1 md:gap-2 rounded-sm text-sm font-medium bg-[#80AB5E] text-white hover:bg-[#86aa6b] transition px-2 sm:px-3"
            >
              <ShoppingCart size={16} /> Add To Cart
            </motion.button>
          ) : (
            <div className="flex items-center justify-between gap-3 bg-gray-100 rounded-sm p-2">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();

                  const quantity = getItemQuantity(item._id, selectedSize?._id);

                  if (quantity > 1) {
                    updateQuantity(item._id, quantity - 1, selectedSize?._id);
                  } else {
                    removeFromCart(item._id, selectedSize?._id);
                  }
                }}
                className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-md text-lg"
              >
                −
              </button>
              <div className="min-w-[30px] text-center font-semibold text-gray-700">
                {getItemQuantity(item._id, selectedSize?._id)}
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  updateQuantity(
                    item._id,
                    getItemQuantity(item._id, selectedSize?._id) + 1,
                    selectedSize?._id
                  );
                }}
                className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-md text-lg"
              >
                +
              </button>
            </div>
          )}
        </div>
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
  setshowBillModal,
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
    <div className="all_product_container my-6 md:my-4 px-0 md:px-0 relative">
      {/* Header */}
      <div className="header sm:mb-2 flex items-center justify-between">
        <h3 className="md:text-2xl text-black text-[1.5rem] font-medium pl-1 sm:pl-0 sm:font-semibold mb-6 capitalize">
          {CategoryName == "Related Products" ? (
            <> {"Related Products"}</>
          ) : (
            <>
              {" "}
              {CategoryName ? `Products in ${CategoryName}` : "All Products"}
            </>
          )}
        </h3>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-1 sm:gap-x-5 gap-y-5 sm:gap-y-10">
        {displayItems.length > 0 ? (
          displayItems.map((item, idx) => (
            <ProductCard
              key={idx}
              item={item}
              onAddToCart={onAddToCart}
              setshowBillModal={setshowBillModal}
            />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products found
          </p>
        )}
      </div>
      {/* CheckOutBar */}
      <div className="checkout">
        <CheckoutBar setshowBillModal={setshowBillModal} />
      </div>
    </div>
  );
};

export default AllProducts;
