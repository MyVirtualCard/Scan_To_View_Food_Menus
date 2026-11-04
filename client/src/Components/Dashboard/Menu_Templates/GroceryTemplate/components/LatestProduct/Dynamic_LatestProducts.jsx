// import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
// import { motion, AnimatePresence, color } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import { ShoppingCart, Heart, Star, Eye, ShoppingBag } from "lucide-react";
// import { ChevronDown, Minus, Plus } from "lucide-react";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import { IoAdd } from "react-icons/io5";
// import NProgress from "nprogress";
// import "nprogress/nprogress.css";
// const OffersProductCard = ({ Shop, item, Categories = [] }) => {
//   let {
//     addToCart,
//     getItemQuantity,
//     updateQuantity,
//     removeFromCart,
//     buildCartKey,
//     isVariantSheetOpen,
//     setIsVariantSheetOpen,
//     activePopupProduct,
//     setActivePopupProduct,
//     toggleWishlist,
//     isInWishlist,
//     isInWishlistBySelection,
//     buildWishlistIdentity,
//     wishlist,
//     wishlistLoadingKey,
//     setPageLoading,
//   } = useContext(AppContext);
//   const navigate = useNavigate();
//   // const [isVariantSheetOpen, setIsVariantSheetOpen] = useState(false);
//   let theme = Shop?.theme;
//   const productTheme = theme?.productCard || {};
//   const {
//     background = "#ffffff",
//     subTitleColor = "#111827",
//     titleColor = "#111827",
//     priceColor = "#111827",
//     ratingColor = "#16a34a",
//     offerBadgeBackground = "#4f7c00",
//     offerBadgeText = "#ffffff",

//     buttonBackground = "#476F00",
//     buttontextColor = "#000",
//     buttonHoverBackground = "#5f9404",
//     buttonHovertextColor = "000",
//     savedPriceColor = "#476F00",

//     borderRadius = 12,
//     shadow = true,
//   } = productTheme;
//   const cardTheme = {
//     bg: background,
//     title: titleColor,
//     subtitle: subTitleColor,
//     price: priceColor,
//     rating: ratingColor,
//     badgeBg: offerBadgeBackground,
//     badgeText: offerBadgeText,
//     btnBg: buttonBackground,
//     btnText: buttontextColor,
//     btnHoverBg: buttonHoverBackground,
//     btnHoverText: buttonHovertextColor,
//     savedPrice: savedPriceColor,
//     radius: `${borderRadius}px`,
//     shadow: shadow ? "0 2px 8px rgba(0,0,0,0.08)" : "none",
//   };

//   const isGrocery =
//     item?.productType === "Grocery" &&
//     Array.isArray(item?.variants) &&
//     item.variants.length > 0;

//   const isClothing =
//     item?.productType === "Clothing" &&
//     Array.isArray(item?.sizes) &&
//     item.sizes.length > 0;

//   const isFootwear =
//     item?.productType === "Footwear" &&
//     Array.isArray(item?.footwearVariants) &&
//     item.footwearVariants.length > 0;

//   const isElectronics =
//     item?.productType === "Electronics" &&
//     Array.isArray(item?.electronicsVariants) &&
//     item.electronicsVariants.length > 0;
//   // const hasVariants = isGrocery || isClothing || isFootwear || isElectronics;

//   const [selectedVariant, setSelectedVariant] = useState(
//     isGrocery
//       ? item.variants.find((v) => v.stock > 0) || item.variants[0]
//       : null,
//   );

//   const [selectedSize, setSelectedSize] = useState(
//     isClothing ? item.sizes.find((s) => s.stock > 0) || item.sizes[0] : null,
//   );

//   const [selectedFootwearSize, setSelectedFootwearSize] = useState(
//     isFootwear
//       ? item.footwearVariants.find((s) => s.colors?.some((c) => c.stock > 0)) ||
//           item.footwearVariants[0]
//       : null,
//   );
//   const [selectedElectronics, setSelectedElectronics] = useState(
//     isElectronics
//       ? item.electronicsVariants.find((v) => v.stock > 0) ||
//           item.electronicsVariants[0]
//       : null,
//   );
//   const [selectedFootwearColor, setSelectedFootwearColor] = useState(null);

//   useEffect(() => {
//     if (isFootwear && selectedFootwearSize) {
//       const nextColor =
//         selectedFootwearSize?.colors?.find((c) => c.stock > 0) ||
//         selectedFootwearSize?.colors?.[0] ||
//         null;
//       setSelectedFootwearColor(nextColor);
//     }
//   }, [isFootwear, selectedFootwearSize]);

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
//     selectedElectronics,
//     selectedFootwearColor,
//     selectedFootwearSize,
//     selectedSize,
//     selectedVariant,
//     item,
//   ]);

//   const displayPrice =
//     activeSource?.offerPrice ??
//     activeSource?.price ??
//     item?.offerPrice ??
//     item?.price ??
//     0;

//   const originalPrice = activeSource?.price ?? item?.price ?? 0;

//   const discount =
//     activeSource?.discount ??
//     (activeSource?.price && activeSource?.offerPrice
//       ? Math.round(
//           ((activeSource.price - activeSource.offerPrice) /
//             activeSource.price) *
//             100,
//         )
//       : 0);

//   const isOutOfStock =
//     typeof activeSource?.stock === "number"
//       ? activeSource.stock <= 0
//       : (item?.stock ?? 0) <= 0;

//   const image = useMemo(() => {
//     if (activeSource?.ImageType === "Paste_Image_Address") {
//       if (Array.isArray(activeSource?.ImageAddress)) {
//         return activeSource.ImageAddress[0];
//       }
//       return activeSource?.ImageAddress;
//     }

//     if (Array.isArray(activeSource?.images) && activeSource.images.length > 0) {
//       return activeSource.images[0]?.url || activeSource.images[0];
//     }

//     if (activeSource?.image?.url) return activeSource.image.url;
//     if (item?.image?.url) return item.image.url;
//     if (item?.ImageAddress?.[0]) return item.ImageAddress[0];
//     if (item?.images?.[0]?.url) return item.images[0].url;

//     return "/placeholder.png";
//   }, [activeSource, item]);

//   const images = useMemo(() => {
//     const source = activeSource || item;

//     if (!source) return ["/placeholder.png"];

//     // 🔥 Handle Paste Image Address
//     if (source.ImageType === "Paste_Image_Address") {
//       if (Array.isArray(source.ImageAddress)) {
//         return source.ImageAddress;
//       }
//       return [source.ImageAddress];
//     }

//     // 🔥 Handle uploaded images array
//     if (Array.isArray(source.images) && source.images.length > 0) {
//       return source.images.map((img) => img?.url || img);
//     }

//     // 🔥 Single image fallback
//     if (source?.image?.url) return [source.image.url];

//     return ["/placeholder.png"];
//   }, [activeSource, item]);
//   const [isHovered, setIsHovered] = useState(false);
//   const [hoverIndex, setHoverIndex] = useState(0);

//   const hasMultipleImages = images.length > 1;
//   useEffect(() => {
//     if (!isHovered || !hasMultipleImages) return;

//     let interval = setInterval(() => {
//       setHoverIndex((prev) => (prev + 1) % images.length);
//     }, 1500);

//     return () => clearInterval(interval);
//   }, [isHovered, images, hasMultipleImages]);
//   const handleMouseEnter = () => {
//     if (!hasMultipleImages) return;
//     setIsHovered(true);
//     setHoverIndex(1); // start from 2nd image
//   };

//   const handleMouseLeave = () => {
//     setIsHovered(false);
//     setHoverIndex(0); // 🔥 reset to first image
//   };
//   const selectedLabel = useMemo(() => {
//     if (isFootwear) {
//       const sizeLabel = selectedFootwearSize?.size || "";
//       const colorLabel =
//         selectedFootwearColor?.colorName || selectedFootwearColor?.color || "";
//       return [sizeLabel ? `Size ${sizeLabel}` : "", colorLabel]
//         .filter(Boolean)
//         .join(" / ");
//     }

//     if (isClothing) {
//       return selectedSize?.size || selectedSize?.label || "Choose size";
//     }

//     if (isGrocery) {
//       return (
//         selectedVariant?.label || selectedVariant?.size || "Choose pack size"
//       );
//     }

//     return item?.unit || item?.label || "1 pc";
//   }, [
//     isFootwear,
//     isClothing,
//     isGrocery,
//     isElectronics,
//     selectedElectronics,
//     selectedFootwearSize,
//     selectedFootwearColor,
//     selectedSize,
//     selectedVariant,
//     item,
//   ]);

//   const resolvedSelection = useMemo(() => {
//     if (isFootwear) {
//       if (!selectedFootwearSize || !selectedFootwearColor) return null;

