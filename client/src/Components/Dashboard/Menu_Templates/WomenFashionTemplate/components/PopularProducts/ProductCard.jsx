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
//   ChevronDown,
//   Package,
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
//     title: productTheme.titleColor || "#111827",
//     price: productTheme.priceColor || "#047857",
//     button: productTheme.buttonBackground || "#047857",
//     buttonText: productTheme.buttonTextColor || "#ffffff",
//     badge: productTheme.offerBadgeBackground || "#ef4444",
//     badgeText: productTheme.offerBadgeText || "#ffffff",
//     radius: `${productTheme.borderRadius ?? 16}px`,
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
//     overflow-hidden rounded-md
//     border border-gray-100 bg-white
//     shadow-[0_2px_10px_rgba(0,0,0,0.035)]
//     transition-all duration-300
//    hover:border-gray-200
//     hover:shadow-[0_12px_28px_rgba(0,0,0,0.09)]
//   "
//         style={{
//           borderRadius: theme.radius,
//           backgroundColor: theme.background,
//         }}
//       >
//         {/* PRODUCT IMAGE */}
//         <div className="relative overflow-hidden bg-[#f8f9fa]">
//           <button
//             type="button"
//             onClick={openProduct}
//             aria-label={`View ${item?.itemName || "product"}`}
//             className="
//         relative flex aspect-square w-full
//         items-center justify-center overflow-hidden
//         p-3 sm:p-4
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
//                 initial={{ opacity: 0.5, scale: 0.96 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0.5, scale: 0.96 }}
//                 transition={{ duration: 0.25 }}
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
//               <span
//                 className="
//           absolute inset-0 flex items-center justify-center
//           bg-white/40 backdrop-blur-[1px]
//         "
//               >
//                 <span
//                   className="
//             rounded-full bg-gray-900/85
//             px-3 py-1.5 text-[10px]
//             font-bold uppercase tracking-wider text-white
//           "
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
//           rounded-sm px-2 py-1
//           text-[9px] font-bold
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
//             className="
//         absolute right-2 top-2 z-10
//         grid h-8 w-8 place-items-center
//         rounded-full border border-gray-100
//         bg-white/90 text-gray-500 shadow-sm
//         backdrop-blur transition-all
//         hover:scale-110 hover:text-rose-500
//       "
//           >
//             <Heart
//               size={16}
//               fill={isWishlisted ? "#f43f5e" : "none"}
//               className={isWishlisted ? "text-rose-500" : ""}
//             />
//           </button>

//           {/* IMAGE INDICATORS */}
//           {images.length > 1 && (
//             <div
//               className="
//         absolute bottom-2 left-1/2
//         flex -translate-x-1/2 gap-1
//       "
//             >
//               {images.slice(0, 5).map((_, idx) => (
//                 <span
//                   key={idx}
//                   className={`
//               h-1 rounded-full transition-all
//               ${
//                 idx === currentImgIndex
//                   ? "w-4 bg-gray-800"
//                   : "w-1.5 bg-gray-300"
//               }
//             `}
//                 />
//               ))}
//             </div>
//           )}
//         </div>

//         {/* PRODUCT INFORMATION */}
//         <div className="flex flex-1 flex-col p-2.5 sm:p-3">
//           {/* CATEGORY */}
//           <div className="mb-1 flex items-center justify-between gap-1">
//             <span
//               className="
//         truncate text-[9px] font-bold
//         uppercase tracking-wider text-gray-500
//       "
//             >
//               {category?.categoryName ||
//                 category?.name ||
//                 item?.productType ||
//                 "Product"}
//             </span>

//             {stockValue != null && !isOutOfStock && (
//               <span className="shrink-0 text-[9px] font-semibold text-emerald-600">
//                 In Stock
//               </span>
//             )}
//           </div>

//           {/* PRODUCT NAME */}
//           <button
//             type="button"
//             onClick={openProduct}
//             title={item?.itemName}
//             className="
//         line-clamp-2 min-h-[34px] text-left
//         text-[12px] font-bold leading-[1.4]
//         text-gray-800 transition-colors
//         hover:text-green-700 sm:text-[13px]
//       "
//           >
//             {item?.itemName || "Unnamed Product"}
//           </button>

