// import React, { useContext, useEffect, useState } from "react";
// import {
//   FaHeart,
//   FaBox,
//   FaUser,
//   FaHandPointLeft,
//   FaStar,
// } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import { AppContext } from "../../../../../../Context/Global_Context";
// import axios from "axios";
// import StoreFooter from "../Footer/StoreFooter";
// import { Heart } from "lucide-react";
// import Sidebar from "./sideBar";

// const WishlistPage = () => {
//   const navigate = useNavigate();
//   const { backendUrl, client, wishlist, toggleWishlist, isInWishlist,updateQuantity,  getItemQuantity,
//     removeFromCart,addToCart} =
//     useContext(AppContext);

//   const [products, setProducts] = useState([]);
//   const [shop, setShop] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // 👉 Fix: centralize selected sizes state
//   const [selectedSizes, setSelectedSizes] = useState({});

//   const handleSizeSelect = (productId, size) => {
//     setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
//   };
//     const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
//   // Fetch shop data
//   const fetchShopData = async () => {
//     try {
//       const apiUrl =
//         hostname === "localhost" || hostname === "onlineshop4u.in"
//           ? `${backendUrl}/api/alldata/${
//               window.location.pathname.split("/").filter(Boolean)[0]
//             }`
//           : `${backendUrl}/api/alldata/customShop/${hostname}`;

//       const res = await axios.get(apiUrl);
//       setShop(res.data.shop || null);
//     } catch (err) {
//       console.error("❌ Fetch shop error:", err);
//       setShop(null);
//     } finally {
//       setLoading(false);
//     }
//   };
//   // Fetch shop data
//   useEffect(() => {

//     fetchShopData();
//   }, [backendUrl]);

//   // Fetch wishlist products
//   useEffect(() => {
//     const fetchProducts = async () => {
//       if (!wishlist || wishlist.length === 0) {
//         setProducts([]);
//         setLoading(false);
//         return;
//       }
//       try {
//         const res = await axios.post(`${backendUrl}/api/products/getMultiple`, {
//           ids: wishlist,
//         });
//         setProducts(res.data.products || []);
//       } catch (err) {
//         console.error("Failed to fetch wishlist products:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, [wishlist, backendUrl, toggleWishlist]);


//   // Shuffle ratings for display
//   const ratingOptions = [4, 4.2, 4.3, 4.5, 4.7, 4.8, 4.9, 5];
//   const shuffleArray = (arr) => {
//     const array = [...arr];
//     for (let i = array.length - 1; i > 0; i--) {
//       const j = Math.floor(Math.random() * (i + 1));
//       [array[i], array[j]] = [array[j], array[i]];
//     }
//     return array;
//   };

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
//   const isInWishlistLocal = (id) => {
//     const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
//     return wishlist.includes(id);
//   };
//   const handleWishlistToggle = (id) => {
//     let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

//     if (wishlist.includes(id)) {
//       // remove
//       wishlist = wishlist.filter((wid) => wid !== id);
//     } else {
//       // add
//       wishlist.push(id);
//     }

//     localStorage.setItem("wishlist", JSON.stringify(wishlist));
//     toggleWishlist(id); // keep context in sync
//   };

//   if (loading) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
//       {/* Spinner */}
//       <motion.div
//         animate={{ rotate: 360 }}
//         transition={{ repeat: Infinity, duration: 1 }}
//         className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mb-6"
//       ></motion.div>

//       {/* Animated Text */}
//       <div className="flex space-x-2 text-gray-700 text-lg font-semibold">
//         <span>Fetching your Wishlist</span>
//         <motion.span
//           animate={{ y: [0, -5, 0] }}
//           transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
//           className="inline-block"
//         >
//           .
//         </motion.span>
//         <motion.span
//           animate={{ y: [0, -5, 0] }}
//           transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
//           className="inline-block"
//         >
//           .
//         </motion.span>
//         <motion.span
//           animate={{ y: [0, -5, 0] }}
//           transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
//           className="inline-block"
//         >
//           .
//         </motion.span>
//       </div>

//       {/* Optional: bouncing emoji */}
//       <motion.div
//         animate={{ y: [0, -15, 0] }}
//         transition={{ repeat: Infinity, duration: 0.8, delay: 0.6 }}
//         className="mt-4 text-4xl"
//       >
//         🛒
//       </motion.div>
//     </div>
//     );
//   }

