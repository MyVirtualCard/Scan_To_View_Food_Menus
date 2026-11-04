// import React, { useContext, useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import { Heart, ShoppingCart, Plus, Minus, ChevronDown, X } from "lucide-react";
// import NProgress from "nprogress"; // Assuming you have this installed
// import { AppContext } from "../../../../../../../Context/Global_Context";
// // Ensure you import your helper functions:
// // import { getProductVariants, makeVariantSelection, getImageList, getDiscount, findCategory } from './utils';

// const PLACEHOLDER = "/placeholder-image.png"; // Replace with your actual placeholder path

// const getProductVariants = (item) => {
//   switch (item?.productType) {
//     case "Grocery":
//       return item?.variants || [];
//     case "Clothing":
//       return item?.sizes || [];
//     case "Footwear":
//       return item?.footwearVariants || [];
//     case "Electronics":
//       return item?.electronicsVariants || [];
//     default:
//       return [];
//   }
// };

// const getDiscount = (source = {}, fallback = {}) => {
//   if (Number(source.discount) > 0) return Number(source.discount);
//   const price = Number(source.price ?? fallback.price ?? 0);
//   const offer = Number(source.offerPrice ?? fallback.offerPrice ?? 0);
//   if (price > offer && offer > 0) {
//     return Math.round(((price - offer) / price) * 100);
//   }
//   return 0;
// };

// const getImageList = (source, fallback) => {
//   const readImages = (current = {}) => {
//     if (current.ImageType === "Paste_Image_Address" && current.ImageAddress) {
//       return (
//         Array.isArray(current.ImageAddress)
//           ? current.ImageAddress
//           : [current.ImageAddress]
//       )
//         .map((image) => image?.url || image)
//         .filter(Boolean);
//     }
//     if (Array.isArray(current.images) && current.images.length) {
//       return current.images.map((image) => image?.url || image).filter(Boolean);
//     }
//     if (current.image?.url) return [current.image.url];
//     if (Array.isArray(current.ImageAddress)) {
//       return current.ImageAddress.map((image) => image?.url || image).filter(
//         Boolean,
//       );
//     }
//     if (typeof current.ImageAddress === "string") return [current.ImageAddress];
//     return [];
//   };

//   const images = readImages(source);
//   return images.length
//     ? images
//     : readImages(fallback).length
//       ? readImages(fallback)
//       : [PLACEHOLDER];
// };

// const findCategory = (categories = [], categoryId) => {
//   for (const category of categories) {
//     if (String(category?._id) === String(categoryId)) return category;
//     if (category?.subCategories?.length) {
//       const found = findCategory(category.subCategories, categoryId);
//       if (found) return found;
//     }
//   }
//   return null;
// };

// const makeVariantSelection = (item, variant, footwearSize) => {
//   const type = item?.productType;
//   const price = Number(variant?.offerPrice ?? variant?.price ?? 0);
//   const originalPrice = Number(variant?.price ?? price);

//   if (type === "Footwear") {
//     const colorName = variant?.colorName || variant?.color || "";
//     return {
//       type: "Footwear",
//       sizeId: footwearSize?._id,
//       colorId: variant?._id,
//       size: footwearSize?.size,
//       colorName,
//       colorCode: variant?.colorCode,
//       label: `${footwearSize?.size || ""}${colorName ? ` / ${colorName}` : ""}`,
//       price,
//       originalPrice,
//       offerPrice: variant?.offerPrice ?? null,
//       discount: getDiscount(variant),
//       stock: Number(variant?.stock ?? 0),
//       sku: variant?.sku,
//       gst: variant?.gst,
//       ImageType: variant?.ImageType,
//       ImageAddress: variant?.ImageAddress ?? [],
//       images: variant?.images ?? [],
//       deliveryType: variant?.deliveryType ?? "default",
//       deliveryCharge:
//         variant?.deliveryType === "custom"
//           ? Number(variant?.deliveryCharge || 0)
//           : 0,
//       deliveryNote: variant?.deliveryNote ?? "",
//     };
//   }

//   return {
//     type,
//     variantId: variant?._id,
//     label: variant?.label || variant?.size || variant?.color || "Option",
//     price,
//     originalPrice,
//     offerPrice: variant?.offerPrice ?? null,
//     discount: getDiscount(variant),
//     stock: Number(variant?.stock ?? 0),
//     sku: variant?.sku,
//     gst: variant?.gst,
//     ImageType: variant?.ImageType,
//     ImageAddress: variant?.ImageAddress ?? [],
//     images: variant?.images ?? [],
//     deliveryType: variant?.deliveryType ?? "default",
//     deliveryCharge:
//       variant?.deliveryType === "custom"
//         ? Number(variant?.deliveryCharge || 0)
//         : 0,
//     deliveryNote: variant?.deliveryNote ?? "",
//   };
// };

// const ProductCard = ({ Shop, item, Categories = [] }) => {
//   const {
//     addToCart,
//     getItemQuantity,
//     updateQuantity,
//     buildCartKey,
//     toggleWishlist,
//     buildWishlistIdentity,
//     wishlist = [],
//     wishlistLoadingKey,
//     setPageLoading,
//   } = useContext(AppContext);

//   const navigate = useNavigate();
//   const productTheme = Shop?.theme?.productCard || {};
//   const theme = {
//     background: productTheme.background || "#ffffff",
//     title: productTheme.titleColor || "#1f2937", // Darker for better visibility
//     price: productTheme.priceColor || "#3f8218", // Matched to standard grocery green
//     button: productTheme.buttonBackground || "#3f8218", // Standard e-com green
//     buttonText: productTheme.buttonTextColor || "#ffffff",
//     badge: productTheme.offerBadgeBackground || "#3f8218",
//     badgeText: productTheme.offerBadgeText || "#ffffff",
//     radius: `${productTheme.borderRadius ?? 8}px`,
//   };