//       return {
//         type: "Footwear",
//         sizeId: selectedFootwearSize._id,
//         colorId: selectedFootwearColor._id,
//         size: selectedFootwearSize.size,
//         colorName:
//           selectedFootwearColor.colorName || selectedFootwearColor.color,
//         colorCode: selectedFootwearColor.colorCode,
//         label: `${selectedFootwearSize.size} / ${
//           selectedFootwearColor.colorName || selectedFootwearColor.color || ""
//         }`,
//         price: selectedFootwearColor.offerPrice ?? selectedFootwearColor.price,
//         originalPrice: selectedFootwearColor.price,
//         offerPrice: selectedFootwearColor.offerPrice ?? null,
//         gst: selectedFootwearColor.gst,
//         discount: selectedFootwearColor.discount ?? 0,
//         stock: selectedFootwearColor.stock,
//         sku: selectedFootwearColor.sku,
//         ImageType: selectedFootwearColor.ImageType,
//         ImageAddress: selectedFootwearColor.ImageAddress ?? [],
//         images: selectedFootwearColor.images ?? [],
//         // 🔥 OPTIONAL (SMART MOVE)
//         deliveryType: selectedFootwearColor?.deliveryType ?? "default",
//         deliveryCharge:
//           selectedFootwearColor?.deliveryType === "custom"
//             ? Number(selectedFootwearColor?.deliveryCharge || 0)
//             : 0,
//         deliveryNote: selectedFootwearColor?.deliveryNote ?? "",
//       };
//     }

//     if (isClothing) {
//       if (!selectedSize) return null;

//       return {
//         type: "Clothing",
//         variantId: selectedSize._id,
//         label: selectedSize.size || selectedSize.label,
//         price: selectedSize.offerPrice ?? selectedSize.price,
//         originalPrice: selectedSize.price,
//         offerPrice: selectedSize.offerPrice ?? null,
//         discount: selectedSize.discount ?? 0,
//         stock: selectedSize.stock,
//         sku: selectedSize.sku,
//         ImageType: selectedSize.ImageType,
//         ImageAddress: selectedSize.ImageAddress ?? [],
//         images: selectedSize.images ?? [],
//         gst: selectedSize.gst,
//         // 🔥 OPTIONAL (SMART MOVE)
//         deliveryType: selectedSize?.deliveryType ?? "default",
//         deliveryCharge:
//           selectedSize?.deliveryType === "custom"
//             ? Number(selectedSize?.deliveryCharge || 0)
//             : 0,
//         deliveryNote: selectedSize?.deliveryNote ?? "",
//       };
//     }

//     if (isGrocery) {
//       if (!selectedVariant) return null;

//       return {
//         type: "Grocery",
//         variantId: selectedVariant._id,
//         label: selectedVariant.label || selectedVariant.size,
//         price: selectedVariant.offerPrice ?? selectedVariant.price,
//         originalPrice: selectedVariant.price,
//         offerPrice: selectedVariant.offerPrice ?? null,
//         discount: selectedVariant.discount ?? 0,
//         stock: selectedVariant.stock,
//         sku: selectedVariant.sku,
//         ImageType: selectedVariant.ImageType,
//         ImageAddress: selectedVariant.ImageAddress ?? [],
//         images: selectedVariant.images ?? [],
//         gst: selectedVariant.gst,

//         // 🔥 OPTIONAL (SMART MOVE)
//         deliveryType: selectedVariant?.deliveryType ?? "default",
//         deliveryCharge:
//           selectedVariant?.deliveryType === "custom"
//             ? Number(selectedVariant?.deliveryCharge || 0)
//             : 0,
//         deliveryNote: selectedVariant?.deliveryNote ?? "",
//       };
//     }

//     if (isElectronics) {
//       if (!selectedElectronics) return null;

//       return {
//         type: "Electronics",
//         variantId: selectedElectronics._id,
//         label: selectedElectronics.label || selectedElectronics.size,
//         price: selectedElectronics.offerPrice ?? selectedElectronics.price,
//         originalPrice: selectedElectronics.price,
//         offerPrice: selectedElectronics.offerPrice ?? null,
//         discount: selectedElectronics.discount ?? 0,
//         stock: selectedElectronics.stock,
//         sku: selectedElectronics.sku,
//         ImageType: selectedElectronics.ImageType,
//         ImageAddress: selectedElectronics.ImageAddress ?? [],
//         images: selectedElectronics.images ?? [],
//         gst: selectedElectronics.gst,
//         // 🔥 OPTIONAL (SMART MOVE)
//         deliveryType: selectedElectronics?.deliveryType ?? "default",
//         deliveryCharge:
//           selectedElectronics?.deliveryType === "custom"
//             ? Number(selectedElectronics?.deliveryCharge || 0)
//             : 0,
//         deliveryNote: selectedElectronics?.deliveryNote ?? "",
//       };
//     }
//     return null;
//   }, [
//     isFootwear,
//     isClothing,
//     isGrocery,
//     isElectronics,
//     selectedElectronics,
//     selectedFootwearSize,
//     selectedFootwearColor,
//     selectedSize,
//     selectedVariant,
//   ]);

//   const cartKey = useMemo(() => {
//     if (!buildCartKey) return "";
//     return buildCartKey(item, resolvedSelection);
//   }, [buildCartKey, item, resolvedSelection]);

//   const cartQty = getItemQuantity?.(cartKey) || 0;

//   const typeStyles = {
//     Grocery: {
//       dot: "bg-[#caa300]",
//       text: "text-[#7c6f32]",
//       bg: "bg-transparent",
//     },
//     Clothing: {
//       dot: "bg-[#e11d48]",
//       text: "text-[#9f1239]",
//       bg: "bg-transparent",
//     },
//     Footwear: {
//       dot: "bg-[#2563eb]",
//       text: "text-[#1d4ed8]",
//       bg: "bg-transparent",
//     },
//     Electronics: {
//       dot: "bg-[#7c3aed]",
//       text: "text-[#6d28d9]",
//       bg: "bg-transparent",
//     },
//     default: {
//       dot: "bg-[#6b7280]",
//       text: "text-[#4b5563]",
//       bg: "bg-transparent",
//     },
//   };

//   const typeStyle = typeStyles[item?.productType] || typeStyles.default;
//   const findCategory = (categories, id) => {
//     for (const cat of categories) {
//       if (String(cat._id) === String(id)) {
//         return cat;
//       }

//       if (cat.subCategories?.length) {
//         const found = findCategory(cat.subCategories, id);
//         if (found) return found;
//       }
//     }

//     return null;
//   };

//   const category = findCategory(
//     Categories,
//     item.subCategory || item.parentCategory,
//   );
//   // const category = Categories.find((cat) => cat._id === item.parentCategory);

//   const productUrl = category
//     ? `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`
//     : "#";

//   // const handleOpenProduct = () => {
//   //   if (productUrl !== "#") navigate(productUrl);
//   // };
//   const handleOpenProduct = () => {
//     if (productUrl === "#") return;

//     NProgress.start(); // Start loading bar
//     setPageLoading(true);
//     navigate(productUrl);
//   };
//   const handleOpenVariantSheet = (e) => {
//     e.stopPropagation();

//     if (!hasVariants) return;

//     setActivePopupProduct(item);

//     if (isGrocery) {
//       const nextVariant =
//         item?.variants?.find(
//           (v) => String(v._id) === String(selectedVariant?._id),
//         ) ||
//         item?.variants?.find((v) => !v.outOfStock && v.stock > 0) ||
//         item?.variants?.[0] ||
//         null;

//       setSelectedVariant(nextVariant);
//       setSelectedSize(null);
//       setSelectedFootwearSize(null);
//       setSelectedFootwearColor(null);
//     }

//     if (isClothing) {
//       const nextSize =
//         item?.sizes?.find((s) => String(s._id) === String(selectedSize?._id)) ||
//         item?.sizes?.find((s) => s.stock > 0) ||
//         item?.sizes?.[0] ||
//         null;

//       setSelectedSize(nextSize);
//       setSelectedVariant(null);
//       setSelectedFootwearSize(null);
//       setSelectedFootwearColor(null);
//     }

//     if (isFootwear) {
//       const nextSize =
//         item?.footwearVariants?.find(
//           (s) => String(s._id) === String(selectedFootwearSize?._id),
//         ) ||
//         item?.footwearVariants?.find((s) =>
//           s.colors?.some((c) => c.stock > 0),
//         ) ||
//         item?.footwearVariants?.[0] ||
//         null;

//       const nextColor =
//         nextSize?.colors?.find(
//           (c) => String(c._id) === String(selectedFootwearColor?._id),
//         ) ||
//         nextSize?.colors?.find((c) => c.stock > 0) ||
//         nextSize?.colors?.[0] ||
//         null;

//       setSelectedFootwearSize(nextSize);
//       setSelectedFootwearColor(nextColor);
//       setSelectedVariant(null);
//       setSelectedSize(null);
//     }