//   return (
//     <div className="bg-gray-50 min-h-screen pt-[15vh] px-2 sm:px-4">
//       <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-4">
//         {/* Sidebar */}
//         <Sidebar client={client} shop={shop} loading={loading} />

//         <div className="content flex flex-col grap-4 w-full sm:p-0 pt-[5vh]">
//           <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
//            Your WishList
//             <sup className="ml-0 text-sm bg-gray-200 px-3 py-1 text-green-800 rounded-full">
//               {wishlist?.length}
//             </sup>
//           </h2>
//           {/* Wishlist Products */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.3 }}
//             className="flex-1 grid grid-cols-2  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 min-h-[auto]"
//           >
//             {wishlist.length === 0 ? (
//               <div className="col-span-full text-center text-gray-500 mt-20">
//                 Your wishlist is empty 😔
//               </div>
//             ) : (
//               products.map((item) => {
//                 const hasUnits = item.productType === "Grocery";
//                 const hasSizes =
//                   item.productType === "Clothing" && item.sizes?.length > 0;

//                 // 👉 Now we read from centralized selectedSizes state
//                 const selectedSize =
//                   selectedSizes[item._id] || (hasSizes ? item.sizes[0] : null);

//                 const displayPrice = hasSizes
//                   ? selectedSize?.offerPrice || selectedSize?.price
//                   : item.offerPrice || item.price;

//                 const originalPrice = hasSizes
//                   ? selectedSize?.price
//                   : item.price;

//                 const discount = hasSizes
//                   ? selectedSize?.discount ||
//                     (selectedSize?.price && selectedSize?.offerPrice
//                       ? Math.round(
//                           ((selectedSize.price - selectedSize.offerPrice) /
//                             selectedSize.price) *
//                             100
//                         )
//                       : 0)
//                   : item.price && item.offerPrice
//                   ? Math.round(
//                       ((item.price - item.offerPrice) / item.price) * 100
//                     )
//                   : 0;

//                 // Ratings
//                 let avgRating =
//                   item.ratings?.average || shuffleArray(ratingOptions)[0];
//                 let ratingCount = item.ratings?.count || generateRatingCount();

//                 return (
//                   <motion.div
//                     key={item._id}
//                     whileHover={{ scale: 1.03 }}
//                     whileTap={{ scale: 0.98 }}
//                     className="relative group product_card bg-white rounded-md overflow-hidden cursor-pointer border border-gray-300 hover:shadow-lg transition"
//                   >
//                     {/* ❤️ Wishlist */}
//                     <button
//                       type="button"
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleWishlistToggle(item._id); // ✅ update LS + context
//                       }}
//                       className="absolute top-3 right-3 p-2 rounded-full bg-white shadow z-10"
//                     >
//                       <Heart
//                         size={18}
//                         className={
//                           isInWishlistLocal(item._id) // ✅ check localStorage
//                             ? "text-red-500 fill-red-500"
//                             : "text-gray-400"
//                         }
//                       />
//                     </button>

//                     {/* Discount Badge */}
//                     {discount > 0 && (
//                       <div className="absolute top-3 -left-0 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full z-10">
//                         {discount}% OFF
//                       </div>
//                     )}

//                     {/* Product Image */}
//                     <div
//                       className="relative w-full h-40 md:h-55 overflow-hidden bg-white cursor-pointer"
//                       onClick={() =>
//                         navigate(
//                           `/${item.shopUsername}/product/${
//                             item.slug || item._id
//                           }`
//                         )
//                       }
//                     >
//                       <img
//                         src={
//                           item.ImageType === "Upload_Image"
//                             ? item.image?.url
//                             : item.ImageType === "Paste_Image_Address"
//                             ? item.ImageAddress
//                             : item.IconLink
//                         }
//                         alt={item.itemName}
//                         className="w-full h-full object-contain transition-all duration-300"
//                       />
//                     </div>

//                     {/* Product Info */}
//                     <div className="p-2 flex flex-col gap-1">
//                       <h4
//                         className="text-base font-semibold text-gray-800 line-clamp-1 cursor-pointer"
//                         onClick={() =>
//                           navigate(
//                             `/${item.shopUsername}/product/${
//                               item.slug || item._id
//                             }`
//                           )
//                         }
//                       >
//                         {item.itemName}
//                       </h4>