//   const variants = useMemo(() => getProductVariants(item), [item]);
//   const isGrocery = item?.productType === "Grocery" && variants.length > 0;
//   const isClothing = item?.productType === "Clothing" && variants.length > 0;
//   const isFootwear = item?.productType === "Footwear" && variants.length > 0;
//   const isElectronics =
//     item?.productType === "Electronics" && variants.length > 0;
//   const hasVariants = isGrocery || isClothing || isFootwear || isElectronics;

//   const [selectedVariant, setSelectedVariant] = useState(null);
//   const [selectedSize, setSelectedSize] = useState(null);
//   const [selectedFootwearSize, setSelectedFootwearSize] = useState(null);
//   const [selectedFootwearColor, setSelectedFootwearColor] = useState(null);
//   const [selectedElectronics, setSelectedElectronics] = useState(null);
//   const [variantSheetOpen, setVariantSheetOpen] = useState(false);

//   useEffect(() => {
//     setSelectedVariant(
//       isGrocery
//         ? variants.find((v) => Number(v.stock) > 0) || variants[0]
//         : null,
//     );
//     setSelectedSize(
//       isClothing
//         ? variants.find((v) => Number(v.stock) > 0) || variants[0]
//         : null,
//     );
//     setSelectedElectronics(
//       isElectronics
//         ? variants.find((v) => Number(v.stock) > 0) || variants[0]
//         : null,
//     );
//     const firstSize = isFootwear
//       ? variants.find((size) =>
//           size.colors?.some((color) => Number(color.stock) > 0),
//         ) || variants[0]
//       : null;
//     setSelectedFootwearSize(firstSize);
//     setSelectedFootwearColor(
//       firstSize?.colors?.find((color) => Number(color.stock) > 0) ||
//         firstSize?.colors?.[0] ||
//         null,
//     );
//     setVariantSheetOpen(false);
//   }, [item?._id, isGrocery, isClothing, isElectronics, isFootwear, variants]);

//   const activeSource = useMemo(() => {
//     if (isFootwear)
//       return selectedFootwearColor || selectedFootwearSize || item;
//     if (isClothing) return selectedSize || item;
//     if (isGrocery) return selectedVariant || item;
//     if (isElectronics) return selectedElectronics || item;
//     return item;
//   }, [
//     isFootwear,
//     isClothing,
//     isGrocery,
//     isElectronics,
//     selectedFootwearColor,
//     selectedFootwearSize,
//     selectedSize,
//     selectedVariant,
//     selectedElectronics,
//     item,
//   ]);

//   const resolvedSelection = useMemo(() => {
//     if (isFootwear && selectedFootwearSize && selectedFootwearColor)
//       return makeVariantSelection(
//         item,
//         selectedFootwearColor,
//         selectedFootwearSize,
//       );
//     if (isClothing && selectedSize)
//       return makeVariantSelection(item, selectedSize);
//     if (isGrocery && selectedVariant)
//       return makeVariantSelection(item, selectedVariant);
//     if (isElectronics && selectedElectronics)
//       return makeVariantSelection(item, selectedElectronics);
//     return null;
//   }, [
//     item,
//     isFootwear,
//     isClothing,
//     isGrocery,
//     isElectronics,
//     selectedFootwearSize,
//     selectedFootwearColor,
//     selectedSize,
//     selectedVariant,
//     selectedElectronics,
//   ]);

//   const images = useMemo(
//     () => getImageList(activeSource, item),
//     [activeSource, item],
//   );
//   const image = images[0] || PLACEHOLDER;
//   const displayPrice = Number(
//     activeSource?.offerPrice ??
//       activeSource?.price ??
//       item?.offerPrice ??
//       item?.price ??
//       0,
//   );
//   const originalPrice = Number(
//     activeSource?.price ?? item?.price ?? displayPrice,
//   );
//   const discount = getDiscount(activeSource, item);
//   const stockValue = activeSource?.stock ?? item?.stock;
//   const isOutOfStock =
//     typeof stockValue === "number"
//       ? stockValue <= 0
//       : Boolean(activeSource?.outOfStock ?? item?.outOfStock ?? false);

//   const selectedLabel = isFootwear
//     ? [
//         selectedFootwearSize?.size,
//         selectedFootwearColor?.colorName || selectedFootwearColor?.color,
//       ]
//         .filter(Boolean)
//         .join(" / ")
//     : isClothing
//       ? selectedSize?.size || selectedSize?.label || "Choose size"
//       : isGrocery
//         ? selectedVariant?.label || selectedVariant?.size || "Choose pack"
//         : isElectronics
//           ? selectedElectronics?.label ||
//             selectedElectronics?.size ||
//             "Choose option"
//           : item?.unit || item?.label || "1 pc";

//   const cartKey = buildCartKey?.(item, resolvedSelection) || "";
//   const cartQty = cartKey ? getItemQuantity?.(cartKey) || 0 : 0;
//   const wishlistIdentity = buildWishlistIdentity?.(item, resolvedSelection);
//   const isWishlisted = Boolean(
//     wishlistIdentity &&
//     (wishlistLoadingKey === wishlistIdentity.wishlistKey ||
//       wishlist.some(
//         (entry) => entry.wishlistKey === wishlistIdentity.wishlistKey,
//       )),
//   );

//   const category = findCategory(
//     Categories,
//     item?.subCategory || item?.parentCategory,
//   );
//   const productUrl =
//     category && item?.shopUsername && item?.slug
//       ? `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`
//       : null;

//   const openProduct = () => {
//     if (!productUrl || isOutOfStock) return;
//     NProgress.start();
//     setPageLoading?.(true);
//     navigate(productUrl);
//   };

//   const openVariantSheet = (event) => {
//     event?.stopPropagation();
//     if (!hasVariants) return;
//     setVariantSheetOpen(true);
//   };