//           {/* VARIANT / UNIT — COMPACT RESPONSIVE */}
//           <div className="mt-1 min-h-[30px]">
//             {hasVariants && variants.length > 1 ? (
//               <button
//                 type="button"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setVariantSheetOpen(true);
//                 }}
//                 aria-label={`Change option, currently ${selectedLabel}`}
//                 className="
//         flex w-full min-w-0 items-center justify-between
//         gap-1.5 rounded-lg border
//         px-2 py-1.5
//         transition-all duration-200
//         hover:shadow-sm active:scale-[0.98]
//         sm:gap-2 sm:px-2.5 sm:py-2
//       "
//                 style={{
//                   backgroundColor: `${theme.button}08`,
//                   borderColor: `${theme.button}30`,
//                 }}
//               >
//                 {/* Selected variant */}
//                 <span className="flex min-w-0 flex-1 items-center gap-1.5">
//                   <span
//                     className="
//             grid h-5 w-5 shrink-0 place-items-center
//             rounded-md sm:h-6 sm:w-6
//           "
//                     style={{
//                       backgroundColor: `${theme.button}15`,
//                       color: theme.button,
//                     }}
//                   >
//                     <Package size={12} />
//                   </span>

//                   <span className="min-w-0 flex-1 text-left">
//                     <span
//                       className="
//               block truncate text-[10px]
//               font-bold leading-tight
//               text-gray-700 sm:text-[11px]
//             "
//                     >
//                       {selectedLabel}
//                     </span>
//                     <span className="hidden text-[8px] font-semibold uppercase tracking-wider text-gray-400 sm:block">
//                       Selected option
//                     </span>
//                   </span>
//                 </span>

//                 {/* Change action */}
//                 <span
//                   className="
//           flex shrink-0 items-center gap-0.5
//           rounded-sm px-1.5 py-1
//           text-[9px] font-bold
//           sm:gap-1 sm:px-2
//         "
//                   style={{
//                     backgroundColor: theme.button,
//                     color: theme.buttonText,
//                   }}
//                 >
//                   <span className="hidden sm:inline">Change</span>
//                   <span className="sm:hidden">Edit</span>
//                   <ChevronDown size={11} />
//                 </span>
//               </button>
//             ) : (
//               /* Single variant / no variants */
//               <div
//                 aria-disabled="true"
//                 className="
//         flex w-full min-w-0 items-center gap-1.5
//         rounded-lg border border-gray-100
//         bg-gray-50 px-2 py-1.5
//         sm:gap-2 sm:py-2
//       "
//               >
//                 <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-gray-200 text-gray-500 sm:h-6 sm:w-6">
//                   <Package size={12} />
//                 </span>

//                 <span className="min-w-0 flex-1">
//                   <span className="block truncate text-[10px] font-semibold leading-tight text-gray-600 sm:text-[11px]">
//                     {selectedLabel}
//                   </span>
//                   <span className="hidden text-[8px] font-bold uppercase tracking-wider text-gray-400 sm:block">
//                     {hasVariants ? "Available option" : "Product unit"}
//                   </span>
//                 </span>
//               </div>
//             )}
//           </div>

//           {/* PRICE */}
//           <div className="mt-auto flex min-w-0 items-center gap-1.5 pt-2">
//             <span
//               className="truncate text-xl font-bold tracking-tight sm:text-2xl"
//               style={{ color: theme.price }}
//             >
//               ₹{displayPrice.toLocaleString("en-IN")}
//             </span>

//             {originalPrice > displayPrice && (
//               <span className="truncate text-md font-medium text-gray-400 line-through sm:text-lg">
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
//                   initial={{ opacity: 0, scale: 0.95 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.95 }}
//                   className="
//               flex h-9 w-full items-center
//               justify-between overflow-hidden
//               rounded-sm shadow-sm font-bold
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
//                     className="
//                 grid h-full w-10 place-items-center
//                 transition hover:bg-black/10
//               "
//                   >
//                     <Minus size={15} />
//                   </button>