//                       {/* Ratings */}
//                       <div className="flex items-center gap-1 text-sm mt-1">
//                         {[...Array(5)].map((_, i) => (
//                           <FaStar
//                             key={i}
//                             className={
//                               i < Math.round(avgRating)
//                                 ? "text-yellow-400"
//                                 : "text-gray-300"
//                             }
//                           />
//                         ))}
//                         <span className="text-gray-500 text-xs ml-1">
//                           {avgRating.toFixed(1)} ({ratingCount})
//                         </span>
//                       </div>

//                       {/* Units */}
//                       {hasUnits && (
//                         <p className="text-sm text-gray-500 font-medium mt-1">
//                           {item?.packOf} {item?.unit}
//                         </p>
//                       )}

//                       {/* Sizes */}
//                       {hasSizes && (
//                         <div
//                           className="flex gap-1 mt-1"
//                           onClick={(e) => e.stopPropagation()}
//                         >
//                           {item.sizes.map((sz) => (
//                             <button
//                               type="button"
//                               key={sz.size}
//                               disabled={sz.stock === 0}
//                               onClick={() => handleSizeSelect(item._id, sz)}
//                               className={`px-3 py-1 rounded-sm text-xs font-medium sm:transition-all duration-200
//                               ${
//                                 selectedSize?.size === sz.size
//                                   ? "bg-gray-600 text-white shadow-md"
//                                   : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                               }
//                               ${
//                                 sz.stock === 0
//                                   ? "opacity-50 cursor-not-allowed"
//                                   : ""
//                               }`}
//                             >
//                               {sz.size}
//                             </button>
//                           ))}
//                         </div>
//                       )}

//                       {/* Price */}
//                       <div className="my-2 flex items-center gap-2">
//                         <span className="text-lg text-[#80AB5E] font-medium">
//                           ₹{displayPrice}
//                         </span>
//                         {discount > 0 && (
//                           <span className="text-sm text-gray-400 line-through">
//                             ₹{originalPrice}
//                           </span>
//                         )}

//                       </div>

//                         {/* 🔽 Add to Cart Section */}
                        
//         <div className="sm:absolute sm:bottom-2 sm:left-0 w-full sm:px-4 transition-all duration-500 ease-in-out sm:opacity-0 sm:translate-y-8 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
//           {isOutOfStock || item?.outOfStock ? (
//             <button
//               disabled
//               className="w-full py-2 rounded-sm bg-gray-300 text-gray-600 cursor-not-allowed flex items-center justify-center gap-2 text-sm font-medium"
//             >
//               <ShoppingCart size={16} /> Out of Stock
//             </button>
//           ) : getItemQuantity(item._id, selectedSize?._id) === 0 ? (
//             <motion.button
//               type="button"
//               whileTap={{ scale: 0.95 }}
//               onClick={(e) => {
//                 e.preventDefault();
//                 e.stopPropagation();

//                 const hasSizes = item.productType === "Clothing";

//                 // Block adding clothing without selecting size
//                 if (hasSizes && !selectedSize) {
//                   alert("Please select a size before adding to cart.");
//                   return;
//                 }

//                 // Calculate final price safely
//                 const finalPrice = hasSizes
//                   ? Number(selectedSize.offerPrice ?? selectedSize.price ?? 0)
//                   : Number(item.offerPrice ?? item.price ?? 0);

//                 // Pass full selectedSize object, not just size string
//                 addToCart(item, hasSizes ? selectedSize : null);
//               }}
//               className="w-full py-2 flex items-center justify-center gap-1 md:gap-2 rounded-sm text-sm font-medium bg-[#80AB5E] text-white hover:bg-[#86aa6b] transition px-2 sm:px-3"
//             >
//               <ShoppingCart size={16} /> Add To Cart
//             </motion.button>
//           ) : (
//             <div className="flex items-center justify-between gap-3 bg-gray-100 rounded-sm p-2">
//               <button
//                 type="button"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   e.stopPropagation();

//                   const quantity = getItemQuantity(item._id, selectedSize?._id);