//   const handleAdd = (event) => {
//     event.stopPropagation();
//     if (isOutOfStock) return;
//     if (hasVariants && !resolvedSelection) {
//       setVariantSheetOpen(true);
//       return;
//     }
//     addToCart?.(item, resolvedSelection, 1);
//   };

//   const variantRows = useMemo(() => {
//     // Generates variant rows for the bottom sheet (logic kept intact from original)
//     if (isFootwear) {
//       return variants.flatMap((size) =>
//         (size.colors || []).map((color) => ({
//           id: `${size._id}-${color._id}`,
//           label: `Size ${size.size} · ${color.colorName || color.color || "Colour"}`,
//           source: color,
//           selection: makeVariantSelection(item, color, size),
//           selected:
//             String(selectedFootwearSize?._id) === String(size._id) &&
//             String(selectedFootwearColor?._id) === String(color._id),
//           onSelect: () => {
//             setSelectedFootwearSize(size);
//             setSelectedFootwearColor(color);
//           },
//         })),
//       );
//     }
//     return variants.map((variant) => {
//       const selection = makeVariantSelection(item, variant);
//       const selected = isGrocery
//         ? String(selectedVariant?._id) === String(variant._id)
//         : isClothing
//           ? String(selectedSize?._id) === String(variant._id)
//           : String(selectedElectronics?._id) === String(variant._id);
//       return {
//         id: variant._id,
//         label: variant.label || variant.size || variant.color || "Option",
//         source: variant,
//         selection,
//         selected,
//         onSelect: () => {
//           if (isGrocery) setSelectedVariant(variant);
//           if (isClothing) setSelectedSize(variant);
//           if (isElectronics) setSelectedElectronics(variant);
//         },
//       };
//     });
//   }, [
//     variants,
//     item,
//     isFootwear,
//     isGrocery,
//     isClothing,
//     isElectronics,
//     selectedFootwearSize,
//     selectedFootwearColor,
//     selectedVariant,
//     selectedSize,
//     selectedElectronics,
//   ]);

//   return (
//     <>
//       <article
//         className="group relative flex h-full flex-col justify-between overflow-hidden border border-gray-200 bg-white p-3 transition-shadow duration-200 hover:shadow-lg"
//         style={{
//           borderRadius: theme.radius,
//           backgroundColor: theme.background,
//         }}
//       >
//         {/* Top Badges & Icons */}
//         <div className="absolute left-3 top-3 z-10 flex w-[calc(100%-24px)] items-start justify-between">
//           {discount > 0 ? (
//             <span
//               className="rounded-sm px-1.5 py-[3px] text-[10px] font-bold leading-none tracking-wide shadow-sm"
//               style={{ backgroundColor: theme.badge, color: theme.badgeText }}
//             >
//               {discount}% OFF
//             </span>
//           ) : (
//             <div />
//           )}

//           <button
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               toggleWishlist?.(item, resolvedSelection);
//             }}
//             className="text-gray-400 transition-colors hover:text-rose-500"
//           >
//             <Heart
//               size={18}
//               fill={isWishlisted ? "currentColor" : "none"}
//               className={isWishlisted ? "text-rose-500" : ""}
//             />
//           </button>
//         </div>

//         {/* Product Image */}
//         <div className="relative mt-5 mb-3 flex h-[120px] w-full items-center justify-center sm:h-[140px]">
//           <button
//             type="button"
//             onClick={openProduct}
//             className="h-full w-full outline-none"
//           >
//             <motion.img
//               src={image}
//               alt={item?.itemName || "Product"}
//               loading="lazy"
//               onError={(e) => {
//                 e.currentTarget.src = PLACEHOLDER;
//               }}
//               className={`h-full w-full object-contain transition-transform duration-300 group-hover:scale-105 ${isOutOfStock ? "opacity-50 grayscale" : ""}`}
//             />
//           </button>
//           {isOutOfStock && (
//             <div className="absolute inset-0 z-10 flex items-center justify-center">
//               <span className="rounded bg-white/90 px-2 py-1 text-[10px] font-bold uppercase text-red-600 shadow-sm backdrop-blur-sm">
//                 Out of stock
//               </span>
//             </div>
//           )}
//         </div>

//         {/* Product Details (Left Aligned like reference) */}
//         <div className="flex flex-1 flex-col">
//           <button
//             type="button"
//             onClick={openProduct}
//             className={`block truncate text-left text-[13px] font-medium leading-tight sm:text-sm ${isOutOfStock ? "text-gray-400" : "text-gray-800 hover:text-green-700"}`}
//             title={item?.itemName}
//           >
//             {item?.itemName || "Unnamed product"}
//           </button>

//           {/* Variant Selector Button */}
//           {hasVariants ? (
//             <button
//               type="button"
//               onClick={openVariantSheet}
//               className="mt-1.5 flex w-fit items-center gap-1 text-[11px] font-medium text-gray-500 hover:text-gray-800"
//             >
//               <span className="truncate max-w-[120px]">
//                 {selectedLabel || "Choose"}
//               </span>
//               <ChevronDown size={12} className="shrink-0" />
//             </button>
//           ) : (
//             <p className="mt-1.5 text-[11px] font-medium text-gray-500">
//               {selectedLabel || item?.unit || "1 pc"}
//             </p>
//           )}

//           {/* Price Block */}
//           <div className="mb-3 mt-2 flex items-baseline gap-1.5">
//             <span
//               className="text-sm font-bold sm:text-base"
//               style={{ color: theme.price }}
//             >
//               ₹{displayPrice.toLocaleString("en-IN")}
//             </span>
//             {originalPrice > displayPrice && (
//               <span className="text-[11px] font-medium text-gray-400 line-through">
//                 ₹{originalPrice.toLocaleString("en-IN")}
//               </span>
//             )}
//           </div>
//         </div>

