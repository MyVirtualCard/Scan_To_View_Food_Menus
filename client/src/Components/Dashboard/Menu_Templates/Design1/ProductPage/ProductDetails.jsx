// import { useState } from "react";
// import { NavLink } from "react-router-dom";
// import { FaBackward } from "react-icons/fa";
// import { IoCartOutline } from "react-icons/io5";
// import { IoMdHeartEmpty } from "react-icons/io";
// import { BsEmojiFrown } from "react-icons/bs";
// import { CheckCheck, ScanEye } from "lucide-react";
// import { motion } from "framer-motion";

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

//   return (
//     <div className="product_content container mx-auto px-1 py-1">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-xl shadow-sm p-1">
//         {/* 🔹 Left: Image Section */}
//         <div className="flex flex-col items-center gap-4 relative">
//           <motion.img
//             key={selectedImage}
//             src={selectedImage}
//             alt={product?.itemName}
//             className="w-full max-w-md h-auto object-contain rounded-lg shadow-md"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.4 }}
//           />

//           {/* Thumbnail gallery */}
//           <div className="flex gap-2 overflow-x-auto">
//             {[product?.image?.url, product?.ImageAddress, product?.IconLink]
//               .filter(Boolean)
//               .map((img, i) => (
//                 <img
//                   key={i}
//                   src={img}
//                   alt={`thumb-${i}`}
//                   className={`w-16 h-16 object-cover rounded-lg cursor-pointer border-2 ${
//                     selectedImage === img
//                       ? "border-blue-500"
//                       : "border-gray-200"
//                   }`}
//                   onClick={() => setSelectedImage(img)}
//                 />
//               ))}
//           </div>
//             {/* 🔥 Highlight Badge */}
//       {/* 🏷️ Product Label Badge */}
//       {product.productLabel && (
//         <div
//           className={`absolute left-0 top-0 max-w-fit ml-3 mb-2 px-4 py-2 rounded-sm text-sm font-semibold text-white shadow-md z-100
//       ${
//         product.productLabel === "limited-time" &&
//         "bg-gradient-to-r from-blue-500 to-indigo-500"
//       }
//       ${
//         product.productLabel === "limited-stock" &&
//         "bg-gradient-to-r from-red-500 to-pink-500"
//       }
//       ${
//         product.productLabel === "new-arrival" &&
//         "bg-gradient-to-r from-green-500 to-emerald-500"
//       }
//       ${
//         product.productLabel === "best-seller" &&
//         "bg-gradient-to-r from-orange-500 to-yellow-500"
//       }
//     `}
//         >
//           {product.productLabel === "limited-time" && "⏳ Limited Time"}
//           {product.productLabel === "limited-stock" && "📦 Limited Stock"}
//           {product.productLabel === "new-arrival" && "🆕 New Arrival"}
//           {product.productLabel === "best-seller" && "🔥 Best Seller"}
//         </div>
//       )}

//   {/* 💸 Discount Badge */}
//   {product?.price && product?.offerPrice && product.offerPrice < product.price && (
//     <span className="absolute top-0 left-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-md z-10">
//       {Math.round(((product.price - product.offerPrice) / product.price) * 100)}% OFF
//     </span>

//   )}
//         </div>

//         {/* 🔹 Right: Product Info */}
//         <div className="flex flex-col gap-4">
//           {/* Title & Pack */}
//           <div>
//             <h1 className="text-2xl font-bold text-gray-800">
//               {product?.itemName}
//             </h1>
//             {product.qty > 0 && (
//               <p className="text-sm text-gray-600">
//                 {product.packOf} x {product.qty} {product.unit}
//               </p>
//             )}
//           </div>

//           {/* Category */}
//           <p className="text-sm text-gray-500">
//             Category:{" "}
//             <span className="font-medium text-gray-800">
//               {Categories.find((cat) => cat._id === product?.parentCategory)
//                 ?.categoryName || "Unknown"}
//             </span>
//           </p>

