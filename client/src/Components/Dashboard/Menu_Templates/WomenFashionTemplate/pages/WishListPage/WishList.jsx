// import React, { useContext, useEffect, useMemo, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import { resolveCartVariantFromWishlist } from "../../../../../../utils/resolveCartVariantFromWishlist";

// const WishList = ({ Categories = [] }) => {
//   const navigate = useNavigate();

//   const {
//     wishlist = [],
//     addToCart,
//     updateQuantity,
//     fetchWishlist,
//     removeFromWishlist,
//   } = useContext(AppContext);

//   useEffect(() => {
//     fetchWishlist?.();
//   }, [fetchWishlist]);

//   const normalizedWishlist = useMemo(() => {
//     if (!Array.isArray(wishlist)) return [];

//     return wishlist
//       .map((w) => {
//         const product = w?.productId;
//         if (!product) return null;

//         const variantId = w?.variantId || null;
//         let selectedOption = null;

//         if (variantId) {
//           // Clothing
//           if (product?.sizes?.length) {
//             selectedOption =
//               product.sizes.find((s) => String(s._id) === String(variantId)) ||
//               null;
//           }

//           // Grocery
//           if (!selectedOption && product?.variants?.length) {
//             selectedOption =
//               product.variants.find(
//                 (v) => String(v._id) === String(variantId),
//               ) || null;
//           }

//           // Footwear
//           if (!selectedOption && product?.footwearVariants?.length) {
//             for (const sizeGroup of product.footwearVariants) {
//               const found = sizeGroup?.colors?.find(
//                 (c) => String(c._id) === String(variantId),
//               );
//               if (found) {
//                 selectedOption = {
//                   ...found,
//                   size: sizeGroup?.size,
//                 };
//                 break;
//               }
//             }
//           }
//         }

//         return {
//           wishlistId: w?._id,
//           wishlistKey: w?.wishlistKey || "",
//           variantId,
//           product,
//           selectedOption,
//         };
//       })
//       .filter(Boolean);
//   }, [wishlist]);

//   const getSelectedOptionByType = useCallback((entry) => {
//     const product = entry?.product;
//     if (!product) return null;

//     if (product.productType === "Clothing") {
//       return entry.selectedOption || product?.sizes?.[0] || null;
//     }

//     if (product.productType === "Grocery") {
//       return entry.selectedOption || product?.variants?.[0] || null;
//     }

//     if (product.productType === "Footwear") {
//       return entry.selectedOption || null;
//     }

//     return null;
//   }, []);

//   const handleNavigateToProduct = useCallback(
//     (product) => {
//       if (!product) return;

//       const category = Categories.find(
//         (cat) => String(cat?._id) === String(product?.parentCategory),
//       );

//       if (!category?.slug || !product?.slug || !product?.shopUsername) return;

//       navigate(
//         `/${product.shopUsername}/collections/${category.slug}/products/${product.slug}`,
//       );
//     },
//     [Categories, navigate],
//   );

//   const handleRemove = useCallback(
//     async (productId, variantId = null) => {
//       try {
//         await removeFromWishlist?.(productId, variantId);
//         await fetchWishlist?.();
//       } catch (error) {
//         console.error("Failed to remove wishlist item:", error);
//       }
//     },
//     [removeFromWishlist, fetchWishlist],
//   );

//   const handleMoveToCart = useCallback(
//     async (entry) => {
//       try {
//         const product = entry?.product;
//         if (!product?._id) return;

//         const resolvedVariant = resolveCartVariantFromWishlist(
//           product,
//           entry?.variantId,
//         );

//         await addToCart?.(product, resolvedVariant);
//         await removeFromWishlist?.(
//           String(product._id),
//           entry?.variantId || null,
//         );
//         await fetchWishlist?.();
//       } catch (error) {
//         console.error("Failed to move item to cart:", error);
//       }
//     },
//     [addToCart, removeFromWishlist, fetchWishlist],
//   );

//   if (!Array.isArray(wishlist)) return null;

//   if (normalizedWishlist.length === 0) {
//     return (
//       <div className="flex justify-center items-center min-h-[60vh] text-gray-500">
//         Your wishlist is empty
//       </div>
//     );
//   }