//         {/* Full Width Action Button (Matches Reference) */}
//         <div className="mt-auto w-full pt-1">
//           <AnimatePresence mode="wait" initial={false}>
//             {cartQty > 0 ? (
//               <motion.div
//                 key="quantity"
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.95 }}
//                 transition={{ duration: 0.15 }}
//                 className="flex h-9 w-full items-center justify-between overflow-hidden rounded-md text-white shadow-sm"
//                 style={{ backgroundColor: theme.button }}
//               >
//                 <button
//                   type="button"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     updateQuantity?.(cartKey, cartQty - 1);
//                   }}
//                   className="flex h-full w-1/3 items-center justify-center transition-colors hover:bg-black/10 active:bg-black/20"
//                 >
//                   <Minus size={16} />
//                 </button>
//                 <span className="w-1/3 text-center text-sm font-bold">
//                   {cartQty}
//                 </span>
//                 <button
//                   type="button"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     if (!isOutOfStock) updateQuantity?.(cartKey, cartQty + 1);
//                   }}
//                   className="flex h-full w-1/3 items-center justify-center transition-colors hover:bg-black/10 active:bg-black/20"
//                 >
//                   <Plus size={16} />
//                 </button>
//               </motion.div>
//             ) : (
//               <motion.button
//                 key="add"
//                 type="button"
//                 onClick={handleAdd}
//                 disabled={isOutOfStock}
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.95 }}
//                 transition={{ duration: 0.15 }}
//                 className="flex h-9 w-full items-center justify-center gap-2 rounded-md text-[13px] font-bold text-white shadow-sm transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:opacity-70"
//                 style={{
//                   backgroundColor: isOutOfStock ? "#d1d5db" : theme.button,
//                   color: theme.buttonText,
//                 }}
//               >
//                 <ShoppingCart size={15} /> Add
//               </motion.button>
//             )}
//           </AnimatePresence>
//         </div>
//       </article>

//       {/* Variant Bottom Sheet (Kept structurally similar, updated styles) */}
//       <AnimatePresence>
//         {variantSheetOpen && (
//           <motion.div
//             className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/40 backdrop-blur-sm sm:items-center sm:p-4"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setVariantSheetOpen(false)}
//           >
//             <motion.section
//               role="dialog"
//               initial={{ y: "100%", opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               exit={{ y: "100%", opacity: 0 }}
//               transition={{ type: "spring", stiffness: 400, damping: 40 }}
//               onClick={(e) => e.stopPropagation()}
//               className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
//             >
//               <div className="flex items-center gap-4 border-b border-gray-100 p-4">
//                 <div className="h-16 w-16 shrink-0 rounded-lg border border-gray-100 p-1">
//                   <img
//                     src={image}
//                     alt=""
//                     className="h-full w-full object-contain"
//                   />
//                 </div>
//                 <div className="flex-1 overflow-hidden">
//                   <h4 className="truncate text-sm font-semibold text-gray-900">
//                     {item?.itemName}
//                   </h4>
//                   <p className="mt-1 text-[17px] font-bold text-green-700">
//                     ₹{displayPrice.toLocaleString("en-IN")}
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => setVariantSheetOpen(false)}
//                   className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200"
//                 >
//                   <X size={18} />
//                 </button>
//               </div>

//               <div className="overflow-y-auto p-4 space-y-3">
//                 {variantRows.map((row) => {
//                   const rowKey = buildCartKey?.(item, row.selection) || "";
//                   const quantity = rowKey ? getItemQuantity?.(rowKey) || 0 : 0;
//                   const rowPrice = Number(row.selection.price || 0);
//                   const rowOldPrice = Number(row.selection.originalPrice || 0);
//                   const unavailable = Number(row.selection.stock) <= 0;

//                   return (
//                     <div
//                       key={row.id}
//                       className={`flex items-center justify-between gap-3 rounded-xl border p-3 transition-colors ${row.selected ? "border-green-600 bg-green-50/50" : "border-gray-200"} ${unavailable ? "opacity-50" : ""}`}
//                     >
//                       <button
//                         type="button"
//                         disabled={unavailable}
//                         onClick={row.onSelect}
//                         className="flex-1 text-left"
//                       >
//                         <span className="block text-sm font-semibold text-gray-800">
//                           {row.label}
//                         </span>
//                         <div className="mt-1 flex items-baseline gap-2">
//                           <span className="text-sm font-bold text-gray-900">
//                             ₹{rowPrice.toLocaleString("en-IN")}
//                           </span>
//                           {rowOldPrice > rowPrice && (
//                             <span className="text-xs text-gray-400 line-through">
//                               ₹{rowOldPrice.toLocaleString("en-IN")}
//                             </span>
//                           )}
//                           {unavailable && (
//                             <span className="text-xs font-semibold text-red-500">
//                               Out of stock
//                             </span>
//                           )}
//                         </div>
//                       </button>

//                       {quantity > 0 ? (
//                         <div className="flex h-9 w-[100px] shrink-0 items-center justify-between rounded-md bg-green-700 text-white shadow-sm">
//                           <button
//                             onClick={() => {
//                               row.onSelect();
//                               updateQuantity?.(rowKey, quantity - 1);
//                             }}
//                             className="flex h-full w-8 items-center justify-center hover:bg-black/10"
//                           >
//                             <Minus size={14} />
//                           </button>
//                           <span className="text-sm font-bold">{quantity}</span>
//                           <button
//                             onClick={() => {
//                               row.onSelect();
//                               addToCart?.(item, row.selection, 1);
//                             }}
//                             className="flex h-full w-8 items-center justify-center hover:bg-black/10"
//                           >
//                             <Plus size={14} />
//                           </button>
//                         </div>
//                       ) : (
//                         <button
//                           type="button"
//                           disabled={unavailable}
//                           onClick={() => {
//                             row.onSelect();
//                             addToCart?.(item, row.selection, 1);
//                           }}
//                           className="h-9 shrink-0 rounded-md bg-green-700 px-5 text-sm font-bold text-white shadow-sm disabled:bg-gray-300"
//                         >
//                           Add
//                         </button>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </motion.section>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default ProductCard;

