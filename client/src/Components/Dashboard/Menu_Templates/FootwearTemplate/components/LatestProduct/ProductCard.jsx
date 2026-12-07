// import React, { useContext, useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   Heart,
//   ShoppingBag,
//   Plus,
//   Minus,
//   ChevronUp,
//   X,
//   Check,
// } from "lucide-react";
// import NProgress from "nprogress";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import { createPortal } from "react-dom";
// // --- Helper Functions ---
// const PLACEHOLDER = "/placeholder-image.png";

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

// // --- Main Component ---
// const ProductCard = ({ Shop, item, Categories = [], visualTheme }) => {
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
//   const fashionTheme = visualTheme || {};
//   console.log(fashionTheme);
//   const theme = {
//     background:
//       fashionTheme.cardBackground || productTheme.background || "#ffffff",
//     imageBackground: fashionTheme.imageBackground || "#f1f6f0",
//     border: fashionTheme.border || productTheme.borderColor || "#dadada",
//     title: fashionTheme.title || productTheme.titleColor || "#172b22",
//     muted: fashionTheme.muted || productTheme.mutedColor || "#849188",
//     price: fashionTheme.price || productTheme.priceColor || "#064e3b",
//     button: fashionTheme.accent || productTheme.buttonBackground || "#065f46",
//     buttonHover: fashionTheme.accentHover || fashionTheme.accent || "#065f46",
//     buttonText:
//       fashionTheme.buttonText || productTheme.buttonTextColor || "#ffffff",
//     badge:
//       fashionTheme.badgeBackground ||
//       productTheme.offerBadgeBackground ||
//       "#b91c1c",
//     badgeText:
//       fashionTheme.badgeText || productTheme.offerBadgeText || "#ffffff",
//     accentSoft: fashionTheme.accentSoft || "#f4f8f3",
//     stockBackground: fashionTheme.stockBackground || "#e7f4e9",
//     stockText: fashionTheme.stockText || "#166534",
//     unavailableBackground: fashionTheme.unavailableBackground || "#e5e7eb",
//     unavailableText: fashionTheme.unavailableText || "#6b7280",
//     radius: `${fashionTheme.radius ?? productTheme.borderRadius ?? 16}px`,
//     shadow: fashionTheme.shadow || "0 2px 8px rgba(15,45,30,0.05)",
//     hoverShadow: fashionTheme.hoverShadow || "0 12px 28px rgba(15,45,30,0.10)",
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

//   // Image hover cycling state
//   const [isHovered, setIsHovered] = useState(false);
//   const [currentImgIndex, setCurrentImgIndex] = useState(0);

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

//   // Handle Image Hover Cycling
//   useEffect(() => {
//     let interval;
//     if (isHovered && images.length > 1) {
//       interval = setInterval(() => {
//         setCurrentImgIndex((prev) => (prev + 1) % images.length);
//       }, 1200);
//     } else {
//       setCurrentImgIndex(0);
//     }
//     return () => clearInterval(interval);
//   }, [isHovered, images.length]);

//   const image = images[currentImgIndex] || PLACEHOLDER;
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
//       ? selectedSize?.size || selectedSize?.label || "Select size"
//       : isGrocery
//         ? selectedVariant?.label || selectedVariant?.size || "Select pack"
//         : isElectronics
//           ? selectedElectronics?.label ||
//             selectedElectronics?.size ||
//             "Select option"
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

//   const handleAdd = (event) => {
//     event.stopPropagation();
//     if (isOutOfStock) return;
//     if (hasVariants && !resolvedSelection) {
//       setVariantSheetOpen(true);
//       return;
//     }
//     addToCart?.(item, resolvedSelection, 1);
//   };

//   // Pre-calculate selected variant properties for the bottom sheet
//   const activeSheetSelectionUnavailable = Number(resolvedSelection?.stock) <= 0;

//   return (
//     <>
//       <article
//         onMouseEnter={() => setIsHovered(true)}
//         onMouseLeave={() => setIsHovered(false)}
//         className="
//     group relative flex h-full min-w-0 flex-col
//     overflow-hidden rounded-2xl
//     border
//     transition-all duration-300
//     hover:-translate-y-1
//     my-2
//   "
//         style={{
//           borderRadius: theme.radius,
//           backgroundColor: theme.background,
//           borderColor: theme.border,
//           boxShadow: isHovered ? theme.hoverShadow : theme.shadow,
//         }}
//       >
//         {/* PRODUCT IMAGE */}
//         <div
//           className="relative overflow-hidden"
//           style={{ backgroundColor: theme.imageBackground }}
//         >
//           <button
//             type="button"
//             onClick={openProduct}
//             aria-label={`View ${item?.itemName || "product"}`}
//             className="
//         relative flex aspect-square w-full
//         items-center justify-center
//         overflow-hidden
//         p-2.5
//         sm:p-3
//       "
//           >
//             <AnimatePresence mode="wait">
//               <motion.img
//                 key={image}
//                 src={image}
//                 alt={item?.itemName || "Product"}
//                 loading="lazy"
//                 decoding="async"
//                 onError={(e) => {
//                   e.currentTarget.src = PLACEHOLDER;
//                 }}
//                 initial={{ opacity: 0, scale: 0.96 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.96 }}
//                 transition={{ duration: 0.22 }}
//                 className={`
//             h-full w-full object-contain
//             transition-transform duration-500
//             group-hover:scale-105
//             ${isOutOfStock ? "grayscale opacity-40" : ""}
//           `}
//               />
//             </AnimatePresence>

//             {/* OUT OF STOCK */}
//             {isOutOfStock && (
//               <span className="absolute inset-0 flex items-center justify-center bg-white/45">
//                 <span
//                   className="rounded-full px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-white shadow-md"
//                   style={{ backgroundColor: theme.title }}
//                 >
//                   Sold Out
//                 </span>
//               </span>
//             )}
//           </button>

//           {/* DISCOUNT BADGE */}
//           {discount > 0 && !isOutOfStock && (
//             <span
//               className="
//           absolute left-2 top-2 z-10
//           rounded-md px-2 py-1
//           text-[9px] font-extrabold
//           shadow-sm sm:text-[10px]
//         "
//               style={{
//                 backgroundColor: theme.badge,
//                 color: theme.badgeText,
//               }}
//             >
//               {discount}% OFF
//             </span>
//           )}