//     if (isElectronics) {
//       const nextVariant =
//         item?.electronicsVariants?.find(
//           (v) => String(v._id) === String(selectedElectronics?._id),
//         ) ||
//         item?.electronicsVariants?.find((v) => !v.outOfStock && v.stock > 0) ||
//         item?.electronicsVariants?.[0] ||
//         null;
//       setSelectedElectronics(nextVariant);
//       setSelectedVariant(null);
//       setSelectedSize(null);
//       setSelectedFootwearSize(null);
//       setSelectedFootwearColor(null);
//     }
//     setIsVariantSheetOpen(true);
//   };

//   const handleAdd = (e) => {
//     e.stopPropagation();

//     if (isOutOfStock) return;

//     if (hasVariants && !resolvedSelection) {
//       handleOpenVariantSheet(e);
//       return;
//     }

//     addToCart?.(item, resolvedSelection, 1);
//   };

//   const handleIncrease = (e) => {
//     e.stopPropagation();
//     if (isOutOfStock) return;
//     updateQuantity?.(cartKey, cartQty + 1);
//   };

//   const handleDecrease = (e) => {
//     e.stopPropagation();
//     updateQuantity?.(cartKey, cartQty - 1);
//   };

//   const activePopupSelection = useMemo(() => {
//     if (isGrocery && selectedVariant) {
//       return {
//         title: item?.brand || item?.shopName || "Product",
//         subtitle: item?.itemName,
//         label: selectedVariant?.label || selectedVariant?.size || "",
//         price: selectedVariant?.offerPrice ?? selectedVariant?.price ?? 0,
//         originalPrice: selectedVariant?.price ?? 0,
//         image:
//           selectedVariant?.ImageAddress?.[0] ||
//           selectedVariant?.images?.[0]?.url ||
//           image,
//       };
//     }

//     if (isClothing && selectedSize) {
//       return {
//         title: item?.brand || item?.shopName || "Product",
//         subtitle: item?.itemName,
//         label: selectedSize?.size || selectedSize?.label || "",
//         price: selectedSize?.offerPrice ?? selectedSize?.price ?? 0,
//         originalPrice: selectedSize?.price ?? 0,
//         image:
//           selectedSize?.ImageAddress?.[0] ||
//           selectedSize?.images?.[0]?.url ||
//           image,
//       };
//     }

//     if (isFootwear && selectedFootwearSize && selectedFootwearColor) {
//       return {
//         title: item?.brand || item?.shopName || "Product",
//         subtitle: item?.itemName,
//         label: `Size ${selectedFootwearSize?.size}${
//           selectedFootwearColor?.colorName || selectedFootwearColor?.color
//             ? ` / ${selectedFootwearColor?.colorName || selectedFootwearColor?.color}`
//             : ""
//         }`,
//         price:
//           selectedFootwearColor?.offerPrice ??
//           selectedFootwearColor?.price ??
//           0,
//         originalPrice: selectedFootwearColor?.price ?? 0,
//         image:
//           selectedFootwearColor?.ImageAddress?.[0] ||
//           selectedFootwearColor?.images?.[0]?.url ||
//           image,
//       };
//     }
//     if (isElectronics && selectedElectronics) {
//       return {
//         title: item?.brand || item?.shopName || "Product",
//         subtitle: item?.itemName,
//         label: selectedElectronics?.label || selectedElectronics?.size || "",
//         price:
//           selectedElectronics?.offerPrice ?? selectedElectronics?.price ?? 0,
//         originalPrice: selectedElectronics?.price ?? 0,
//         image:
//           selectedElectronics?.ImageAddress?.[0] ||
//           selectedElectronics?.images?.[0]?.url ||
//           image,
//       };
//     }
//     return {
//       title: item?.brand || item?.shopName || "Product",
//       subtitle: item?.itemName,
//       label: "",
//       price: item?.offerPrice ?? item?.price ?? 0,
//       originalPrice: item?.price ?? 0,
//       image,
//     };
//   }, [
//     item,
//     image,
//     isGrocery,
//     isClothing,
//     isElectronics,
//     isFootwear,
//     selectedElectronics,
//     selectedVariant,
//     selectedSize,
//     selectedFootwearSize,
//     selectedFootwearColor,
//   ]);
//   const wishlistVariantKey = useMemo(() => {
//     if (!resolvedSelection) return null;

//     if (resolvedSelection.type === "Footwear") {
//       return `${resolvedSelection.sizeId}-${resolvedSelection.colorId}`;
//     }

//     return resolvedSelection.variantId || null;
//   }, [resolvedSelection]);

//   const wishlistIdentity = buildWishlistIdentity(item, resolvedSelection);

//   const isWishlisted =
//     wishlistIdentity &&
//     (wishlistLoadingKey === wishlistIdentity.wishlistKey ||
//       wishlist.some(
//         (entry) => entry.wishlistKey === wishlistIdentity.wishlistKey,
//       ));

//   const hexToRGBA = (hex, alpha = 0.12) => {
//     if (!hex) return `rgba(0,0,0,${alpha})`;

//     const cleanHex = hex.replace("#", "");

//     const bigint = parseInt(cleanHex, 16);

//     const r = (bigint >> 16) & 255;
//     const g = (bigint >> 8) & 255;
//     const b = bigint & 255;

//     return `rgba(${r}, ${g}, ${b}, ${alpha})`;
//   };

//   const titleRef = React.useRef(null);
//   const [isSingleLine, setIsSingleLine] = useState(false);

//   useEffect(() => {
//     if (!titleRef.current) return;

//     const el = titleRef.current;

//     const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
//     const lines = Math.round(el.offsetHeight / lineHeight);

//     setIsSingleLine(lines === 1);
//   }, [item?.itemName, selectedLabel]);

//   const PriceBlock = ({ price, original, discount }) => (
//     <div className="mt-1 flex items-center gap-1.5 flex-wrap">
//       <span className="text-[18px] font-bold text-[#2b2b2b]">₹{price}</span>

//       {original > price && (
//         <span className="text-[11px] text-[#8a8a8a] line-through">
//           ₹{original}
//         </span>
//       )}

//       {discount > 0 && (
//         <span
//           className="rounded px-1.5 py-[1px] text-[9px] font-bold"
//           style={{
//             borderColor: hexToRGBA(cardTheme.savedPrice, 0.4),
//             backgroundColor: hexToRGBA(cardTheme.savedPrice, 0.12),
//             color: hexToRGBA(cardTheme.savedPrice, 1),
//           }}
//         >
//           {discount}% OFF
//         </span>
//       )}
//     </div>
//   );
//   const productVariants =
//     item?.productType === "Grocery"
//       ? item?.variants || []
//       : item?.productType === "Clothing"
//         ? item?.sizes || []
//         : item?.productType === "Footwear"
//           ? item?.footwearVariants || []
//           : item?.productType === "Electronics"
//             ? item?.electronicsVariants || []
//             : [];

//   const variantCount = productVariants.length;

//   const hasVariants = variantCount > 0;

//   const hasMultipleVariants = variantCount > 1;

//   const hasSingleVariant = variantCount === 1;
//   return (
//     <div
//       className="shrink-0 border border-gray-300 sm:pb-4 rounded-lg"
//       style={{
//         backgroundColor: cardTheme.bg,
//         // borderRadius: '5px',
//         boxShadow: cardTheme.shadow,
//       }}
//     >
//       <div
//         className="relative p-0 rounded-lg"
//         style={{
//           // borderRadius: cardTheme.radius,
//           // backgroundColor: "#fafafa",
//           border: "1px solid #e8e8e8",
//         }}
//       >
//         {/* DISCOUNT BADGE */}
//         {discount > 0 && (
//           <div
//             className="absolute top-0 left-0 z-10  text-[11px] px-2 py-0.5 rounded-none rounded-br-lg rounded-tl-lg font-semibold "
//             style={{
//               backgroundColor: cardTheme.badgeBg,
//               color: cardTheme.badgeText,
//             }}
//           >
//             {discount}% OFF
//           </div>
//         )}

//         {/* WISHLIST */}
//         <button
//           type="button"
//           onClick={(e) => {
//             e.stopPropagation();
//             toggleWishlist(item, resolvedSelection);
//           }}
//           className="absolute top-1 right-1 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white"
//         >
//           <Heart
//             size={20}
//             style={{
//               color: isWishlisted ? cardTheme.btnBg : "#9ca3af",
//               fill: isWishlisted ? cardTheme.btnBg : "none",
//             }}
//           />
//         </button>
//         <div
//           onClick={!isOutOfStock ? handleOpenProduct : undefined}
//           className={`relative flex h-[200px] sm:h-[200px] w-full items-center justify-center overflow-hidden p-0 ${
//             isOutOfStock ? "cursor-default" : "cursor-pointer"
//           }`}
//           onMouseEnter={!isOutOfStock ? handleMouseEnter : undefined}
//           onMouseLeave={!isOutOfStock ? handleMouseLeave : undefined}
//         >
//           {isOutOfStock && (
//             <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
//               <div
//                 className="
//         animate-[fadeIn_.25s_ease-out]
//         flex items-center gap-2
//         rounded-full
//         border border-white/30
//         bg-white/90
//         px-4 py-2
//         shadow-xl
//         backdrop-blur-md
//       "
//               >
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-4 w-4 text-red-600"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                   strokeWidth={2}
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     d="M18 11V8a6 6 0 10-12 0v3m-1 0h14v9H5v-9z"
//                   />
//                 </svg>