import React, { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  ChevronUp,
  X,
  Check,
} from "lucide-react";
import NProgress from "nprogress";
import { AppContext } from "../../../../../../../Context/Global_Context";

// --- Helper Functions ---
const PLACEHOLDER = "/placeholder-image.png";

const getProductVariants = (item) => {
  switch (item?.productType) {
    case "Grocery":
      return item?.variants || [];
    case "Clothing":
      return item?.sizes || [];
    case "Footwear":
      return item?.footwearVariants || [];
    case "Electronics":
      return item?.electronicsVariants || [];
    default:
      return [];
  }
};

const getDiscount = (source = {}, fallback = {}) => {
  if (Number(source.discount) > 0) return Number(source.discount);
  const price = Number(source.price ?? fallback.price ?? 0);
  const offer = Number(source.offerPrice ?? fallback.offerPrice ?? 0);
  if (price > offer && offer > 0) {
    return Math.round(((price - offer) / price) * 100);
  }
  return 0;
};

const getImageList = (source, fallback) => {
  const readImages = (current = {}) => {
    if (current.ImageType === "Paste_Image_Address" && current.ImageAddress) {
      return (
        Array.isArray(current.ImageAddress)
          ? current.ImageAddress
          : [current.ImageAddress]
      )
        .map((image) => image?.url || image)
        .filter(Boolean);
    }
    if (Array.isArray(current.images) && current.images.length) {
      return current.images.map((image) => image?.url || image).filter(Boolean);
    }
    if (current.image?.url) return [current.image.url];
    if (Array.isArray(current.ImageAddress)) {
      return current.ImageAddress.map((image) => image?.url || image).filter(
        Boolean,
      );
    }
    if (typeof current.ImageAddress === "string") return [current.ImageAddress];
    return [];
  };

  const images = readImages(source);
  return images.length
    ? images
    : readImages(fallback).length
      ? readImages(fallback)
      : [PLACEHOLDER];
};

const findCategory = (categories = [], categoryId) => {
  for (const category of categories) {
    if (String(category?._id) === String(categoryId)) return category;
    if (category?.subCategories?.length) {
      const found = findCategory(category.subCategories, categoryId);
      if (found) return found;
    }
  }
  return null;
};

const makeVariantSelection = (item, variant, footwearSize) => {
  const type = item?.productType;
  const price = Number(variant?.offerPrice ?? variant?.price ?? 0);
  const originalPrice = Number(variant?.price ?? price);

  if (type === "Footwear") {
    const colorName = variant?.colorName || variant?.color || "";
    return {
      type: "Footwear",
      sizeId: footwearSize?._id,
      colorId: variant?._id,
      size: footwearSize?.size,
      colorName,
      colorCode: variant?.colorCode,
      label: `${footwearSize?.size || ""}${colorName ? ` / ${colorName}` : ""}`,
      price,
      originalPrice,
      offerPrice: variant?.offerPrice ?? null,
      discount: getDiscount(variant),
      stock: Number(variant?.stock ?? 0),
      sku: variant?.sku,
      gst: variant?.gst,
      ImageType: variant?.ImageType,
      ImageAddress: variant?.ImageAddress ?? [],
      images: variant?.images ?? [],
      deliveryType: variant?.deliveryType ?? "default",
      deliveryCharge:
        variant?.deliveryType === "custom"
          ? Number(variant?.deliveryCharge || 0)
          : 0,
      deliveryNote: variant?.deliveryNote ?? "",
    };
  }

  return {
    type,
    variantId: variant?._id,
    label: variant?.label || variant?.size || variant?.color || "Option",
    price,
    originalPrice,
    offerPrice: variant?.offerPrice ?? null,
    discount: getDiscount(variant),
    stock: Number(variant?.stock ?? 0),
    sku: variant?.sku,
    gst: variant?.gst,
    ImageType: variant?.ImageType,
    ImageAddress: variant?.ImageAddress ?? [],
    images: variant?.images ?? [],
    deliveryType: variant?.deliveryType ?? "default",
    deliveryCharge:
      variant?.deliveryType === "custom"
        ? Number(variant?.deliveryCharge || 0)
        : 0,
    deliveryNote: variant?.deliveryNote ?? "",
  };
};