//           {/* WISHLIST */}
//           <button
//             type="button"
//             aria-label={
//               isWishlisted ? "Remove from wishlist" : "Add to wishlist"
//             }
//             onClick={(e) => {
//               e.stopPropagation();
//               toggleWishlist?.(item, resolvedSelection);
//             }}
//             style={{
//               borderColor: theme.border,
//               color: theme.muted,
//             }}
//             className="
//         absolute right-2 top-2 z-10
//         grid h-8 w-8 place-items-center
//         rounded-full
//         border
//         bg-white
//         shadow-sm
//         transition-all duration-200
//         hover:scale-105 hover:border-rose-200
//         hover:text-rose-600
//         active:scale-95
//       "
//           >
//             <Heart
//               size={15}
//               strokeWidth={2}
//               fill={isWishlisted ? theme.badge : "none"}
//               style={{ color: isWishlisted ? theme.badge : theme.muted }}
//             />
//           </button>

//           {/* IMAGE INDICATORS */}
//           {images.length > 1 && (
//             <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white/90 px-2 py-1 shadow-sm">
//               {images.slice(0, 5).map((_, idx) => (
//                 <span
//                   key={idx}
//                   className={`
//               h-1 rounded-full transition-all duration-300
//               ${
//                 idx === currentImgIndex
//                   ? "w-4 bg-[#064e3b]"
//                   : "w-1.5 bg-[#cbd5cf]"
//               }
//             `}
//                 />
//               ))}
//             </div>
//           )}
//         </div>

//         {/* PRODUCT DETAILS */}
//         <div className="flex flex-1 flex-col p-2.5 sm:p-2.5">
//           {/* CATEGORY + STOCK */}
//           <div className="mb-1 flex min-w-0 items-center justify-between gap-1">
//             <span
//               className="truncate text-[9px] font-extrabold uppercase tracking-[0.12em]"
//               style={{ color: theme.muted }}
//             >
//               {category?.categoryName ||
//                 category?.name ||
//                 item?.productType ||
//                 "Product"}
//             </span>

//             {stockValue != null && !isOutOfStock && (
//               <span
//                 className="shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-bold sm:text-[9px]"
//                 style={{
//                   backgroundColor: theme.stockBackground,
//                   color: theme.stockText,
//                 }}
//               >
//                 In stock
//               </span>
//             )}
//           </div>

//           {/* PRODUCT NAME */}
//           <button
//             type="button"
//             onClick={openProduct}
//             title={item?.itemName}
//             className="
//         line-clamp-2 min-h-[24px]
//         text-left
//         text-[12px] font-bold leading-[1.4]
//         transition-colors duration-200
//         sm:text-[13px]
//       "
//             style={{ color: theme.title }}
//           >
//             {item?.itemName || "Unnamed Product"}
//           </button>

//           {/* VARIANT / UNIT */}
//           <div className="mt-1 min-h-[25px] ">
//             {hasVariants ? (
//               <button
//                 type="button"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setVariantSheetOpen(true);
//                 }}
//                 className="
//             inline-flex max-w-full items-center gap-1.5
//             rounded-sm
//             border
//             px-2 py-1
//             text-[9px] font-bold
//             transition-colors
//             sm:text-[10px]
//           "
//                 style={{
//                   borderColor: theme.border,
//                   backgroundColor: theme.accentSoft,
//                   color: theme.button,
//                 }}
//               >
//                 <span className="max-w-[105px] truncate">{selectedLabel}</span>
//                 <ChevronUp size={11} className="shrink-0" />
//               </button>
//             ) : (
//               <span
//                 className="inline-flex rounded-md px-2 py-1 text-[9px] font-semibold sm:text-[10px]"
//                 style={{
//                   backgroundColor: theme.accentSoft,
//                   color: theme.muted,
//                 }}
//               >
//                 {selectedLabel}
//               </span>
//             )}
//           </div>

//           {/* PRICE */}
//           <div className="mt-auto flex min-w-0 items-baseline gap-1.5 pt-0 ">
//             <span
//               className="truncate text-[17px] font-black tracking-tight sm:text-[19px]"
//               style={{ color: theme.price }}
//             >
//               ₹{displayPrice.toLocaleString("en-IN")}
//             </span>

//             {originalPrice > displayPrice && (
//               <span
//                 className="truncate text-[10px] font-medium line-through sm:text-xs"
//                 style={{ color: theme.muted }}
//               >
//                 ₹{originalPrice.toLocaleString("en-IN")}
//               </span>
//             )}
//           </div>

//           {/* ADD TO CART / QUANTITY */}
//           <div className="mt-2.5">
//             <AnimatePresence mode="wait" initial={false}>
//               {cartQty > 0 ? (
//                 <motion.div
//                   key="quantity"
//                   initial={{ opacity: 0, scale: 0.96 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.96 }}
//                   className="
//               flex h-9 w-full items-center
//               justify-between overflow-hidden
//               rounded-lg
//               shadow-sm
//             "
//                   style={{
//                     backgroundColor: theme.button,
//                     color: theme.buttonText,
//                   }}
//                 >
//                   <button
//                     type="button"
//                     aria-label="Decrease quantity"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       updateQuantity?.(cartKey, cartQty - 1);
//                     }}
//                     className="grid h-full w-9 place-items-center transition hover:bg-black/15"
//                   >
//                     <Minus size={14} />
//                   </button>

//                   <span className="text-[11px] font-extrabold">
//                     {cartQty} in cart
//                   </span>