//                   if (quantity > 1) {
//                     updateQuantity(item._id, quantity - 1, selectedSize?._id);
//                   } else {
//                     removeFromCart(item._id, selectedSize?._id);
//                   }
//                 }}
//                 className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-md text-lg"
//               >
//                 −
//               </button>
//               <div className="min-w-[30px] text-center font-semibold text-gray-700">
//                 {getItemQuantity(item._id, selectedSize?._id)}
//               </div>
//               <button
//                 type="button"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   e.stopPropagation();
//                   updateQuantity(
//                     item._id,
//                     getItemQuantity(item._id, selectedSize?._id) + 1,
//                     selectedSize?._id
//                   );
//                 }}
//                 className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-md text-lg"
//               >
//                 +
//               </button>
//             </div>
//           )}
//         </div>
//                     </div>
//                   </motion.div>
//                 );
//               })
//             )}
//           </motion.div>
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="mt-6 max-w-[1200px] mx-auto">
//         <StoreFooter Shop={shop} />
//       </div>
//     </div>
//   );
// };

// export default WishlistPage;
import React, { useContext, useEffect, useState } from "react";
import {
  FaStar,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
import StoreFooter from "../Footer/StoreFooter";
import { Heart, ShoppingCart } from "lucide-react"; // ✅ Added ShoppingCart
import Sidebar from "./sideBar";

const WishlistPage = () => {
  const navigate = useNavigate();
  const {
    backendUrl,
    client,
    wishlist,
    toggleWishlist,
    isInWishlist,
    updateQuantity,
    getItemQuantity,
    removeFromCart,
    addToCart,
  } = useContext(AppContext);

  const [products, setProducts] = useState([]);
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);

  // 👉 Fix: centralized selected sizes
  const [selectedSizes, setSelectedSizes] = useState({});

  const handleSizeSelect = (productId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  // Fetch shop data
  const fetchShopData = async () => {
    try {
      const apiUrl =
        hostname === "localhost" || hostname === "onlineshop4u.in"
          ? `${backendUrl}/api/alldata/${
              window.location.pathname.split("/").filter(Boolean)[0]
            }`
          : `${backendUrl}/api/alldata/customShop/${hostname}`;

      const res = await axios.get(apiUrl);
      setShop(res.data.shop || null);
    } catch (err) {
      console.error("❌ Fetch shop error:", err);
      setShop(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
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

  // Helpers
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
      [20, 100],
      [100, 300],
      [300, 500],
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
      wishlist = wishlist.filter((wid) => wid !== id);
    } else {
      wishlist.push(id);
    }
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    toggleWishlist(id);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        {/* Spinner */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mb-6"
        ></motion.div>

        {/* Animated Text */}
        <div className="flex space-x-2 text-gray-700 text-lg font-semibold">
          <span>Fetching your Wishlist</span>
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
            className="inline-block"
          >
            .
          </motion.span>
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
            className="inline-block"
          >
            .
          </motion.span>
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
            className="inline-block"
          >
            .
          </motion.span>
        </div>

        {/* Optional: bouncing emoji */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 0.8, delay: 0.6 }}
          className="mt-4 text-4xl"
        >
          🛒
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-[15vh] sm:pt-[10vh] px-2 sm:px-4 relative">
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-4 relative">
        {/* Sidebar */}
        <Sidebar client={client} shop={shop} loading={loading} />

        <div className="content flex flex-col grap-4 w-full sm:p-0 pt-[5vh]">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-800 flex items-center gap-2 md:pl-[19rem]">
            Your WishList
            <sup className="ml-0 text-sm bg-gray-200 px-3 py-1 text-green-800 rounded-full">
              {wishlist?.length}
            </sup>
          </h2>

          {/* Wishlist Products */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex-1 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 min-h-[auto] md:pl-[19rem]"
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

                const selectedSize =
                  selectedSizes[item._id] || (hasSizes ? item.sizes[0] : null);

                const displayPrice = hasSizes
                  ? selectedSize?.offerPrice || selectedSize?.price
                  : item.offerPrice || item.price;

                const originalPrice = hasSizes
                  ? selectedSize?.price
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
                  : item.price && item.offerPrice
                  ? Math.round(
                      ((item.price - item.offerPrice) / item.price) * 100
                    )
                  : 0;

                let avgRating =
                  item.ratings?.average || shuffleArray(ratingOptions)[0];
                let ratingCount = item.ratings?.count || generateRatingCount();

                return (
                <motion.div
  key={item._id}
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.97 }}
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
  className="relative product_card bg-white rounded-xl overflow-hidden cursor-pointer border border-gray-200 shadow-sm hover:shadow-lg transition"
>
  {/* ❤️ Wishlist */}
  <button
    type="button"
    onClick={(e) => {
      e.stopPropagation();
      handleWishlistToggle(item._id);
    }}
    className="absolute top-3 right-3 p-2 rounded-full bg-white shadow-md z-10 hover:scale-110 transition"
  >
    <Heart
      size={18}
      className={
        isInWishlistLocal(item._id)
          ? "text-red-500 fill-red-500"
          : "text-gray-400"
      }
    />
  </button>

  {/* Discount Badge */}
  {discount > 0 && (
    <div className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-md">
      {discount}% OFF
    </div>
  )}

  {/* Product Image */}
  <div
    className="relative w-full h-44 md:h-46 overflow-hidden bg-white flex items-center justify-center"
    onClick={() =>
      navigate(`/${item.shopUsername}/product/${item.slug || item._id}`)
    }
  >
    <motion.img
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      src={
        item.ImageType === "Upload_Image"
          ? item.image?.url
          : item.ImageType === "Paste_Image_Address"
          ? item.ImageAddress
          : item.IconLink
      }
      alt={item.itemName}
      className="w-full h-full object-contain"
    />
  </div>

  {/* Product Info */}
  <div className="px-3 flex flex-col gap-2">
    {/* Title */}
    <h4
      className="text-base font-semibold text-gray-800 line-clamp-1 cursor-pointer hover:text-[#80AB5E] transition"
      onClick={() =>
        navigate(`/${item.shopUsername}/product/${item.slug || item._id}`)
      }
    >
      {item.itemName}
    </h4>

    {/* Ratings */}
    <div className="flex items-center gap-1 text-sm">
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
      <p className="text-sm text-gray-500 font-medium">
        {item?.packOf} {item?.unit}
      </p>
    )}

    {/* Sizes */}
    {hasSizes && (
      <div
        className="flex gap-2 mt-1 flex-wrap"
        onClick={(e) => e.stopPropagation()}
      >
        {item.sizes.map((sz) => (
          <button
            type="button"
            key={sz.size}
            disabled={sz.stock === 0}
            onClick={() => handleSizeSelect(item._id, sz)}
            className={`px-3 py-1 rounded-md text-xs font-medium transition
              ${
                selectedSize?.size === sz.size
                  ? "bg-[#80AB5E] text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }
              ${sz.stock === 0 ? "opacity-50 cursor-not-allowed" : ""}
            `}
          >
            {sz.size}
          </button>
        ))}
      </div>
    )}

    {/* Price */}
    <div className="my-1 flex items-center gap-2">
      <span className="text-lg text-[#80AB5E] font-semibold">
        ₹{displayPrice}
      </span>
      {discount > 0 && (
        <span className="text-sm text-gray-400 line-through">
          ₹{originalPrice}
        </span>
      )}
    </div>

    {/* Add to Cart Section - Always visible */}
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="mt-0"
    >
      {item?.outOfStock ? (
        <button
          disabled
          className="w-full py-2 rounded-md bg-gray-200 text-gray-600 cursor-not-allowed flex items-center justify-center gap-2 text-sm font-medium"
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

            if (hasSizes && !selectedSize) {
              alert("Please select a size before adding to cart.");
              return;
            }

            addToCart(item, hasSizes ? selectedSize : null);
          }}
          className="w-full py-2 flex items-center justify-center gap-2 rounded-md text-sm font-medium bg-[#80AB5E] text-white hover:bg-[#6e9650] transition"
        >
          <ShoppingCart size={16} /> Add To Cart
        </motion.button>
      ) : (
        <div className="flex items-center justify-between gap-3 bg-gray-100 rounded-md p-2">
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
    </motion.div>
  </div>
</motion.div>

                );
              })
            )}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 max-w-[1200px] mx-auto">
        <StoreFooter Shop={shop} />
      </div>
    </div>
  );
};

export default WishlistPage;