// --- Main Component ---
const ProductCard = ({ Shop, item, Categories = [] }) => {
  const {
    addToCart,
    getItemQuantity,
    updateQuantity,
    buildCartKey,
    toggleWishlist,
    buildWishlistIdentity,
    wishlist = [],
    wishlistLoadingKey,
    setPageLoading,
  } = useContext(AppContext);

  const navigate = useNavigate();
  const productTheme = Shop?.theme?.productCard || {};
  const theme = {
    background: productTheme.background || "#ffffff",
    title: productTheme.titleColor || "#111827",
    price: productTheme.priceColor || "#047857",
    button: productTheme.buttonBackground || "#047857",
    buttonText: productTheme.buttonTextColor || "#ffffff",
    badge: productTheme.offerBadgeBackground || "#ef4444",
    badgeText: productTheme.offerBadgeText || "#ffffff",
    radius: `${productTheme.borderRadius ?? 16}px`,
  };

  const variants = useMemo(() => getProductVariants(item), [item]);
  const isGrocery = item?.productType === "Grocery" && variants.length > 0;
  const isClothing = item?.productType === "Clothing" && variants.length > 0;
  const isFootwear = item?.productType === "Footwear" && variants.length > 0;
  const isElectronics =
    item?.productType === "Electronics" && variants.length > 0;
  const hasVariants = isGrocery || isClothing || isFootwear || isElectronics;

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedFootwearSize, setSelectedFootwearSize] = useState(null);
  const [selectedFootwearColor, setSelectedFootwearColor] = useState(null);
  const [selectedElectronics, setSelectedElectronics] = useState(null);
  const [variantSheetOpen, setVariantSheetOpen] = useState(false);

  // Image hover cycling state
  const [isHovered, setIsHovered] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  useEffect(() => {
    setSelectedVariant(
      isGrocery
        ? variants.find((v) => Number(v.stock) > 0) || variants[0]
        : null,
    );
    setSelectedSize(
      isClothing
        ? variants.find((v) => Number(v.stock) > 0) || variants[0]
        : null,
    );
    setSelectedElectronics(
      isElectronics
        ? variants.find((v) => Number(v.stock) > 0) || variants[0]
        : null,
    );
    const firstSize = isFootwear
      ? variants.find((size) =>
          size.colors?.some((color) => Number(color.stock) > 0),
        ) || variants[0]
      : null;
    setSelectedFootwearSize(firstSize);
    setSelectedFootwearColor(
      firstSize?.colors?.find((color) => Number(color.stock) > 0) ||
        firstSize?.colors?.[0] ||
        null,
    );
    setVariantSheetOpen(false);
  }, [item?._id, isGrocery, isClothing, isElectronics, isFootwear, variants]);

  const activeSource = useMemo(() => {
    if (isFootwear)
      return selectedFootwearColor || selectedFootwearSize || item;
    if (isClothing) return selectedSize || item;
    if (isGrocery) return selectedVariant || item;
    if (isElectronics) return selectedElectronics || item;
    return item;
  }, [
    isFootwear,
    isClothing,
    isGrocery,
    isElectronics,
    selectedFootwearColor,
    selectedFootwearSize,
    selectedSize,
    selectedVariant,
    selectedElectronics,
    item,
  ]);

  const resolvedSelection = useMemo(() => {
    if (isFootwear && selectedFootwearSize && selectedFootwearColor)
      return makeVariantSelection(
        item,
        selectedFootwearColor,
        selectedFootwearSize,
      );
    if (isClothing && selectedSize)
      return makeVariantSelection(item, selectedSize);
    if (isGrocery && selectedVariant)
      return makeVariantSelection(item, selectedVariant);
    if (isElectronics && selectedElectronics)
      return makeVariantSelection(item, selectedElectronics);
    return null;
  }, [
    item,
    isFootwear,
    isClothing,
    isGrocery,
    isElectronics,
    selectedFootwearSize,
    selectedFootwearColor,
    selectedSize,
    selectedVariant,
    selectedElectronics,
  ]);

  const images = useMemo(
    () => getImageList(activeSource, item),
    [activeSource, item],
  );

  // Handle Image Hover Cycling
  useEffect(() => {
    let interval;
    if (isHovered && images.length > 1) {
      interval = setInterval(() => {
        setCurrentImgIndex((prev) => (prev + 1) % images.length);
      }, 1200);
    } else {
      setCurrentImgIndex(0);
    }
    return () => clearInterval(interval);
  }, [isHovered, images.length]);

  const image = images[currentImgIndex] || PLACEHOLDER;
  const displayPrice = Number(
    activeSource?.offerPrice ??
      activeSource?.price ??
      item?.offerPrice ??
      item?.price ??
      0,
  );
  const originalPrice = Number(
    activeSource?.price ?? item?.price ?? displayPrice,
  );
  const discount = getDiscount(activeSource, item);
  const stockValue = activeSource?.stock ?? item?.stock;
  const isOutOfStock =
    typeof stockValue === "number"
      ? stockValue <= 0
      : Boolean(activeSource?.outOfStock ?? item?.outOfStock ?? false);

  const selectedLabel = isFootwear
    ? [
        selectedFootwearSize?.size,
        selectedFootwearColor?.colorName || selectedFootwearColor?.color,
      ]
        .filter(Boolean)
        .join(" / ")
    : isClothing
      ? selectedSize?.size || selectedSize?.label || "Select size"
      : isGrocery
        ? selectedVariant?.label || selectedVariant?.size || "Select pack"
        : isElectronics
          ? selectedElectronics?.label ||
            selectedElectronics?.size ||
            "Select option"
          : item?.unit || item?.label || "1 pc";

  const cartKey = buildCartKey?.(item, resolvedSelection) || "";
  const cartQty = cartKey ? getItemQuantity?.(cartKey) || 0 : 0;
  const wishlistIdentity = buildWishlistIdentity?.(item, resolvedSelection);
  const isWishlisted = Boolean(
    wishlistIdentity &&
    (wishlistLoadingKey === wishlistIdentity.wishlistKey ||
      wishlist.some(
        (entry) => entry.wishlistKey === wishlistIdentity.wishlistKey,
      )),
  );

  const category = findCategory(
    Categories,
    item?.subCategory || item?.parentCategory,
  );
  const productUrl =
    category && item?.shopUsername && item?.slug
      ? `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`
      : null;

  const openProduct = () => {
    if (!productUrl || isOutOfStock) return;
    NProgress.start();
    setPageLoading?.(true);
    navigate(productUrl);
  };

  const handleAdd = (event) => {
    event.stopPropagation();
    if (isOutOfStock) return;
    if (hasVariants && !resolvedSelection) {
      setVariantSheetOpen(true);
      return;
    }
    addToCart?.(item, resolvedSelection, 1);
  };

  // Pre-calculate selected variant properties for the bottom sheet
  const activeSheetSelectionUnavailable = Number(resolvedSelection?.stock) <= 0;

  return (
    <>
      <article
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex h-full flex-col justify-between overflow-hidden border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gray-200 hover:shadow-xl"
        style={{
          borderRadius: theme.radius,
          backgroundColor: theme.background,
        }}
      >
        {/* Badges & Wishlist - Absolute Positioned */}
        <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between p-1">
          {discount > 0 ? (
            <span
              className="rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider shadow-sm"
              style={{ backgroundColor: theme.badge, color: theme.badgeText }}
            >
              -{discount}%
            </span>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist?.(item, resolvedSelection);
            }}
            className={`grid h-8 w-8 place-items-center rounded-full backdrop-blur-md transition-all ${isWishlisted ? "bg-rose-50" : "bg-white/80 hover:bg-white"}`}
          >
            <Heart
              size={20}
              fill={isWishlisted ? "#f43f5e" : "none"}
              className={isWishlisted ? "text-rose-500" : "text-gray-500"}
            />
          </button>
        </div>

        {/* Image Area - Responsive padding and clean background */}
        <button
          type="button"
          onClick={openProduct}
          className="relative flex aspect-[5/5] w-full items-center justify-center  p-0 bg-gray-50/50 outline-none sm:p-0 "
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={image} // Key forces re-render/animation on image change
              initial={{ opacity: 1, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.7, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              src={image}
              alt={item?.itemName || "Product"}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = PLACEHOLDER;
              }}
              className={`h-full  aspect-[5/5] p-2  w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105 ${isOutOfStock ? "opacity-40 grayscale" : ""}`}
            />
          </AnimatePresence>

          {/* Cycling Indicator Dots */}
          {images.length > 1 && (
            <div className="absolute bottom-3 flex gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {images.slice(0, 5).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1 rounded-full transition-all duration-300 ${idx === currentImgIndex ? "w-3 bg-gray-800" : "w-1 bg-gray-300"}`}
                />
              ))}
            </div>
          )}

          {isOutOfStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-[2px]">
              <span className="rounded-full bg-gray-900/80 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg">
                Sold Out
              </span>
            </div>
          )}
        </button>

        {/* Content Area */}
        <div className="flex flex-1 flex-col p-3 sm:p-4">
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              {category?.name || "Product"}
            </span>
          </div>

          <button
            type="button"
            onClick={openProduct}
            className="line-clamp-2 text-left text-sm font-semibold leading-tight text-gray-800 transition-colors hover:text-green-700"
            title={item?.itemName}
          >
            {item?.itemName || "Unnamed product"}
          </button>

          {/* Inline Variant Trigger */}
          {hasVariants ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setVariantSheetOpen(true);
              }}
              className="mt-2 flex w-fit items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-[11px] font-medium text-gray-600 transition-colors hover:border-gray-300 hover:bg-gray-100"
            >
              <span className="truncate max-w-[140px]">{selectedLabel}</span>
              <ChevronUp size={12} className="shrink-0 text-gray-400" />
            </button>
          ) : (
            <p className="mt-2 text-[11px] font-medium text-gray-500">
              {selectedLabel}
            </p>
          )}

          <div className="mt-auto pt-3">
            <div className="flex items-end gap-2">
              <span
                className="text-lg font-extrabold tracking-tight"
                style={{ color: theme.price }}
              >
                ₹{displayPrice.toLocaleString("en-IN")}
              </span>
              {originalPrice > displayPrice && (
                <span className="mb-0.5 text-xs font-medium text-gray-400 line-through">
                  ₹{originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Floating / Integrated Add Button */}
        <div className="px-3 pb-3 sm:px-4 sm:pb-4">
          <AnimatePresence mode="wait" initial={false}>
            {cartQty > 0 ? (
              <motion.div
                key="quantity"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex h-10 w-full items-center justify-between overflow-hidden rounded-full shadow-md"
                style={{
                  backgroundColor: theme.button,
                  color: theme.buttonText,
                }}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    updateQuantity?.(cartKey, cartQty - 1);
                  }}
                  className="flex h-full w-1/3 items-center justify-center transition-colors hover:bg-black/10 active:bg-black/20"
                >
                  <Minus size={18} />
                </button>
                <span className="w-1/3 text-center text-sm font-bold">
                  {cartQty}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isOutOfStock) updateQuantity?.(cartKey, cartQty + 1);
                  }}
                  className="flex h-full w-1/3 items-center justify-center transition-colors hover:bg-black/10 active:bg-black/20"
                >
                  <Plus size={18} />
                </button>
              </motion.div>
            ) : (
              <motion.button
                key="add"
                type="button"
                onClick={handleAdd}
                disabled={isOutOfStock}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-full text-sm font-bold shadow-sm transition-all hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
                style={{
                  backgroundColor: isOutOfStock ? "#e5e7eb" : theme.background,
                  color: isOutOfStock ? "#9ca3af" : theme.button,
                  border: `1.5px solid ${isOutOfStock ? "#e5e7eb" : theme.button}`,
                }}
              >
                <ShoppingBag size={16} /> Add to Cart
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </article>

      {/* Re-designed Master-Detail Variant Bottom Sheet */}
      <AnimatePresence>
        {variantSheetOpen && (
          <motion.div
            className="fixed inset-0 z-[1000] flex items-end justify-center bg-gray-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVariantSheetOpen(false)}
          >
            <motion.section
              role="dialog"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
            >
              {/* Sheet Header - Always shows the active selection's details */}
              <div className="flex items-start gap-4 border-b border-gray-100 p-5">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50 p-2">
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex-1 pt-1">
                  <h4 className="line-clamp-2 text-sm font-semibold text-gray-900">
                    {item?.itemName}
                  </h4>
                  <div className="mt-2 flex items-baseline gap-2">
                    <p className="text-xl font-black text-gray-900">
                      ₹{displayPrice.toLocaleString("en-IN")}
                    </p>
                    {originalPrice > displayPrice && (
                      <p className="text-sm font-medium text-gray-400 line-through">
                        ₹{originalPrice.toLocaleString("en-IN")}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setVariantSheetOpen(false)}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-gray-200"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Sheet Body - Visual Chip/Swatch Grid Selection */}
              <div className="flex-1 overflow-y-auto p-5">
                {isFootwear ? (
                  <div className="space-y-6">
                    {/* Sizes Selection */}
                    <div>
                      <h5 className="mb-3 text-sm font-bold text-gray-900">
                        Select Size
                      </h5>
                      <div className="flex flex-wrap gap-2.5">
                        {variants.map((size) => {
                          const isSelected =
                            String(selectedFootwearSize?._id) ===
                            String(size._id);
                          return (
                            <button
                              key={size._id}
                              onClick={() => {
                                setSelectedFootwearSize(size);
                                // Auto-select first available color of new size
                                const firstAvailable =
                                  size.colors?.find(
                                    (c) => Number(c.stock) > 0,
                                  ) || size.colors?.[0];
                                if (firstAvailable)
                                  setSelectedFootwearColor(firstAvailable);
                              }}
                              className={`min-w-[48px] rounded-lg border px-3 py-2 text-sm font-bold transition-all ${isSelected ? "border-gray-900 bg-gray-900 text-white" : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"}`}
                            >
                              {size.size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Colors Selection */}
                    {selectedFootwearSize?.colors?.length > 0 && (
                      <div>
                        <h5 className="mb-3 text-sm font-bold text-gray-900">
                          Select Colour
                        </h5>
                        <div className="flex flex-wrap gap-3">
                          {selectedFootwearSize.colors.map((color) => {
                            const isSelected =
                              String(selectedFootwearColor?._id) ===
                              String(color._id);
                            const outOfStock = Number(color.stock) <= 0;
                            return (
                              <button
                                key={color._id}
                                disabled={outOfStock}
                                onClick={() => setSelectedFootwearColor(color)}
                                title={color.colorName || color.color}
                                className={`relative grid h-10 w-10 place-items-center rounded-full border-2 transition-all ${isSelected ? "border-gray-900 scale-110" : "border-transparent hover:scale-105"} ${outOfStock ? "opacity-30 cursor-not-allowed" : ""}`}
                              >
                                <span
                                  className="absolute inset-1 rounded-full shadow-inner"
                                  style={{
                                    backgroundColor:
                                      color.colorCode || "#e5e7eb",
                                  }}
                                />
                                {isSelected && (
                                  <Check
                                    size={16}
                                    className="relative z-10 text-white drop-shadow-md mix-blend-difference"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  // Generic Options Grid (Grocery, Clothing, Electronics)
                  <div>
                    <h5 className="mb-3 text-sm font-bold text-gray-900">
                      Available Options
                    </h5>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {variants.map((variant) => {
                        let isSelected = false;
                        if (isGrocery)
                          isSelected =
                            String(selectedVariant?._id) ===
                            String(variant._id);
                        if (isClothing)
                          isSelected =
                            String(selectedSize?._id) === String(variant._id);
                        if (isElectronics)
                          isSelected =
                            String(selectedElectronics?._id) ===
                            String(variant._id);

                        const outOfStock = Number(variant.stock) <= 0;
                        const vPrice = Number(
                          variant.offerPrice ?? variant.price ?? 0,
                        );

                        return (
                          <button
                            key={variant._id}
                            disabled={outOfStock}
                            onClick={() => {
                              if (isGrocery) setSelectedVariant(variant);
                              if (isClothing) setSelectedSize(variant);
                              if (isElectronics)
                                setSelectedElectronics(variant);
                            }}
                            className={`flex flex-col items-center justify-center rounded-xl border p-3 text-center transition-all ${isSelected ? "border-green-600 bg-green-50 ring-1 ring-green-600" : "border-gray-200 bg-white hover:border-gray-300"} ${outOfStock ? "opacity-50 cursor-not-allowed bg-gray-50" : ""}`}
                          >
                            <span
                              className={`text-sm font-bold ${isSelected ? "text-green-800" : "text-gray-800"}`}
                            >
                              {variant.label || variant.size || variant.color}
                            </span>
                            <span
                              className={`mt-1 text-xs font-semibold ${isSelected ? "text-green-600" : "text-gray-500"}`}
                            >
                              ₹{vPrice.toLocaleString("en-IN")}
                            </span>
                            {outOfStock && (
                              <span className="mt-1 text-[10px] font-bold text-red-500 uppercase">
                                Out of stock
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Sheet Footer - Sticky Single Action Bar */}
              <div className="border-t border-gray-100 bg-white p-5 pb-6 sm:pb-5">
                {cartQty > 0 ? (
                  <div
                    className="flex h-12 w-full items-center justify-between overflow-hidden rounded-xl shadow-lg"
                    style={{
                      backgroundColor: theme.button,
                      color: theme.buttonText,
                    }}
                  >
                    <button
                      onClick={() => updateQuantity?.(cartKey, cartQty - 1)}
                      className="flex h-full w-1/4 items-center justify-center hover:bg-black/10"
                    >
                      <Minus size={20} />
                    </button>
                    <span className="text-base font-bold">
                      {cartQty} in Cart
                    </span>
                    <button
                      onClick={() => updateQuantity?.(cartKey, cartQty + 1)}
                      className="flex h-full w-1/4 items-center justify-center hover:bg-black/10"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                ) : (
                  <button
                    disabled={activeSheetSelectionUnavailable}
                    onClick={() => addToCart?.(item, resolvedSelection, 1)}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl text-base font-bold text-white shadow-lg transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
                    style={{
                      backgroundColor: activeSheetSelectionUnavailable
                        ? "#d1d5db"
                        : theme.button,
                    }}
                  >
                    {activeSheetSelectionUnavailable
                      ? "Out of Stock"
                      : "Add Selection to Cart"}
                  </button>
                )}
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProductCard;