//   return (
//     <div className="px-2 py-2 max-w-7xl my-3 border-none">
//       <h2 className="text-lg font-semibold mb-6 text-start">
//         Your Wishlist - ({normalizedWishlist.length})
//       </h2>

//       <div className="grid grid-cols-1 gap-5">
//         <AnimatePresence mode="popLayout">
//           {normalizedWishlist.map((entry) => {
//             const product = entry.product;
//             const selectedOption = getSelectedOptionByType(entry);
//             const imageSourceObject = selectedOption || product;

//             const imageSrc =
//               imageSourceObject?.images?.[0]?.url ||
//               imageSourceObject?.ImageAddress?.[0] ||
//               imageSourceObject?.image?.url ||
//               imageSourceObject?.IconLink ||
//               "/placeholder.png";

//             const price = Number(
//               selectedOption?.offerPrice ??
//                 selectedOption?.price ??
//                 product?.offerPrice ??
//                 product?.price ??
//                 product?.basePrice ??
//                 0,
//             );

//             const originalPrice = Number(
//               selectedOption?.price ??
//                 product?.price ??
//                 product?.basePrice ??
//                 0,
//             );

//             const productName =
//               product?.itemName?.length > 100
//                 ? `${product.itemName.slice(0, 100)}...`
//                 : product?.itemName || "Unnamed Product";

//             const variantData = {
//               Size: selectedOption?.size,
//               Color: selectedOption?.colorName,
//               Variant: selectedOption?.label || selectedOption?.value,
//             };

//             const formattedVariants = Object.entries(variantData)
//               .filter(([_, value]) => value)
//               .map(([key, value]) => ({ key, value }));

//             return (
//               <motion.div
//                 key={`${product?._id}-${entry?.variantId || "base"}`}
//                 initial={{ opacity: 0, y: 12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.98 }}
//                 transition={{ duration: 0.2 }}
//                 className="flex flex-col w-full bg-white hover:shadow-sm transition gap-4"
//               >
//                 <div className="flex justify-between items-start gap-4 sm:gap-8 border-b border-gray-300 p-2">
//                   {/* Image + Qty */}
//                   <div className="flex-shrink-0 rounded-lg flex flex-col items-center gap-4 justify-center mx-auto">
//                     <div className="w-28 h-20 sm:w-40 sm:h-28">
//                       <img
//                         src={imageSrc}
//                         alt={productName}
//                         className="w-full h-full object-contain"
//                       />
//                     </div>

//                     <div className="flex items-center px-1 py-1 text-sm gap-2">
//                       <button
//                         type="button"
//                         onClick={() =>
//                           updateQuantity?.(
//                             product?._id,
//                             Math.max(1, (product?.quantity || 1) - 1),
//                             selectedOption,
//                           )
//                         }
//                         className="w-6 h-6 flex items-center justify-center text-lg rounded-full border border-gray-300 text-gray-500"
//                       >
//                         −
//                       </button>

//                       <span className="px-3 border border-gray-300">
//                         {product?.quantity || 1}
//                       </span>

//                       <button
//                         type="button"
//                         onClick={() =>
//                           updateQuantity?.(
//                             product?._id,
//                             (product?.quantity || 1) + 1,
//                             selectedOption,
//                           )
//                         }
//                         className="w-6 h-6 flex items-center justify-center text-lg rounded-full border border-gray-300 text-gray-500"
//                       >
//                         +
//                       </button>
//                     </div>
//                   </div>

//                   {/* Info */}
//                   <div className="flex-1 min-w-0">
//                     <h3
//                       onClick={() => handleNavigateToProduct(product)}
//                       className="text-sm sm:text-md text-gray-800 line-clamp-2 text-start hover:text-blue-500 cursor-pointer hover:underline"
//                     >
//                       {productName}
//                     </h3>

//                     {formattedVariants.length > 0 && (
//                       <div className="flex flex-wrap gap-2 mt-1">
//                         {formattedVariants.map(({ key, value }) => (
//                           <span key={key} className="text-sm text-gray-700">
//                             <span className="font-medium">{key}:</span> {value}
//                           </span>
//                         ))}
//                       </div>
//                     )}

