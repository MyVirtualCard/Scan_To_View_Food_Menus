



// import React, { useContext, useEffect, useState } from "react";
// import {
//   FaStar,
// } from "react-icons/fa";
// import { useNavigate, useOutletContext } from "react-router-dom";
// import { motion } from "framer-motion";
// import axios from "axios";
// import { Heart, ShoppingCart } from "lucide-react"; // ✅ Added ShoppingCart

// import { AppContext } from "../../../../../../Context/Global_Context";
// import { resolveCartVariantFromWishlist } from "../../../../../utils/resolveCartVariantFromWishlist";
// const WishList = ({Categories}) => {
//   const navigate = useNavigate();

//   const {
//     wishlist,
//     toggleWishlist,
//     isInWishlist,
//     addToCart,
//     getItemQuantity,
//     updateQuantity,
//     removeFromCart,
//     fetchWishlist,
//     removeFromWishlist,
//     saveCartItemToWishlist

//   } = useContext(AppContext);


// const normalizedWishlist = wishlist
//   .map((w) => {
//     const product = w.productId;
//     if (!product) return null;

//     const variantId = w.variantId || null;

//     let selectedOption = null;

//     if (variantId) {
//       // Clothing
//       if (product.sizes?.length) {
//         selectedOption = product.sizes.find(
//           (s) => String(s._id) === String(variantId)
//         );
//       }

//       // Grocery
//       if (!selectedOption && product.variants?.length) {
//         selectedOption = product.variants.find(
//           (v) => String(v._id) === String(variantId)
//         );
//       }

//       // Footwear
//       if (!selectedOption && product.footwearVariants?.length) {
//         for (const sizeGroup of product.footwearVariants) {
//           const found = sizeGroup.colors?.find(
//             (c) => String(c._id) === String(variantId)
//           );
//           if (found) {
//             selectedOption = {
//               ...found,
//               size: sizeGroup.size,
//             };
//             break;
//           }
//         }
//       }
//     }

//     return {
//       product,
//       selectedOption,
//       variantId,
//       wishlistKey: w.wishlistKey,
//     };
//   })
//   .filter(Boolean);
//   if (!wishlist) return null;

//   if (wishlist.length === 0) {
//     return (
//       <div className="flex justify-center items-center min-h-[60vh] text-gray-500">
//         Your wishlist is empty
//       </div>
//     );
//   }

// const isClothing = (item) => item.productType === "Clothing";
// const isGrocery = (item) => item.productType === "Grocery";
// const isFootwear = (item) => item.productType === "Footwear";

// const getSelectedOptionByType = (item) => {
 

//   if (isClothing(item)) {
//     return item.selectedOption || item.sizes?.[0] || null;
//   }

//   if (isGrocery(item)) {
//     return item.selectedOption || item.variants?.[0] || null;
//   }

//   if (isFootwear(item)) {
//     // return item.selectedOption || item.footwearVariants?.[0]?.colors[0] || null;
//      return item.selectedOption || null;
//   }

//   return null; // simple product
// };

//   return (
//     <div className="px-1 py-0 max-w-7xl justify-start my-3">
//       <h2 className="text-lg font-semibold mb-6 text-start">
//         Your WishList - ({wishlist.length})
//       </h2>

//       <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-5 ">

// {normalizedWishlist.map((item) => {

// const selectedOption = getSelectedOptionByType(item);
// const imageSourceObject = selectedOption || item;

// // Image
// const imageSrc =
//   imageSourceObject?.images?.[0]?.url ||
//   imageSourceObject?.ImageAddress?.[0] ||
//   imageSourceObject?.image?.url ||
//   imageSourceObject?.IconLink ||
//   "/placeholder.png";

// // Price
// const price = Number(
//   selectedOption?.offerPrice ??
//   selectedOption?.price ??
//   item.offerPrice ??
//   item.price ??
//   item.basePrice ??
//   0
// );

// const originalPrice = Number(
//   selectedOption?.price ??
//   item.price ??
//   item.basePrice ??
//   0
// );

// // Name
// const productName =
//   item.itemName?.length > 100
//     ? item.itemName.slice(0, 100) + "..."
//     : item.itemName;

// // Variant Display
// const variantData = {
//   Size: selectedOption?.size,
//   Color: selectedOption?.colorName, // 🔥 footwear uses colorName
//   Variant: selectedOption?.label || selectedOption?.value,
// };

