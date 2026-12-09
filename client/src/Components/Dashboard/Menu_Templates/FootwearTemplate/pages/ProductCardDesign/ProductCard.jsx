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
  ChevronDown,
  Package,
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

  // -----------------------------------------------
  // FOOTWEAR THEME
  // -----------------------------------------------

  const productTheme = Shop?.theme?.productCard || {};

  const theme = {
    primary: productTheme.buttonBackground || "#5B0A8B",
    primaryHover: "#430568",
    soft: "#F0E7FA",
    imageBg: "#F8F4FC",
    surface: productTheme.background || "#FFFFFF",
    title: productTheme.titleColor || "#21182B",
    text: "#746B7C",
    price: productTheme.priceColor || "#5B0A8B",
    border: "#EAE2F0",
    badge: productTheme.offerBadgeBackground || "#5B0A8B",
    badgeText: productTheme.offerBadgeText || "#FFFFFF",
    buttonText: productTheme.buttonTextColor || "#FFFFFF",
    radius: `${productTheme.borderRadius ?? 18}px`,
  };

  // -----------------------------------------------
  // PRODUCT TYPE
  // -----------------------------------------------

  const variants = useMemo(() => getProductVariants(item), [item]);

  const isFootwear = item?.productType === "Footwear" && variants.length > 0;

  const isClothing = item?.productType === "Clothing" && variants.length > 0;

  const isGrocery = item?.productType === "Grocery" && variants.length > 0;

  const isElectronics =
    item?.productType === "Electronics" && variants.length > 0;

  const hasVariants = isFootwear || isClothing || isGrocery || isElectronics;

  // -----------------------------------------------
  // STATE
  // -----------------------------------------------

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedFootwearSize, setSelectedFootwearSize] = useState(null);
  const [selectedFootwearColor, setSelectedFootwearColor] = useState(null);
  const [selectedElectronics, setSelectedElectronics] = useState(null);

  const [variantSheetOpen, setVariantSheetOpen] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // -----------------------------------------------
  // INITIALIZE VARIANTS
  // -----------------------------------------------

  useEffect(() => {
    const firstAvailable = (list) =>
      list.find((v) => Number(v.stock) > 0) || list[0] || null;

    setSelectedVariant(isGrocery ? firstAvailable(variants) : null);

    setSelectedSize(isClothing ? firstAvailable(variants) : null);

    setSelectedElectronics(isElectronics ? firstAvailable(variants) : null);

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
    setCurrentImgIndex(0);
  }, [item?._id, isGrocery, isClothing, isElectronics, isFootwear, variants]);

  // -----------------------------------------------
  // ACTIVE VARIANT
  // -----------------------------------------------

  const activeSource = useMemo(() => {
    if (isFootwear)
      return selectedFootwearColor || selectedFootwearSize || item;

    if (isClothing) return selectedSize || item;
    if (isGrocery) return selectedVariant || item;
    if (isElectronics) return selectedElectronics || item;

    return item;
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

  // -----------------------------------------------
  // PRODUCT IMAGES
  // -----------------------------------------------

  const images = useMemo(
    () => getImageList(activeSource, item),
    [activeSource, item],
  );

  useEffect(() => {
    let interval;

    if (isHovered && images.length > 1) {
      interval = setInterval(() => {
        setCurrentImgIndex((prev) => (prev + 1) % images.length);
      }, 1800);
    } else {
      setCurrentImgIndex(0);
    }

    return () => clearInterval(interval);
  }, [isHovered, images.length]);

  const image = images[currentImgIndex] || PLACEHOLDER;

  // -----------------------------------------------
  // PRICE / STOCK
  // -----------------------------------------------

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
    stockValue != null
      ? Number(stockValue) <= 0
      : Boolean(activeSource?.outOfStock ?? item?.outOfStock);

  // -----------------------------------------------
  // SELECTED LABEL
  // -----------------------------------------------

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

  // -----------------------------------------------
  // CART / WISHLIST
  // -----------------------------------------------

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

  // -----------------------------------------------
  // CATEGORY / ROUTING
  // -----------------------------------------------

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

  // -----------------------------------------------
  // ADD TO CART
  // -----------------------------------------------

  const handleAdd = (event) => {
    event.stopPropagation();

    if (isOutOfStock) return;

    if (hasVariants && !resolvedSelection) {
      setVariantSheetOpen(true);
      return;
    }

    addToCart?.(item, resolvedSelection, 1);
  };

  const activeSheetSelectionUnavailable =
    !resolvedSelection || Number(resolvedSelection.stock) <= 0;

  const colorOptions = selectedFootwearSize?.colors || [];

  // -----------------------------------------------
  // COMPONENT
  // -----------------------------------------------

  return (
    <>
      <article
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="
          group relative flex h-full min-w-0 flex-col
          overflow-hidden border
          transition-all duration-300
          hover:-translate-y-1
          hover:shadow-[0_16px_38px_rgba(55,20,75,0.12)]
        "
        style={{
          borderRadius: theme.radius,
          backgroundColor: theme.surface,
          borderColor: theme.border,
        }}
      >
        {/* =====================================
            IMAGE SECTION
        ===================================== */}

        <div
          className="relative overflow-hidden"
          style={{ backgroundColor: theme.imageBg }}
        >
          <button
            type="button"
            onClick={openProduct}
            aria-label={`View ${item?.itemName || "product"}`}
            className="
              relative flex aspect-square w-full
              items-center justify-center overflow-hidden
              p-3 sm:p-4
            "
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={image}
                src={image}
                alt={item?.itemName || "Footwear"}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.src = PLACEHOLDER;
                }}
                initial={{ opacity: 0.5, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className={`
                  h-full w-full object-contain
                  transition-transform duration-500
                  group-hover:scale-105
                  ${isOutOfStock ? "grayscale opacity-40" : ""}
                `}
              />
            </AnimatePresence>

            {isOutOfStock && (
              <span
                className="
                absolute inset-0 flex items-center
                justify-center bg-white/45 backdrop-blur-[2px]
              "
              >
                <span
                  className="
                  rounded-full bg-[#21182B]/90
                  px-4 py-2 text-[10px] font-black
                  uppercase tracking-widest text-white
                "
                >
                  Sold Out
                </span>
              </span>
            )}
          </button>

          {/* DISCOUNT */}

          {discount > 0 && !isOutOfStock && (
            <span
              className="
                absolute left-3 top-3 z-10
                rounded-lg px-2.5 py-1.5
                text-[10px] font-black tracking-wide
                shadow-sm
              "
              style={{
                backgroundColor: theme.badge,
                color: theme.badgeText,
              }}
            >
              -{discount}% OFF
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
            className="
              absolute right-3 top-3 z-10
              grid h-9 w-9 place-items-center
              rounded-full border border-white
              bg-white/95 text-[#5B0A8B]
              shadow-sm backdrop-blur
              transition-all duration-200
              hover:scale-110 hover:bg-[#5B0A8B]
              hover:text-white
            "
          >
            <Heart
              size={17}
              fill={isWishlisted ? "#5B0A8B" : "none"}
              className={isWishlisted ? "text-[#5B0A8B]" : ""}
            />
          </button>

          {/* IMAGE DOTS */}

          {images.length > 1 && (
            <div
              className="
              absolute bottom-3 left-1/2
              flex -translate-x-1/2 gap-1
            "
            >
              {images.slice(0, 5).map((_, index) => (
                <span
                  key={index}
                  className={`
                    h-1 rounded-full transition-all
                    ${
                      index === currentImgIndex
                        ? "w-5 bg-[#5B0A8B]"
                        : "w-1.5 bg-[#CFC2D9]"
                    }
                  `}
                />
              ))}
            </div>
          )}
        </div>

        {/* =====================================
            PRODUCT DETAILS
        ===================================== */}

        <div className="flex flex-1 flex-col p-3 sm:p-4">
          {/* CATEGORY */}

          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span
              className="
              truncate text-[9px] font-black
              uppercase tracking-[0.15em]
              text-[#8D7C99]
            "
            >
              {category?.categoryName ||
                category?.name ||
                item?.productType ||
                "Footwear"}
            </span>

            {stockValue != null && !isOutOfStock && (
              <span
                className="
                shrink-0 text-[9px] font-bold
                text-emerald-600
              "
              >
                In Stock
              </span>
            )}
          </div>

          {/* PRODUCT NAME */}

          <button
            type="button"
            onClick={openProduct}
            title={item?.itemName}
            className="
              line-clamp-2 min-h-[38px]
              text-left text-[13px]
              font-extrabold leading-snug
              text-[#21182B]
              transition-colors
              hover:text-[#5B0A8B]
              sm:text-sm
            "
          >
            {item?.itemName || "Premium Footwear"}
          </button>

          {/* SELECTED SIZE / COLOR */}

          <div className="mt-3">
            {isFootwear ? (
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="
                  shrink-0 text-[9px] font-bold
                  uppercase tracking-wider
                  text-[#988AA2]
                "
                >
                  {selectedFootwearSize?.size
                    ? `UK ${selectedFootwearSize.size}`
                    : "Select size"}
                </span>

                <div className="flex min-w-0 items-center gap-1.5">
                  {colorOptions.slice(0, 5).map((color) => {
                    const selected =
                      String(selectedFootwearColor?._id) === String(color._id);

                    return (
                      <button
                        key={color._id}
                        type="button"
                        disabled={Number(color.stock) <= 0}
                        onClick={() => {
                          setSelectedFootwearColor(color);
                        }}
                        title={color.colorName || color.color}
                        className={`
                          h-5 w-5 shrink-0 rounded-full
                          border-2 transition-all
                          ${
                            selected
                              ? "border-[#5B0A8B] scale-110"
                              : "border-white shadow-[0_0_0_1px_#DDD3E5]"
                          }
                          disabled:opacity-30
                        `}
                        style={{
                          backgroundColor: color.colorCode || "#E5E7EB",
                        }}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setVariantSheetOpen(true)}
                  className="
                    ml-auto shrink-0 text-[9px]
                    font-extrabold text-[#5B0A8B]
                    underline underline-offset-2
                  "
                >
                  View
                </button>
              </div>
            ) : hasVariants ? (
              <button
                type="button"
                onClick={() => setVariantSheetOpen(true)}
                className="
                  flex w-full items-center
                  justify-between rounded-lg
                  border px-2.5 py-2
                  text-[10px] font-bold
                "
                style={{
                  borderColor: theme.border,
                  backgroundColor: theme.soft,
                  color: theme.primary,
                }}
              >
                <span className="truncate">{selectedLabel}</span>
                <ChevronDown size={14} />
              </button>
            ) : (
              <span
                className="
                inline-flex rounded-md
                bg-[#F5F0F8] px-2.5 py-1.5
                text-[10px] font-semibold
                text-[#75667E]
              "
              >
                {selectedLabel}
              </span>
            )}
          </div>

          {/* PRICE */}

          <div className="mt-auto pt-4">
            <div className="flex flex-wrap items-baseline gap-2">
              <span
                className="
                text-xl font-black tracking-tight
                text-[#5B0A8B] sm:text-2xl
              "
              >
                ₹{displayPrice.toLocaleString("en-IN")}
              </span>

              {originalPrice > displayPrice && (
                <span
                  className="
                  text-xs font-medium
                  text-[#A99EAF] line-through
                "
                >
                  ₹{originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {discount > 0 && (
              <p
                className="
                mt-0.5 text-[9px] font-bold
                text-emerald-600
              "
              >
                You save ₹
                {(originalPrice - displayPrice).toLocaleString("en-IN")}
              </p>
            )}
          </div>

          {/* CART */}

          <div className="mt-3">
            <AnimatePresence mode="wait" initial={false}>
              {cartQty > 0 ? (
                <motion.div
                  key="quantity"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="
                    flex h-11 w-full items-center
                    justify-between overflow-hidden
                    rounded-xl font-bold text-white
                  "
                  style={{ backgroundColor: theme.primary }}
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => updateQuantity?.(cartKey, cartQty - 1)}
                    className="
                      grid h-full w-12 place-items-center
                      transition hover:bg-white/15
                    "
                  >
                    <Minus size={16} />
                  </button>

                  <span className="text-xs font-extrabold">
                    {cartQty} in cart
                  </span>

                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => {
                      if (!isOutOfStock) {
                        updateQuantity?.(cartKey, cartQty + 1);
                      }
                    }}
                    disabled={isOutOfStock}
                    className="
                      grid h-full w-12 place-items-center
                      transition hover:bg-white/15
                      disabled:opacity-40
                    "
                  >
                    <Plus size={16} />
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
                    flex h-11 w-full items-center
                    justify-center gap-2
                    rounded-sm text-[11px]
                    font-extrabold tracking-wide
                    transition-all duration-200
                    active:scale-[0.97]
                    disabled:cursor-not-allowed
                    disabled:bg-gray-200
                    disabled:text-gray-400
                    sm:text-xs
                  "
                  style={{
                    backgroundColor: isOutOfStock ? "#E5E7EB" : theme.primary,
                    color: isOutOfStock ? "#9CA3AF" : theme.buttonText,
                  }}
                >
                  <ShoppingBag size={15} />
                  {isOutOfStock ? "Sold Out" : "ADD TO BAG"}
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </article>

      {/* ==========================================
          FOOTWEAR VARIANT BOTTOM SHEET
      ========================================== */}

      {createPortal(
        <AnimatePresence>
          {variantSheetOpen && (
            <motion.div
              className="
                fixed inset-0 z-[99999]
                flex items-end justify-center
                bg-[#21182B]/60 backdrop-blur-sm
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
                initial={{ y: 45, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 35, opacity: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 28,
                }}
                onClick={(e) => e.stopPropagation()}
                className="
                  flex max-h-[88dvh] w-full
                  max-w-[460px] flex-col
                  overflow-hidden rounded-t-[26px]
                  bg-white shadow-2xl
                  sm:rounded-2xl
                "
              >
                {/* HEADER */}

                <div
                  className="
                  flex items-center gap-3
                  border-b border-[#EEE7F3]
                  p-4
                "
                >
                  <div
                    className="
                    h-16 w-16 shrink-0
                    overflow-hidden rounded-xl
                    bg-[#F8F4FC] p-1
                  "
                  >
                    <img
                      src={image}
                      alt={item?.itemName || "Product"}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className="
                      text-[9px] font-black
                      uppercase tracking-widest
                      text-[#8A55A8]
                    "
                    >
                      SELECT YOUR STYLE
                    </p>

                    <h3
                      className="
                      mt-1 line-clamp-2
                      text-sm font-extrabold
                      text-[#21182B]
                    "
                    >
                      {item?.itemName}
                    </h3>

                    <p
                      className="
                      mt-1 text-lg font-black
                      text-[#5B0A8B]
                    "
                    >
                      ₹{displayPrice.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setVariantSheetOpen(false)}
                    aria-label="Close"
                    className="
                      grid h-9 w-9 shrink-0
                      place-items-center rounded-full
                      bg-[#F4EFF8] text-[#5B0A8B]
                    "
                  >
                    <X size={17} />
                  </button>
                </div>

                {/* SELECTED SUMMARY */}

                <div
                  className="
                  flex items-center justify-between
                  bg-[#F8F4FC] px-4 py-3
                "
                >
                  <span
                    className="
                    text-[10px] font-bold
                    uppercase tracking-wider
                    text-[#8D7C99]
                  "
                  >
                    Selected option
                  </span>

                  <span
                    className="
                    max-w-[65%] truncate
                    text-xs font-extrabold
                    text-[#5B0A8B]
                  "
                  >
                    {selectedLabel || "Choose an option"}
                  </span>
                </div>

                {/* OPTIONS */}

                <div
                  className="
                  min-h-0 flex-1 space-y-6
                  overflow-y-auto p-5
                "
                >
                  {isFootwear ? (
                    <>
                      {/* SIZE */}

                      <section>
                        <div
                          className="
                          mb-3 flex items-center
                          justify-between
                        "
                        >
                          <h4
                            className="
                            text-sm font-extrabold
                            text-[#21182B]
                          "
                          >
                            Choose your size
                          </h4>

                          <span
                            className="
                            text-[10px] font-medium
                            text-[#988AA2]
                          "
                          >
                            UK Size
                          </span>
                        </div>

                        <div className="grid grid-cols-5 gap-2">
                          {variants.map((size) => {
                            const active =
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

                                  setSelectedFootwearColor(
                                    size.colors?.find(
                                      (color) => Number(color.stock) > 0,
                                    ) ||
                                      size.colors?.[0] ||
                                      null,
                                  );
                                }}
                                className="
                                  relative flex h-11
                                  items-center justify-center
                                  rounded-lg border
                                  text-xs font-extrabold
                                  transition-all
                                  disabled:cursor-not-allowed
                                  disabled:opacity-30
                                  disabled:line-through
                                "
                                style={{
                                  borderColor: active
                                    ? theme.primary
                                    : theme.border,
                                  backgroundColor: active
                                    ? theme.primary
                                    : "#FFFFFF",
                                  color: active ? "#FFFFFF" : theme.title,
                                }}
                              >
                                {size.size}
                                {active && (
                                  <Check
                                    size={11}
                                    className="absolute right-1 top-1"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </section>

                      {/* COLORS */}

                      {colorOptions.length > 0 && (
                        <section>
                          <div
                            className="
                            mb-3 flex items-center
                            justify-between
                          "
                          >
                            <h4
                              className="
                              text-sm font-extrabold
                              text-[#21182B]
                            "
                            >
                              Choose colour
                            </h4>

                            <span
                              className="
                              text-[10px] font-semibold
                              text-[#5B0A8B]
                            "
                            >
                              {selectedFootwearColor?.colorName ||
                                selectedFootwearColor?.color ||
                                "Select colour"}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-3">
                            {colorOptions.map((color) => {
                              const active =
                                String(selectedFootwearColor?._id) ===
                                String(color._id);

                              const unavailable = Number(color.stock) <= 0;

                              return (
                                <button
                                  key={color._id}
                                  type="button"
                                  disabled={unavailable}
                                  onClick={() =>
                                    setSelectedFootwearColor(color)
                                  }
                                  title={color.colorName || color.color}
                                  className="
                                    grid h-11 w-11
                                    place-items-center
                                    rounded-full border-2
                                    transition-all
                                    disabled:opacity-30
                                  "
                                  style={{
                                    borderColor: active
                                      ? theme.primary
                                      : "#E5DDEB",
                                    transform: active
                                      ? "scale(1.08)"
                                      : "scale(1)",
                                  }}
                                >
                                  <span
                                    className="
                                      h-8 w-8 rounded-full
                                      border border-black/5
                                    "
                                    style={{
                                      backgroundColor:
                                        color.colorCode || "#E5E7EB",
                                    }}
                                  />
                                </button>
                              );
                            })}
                          </div>
                        </section>
                      )}
                    </>
                  ) : (
                    <section>
                      <h4
                        className="
                        mb-3 text-sm font-extrabold
                        text-[#21182B]
                      "
                      >
                        Choose your option
                      </h4>

                      <div className="grid grid-cols-2 gap-3">
                        {variants.map((variant) => {
                          const active =
                            (isGrocery &&
                              String(selectedVariant?._id) ===
                                String(variant._id)) ||
                            (isClothing &&
                              String(selectedSize?._id) ===
                                String(variant._id)) ||
                            (isElectronics &&
                              String(selectedElectronics?._id) ===
                                String(variant._id));

                          const unavailable = Number(variant.stock) <= 0;

                          return (
                            <button
                              key={variant._id}
                              type="button"
                              disabled={unavailable}
                              onClick={() => {
                                if (isGrocery) setSelectedVariant(variant);
                                if (isClothing) setSelectedSize(variant);
                                if (isElectronics)
                                  setSelectedElectronics(variant);
                              }}
                              className="
                                rounded-xl border p-3
                                text-left transition-all
                                disabled:opacity-30
                              "
                              style={{
                                borderColor: active
                                  ? theme.primary
                                  : theme.border,
                                backgroundColor: active
                                  ? theme.soft
                                  : "#FFFFFF",
                              }}
                            >
                              <span
                                className="
                                block text-xs font-extrabold
                                text-[#21182B]
                              "
                              >
                                {variant.label || variant.size || variant.color}
                              </span>

                              <span
                                className="
                                mt-1 block text-xs
                                font-bold text-[#5B0A8B]
                              "
                              >
                                ₹
                                {Number(
                                  variant.offerPrice ?? variant.price ?? 0,
                                ).toLocaleString("en-IN")}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </section>
                  )}
                </div>

                {/* FOOTER */}

                <div
                  className="
                  border-t border-[#EEE7F3]
                  bg-white p-4
                "
                >
                  <button
                    type="button"
                    disabled={activeSheetSelectionUnavailable}
                    onClick={() => {
                      if (activeSheetSelectionUnavailable) return;

                      if (cartQty > 0) {
                        updateQuantity?.(cartKey, cartQty + 1);
                      } else {
                        addToCart?.(item, resolvedSelection, 1);
                      }

                      setVariantSheetOpen(false);
                    }}
                    className="
                      flex h-12 w-full
                      items-center justify-center gap-2
                      rounded-sm text-xs font-extrabold
                      text-white transition-all
                      active:scale-[0.98]
                      disabled:bg-gray-300
                    "
                    style={{
                      backgroundColor: activeSheetSelectionUnavailable
                        ? "#D1D5DB"
                        : theme.primary,
                    }}
                  >
                    <ShoppingBag size={16} />

                    {activeSheetSelectionUnavailable
                      ? "Choose an available option"
                      : cartQty > 0
                        ? "ADD ANOTHER TO BAG"
                        : "ADD TO BAG"}
                  </button>

                  <p
                    className="
                    mt-2 text-center text-[9px]
                    text-[#A99EAF]
                  "
                  >
                    Select your preferred size and colour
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