//                     <div className="mt-2 flex items-center gap-4">
//                       <span className="text-lg font-semibold text-gray-800">
//                         ₹{price}
//                       </span>

//                       {originalPrice > price && (
//                         <span className="text-md text-gray-400 line-through">
//                           ₹{originalPrice}
//                         </span>
//                       )}
//                     </div>

//                     <div className="flex justify-start gap-5 mt-3 font-semibold w-full">
//                       <button
//                         type="button"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           handleMoveToCart(entry);
//                         }}
//                         className="py-2.5 text-sm font-medium rounded-md text-green-600 active:scale-[0.97] transition-all duration-150 hover:text-green-700"
//                       >
//                         Move to Cart
//                       </button>

//                       <button
//                         type="button"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           handleRemove(String(product?._id), entry?.variantId);
//                         }}
//                         className="py-2.5 text-sm font-medium rounded-md text-red-600 active:scale-[0.97] transition-all duration-150 hover:text-red-700"
//                       >
//                         Remove
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// };

// export default WishList;

import React, {
  useContext,
  useEffect,
  useMemo,
  useCallback,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ShoppingCart,
  Trash2,
  ArrowUpRight,
  Package,
  CheckCircle2,
  Sparkles,
  LoaderCircle,
} from "lucide-react";

import { AppContext } from "../../../../../../../Context/Global_Context";
import { resolveCartVariantFromWishlist } from "../../../../../../utils/resolveCartVariantFromWishlist";

const formatPrice = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const getId = (value) => value?._id?.toString?.() || value?.toString?.() || "";