// const formattedVariants = Object.entries(variantData)
//   .filter(([_, value]) => value)
//   .map(([key, value]) => ({ key, value }));

//   return (
//     <motion.div
//       key={`${item._id}-${selectedOption?._id || "base"}`}
//       initial={{ opacity: 0, y: 15 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, scale: 0.95 }}
//       className="flex flex-col  w-full bg-white hover:shadow-sm transition gap-6"
//     >
//       <div className="flex justify-between items-start place-items-start gap-8 border-b border-gray-300 p-1 sm:p-2 ">

 
//              {/* 🖼 Image */}
//                         <div className=" flex-shrink-0 rounded-lg  flex flex-col items-center gap-4 justify-center sm:p-1  mx-auto">
//                           <div className="image w-30 h-20 sm:w-40  sm:h-30">
//                             <img
//                               src={imageSrc}
//                               alt={item.itemName}
//                               className="w-full h-full max-w-full max-h-full object-contain"
//                             />
//                           </div>
//                           <div className="count">
//                             <div className="flex items-center px-1 py-1 text-sm gap-2">
//                               <button
//                                 onClick={() =>
//                                   updateQuantity(
//                                     item._id,
//                                     item.quantity - 1,
//                                     selectedOption,
//                                   )
//                                 }
//                                 className="w-6 h-6 flex place-items-center justify-center text-lg rounded-full border border-gray-300 text-gray-400"
//                               >
//                                 −
//                               </button>

//                               <span className="px-3  border border-gray-300 rounded-none">
//                                 {item.quantity}
//                               </span>

//                               <button
//                                 onClick={() =>
//                                   updateQuantity(
//                                     item._id,
//                                     item.quantity + 1,
//                                     selectedOption,
//                                   )
//                                 }
//                                 className="w-6 h-6 flex place-items-center justify-center text-lg rounded-full border border-gray-300 text-gray-400"
//                               >
//                                 +
//                               </button>
//                             </div>
//                           </div>
//                         </div>

//         {/* INFO */}
//         <div className="flex-1 min-w-0">
//           <h3 
//           onClick={() => {
//           const category = Categories.find(
//             (cat) => cat._id === item.parentCategory,
//           );

//           if (!category) return;

//           navigate(
//             `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`,
//           );
//         }} className="text-sm sm:text-md text-gray-800 line-clamp-1 sm:line-clamp-2 text-start hover:text-blue-500 cursor-pointer hover:underline">
//             {productName}
//           </h3>

//           {formattedVariants.length > 0 && (
//             <div className="flex flex-wrap gap-2 mt-1">
//               {formattedVariants.map(({ key, value }) => (
//                 <span key={key} className="text-sm text-gray-700">
//                   <span className="font-medium">{key}:</span> {value}
//                 </span>
//               ))}
//             </div>
//           )}

//           <div className="mt-2 flex items-center gap-4">
//             <span className="text-lg font-semibold text-gray-800">
//               ₹{price}
//             </span>

//             {originalPrice > price && (
//               <span className="text-md text-gray-400 line-through">
//                 ₹{originalPrice}
//               </span>
//             )}
//           </div>

          
// <div className="flex justify-start gap-5 mt-3 font-semibold w-full">
  
//   {/* MOVE TO CART */}
//   <button
//     type="button"
//     onClick={(e) => {
//       e.stopPropagation();

//       const productId = item._id.toString();
//       const variantId = item.wishlistVariantId || null;

//       let selectedVariantObject = null;

//       if (variantId) {
//         if (item.variants?.length) {
//           selectedVariantObject = item.variants.find(
//             (v) => v._id.toString() === variantId.toString()
//           );
//         }

//         if (!selectedVariantObject && item.sizes?.length) {
//           selectedVariantObject = item.sizes.find(
//             (v) => v._id.toString() === variantId.toString()
//           );
//         }

//         if (!selectedVariantObject && item.footwearVariants?.length) {
//           for (const sizeGroup of item.footwearVariants) {
//             const found = sizeGroup.colors?.find(
//               (c) => c._id.toString() === variantId.toString()
//             );
//             if (found) {
//               selectedVariantObject = {
//                 ...found,
//                 size: sizeGroup.size,
//               };
//               break;
//             }
//           }
//         }
//       }

//       addToCart(item, selectedVariantObject);
//       removeFromWishlist(productId, variantId);
//     }}
//     className=" py-2.5 text-sm font-medium rounded-md
//       text-green-600
//       active:scale-[0.97]
//       transition-all duration-150
//      hover:text-green-700"
//   >
//     Move to Cart
//   </button>