//                 <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-gray-800">
//                   Out of Stock
//                 </span>
//               </div>
//             </div>
//           )}
//           <img
//             className={`absolute top-0 left-0 h-full w-full object-contain transition-all duration-300 ${
//               isOutOfStock ? "opacity-40 grayscale" : "opacity-100"
//             }`}
//           />
//           {hasMultipleImages ? (
//             images.map((img, index) => (
//               <img
//                 key={index}
//                 src={img}
//                 alt={item?.itemName}
//                 className={`absolute top-0 overflow-hidden left-0 h-[100%] sm:h-[200px] w-full object-contain transition-opacity duration-500 ${
//                   index === hoverIndex ? "opacity-100" : "opacity-0"
//                 } ${isOutOfStock ? "opacity-50 grayscale" : ""}`}
//                 loading="lazy"
//                 onError={(e) => (e.target.src = "/placeholder.png")}
//               />
//             ))
//           ) : (
//             <img
//               src={images[0]}
//               alt={item?.itemName}
//               className={`absolute overflow-hidden top-0 left-0 h-[100%] sm:h-[200px]  w-full object-contain transition-opacity duration-500"
//                 } ${isOutOfStock ? "opacity-50 grayscale" : ""}`}
//               loading="lazy"
//               onError={(e) => (e.target.src = "/placeholder.png")}
//             />
//           )}
//         </div>

//         <div className="absolute bottom-1 right-1 z-10">
//           <AnimatePresence mode="wait">
//             {cartQty > 0 ? (
//               <motion.div
//                 key="counter"
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 exit={{ scale: 0.8, opacity: 0 }}
//                 transition={{ duration: 0.2 }}
//                 className="flex items-center rounded-full bg-white border border-gray-200 shadow-md overflow-hidden"
//               >
//                 {/* DECREASE */}
//                 <button
//                   onClick={handleDecrease}
//                   className="flex items-center justify-center w-7 h-7 active:scale-90 transition"
//                   style={{ color: cardTheme.btnBg }}
//                 >
//                   <Minus size={14} strokeWidth={2.5} />
//                 </button>

//                 {/* COUNT */}
//                 <motion.span
//                   key={cartQty}
//                   initial={{ scale: 0.7 }}
//                   animate={{ scale: 1 }}
//                   className="flex items-center justify-center min-w-[28px] px-1 text-[12px] font-bold"
//                   style={{ color: cardTheme.btnBg }}
//                 >
//                   {cartQty}
//                 </motion.span>

//                 {/* INCREASE */}
//                 <button
//                   onClick={handleIncrease}
//                   className="flex items-center justify-center w-7 h-7 active:scale-90 transition"
//                   style={{
//                     background: cardTheme.btnBg,
//                     color: "#fff",
//                   }}
//                 >
//                   <Plus size={14} strokeWidth={2.5} />
//                 </button>
//               </motion.div>
//             ) : (
//               <motion.button
//                 key="add"
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 exit={{ scale: 0.8, opacity: 0 }}
//                 transition={{ duration: 0.2 }}
//                 type="button"
//                 onClick={handleAdd}
//                 disabled={isOutOfStock}
//                 // className="flex h-8 w-8 items-center justify-center bg-white rounded-md shadow-md active:scale-90 transition"
//                 className="
//   flex h-9 w-9 items-center justify-center
//   rounded-full
//   bg-white shadow-lg
//   active:scale-90 transition
// "
//                 style={{
//                   border: `1px solid ${cardTheme.btnBg}`,
//                   color: cardTheme.btnBg,
//                 }}
//               >
//                 <Plus size={16} strokeWidth={2.4} />
//               </motion.button>
//             )}
//           </AnimatePresence>
//         </div>

//         {isFootwear && !!selectedFootwearSize?.colors?.length && (
//           <div className="flex gap-1.5 overflow-x-auto no-scrollbar absolute left-1 bottom-0">
//             {selectedFootwearSize.colors.map((color) => {
//               const isSelected =
//                 String(selectedFootwearColor?._id) === String(color._id);

//               return (
//                 <button
//                   key={color._id}
//                   type="button"
//                   disabled={color.stock <= 0}
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     if (color.stock <= 0) return;
//                     setSelectedFootwearColor(color);
//                   }}
//                   className={`h-5 w-5 rounded-md border ${
//                     isSelected ? "border border-gray-400" : "border-gray-300"
//                   } ${color.stock <= 0 ? "opacity-30" : ""}`}
//                   style={{ backgroundColor: color.colorCode || "#ccc" }}
//                 />
//               );
//             })}
//           </div>
//         )}
//       </div>

//       {/* <div className="px-1 py-1 space-y-1">
//         <div
//           className={`inline-flex items-center gap-1.5 rounded-md px-0 py-[5px] text-[11px] font-semibold ${typeStyle.bg} ${typeStyle.text}`}
//         >
//           <span className={`h-2 w-2 rounded-full ${typeStyle.dot}`} />
//           <span className="truncate">{item?.productType || "Product"}</span>
//         </div>

// <h3
//   ref={titleRef}
//   onClick={!isOutOfStock ? handleOpenProduct : undefined}
//   onMouseEnter={!isOutOfStock ? () => setIsHovered(true) : undefined}
//   onMouseLeave={!isOutOfStock ? () => setIsHovered(false) : undefined}
//   className={`mt-1 line-clamp-2 min-h-[30px] leading-[1.2] text-[13px] font-semibold ${
//     isOutOfStock ? "cursor-default" : "cursor-pointer"
//   } transition-colors duration-200`}
//   style={{
//     color:
//       !isOutOfStock && isHovered ? "#2563eb" : cardTheme.title,
//   }}
// >
//   {item?.itemName}
//   {!isSingleLine && selectedLabel && (
//     <span style={{ color: cardTheme.subtitle }}>
//       {" "}
//       - {selectedLabel}
//     </span>
//   )}
// </h3>

//         <div className="mt-1 flex items-end gap-2">
//           <span
//             className="text-[16px] font-extrabold"
//             style={{ color: cardTheme.price }}
//           >
//             ₹{displayPrice}
//           </span>

//           {originalPrice > displayPrice && (
//             <span className="text-[11px] text-gray-400 line-through">
//               ₹{originalPrice}
//             </span>
//           )}
//         </div>

//         {hasVariants ? (
//           <div className="mt-0" onClick={(e) => e.stopPropagation()}>
//             <button
//               type="button"
//               onClick={handleOpenVariantSheet}

//               className="
//   w-full flex items-center justify-between
//   px-1 py-1.5
//   rounded-md
//   border border-gray-200
//   bg-white
//   text-[12px] font-semibold
//   transition
//   hover:border-green-500
//   active:scale-[0.98]
// "
//               style={{
//                 borderColor: "#e5e7eb",
//                 backgroundColor: "#f9fafb",
//                 color: "#1f2937",
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.borderColor =
//                   cardTheme?.price || "#16a34a";
//                 e.currentTarget.style.backgroundColor = "#ecfdf5";
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.borderColor = "#e5e7eb";
//                 e.currentTarget.style.backgroundColor = "#f9fafb";
//               }}
//             >

//               <span className="truncate">
//                 {selectedLabel}
//                 <span className="ml-2 text-[10px] text-gray-400">(change)</span>
//               </span>
//               <ChevronDown className="h-3.5 w-3.5 text-gray-500 shrink-0" />
//             </button>
//           </div>
//         ) : (
//           <div className="mt-2">
//             <span
//               className="
//         inline-block
//         px-2 py-[3px]
//         rounded-md
//         bg-green-50
//         text-green-700
//         text-[11px] font-semibold
//       "
//             >
//               {selectedLabel}
//             </span>
//           </div>
//         )}
//         {discount > 0 && (
//           <div
//             className="mt-1.5 border border-dashed px-1.5 py-1 text-[10px] font-medium leading-none"
//             style={{
//               borderColor: hexToRGBA(cardTheme.savedPrice, 0.4),
//               backgroundColor: hexToRGBA(cardTheme.savedPrice, 0.12), // light shade
//               color: hexToRGBA(cardTheme.savedPrice, 1),
//             }}
//           >
//             <p
//               className="text-[11px] font-medium mt-0.5"
//               style={{ color: cardTheme.savedPrice }}
//             >
//               Save ₹{Math.max(0, originalPrice - displayPrice).toFixed(0)}
//             </p>
//           </div>
//         )}
//       </div> */}