//           {/* Price */}
//           <div className="flex items-center gap-6">
//             <div>
//               <p className="text-gray-600 text-sm">Base Price</p>
//               {product?.offerPrice ? (
//                 <p className="text-gray-400 line-through">₹{product?.price}</p>
//               ) : (
//                 <p className="text-xl font-semibold text-blue-600">
//                   ₹{product?.price}
//                 </p>
//               )}
//             </div>
//             <div>
//               <p className="text-gray-600 text-sm">Offer Price</p>
//               {product?.offerPrice ? (
//                 <p className="text-xl font-semibold text-green-600">
//                   ₹{product?.offerPrice}
//                 </p>
//               ) : (
//                 <p className="text-gray-400">--</p>
//               )}
//             </div>
//           </div>

//           {/* Cart Actions */}
//           <div className="flex items-center gap-4">
//             {product?.outOfStock ? (
//               <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-200 text-gray-600 cursor-not-allowed">
//                 Out of Stock <BsEmojiFrown />
//               </button>
//             ) : (
//               <>
//                 {getItemQuantity(product._id) > 0 ? (
//                   <div className="flex items-center gap-2">
//                     <motion.button
//                       whileTap={{ scale: 0.9 }}
//                       onClick={() =>
//                         getItemQuantity(product._id) > 1
//                           ? updateQuantity(
//                               product._id,
//                               getItemQuantity(product._id) - 1
//                             )
//                           : removeFromCart(product._id)
//                       }
//                       className="px-3 py-2 rounded-lg border bg-white hover:bg-gray-100"
//                     >
//                       –
//                     </motion.button>
//                     <span className="font-semibold">
//                       {getItemQuantity(product._id)}
//                     </span>
//                     <motion.button
//                       whileTap={{ scale: 0.9 }}
//                       onClick={() =>
//                         updateQuantity(
//                           product._id,
//                           getItemQuantity(product._id) + 1
//                         )
//                       }
//                       className="px-3 py-2 rounded-lg border bg-white hover:bg-gray-100"
//                     >
//                       +
//                     </motion.button>
//                   </div>
//                 ) : (
//                   <button
//                     onClick={() => addToCart(product)}
//                     className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
//                   >
//                     <IoCartOutline size={20} />
//                     Add to Cart
//                   </button>
//                 )}
//               </>
//             )}
//           </div>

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

///.................................................