//                   <button
//                     type="button"
//                     aria-label="Increase quantity"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       if (!isOutOfStock) {
//                         updateQuantity?.(cartKey, cartQty + 1);
//                       }
//                     }}
//                     disabled={isOutOfStock}
//                     className="grid h-full w-9 place-items-center transition hover:bg-black/15 disabled:opacity-50"
//                   >
//                     <Plus size={14} />
//                   </button>
//                 </motion.div>
//               ) : (
//                 <motion.button
//                   key="add"
//                   type="button"
//                   onClick={handleAdd}
//                   disabled={isOutOfStock}
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="
//               flex h-9 w-full items-center
//               justify-center gap-1.5
//               rounded-sm
//               text-[10px] font-extrabold
//               text-white
//               shadow-sm
//               transition-all duration-200
//               hover:brightness-110
//               active:scale-[0.97]
//               disabled:cursor-not-allowed
//               disabled:bg-[#e5e7eb]
//               disabled:text-[#6b7280]
//               disabled:shadow-none
//               sm:text-xs
//             "
//                   style={{
//                     backgroundColor: isOutOfStock
//                       ? theme.unavailableBackground
//                       : theme.button,
//                     color: isOutOfStock
//                       ? theme.unavailableText
//                       : theme.buttonText,
//                   }}
//                 >
//                   <ShoppingBag size={14} />
//                   {isOutOfStock ? "Unavailable" : "Add to cart"}
//                 </motion.button>
//               )}
//             </AnimatePresence>
//           </div>
//         </div>
//       </article>

//       {/* PREMIUM COMPACT VARIANT SELECTOR */}
//       {createPortal(
//         <AnimatePresence>
//           {variantSheetOpen && (
//             <motion.div
//               className="
//         fixed inset-0 z-[99999]
//         flex items-end justify-center
//         bg-gray-950/55 p-0 backdrop-blur-[5px]
//         sm:items-center sm:p-4
//       "
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setVariantSheetOpen(false)}
//             >
//               <motion.section
//                 role="dialog"
//                 aria-modal="true"
//                 aria-label={`Choose options for ${item?.itemName}`}
//                 initial={{ opacity: 0, y: 35, scale: 0.97 }}
//                 animate={{ opacity: 1, y: 0, scale: 1 }}
//                 exit={{ opacity: 0, y: 25, scale: 0.98 }}
//                 transition={{ type: "spring", stiffness: 300, damping: 28 }}
//                 onClick={(e) => e.stopPropagation()}
//                 className="
//           flex max-h-[88dvh] w-full max-w-[470px]
//           flex-col overflow-hidden
//           rounded-t-[24px] border border-gray-100
//           bg-white shadow-2xl
//           sm:rounded-md
//         "
//               >
//                 {/* TOP HEADER */}
//                 <div className="relative border-b border-gray-100 px-4 pb-3 pt-4 sm:px-5">
//                   <div className="absolute left-1/2 top-2 h-1 w-9 -translate-x-1/2 rounded-full bg-gray-200 sm:hidden" />

//                   <div className="flex items-center gap-3 pt-2 sm:pt-0">
//                     {/* PRODUCT IMAGE */}
//                     <div
//                       className="
//               relative h-[68px] w-[68px] shrink-0
//               overflow-hidden rounded-xl
//               border p-1.5
//             "
//                       style={{
//                         borderColor: theme.border,
//                         backgroundColor: theme.imageBackground,
//                       }}
//                     >
//                       <img
//                         src={image}
//                         alt={item?.itemName || "Product"}
//                         className="h-full w-full object-contain"
//                       />

//                       {discount > 0 && (
//                         <span
//                           className="
//                     absolute bottom-0 left-0 right-0
//                     py-0.5 text-center text-[8px]
//                     font-extrabold
//                   "
//                           style={{
//                             backgroundColor: theme.badge,
//                             color: theme.badgeText,
//                           }}
//                         >
//                           {discount}% OFF
//                         </span>
//                       )}
//                     </div>

//                     {/* PRODUCT DETAILS */}
//                     <div className="min-w-0 flex-1">
//                       <span
//                         className="text-[9px] font-bold uppercase tracking-widest"
//                         style={{ color: theme.price }}
//                       >
//                         CHOOSE YOUR OPTION
//                       </span>

//                       <h3
//                         className="mt-1 line-clamp-2 text-sm font-extrabold leading-snug"
//                         style={{ color: theme.title }}
//                       >
//                         {item?.itemName}
//                       </h3>

//                       <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
//                         <span
//                           className="text-lg font-black tracking-tight"
//                           style={{ color: theme.price }}
//                         >
//                           ₹{displayPrice.toLocaleString("en-IN")}
//                         </span>

//                         {originalPrice > displayPrice && (
//                           <span
//                             className="text-xs font-medium line-through"
//                             style={{ color: theme.muted }}
//                           >
//                             ₹{originalPrice.toLocaleString("en-IN")}
//                           </span>
//                         )}
//                       </div>
//                     </div>

//                     {/* CLOSE */}
//                     <button
//                       type="button"
//                       aria-label="Close options"
//                       onClick={() => setVariantSheetOpen(false)}
//                       className="
//                 grid h-8 w-8 shrink-0 place-items-center
//                 rounded-full bg-gray-100 text-gray-500
//                 transition hover:bg-gray-200 hover:text-gray-900
//               "
//                     >
//                       <X size={16} />
//                     </button>
//                   </div>
//                 </div>

//                 {/* SELECTED OPTION SUMMARY */}
//                 <div
//                   className="flex items-center justify-between gap-2 px-4 py-2.5 sm:px-5"
//                   style={{ backgroundColor: theme.accentSoft }}
//                 >
//                   <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
//                     Selected
//                   </span>

//                   <span
//                     className="max-w-[70%] truncate text-xs font-bold"
//                     style={{ color: theme.price }}
//                   >
//                     {selectedLabel}
//                   </span>
//                 </div>

//                 {/* OPTIONS CONTENT */}
//                 <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5">
//                   {isFootwear ? (
//                     <div className="space-y-5">
//                       {/* FOOTWEAR SIZE */}
//                       <div>
//                         <div className="mb-3 flex items-center justify-between">
//                           <h4 className="text-xs font-extrabold text-gray-900">
//                             Select Size
//                           </h4>

//                           <span className="text-[10px] text-gray-400">
//                             {variants.length} sizes
//                           </span>
//                         </div>

//                         <div className="flex flex-wrap gap-2">
//                           {variants.map((size) => {
//                             const isSelected =
//                               String(selectedFootwearSize?._id) ===
//                               String(size._id);

//                             const available = size.colors?.some(
//                               (color) => Number(color.stock) > 0,
//                             );

//                             return (
//                               <button
//                                 key={size._id}
//                                 type="button"
//                                 disabled={!available}
//                                 onClick={() => {
//                                   setSelectedFootwearSize(size);

//                                   const firstAvailable =
//                                     size.colors?.find(
//                                       (color) => Number(color.stock) > 0,
//                                     ) || size.colors?.[0];