//       {/* PRODUCT INFO */}

//       <div
//         className="
//     px-1
//     pb-2

//     space-y-2

//     bg-white
//   "
//       >
//         {/* Category Badge */}

//         <div
//           className="
// inline-flex
// items-center
// gap-1.5

// rounded-full

// bg-green-50

// px-2
// py-1

// text-[10px]
// font-bold

// text-green-700
// "
//         >
//           <span
//             className="
// w-2
// h-2

// rounded-full

// bg-green-800
// "
//           />

//           {item?.productType || "Product"}
//         </div>

//         {/* Product Name */}

//         <h3
//           ref={titleRef}
//           onClick={!isOutOfStock ? handleOpenProduct : undefined}
//           onMouseEnter={!isOutOfStock ? () => setIsHovered(true) : undefined}
//           onMouseLeave={!isOutOfStock ? () => setIsHovered(false) : undefined}
//           className={`
// line-clamp-2
// text-[13px]

// leading-snug

// font-semibold

// transition

// ${
//   isOutOfStock
//     ? "cursor-default text-gray-400"
//     : "cursor-pointer text-gray-800 hover:text-blue-600"
// }

// `}
//         >
//           {item?.itemName}

//           {isSingleLine && selectedLabel && (
//             <span
//               className="
// font-medium
// text-gray-500
// "
//             >
//               {" "}
//               - {selectedLabel}
//             </span>
//           )}
//         </h3>

//         {/* Price */}

//         <div
//           className="
// flex
// items-center
// gap-2

// "
//         >
//           <span
//             className="
// text-[19px]
// font-bold

// "
//             style={{ color: cardTheme.price }}
//           >
//             ₹{displayPrice}
//           </span>

//           {originalPrice > displayPrice && (
//             <span
//               className="
// text-xs

// line-through

// text-gray-400
// "
//             >
//               ₹{originalPrice}
//             </span>
//           )}
//         </div>

//         {/* Variant Selector */}

//         {/*
// {
// hasVariants ? (

// <div
// onClick={(e)=>e.stopPropagation()}
// >

// <button

// type="button"

// onClick={handleOpenVariantSheet}

// className="
// w-full

// flex
// items-center
// justify-between

// px-0

// rounded-xl

// bg-gray-50

// border
// border-gray-200

// hover:bg-green-50
// hover:border-green-400

// transition-all
// "

// >

// <div
// className="
// flex
// flex-col
// items-start
// overflow-hidden
// "
// >

// <span
// className="
// text-xs
// font-bold

// text-gray-700

// truncate
// "
// >

// {selectedLabel}

// </span>

// <span
// className="
// text-[10px]

// text-green-800

// font-semibold
// "
// >

// Change option

// </span>

// </div>

// <ChevronDown
// className="
// w-4
// h-4

// text-gray-500
// "
// />

// </button>

// </div>

// ):(

// <span
// className="
// inline-flex

// w-fit

// bg-green-50

// text-green-700

// px-3
// py-1

// rounded-full

// text-xs

// font-bold
// "
// >

// {selectedLabel}

// </span>

// )

// } */}

//         {/* Variant Selector */}

//         {/* Multiple Variants - Allow Change */}

//         {hasMultipleVariants ? (
//           <div onClick={(e) => e.stopPropagation()}>
//             <button
//               type="button"
//               onClick={handleOpenVariantSheet}
//               className="
// inline-flex
// items-center
// gap-1.5

// rounded-sm

// bg-green-50

// px-2
// py-1

// text-[10px]
// font-bold

// text-green-700
// "
//             >
//               <div
//                 className="
//           flex
//           flex-col
//           items-start
//           overflow-hidden
//         "
//               >
//                 <span
//                   className="
//             text-xs
//             font-bold
//             text-gray-700
//             truncate
//           "
//                 >
//                   {selectedLabel}
//                 </span>

//                 <span
//                   className="
//             text-[10px]

//             font-semibold
//           "
//                   style={{ color: cardTheme.price }}
//                 >
//                   Change option
//                 </span>
//               </div>

//               <ChevronDown
//                 className="
//           w-4
//           h-4
//           text-gray-500
//         "
//               />
//             </button>
//           </div>
//         ) : hasSingleVariant ? (
//           /* Single Variant - Fixed */

//           <div
//             className="
// inline-flex
// items-center
// gap-1

// w-fit

// bg-gray-50

// border
// border-gray-200

// text-gray-700

// px-2
// py-1.5

// rounded-sm

// text-xs
// font-semibold
// "
//           >
//             <span>📦</span>

//             {selectedLabel}
//           </div>
//         ) : (
//           /* No Variant */

//           <span
//             className="
//       inline-flex

//       bg-gray-50

//       text-gray-500

//       px-3
//       py-1

//       rounded-sm

//       text-xs
//       font-medium
//     "
//           >
//             Standard Product
//           </span>
//         )}

//         {/* Savings */}

//         {discount > 0 && (
//           <div
//             className="mt-1.5 border border-dashed px-1.5 py-1 text-[10px] font-medium leading-none w-fit"
//             style={{
//               borderColor: hexToRGBA(cardTheme.savedPrice, 0.4),
//               backgroundColor: hexToRGBA(cardTheme.savedPrice, 0.12), // light shade
//               color: hexToRGBA(cardTheme.savedPrice, 1),
//             }}
//           >
//             <p
//               className="text-[11px] font-medium mt-0.5"
//               style={{ color: cardTheme.savedPrice }}
//             >
//               💚 Save ₹{Math.max(0, originalPrice - displayPrice).toFixed(0)}
//             </p>
//           </div>
//         )}
//       </div>
//       {isVariantSheetOpen &&
//         String(activePopupProduct?._id) === String(item?._id) && (
//           <div
//             className="fixed inset-0 z-[999] bg-black/30"
//             onClick={() => setIsVariantSheetOpen(false)}
//           >
//             <div
//               className="absolute bottom-0 left-0 right-0 mx-auto w-full max-w-md rounded-t-[20px] bg-white shadow-2xl"
//               onClick={(e) => e.stopPropagation()}
//             >
//               <div className="flex items-start gap-3 border-b border-[#ececec] p-4">
//                 <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#ececec] bg-[#f8f8f8]">
//                   <img
//                     src={activePopupSelection.image}
//                     alt={item?.itemName}
//                     className="h-full w-full object-contain"
//                   />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <h3 className="truncate text-[16px] font-bold text-[#2b2b2b]">
//                     {activePopupSelection.title}
//                   </h3>

//                   <p className="mt-0.5 line-clamp-1 text-[14px] text-[#4b5563]">
//                     {activePopupSelection.subtitle}
//                   </p>

//                   {!!activePopupSelection.label && (
//                     <p
//                       className="mt-0.5 text-[12px] font-medium text-[#0b8f43]"
//                       style={{
//                         color: cardTheme.badgeBg,
//                       }}
//                     >
//                       {activePopupSelection.label}
//                     </p>
//                   )}

//                   <div className="mt-1 flex items-center gap-1.5">
//                     <span className="text-[18px] font-bold text-[#1f2937]">
//                       ₹{activePopupSelection.price}
//                     </span>

//                     {activePopupSelection.originalPrice >
//                       activePopupSelection.price && (
//                       <span className="text-[11px] text-[#8a8a8a] line-through">
//                         ₹{activePopupSelection.originalPrice}
//                       </span>
//                     )}
//                   </div>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => setIsVariantSheetOpen(false)}
//                   className="text-[22px] leading-none text-gray-400"
//                 >
//                   ×
//                 </button>
//               </div>

//               <div className="px-4 pt-3 pb-2">
//                 <p className="text-[13px] font-medium text-[#5b5b5b]">
//                   {isClothing
//                     ? "Choose a Size"
//                     : isFootwear
//                       ? "Choose a Size"
//                       : "Choose a Pack Size"}
//                 </p>
//               </div>

//               <div className="max-h-[55vh] overflow-y-auto px-3 pb-4">
//                 {isGrocery &&
//                   item.variants.map((variant) => {
//                     const selection = {
//                       type: "Grocery",
//                       variantId: variant._id,
//                       label: variant.label || variant.size,
//                       price: variant.offerPrice ?? variant.price,
//                       originalPrice: variant.price,
//                       offerPrice: variant.offerPrice ?? null,
//                       discount:
//                         variant.discount ??
//                         (variant.price && variant.offerPrice
//                           ? Math.round(
//                               ((variant.price - variant.offerPrice) /
//                                 variant.price) *
//                                 100,
//                             )
//                           : 0),
//                       stock: variant.stock,
//                       ImageType: variant.ImageType,
//                       ImageAddress: variant.ImageAddress ?? [],
//                       images: variant.images ?? [],
//                     };

