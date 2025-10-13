

// import { useState } from "react";
// import { IoCartOutline } from "react-icons/io5";
// import { IoMdHeartEmpty } from "react-icons/io";
// import { BsEmojiFrown } from "react-icons/bs";
// import { CheckCheck, ScanEye } from "lucide-react";
// import { motion } from "framer-motion";
// import "./ProductDetails.scss";
// export default function ProductDetail({
//   product,
//   Shop,
//   addToCart,
//   removeFromCart,
//   updateQuantity,
//   getItemQuantity,
//   likedItems,
//   toggleLike,
//   watching,
//   Categories,
// }) {
//   const [selectedImage, setSelectedImage] = useState(
//     product?.ImageType === "Upload_Image"
//       ? product?.image?.url
//       : product?.ImageType === "Paste_Image_Address"
//       ? product?.ImageAddress
//       : product?.IconLink
//   );

//   // ✅ Size state (only for clothing)
//   const [selectedSize, setSelectedSize] = useState(
//     product?.productType === "Clothing" && product?.sizes?.length > 0
//       ? product.sizes[0]
//       : null
//   );

//   return (
//     <div className="product_content container mx-auto px-1 py-4">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-xl shadow-sm p-1">
//         {/* 🔹 Left: Image Section */}
//         <div className="flex flex-col items-center gap-4 relative">
//           <motion.img
//             key={selectedImage}
//             src={selectedImage}
//             alt={product?.itemName}
//             className="w-full max-w-xs h-auto object-contain rounded-lg border border-gray-300"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.4 }}
//           />

//           {/* Thumbnails */}
//           <div className="flex gap-2 overflow-x-auto">
//             {[product?.image?.url, product?.ImageAddress, product?.IconLink]
//               .filter(Boolean)
//               .map((img, i) => (
//                 <img
//                   key={i}
//                   src={img}
//                   alt={`thumb-${i}`}
//                   className={`w-16 h-16 object-cover rounded-lg cursor-pointer border-1 ${
//                     selectedImage === img
//                       ? "border-[#80AB5E]"
//                       : "border-gray-200"
//                   }`}
//                   onClick={() => setSelectedImage(img)}
//                 />
//               ))}
//           </div>

//           {/* 🔥 Highlight Badge */}
//           {product.productLabel && (
//             <div
//               className={`absolute left-3 top-3 max-w-fit px-4 py-2 rounded-xs text-sm font-semibold text-white shadow-md z-10
//               ${
//                 product.productLabel === "limited-time" &&
//                 "bg-gradient-to-r from-blue-500 to-indigo-500"
//               }
//               ${
//                 product.productLabel === "limited-stock" &&
//                 "bg-gradient-to-r from-red-500 to-pink-500"
//               }
//               ${
//                 product.productLabel === "new-arrival" &&
//                 "bg-gradient-to-r from-green-500 to-emerald-500"
//               }
//               ${
//                 product.productLabel === "best-seller" &&
//                 "bg-gradient-to-r from-orange-500 to-yellow-500"
//               }
//             `}
//             >
//               {product.productLabel === "limited-time" && "⏳ Limited Time"}
//               {product.productLabel === "limited-stock" && "📦 Limited Stock"}
//               {product.productLabel === "new-arrival" && "🆕 New Arrival"}
//               {product.productLabel === "best-seller" && "🔥 Best Seller"}
//             </div>
//           )}

//           {/* 💸 Discount Badge */}
//           {selectedSize
//             ? selectedSize.offerPrice &&
//               selectedSize.offerPrice < selectedSize.price && (
//                 <span className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-md">
//                   {Math.round(
//                     ((selectedSize.price - selectedSize.offerPrice) /
//                       selectedSize.price) *
//                       100
//                   )}
//                   % OFF
//                 </span>
//               )
//             : product?.price &&
//               product?.offerPrice &&
//               product.offerPrice < product.price && (
//                 <span className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
//                   {Math.round(
//                     ((product.price - product.offerPrice) / product.price) * 100
//                   )}
//                   % OFF
//                 </span>
//               )}
//         </div>

//         {/* 🔹 Right: Product Info */}
//         <div className="flex flex-col gap-4">
//           {/* Title */}
//           <h1 className="text-2xl font-bold text-gray-800">
//             {product?.itemName}
//           </h1>