// <button
//   type="button"
//   onClick={(e) => {
//     e.stopPropagation();

//     const productId = item._id.toString();
//     const variantId = item.wishlistVariantId || null;

//     const resolvedVariant =
//       resolveCartVariantFromWishlist(item, variantId);

//     addToCart(item, resolvedVariant);

//     removeFromWishlist(productId, variantId);
//   }}
//   className="py-2.5 text-sm font-medium rounded-md
//     text-green-600
//     active:scale-[0.97]
//     transition-all duration-150
//     hover:text-green-700"
// >
//   Move to Cart
// </button>

//   {/* REMOVE */}
//   <button
//     type="button"
//     onClick={(e) => {
//       e.stopPropagation();
//       removeFromWishlist(
//         item._id.toString(),
//         item.wishlistVariantId || null
//       );
//     }}
//     className=" py-2.5 text-sm font-medium rounded-md
//        text-red-600 
//       active:scale-[0.97]
//       transition-all duration-150
//       hover:text-red-700"
//   >
//     Remove
//   </button>

// </div>
//         </div>
//       </div>
//     </motion.div>
//   );
// })}



//       </div>
//     </div>
//   );
// };


// export default WishList;

import React, { useContext, useEffect, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AppContext } from "../../../../../../Context/Global_Context";
import { resolveCartVariantFromWishlist } from "../../../../../utils/resolveCartVariantFromWishlist";