import { useState } from "react";
import { IoCartOutline } from "react-icons/io5";
import { IoMdHeartEmpty } from "react-icons/io";
import { BsEmojiFrown } from "react-icons/bs";
import { CheckCheck, ScanEye } from "lucide-react";
import { motion } from "framer-motion";
import "./ProductDetails.scss";
export default function ProductDetail({
  product,
  Shop,
  addToCart,
  removeFromCart,
  updateQuantity,
  getItemQuantity,
  likedItems,
  toggleLike,
  watching,
  Categories,
}) {
  const [selectedImage, setSelectedImage] = useState(
    product?.ImageType === "Upload_Image"
      ? product?.image?.url
      : product?.ImageType === "Paste_Image_Address"
      ? product?.ImageAddress
      : product?.IconLink
  );

  // ✅ Size state (only for clothing)
  const [selectedSize, setSelectedSize] = useState(
    product?.productType === "Clothing" && product?.sizes?.length > 0
      ? product.sizes[0]
      : null
  );

  return (
    <div className="product_content container mx-auto px-1 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-xl shadow-sm p-1">
        {/* 🔹 Left: Image Section */}
        <div className="flex flex-col items-center gap-4 relative">
          <motion.img
            key={selectedImage}
            src={selectedImage}
            alt={product?.itemName}
            className="w-full max-w-xs h-auto object-contain rounded-lg border border-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          />

          {/* Thumbnails */}
          <div className="flex gap-2 overflow-x-auto">
            {[product?.image?.url, product?.ImageAddress, product?.IconLink]
              .filter(Boolean)
              .map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`thumb-${i}`}
                  className={`w-16 h-16 object-cover rounded-lg cursor-pointer border-1 ${
                    selectedImage === img
                      ? "border-[#80AB5E]"
                      : "border-gray-200"
                  }`}
                  onClick={() => setSelectedImage(img)}
                />
              ))}
          </div>

          {/* 🔥 Highlight Badge */}
          {product.productLabel && (
            <div
              className={`absolute left-3 top-3 max-w-fit px-4 py-2 rounded-xs text-sm font-semibold text-white shadow-md z-10
              ${
                product.productLabel === "limited-time" &&
                "bg-gradient-to-r from-blue-500 to-indigo-500"
              }
              ${
                product.productLabel === "limited-stock" &&
                "bg-gradient-to-r from-red-500 to-pink-500"
              }
              ${
                product.productLabel === "new-arrival" &&
                "bg-gradient-to-r from-green-500 to-emerald-500"
              }
              ${
                product.productLabel === "best-seller" &&
                "bg-gradient-to-r from-orange-500 to-yellow-500"
              }
            `}
            >
              {product.productLabel === "limited-time" && "⏳ Limited Time"}
              {product.productLabel === "limited-stock" && "📦 Limited Stock"}
              {product.productLabel === "new-arrival" && "🆕 New Arrival"}
              {product.productLabel === "best-seller" && "🔥 Best Seller"}
            </div>
          )}

          {/* 💸 Discount Badge */}
          {selectedSize
            ? selectedSize.offerPrice &&
              selectedSize.offerPrice < selectedSize.price && (
                <span className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-md">
                  {Math.round(
                    ((selectedSize.price - selectedSize.offerPrice) /
                      selectedSize.price) *
                      100
                  )}
                  % OFF
                </span>
              )
            : product?.price &&
              product?.offerPrice &&
              product.offerPrice < product.price && (
                <span className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                  {Math.round(
                    ((product.price - product.offerPrice) / product.price) * 100
                  )}
                  % OFF
                </span>
              )}
        </div>

        {/* 🔹 Right: Product Info */}
        <div className="flex flex-col gap-4">
          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-800">
            {product?.itemName}
          </h1>

          {/* Category */}
          <p className="text-sm text-gray-500">
            Category:{" "}
            <span className="font-medium text-gray-800">
              {Categories.find((cat) => cat._id === product?.parentCategory)
                ?.categoryName || "Unknown"}
            </span>
          </p>

          {/* ✅ Clothing Size Selector */}
          {product?.productType === "Clothing" &&
            product?.sizes?.length > 0 && (
              <div className="flex flex-col gap-2">
                <p className="font-semibold text-gray-700">Select Size:</p>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((size) => (
                    <button
                      key={size._id}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1 rounded-lg border ${
                        selectedSize?._id === size._id
                          ? "bg-blue-500 text-white border-blue-500"
                          : "bg-white text-gray-800 border-gray-300"
                      }`}
                    >
                      {size.size}
                    </button>
                  ))}
                </div>
              </div>
            )}

          {/* Price Section */}
          <div className="flex items-center gap-6">
            <div>
              <p className="text-gray-600 text-sm">Base Price</p>
              {(
                selectedSize ? selectedSize.offerPrice : product?.offerPrice
              ) ? (
                <p className="text-gray-400 line-through">
                  ₹{selectedSize ? selectedSize.price : product?.price}
                </p>
              ) : (
                <p className="text-xl font-semibold text-[#80AB5E]">
                  ₹{selectedSize ? selectedSize.price : product?.price}
                </p>
              )}
            </div>
            <div>
              <p className="text-gray-600 text-sm">Offer Price</p>
              {(
                selectedSize ? selectedSize.offerPrice : product?.offerPrice
              ) ? (
                <p className="text-xl font-semibold text-green-600">
                  ₹
                  {selectedSize ? selectedSize.offerPrice : product?.offerPrice}
                </p>
              ) : (
                <p className="text-gray-400">--</p>
              )}
            </div>
          </div>

          {/* Cart Actions */}
          {/* <div className="flex items-center gap-4">
            {product?.outOfStock ? (
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-200 text-gray-600 cursor-not-allowed">
                Out of Stock <BsEmojiFrown />
              </button>
            ) : (
              <>
                {getItemQuantity(product._id) > 0 ? (
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() =>
                        getItemQuantity(product._id) > 1
                          ? updateQuantity(
                              product._id,
                              getItemQuantity(product._id) - 1
                            )
                          : removeFromCart(product._id)
                      }
                      className="px-3 py-2 rounded-lg border bg-white hover:bg-gray-100"
                    >
                      –
                    </motion.button>
                    <span className="font-semibold">
                      {getItemQuantity(product._id)}
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() =>
                        updateQuantity(
                          product._id,
                          getItemQuantity(product._id) + 1
                        )
                      }
                      className="px-3 py-2 rounded-lg border border-gray-400 bg-white hover:bg-gray-100"
                    >
                      +
                    </motion.button>
                  </div>
                ) : (
                  <button
                    onClick={() =>
                      addToCart({
                        ...product,
                        cartId: `${product._id}-${
                          selectedSize?._id || "default"
                        }`, // ✅ unique ID per size
                        selectedSize: selectedSize?.size || null,
                        price: selectedSize
                          ? selectedSize.price
                          : product.price,
                        offerPrice: selectedSize
                          ? selectedSize.offerPrice
                          : product.offerPrice,
                      })
                    }
                    className="flex items-center gap-2 px-4 py-2 rounded-xs bg-[#80AB5E] text-white hover:bg-green-500 hover:opacity-67"
                  >
                    <IoCartOutline size={20} />
                    Add to Cart
                  </button>
                )}
              </>
            )}
          </div> */}
          <div className="cart_row">
            <div className={`action ${product?.outOfStock ? "fullwidth" : ""}`}>
              {product?.outOfStock ? (
                <button className="outofstock">
                  Out Of Stock.. <BsEmojiFrown className="icon" />
                </button>
              ) : (
                <>
                  <div className="add">
                    {getItemQuantity(product._id) != 0 && (
                      <div className="qty-controls">
                        <button
                          onClick={() =>
                            getItemQuantity(product._id) > 1
                              ? updateQuantity(
                                  product._id,
                                  getItemQuantity(product._id) - 1
                                )
                              : removeFromCart(product._id)
                          }
                          className="qty-btn"
                        >
                          –
                        </button>
                        <div className="qty-display">
                          {getItemQuantity(product._id)}
                        </div>
                        <button
                          onClick={() =>
                            updateQuantity(
                              product._id,
                              getItemQuantity(product._id) + 1
                            )
                          }
                          className="qty-btn"
                        >
                          +
                        </button>
                      </div>
                    )}
                    <button
                      onClick={() => addToCart(product)}
                      className="add-button"
                    >
                      <IoCartOutline className="icon" />
                      Add to Cart
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
          {/* Wishlist */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => toggleLike(product._id)}
          >
            {likedItems.includes(product._id) ? (
              <>
                <CheckCheck className="text-green-600" />
                <span className="text-green-600 text-sm">
                  Added to wishlist
                </span>
              </>
            ) : (
              <>
                <IoMdHeartEmpty className="text-gray-700" />
                <span className="text-sm">Add to wishlist</span>
              </>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold text-gray-800">Description</h3>
            <p
              className="text-sm text-gray-600 mt-1 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: product?.description }}
            />
          </div>

          {/* Real-time watching */}
          <div className="flex items-center gap-2 bg-green-50 text-gray-800 px-4 py-2 rounded-md shadow-sm">
            <ScanEye className="w-4 h-4" />
            <span className="font-semibold">{watching}</span>
            <span className="text-sm text-gray-600">
              people watching this product now
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