//           {/* Category */}
//           <p className="text-sm text-gray-500">
//             Category:{" "}
//             <span className="font-medium text-gray-800">
//               {Categories.find((cat) => cat._id === product?.parentCategory)
//                 ?.categoryName || "Unknown"}
//             </span>
//           </p>

//           {/* ✅ Clothing Size Selector */}
//           {product?.productType === "Clothing" &&
//             product?.sizes?.length > 0 && (
//               <div className="flex flex-col gap-2">
//                 <p className="font-semibold text-gray-700">Select Size:</p>
//                 <div className="flex gap-2 flex-wrap">
//                   {product.sizes.map((size) => (
//                     <button
//                       key={size._id}
//                       onClick={() => setSelectedSize(size)}
//                       className={`px-3 py-1 rounded-lg border ${
//                         selectedSize?._id === size._id
//                           ? "bg-blue-500 text-white border-blue-500"
//                           : "bg-white text-gray-800 border-gray-300"
//                       }`}
//                     >
//                       {size.size}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}

//           {/* Price Section */}
//           <div className="flex items-center gap-6">
//             <div>
//               <p className="text-gray-600 text-sm">Base Price</p>
//               {(
//                 selectedSize ? selectedSize.offerPrice : product?.offerPrice
//               ) ? (
//                 <p className="text-gray-400 line-through">
//                   ₹{selectedSize ? selectedSize.price : product?.price}
//                 </p>
//               ) : (
//                 <p className="text-xl font-semibold text-[#80AB5E]">
//                   ₹{selectedSize ? selectedSize.price : product?.price}
//                 </p>
//               )}
//             </div>
//             <div>
//               <p className="text-gray-600 text-sm">Offer Price</p>
//               {(
//                 selectedSize ? selectedSize.offerPrice : product?.offerPrice
//               ) ? (
//                 <p className="text-xl font-semibold text-green-600">
//                   ₹
//                   {selectedSize ? selectedSize.offerPrice : product?.offerPrice}
//                 </p>
//               ) : (
//                 <p className="text-gray-400">--</p>
//               )}
//             </div>
//           </div>
//         <div className="cart_row">
//   <div className={`action ${product?.outOfStock ? "fullwidth" : ""}`}>
//     {product?.outOfStock || product?.stock <=0 ? (
//       <button className="outofstock">
//         Out Of Stock.. <BsEmojiFrown className="icon" />
//       </button>
//     ) : (
//       <div className="add">
//         {getItemQuantity(product._id) > 0 ? (
//           <div className="qty-controls">
//             <button
//               onClick={() =>
//                 getItemQuantity(product._id) > 1
//                   ? updateQuantity(product._id, getItemQuantity(product._id) - 1)
//                   : removeFromCart(product._id)
//               }
//               className="qty-btn"
//             >
//               –
//             </button>
//             <div className="qty-display">
//               {getItemQuantity(product._id)}
//             </div>
//             <button
//               onClick={() =>
//                 updateQuantity(product._id, getItemQuantity(product._id) + 1)
//               }
//               className="qty-btn"
//             >
//               +
//             </button>
//           </div>
//         ) : (
//           <button onClick={() => addToCart(product)} className="add-button">
//             <IoCartOutline className="icon" />
//             Add to Cart
//           </button>
//         )}
//       </div>
//     )}
//   </div>
// </div>

//           {/* Wishlist */}
//           <div
//             className="flex items-center gap-2 cursor-pointer"
//             onClick={() => toggleLike(product._id)}
//           >
//             {likedItems.includes(product._id) ? (
//               <>
//                 <CheckCheck className="text-green-600" />
//                 <span className="text-green-600 text-sm">
//                   Added to wishlist
//                 </span>
//               </>
//             ) : (
//               <>
//                 <IoMdHeartEmpty className="text-gray-700" />
//                 <span className="text-sm">Add to wishlist</span>
//               </>
//             )}
//           </div>

//           {/* Description */}
//           <div>
//             <h3 className="font-semibold text-gray-800">Description</h3>
//             <p
//               className="text-sm text-gray-600 mt-1 leading-relaxed"
//               dangerouslySetInnerHTML={{ __html: product?.description }}
//             />
//           </div>