//                                   setSelectedFootwearColor(
//                                     firstAvailable || null,
//                                   );
//                                 }}
//                                 className={`
//                           relative min-w-[48px] rounded-lg
//                           border px-3 py-2.5
//                           text-xs font-bold transition-all
//                           ${
//                             isSelected
//                               ? "border-gray-900 bg-gray-900 text-white shadow-md"
//                               : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
//                           }
//                           ${!available ? "cursor-not-allowed opacity-35 line-through" : ""}
//                         `}
//                               >
//                                 {size.size}
//                               </button>
//                             );
//                           })}
//                         </div>
//                       </div>

//                       {/* FOOTWEAR COLOUR */}
//                       {selectedFootwearSize?.colors?.length > 0 && (
//                         <div>
//                           <div className="mb-3 flex items-center justify-between">
//                             <h4 className="text-xs font-extrabold text-gray-900">
//                               Select Colour
//                             </h4>

//                             <span className="text-[10px] text-gray-400">
//                               {selectedFootwearColor?.colorName ||
//                                 selectedFootwearColor?.color ||
//                                 "Choose colour"}
//                             </span>
//                           </div>

//                           <div className="flex flex-wrap gap-3">
//                             {selectedFootwearSize.colors.map((color) => {
//                               const isSelected =
//                                 String(selectedFootwearColor?._id) ===
//                                 String(color._id);

//                               const outOfStock = Number(color.stock) <= 0;

//                               return (
//                                 <button
//                                   key={color._id}
//                                   type="button"
//                                   disabled={outOfStock}
//                                   onClick={() =>
//                                     setSelectedFootwearColor(color)
//                                   }
//                                   title={color.colorName || color.color}
//                                   className={`
//                             relative grid h-10 w-10 place-items-center
//                             rounded-full border-2 transition-all
//                             ${
//                               isSelected
//                                 ? "border-gray-900 scale-110"
//                                 : "border-gray-200 hover:scale-105"
//                             }
//                             ${outOfStock ? "cursor-not-allowed opacity-30" : ""}
//                           `}
//                                 >
//                                   <span
//                                     className="absolute inset-1 rounded-full border border-black/5"
//                                     style={{
//                                       backgroundColor:
//                                         color.colorCode || "#e5e7eb",
//                                     }}
//                                   />

//                                   {isSelected && (
//                                     <Check
//                                       size={15}
//                                       className="relative z-10 text-white drop-shadow"
//                                     />
//                                   )}
//                                 </button>
//                               );
//                             })}
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <>
//                       {/* GENERIC VARIANTS */}
//                       <div className="mb-3 flex items-center justify-between">
//                         <h4 className="text-xs font-extrabold text-gray-900">
//                           Available Options
//                         </h4>

//                         <span className="text-[10px] text-gray-400">
//                           {variants.length} options
//                         </span>
//                       </div>

//                       <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
//                         {variants.map((variant) => {
//                           const isSelected =
//                             (isGrocery &&
//                               String(selectedVariant?._id) ===
//                                 String(variant._id)) ||
//                             (isClothing &&
//                               String(selectedSize?._id) ===
//                                 String(variant._id)) ||
//                             (isElectronics &&
//                               String(selectedElectronics?._id) ===
//                                 String(variant._id));

//                           const outOfStock = Number(variant.stock) <= 0;

//                           const vPrice = Number(
//                             variant.offerPrice ?? variant.price ?? 0,
//                           );

//                           const vOriginalPrice = Number(
//                             variant.price ?? vPrice,
//                           );

//                           return (
//                             <button
//                               key={variant._id}
//                               type="button"
//                               disabled={outOfStock}
//                               onClick={() => {
//                                 if (isGrocery) setSelectedVariant(variant);
//                                 if (isClothing) setSelectedSize(variant);
//                                 if (isElectronics)
//                                   setSelectedElectronics(variant);
//                               }}
//                               className={`
//                         relative flex min-h-[76px] flex-col
//                         items-start justify-center gap-1
//                         rounded-md border p-3 text-left
//                         transition-all duration-200
//                         ${
//                           isSelected
//                             ? "border-emerald-600 bg-emerald-50 shadow-sm ring-1 ring-emerald-600"
//                             : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
//                         }
//                         ${outOfStock ? "cursor-not-allowed opacity-40" : ""}
//                       `}
//                               style={{
//                                 borderColor: isSelected
//                                   ? theme.button
//                                   : theme.border,
//                                 backgroundColor: isSelected
//                                   ? theme.accentSoft
//                                   : "#ffffff",
//                                 boxShadow: isSelected
//                                   ? `0 0 0 1px ${theme.button}`
//                                   : undefined,
//                               }}
//                             >
//                               {isSelected && (
//                                 <span
//                                   className="
//                           absolute right-2 top-2
//                           grid h-4 w-4 place-items-center
//                           rounded-full text-white
//                         "
//                                   style={{ backgroundColor: theme.button }}
//                                 >
//                                   <Check size={10} />
//                                 </span>
//                               )}

//                               <span
//                                 className={`
//                         max-w-full truncate pr-4
//                         text-xs font-extrabold
//                         ${isSelected ? "" : "text-gray-800"}
//                       `}
//                               >
//                                 {variant.label || variant.size || variant.color}
//                               </span>

//                               <div className="flex flex-wrap items-baseline gap-1.5">
//                                 <span
//                                   className={`
//                           text-xs font-bold
//                           ${isSelected ? "" : "text-gray-600"}
//                         `}
//                                   style={{
//                                     color: isSelected
//                                       ? theme.price
//                                       : theme.muted,
//                                   }}
//                                 >
//                                   ₹{vPrice.toLocaleString("en-IN")}
//                                 </span>

//                                 {vOriginalPrice > vPrice && (
//                                   <span className="text-[9px] text-gray-400 line-through">
//                                     ₹{vOriginalPrice.toLocaleString("en-IN")}
//                                   </span>
//                                 )}
//                               </div>

//                               {outOfStock && (
//                                 <span className="text-[9px] font-bold uppercase text-rose-500">
//                                   Out of stock
//                                 </span>
//                               )}
//                             </button>
//                           );
//                         })}
//                       </div>
//                     </>
//                   )}
//                 </div>

