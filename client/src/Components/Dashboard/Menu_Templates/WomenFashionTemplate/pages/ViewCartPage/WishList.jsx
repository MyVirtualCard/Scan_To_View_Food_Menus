// import React, { useContext, useMemo } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import { AppContext } from "../../../../../../../Context/Global_Context";

// const WishList = ({ Categories }) => {
//   const navigate = useNavigate();

//   const {
//     wishlist,
//     addToCart,
//     removeFromWishlist,
//     resolveCartVariantFromWishlist,
//   } = useContext(AppContext);

//   /* ----------------------------------------------------
//      NORMALIZE WISHLIST (Memoized to avoid recalculation)
//   ---------------------------------------------------- */
//   const normalizedWishlist = useMemo(() => {
//     if (!wishlist?.length) return [];

//     return wishlist
//       .map((w) => {
//         const product = w.productId;
//         if (!product) return null;

//         let selectedOption = null;

//         // Clothing
//         if (product.sizes?.length) {
//           selectedOption = product.sizes.find(
//             (v) => v._id.toString() === w.variantId?.toString(),
//           );
//         }

//         // Grocery
//         if (!selectedOption && product.variants?.length) {
//           selectedOption = product.variants.find(
//             (v) => v._id.toString() === w.variantId?.toString(),
//           );
//         }

//         // Footwear
//         if (!selectedOption && product.footwearVariants?.length) {
//           for (const sizeGroup of product.footwearVariants) {
//             const found = sizeGroup.colors?.find(
//               (c) => c._id.toString() === w.variantId?.toString(),
//             );
//             if (found) {
//               selectedOption = {
//                 ...found,
//                 size: sizeGroup.size,
//                 sizeId: sizeGroup._id,
//               };
//               break;
//             }
//           }
//         }

//         return {
//           ...product,
//           selectedOption,
//           wishlistVariantId: w.variantId || null,
//           wishlistKey: `${product._id}_${w.variantId || "base"}`,
//         };
//       })
//       .filter(Boolean);
//   }, [wishlist]);

//   /* ----------------------------------------------------
//      EMPTY STATE
//   ---------------------------------------------------- */
//   if (!wishlist) return null;

//   if (!wishlist.length) {
//     return (
//       <div className="flex justify-center items-center min-h-[60vh] text-gray-500">
//         Your wishlist is empty
//       </div>
//     );
//   }

//   /* ----------------------------------------------------
//      RENDER
//   ---------------------------------------------------- */
//   return (
//     <div className="px-4 py-10 max-w-7xl my-5">
//       <h2 className="text-lg font-semibold mb-6">
//         Saved For Later ({wishlist.length})
//       </h2>

//       <div className="space-y-4">
//         {normalizedWishlist.map((item) => {
//           const selectedOption = item.selectedOption;

//           /* ---------- IMAGE ---------- */
//           const imageSrc =
//             selectedOption?.images?.[0]?.url ||
//             selectedOption?.ImageAddress?.[0] ||
//             selectedOption?.image?.url ||
//             item.images?.[0]?.url ||
//             item.ImageAddress?.[0] ||
//             "/placeholder.png";

//           /* ---------- PRICE ---------- */
//           const price =
//             selectedOption?.offerPrice ??
//             selectedOption?.price ??
//             item.offerPrice ??
//             item.price ??
//             item.basePrice ??
//             0;

//           const originalPrice =
//             selectedOption?.price ?? item.price ?? item.basePrice ?? 0;

//           /* ---------- VARIANTS ---------- */
//           const variantDisplay = [
//             selectedOption?.size && `Size: ${selectedOption.size}`,
//             selectedOption?.colorName && `Color: ${selectedOption.colorName}`,
//             selectedOption?.label && selectedOption.label,
//           ].filter(Boolean);

//           return (
//             <motion.div
//               key={item.wishlistKey}
//               initial={{ opacity: 0, y: 15 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0 }}
//               className="flex gap-4 p-4 bg-white rounded-lg border hover:shadow-sm transition"
//             >
//               {/* IMAGE */}
//               <div className="w-24 h-24 flex-shrink-0">
//                 <img
//                   src={imageSrc}
//                   alt={item.itemName}
//                   className="w-full h-full object-contain"
//                 />
//               </div>

//               {/* INFO */}
//               <div className="flex-1">
//                 <h3
//                   onClick={() => {
//                     const category = Categories.find(
//                       (cat) => cat._id === item.parentCategory,
//                     );
//                     if (!category) return;

//                     navigate(
//                       `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`,
//                     );
//                   }}
//                   className="text-sm sm:text-md text-gray-800 hover:text-blue-600 cursor-pointer line-clamp-2"
//                 >
//                   {item.itemName}
//                 </h3>

//                 {/* Variant */}
//                 {variantDisplay.length > 0 && (
//                   <div className="text-sm text-gray-600 mt-1">
//                     {variantDisplay.join(" | ")}
//                   </div>
//                 )}