//                   <span className="text-xs font-bold">{cartQty} in cart</span>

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
//                     className="
//                 grid h-full w-10 place-items-center
//                 transition hover:bg-black/10
//                 disabled:opacity-50
//               "
//                   >
//                     <Plus size={15} />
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
//               justify-center gap-1.5 rounded-sm
//               border text-[10px] font-bold
//               transition-all duration-200
//               active:scale-[0.97]
//               disabled:cursor-not-allowed
//               disabled:border-gray-200
//               disabled:bg-gray-100
//               disabled:text-gray-400
//               sm:text-xs
//             "
//                   style={{
//                     backgroundColor: isOutOfStock
//                       ? "#f3f4f6"
//                       : `${theme.button}0D`,
//                     color: isOutOfStock ? "#9ca3af" : theme.button,
//                     borderColor: isOutOfStock ? "#e5e7eb" : `${theme.button}65`,
//                   }}
//                 >
//                   <ShoppingBag size={14} />
//                   {isOutOfStock ? "Unavailable" : "Add to Cart"}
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
//               border border-gray-100 bg-gray-50 p-1.5
//             "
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

//                       <h3 className="mt-1 line-clamp-2 text-sm font-extrabold leading-snug text-gray-900">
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
//                           <span className="text-xs font-medium text-gray-400 line-through">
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
//                 <div className="flex items-center justify-between gap-2 bg-gray-50/80 px-4 py-2.5 sm:px-5">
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
//                               : "!border-gray-400 bg-white text-gray-700 hover:!border-gray-500"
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
//                                 : "border-gray-300 hover:scale-105"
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
//                             : "border-gray-300 bg-white hover:border-gray-400 hover:bg-gray-50"
//                         }
//                         ${outOfStock ? "cursor-not-allowed opacity-40" : ""}
//                       `}
//                             >
//                               {isSelected && (
//                                 <span
//                                   className="
//                           absolute right-2 top-2
//                           grid h-4 w-4 place-items-center
//                           rounded-full bg-emerald-600 text-white
//                         "
//                                 >
//                                   <Check size={10} />
//                                 </span>
//                               )}

//                               <span
//                                 className={`
//                         max-w-full truncate pr-4
//                         text-xs font-extrabold
//                         ${isSelected ? "text-emerald-800" : "text-gray-800"}
//                       `}
//                               >
//                                 {variant.label || variant.size || variant.color}
//                               </span>

//                               <div className="flex flex-wrap items-baseline gap-1.5">
//                                 <span
//                                   className={`
//                           text-xs font-bold
//                           ${isSelected ? "text-emerald-700" : "text-gray-600"}
//                         `}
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
//                           ? "#d1d5db"
//                           : theme.button,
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
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  X,
  Check,
  ChevronDown,
  Package,
  Ruler,
  Sparkles,
} from "lucide-react";
import NProgress from "nprogress";
import { AppContext } from "../../../../../../../Context/Global_Context";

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
  const explicit = Number(source?.discount);
  if (Number.isFinite(explicit) && explicit > 0) return explicit;

  const price = Number(source?.price ?? fallback?.price ?? 0);
  const offer = Number(source?.offerPrice ?? fallback?.offerPrice ?? 0);

  if (price > offer && offer > 0) {
    return Math.round(((price - offer) / price) * 100);
  }
  return 0;
};

const getImageList = (source = {}, fallback = {}) => {
  const readImages = (current = {}) => {
    if (current?.ImageType === "Paste_Image_Address" && current?.ImageAddress) {
      return (
        Array.isArray(current.ImageAddress)
          ? current.ImageAddress
          : [current.ImageAddress]
      )
        .map((image) => image?.url || image)
        .filter((image) => typeof image === "string" && image);
    }

    if (Array.isArray(current?.images) && current.images.length) {
      return current.images
        .map((image) => image?.url || image)
        .filter((image) => typeof image === "string" && image);
    }

    if (current?.image?.url) return [current.image.url];

    if (Array.isArray(current?.ImageAddress)) {
      return current.ImageAddress.map((image) => image?.url || image).filter(
        (image) => typeof image === "string" && image,
      );
    }

    if (typeof current?.ImageAddress === "string") {
      return [current.ImageAddress];
    }

    return [];
  };

  const primary = readImages(source);
  const secondary = readImages(fallback);
  return primary.length
    ? primary
    : secondary.length
      ? secondary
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

const makeVariantSelection = (item, variant, footwearSize = null) => {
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

const formatPrice = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });

const isAvailable = (stock) => {
  if (stock === undefined || stock === null || stock === "") return true;
  return Number(stock) > 0;
};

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

  // Women-fashion palette. Shop-level product-card settings can override it.
  const productTheme = Shop?.theme?.productCard || {};

  const theme = {
    // Main card
    surface: productTheme.background || "#FFFFFF",
    title: productTheme.titleColor || "#49343A",
    text: productTheme.textColor || "#8A7479",

    // Product pricing
    price: productTheme.priceColor || "#702F40",

    // Primary actions
    accent: productTheme.buttonBackground || "#702F40",
    accentText: productTheme.buttonTextColor || "#FFFFFF",

    // Offer badge
    badge: productTheme.offerBadgeBackground || "#B76E79",
    badgeText: productTheme.offerBadgeText || "#FFFFFF",

    // Fashion UI colors
    border: "#F0E5E2",
    soft: "#FFF7F6",
    imageBackground: "#FBF5F3",
    selectedBackground: "#FCEDEF",
    muted: "#A58B90",
    success: "#7B987B",

    // Card shape
    radius: `${productTheme.borderRadius ?? 18}px`,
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
  const [imageIndex, setImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const firstAvailable = variants.find((variant) =>
      isAvailable(variant?.stock),
    );

    setSelectedVariant(
      isGrocery ? firstAvailable || variants[0] || null : null,
    );
    setSelectedSize(isClothing ? firstAvailable || variants[0] || null : null);
    setSelectedElectronics(
      isElectronics ? firstAvailable || variants[0] || null : null,
    );

    const firstFootwearSize = isFootwear
      ? variants.find((size) =>
          size?.colors?.some((color) => isAvailable(color?.stock)),
        ) || variants[0]
      : null;

    setSelectedFootwearSize(firstFootwearSize || null);
    setSelectedFootwearColor(
      firstFootwearSize?.colors?.find((color) => isAvailable(color?.stock)) ||
        firstFootwearSize?.colors?.[0] ||
        null,
    );
    setVariantSheetOpen(false);
    setImageIndex(0);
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
    if (isFootwear && selectedFootwearSize && selectedFootwearColor) {
      return makeVariantSelection(
        item,
        selectedFootwearColor,
        selectedFootwearSize,
      );
    }
    if (isClothing && selectedSize)
      return makeVariantSelection(item, selectedSize);
    if (isGrocery && selectedVariant)
      return makeVariantSelection(item, selectedVariant);
    if (isElectronics && selectedElectronics) {
      return makeVariantSelection(item, selectedElectronics);
    }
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

  useEffect(() => {
    setImageIndex(0);
  }, [activeSource]);

  useEffect(() => {
    if (!isHovered || images.length < 2) return undefined;

    const interval = window.setInterval(() => {
      setImageIndex((current) => (current + 1) % images.length);
    }, 1800);

    return () => window.clearInterval(interval);
  }, [isHovered, images.length]);

  const image = images[imageIndex] || PLACEHOLDER;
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
  const isOutOfStock = !isAvailable(stockValue);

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
    event?.stopPropagation();
    if (isOutOfStock) return;

    if (hasVariants && !resolvedSelection) {
      setVariantSheetOpen(true);
      return;
    }

    addToCart?.(item, resolvedSelection, 1);
  };

  const toggleWish = (event) => {
    event.stopPropagation();
    toggleWishlist?.(item, resolvedSelection);
  };

  const activeSheetSelectionUnavailable =
    hasVariants &&
    (!resolvedSelection || !isAvailable(resolvedSelection.stock));

  const categoryName =
    category?.categoryName ||
    category?.name ||
    item?.productType ||
    "Collection";

  const selectGenericVariant = (variant) => {
    if (isGrocery) setSelectedVariant(variant);
    if (isClothing) setSelectedSize(variant);
    if (isElectronics) setSelectedElectronics(variant);
  };

  return (
    <>
      <article
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex h-full min-w-0 flex-col overflow-hidden border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(112,47,64,0.12)]"
        style={{
          borderRadius: theme.radius,
          backgroundColor: theme.surface,
          borderColor: theme.border,
          boxShadow: "0 4px 18px rgba(73,52,58,0.045)",
        }}
      >
        {/* Image area */}
        <div className="relative overflow-hidden bg-[#FBF5F3]">
          <button
            type="button"
            onClick={openProduct}
            aria-label={`View ${item?.itemName || "product"}`}
            className="relative block aspect-[4/5] w-full overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={image}
                src={image}
                alt={item?.itemName || "Product"}
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = PLACEHOLDER;
                }}
                initial={{ opacity: 0.65, scale: 1.025 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.65 }}
                transition={{ duration: 0.25 }}
                className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] ${
                  isOutOfStock ? "grayscale opacity-50" : ""
                }`}
              />
            </AnimatePresence>

            {isOutOfStock && (
              <span className="absolute inset-0 flex items-center justify-center bg-white/35">
                <span className="rounded-full bg-[#49343A]/90 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                  Sold out
                </span>
              </span>
            )}
          </button>

          {/* Editorial labels */}
          <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
            {discount > 0 && !isOutOfStock && (
              <span
                className="rounded-sm px-2.5 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.12em] shadow-sm sm:text-[10px]"
                style={{ backgroundColor: theme.badge, color: theme.badgeText }}
              >
                {discount}% off
              </span>
            )}
            {item?.isNewArrival && (
              <span className="rounded-sm bg-white/95 px-2.5 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#702F40] shadow-sm">
                New arrival
              </span>
            )}
          </div>

          {/* Wishlist */}
          <button
            type="button"
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            onClick={toggleWish}
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-white/70 bg-white/90 text-[#6E555B] shadow-sm backdrop-blur transition hover:scale-105 hover:text-[#B76E79] active:scale-95"
          >
            <Heart
              size={17}
              strokeWidth={1.8}
              fill={isWishlisted ? "#B76E79" : "none"}
              className={isWishlisted ? "text-[#B76E79]" : ""}
            />
          </button>

          {/* Image indicators */}
          {images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/75 px-2 py-1.5 backdrop-blur">
              {images.slice(0, 5).map((_, index) => (
                <span
                  key={index}
                  className={`h-1 rounded-full transition-all ${
                    index === imageIndex
                      ? "w-4 bg-[#702F40]"
                      : "w-1.5 bg-[#CDBFC1]"
                  }`}
                />
              ))}
            </div>
          )}

          {/* Quick add on desktop */}
          {!isOutOfStock && (
            <button
              type="button"
              onClick={handleAdd}
              className="absolute bottom-3 right-3 hidden h-10 w-10 translate-y-2 place-items-center rounded-full bg-white text-[#702F40] opacity-0 shadow-lg transition-all duration-300 hover:bg-[#702F40] hover:text-white group-hover:translate-y-0 group-hover:opacity-100 sm:grid"
              aria-label="Quick add to cart"
            >
              <ShoppingBag size={17} />
            </button>
          )}
        </div>

        {/* Product details */}
        <div className="flex flex-1 flex-col px-3 pb-3 pt-3 sm:px-4 sm:pb-4">
          <div className="mb-1.5 flex min-w-0 items-center justify-between gap-2">
            <span className="truncate text-[9px] font-bold uppercase tracking-[0.16em] text-[#A58B90] sm:text-[10px]">
              {categoryName}
            </span>
            {stockValue !== undefined &&
              stockValue !== null &&
              !isOutOfStock && (
                <span className="shrink-0 text-[9px] font-semibold text-[#B76E79]">
                  In stock
                </span>
              )}
          </div>

          <button
            type="button"
            onClick={openProduct}
            title={item?.itemName}
            className="min-h-[40px] text-left text-[12px] font-semibold leading-[1.45] text-[#49343A] transition hover:text-[#B76E79] sm:min-h-[44px] sm:text-[13px]"
          >
            <span className="line-clamp-2">
              {item?.itemName || "Untitled product"}
            </span>
          </button>

          {/* Variant selector */}
          <div className="mt-2 min-h-[34px]">
            {hasVariants && variants.length > 0 ? (
              <button
                type="button"
                onClick={() => setVariantSheetOpen(true)}
                aria-label={`Choose option, currently ${selectedLabel}`}
                className="flex min-h-[34px] w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-[#F0E5E2] bg-[#FFFAF9] px-2.5 py-2 text-left transition hover:border-[#D9AEB4]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Package size={13} className="shrink-0 text-[#B76E79]" />
                  <span className="truncate text-[10px] font-semibold text-[#735D62] sm:text-[11px]">
                    {selectedLabel || "Choose option"}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-[#702F40]">
                  Edit <ChevronDown size={12} />
                </span>
              </button>
            ) : (
              <div className="flex min-h-[34px] items-center gap-2 rounded-lg border border-transparent bg-[#FBF7F6] px-2.5 py-2">
                <Package size={13} className="shrink-0 text-[#B79DA1]" />
                <span className="truncate text-[10px] font-medium text-[#8A7479] sm:text-[11px]">
                  {selectedLabel}
                </span>
              </div>
            )}
          </div>

          {/* Price */}
          <div className="mt-auto flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-3">
            <span
              className="text-[19px] font-extrabold tracking-tight sm:text-[21px]"
              style={{ color: theme.price }}
            >
              ₹{formatPrice(displayPrice)}
            </span>
            {originalPrice > displayPrice && (
              <>
                <span className="text-[11px] font-medium text-[#B8A9AC] line-through sm:text-xs">
                  ₹{formatPrice(originalPrice)}
                </span>
                {discount > 0 && (
                  <span className="text-[9px] font-bold text-[#9A6A73]">
                    Save {discount}%
                  </span>
                )}
              </>
            )}
          </div>

          {/* Cart actions */}
          <div className="mt-3">
            <AnimatePresence mode="wait" initial={false}>
              {cartQty > 0 ? (
                <motion.div
                  key="quantity"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="flex h-10 w-full items-center justify-between overflow-hidden rounded-lg"
                  style={{
                    backgroundColor: theme.accent,
                    color: theme.accentText,
                  }}
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => updateQuantity?.(cartKey, cartQty - 1)}
                    className="grid h-full w-11 place-items-center transition hover:bg-black/10"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="text-[11px] font-bold">
                    {cartQty} in bag
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => {
                      if (!isOutOfStock) updateQuantity?.(cartKey, cartQty + 1);
                    }}
                    disabled={isOutOfStock}
                    className="grid h-full w-11 place-items-center transition hover:bg-black/10 disabled:opacity-40"
                  >
                    <Plus size={15} />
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
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border text-[10px] font-extrabold uppercase tracking-[0.12em] transition duration-200 hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:border-[#E8E2E2] disabled:bg-[#F4F1F1] disabled:text-[#AAA1A3] sm:text-[11px]"
                  style={{
                    backgroundColor: isOutOfStock
                      ? undefined
                      : `${theme.accent}0D`,
                    color: isOutOfStock ? undefined : theme.accent,
                    borderColor: isOutOfStock ? undefined : `${theme.accent}45`,
                  }}
                >
                  <ShoppingBag size={14} />
                  {isOutOfStock
                    ? "Sold out"
                    : hasVariants
                      ? "Choose options"
                      : "Add to bag"}
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </article>

      {/* Variant selector drawer */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {variantSheetOpen && (
              <motion.div
                className="fixed inset-0 z-[99999] flex items-end justify-center bg-[#24171B]/55 p-0 backdrop-blur-[3px] sm:items-center sm:p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setVariantSheetOpen(false)}
              >
                <motion.section
                  role="dialog"
                  aria-modal="true"
                  aria-label={`Choose options for ${item?.itemName || "product"}`}
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 25 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  onClick={(event) => event.stopPropagation()}
                  className="flex max-h-[88dvh] w-full max-w-[480px] flex-col overflow-hidden rounded-t-[26px] border border-[#F0E5E2] bg-[#FFFEFD] shadow-2xl sm:rounded-2xl"
                >
                  {/* Drawer heading */}
                  <div className="border-b border-[#F0E5E2] bg-gradient-to-r from-[#FFF8F7] to-[#FCEDEF] px-4 pb-4 pt-5 sm:px-5">
                    <div className="mb-3 flex justify-center sm:hidden">
                      <span className="h-1 w-10 rounded-full bg-[#DCCBCD]" />
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="h-[76px] w-[66px] shrink-0 overflow-hidden rounded-xl bg-white p-1 shadow-sm">
                        <img
                          src={image}
                          alt={item?.itemName || "Product"}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#B76E79]">
                          <Sparkles size={11} /> Find your fit
                        </span>
                        <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-[#49343A]">
                          {item?.itemName}
                        </h3>
                        <div className="mt-1.5 flex items-baseline gap-2">
                          <span className="text-lg font-extrabold text-[#702F40]">
                            ₹{formatPrice(displayPrice)}
                          </span>
                          {originalPrice > displayPrice && (
                            <span className="text-xs text-[#B8A9AC] line-through">
                              ₹{formatPrice(originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label="Close options"
                        onClick={() => setVariantSheetOpen(false)}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#806B70] shadow-sm transition hover:bg-[#F7E8E9]"
                      >
                        <X size={17} />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-b border-[#F0E5E2] px-4 py-3 sm:px-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A58B90]">
                      Your selection
                    </span>
                    <span className="max-w-[65%] truncate text-xs font-bold text-[#702F40]">
                      {selectedLabel}
                    </span>
                  </div>

                  <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-5">
                    {isFootwear ? (
                      <div className="space-y-6">
                        <section>
                          <div className="mb-3 flex items-center justify-between">
                            <h4 className="flex items-center gap-2 text-xs font-extrabold text-[#49343A]">
                              <Ruler size={14} className="text-[#B76E79]" />
                              Select size
                            </h4>
                            <span className="text-[10px] text-[#A58B90]">
                              {variants.length} available sizes
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {variants.map((size) => {
                              const selected =
                                String(selectedFootwearSize?._id) ===
                                String(size?._id);
                              const available = size?.colors?.some((color) =>
                                isAvailable(color?.stock),
                              );

                              return (
                                <button
                                  key={size?._id}
                                  type="button"
                                  disabled={!available}
                                  onClick={() => {
                                    setSelectedFootwearSize(size);
                                    setSelectedFootwearColor(
                                      size?.colors?.find((color) =>
                                        isAvailable(color?.stock),
                                      ) ||
                                        size?.colors?.[0] ||
                                        null,
                                    );
                                  }}
                                  className={`relative min-w-12 rounded-lg border px-3.5 py-2.5 text-xs font-bold transition ${
                                    selected
                                      ? "border-[#702F40] bg-[#702F40] text-white shadow-sm"
                                      : "border-[#E9DADD] bg-white text-[#665258] hover:border-[#B76E79]"
                                  } ${!available ? "cursor-not-allowed opacity-35 line-through" : ""}`}
                                >
                                  {size?.size || "Size"}
                                  {selected && (
                                    <Check
                                      size={11}
                                      className="absolute -right-1 -top-1 rounded-full bg-[#B76E79] p-0.5 text-white"
                                    />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </section>

                        {selectedFootwearSize?.colors?.length > 0 && (
                          <section>
                            <div className="mb-3 flex items-center justify-between">
                              <h4 className="text-xs font-extrabold text-[#49343A]">
                                Select colour
                              </h4>
                              <span className="text-[10px] text-[#A58B90]">
                                {selectedFootwearColor?.colorName ||
                                  selectedFootwearColor?.color ||
                                  "Choose a colour"}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-3">
                              {selectedFootwearSize.colors.map((color) => {
                                const selected =
                                  String(selectedFootwearColor?._id) ===
                                  String(color?._id);
                                const unavailable = !isAvailable(color?.stock);

                                return (
                                  <button
                                    key={color?._id}
                                    type="button"
                                    disabled={unavailable}
                                    title={
                                      color?.colorName ||
                                      color?.color ||
                                      "Colour"
                                    }
                                    onClick={() =>
                                      setSelectedFootwearColor(color)
                                    }
                                    className={`relative grid h-10 w-10 place-items-center rounded-full border-2 transition ${
                                      selected
                                        ? "scale-110 border-[#702F40]"
                                        : "border-[#E6DADC] hover:scale-105"
                                    } ${unavailable ? "cursor-not-allowed opacity-30" : ""}`}
                                  >
                                    <span
                                      className="absolute inset-1 rounded-full border border-black/5"
                                      style={{
                                        backgroundColor:
                                          color?.colorCode || "#E5E7EB",
                                      }}
                                    />
                                    {selected && (
                                      <Check
                                        size={15}
                                        className="relative z-10 text-white drop-shadow"
                                      />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </section>
                        )}
                      </div>
                    ) : (
                      <section>
                        <div className="mb-3 flex items-center justify-between">
                          <h4 className="text-xs font-extrabold text-[#49343A]">
                            {isClothing
                              ? "Select your size"
                              : "Available options"}
                          </h4>
                          <span className="text-[10px] text-[#A58B90]">
                            {variants.length} options
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                          {variants.map((variant) => {
                            const selected =
                              (isGrocery &&
                                String(selectedVariant?._id) ===
                                  String(variant?._id)) ||
                              (isClothing &&
                                String(selectedSize?._id) ===
                                  String(variant?._id)) ||
                              (isElectronics &&
                                String(selectedElectronics?._id) ===
                                  String(variant?._id));
                            const unavailable = !isAvailable(variant?.stock);
                            const variantPrice = Number(
                              variant?.offerPrice ?? variant?.price ?? 0,
                            );
                            const variantOriginal = Number(
                              variant?.price ?? variantPrice,
                            );

                            return (
                              <button
                                key={variant?._id}
                                type="button"
                                disabled={unavailable}
                                onClick={() => selectGenericVariant(variant)}
                                className={`relative flex min-h-[82px] flex-col items-start justify-center gap-1.5 rounded-xl border p-3 text-left transition ${
                                  selected
                                    ? "border-[#702F40] bg-[#FFF3F2] ring-1 ring-[#702F40]/15"
                                    : "border-[#EEE2E3] bg-white hover:border-[#D7AEB4]"
                                } ${unavailable ? "cursor-not-allowed opacity-40" : ""}`}
                              >
                                {selected && (
                                  <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-[#702F40] text-white">
                                    <Check size={11} />
                                  </span>
                                )}
                                <span className="max-w-full truncate pr-5 text-xs font-extrabold text-[#49343A]">
                                  {variant?.label ||
                                    variant?.size ||
                                    variant?.color ||
                                    "Option"}
                                </span>
                                <div className="flex flex-wrap items-baseline gap-1.5">
                                  <span className="text-xs font-bold text-[#702F40]">
                                    ₹{formatPrice(variantPrice)}
                                  </span>
                                  {variantOriginal > variantPrice && (
                                    <span className="text-[9px] text-[#B8A9AC] line-through">
                                      ₹{formatPrice(variantOriginal)}
                                    </span>
                                  )}
                                </div>
                                {unavailable && (
                                  <span className="text-[9px] font-bold uppercase text-[#B76E79]">
                                    Out of stock
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </section>
                    )}
                  </div>

                  <div className="border-t border-[#F0E5E2] bg-white px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
                    {cartQty > 0 ? (
                      <div
                        className="flex h-12 w-full items-center justify-between overflow-hidden rounded-xl"
                        style={{
                          backgroundColor: theme.accent,
                          color: theme.accentText,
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
                        <span className="text-xs font-extrabold">
                          {cartQty} in bag
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          disabled={activeSheetSelectionUnavailable}
                          onClick={() => {
                            if (!activeSheetSelectionUnavailable) {
                              updateQuantity?.(cartKey, cartQty + 1);
                            }
                          }}
                          className="grid h-full w-14 place-items-center transition hover:bg-black/10 disabled:opacity-40"
                        >
                          <Plus size={17} />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={
                          activeSheetSelectionUnavailable || isOutOfStock
                        }
                        onClick={() => {
                          if (
                            !activeSheetSelectionUnavailable &&
                            !isOutOfStock
                          ) {
                            addToCart?.(item, resolvedSelection, 1);
                            setVariantSheetOpen(false);
                          }
                        }}
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#702F40] text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-sm transition hover:bg-[#5D2534] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-[#D8CCCE]"
                      >
                        <ShoppingBag size={16} />
                        {activeSheetSelectionUnavailable || isOutOfStock
                          ? "Choose an available option"
                          : "Add to bag"}
                      </button>
                    )}
                    <p className="mt-2 text-center text-[9px] text-[#A58B90]">
                      Select your preferred option before adding to your bag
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