//                     const variantCartKey = buildCartKey(item, selection);
//                     const qty = getItemQuantity?.(variantCartKey) || 0;
//                     const offerPrice = selection.price;
//                     const oldPrice = selection.originalPrice;
//                     const rowDiscount = selection.discount;

//                     return (
//                       <div
//                         key={variant._id}
//                         onClick={() => setSelectedVariant(variant)}
//                         className={`mb-3 cursor-pointer rounded-[10px] border p-3 ${
//                           String(selectedVariant?._id) === String(variant._id)
//                             ? "border-[#b7d98b] bg-[#f5faec]"
//                             : "border-[#ececec] bg-white"
//                         }`}
//                       >
//                         <div className="flex items-center justify-between gap-3">
//                           <div className="min-w-0 flex-1">
//                             <p className="text-[13px] font-medium text-[#333]">
//                               {variant.label || variant.size}
//                             </p>

//                             <div className="mt-1 flex items-center gap-1.5 flex-wrap">
//                               <span className="text-[18px] font-bold text-[#2b2b2b]">
//                                 ₹{offerPrice}
//                               </span>

//                               {oldPrice > offerPrice && (
//                                 <span className="text-[11px] text-[#8a8a8a] line-through">
//                                   ₹{oldPrice}
//                                 </span>
//                               )}

//                               {rowDiscount > 0 && (
//                                 <span
//                                   className="rounded bg-[#8ab84f] px-1.5 py-[1px] text-[9px] font-bold text-white"
//                                   style={{
//                                     borderColor: hexToRGBA(
//                                       cardTheme.savedPrice,
//                                       0.4,
//                                     ),
//                                     backgroundColor: hexToRGBA(
//                                       cardTheme.savedPrice,
//                                       0.12,
//                                     ), // light shade
//                                     color: hexToRGBA(cardTheme.savedPrice, 1),
//                                   }}
//                                 >
//                                   {rowDiscount}% OFF
//                                 </span>
//                               )}
//                             </div>
//                           </div>

//                           {qty > 0 ? (
//                             <div className="flex h-8 items-center overflow-hidden rounded-[2px] bg-[#0b8f43] px-1 text-white">
//                               <button
//                                 type="button"
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   setSelectedVariant(variant);
//                                   updateQuantity?.(variantCartKey, qty - 1);
//                                 }}
//                                 className="flex h-7 w-7 items-center justify-center"
//                               >
//                                 -
//                               </button>

//                               <span className="min-w-[18px] text-center text-[12px] font-semibold">
//                                 {qty}
//                               </span>

//                               <button
//                                 type="button"
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   setSelectedVariant(variant);
//                                   addToCart?.(item, selection, 1);
//                                 }}
//                                 className="flex h-7 w-7 items-center justify-center"
//                               >
//                                 +
//                               </button>
//                             </div>
//                           ) : (
//                             <button
//                               type="button"
//                               onClick={(e) => {
//                                 e.stopPropagation();
//                                 setSelectedVariant(variant);
//                                 addToCart?.(item, selection, 1);
//                               }}
//                               className="h-8 min-w-[70px] rounded-[2px] bg-[#0b8f43] px-3 text-[13px] font-semibold text-white"
//                               style={{
//                                 borderColor: hexToRGBA(cardTheme.btnBg, 0.9),
//                                 backgroundColor: hexToRGBA(
//                                   cardTheme.btnBg,
//                                   0.82,
//                                 ), // light shade
//                                 color: hexToRGBA(cardTheme.btnText, 1),
//                               }}
//                             >
//                               Add
//                             </button>
//                           )}
//                         </div>
//                       </div>
//                     );
//                   })}

//                 {isClothing &&
//                   item.sizes.map((size) => {
//                     const selection = {
//                       type: "Clothing",
//                       variantId: size._id,
//                       label: size.size || size.label,
//                       price: size.offerPrice ?? size.price,
//                       originalPrice: size.price,
//                       offerPrice: size.offerPrice ?? null,
//                       discount:
//                         size.discount ??
//                         (size.price && size.offerPrice
//                           ? Math.round(
//                               ((size.price - size.offerPrice) / size.price) *
//                                 100,
//                             )
//                           : 0),
//                       stock: size.stock,
//                       ImageType: size.ImageType,
//                       ImageAddress: size.ImageAddress ?? [],
//                       images: size.images ?? [],
//                     };

//                     const sizeCartKey = buildCartKey(item, selection);
//                     const qty = getItemQuantity?.(sizeCartKey) || 0;

//                     return (
//                       <div
//                         key={size._id}
//                         onClick={() => setSelectedSize(size)}
//                         className={`mb-3 cursor-pointer rounded-[10px] border p-3 ${
//                           String(selectedSize?._id) === String(size._id)
//                             ? "border-[#c7c7c7] bg-[#f5faec]"
//                             : "border-[#ececec] bg-white"
//                         }`}
//                       >
//                         <div className="flex items-center justify-between gap-3">
//                           {/* <div className="min-w-0 flex-1">
//                           <p className="text-[13px] font-medium text-[#333]">
//                             {size.size || size.label}
//                           </p>

//                           <div className="mt-1 flex items-center gap-1.5 flex-wrap">
//                             <span className="text-[18px] font-bold text-[#2b2b2b]">
//                               ₹{selection.price}
//                             </span>

//                             {selection.originalPrice > selection.price && (
//                               <span className="text-[11px] text-[#8a8a8a] line-through">
//                                 ₹{selection.originalPrice}
//                               </span>
//                             )}

//                             {selection.discount > 0 && (
//                               <span className="rounded bg-[#8ab84f] px-1.5 py-[1px] text-[9px] font-bold text-white">
//                                 {selection.discount}% OFF
//                               </span>
//                             )}
//                           </div>
//                         </div> */}
//                           <PriceBlock
//                             price={selection.price}
//                             original={selection.originalPrice}
//                             discount={selection.discount}
//                           />
//                           {qty > 0 ? (
//                             <div
//                               className="flex h-8 items-center overflow-hidden rounded-[2px] bg-[#0b8f43] px-1 text-white"
//                               style={{
//                                 borderColor: hexToRGBA(cardTheme.btnBg, 0.9),
//                                 backgroundColor: hexToRGBA(
//                                   cardTheme.btnBg,
//                                   0.82,
//                                 ),
//                                 color: hexToRGBA(cardTheme.btnText, 1),
//                               }}
//                             >
//                               <button
//                                 type="button"
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   setSelectedSize(size);
//                                   updateQuantity?.(sizeCartKey, qty - 1);
//                                 }}
//                                 className="flex h-7 w-7 items-center justify-center"
//                               >
//                                 -
//                               </button>

//                               <span className="min-w-[18px] text-center text-[12px] font-semibold">
//                                 {qty}
//                               </span>

//                               <button
//                                 type="button"
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   setSelectedSize(size);
//                                   addToCart?.(item, selection, 1);
//                                 }}
//                                 className="flex h-7 w-7 items-center justify-center"
//                               >
//                                 +
//                               </button>
//                             </div>
//                           ) : (
//                             <button
//                               type="button"
//                               onClick={(e) => {
//                                 e.stopPropagation();
//                                 setSelectedSize(size);
//                                 addToCart?.(item, selection, 1);
//                               }}
//                               className="h-8 min-w-[70px] rounded-[2px] bg-[#0b8f43] px-3 text-[13px] font-semibold text-white"
//                               style={{
//                                 borderColor: hexToRGBA(cardTheme.btnBg, 0.9),
//                                 backgroundColor: hexToRGBA(
//                                   cardTheme.btnBg,
//                                   0.82,
//                                 ),
//                                 color: hexToRGBA(cardTheme.btnText, 1),
//                               }}
//                             >
//                               Add
//                             </button>
//                           )}
//                         </div>
//                       </div>
//                     );
//                   })}

//                 {isFootwear &&
//                   item.footwearVariants.map((size) => (
//                     <div
//                       key={size._id}
//                       className={`mb-3 rounded-[10px] border p-3 ${
//                         String(selectedFootwearSize?._id) === String(size._id)
//                           ? "border-[#c7c7c7] bg-[#f5faec]"
//                           : "border-[#ececec] bg-white"
//                       }`}
//                     >
//                       <div className="mb-2 text-[13px] font-semibold text-[#333]">
//                         Size {size.size}
//                       </div>

//                       <div className="flex flex-wrap gap-2">
//                         {size.colors?.map((color) => {
//                           const isSelectedColor =
//                             String(selectedFootwearSize?._id) ===
//                               String(size._id) &&
//                             String(selectedFootwearColor?._id) ===
//                               String(color._id);