//                 {/* Price */}
//                 <div className="mt-2 flex items-center gap-3">
//                   <span className="text-lg font-semibold text-gray-800">
//                     ₹{price}
//                   </span>

//                   {originalPrice > price && (
//                     <span className="text-md text-gray-400 line-through">
//                       ₹{originalPrice}
//                     </span>
//                   )}
//                 </div>

//                 {/* ACTIONS */}
//                 <div className="flex gap-6 mt-3 text-sm font-semibold">
//                   <span
//                     onClick={() => {
//                       addToCart(item, selectedOption || null);
//                       removeFromWishlist(
//                         item._id.toString(),
//                         item.wishlistVariantId,
//                       );
//                     }}
//                     className="text-green-700 cursor-pointer"
//                   >
//                     MOVE TO CART
//                   </span>

//                   <span
//                     onClick={() =>
//                       removeFromWishlist(
//                         item._id.toString(),
//                         item.wishlistVariantId,
//                       )
//                     }
//                     className="text-red-500 cursor-pointer"
//                   >
//                     REMOVE
//                   </span>
//                 </div>
//               </div>
//             </motion.div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default WishList;

import React, { useContext, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  ShoppingCart,
  Trash2,
  ArrowRight,
  Package,
  Tag,
  Check,
  ShoppingBag,
} from "lucide-react";
import { AppContext } from "../../../../../../../Context/Global_Context";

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
    removeFromWishlist,
  } = useContext(AppContext);

  // Resolve the selected product variant from the wishlist entry.
  const normalizedWishlist = useMemo(() => {
    return wishlist
      .map((entry) => {
        const product = entry.productId;

        if (!product || typeof product !== "object") return null;

        const variantId = getId(entry.variantId);
        let selectedOption = null;

        if (variantId && product.sizes?.length) {
          selectedOption = product.sizes.find(
            (variant) => getId(variant._id) === variantId,
          );
        }

        if (!selectedOption && variantId && product.variants?.length) {
          selectedOption = product.variants.find(
            (variant) => getId(variant._id) === variantId,
          );
        }

        if (!selectedOption && variantId && product.footwearVariants?.length) {
          for (const sizeGroup of product.footwearVariants) {
            const found = sizeGroup.colors?.find(
              (color) => getId(color._id) === variantId,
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

        return {
          ...product,
          selectedOption,
          wishlistVariantId: entry.variantId || null,
          wishlistKey: `${getId(product._id)}_${variantId || "base"}`,
        };
      })
      .filter(Boolean);
  }, [wishlist]);

  const getProductImage = (item) => {
    const option = item.selectedOption;

    const image =
      option?.images?.[0]?.url ||
      option?.ImageAddress?.[0] ||
      option?.image?.url ||
      item.images?.[0]?.url ||
      item.ImageAddress?.[0] ||
      item.image?.url ||
      item.image ||
      "/placeholder.png";

    return typeof image === "string" ? image : "/placeholder.png";
  };

  const getProductPrice = (item) => {
    const option = item.selectedOption;

    const price = Number(
      option?.offerPrice ??
        option?.price ??
        item.offerPrice ??
        item.price ??
        item.basePrice ??
        0,
    );

    const originalPrice = Number(
      option?.price ?? item.price ?? item.basePrice ?? price,
    );

    return {
      price,
      originalPrice,
      discount:
        originalPrice > price && originalPrice > 0
          ? Math.round(((originalPrice - price) / originalPrice) * 100)
          : 0,
    };
  };

  const getVariants = (item) => {
    const option = item.selectedOption;

    return [
      option?.size && `Size: ${option.size}`,
      option?.colorName && `Color: ${option.colorName}`,
      option?.label,
    ].filter(Boolean);
  };

  const openProduct = (item) => {
    const category = Categories.find(
      (cat) => getId(cat._id) === getId(item.parentCategory),
    );

    if (!category?.slug || !item.slug || !item.shopUsername) return;

    navigate(
      `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`,
    );
  };

  const handleMoveToCart = (item) => {
    if (typeof addToCart !== "function") return;

    addToCart(item, item.selectedOption || null);

    removeFromWishlist(getId(item._id), item.wishlistVariantId);
  };

  const handleRemove = (item) => {
    removeFromWishlist(getId(item._id), item.wishlistVariantId);
  };

  if (!wishlist.length) return null;

  return (
    <section className="w-full bg-white py-8 sm:py-10">
      <div className="mx-auto w-full max-w-8xl px-3 sm:px-5 lg:px-8">
        {/* HEADER */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
              <Heart size={21} fill="currentColor" />
            </div>

            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-gray-900 sm:text-xl">
                Saved for Later
              </h2>
              <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
                Your favorite products, all in one place
              </p>
            </div>
          </div>

          <span className="rounded-full border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600">
            {normalizedWishlist.length}{" "}
            {normalizedWishlist.length === 1 ? "Item" : "Items"}
          </span>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-2 items-stretch gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5 xl:grid-cols-5 2xl:grid-cols-5">
          <AnimatePresence mode="popLayout">
            {normalizedWishlist.map((item, index) => {
              const imageSrc = getProductImage(item);
              const { price, originalPrice, discount } = getProductPrice(item);
              const variants = getVariants(item);

              return (
                <motion.article
                  key={item.wishlistKey}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(index * 0.035, 0.2),
                  }}
                  className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-100 hover:shadow-lg sm:rounded-2xl"
                >
                  {/* IMAGE AREA */}
                  <div
                    className="relative aspect-square w-full cursor-pointer overflow-hidden bg-[#f7f8f5]"
                    onClick={() => openProduct(item)}
                  >
                    <img
                      src={imageSrc}
                      alt={item.itemName || "Saved product"}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/placeholder.png";
                      }}
                      className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105 sm:p-5"
                    />

                    {/* DISCOUNT */}
                    {discount > 0 && (
                      <span className="absolute left-2 top-2 rounded-md bg-emerald-600 px-2 py-1 text-[9px] font-extrabold tracking-wide text-white shadow-sm sm:left-3 sm:top-3 sm:text-[10px]">
                        {discount}% OFF
                      </span>
                    )}

                    {/* SAVED LABEL */}
                    <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full border border-white/80 bg-white/90 px-2 py-1 text-[9px] font-semibold text-gray-600 shadow-sm backdrop-blur sm:bottom-3 sm:left-3 sm:text-[10px]">
                      <Heart
                        size={11}
                        className="fill-rose-500 text-rose-500"
                      />
                      Saved
                    </span>

                    {/* REMOVE */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemove(item);
                      }}
                      aria-label="Remove from wishlist"
                      className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-gray-100 bg-white/95 text-gray-500 shadow-sm transition hover:bg-rose-50 hover:text-rose-600 sm:right-3 sm:top-3 sm:h-9 sm:w-9"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-1 flex-col p-2 sm:p-2">
                    {/* PRODUCT NAME */}
                    <button
                      type="button"
                      onClick={() => openProduct(item)}
                      className="line-clamp-2 min-h-10 text-left text-xs font-bold leading-5 text-gray-800 transition hover:text-emerald-700 sm:min-h-11 sm:text-sm"
                    >
                      {item.itemName || "Product"}
                    </button>

                    {/* VARIANTS - RESERVED HEIGHT */}
                    <div className="mt-0 flex min-h-7 flex-wrap content-start gap-1">
                      {variants.slice(0, 2).map((variant) => (
                        <span
                          key={variant}
                          className="max-w-full truncate rounded-md border border-gray-100 bg-gray-50 px-2 py-1 text-[9px] font-medium text-gray-600 sm:text-[10px]"
                        >
                          {variant}
                        </span>
                      ))}
                      {variants.length > 2 && (
                        <span className="rounded-md bg-gray-50 px-2 py-1 text-[9px] text-gray-500">
                          +{variants.length - 2}
                        </span>
                      )}
                    </div>

                    {/* PRICE */}
                    <div className="mt-0 min-h-[54px]">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-sm font-extrabold text-gray-900 sm:text-base">
                          {formatPrice(price)}
                        </span>

                        {originalPrice > price && (
                          <span className="text-[10px] text-gray-400 line-through sm:text-xs">
                            {formatPrice(originalPrice)}
                          </span>
                        )}
                      </div>

                      {discount > 0 ? (
                        <p className="mt-1 text-[9px] font-semibold text-emerald-600 sm:text-[10px]">
                          You save {formatPrice(originalPrice - price)}
                        </p>
                      ) : (
                        <p className="mt-1 text-[9px] text-transparent sm:text-[10px]">
                          &nbsp;
                        </p>
                      )}
                    </div>

                    {/* ACTIONS - ALWAYS AT BOTTOM */}
                    <div className="mt-auto flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleMoveToCart(item)}
                        className="flex h-9 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#63854a] px-2 text-[10px] font-bold text-white transition hover:bg-[#4e6e39] active:scale-[0.97] sm:h-10 sm:gap-2 sm:rounded-md sm:text-xs"
                      >
                        <ShoppingCart size={14} />
                        <span className="truncate">Move to Cart</span>
                      </button>

                      {/* <button
                        type="button"
                        onClick={() => openProduct(item)}
                        aria-label="View product"
                        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md border border-gray-200 text-gray-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 sm:h-10 sm:w-10 sm:rounded-md"
                      >
                        <ArrowRight size={15} />
                      </button> */}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* FOOTER */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
          <Heart size={13} className="text-rose-400" />
          <span>Your saved products are ready whenever you are.</span>
        </div>
      </div>
    </section>
  );
};

export default WishList;