//                 {/* STICKY CART FOOTER */}
//                 <div
//                   className="
//           border-t border-gray-100
//           bg-white px-4 pb-4 pt-3
//           sm:px-5 sm:pb-5
//         "
//                 >
//                   {cartQty > 0 ? (
//                     <div
//                       className="
//                 flex h-11 w-full items-center
//                 justify-between overflow-hidden
//                 rounded-xl shadow-sm
//               "
//                       style={{
//                         backgroundColor: theme.button,
//                         color: theme.buttonText,
//                       }}
//                     >
//                       <button
//                         type="button"
//                         aria-label="Decrease quantity"
//                         onClick={() => updateQuantity?.(cartKey, cartQty - 1)}
//                         className="grid h-full w-14 place-items-center transition hover:bg-black/10"
//                       >
//                         <Minus size={17} />
//                       </button>

//                       <div className="text-center">
//                         <p className="text-xs font-extrabold">
//                           {cartQty} in Cart
//                         </p>
//                       </div>

//                       <button
//                         type="button"
//                         aria-label="Increase quantity"
//                         onClick={() => {
//                           if (!activeSheetSelectionUnavailable) {
//                             updateQuantity?.(cartKey, cartQty + 1);
//                           }
//                         }}
//                         disabled={activeSheetSelectionUnavailable}
//                         className="grid h-full w-14 place-items-center transition hover:bg-black/10 disabled:opacity-40"
//                       >
//                         <Plus size={17} />
//                       </button>
//                     </div>
//                   ) : (
//                     <button
//                       type="button"
//                       disabled={activeSheetSelectionUnavailable}
//                       onClick={() => {
//                         if (!activeSheetSelectionUnavailable) {
//                           addToCart?.(item, resolvedSelection, 1);
//                         }
//                       }}
//                       className="
//                 flex h-11 w-full items-center
//                 justify-center gap-2 rounded-md
//                 text-xs font-extrabold text-white
//                 shadow-sm transition-all
//                 hover:brightness-95 active:scale-[0.98]
//                 disabled:cursor-not-allowed
//                 disabled:bg-gray-300
//               "
//                       style={{
//                         backgroundColor: activeSheetSelectionUnavailable
//                           ? theme.unavailableBackground
//                           : theme.button,
//                         color: activeSheetSelectionUnavailable
//                           ? theme.unavailableText
//                           : theme.buttonText,
//                       }}
//                     >
//                       <ShoppingBag size={16} />

//                       {activeSheetSelectionUnavailable
//                         ? "Option Unavailable"
//                         : "Add to Cart"}
//                     </button>
//                   )}