const WishList = ({ Categories = [] }) => {
  const navigate = useNavigate();

  const {
    wishlist = [],
    addToCart,
    fetchWishlist,
    removeFromWishlist,
  } = useContext(AppContext);

  const [processingItems, setProcessingItems] = useState({});

  // Fetch wishlist
  useEffect(() => {
    fetchWishlist?.();
  }, [fetchWishlist]);

  // Normalize wishlist entries and resolve variants
  const normalizedWishlist = useMemo(() => {
    if (!Array.isArray(wishlist)) return [];

    return wishlist
      .map((entry) => {
        const product = entry?.productId;

        if (!product || typeof product !== "object") return null;

        const variantId = entry?.variantId || null;
        let selectedOption = null;

        if (variantId) {
          // Clothing
          if (product.sizes?.length) {
            selectedOption =
              product.sizes.find(
                (variant) => getId(variant._id) === getId(variantId),
              ) || null;
          }

          // Grocery
          if (!selectedOption && product.variants?.length) {
            selectedOption =
              product.variants.find(
                (variant) => getId(variant._id) === getId(variantId),
              ) || null;
          }

          // Footwear
          if (!selectedOption && product.footwearVariants?.length) {
            for (const sizeGroup of product.footwearVariants) {
              const found = sizeGroup?.colors?.find(
                (color) => getId(color._id) === getId(variantId),
              );

              if (found) {
                selectedOption = {
                  ...found,
                  size: sizeGroup.size,
                  sizeId: sizeGroup._id,
                };
                break;
              }
            }
          }
        }

        return {
          product,
          variantId,
          selectedOption,
          wishlistKey: `${getId(product._id)}_${getId(variantId) || "base"}`,
        };
      })
      .filter(Boolean);
  }, [wishlist]);

  // Resolve product option
  const getSelectedOption = useCallback((entry) => {
    const product = entry.product;

    if (product.productType === "Clothing") {
      return entry.selectedOption || product.sizes?.[0] || null;
    }

    if (product.productType === "Grocery") {
      return entry.selectedOption || product.variants?.[0] || null;
    }

    if (product.productType === "Footwear") {
      return entry.selectedOption || null;
    }

    return entry.selectedOption || null;
  }, []);

  // Image resolver
  const getProductImage = (product, option) => {
    const source = option || product;

    return (
      source?.images?.[0]?.url ||
      source?.ImageAddress?.[0] ||
      source?.image?.url ||
      source?.IconLink ||
      product?.images?.[0]?.url ||
      product?.ImageAddress?.[0] ||
      product?.image?.url ||
      product?.image ||
      "/placeholder.png"
    );
  };

  // Price resolver
  const getProductPrice = (product, option) => {
    const price = Number(
      option?.offerPrice ??
        option?.price ??
        product?.offerPrice ??
        product?.price ??
        product?.basePrice ??
        0,
    );

    const originalPrice = Number(
      option?.price ?? product?.price ?? product?.basePrice ?? price,
    );

    const discount =
      originalPrice > price && originalPrice > 0
        ? Math.round(((originalPrice - price) / originalPrice) * 100)
        : 0;

    return { price, originalPrice, discount };
  };

  // Variant labels
  const getVariantLabels = (option) => {
    if (!option) return [];

    return [
      option.size && { label: "Size", value: option.size },
      option.colorName && { label: "Color", value: option.colorName },
      (option.label || option.value) && {
        label: "Variant",
        value: option.label || option.value,
      },
    ].filter(Boolean);
  };

  // Navigate to product
  const handleNavigate = useCallback(
    (product) => {
      if (!product) return;

      const category = Categories.find(
        (item) => getId(item._id) === getId(product.parentCategory),
      );

      if (!category?.slug || !product?.slug || !product?.shopUsername) {
        return;
      }

      navigate(
        `/${product.shopUsername}/collections/${category.slug}/products/${product.slug}`,
      );
    },
    [Categories, navigate],
  );

  // Remove wishlist entry
  const handleRemove = async (entry) => {
    const productId = getId(entry.product?._id);
    const key = entry.wishlistKey;

    if (!productId || processingItems[key]) return;

    setProcessingItems((prev) => ({
      ...prev,
      [key]: "remove",
    }));

    try {
      await removeFromWishlist?.(productId, entry.variantId || null);

      await fetchWishlist?.();
    } catch (error) {
      console.error("Wishlist removal failed:", error);
    } finally {
      setProcessingItems((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  // Move item to cart
  const handleMoveToCart = async (entry) => {
    const product = entry.product;
    const key = entry.wishlistKey;

    if (!product?._id || processingItems[key]) return;

    setProcessingItems((prev) => ({
      ...prev,
      [key]: "cart",
    }));

    try {
      const selectedVariant = resolveCartVariantFromWishlist(
        product,
        entry.variantId,
      );

      const result = await addToCart?.(product, selectedVariant);

      // If addToCart explicitly reports failure, keep the wishlist item.
      if (result === false || result?.success === false) return;

      await removeFromWishlist?.(getId(product._id), entry.variantId || null);

      await fetchWishlist?.();
    } catch (error) {
      console.error("Failed to move wishlist item to cart:", error);
    } finally {
      setProcessingItems((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  // Empty state is handled by the parent component.
  if (!normalizedWishlist.length) return null;

  return (
    <section className="w-full min-w-0">
      {/* HEADER */}
      <div className="mb-2 flex flex-nowrap items-center justify-between gap-3 border-b border-gray-100 pb-2 sm:mb-6">
        <div className="flex items-center gap-3">
          <div className="flex sm:h-11 sm:w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
            <Heart size={21} fill="currentColor" />
          </div>

          <div>
            <h2 className="text-md font-extrabold tracking-tight text-gray-900 sm:text-xl">
              My Wishlist
            </h2>
            <p className="mt-0.5 text-xs text-gray-500">
              Products you love, saved for later
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-gray-100 bg-gray-50 px-3 py-1.5">
          <Heart size={13} className="text-rose-500" />
          <span className="text-xs font-bold text-gray-700">
            {normalizedWishlist.length}{" "}
            {normalizedWishlist.length === 1 ? "Item" : "Items"}
          </span>
        </div>
      </div>

      {/* SAVED PRODUCTS */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {normalizedWishlist.map((entry, index) => {
            const product = entry.product;
            const selectedOption = getSelectedOption(entry);

            const imageSrc = getProductImage(product, selectedOption);

            const { price, originalPrice, discount } = getProductPrice(
              product,
              selectedOption,
            );

            const variants = getVariantLabels(selectedOption);
            const processing = processingItems[entry.wishlistKey];

            return (
              <motion.article
                key={entry.wishlistKey}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 20, scale: 0.97 }}
                transition={{
                  duration: 0.25,
                  delay: Math.min(index * 0.04, 0.2),
                }}
                className="group relative overflow-hidden rounded-sm border border-gray-100 bg-white p-1 transition-all duration-300 hover:border-[#dce8d4] hover:shadow-md sm:p-2"
              >
                <div className="flex gap-3 sm:gap-4">
                  {/* PRODUCT IMAGE */}
                  <button
                    type="button"
                    onClick={() => handleNavigate(product)}
                    className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl bg-[#f7f8f5] sm:h-32 sm:w-32"
                  >
                    <img
                      src={imageSrc}
                      alt={product.itemName || "Product"}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/placeholder.png";
                      }}
                      className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105 sm:p-3"
                    />

                    {discount > 0 && (
                      <span className="absolute left-1.5 top-1.5 rounded-md bg-emerald-600 px-1.5 py-1 text-[9px] font-extrabold text-white sm:left-2 sm:top-2 sm:text-[10px]">
                        {discount}% OFF
                      </span>
                    )}
                  </button>

                  {/* PRODUCT INFORMATION */}
                  <div className="flex min-w-0 flex-1 flex-col">
                    {/* NAME + REMOVE */}
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleNavigate(product)}
                        className="line-clamp-2 min-w-0 text-left text-sm font-bold leading-5 text-gray-800 transition hover:text-[#63854a] sm:text-base"
                      >
                        {product.itemName || "Unnamed Product"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRemove(entry)}
                        disabled={Boolean(processing)}
                        aria-label="Remove product"
                        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-gray-400 transition hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
                      >
                        {processing === "remove" ? (
                          <LoaderCircle size={16} className="animate-spin" />
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </div>

                    {/* VARIANTS */}
                    {variants.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {variants.map((variant) => (
                          <span
                            key={variant.label}
                            className="rounded-md border border-gray-100 bg-gray-50 px-2 py-1 text-[10px] text-gray-600"
                          >
                            <span className="font-semibold">
                              {variant.label}:
                            </span>{" "}
                            {variant.value}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* PRICE */}
                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-base font-extrabold text-gray-900 sm:text-lg">
                        {formatPrice(price)}
                      </span>

                      {originalPrice > price && (
                        <>
                          <span className="text-xs text-gray-400 line-through">
                            {formatPrice(originalPrice)}
                          </span>
                          <span className="text-[10px] font-bold text-emerald-600">
                            Save {formatPrice(originalPrice - price)}
                          </span>
                        </>
                      )}
                    </div>

                    {/* ACTIONS */}
                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
                      <button
                        type="button"
                        onClick={() => handleMoveToCart(entry)}
                        disabled={Boolean(processing)}
                        className="inline-flex min-h-9 flex-1 items-center justify-center gap-2 rounded-lg bg-[#63854a] px-3 py-2 text-[11px] font-bold text-white transition hover:bg-[#4e6e39] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none sm:px-4 sm:text-xs"
                      >
                        {processing === "cart" ? (
                          <LoaderCircle size={14} className="animate-spin" />
                        ) : (
                          <ShoppingCart size={14} />
                        )}
                        {processing === "cart" ? "Adding..." : "Move to Cart"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleNavigate(product)}
                        className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-[11px] font-semibold text-gray-600 transition hover:border-[#cbdcc0] hover:bg-[#f6f9f3] hover:text-[#63854a] sm:text-xs"
                      >
                        View Product
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* FOOTER */}
      <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#f7f9f5] px-3 py-3 text-center">
        <Sparkles size={14} className="flex-shrink-0 text-[#63854a]" />
        <p className="text-[10px] font-medium text-gray-500 sm:text-xs">
          Your favorite products are always just a click away.
        </p>
      </div>
    </section>
  );
};

export default WishList;