const WishList = ({ Categories = [] }) => {
  const navigate = useNavigate();

  const {
    wishlist = [],
    addToCart,
    updateQuantity,
    fetchWishlist,
    removeFromWishlist,
  } = useContext(AppContext);

  useEffect(() => {
    fetchWishlist?.();
  }, [fetchWishlist]);

  const normalizedWishlist = useMemo(() => {
    if (!Array.isArray(wishlist)) return [];

    return wishlist
      .map((w) => {
        const product = w?.productId;
        if (!product) return null;

        const variantId = w?.variantId || null;
        let selectedOption = null;

        if (variantId) {
          // Clothing
          if (product?.sizes?.length) {
            selectedOption =
              product.sizes.find((s) => String(s._id) === String(variantId)) ||
              null;
          }

          // Grocery
          if (!selectedOption && product?.variants?.length) {
            selectedOption =
              product.variants.find((v) => String(v._id) === String(variantId)) ||
              null;
          }

          // Footwear
          if (!selectedOption && product?.footwearVariants?.length) {
            for (const sizeGroup of product.footwearVariants) {
              const found = sizeGroup?.colors?.find(
                (c) => String(c._id) === String(variantId)
              );
              if (found) {
                selectedOption = {
                  ...found,
                  size: sizeGroup?.size,
                };
                break;
              }
            }
          }
        }

        return {
          wishlistId: w?._id,
          wishlistKey: w?.wishlistKey || "",
          variantId,
          product,
          selectedOption,
        };
      })
      .filter(Boolean);
  }, [wishlist]);

  const getSelectedOptionByType = useCallback((entry) => {
    const product = entry?.product;
    if (!product) return null;

    if (product.productType === "Clothing") {
      return entry.selectedOption || product?.sizes?.[0] || null;
    }

    if (product.productType === "Grocery") {
      return entry.selectedOption || product?.variants?.[0] || null;
    }

    if (product.productType === "Footwear") {
      return entry.selectedOption || null;
    }

    return null;
  }, []);

  const handleNavigateToProduct = useCallback(
    (product) => {
      if (!product) return;

      const category = Categories.find(
        (cat) => String(cat?._id) === String(product?.parentCategory)
      );

      if (!category?.slug || !product?.slug || !product?.shopUsername) return;

      navigate(
        `/${product.shopUsername}/collections/${category.slug}/products/${product.slug}`
      );
    },
    [Categories, navigate]
  );

  const handleRemove = useCallback(
    async (productId, variantId = null) => {
      try {
        await removeFromWishlist?.(productId, variantId);
        await fetchWishlist?.();
      } catch (error) {
        console.error("Failed to remove wishlist item:", error);
      }
    },
    [removeFromWishlist, fetchWishlist]
  );

  const handleMoveToCart = useCallback(
    async (entry) => {
      try {
        const product = entry?.product;
        if (!product?._id) return;

        const resolvedVariant = resolveCartVariantFromWishlist(
          product,
          entry?.variantId
        );

        await addToCart?.(product, resolvedVariant);
        await removeFromWishlist?.(String(product._id), entry?.variantId || null);
        await fetchWishlist?.();
      } catch (error) {
        console.error("Failed to move item to cart:", error);
      }
    },
    [addToCart, removeFromWishlist, fetchWishlist]
  );

  if (!Array.isArray(wishlist)) return null;

  if (normalizedWishlist.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-gray-500">
        Your wishlist is empty
      </div>
    );
  }

  return (
    <div className="px-2 py-2 max-w-7xl my-3">
      <h2 className="text-lg font-semibold mb-6 text-start">
        Your Wishlist - ({normalizedWishlist.length})
      </h2>

      <div className="grid grid-cols-1 gap-5">
        <AnimatePresence mode="popLayout">
          {normalizedWishlist.map((entry) => {
            const product = entry.product;
            const selectedOption = getSelectedOptionByType(entry);
            const imageSourceObject = selectedOption || product;

            const imageSrc =
              imageSourceObject?.images?.[0]?.url ||
              imageSourceObject?.ImageAddress?.[0] ||
              imageSourceObject?.image?.url ||
              imageSourceObject?.IconLink ||
              "/placeholder.png";

            const price = Number(
              selectedOption?.offerPrice ??
                selectedOption?.price ??
                product?.offerPrice ??
                product?.price ??
                product?.basePrice ??
                0
            );

            const originalPrice = Number(
              selectedOption?.price ??
                product?.price ??
                product?.basePrice ??
                0
            );

            const productName =
              product?.itemName?.length > 100
                ? `${product.itemName.slice(0, 100)}...`
                : product?.itemName || "Unnamed Product";

            const variantData = {
              Size: selectedOption?.size,
              Color: selectedOption?.colorName,
              Variant: selectedOption?.label || selectedOption?.value,
            };

            const formattedVariants = Object.entries(variantData)
              .filter(([_, value]) => value)
              .map(([key, value]) => ({ key, value }));

            return (
              <motion.div
                key={`${product?._id}-${entry?.variantId || "base"}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col w-full bg-white hover:shadow-sm transition gap-4"
              >
                <div className="flex justify-between items-start gap-4 sm:gap-8 border-b border-gray-300 p-2">
                  {/* Image + Qty */}
                  <div className="flex-shrink-0 rounded-lg flex flex-col items-center gap-4 justify-center mx-auto">
                    <div className="w-28 h-20 sm:w-40 sm:h-28">
                      <img
                        src={imageSrc}
                        alt={productName}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex items-center px-1 py-1 text-sm gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity?.(
                            product?._id,
                            Math.max(1, (product?.quantity || 1) - 1),
                            selectedOption
                          )
                        }
                        className="w-6 h-6 flex items-center justify-center text-lg rounded-full border border-gray-300 text-gray-500"
                      >
                        −
                      </button>

                      <span className="px-3 border border-gray-300">
                        {product?.quantity || 1}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity?.(
                            product?._id,
                            (product?.quantity || 1) + 1,
                            selectedOption
                          )
                        }
                        className="w-6 h-6 flex items-center justify-center text-lg rounded-full border border-gray-300 text-gray-500"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3
                      onClick={() => handleNavigateToProduct(product)}
                      className="text-sm sm:text-md text-gray-800 line-clamp-2 text-start hover:text-blue-500 cursor-pointer hover:underline"
                    >
                      {productName}
                    </h3>

                    {formattedVariants.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-1">
                        {formattedVariants.map(({ key, value }) => (
                          <span key={key} className="text-sm text-gray-700">
                            <span className="font-medium">{key}:</span> {value}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-2 flex items-center gap-4">
                      <span className="text-lg font-semibold text-gray-800">
                        ₹{price}
                      </span>

                      {originalPrice > price && (
                        <span className="text-md text-gray-400 line-through">
                          ₹{originalPrice}
                        </span>
                      )}
                    </div>

                    <div className="flex justify-start gap-5 mt-3 font-semibold w-full">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveToCart(entry);
                        }}
                        className="py-2.5 text-sm font-medium rounded-md text-green-600 active:scale-[0.97] transition-all duration-150 hover:text-green-700"
                      >
                        Move to Cart
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemove(String(product?._id), entry?.variantId);
                        }}
                        className="py-2.5 text-sm font-medium rounded-md text-red-600 active:scale-[0.97] transition-all duration-150 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default WishList;