//                   <p className="mt-2 text-center text-[9px] text-gray-400">
//                     Select your preferred option before adding to cart
//                   </p>
//                 </div>
//               </motion.section>
//             </motion.div>
//           )}
//         </AnimatePresence>,
//         document.body,
//       )}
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
import { createPortal } from "react-dom";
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
const ProductCard = ({
  Shop,
  item,
  Categories = [],
  visualTheme,
  navbarStyling,
}) => {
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
  // Premium Women's Fashion palette. Explicit visualTheme values can override
  // these defaults; legacy green product-card settings are intentionally ignored.
  const suppliedTheme = visualTheme || navbarStyling?.productCardTheme || {};
  const theme = {
    background:
      suppliedTheme.cardBackground || suppliedTheme.background || "#FFFFFF",
    imageBackground: suppliedTheme.imageBackground || "#FBF5F3",
    border: suppliedTheme.border || suppliedTheme.borderColor || "#F0E3E1",
    title: suppliedTheme.title || suppliedTheme.titleColor || "#49343A",
    muted:
      suppliedTheme.muted ||
      suppliedTheme.text ||
      suppliedTheme.textColor ||
      "#8A7479",
    price: suppliedTheme.price || suppliedTheme.priceColor || "#702F40",
    button:
      suppliedTheme.accent ||
      suppliedTheme.button ||
      suppliedTheme.buttonBackground ||
      "#702F40",
    buttonHover:
      suppliedTheme.accentHover || suppliedTheme.buttonHover || "#542333",
    buttonText:
      suppliedTheme.buttonText || suppliedTheme.buttonTextColor || "#FFFFFF",
    badge: suppliedTheme.badgeBackground || suppliedTheme.badge || "#B76E79",
    badgeText: suppliedTheme.badgeText || "#FFFFFF",
    accentSoft: suppliedTheme.accentSoft || "#FFF1F2",
    stockBackground: suppliedTheme.stockBackground || "#FCEDEF",
    stockText: suppliedTheme.stockText || "#702F40",
    unavailableBackground: suppliedTheme.unavailableBackground || "#E9E2E3",
    unavailableText: suppliedTheme.unavailableText || "#8A7479",
    radius: `${suppliedTheme.radius ?? 18}px`,
    shadow: suppliedTheme.shadow || "0 4px 16px rgba(73,52,58,0.055)",
    hoverShadow: suppliedTheme.hoverShadow || "0 14px 34px rgba(73,52,58,0.12)",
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
        className="
    group relative flex h-full min-w-0 flex-col
    overflow-hidden rounded-2xl
    border
    transition-all duration-300
    hover:-translate-y-1
    "
        style={{
          borderRadius: theme.radius,
          backgroundColor: theme.background,
          borderColor: theme.border,
          boxShadow: isHovered ? theme.hoverShadow : theme.shadow,
        }}
      >
        {/* PRODUCT IMAGE */}
        <div
          className="relative overflow-hidden"
          style={{ backgroundColor: theme.imageBackground }}
        >
          <button
            type="button"
            onClick={openProduct}
            aria-label={`View ${item?.itemName || "product"}`}
            className="
        relative flex aspect-square w-full
        items-center justify-center
        overflow-hidden
        p-2.5
        sm:p-3
      "
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={image}
                src={image}
                alt={item?.itemName || "Product"}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.src = PLACEHOLDER;
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                className={`
            h-full w-full object-contain
            transition-transform duration-500
            group-hover:scale-105
            ${isOutOfStock ? "grayscale opacity-40" : ""}
          `}
              />
            </AnimatePresence>

            {/* OUT OF STOCK */}
            {isOutOfStock && (
              <span className="absolute inset-0 flex items-center justify-center bg-white/45">
                <span
                  className="rounded-full px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-white shadow-md"
                  style={{ backgroundColor: theme.title }}
                >
                  Sold Out
                </span>
              </span>
            )}
          </button>

          {/* DISCOUNT BADGE */}
          {discount > 0 && !isOutOfStock && (
            <span
              className="
          absolute left-2 top-2 z-10
          rounded-md px-2 py-1
          text-[9px] font-extrabold
          shadow-sm sm:text-[10px]
        "
              style={{
                backgroundColor: theme.badge,
                color: theme.badgeText,
              }}
            >
              {discount}% OFF
            </span>
          )}

          {/* WISHLIST */}
          <button
            type="button"
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist?.(item, resolvedSelection);
            }}
            style={{
              borderColor: theme.border,
              color: theme.muted,
            }}
            className="
        absolute right-2 top-2 z-10
        grid h-8 w-8 place-items-center
        rounded-full
        border
        bg-white
        shadow-sm
        transition-all duration-200
        hover:scale-105 hover:border-[#D9AEB5]
        hover:text-[#702F40]
        active:scale-95
      "
          >
            <Heart
              size={15}
              strokeWidth={2}
              fill={isWishlisted ? theme.badge : "none"}
              style={{ color: isWishlisted ? theme.badge : theme.muted }}
            />
          </button>

          {/* IMAGE INDICATORS */}
          {images.length > 1 && (
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white/90 px-2 py-1 shadow-sm">
              {images.slice(0, 5).map((_, idx) => (
                <span
                  key={idx}
                  className={`
              h-1 rounded-full transition-all duration-300
              ${
                idx === currentImgIndex
                  ? "w-4 bg-[#702F40]"
                  : "w-1.5 bg-[#D9B9BE]"
              }
            `}
                />
              ))}
            </div>
          )}
        </div>

        {/* PRODUCT DETAILS */}
        <div className="flex flex-1 flex-col p-2.5 sm:p-2.5">
          {/* CATEGORY + STOCK */}
          <div className="mb-1 flex min-w-0 items-center justify-between gap-1">
            <span
              className="truncate text-[9px] font-extrabold uppercase tracking-[0.12em]"
              style={{ color: theme.muted }}
            >
              {category?.categoryName ||
                category?.name ||
                item?.productType ||
                "Product"}
            </span>

            {stockValue != null && !isOutOfStock && (
              <span
                className="shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-bold sm:text-[9px]"
                style={{
                  backgroundColor: theme.stockBackground,
                  color: theme.stockText,
                }}
              >
                In stock
              </span>
            )}
          </div>

          {/* PRODUCT NAME */}
          <button
            type="button"
            onClick={openProduct}
            title={item?.itemName}
            className="
        line-clamp-2 min-h-[24px]
        text-left
        text-[12px] font-bold leading-[1.4]
        transition-colors duration-200
        sm:text-[13px]
      "
            style={{ color: theme.title }}
          >
            {item?.itemName || "Unnamed Product"}
          </button>

          {/* VARIANT / UNIT */}
          <div className="mt-1 min-h-[25px] ">
            {hasVariants ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setVariantSheetOpen(true);
                }}
                className="
            inline-flex max-w-full items-center gap-1.5
            rounded-sm
            border
            px-2 py-1
            text-[9px] font-bold
            transition-colors
            sm:text-[10px]
          "
                style={{
                  borderColor: theme.border,
                  backgroundColor: theme.accentSoft,
                  color: theme.button,
                }}
              >
                <span className="max-w-[105px] truncate">{selectedLabel}</span>
                <ChevronUp size={11} className="shrink-0" />
              </button>
            ) : (
              <span
                className="inline-flex rounded-md px-2 py-1 text-[9px] font-semibold sm:text-[10px]"
                style={{
                  backgroundColor: theme.accentSoft,
                  color: theme.muted,
                }}
              >
                {selectedLabel}
              </span>
            )}
          </div>

          {/* PRICE */}
          <div className="mt-auto flex min-w-0 items-baseline gap-1.5 pt-0 ">
            <span
              className="truncate text-[17px] font-black tracking-tight sm:text-[19px]"
              style={{ color: theme.price }}
            >
              ₹{displayPrice.toLocaleString("en-IN")}
            </span>

            {originalPrice > displayPrice && (
              <span
                className="truncate text-[10px] font-medium line-through sm:text-xs"
                style={{ color: theme.muted }}
              >
                ₹{originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          {/* ADD TO CART / QUANTITY */}
          <div className="mt-2.5">
            <AnimatePresence mode="wait" initial={false}>
              {cartQty > 0 ? (
                <motion.div
                  key="quantity"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="
              flex h-9 w-full items-center
              justify-between overflow-hidden
              rounded-lg
              shadow-sm
            "
                  style={{
                    backgroundColor: theme.button,
                    color: theme.buttonText,
                  }}
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateQuantity?.(cartKey, cartQty - 1);
                    }}
                    className="grid h-full w-9 place-items-center transition hover:bg-black/15"
                  >
                    <Minus size={14} />
                  </button>

                  <span className="text-[11px] font-extrabold">
                    {cartQty} in cart
                  </span>

                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!isOutOfStock) {
                        updateQuantity?.(cartKey, cartQty + 1);
                      }
                    }}
                    disabled={isOutOfStock}
                    className="grid h-full w-9 place-items-center transition hover:bg-black/15 disabled:opacity-50"
                  >
                    <Plus size={14} />
                  </button>
                </motion.div>
              ) : (
                <motion.button
                  key="add"
                  type="button"
                  onClick={handleAdd}
                  disabled={isOutOfStock}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="
              flex h-9 w-full items-center
              justify-center gap-1.5
              rounded-sm
              text-[10px] font-extrabold
              text-white
              shadow-sm
              transition-all duration-200
              hover:brightness-95
              active:scale-[0.97]
              disabled:cursor-not-allowed
              disabled:bg-[#e5e7eb]
              disabled:text-[#6b7280]
              disabled:shadow-none
              sm:text-xs
            "
                  style={{
                    backgroundColor: isOutOfStock
                      ? theme.unavailableBackground
                      : theme.button,
                    color: isOutOfStock
                      ? theme.unavailableText
                      : theme.buttonText,
                  }}
                >
                  <ShoppingBag size={14} />
                  {isOutOfStock ? "Unavailable" : "Add to cart"}
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </article>

      {/* PREMIUM COMPACT VARIANT SELECTOR */}
      {createPortal(
        <AnimatePresence>
          {variantSheetOpen && (
            <motion.div
              className="
        fixed inset-0 z-[99999]
        flex items-end justify-center
        bg-[#49343A]/55 p-0 backdrop-blur-[5px]
        sm:items-center sm:p-4
      "
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setVariantSheetOpen(false)}
            >
              <motion.section
                role="dialog"
                aria-modal="true"
                aria-label={`Choose options for ${item?.itemName}`}
                initial={{ opacity: 0, y: 35, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 25, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
                className="
          flex max-h-[88dvh] w-full max-w-[470px]
          flex-col overflow-hidden
          rounded-t-[24px] border border-[#F0E3E1]
          bg-[#FFFCFB] shadow-[0_24px_80px_rgba(73,52,58,0.22)]
          sm:rounded-md
        "
              >
                {/* TOP HEADER */}
                <div className="relative border-b border-[#F0E3E1] px-4 pb-3 pt-4 sm:px-5">
                  <div className="absolute left-1/2 top-2 h-1 w-9 -translate-x-1/2 rounded-full bg-gray-200 sm:hidden" />

                  <div className="flex items-center gap-3 pt-2 sm:pt-0">
                    {/* PRODUCT IMAGE */}
                    <div
                      className="
              relative h-[68px] w-[68px] shrink-0
              overflow-hidden rounded-xl
              border p-1.5
            "
                      style={{
                        borderColor: theme.border,
                        backgroundColor: theme.imageBackground,
                      }}
                    >
                      <img
                        src={image}
                        alt={item?.itemName || "Product"}
                        className="h-full w-full object-contain"
                      />

                      {discount > 0 && (
                        <span
                          className="
                    absolute bottom-0 left-0 right-0
                    py-0.5 text-center text-[8px]
                    font-extrabold
                  "
                          style={{
                            backgroundColor: theme.badge,
                            color: theme.badgeText,
                          }}
                        >
                          {discount}% OFF
                        </span>
                      )}
                    </div>

                    {/* PRODUCT DETAILS */}
                    <div className="min-w-0 flex-1">
                      <span
                        className="text-[9px] font-bold uppercase tracking-widest"
                        style={{ color: theme.price }}
                      >
                        CHOOSE YOUR OPTION
                      </span>

                      <h3
                        className="mt-1 line-clamp-2 text-sm font-extrabold leading-snug"
                        style={{ color: theme.title }}
                      >
                        {item?.itemName}
                      </h3>

                      <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                        <span
                          className="text-lg font-black tracking-tight"
                          style={{ color: theme.price }}
                        >
                          ₹{displayPrice.toLocaleString("en-IN")}
                        </span>

                        {originalPrice > displayPrice && (
                          <span
                            className="text-xs font-medium line-through"
                            style={{ color: theme.muted }}
                          >
                            ₹{originalPrice.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* CLOSE */}
                    <button
                      type="button"
                      aria-label="Close options"
                      onClick={() => setVariantSheetOpen(false)}
                      className="
                grid h-8 w-8 shrink-0 place-items-center
                rounded-full bg-[#FFF1F2] text-[#8A7479]
                transition hover:bg-[#FCEDEF] hover:text-[#542333]
              "
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>

                {/* SELECTED OPTION SUMMARY */}
                <div
                  className="flex items-center justify-between gap-2 px-4 py-2.5 sm:px-5"
                  style={{ backgroundColor: theme.accentSoft }}
                >
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8A7479]">
                    Selected
                  </span>

                  <span
                    className="max-w-[70%] truncate text-xs font-bold"
                    style={{ color: theme.price }}
                  >
                    {selectedLabel}
                  </span>
                </div>

                {/* OPTIONS CONTENT */}
                <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5">
                  {isFootwear ? (
                    <div className="space-y-5">
                      {/* FOOTWEAR SIZE */}
                      <div>
                        <div className="mb-3 flex items-center justify-between">
                          <h4 className="text-xs font-extrabold text-[#49343A]">
                            Select Size
                          </h4>

                          <span className="text-[10px] text-[#A58B90]">
                            {variants.length} sizes
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {variants.map((size) => {
                            const isSelected =
                              String(selectedFootwearSize?._id) ===
                              String(size._id);

                            const available = size.colors?.some(
                              (color) => Number(color.stock) > 0,
                            );

                            return (
                              <button
                                key={size._id}
                                type="button"
                                disabled={!available}
                                onClick={() => {
                                  setSelectedFootwearSize(size);

                                  const firstAvailable =
                                    size.colors?.find(
                                      (color) => Number(color.stock) > 0,
                                    ) || size.colors?.[0];

                                  setSelectedFootwearColor(
                                    firstAvailable || null,
                                  );
                                }}
                                className={`
                          relative min-w-[48px] rounded-lg
                          border px-3 py-2.5
                          text-xs font-bold transition-all
                          ${
                            isSelected
                              ? "border-[#702F40] bg-[#702F40] text-white shadow-md"
                              : "border-[#F0E3E1] bg-white text-[#49343A] hover:border-[#B76E79]"
                          }
                          ${!available ? "cursor-not-allowed opacity-35 line-through" : ""}
                        `}
                              >
                                {size.size}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* FOOTWEAR COLOUR */}
                      {selectedFootwearSize?.colors?.length > 0 && (
                        <div>
                          <div className="mb-3 flex items-center justify-between">
                            <h4 className="text-xs font-extrabold text-[#49343A]">
                              Select Colour
                            </h4>

                            <span className="text-[10px] text-[#A58B90]">
                              {selectedFootwearColor?.colorName ||
                                selectedFootwearColor?.color ||
                                "Choose colour"}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-3">
                            {selectedFootwearSize.colors.map((color) => {
                              const isSelected =
                                String(selectedFootwearColor?._id) ===
                                String(color._id);

                              const outOfStock = Number(color.stock) <= 0;

                              return (
                                <button
                                  key={color._id}
                                  type="button"
                                  disabled={outOfStock}
                                  onClick={() =>
                                    setSelectedFootwearColor(color)
                                  }
                                  title={color.colorName || color.color}
                                  className={`
                            relative grid h-10 w-10 place-items-center
                            rounded-full border-2 transition-all
                            ${
                              isSelected
                                ? "border-[#702F40] scale-110"
                                : "border-[#E8D9D7] hover:scale-105"
                            }
                            ${outOfStock ? "cursor-not-allowed opacity-30" : ""}
                          `}
                                >
                                  <span
                                    className="absolute inset-1 rounded-full border border-black/5"
                                    style={{
                                      backgroundColor:
                                        color.colorCode || "#e5e7eb",
                                    }}
                                  />

                                  {isSelected && (
                                    <Check
                                      size={15}
                                      className="relative z-10 text-white drop-shadow"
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
                    <>
                      {/* GENERIC VARIANTS */}
                      <div className="mb-3 flex items-center justify-between">
                        <h4 className="text-xs font-extrabold text-[#49343A]">
                          Available Options
                        </h4>

                        <span className="text-[10px] text-[#A58B90]">
                          {variants.length} options
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {variants.map((variant) => {
                          const isSelected =
                            (isGrocery &&
                              String(selectedVariant?._id) ===
                                String(variant._id)) ||
                            (isClothing &&
                              String(selectedSize?._id) ===
                                String(variant._id)) ||
                            (isElectronics &&
                              String(selectedElectronics?._id) ===
                                String(variant._id));

                          const outOfStock = Number(variant.stock) <= 0;

                          const vPrice = Number(
                            variant.offerPrice ?? variant.price ?? 0,
                          );

                          const vOriginalPrice = Number(
                            variant.price ?? vPrice,
                          );

                          return (
                            <button
                              key={variant._id}
                              type="button"
                              disabled={outOfStock}
                              onClick={() => {
                                if (isGrocery) setSelectedVariant(variant);
                                if (isClothing) setSelectedSize(variant);
                                if (isElectronics)
                                  setSelectedElectronics(variant);
                              }}
                              className={`
                        relative flex min-h-[76px] flex-col
                        items-start justify-center gap-1
                        rounded-md border p-3 text-left
                        transition-all duration-200
                        ${isSelected ? "shadow-sm" : "hover:bg-[#FFFCFB]"}
                        ${outOfStock ? "cursor-not-allowed opacity-40" : ""}
                      `}
                              style={{
                                borderColor: isSelected
                                  ? theme.button
                                  : theme.border,
                                backgroundColor: isSelected
                                  ? theme.accentSoft
                                  : "#ffffff",
                                boxShadow: isSelected
                                  ? `0 0 0 1px ${theme.button}`
                                  : undefined,
                              }}
                            >
                              {isSelected && (
                                <span
                                  className="
                          absolute right-2 top-2
                          grid h-4 w-4 place-items-center
                          rounded-full text-white
                        "
                                  style={{ backgroundColor: theme.button }}
                                >
                                  <Check size={10} />
                                </span>
                              )}

                              <span
                                className={`
                        max-w-full truncate pr-4
                        text-xs font-extrabold
                        ${isSelected ? "" : "text-[#49343A]"}
                      `}
                              >
                                {variant.label || variant.size || variant.color}
                              </span>

                              <div className="flex flex-wrap items-baseline gap-1.5">
                                <span
                                  className={`
                          text-xs font-bold
                          ${isSelected ? "" : "text-[#8A7479]"}
                        `}
                                  style={{
                                    color: isSelected
                                      ? theme.price
                                      : theme.muted,
                                  }}
                                >
                                  ₹{vPrice.toLocaleString("en-IN")}
                                </span>

                                {vOriginalPrice > vPrice && (
                                  <span className="text-[9px] text-[#A58B90] line-through">
                                    ₹{vOriginalPrice.toLocaleString("en-IN")}
                                  </span>
                                )}
                              </div>

                              {outOfStock && (
                                <span className="text-[9px] font-bold uppercase text-[#B76E79]">
                                  Out of stock
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>

                {/* STICKY CART FOOTER */}
                <div
                  className="
          border-t border-[#F0E3E1]
          bg-[#FFFCFB] px-4 pb-4 pt-3
          sm:px-5 sm:pb-5
        "
                >
                  {cartQty > 0 ? (
                    <div
                      className="
                flex h-11 w-full items-center
                justify-between overflow-hidden
                rounded-xl shadow-sm
              "
                      style={{
                        backgroundColor: theme.button,
                        color: theme.buttonText,
                      }}
                    >
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => updateQuantity?.(cartKey, cartQty - 1)}
                        className="grid h-full w-14 place-items-center transition hover:bg-black/10"
                      >
                        <Minus size={17} />
                      </button>

                      <div className="text-center">
                        <p className="text-xs font-extrabold">
                          {cartQty} in Cart
                        </p>
                      </div>

                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => {
                          if (!activeSheetSelectionUnavailable) {
                            updateQuantity?.(cartKey, cartQty + 1);
                          }
                        }}
                        disabled={activeSheetSelectionUnavailable}
                        className="grid h-full w-14 place-items-center transition hover:bg-black/10 disabled:opacity-40"
                      >
                        <Plus size={17} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={activeSheetSelectionUnavailable}
                      onClick={() => {
                        if (!activeSheetSelectionUnavailable) {
                          addToCart?.(item, resolvedSelection, 1);
                        }
                      }}
                      className="
                flex h-11 w-full items-center
                justify-center gap-2 rounded-md
                text-xs font-extrabold text-white
                shadow-sm transition-all
                hover:brightness-95 active:scale-[0.98]
                disabled:cursor-not-allowed
                disabled:bg-gray-300
              "
                      style={{
                        backgroundColor: activeSheetSelectionUnavailable
                          ? theme.unavailableBackground
                          : theme.button,
                        color: activeSheetSelectionUnavailable
                          ? theme.unavailableText
                          : theme.buttonText,
                      }}
                    >
                      <ShoppingBag size={16} />

                      {activeSheetSelectionUnavailable
                        ? "Option Unavailable"
                        : "Add to Cart"}
                    </button>
                  )}

                  <p className="mt-2 text-center text-[9px] text-[#A58B90]">
                    Select your preferred option before adding to cart
                  </p>
                </div>
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
};

export default ProductCard;