//                           const selection = {
//                             type: "Footwear",
//                             sizeId: size._id,
//                             colorId: color._id,
//                             size: size.size,
//                             colorName: color.colorName || color.color,
//                             colorCode: color.colorCode,
//                             label: `${size.size} / ${color.colorName || color.color || ""}`,
//                             price: color.offerPrice ?? color.price,
//                             originalPrice: color.price,
//                             offerPrice: color.offerPrice ?? null,
//                             discount:
//                               color.discount ??
//                               (color.price && color.offerPrice
//                                 ? Math.round(
//                                     ((color.price - color.offerPrice) /
//                                       color.price) *
//                                       100,
//                                   )
//                                 : 0),
//                             stock: color.stock,
//                             ImageType: color.ImageType,
//                             ImageAddress: color.ImageAddress ?? [],
//                             images: color.images ?? [],
//                           };

//                           const footwearCartKey = buildCartKey(item, selection);
//                           const qty = getItemQuantity?.(footwearCartKey) || 0;

//                           return (
//                             <div
//                               key={color._id}
//                               onClick={() => {
//                                 setSelectedFootwearSize(size);
//                                 setSelectedFootwearColor(color);
//                               }}
//                               className={`flex flex-col items-start w-full justify-start gap-3 rounded-[10px] border p-3 transition ${
//                                 isSelectedColor
//                                   ? "border-[#46ad71] bg-[#e0f3c9]"
//                                   : "border-[#a8a8a8] bg-white"
//                               }`}
//                             >
//                               {/* 🔹 LEFT: SIZE + COLOR */}
//                               <div className="flex items-center gap-2 min-w-0 flex-1 w-full">
//                                 {/* Color dot */}
//                                 <span
//                                   className="h-7 w-7 rounded-full border border-gray-500 shrink-0"
//                                   style={{
//                                     backgroundColor: color.colorCode || "#ccc",
//                                   }}
//                                 />

//                                 {/* Label */}
//                                 <div className="flex flex-col leading-tight">
//                                   <span className="text-[12px] font-semibold text-[#222] truncate">
//                                     {size.size} /{" "}
//                                     {color.colorName || color.color}
//                                   </span>

//                                   <span className="text-[10px] text-gray-500">
//                                     {color.stock > 0
//                                       ? "In Stock"
//                                       : "Out of Stock"}
//                                   </span>
//                                 </div>
//                               </div>

//                               <div className="flex justify-between w-full">
//                                 {/* 🔹 MIDDLE: PRICE */}
//                                 <div className="flex flex-col items-end">
//                                   <PriceBlock
//                                     price={selection.price}
//                                     original={selection.originalPrice}
//                                     discount={selection.discount}
//                                   />
//                                 </div>

//                                 {/* 🔹 RIGHT: ACTION */}
//                                 {qty > 0 ? (
//                                   <div
//                                     className="flex h-8 items-center overflow-hidden rounded-md px-1"
//                                     style={{
//                                       borderColor: hexToRGBA(
//                                         cardTheme.btnBg,
//                                         0.9,
//                                       ),
//                                       backgroundColor: hexToRGBA(
//                                         cardTheme.btnBg,
//                                         0.82,
//                                       ),
//                                       color: hexToRGBA(cardTheme.btnText, 1),
//                                     }}
//                                   >
//                                     <button
//                                       onClick={(e) => {
//                                         e.stopPropagation();
//                                         updateQuantity?.(
//                                           footwearCartKey,
//                                           qty - 1,
//                                         );
//                                       }}
//                                       className="flex h-7 w-7 items-center justify-center"
//                                     >
//                                       -
//                                     </button>

//                                     <span className="min-w-[18px] text-center text-[12px] font-semibold">
//                                       {qty}
//                                     </span>

//                                     <button
//                                       onClick={(e) => {
//                                         e.stopPropagation();
//                                         addToCart?.(item, selection, 1);
//                                       }}
//                                       className="flex h-7 w-7 items-center justify-center"
//                                     >
//                                       +
//                                     </button>
//                                   </div>
//                                 ) : (
//                                   <button
//                                     onClick={(e) => {
//                                       e.stopPropagation();
//                                       addToCart?.(item, selection, 1);
//                                     }}
//                                     className="h-8 min-w-[60px] rounded-sm px-3 text-[12px] font-semibold flex place-items-center justify-center gap-1"
//                                     style={{
//                                       borderColor: hexToRGBA(
//                                         cardTheme.btnBg,
//                                         0.9,
//                                       ),
//                                       backgroundColor: hexToRGBA(
//                                         cardTheme.btnBg,
//                                         0.82,
//                                       ),
//                                       color: hexToRGBA(cardTheme.btnText, 1),
//                                     }}
//                                   >
//                                     <IoAdd /> Add
//                                   </button>
//                                 )}
//                               </div>
//                             </div>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   ))}

//                 {isElectronics &&
//                   item.electronicsVariants.map((variant) => {
//                     const selection = {
//                       type: "Electronics",
//                       variantId: variant._id,
//                       label: variant.label || variant.size,
//                       price: variant.offerPrice ?? variant.price,
//                       originalPrice: variant.price,
//                       offerPrice: variant.offerPrice ?? null,
//                       discount:
//                         variant.discount ??
//                         (variant.price && variant.offerPrice
//                           ? Math.round(
//                               ((variant.price - variant.offerPrice) /
//                                 variant.price) *
//                                 100,
//                             )
//                           : 0),
//                       stock: variant.stock,
//                       ImageType: variant.ImageType,
//                       ImageAddress: variant.ImageAddress ?? [],
//                       images: variant.images ?? [],
//                     };

//                     const variantCartKey = buildCartKey(item, selection);
//                     const qty = getItemQuantity?.(variantCartKey) || 0;
//                     const offerPrice = selection.price;
//                     const oldPrice = selection.originalPrice;
//                     const rowDiscount = selection.discount;

//                     return (
//                       <div
//                         key={variant._id}
//                         onClick={() => setSelectedElectronics(variant)}
//                         className={`mb-3 cursor-pointer rounded-[10px] border p-3 ${
//                           String(selectedElectronics?._id) ===
//                           String(variant._id)
//                             ? "border-[#b7d98b] bg-[#f5faec]"
//                             : "border-[#ececec] bg-white"
//                         }`}
//                       >
//                         <div className="flex items-center justify-between gap-3">
//                           <div className="min-w-0 flex-1">
//                             <p className="text-[13px] font-medium text-[#333]">
//                               {variant.label || variant.size}
//                             </p>

//                             <div className="mt-1 flex items-center gap-1.5 flex-wrap">
//                               <span className="text-[18px] font-bold text-[#2b2b2b]">
//                                 ₹{offerPrice}
//                               </span>

//                               {oldPrice > offerPrice && (
//                                 <span className="text-[11px] text-[#8a8a8a] line-through">
//                                   ₹{oldPrice}
//                                 </span>
//                               )}

//                               {rowDiscount > 0 && (
//                                 <span
//                                   className="rounded bg-[#8ab84f] px-1.5 py-[1px] text-[9px] font-bold text-white"
//                                   style={{
//                                     borderColor: hexToRGBA(
//                                       cardTheme.savedPrice,
//                                       0.4,
//                                     ),
//                                     backgroundColor: hexToRGBA(
//                                       cardTheme.savedPrice,
//                                       0.12,
//                                     ), // light shade
//                                     color: hexToRGBA(cardTheme.savedPrice, 1),
//                                   }}
//                                 >
//                                   {rowDiscount}% OFF
//                                 </span>
//                               )}
//                             </div>
//                           </div>

//                           {qty > 0 ? (
//                             <div className="flex h-8 items-center overflow-hidden rounded-[2px] bg-[#0b8f43] px-1 text-white">
//                               <button
//                                 type="button"
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   setSelectedElectronics(variant);
//                                   updateQuantity?.(variantCartKey, qty - 1);
//                                 }}
//                                 className="flex h-7 w-7 items-center justify-center"
//                               >
//                                 -
//                               </button>

//                               <span className="min-w-[18px] text-center text-[12px] font-semibold">
//                                 {qty}
//                               </span>

