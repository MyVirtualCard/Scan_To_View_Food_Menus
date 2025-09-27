import React, { useContext, useEffect, useState } from "react";
import {
  FaHeart,
  FaBox,
  FaUser,
  FaHandPointLeft,
  FaStar,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
import StoreFooter from "../Footer/StoreFooter";
import { Heart } from "lucide-react";

const WishlistPage = () => {
  const navigate = useNavigate();
  const { backendUrl, client, wishlist, toggleWishlist, isInWishlist } =
    useContext(AppContext);

  const [products, setProducts] = useState([]);
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);

  // 👉 Fix: centralize selected sizes state
  const [selectedSizes, setSelectedSizes] = useState({});

  const handleSizeSelect = (productId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  // Fetch shop data
  useEffect(() => {
    const fetchShopData = async () => {
      try {
        const hostname = window.location.hostname
          .replace(/^www\./, "")
          .toLowerCase();
        const shopPath = window.location.pathname.split("/").filter(Boolean)[0];
        const apiUrl =
          hostname === "localhost" || hostname === "onlineshop4u.in"
            ? `${backendUrl}/api/alldata/${shopPath}`
            : `${backendUrl}/api/alldata/customShop/${hostname}`;
        const res = await axios.get(apiUrl);
        setShop(res.data.shop || null);
      } catch (err) {
        console.error("Fetch shop error:", err);
      }
    };
    fetchShopData();
  }, [backendUrl]);

  // Fetch wishlist products
  useEffect(() => {
    const fetchProducts = async () => {
      if (!wishlist || wishlist.length === 0) {
        setProducts([]);
        setLoading(false);
        return;
      }
      try {
        const res = await axios.post(`${backendUrl}/api/products/getMultiple`, {
          ids: wishlist,
        });
        setProducts(res.data.products || []);
      } catch (err) {
        console.error("Failed to fetch wishlist products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [wishlist, backendUrl, toggleWishlist]);

  // Shuffle ratings for display
  const ratingOptions = [4, 4.2, 4.3, 4.5, 4.7, 4.8, 4.9, 5];
  const shuffleArray = (arr) => {
    const array = [...arr];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };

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
  const isInWishlistLocal = (id) => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    return wishlist.includes(id);
  };
  const handleWishlistToggle = (id) => {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (wishlist.includes(id)) {
      // remove
      wishlist = wishlist.filter((wid) => wid !== id);
    } else {
      // add
      wishlist.push(id);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    toggleWishlist(id); // keep context in sync
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-600 text-lg font-medium animate-pulse">
        Loading wishlist...
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-[15vh] px-2 sm:px-4">
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-4">
       {/* Sidebar */}
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl shadow-sm p-4 w-full lg:w-72 flex-shrink-0"
              >
                <div className="flex flex-col items-center text-center mb-6 relative">
                  <img
                    src={
                      client?.profileImage ||
                      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhVSHxKxeD9Tdg65juWHA_tU_Hyt89DgJ3qQ&s"
                    }
                    alt="Profile"
                    className="w-20 h-20 rounded-full border border-gray-300 shadow-sm object-cover"
                  />
                  <h2 className="mt-3 font-semibold text-lg">{client?.name}</h2>
                  <p className="text-gray-500 text-sm break-words">{client?.email}</p>
                  <div className="absolute flex gap-2 -top-5 -left-5 sm:-left-20">
                    <button
                      onClick={() => navigate(`/${shop?.shopUsername}`)}
                      className="text-blue-600 bg-blue-50 hover:bg-blue-100 p-2  flex justify-center place-items-center gap-2"
                    >
                      <FaHandPointLeft /> Back to Order
                    </button>
                  </div>
                </div>
      
                <div
                  className="flex flex-row lg:flex-col w-full 
                      justify-around lg:justify-start 
                      space-x-1 lg:space-x-0 lg:space-y-2 
                      bg-white rounded-xl shadow-sm p-0 lg:p-4"
                >
                  {/* Profile */}
                  <button
                    className="flex items-center justify-center lg:justify-start 
                     w-full px-3 py-2 rounded-lg 
                     hover:bg-blue-50 transition 
                     text-gray-700 font-medium"
                    onClick={() => navigate(`/${shop?.shopUsername}/profile`)}
                  >
                    <FaUser className="mr-2 text-blue-600  sm:inline" />
                    <span className="text-sm sm:text-base">Profile</span>
                  </button>
      
                  {/* Orders (active state example) */}
                  <button
                    className="flex items-center justify-center lg:justify-start 
                     w-full px-3 py-2 rounded-lg 
                     bg-blue-100 text-blue-600 font-semibold shadow-sm"
                    onClick={() => navigate(`/${shop?.shopUsername}/orders`)}
                  >
                    <FaBox className="mr-2  sm:inline" />
                    <span className="text-sm sm:text-base">Orders</span>
                  </button>
      
                  {/* Wishlist */}
                  <button
                    className="flex items-center justify-center lg:justify-start 
                     w-full px-3 py-2 rounded-lg 
                     hover:bg-pink-50 transition 
                     text-gray-700 font-medium"
                       onClick={() => navigate(`/${shop?.shopUsername}/wishlist`)}
                  >
                    <FaHeart className="mr-2 text-pink-500  sm:inline" />
                    <span className="text-sm sm:text-base">Wishlist</span>
                  </button>
                </div>
              </motion.div>

        {/* Wishlist Products */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex-1 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 min-h-[auto]"
        >
          {wishlist.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 mt-20">
              Your wishlist is empty 😔
            </div>
          ) : (
            products.map((item) => {
              const hasUnits = item.productType === "Grocery";
              const hasSizes =
                item.productType === "Clothing" && item.sizes?.length > 0;

              // 👉 Now we read from centralized selectedSizes state
              const selectedSize =
                selectedSizes[item._id] || (hasSizes ? item.sizes[0] : null);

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
                ? Math.round(
                    ((item.price - item.offerPrice) / item.price) * 100
                  )
                : 0;

              // Ratings
              let avgRating =
                item.ratings?.average || shuffleArray(ratingOptions)[0];
              let ratingCount = item.ratings?.count || generateRatingCount();

              return (
                <motion.div
                  key={item._id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative group product_card bg-white rounded-md overflow-hidden cursor-pointer border border-gray-300 hover:shadow-lg transition"
                >
                  {/* ❤️ Wishlist */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleWishlistToggle(item._id); // ✅ update LS + context
                    }}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white shadow z-10"
                  >
                    <Heart
                      size={18}
                      className={
                        isInWishlistLocal(item._id) // ✅ check localStorage
                          ? "text-red-500 fill-red-500"
                          : "text-gray-400"
                      }
                    />
                  </button>

                  {/* Discount Badge */}
                  {discount > 0 && (
                    <div className="absolute top-3 -left-0 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full z-10">
                      {discount}% OFF
                    </div>
                  )}

                  {/* Product Image */}
                  <div
                    className="relative w-full h-40 md:h-55 overflow-hidden bg-white cursor-pointer"
                    onClick={() =>
                      navigate(
                        `/${item.shopUsername}/product/${item.slug || item._id}`
                      )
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
                      className="w-full h-full object-contain transition-all duration-300"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-2 flex flex-col gap-1">
                    <h4
                      className="text-base font-semibold text-gray-800 line-clamp-1 cursor-pointer"
                      onClick={() =>
                        navigate(
                          `/${item.shopUsername}/product/${
                            item.slug || item._id
                          }`
                        )
                      }
                    >
                      {item.itemName}
                    </h4>

                    {/* Ratings */}
                    <div className="flex items-center gap-1 text-sm mt-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={
                            i < Math.round(avgRating)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                      <span className="text-gray-500 text-xs ml-1">
                        {avgRating.toFixed(1)} ({ratingCount})
                      </span>
                    </div>

                    {/* Units */}
                    {hasUnits && (
                      <p className="text-sm text-gray-500 font-medium mt-1">
                        {item?.packOf} {item?.unit}
                      </p>
                    )}

                    {/* Sizes */}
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
                            onClick={() => handleSizeSelect(item._id, sz)}
                            className={`px-3 py-1 rounded-sm text-xs font-medium sm:transition-all duration-200
                              ${
                                selectedSize?.size === sz.size
                                  ? "bg-gray-600 text-white shadow-md"
                                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                              }
                              ${
                                sz.stock === 0
                                  ? "opacity-50 cursor-not-allowed"
                                  : ""
                              }`}
                          >
                            {sz.size}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Price */}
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
                </motion.div>
              );
            })
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-6 max-w-[1200px] mx-auto">
        <StoreFooter Shop={shop} />
      </div>
    </div>
  );
};

export default WishlistPage;