//           {/* Real-time watching */}
//           <div className="flex items-center gap-2 bg-green-50 text-gray-800 px-4 py-2 rounded-md shadow-sm">
//             <ScanEye className="w-4 h-4" />
//             <span className="font-semibold">{watching}</span>
//             <span className="text-sm text-gray-600">
//               people watching this product now
//             </span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import { useState, useContext } from "react";
import { IoCartOutline } from "react-icons/io5";
import { IoMdHeartEmpty } from "react-icons/io";
import { BsEmojiFrown } from "react-icons/bs";
import { CheckCheck, ScanEye } from "lucide-react";
import { motion } from "framer-motion";
import { AppContext } from "../../../../../../Context/Global_Context";

export default function ProductDetail({
  product,
  Categories,
  addToCart,
  removeFromCart,
  updateQuantity,
  getItemQuantity,
  watching,
}) {
  const { toggleWishlist, isInWishlist } = useContext(AppContext);

  // Images
  const images = [product?.image?.url, product?.ImageAddress, product?.IconLink].filter(Boolean);
  const [selectedImage, setSelectedImage] = useState(images[0]);

  // Sizes & Variants
  const hasSizes = product?.productType === "Clothing" && product?.sizes?.length > 0;
  const [selectedSize, setSelectedSize] = useState(
    hasSizes ? product.sizes.find((s) => s.stock > 0) || product.sizes[0] : null
  );

  const hasVariants = product?.productType === "Grocery" && product?.variants?.length > 0;
  const [selectedVariant, setSelectedVariant] = useState(
    hasVariants ? product.variants.find((v) => v.stock > 0) || product.variants[0] : null
  );

  // Price & Stock
  const displayPrice = hasSizes
    ? selectedSize?.offerPrice || selectedSize?.price
    : hasVariants
    ? selectedVariant?.offerPrice || selectedVariant?.price
    : product?.offerPrice || product?.price;

  const originalPrice = hasSizes
    ? selectedSize?.price
    : hasVariants
    ? selectedVariant?.price
    : product?.price;

  const discount =
    displayPrice && originalPrice && displayPrice < originalPrice
      ? Math.round(((originalPrice - displayPrice) / originalPrice) * 100)
      : 0;

  const isOutOfStock = hasSizes
    ? selectedSize?.stock === 0
    : hasVariants
    ? selectedVariant?.stock === 0
    : product?.stock === 0 || product?.outOfStock;

  // Handlers
  const handleAddToCart = () => {
    if (hasSizes && !selectedSize) return alert("Please select a size");
    if (hasVariants && !selectedVariant) return alert("Please select a variant");

    const option = hasSizes ? selectedSize : hasVariants ? selectedVariant : null;
    addToCart(product, option);
  };

  return (
    <div className="product_content max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-6">

        {/* Left Section - Images */}
        <div className="flex flex-col items-center gap-4">
          <motion.img
            key={selectedImage}
            src={selectedImage}
            alt={product?.itemName}
            className="w-full max-w-md h-auto object-contain rounded-lg border border-gray-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          />

          <div className="flex gap-2 mt-3 overflow-x-auto">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`thumb-${i}`}
                className={`w-16 h-16 object-cover rounded-md cursor-pointer border-2 ${
                  selectedImage === img ? "border-green-500" : "border-gray-300"
                }`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>

          {/* Labels */}
          {product.productLabel && (
            <div
              className={`absolute top-3 left-3 px-3 py-1 rounded-md text-xs font-semibold text-white shadow-md ${
                product.productLabel === "limited-time"
                  ? "bg-blue-500"
                  : product.productLabel === "limited-stock"
                  ? "bg-red-500"
                  : product.productLabel === "new-arrival"
                  ? "bg-green-500"
                  : product.productLabel === "best-seller"
                  ? "bg-orange-500"
                  : ""
              }`}
            >
              {product.productLabel.replace("-", " ").toUpperCase()}
            </div>
          )}

          {discount > 0 && (
            <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Right Section - Info */}
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold text-gray-800">{product?.itemName}</h1>

          <p className="text-gray-500 text-sm">
            Category:{" "}
            <span className="text-gray-800 font-medium">
              {Categories.find((cat) => cat._id === product?.parentCategory)?.categoryName || "Unknown"}
            </span>
          </p>

          {/* Sizes */}
          {hasSizes && (
            <div className="flex flex-col gap-2">
              <p className="font-semibold text-gray-700">Select Size:</p>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size._id}
                    onClick={() => setSelectedSize(size)}
                    disabled={size.stock === 0}
                    className={`px-4 py-2 rounded-md border font-medium ${
                      selectedSize?._id === size._id
                        ? "bg-green-500 text-white border-green-500"
                        : "bg-white text-gray-800 border-gray-300"
                    } ${size.stock === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    {size.size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Variants */}
          {hasVariants && (
            <div className="flex flex-col gap-2">
              <p className="font-semibold text-gray-700">Select Variant:</p>
              <div className="flex gap-2 flex-wrap">
                {product.variants.map((v) => (
                  <button
                    key={v._id}
                    onClick={() => setSelectedVariant(v)}
                    disabled={v.stock === 0}
                    className={`px-4 py-2 rounded-md border font-medium ${
                      selectedVariant?._id === v._id
                        ? "bg-green-500 text-white border-green-500"
                        : "bg-white text-gray-800 border-gray-300"
                    } ${v.stock === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-6 mt-2">
            <div>
              <p className="text-gray-500 text-sm">Original</p>
              <p className={`${discount > 0 ? "line-through text-gray-400" : "text-xl font-semibold text-green-600"}`}>
                ₹{originalPrice}
              </p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Price</p>
              <p className="text-2xl font-bold text-green-700">₹{displayPrice}</p>
            </div>
          </div>

          {/* Cart */}
          <div className="mt-4">
            {isOutOfStock ? (
              <motion.button
                className="w-full py-3 rounded-lg bg-gray-200 text-gray-600 font-semibold flex items-center justify-center gap-2 cursor-not-allowed"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <BsEmojiFrown /> Out of Stock
              </motion.button>
            ) : getItemQuantity(product._id) > 0 ? (
              <div className="flex items-center justify-between w-full max-w-xs bg-white border border-gray-200 rounded-lg px-2">
                <button
                  onClick={() =>
                    getItemQuantity(product._id) > 1
                      ? updateQuantity(product._id, getItemQuantity(product._id) - 1)
                      : removeFromCart(product._id)
                  }
                  className="px-3 py-2 bg-red-100 text-red-600 rounded-md font-bold"
                >
                  –
                </button>
                <span className="text-lg font-semibold">{getItemQuantity(product._id)}</span>
                <button
                  onClick={() =>
                    updateQuantity(product._id, getItemQuantity(product._id) + 1)
                  }
                  className="px-3 py-2 bg-green-100 text-green-600 rounded-md font-bold"
                >
                  +
                </button>
              </div>
            ) : (
              <motion.button
                onClick={handleAddToCart}
                className="w-full py-3 rounded-md bg-gradient-to-r from-green-500 to-green-700 text-white font-semibold flex items-center justify-center gap-2"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <IoCartOutline /> Add to Cart
              </motion.button>
            )}
          </div>

          {/* Wishlist */}
          <div
            className="flex items-center gap-2 mt-3 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product._id);
            }}
          >
            {isInWishlist(product._id) ? (
              <>
                <CheckCheck className="text-green-600" /> 
                <span className="text-green-600 text-sm">Added to Wishlist</span>
              </>
            ) : (
              <>
                <IoMdHeartEmpty className="text-gray-700" /> 
                <span className="text-sm">Add to Wishlist</span>
              </>
            )}
          </div>

          {/* Description */}
          <div className="mt-4">
            <h3 className="font-semibold text-gray-800">Description</h3>
            <p className="text-gray-600 text-sm mt-1" dangerouslySetInnerHTML={{ __html: product?.description }} />
          </div>

          {/* Watching */}
          <div className="flex items-center gap-2 bg-green-50 text-gray-800 px-4 py-2 rounded-md mt-4 shadow-sm">
            <ScanEye className="w-4 h-4" />
            <span className="font-semibold">{watching}</span>
            <span className="text-sm text-gray-600">people watching this product now</span>
          </div>
        </div>
      </div>
    </div>
  );
}