//                               <button
//                                 type="button"
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   setSelectedElectronics(variant);
//                                   addToCart?.(item, selection, 1);
//                                 }}
//                                 className="flex h-7 w-7 items-center justify-center"
//                               >
//                                 +
//                               </button>
//                             </div>
//                           ) : (
//                             <button
//                               type="button"
//                               onClick={(e) => {
//                                 e.stopPropagation();
//                                 setSelectedElectronics(variant);
//                                 addToCart?.(item, selection, 1);
//                               }}
//                               className="h-8 min-w-[70px] rounded-[2px] bg-[#0b8f43] px-3 text-[13px] font-semibold text-white"
//                               style={{
//                                 borderColor: hexToRGBA(cardTheme.btnBg, 0.9),
//                                 backgroundColor: hexToRGBA(
//                                   cardTheme.btnBg,
//                                   0.82,
//                                 ), // light shade
//                                 color: hexToRGBA(cardTheme.btnText, 1),
//                               }}
//                             >
//                               Add
//                             </button>
//                           )}
//                         </div>
//                       </div>
//                     );
//                   })}
//               </div>
//             </div>
//           </div>
//         )}
//     </div>
//   );
// };
// const Dynamic_LatestProducts = ({
//   Items,
//   DynamicStyling,
//   Categories,
//   Shop,
// }) => {
//   let { addToCart } = useContext(AppContext);
//   const navbarStyling =
//     DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};
//   // Get latest 10
//   const latest10 = useMemo(() => {
//     return [...Items]
//       .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
//       .slice(0, 10);
//   }, [Items]);
//   // CUSTOM NEXT ARROW
//   const NextArrow = ({ onClick }) => {
//     return (
//       <button
//         onClick={onClick}
//         className="absolute right-[-10px] top-1/2 -translate-y-1/2
//              shadow-lg border border-gray-200
//              w-8 h-8 rounded-full flex items-center justify-center
//              hover:bg-gray-100 transition z-20"
//         style={{
//           backgroundColor: navbarStyling?.backgroundColor,
//           color: navbarStyling?.textColor,
//         }}
//       >
//         <span className=" text-3xl">›</span>
//       </button>
//     );
//   };

//   // CUSTOM PREV ARROW
//   const PrevArrow = ({ onClick }) => {
//     return (
//       <button
//         onClick={onClick}
//         className="absolute left-[-10px] top-1/2 -translate-y-1/2
//        shadow-lg border border-gray-200
//       w-8 h-8 rounded-full flex items-center justify-center
//       hover:bg-gray-100 transition z-20"
//         style={{
//           backgroundColor: navbarStyling?.backgroundColor,
//           color: navbarStyling?.textColor,
//         }}
//       >
//         <span className=" text-3xl">‹</span>
//       </button>
//     );
//   };

//   const latestSliderSettings = {
//     dots: true,
//     infinite: latest10.length > 1,
//     speed: 600,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     arrows: true,
//     autoplay: true,
//     autoplaySpeed: 4500,
//     cssEase: "ease",
//     pauseOnHover: true,

//     responsive: [
//       {
//         breakpoint: 1280,
//         settings: {
//           slidesToShow: 4,
//           slidesToScroll: 1,
//         },
//       },
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 3,
//           slidesToScroll: 1,
//         },
//       },
//       {
//         breakpoint: 768,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 1,
//           arrows: false,
//         },
//       },
//       {
//         breakpoint: 480,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 1,
//           arrows: false,
//         },
//       },
//     ],
//   };
//   const [openVariantId, setOpenVariantId] = useState(null);
//   const scrollRef = useRef(null);

//   const scrollLeft = () => {
//     if (!scrollRef.current) return;
//     scrollRef.current.scrollBy({
//       left: -300,
//       behavior: "smooth",
//     });
//   };

//   const scrollRight = () => {
//     if (!scrollRef.current) return;
//     scrollRef.current.scrollBy({
//       left: 300,
//       behavior: "smooth",
//     });
//   };
//   return (
//     <div className="w-full px-0 sm:px-6 py-2 bg-[#f7f7f7] relative max-w-8xl mx-auto">
//       {/* PRODUCT SECTION HEADER */}

//       <div
//         className="
//     flex
//     items-center
//     justify-between

//     mb-6
//     px-2
//     relative
//   "
//       >
//         {/* LEFT TITLE */}

//         <div>
//           {/* Badge */}

//           <div
//             className="
//         inline-flex
//         items-center
//         gap-1.5
// absolute right-1
//         bg-green-50

//         border
//         border-green-200

//         text-green-700

//         px-3
//         py-1

//         rounded-full

//         text-xs
//         font-bold

//         mb-2
//         sm:hidden
//       "
//           >
//             ⚡ New Collection
//           </div>

//           <h2
//             className="
//         text-2xl
//         sm:text-4xl

//         font-black

//         text-gray-900

//         tracking-tight
//       "
//           >
//             Fresh Arrivals
//           </h2>

//           <p
//             className="
//         mt-1

//         text-xs
//         sm:text-sm

//         text-gray-500
//       "
//           >
//             🛍️ Explore our latest products picked just for you
//           </p>
//         </div>

//         {/* RIGHT ACTIONS */}

//         <div
//           className="
//       flex
//       items-center
//       gap-3
//     "
//         >
//           {/* Arrows */}

//           {latest10.length > 4 && (
//             <div
//               className="
//           hidden
//           sm:flex
//           gap-2
//         "
//             >
//               {/* LEFT */}

//               <button
//                 onClick={scrollLeft}
//                 className="
//             w-10
//             h-10

//             rounded-full

//             bg-white

//             border
//             border-gray-200

//             shadow-md

//             flex
//             items-center
//             justify-center

//             text-gray-700

//             hover:bg-[#35A853]
//             hover:text-white
//             hover:border-[#35A853]

//             transition-all
//             duration-300
//           "
//               >
//                 ‹
//               </button>

//               {/* RIGHT */}

//               <button
//                 onClick={scrollRight}
//                 className="
//             w-10
//             h-10

//             rounded-full

//             bg-[#35A853]

//             text-white

//             shadow-lg
//             shadow-green-200

//             flex
//             items-center
//             justify-center

//             hover:-translate-y-1

//             transition-all
//           "
//               >
//                 ›
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//       {/* PRODUCTS SCROLL CONTAINER */}
//       <div
//         ref={scrollRef}
//         className="
//         flex
//         gap-6
//         sm:gap-4
//         overflow-x-auto
//         scroll-smooth
//         no-scrollbar
//         px-2
//       "
//       >
//         {latest10.map((item) => (
//           <div
//             key={item._id}
//             className="min-w-[180px] sm:min-w-[250px] md:min-w-[250px]"
//           >
//             <div className="block sm:hidden">
//               <OffersProductCard
//                 item={item}
//                 Categories={Categories}
//                 Shop={Shop}
//                 addToCart={addToCart}
//               />
//             </div>

//             <div className="hidden sm:block">
//               <OffersProductCard
//                 item={item}
//                 navbarStyling={navbarStyling}
//                 Categories={Categories}
//                 openVariantId={openVariantId}
//                 setOpenVariantId={setOpenVariantId}
//                 Shop={Shop}
//                 addToCart={addToCart}
//               />
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Dynamic_LatestProducts;
import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  Plus,
  Minus,
  ChevronDown,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { AppContext } from "../../../../../../../Context/Global_Context";
import ProductCard from "./ProductCard";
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
const Dynamic_LatestProducts = ({
  Items = [],
  DynamicStyling,
  Categories = [],
  Shop,
  title = "Latest Products",
  subtitle = "Handpicked favourites, ready for your cart",
  limit = 10,
}) => {
  const products = useMemo(() => {
    return [...(Array.isArray(Items) ? Items : [])]
      .sort((a, b) => new Date(b?.createdAt || 0) - new Date(a?.createdAt || 0))
      .slice(0, limit);
  }, [Items, limit]);

  const navigate = useNavigate();
  const scrollRef = useRef(null);
  const canScroll = products.length > 1;
  const navbarTheme =
    DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * Math.max(scrollRef.current.clientWidth * 0.75, 240),
      behavior: "smooth",
    });
  };

  if (!products.length) return null;

  return (
    <section
      className="mx-auto w-full max-w-8xl bg-white px-3 py-4 sm:px-5 sm:py-5 lg:px-7"
      aria-label={title}
    >
      <div className="mb-3 flex items-end justify-between gap-3 sm:mb-4">
        <div className="min-w-0">
          <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.18em] text-emerald-800 sm:text-[10px]">
            Explore our collection
          </span>
          <h2 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-[10px] text-slate-500 sm:text-xs">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {canScroll && (
            <div className="hidden items-center gap-1 sm:flex">
              <button
                type="button"
                aria-label="Scroll products left"
                onClick={() => scroll(-1)}
                className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-emerald-600 hover:text-emerald-700"
              >
                <ChevronLeft size={17} />
              </button>
              <button
                type="button"
                aria-label="Scroll products right"
                onClick={() => scroll(1)}
                className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-emerald-600 hover:text-emerald-700"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              const username = Shop?.shopUsername || Shop?.username;
              if (username) navigate(`/${username}/products`);
            }}
            className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 transition hover:text-emerald-600 sm:text-xs"
          >
            View all <ChevronRight size={14} />
          </button>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="flex snap-x snap-mandatory gap-1.5 sm:gap-3 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((item) => (
          <div
            key={item?._id}
            className="w-[184px] shrink-0 snap-start min-[380px]:w-[186px] sm:w-[190px] md:w-[194px] lg:w-[200px] shadow-sm"
          >
            <ProductCard item={item} Categories={Categories} Shop={Shop} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Dynamic_LatestProducts;
