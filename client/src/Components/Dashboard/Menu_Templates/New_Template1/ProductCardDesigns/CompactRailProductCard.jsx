// import React, { useContext, useEffect, useMemo, useState } from "react";
// import { ChevronDown, Plus } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import {   Minus } from "lucide-react";
// import { AppContext } from "../../../../../../Context/Global_Context";
// export const CompactRailProductCard = ({
//   item,
//   Categories = [],
// }) => {
//   let{  addToCart,
//   getItemQuantity,
//   updateQuantity,
//   removeFromCart,buildCartKey,isVariantSheetOpen, setIsVariantSheetOpen,activePopupProduct, setActivePopupProduct}=useContext(AppContext)
//   const navigate = useNavigate();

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

//   const [selectedFootwearColor, setSelectedFootwearColor] = useState(null);

//   useEffect(() => {
//     if (isFootwear && selectedFootwearSize) {
//       const nextColor =
//         selectedFootwearSize.colors?.find((c) => c.stock > 0) ||
//         selectedFootwearSize.colors?.[0] ||
//         null;
//       setSelectedFootwearColor(nextColor);
//     }
//   }, [isFootwear, selectedFootwearSize]);

//   const activeSource = useMemo(() => {
//     if (isFootwear)
//       return selectedFootwearColor || selectedFootwearSize || item;
//     if (isClothing) return selectedSize || item;
//     if (isGrocery) return selectedVariant || item;
//     return item;
//   }, [
//     isFootwear,
//     isClothing,
//     isGrocery,
//     selectedFootwearColor,
//     selectedFootwearSize,
//     selectedSize,
//     selectedVariant,
//     item,
//   ]);

//   const displayPrice =
//     activeSource?.offerPrice ?? activeSource?.price ?? item?.price ?? 0;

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
//       : item?.stock <= 0;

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

//     return "/placeholder.png";
//   }, [activeSource, item]);

//   const selectedLabel = useMemo(() => {
//     if (isFootwear) {
//       const sizeLabel = selectedFootwearSize?.size || "";
//       const colorLabel =
//         selectedFootwearColor?.colorName || selectedFootwearColor?.color || "";
//       return [sizeLabel, colorLabel].filter(Boolean).join(" / ");
//     }

//     if (isClothing) {
//       return selectedSize?.size || selectedSize?.label || "";
//     }

//     if (isGrocery) {
//       return selectedVariant?.label || selectedVariant?.size || "";
//     }

//     return item?.unit || item?.label || "1 pc";
//   }, [
//     isFootwear,
//     isClothing,
//     isGrocery,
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
//         discount: selectedFootwearColor.discount ?? 0,
//         stock: selectedFootwearColor.stock,
//         sku: selectedFootwearColor.sku,
//         ImageType: selectedFootwearColor.ImageType,
//         ImageAddress: selectedFootwearColor.ImageAddress ?? [],
//         images: selectedFootwearColor.images ?? [],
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
//       };
//     }

//     return null;
//   }, [
//     isFootwear,
//     isClothing,
//     isGrocery,
//     selectedFootwearSize,
//     selectedFootwearColor,
//     selectedSize,
//     selectedVariant,
//   ]);
// // const cartQty = useMemo(() => {
// //   if (!getItemQuantity) return 0;
// //   return getItemQuantity(item._id, resolvedSelection);
// // }, [getItemQuantity, item._id, resolvedSelection]);

// // const cartQty = getItemQuantity?.(item._id, resolvedSelection) || 0;

// // const handleAdd = (e) => {
// //   e.stopPropagation();
// //   if (isOutOfStock) return;
// //   addToCart?.(item, resolvedSelection);
// // };
// const cartKey = buildCartKey(item, resolvedSelection);
// const cartQty = getItemQuantity(cartKey);
// const handleAdd = (e) => {
//   e.stopPropagation();
//   if (isOutOfStock) return;
//   addToCart(item, resolvedSelection, 1);
// };

// const handleIncrease = (e) => {
//   e.stopPropagation();
//   if (isOutOfStock) return;
//   updateQuantity(cartKey, cartQty + 1);
// };

// const handleDecrease = (e) => {
//   e.stopPropagation();
//   updateQuantity(cartKey, cartQty - 1);
// };
//   const category = Categories.find((cat) => cat._id === item.parentCategory);

//   const productUrl = category
//     ? `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`
//     : "#";

//   const handleOpenProduct = () => {
//     if (productUrl !== "#") navigate(productUrl);
//   };

//   // const handleAdd = (e) => {
//   //   e.stopPropagation();
//   //   if (isOutOfStock) return;
//   //   addToCart?.(item, resolvedSelection);
//   // };
//   const productTypeStyles = {
//     Grocery: {
//       dot: "bg-[#caa300]",
//       text: "text-[#7c6f32]",
//       label: "Fresh",
//       bg: "bg-[#fff8db]",
//     },
//     Clothing: {
//       dot: "bg-[#e11d48]",
//       text: "text-[#9f1239]",
//       label: "Fashion",
//       bg: "bg-[#ffe4ec]",
//     },
//     Footwear: {
//       dot: "bg-[#2563eb]",
//       text: "text-[#1d4ed8]",
//       label: "Footwear",
//       bg: "bg-[#e8f0ff]",
//     },
//     Electronics: {
//       dot: "bg-[#7c3aed]",
//       text: "text-[#6d28d9]",
//       label: "Electronics",
//       bg: "bg-[#f1e8ff]",
//     },
//     Pharmacy: {
//       dot: "bg-[#059669]",
//       text: "text-[#047857]",
//       label: "Pharmacy",
//       bg: "bg-[#dcfce7]",
//     },
//     default: {
//       dot: "bg-[#6b7280]",
//       text: "text-[#4b5563]",
//       label: "Product",
//       bg: "bg-[#f3f4f6]",
//     },
//   };

//   const typeStyle =
//     productTypeStyles[item?.productType] || productTypeStyles.default;

//     const handleOpenVariantSheet = (e) => {
//   e.stopPropagation();

//   console.log(isGrocery)
//   if (isGrocery && !selectedVariant && item?.variants?.length) {
//     setSelectedVariant(item.variants[0]);
//   }

//   if (isClothing && !selectedSize && item?.sizes?.length) {
//     setSelectedSize(item.sizes[0]);
//   }

//   if (isFootwear && item?.footwearVariants?.length) {
//     const firstSize = selectedFootwearSize || item.footwearVariants[0];
//     setSelectedFootwearSize(firstSize);

//     if (firstSize?.colors?.length) {
//       const firstColor =
//         selectedFootwearColor ||
//         firstSize.colors.find((c) => c.stock > 0) ||
//         firstSize.colors[0];

//       setSelectedFootwearColor(firstColor || null);
//     }
//   }

//   setIsVariantSheetOpen(true);
// };
// const activePopupSelection = React.useMemo(() => {
//   if (isGrocery && selectedVariant) {
//     return {
//       title: item?.brand || item?.shopName || "Product",
//       subtitle: item?.itemName,
//       label: selectedVariant?.label || selectedVariant?.size || "",
//       price: selectedVariant?.offerPrice ?? selectedVariant?.price ?? 0,
//       originalPrice: selectedVariant?.price ?? 0,
//       image:
//         selectedVariant?.ImageAddress?.[0] ||
//         selectedVariant?.images?.[0]?.url ||
//         item?.ImageAddress?.[0] ||
//         item?.images?.[0]?.url ||
//         item?.image?.url ||
//         "/placeholder.png",
//     };
//   }

//   if (isClothing && selectedSize) {
//     return {
//       title: item?.brand || item?.shopName || "Product",
//       subtitle: item?.itemName,
//       label: selectedSize?.size || selectedSize?.label || "",
//       price: selectedSize?.offerPrice ?? selectedSize?.price ?? 0,
//       originalPrice: selectedSize?.price ?? 0,
//       image:
//         selectedSize?.ImageAddress?.[0] ||
//         selectedSize?.images?.[0]?.url ||
//         item?.ImageAddress?.[0] ||
//         item?.images?.[0]?.url ||
//         item?.image?.url ||
//         "/placeholder.png",
//     };
//   }

//   if (isFootwear && selectedFootwearSize && selectedFootwearColor) {
//     return {
//       title: item?.brand || item?.shopName || "Product",
//       subtitle: item?.itemName,
//       label: `Size ${selectedFootwearSize?.size}${
//         selectedFootwearColor?.colorName || selectedFootwearColor?.color
//           ? ` / ${selectedFootwearColor?.colorName || selectedFootwearColor?.color}`
//           : ""
//       }`,
//       price:
//         selectedFootwearColor?.offerPrice ??
//         selectedFootwearColor?.price ??
//         0,
//       originalPrice: selectedFootwearColor?.price ?? 0,
//       image:
//         selectedFootwearColor?.ImageAddress?.[0] ||
//         selectedFootwearColor?.images?.[0]?.url ||
//         item?.ImageAddress?.[0] ||
//         item?.images?.[0]?.url ||
//         item?.image?.url ||
//         "/placeholder.png",
//     };
//   }

//   return {
//     title: item?.brand || item?.shopName || "Product",
//     subtitle: item?.itemName,
//     label: "",
//     price: item?.offerPrice ?? item?.price ?? 0,
//     originalPrice: item?.price ?? 0,
//     image:
//       item?.ImageAddress?.[0] ||
//       item?.images?.[0]?.url ||
//       item?.image?.url ||
//       "/placeholder.png",
//   };
// }, [
//   item,
//   isGrocery,
//   isClothing,
//   isFootwear,
//   selectedVariant,
//   selectedSize,
//   selectedFootwearSize,
//   selectedFootwearColor,
// ]);
//   return (
//     <div
//       onClick={handleOpenProduct}
//       className="shrink-0 rounded-[5px] bg-white border border-gray-300 "
//     >
//       {/* IMAGE BLOCK */}
//       <div className="relative rounded-[8px] border border-[#e8e8e8] bg-[#fafafa] p-2">
//         {/* {discount > 0 && (
//           <div className="absolute left-1.5 top-1.5 z-10 bg-[#f5df00] px-1.5 py-[1px] text-[9px] font-bold leading-none text-[#1f2937]">
//             {discount}% OFF
//           </div>
//         )} */}

//         <div className="flex h-[100px] items-center justify-center">
//           <img
//             src={image}
//             alt={item?.itemName}
//             className={`h-[100px] w-full object-contain ${
//               isOutOfStock ? "opacity-50" : ""
//             }`}
//             loading="lazy"
//           />
//         </div>

//         {/* <button
//           type="button"
//           onClick={handleAdd}
//           disabled={isOutOfStock}
//           className="absolute -bottom-4 right-1.5 flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#98d4b5] bg-white text-[#0b8f43] shadow-sm disabled:opacity-50"
//         >
//           <Plus size={16} strokeWidth={2.4} />
//         </button> */}
// <div className="absolute -bottom-4 right-1.5 z-10">
//   {cartQty > 0 ? (
//  <div className="flex h-7 items-center rounded-[7px] border border-[#bfe5cf] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
//   <button
//     type="button"
//     onClick={handleDecrease}
//     className="flex h-7 w-6 items-center justify-center rounded-l-[7px] text-[#118847] transition active:scale-95"
//   >
//     <Minus size={11} strokeWidth={2.7} />
//   </button>

//   <span className="flex h-7 min-w-[20px] items-center justify-center px-1 text-[11px] font-semibold text-[#118847]">
//     {cartQty}
//   </span>

//   <button
//     type="button"
//     onClick={handleIncrease}
//     className="flex h-7 w-6 items-center justify-center rounded-r-[7px] text-[#118847] transition active:scale-95"
//   >
//     <Plus size={11} strokeWidth={2.7} />
//   </button>
// </div>
//   ) : (
//     <button
//       type="button"
//       onClick={handleAdd}
//       disabled={isOutOfStock}
//       className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#98d4b5] bg-white text-[#0b8f43] shadow-sm disabled:opacity-50"
//     >
//       <Plus size={16} strokeWidth={2.4} />
//     </button>
//   )}
// </div>

//             {!!selectedFootwearSize?.colors?.length && (
//               <div className="flex gap-1.5 overflow-x-auto no-scrollbar absolute left-1 -bottom-0">
//                 {selectedFootwearSize.colors.map((color) => {
//                   const isSelected =
//                     String(selectedFootwearColor?._id) === String(color._id);

//                   return (
//                     <button
//                       key={color._id}
//                       type="button"
//                       disabled={color.stock <= 0}
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         if (color.stock <= 0) return;
//                         setSelectedFootwearColor(color);
//                       }}
//                       className={`h-4.5 w-4.5 rounded-full border ${
//                         isSelected
//                           ? `border-[${color.colorCode}]`
//                           : "border-gray-300"
//                       } ${color.stock <= 0 ? "opacity-30" : ""}`}
//                       style={{ backgroundColor: color.colorCode || "#ccc" }}
//                     />
//                   );
//                 })}
//               </div>
//             )}
//       </div>

//       {/* CONTENT */}
//       <div className="p-1">
// <div
//   className={`inline-flex items-center gap-1.5 rounded-md px-0 py-[5px] text-[10px] font-semibold ${typeStyle.bg} ${typeStyle.text}`}
// >
//   <span className={`h-2 w-2 rounded-full ${typeStyle.dot}`} />
//   <span className="truncate">{item?.productType || "Product"}</span>
// </div>

//         <h3 className="mt-1 line-clamp-2 min-h-[20px] text-[12px] font-medium leading-[1.2] text-[#2f2f2f]">
//           {item?.itemName}
//         </h3>
//         <div className="mt-1 flex items-end gap-1">
//           <span className="text-[16px] font-bold leading-none text-[#1f2937]">
//             ₹{displayPrice}
//           </span>

//           {originalPrice > displayPrice && (
//             <sup className="text-[10px] leading-none text-[#8a8a8a] line-through">
//               ₹{originalPrice}
//             </sup>
//           )}
//         </div>

//         {/* SELECTORS */}

// <div
//   className="mt-1 relative"
//   onClick={(e) => e.stopPropagation()}
// >
//   <button
//     type="button"
// onClick={handleOpenVariantSheet}
//     className="flex h-6 w-full items-center justify-between rounded-md text-left text-[11px] font-semibold text-[#424242]"
//   >
//     <span className="truncate">
//       {isGrocery && (selectedVariant?.label || selectedVariant?.size || "Choose pack size")}
//       {isClothing && (selectedSize?.size || selectedSize?.label || "Choose size")}
//       {isFootwear && (selectedFootwearSize?.size ? `Size ${selectedFootwearSize.size}` : "Choose size")}
//       {!isGrocery && !isClothing && !isFootwear && "Choose option"}
//     </span>

//     <ChevronDown className="h-3 w-3 shrink-0 text-[#424242]" />
//   </button>
// </div>
//         {!isGrocery && !isClothing && !isFootwear && (
//           <p className="mt-1.5 text-[11px] font-semibold text-[#0a8a4b]">
//             {selectedLabel}
//           </p>
//         )}

//         {discount > 0 && (
//           <div className="mt-1.5 border border-dashed border-[#8ab765] bg-[#e5f3c8] px-1.5 py-1 text-[10px] font-medium leading-none text-[#5c8122]">
//             You save ₹{originalPrice - displayPrice}
//           </div>
//         )}
//       </div>

//         {isVariantSheetOpen && (
//   <div
//     className="fixed inset-0 z-[999] bg-white/10"
//     onClick={() => setIsVariantSheetOpen(false)}
//   >
//     <div
//       className="absolute bottom-0 left-0 right-0 mx-auto w-full max-w-md rounded-t-[20px] bg-white shadow-2xl"
//       onClick={(e) => e.stopPropagation()}
//     >
//       {/* HEADER */}
//   <div className="flex items-start gap-3 border-b border-[#ececec] p-4">
//   <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#ececec] bg-[#f8f8f8]">
//     <img
//       src={activePopupSelection.image}
//       alt={item?.itemName}
//       className="h-full w-full object-contain"
//     />
//   </div>

//   <div className="min-w-0 flex-1">
//     <h3 className="truncate text-[16px] font-bold text-[#2b2b2b]">
//       {activePopupSelection.title}
//     </h3>

//     <p className="mt-0.5 line-clamp-1 text-[14px] text-[#4b5563]">
//       {activePopupSelection.subtitle}
//     </p>

//     {!!activePopupSelection.label && (
//       <p className="mt-0.5 text-[12px] font-medium text-[#0b8f43]">
//         {activePopupSelection.label}
//       </p>
//     )}

//     <div className="mt-1 flex items-center gap-1.5">
//       <span className="text-[18px] font-bold text-[#1f2937]">
//         ₹{activePopupSelection.price}
//       </span>

//       {activePopupSelection.originalPrice > activePopupSelection.price && (
//         <span className="text-[11px] text-[#8a8a8a] line-through">
//           ₹{activePopupSelection.originalPrice}
//         </span>
//       )}
//     </div>
//   </div>

//   <button
//     type="button"
//     onClick={() => setIsVariantSheetOpen(false)}
//     className="text-[22px] leading-none text-gray-400"
//   >
//     ×
//   </button>
// </div>

//       {/* TITLE */}
//       <div className="px-4 pt-3 pb-2">
//         <p className="text-[13px] font-medium text-[#5b5b5b]">
//           {isClothing
//             ? "Choose a Size"
//             : isFootwear
//             ? "Choose a Size"
//             : "Choose a Pack Size"}
//         </p>
//       </div>

//       {/* VARIANT LIST */}
//       <div className="max-h-[55vh] overflow-y-auto px-3 pb-4">
//         {isGrocery &&
//           item.variants.map((variant) => {
//             const variantCartKey = buildCartKey(item, {
//               type: "Grocery",
//               variantId: variant._id,
//               label: variant.label || variant.size,
//               price: variant.offerPrice ?? variant.price,
//               originalPrice: variant.price,
//               offerPrice: variant.offerPrice ?? null,
//               discount: variant.discount ?? 0,
//               stock: variant.stock,
//               ImageType: variant.ImageType,
//               ImageAddress: variant.ImageAddress ?? [],
//               images: variant.images ?? [],
//             });

//             const qty = getItemQuantity(variantCartKey);
//             const offerPrice = variant.offerPrice ?? variant.price ?? 0;
//             const oldPrice = variant.price ?? 0;
//             const discount =
//               variant.discount ??
//               (variant.price && variant.offerPrice
//                 ? Math.round(((variant.price - variant.offerPrice) / variant.price) * 100)
//                 : 0);

//             const selection = {
//               type: "Grocery",
//               variantId: variant._id,
//               label: variant.label || variant.size,
//               price: offerPrice,
//               originalPrice: oldPrice,
//               offerPrice: variant.offerPrice ?? null,
//               discount,
//               stock: variant.stock,
//               ImageType: variant.ImageType,
//               ImageAddress: variant.ImageAddress ?? [],
//               images: variant.images ?? [],
//             };

//             return (
//               <div
//                 key={variant._id}
//                 className={`mb-3 rounded-[10px] border p-3 ${
//                   String(selectedVariant?._id) === String(variant._id)
//                     ? "border-[#b7d98b] bg-[#f5faec]"
//                     : "border-[#ececec] bg-white"
//                 }`}
//               >
//                 <div className="flex items-center justify-between gap-3">
//                   <div className="min-w-0 flex-1">
//                     <p className="text-[13px] font-medium text-[#333]">
//                       {variant.label || variant.size}
//                     </p>

//                     <div className="mt-1 flex items-center gap-1.5">
//                       <span className="text-[18px] font-bold text-[#2b2b2b]">
//                         ₹{offerPrice}
//                       </span>

//                       {oldPrice > offerPrice && (
//                         <span className="text-[11px] text-[#8a8a8a] line-through">
//                           ₹{oldPrice}
//                         </span>
//                       )}

//                       {discount > 0 && (
//                         <span className="rounded bg-[#8ab84f] px-1.5 py-[1px] text-[9px] font-bold text-white">
//                           {discount}% OFF
//                         </span>
//                       )}

//                       <span className="rounded bg-[#f3e29a] px-1.5 py-[1px] text-[9px] font-medium text-[#6b5d18]">
//                         10 mins
//                       </span>
//                     </div>
//                   </div>

//                   {qty > 0 ? (
//                     <div className="flex h-9 items-center overflow-hidden rounded-[8px] bg-[#0b8f43] px-1 text-white">
//                       <button
//                         type="button"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           updateQuantity(variantCartKey, qty - 1);
//                           setSelectedVariant(variant);
//                         }}
//                         className="flex h-8 w-8 items-center justify-center"
//                       >
//                         -
//                       </button>

//                       <span className="min-w-[20px] text-center text-[13px] font-semibold">
//                         {qty}
//                       </span>

//                       <button
//                         type="button"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           setSelectedVariant(variant);
//                           addToCart(item, selection, 1);
//                         }}
//                         className="flex h-8 w-8 items-center justify-center"
//                       >
//                         +
//                       </button>
//                     </div>
//                   ) : (
//                     <button
//                       type="button"
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         setSelectedVariant(variant);
//                         addToCart(item, selection, 1);
//                       }}
//                       className="h-9 min-w-[78px] rounded-[6px] bg-[#0b8f43] px-4 text-[14px] font-semibold text-white"
//                     >
//                       Add
//                     </button>
//                   )}
//                 </div>
//               </div>
//             );
//           })}

//         {isClothing &&
//           item.sizes.map((size) => {
//             const selection = {
//               type: "Clothing",
//               variantId: size._id,
//               label: size.size || size.label,
//               price: size.offerPrice ?? size.price,
//               originalPrice: size.price,
//               offerPrice: size.offerPrice ?? null,
//               discount: size.discount ?? 0,
//               stock: size.stock,
//               ImageType: size.ImageType,
//               ImageAddress: size.ImageAddress ?? [],
//               images: size.images ?? [],
//             };

//             const cartKey = buildCartKey(item, selection);
//             const qty = getItemQuantity(cartKey);
//             const offerPrice = size.offerPrice ?? size.price ?? 0;
//             const oldPrice = size.price ?? 0;
//             const discount =
//               size.discount ??
//               (size.price && size.offerPrice
//                 ? Math.round(((size.price - size.offerPrice) / size.price) * 100)
//                 : 0);

//             return (
//               <div
//                 key={size._id}
//                 className={`mb-3 rounded-[10px] border p-3 ${
//                   String(selectedSize?._id) === String(size._id)
//                     ? "border-[#b7d98b] bg-[#f5faec]"
//                     : "border-[#ececec] bg-white"
//                 }`}
//               >
//                 <div className="flex items-center justify-between gap-3">
//                   <div className="min-w-0 flex-1">
//                     <p className="text-[13px] font-medium text-[#333]">
//                       {size.size || size.label}
//                     </p>

//                     <div className="mt-1 flex items-center gap-1.5">
//                       <span className="text-[18px] font-bold text-[#2b2b2b]">
//                         ₹{offerPrice}
//                       </span>
//                       {oldPrice > offerPrice && (
//                         <span className="text-[11px] text-[#8a8a8a] line-through">
//                           ₹{oldPrice}
//                         </span>
//                       )}
//                       {discount > 0 && (
//                         <span className="rounded bg-[#8ab84f] px-1.5 py-[1px] text-[9px] font-bold text-white">
//                           {discount}% OFF
//                         </span>
//                       )}
//                     </div>
//                   </div>

//                   {qty > 0 ? (
//                     <div className="flex h-9 items-center overflow-hidden rounded-[8px] bg-[#0b8f43] px-1 text-white">
//                       <button
//                         type="button"
//                         onClick={() => {
//                           updateQuantity(cartKey, qty - 1);
//                           setSelectedSize(size);
//                         }}
//                         className="flex h-8 w-8 items-center justify-center"
//                       >
//                         -
//                       </button>
//                       <span className="min-w-[20px] text-center text-[13px] font-semibold">
//                         {qty}
//                       </span>
//                       <button
//                         type="button"
//                         onClick={() => {
//                           setSelectedSize(size);
//                           addToCart(item, selection, 1);
//                         }}
//                         className="flex h-8 w-8 items-center justify-center"
//                       >
//                         +
//                       </button>
//                     </div>
//                   ) : (
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setSelectedSize(size);
//                         addToCart(item, selection, 1);
//                       }}
//                       className="h-9 min-w-[78px] rounded-[6px] bg-[#0b8f43] px-4 text-[14px] font-semibold text-white"
//                     >
//                       Add
//                     </button>
//                   )}
//                 </div>
//               </div>
//             );
//           })}

//         {isFootwear &&
//           item.footwearVariants.map((size) => (
//             <div key={size._id} className="mb-3 rounded-[10px] border border-[#ececec] bg-white p-3">
//               <div className="mb-2 text-[13px] font-semibold text-[#333]">
//                 Size {size.size}
//               </div>

//               <div className="flex flex-wrap gap-2">
//                 {size.colors?.map((color) => {
//                   const selection = {
//                     type: "Footwear",
//                     sizeId: size._id,
//                     colorId: color._id,
//                     size: size.size,
//                     colorName: color.colorName || color.color,
//                     colorCode: color.colorCode,
//                     label: `${size.size} / ${color.colorName || color.color || ""}`,
//                     price: color.offerPrice ?? color.price,
//                     originalPrice: color.price,
//                     offerPrice: color.offerPrice ?? null,
//                     discount: color.discount ?? 0,
//                     stock: color.stock,
//                     ImageType: color.ImageType,
//                     ImageAddress: color.ImageAddress ?? [],
//                     images: color.images ?? [],
//                   };

//                   const cartKey = buildCartKey(item, selection);
//                   const qty = getItemQuantity(cartKey);

//                   return (
//                     <div
//                       key={color._id}
//                       className="flex w-full items-center justify-between rounded-[8px] border border-[#ededed] p-2"
//                     >
//                       <div className="flex items-center gap-2">
//                         <span
//                           className="h-4 w-4 rounded-full border border-gray-300"
//                           style={{ backgroundColor: color.colorCode || "#ccc" }}
//                         />
//                         <span className="text-[12px] font-medium text-[#333]">
//                           {color.colorName || color.color}
//                         </span>
//                       </div>

//                       {qty > 0 ? (
//                         <div className="flex h-8 items-center overflow-hidden rounded-[8px] bg-[#0b8f43] px-1 text-white">
//                           <button
//                             type="button"
//                             onClick={() => {
//                               updateQuantity(cartKey, qty - 1);
//                               setSelectedFootwearSize(size);
//                               setSelectedFootwearColor(color);
//                             }}
//                             className="flex h-7 w-7 items-center justify-center"
//                           >
//                             -
//                           </button>

//                           <span className="min-w-[18px] text-center text-[12px] font-semibold">
//                             {qty}
//                           </span>

//                           <button
//                             type="button"
//                             onClick={() => {
//                               setSelectedFootwearSize(size);
//                               setSelectedFootwearColor(color);
//                               addToCart(item, selection, 1);
//                             }}
//                             className="flex h-7 w-7 items-center justify-center"
//                           >
//                             +
//                           </button>
//                         </div>
//                       ) : (
//                         <button
//                           type="button"
//                           onClick={() => {
//                             setSelectedFootwearSize(size);
//                             setSelectedFootwearColor(color);
//                             addToCart(item, selection, 1);
//                           }}
//                           className="h-8 min-w-[70px] rounded-[6px] bg-[#0b8f43] px-3 text-[13px] font-semibold text-white"
//                         >
//                           Add
//                         </button>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//       </div>
//     </div>
//   </div>
// )}
//     </div>
//   );
// };

import React, { useContext, useEffect, useMemo, useState } from "react";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";

export const CompactRailProductCard = ({ item, Categories = [] }) => {
  let {
    addToCart,
    getItemQuantity,
    updateQuantity,
    removeFromCart,
    buildCartKey,
    isVariantSheetOpen,
    setIsVariantSheetOpen,
    activePopupProduct,
    setActivePopupProduct,
  } = useContext(AppContext);
  const navigate = useNavigate();
  // const [isVariantSheetOpen, setIsVariantSheetOpen] = useState(false);

  const isGrocery =
    item?.productType === "Grocery" &&
    Array.isArray(item?.variants) &&
    item.variants.length > 0;

  const isClothing =
    item?.productType === "Clothing" &&
    Array.isArray(item?.sizes) &&
    item.sizes.length > 0;

  const isFootwear =
    item?.productType === "Footwear" &&
    Array.isArray(item?.footwearVariants) &&
    item.footwearVariants.length > 0;

  const hasVariants = isGrocery || isClothing || isFootwear;

  const [selectedVariant, setSelectedVariant] = useState(
    isGrocery
      ? item.variants.find((v) => v.stock > 0) || item.variants[0]
      : null,
  );

  const [selectedSize, setSelectedSize] = useState(
    isClothing ? item.sizes.find((s) => s.stock > 0) || item.sizes[0] : null,
  );

  const [selectedFootwearSize, setSelectedFootwearSize] = useState(
    isFootwear
      ? item.footwearVariants.find((s) => s.colors?.some((c) => c.stock > 0)) ||
          item.footwearVariants[0]
      : null,
  );

  const [selectedFootwearColor, setSelectedFootwearColor] = useState(null);

  useEffect(() => {
    if (isFootwear && selectedFootwearSize) {
      const nextColor =
        selectedFootwearSize?.colors?.find((c) => c.stock > 0) ||
        selectedFootwearSize?.colors?.[0] ||
        null;
      setSelectedFootwearColor(nextColor);
    }
  }, [isFootwear, selectedFootwearSize]);

  const activeSource = useMemo(() => {
    if (isFootwear)
      return selectedFootwearColor || selectedFootwearSize || item;
    if (isClothing) return selectedSize || item;
    if (isGrocery) return selectedVariant || item;
    return item;
  }, [
    isFootwear,
    isClothing,
    isGrocery,
    selectedFootwearColor,
    selectedFootwearSize,
    selectedSize,
    selectedVariant,
    item,
  ]);

  const displayPrice =
    activeSource?.offerPrice ??
    activeSource?.price ??
    item?.offerPrice ??
    item?.price ??
    0;

  const originalPrice = activeSource?.price ?? item?.price ?? 0;

  const discount =
    activeSource?.discount ??
    (activeSource?.price && activeSource?.offerPrice
      ? Math.round(
          ((activeSource.price - activeSource.offerPrice) /
            activeSource.price) *
            100,
        )
      : 0);

  const isOutOfStock =
    typeof activeSource?.stock === "number"
      ? activeSource.stock <= 0
      : (item?.stock ?? 0) <= 0;

  const image = useMemo(() => {
    if (activeSource?.ImageType === "Paste_Image_Address") {
      if (Array.isArray(activeSource?.ImageAddress)) {
        return activeSource.ImageAddress[0];
      }
      return activeSource?.ImageAddress;
    }

    if (Array.isArray(activeSource?.images) && activeSource.images.length > 0) {
      return activeSource.images[0]?.url || activeSource.images[0];
    }

    if (activeSource?.image?.url) return activeSource.image.url;
    if (item?.image?.url) return item.image.url;
    if (item?.ImageAddress?.[0]) return item.ImageAddress[0];
    if (item?.images?.[0]?.url) return item.images[0].url;

    return "/placeholder.png";
  }, [activeSource, item]);

  const selectedLabel = useMemo(() => {
    if (isFootwear) {
      const sizeLabel = selectedFootwearSize?.size || "";
      const colorLabel =
        selectedFootwearColor?.colorName || selectedFootwearColor?.color || "";
      return [sizeLabel ? `Size ${sizeLabel}` : "", colorLabel]
        .filter(Boolean)
        .join(" / ");
    }

    if (isClothing) {
      return selectedSize?.size || selectedSize?.label || "Choose size";
    }

    if (isGrocery) {
      return (
        selectedVariant?.label || selectedVariant?.size || "Choose pack size"
      );
    }

    return item?.unit || item?.label || "1 pc";
  }, [
    isFootwear,
    isClothing,
    isGrocery,
    selectedFootwearSize,
    selectedFootwearColor,
    selectedSize,
    selectedVariant,
    item,
  ]);

  const resolvedSelection = useMemo(() => {
    if (isFootwear) {
      if (!selectedFootwearSize || !selectedFootwearColor) return null;

      return {
        type: "Footwear",
        sizeId: selectedFootwearSize._id,
        colorId: selectedFootwearColor._id,
        size: selectedFootwearSize.size,
        colorName:
          selectedFootwearColor.colorName || selectedFootwearColor.color,
        colorCode: selectedFootwearColor.colorCode,
        label: `${selectedFootwearSize.size} / ${
          selectedFootwearColor.colorName || selectedFootwearColor.color || ""
        }`,
        price: selectedFootwearColor.offerPrice ?? selectedFootwearColor.price,
        originalPrice: selectedFootwearColor.price,
        offerPrice: selectedFootwearColor.offerPrice ?? null,
        discount: selectedFootwearColor.discount ?? 0,
        stock: selectedFootwearColor.stock,
        sku: selectedFootwearColor.sku,
        ImageType: selectedFootwearColor.ImageType,
        ImageAddress: selectedFootwearColor.ImageAddress ?? [],
        images: selectedFootwearColor.images ?? [],
      };
    }

    if (isClothing) {
      if (!selectedSize) return null;

      return {
        type: "Clothing",
        variantId: selectedSize._id,
        label: selectedSize.size || selectedSize.label,
        price: selectedSize.offerPrice ?? selectedSize.price,
        originalPrice: selectedSize.price,
        offerPrice: selectedSize.offerPrice ?? null,
        discount: selectedSize.discount ?? 0,
        stock: selectedSize.stock,
        sku: selectedSize.sku,
        ImageType: selectedSize.ImageType,
        ImageAddress: selectedSize.ImageAddress ?? [],
        images: selectedSize.images ?? [],
      };
    }

    if (isGrocery) {
      if (!selectedVariant) return null;

      return {
        type: "Grocery",
        variantId: selectedVariant._id,
        label: selectedVariant.label || selectedVariant.size,
        price: selectedVariant.offerPrice ?? selectedVariant.price,
        originalPrice: selectedVariant.price,
        offerPrice: selectedVariant.offerPrice ?? null,
        discount: selectedVariant.discount ?? 0,
        stock: selectedVariant.stock,
        sku: selectedVariant.sku,
        ImageType: selectedVariant.ImageType,
        ImageAddress: selectedVariant.ImageAddress ?? [],
        images: selectedVariant.images ?? [],
      };
    }

    return null;
  }, [
    isFootwear,
    isClothing,
    isGrocery,
    selectedFootwearSize,
    selectedFootwearColor,
    selectedSize,
    selectedVariant,
  ]);

  const cartKey = useMemo(() => {
    if (!buildCartKey) return "";
    return buildCartKey(item, resolvedSelection);
  }, [buildCartKey, item, resolvedSelection]);

  const cartQty = getItemQuantity?.(cartKey) || 0;

  const typeStyles = {
    Grocery: {
      dot: "bg-[#caa300]",
      text: "text-[#7c6f32]",
      bg: "bg-transparent",
    },
    Clothing: {
      dot: "bg-[#e11d48]",
      text: "text-[#9f1239]",
      bg: "bg-transparent",
    },
    Footwear: {
      dot: "bg-[#2563eb]",
      text: "text-[#1d4ed8]",
      bg: "bg-transparent",
    },
    Electronics: {
      dot: "bg-[#7c3aed]",
      text: "text-[#6d28d9]",
      bg: "bg-transparent",
    },
    default: {
      dot: "bg-[#6b7280]",
      text: "text-[#4b5563]",
      bg: "bg-transparent",
    },
  };

  const typeStyle = typeStyles[item?.productType] || typeStyles.default;

  const category = Categories.find((cat) => cat._id === item.parentCategory);

  const productUrl = category
    ? `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`
    : "#";

  const handleOpenProduct = () => {
    if (productUrl !== "#") navigate(productUrl);
  };

const handleOpenVariantSheet = (e) => {
  e.stopPropagation();

  if (!hasVariants) return;

  setActivePopupProduct(item);

  if (isGrocery) {
    const nextVariant =
      item?.variants?.find(
        (v) => String(v._id) === String(selectedVariant?._id)
      ) ||
      item?.variants?.find((v) => !v.outOfStock && v.stock > 0) ||
      item?.variants?.[0] ||
      null;

    setSelectedVariant(nextVariant);
    setSelectedSize(null);
    setSelectedFootwearSize(null);
    setSelectedFootwearColor(null);
  }

  if (isClothing) {
    const nextSize =
      item?.sizes?.find((s) => String(s._id) === String(selectedSize?._id)) ||
      item?.sizes?.find((s) => s.stock > 0) ||
      item?.sizes?.[0] ||
      null;

    setSelectedSize(nextSize);
    setSelectedVariant(null);
    setSelectedFootwearSize(null);
    setSelectedFootwearColor(null);
  }

  if (isFootwear) {
    const nextSize =
      item?.footwearVariants?.find(
        (s) => String(s._id) === String(selectedFootwearSize?._id)
      ) ||
      item?.footwearVariants?.find((s) => s.colors?.some((c) => c.stock > 0)) ||
      item?.footwearVariants?.[0] ||
      null;

    const nextColor =
      nextSize?.colors?.find(
        (c) => String(c._id) === String(selectedFootwearColor?._id)
      ) ||
      nextSize?.colors?.find((c) => c.stock > 0) ||
      nextSize?.colors?.[0] ||
      null;

    setSelectedFootwearSize(nextSize);
    setSelectedFootwearColor(nextColor);
    setSelectedVariant(null);
    setSelectedSize(null);
  }

  setIsVariantSheetOpen(true);
};

  const handleAdd = (e) => {
    e.stopPropagation();

    if (isOutOfStock) return;

    if (hasVariants && !resolvedSelection) {
      handleOpenVariantSheet(e);
      return;
    }

    addToCart?.(item, resolvedSelection, 1);
  };

  const handleIncrease = (e) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    updateQuantity?.(cartKey, cartQty + 1);
  };

  const handleDecrease = (e) => {
    e.stopPropagation();
    updateQuantity?.(cartKey, cartQty - 1);
  };

  const activePopupSelection = useMemo(() => {
    if (isGrocery && selectedVariant) {
      return {
        title: item?.brand || item?.shopName || "Product",
        subtitle: item?.itemName,
        label: selectedVariant?.label || selectedVariant?.size || "",
        price: selectedVariant?.offerPrice ?? selectedVariant?.price ?? 0,
        originalPrice: selectedVariant?.price ?? 0,
        image:
          selectedVariant?.ImageAddress?.[0] ||
          selectedVariant?.images?.[0]?.url ||
          image,
      };
    }

    if (isClothing && selectedSize) {
      return {
        title: item?.brand || item?.shopName || "Product",
        subtitle: item?.itemName,
        label: selectedSize?.size || selectedSize?.label || "",
        price: selectedSize?.offerPrice ?? selectedSize?.price ?? 0,
        originalPrice: selectedSize?.price ?? 0,
        image:
          selectedSize?.ImageAddress?.[0] ||
          selectedSize?.images?.[0]?.url ||
          image,
      };
    }

    if (isFootwear && selectedFootwearSize && selectedFootwearColor) {
      return {
        title: item?.brand || item?.shopName || "Product",
        subtitle: item?.itemName,
        label: `Size ${selectedFootwearSize?.size}${
          selectedFootwearColor?.colorName || selectedFootwearColor?.color
            ? ` / ${selectedFootwearColor?.colorName || selectedFootwearColor?.color}`
            : ""
        }`,
        price:
          selectedFootwearColor?.offerPrice ??
          selectedFootwearColor?.price ??
          0,
        originalPrice: selectedFootwearColor?.price ?? 0,
        image:
          selectedFootwearColor?.ImageAddress?.[0] ||
          selectedFootwearColor?.images?.[0]?.url ||
          image,
      };
    }

    return {
      title: item?.brand || item?.shopName || "Product",
      subtitle: item?.itemName,
      label: "",
      price: item?.offerPrice ?? item?.price ?? 0,
      originalPrice: item?.price ?? 0,
      image,
    };
  }, [
    item,
    image,
    isGrocery,
    isClothing,
    isFootwear,
    selectedVariant,
    selectedSize,
    selectedFootwearSize,
    selectedFootwearColor,
  ]);

  return (
    <div
      onClick={handleOpenProduct}
      className="shrink-0 rounded-[5px] bg-white border border-gray-300"
    >
      <div className="relative rounded-[8px] border border-[#e8e8e8] bg-[#fafafa] p-2">
        <div className="flex h-[100px] items-center justify-center">
          <img
            src={image}
            alt={item?.itemName}
            className={`h-[100px] w-full object-contain ${
              isOutOfStock ? "opacity-50" : ""
            }`}
            loading="lazy"
          />
        </div>

        <div className="absolute -bottom-4 right-1.5 z-10">
          {cartQty > 0 ? (
            <div className="flex h-7 items-center rounded-[7px] border border-[#bfe5cf] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
              <button
                type="button"
                onClick={handleDecrease}
                className="flex h-7 w-6 items-center justify-center rounded-l-[7px] text-[#118847] transition active:scale-95"
              >
                <Minus size={11} strokeWidth={2.7} />
              </button>

              <span className="flex h-7 min-w-[20px] items-center justify-center px-1 text-[11px] font-semibold text-[#118847]">
                {cartQty}
              </span>

              <button
                type="button"
                onClick={handleIncrease}
                className="flex h-7 w-6 items-center justify-center rounded-r-[7px] text-[#118847] transition active:scale-95"
              >
                <Plus size={11} strokeWidth={2.7} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              disabled={isOutOfStock}
              className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#98d4b5] bg-white text-[#0b8f43] shadow-sm disabled:opacity-50"
            >
              <Plus size={16} strokeWidth={2.4} />
            </button>
          )}
        </div>

        {isFootwear && !!selectedFootwearSize?.colors?.length && (
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar absolute left-1 bottom-1">
            {selectedFootwearSize.colors.map((color) => {
              const isSelected =
                String(selectedFootwearColor?._id) === String(color._id);

              return (
                <button
                  key={color._id}
                  type="button"
                  disabled={color.stock <= 0}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (color.stock <= 0) return;
                    setSelectedFootwearColor(color);
                  }}
                  className={`h-4 w-4 rounded-full border ${
                    isSelected
                      ? "ring-1 ring-offset-1 ring-gray-500 border-gray-700"
                      : "border-gray-300"
                  } ${color.stock <= 0 ? "opacity-30" : ""}`}
                  style={{ backgroundColor: color.colorCode || "#ccc" }}
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="p-1">
        <div
          className={`inline-flex items-center gap-1.5 rounded-md px-0 py-[5px] text-[10px] font-semibold ${typeStyle.bg} ${typeStyle.text}`}
        >
          <span className={`h-2 w-2 rounded-full ${typeStyle.dot}`} />
          <span className="truncate">{item?.productType || "Product"}</span>
        </div>

        <h3 className="mt-1 line-clamp-2 min-h-[20px] text-[12px] font-medium leading-[1.2] text-[#2f2f2f]">
          {item?.itemName}
        </h3>

        <div className="mt-1 flex items-end gap-1">
          <span className="text-[16px] font-bold leading-none text-[#1f2937]">
            ₹{displayPrice}
          </span>

          {originalPrice > displayPrice && (
            <sup className="text-[10px] leading-none text-[#8a8a8a] line-through">
              ₹{originalPrice}
            </sup>
          )}
        </div>

        {hasVariants ? (
          <div className="mt-1 relative" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={handleOpenVariantSheet}
              className="flex h-6 w-full items-center justify-between rounded-md text-left text-[11px] font-semibold text-[#424242]"
            >
              <span className="truncate">{selectedLabel}</span>
              <ChevronDown className="h-3 w-3 shrink-0 text-[#424242]" />
            </button>
          </div>
        ) : (
          <p className="mt-1.5 text-[11px] font-semibold text-[#0a8a4b]">
            {selectedLabel}
          </p>
        )}

        {discount > 0 && (
          <div className="mt-1.5 border border-dashed border-[#8ab765] bg-[#e5f3c8] px-1.5 py-1 text-[10px] font-medium leading-none text-[#5c8122]">
            You save ₹{Math.max(0, originalPrice - displayPrice).toFixed(2)}
          </div>
        )}
      </div>

      {isVariantSheetOpen &&
  String(activePopupProduct?._id) === String(item?._id) && (
        <div
          className="fixed inset-0 z-[999] bg-black/30"
          onClick={() => setIsVariantSheetOpen(false)}
        >
          <div
            className="absolute bottom-0 left-0 right-0 mx-auto w-full max-w-md rounded-t-[20px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3 border-b border-[#ececec] p-4">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#ececec] bg-[#f8f8f8]">
                <img
                  src={activePopupSelection.image}
                  alt={item?.itemName}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-[16px] font-bold text-[#2b2b2b]">
                  {activePopupSelection.title}
                </h3>

                <p className="mt-0.5 line-clamp-1 text-[14px] text-[#4b5563]">
                  {activePopupSelection.subtitle}
                </p>

                {!!activePopupSelection.label && (
                  <p className="mt-0.5 text-[12px] font-medium text-[#0b8f43]">
                    {activePopupSelection.label}
                  </p>
                )}

                <div className="mt-1 flex items-center gap-1.5">
                  <span className="text-[18px] font-bold text-[#1f2937]">
                    ₹{activePopupSelection.price}
                  </span>

                  {activePopupSelection.originalPrice >
                    activePopupSelection.price && (
                    <span className="text-[11px] text-[#8a8a8a] line-through">
                      ₹{activePopupSelection.originalPrice}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsVariantSheetOpen(false)}
                className="text-[22px] leading-none text-gray-400"
              >
                ×
              </button>
            </div>

            <div className="px-4 pt-3 pb-2">
              <p className="text-[13px] font-medium text-[#5b5b5b]">
                {isClothing
                  ? "Choose a Size"
                  : isFootwear
                    ? "Choose a Size"
                    : "Choose a Pack Size"}
              </p>
            </div>

            <div className="max-h-[55vh] overflow-y-auto px-3 pb-4">
              {isGrocery &&
                item.variants.map((variant) => {
                  const selection = {
                    type: "Grocery",
                    variantId: variant._id,
                    label: variant.label || variant.size,
                    price: variant.offerPrice ?? variant.price,
                    originalPrice: variant.price,
                    offerPrice: variant.offerPrice ?? null,
                    discount:
                      variant.discount ??
                      (variant.price && variant.offerPrice
                        ? Math.round(
                            ((variant.price - variant.offerPrice) /
                              variant.price) *
                              100,
                          )
                        : 0),
                    stock: variant.stock,
                    ImageType: variant.ImageType,
                    ImageAddress: variant.ImageAddress ?? [],
                    images: variant.images ?? [],
                  };

                  const variantCartKey = buildCartKey(item, selection);
                  const qty = getItemQuantity?.(variantCartKey) || 0;
                  const offerPrice = selection.price;
                  const oldPrice = selection.originalPrice;
                  const rowDiscount = selection.discount;

                  return (
                    <div
                      key={variant._id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`mb-3 cursor-pointer rounded-[10px] border p-3 ${
                        String(selectedVariant?._id) === String(variant._id)
                          ? "border-[#b7d98b] bg-[#f5faec]"
                          : "border-[#ececec] bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-medium text-[#333]">
                            {variant.label || variant.size}
                          </p>

                          <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                            <span className="text-[18px] font-bold text-[#2b2b2b]">
                              ₹{offerPrice}
                            </span>

                            {oldPrice > offerPrice && (
                              <span className="text-[11px] text-[#8a8a8a] line-through">
                                ₹{oldPrice}
                              </span>
                            )}

                            {rowDiscount > 0 && (
                              <span className="rounded bg-[#8ab84f] px-1.5 py-[1px] text-[9px] font-bold text-white">
                                {rowDiscount}% OFF
                              </span>
                            )}

                          </div>
                        </div>

                        {qty > 0 ? (
                          <div className="flex h-8 items-center overflow-hidden rounded-[2px] bg-[#0b8f43] px-1 text-white">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedVariant(variant);
                                updateQuantity?.(variantCartKey, qty - 1);
                              }}
                              className="flex h-7 w-7 items-center justify-center"
                            >
                              -
                            </button>

                            <span className="min-w-[18px] text-center text-[12px] font-semibold">
                              {qty}
                            </span>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedVariant(variant);
                                addToCart?.(item, selection, 1);
                              }}
                              className="flex h-7 w-7 items-center justify-center"
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedVariant(variant);
                              addToCart?.(item, selection, 1);
                            }}
                            className="h-8 min-w-[70px] rounded-[2px] bg-[#0b8f43] px-3 text-[13px] font-semibold text-white"
                          >
                            Add
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

              {isClothing &&
                item.sizes.map((size) => {
                  const selection = {
                    type: "Clothing",
                    variantId: size._id,
                    label: size.size || size.label,
                    price: size.offerPrice ?? size.price,
                    originalPrice: size.price,
                    offerPrice: size.offerPrice ?? null,
                    discount:
                      size.discount ??
                      (size.price && size.offerPrice
                        ? Math.round(
                            ((size.price - size.offerPrice) / size.price) * 100,
                          )
                        : 0),
                    stock: size.stock,
                    ImageType: size.ImageType,
                    ImageAddress: size.ImageAddress ?? [],
                    images: size.images ?? [],
                  };

                  const sizeCartKey = buildCartKey(item, selection);
                  const qty = getItemQuantity?.(sizeCartKey) || 0;

                  return (
                    <div
                      key={size._id}
                      onClick={() => setSelectedSize(size)}
                      className={`mb-3 cursor-pointer rounded-[10px] border p-3 ${
                        String(selectedSize?._id) === String(size._id)
                          ? "border-[#b7d98b] bg-[#f5faec]"
                          : "border-[#ececec] bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-medium text-[#333]">
                            {size.size || size.label}
                          </p>

                          <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                            <span className="text-[18px] font-bold text-[#2b2b2b]">
                              ₹{selection.price}
                            </span>

                            {selection.originalPrice > selection.price && (
                              <span className="text-[11px] text-[#8a8a8a] line-through">
                                ₹{selection.originalPrice}
                              </span>
                            )}

                            {selection.discount > 0 && (
                              <span className="rounded bg-[#8ab84f] px-1.5 py-[1px] text-[9px] font-bold text-white">
                                {selection.discount}% OFF
                              </span>
                            )}
                          </div>
                        </div>

                        {qty > 0 ? (
                          <div className="flex h-8 items-center overflow-hidden rounded-[2px] bg-[#0b8f43] px-1 text-white">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedSize(size);
                                updateQuantity?.(sizeCartKey, qty - 1);
                              }}
                              className="flex h-7 w-7 items-center justify-center"
                            >
                              -
                            </button>

                            <span className="min-w-[18px] text-center text-[12px] font-semibold">
                              {qty}
                            </span>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedSize(size);
                                addToCart?.(item, selection, 1);
                              }}
                              className="flex h-7 w-7 items-center justify-center"
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedSize(size);
                              addToCart?.(item, selection, 1);
                            }}
                            className="h-8 min-w-[70px] rounded-[2px] bg-[#0b8f43] px-3 text-[13px] font-semibold text-white"
                          >
                            Add
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

              {isFootwear &&
                item.footwearVariants.map((size) => (
                  <div
                    key={size._id}
                    className={`mb-3 rounded-[10px] border p-3 ${
                      String(selectedFootwearSize?._id) === String(size._id)
                        ? "border-[#b7d98b] bg-[#f5faec]"
                        : "border-[#ececec] bg-white"
                    }`}
                  >
                    <div className="mb-2 text-[13px] font-semibold text-[#333]">
                      Size {size.size}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {size.colors?.map((color) => {
                        const isSelectedColor =
                          String(selectedFootwearSize?._id) ===
                            String(size._id) &&
                          String(selectedFootwearColor?._id) ===
                            String(color._id);

                        const selection = {
                          type: "Footwear",
                          sizeId: size._id,
                          colorId: color._id,
                          size: size.size,
                          colorName: color.colorName || color.color,
                          colorCode: color.colorCode,
                          label: `${size.size} / ${color.colorName || color.color || ""}`,
                          price: color.offerPrice ?? color.price,
                          originalPrice: color.price,
                          offerPrice: color.offerPrice ?? null,
                          discount:
                            color.discount ??
                            (color.price && color.offerPrice
                              ? Math.round(
                                  ((color.price - color.offerPrice) /
                                    color.price) *
                                    100,
                                )
                              : 0),
                          stock: color.stock,
                          ImageType: color.ImageType,
                          ImageAddress: color.ImageAddress ?? [],
                          images: color.images ?? [],
                        };

                        const footwearCartKey = buildCartKey(item, selection);
                        const qty = getItemQuantity?.(footwearCartKey) || 0;

                        return (
                          <div
                            key={color._id}
                            onClick={() => {
                              setSelectedFootwearSize(size);
                              setSelectedFootwearColor(color);
                            }}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-[8px] border p-2 ${
                              isSelectedColor
                                ? "border-[#9acb63] bg-[#f8fff0]"
                                : "border-[#ededed] bg-white"
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className="h-4 w-4 rounded-full border border-gray-300"
                                style={{
                                  backgroundColor: color.colorCode || "#ccc",
                                }}
                              />
                              <span className="text-[12px] font-medium text-[#333] truncate">
                                {color.colorName || color.color}
                              </span>
                            </div>

                            {qty > 0 ? (
                              <div className="flex h-8 items-center overflow-hidden rounded-[2px] bg-[#0b8f43] px-1 text-white">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedFootwearSize(size);
                                    setSelectedFootwearColor(color);
                                    updateQuantity?.(footwearCartKey, qty - 1);
                                  }}
                                  className="flex h-7 w-7 items-center justify-center"
                                >
                                  -
                                </button>

                                <span className="min-w-[18px] text-center text-[12px] font-semibold">
                                  {qty}
                                </span>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedFootwearSize(size);
                                    setSelectedFootwearColor(color);
                                    addToCart?.(item, selection, 1);
                                  }}
                                  className="flex h-7 w-7 items-center justify-center"
                                >
                                  +
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedFootwearSize(size);
                                  setSelectedFootwearColor(color);
                                  addToCart?.(item, selection, 1);
                                }}
                                className="h-8 min-w-[70px] rounded-[2px] bg-[#0b8f43] px-3 text-[13px] font-semibold text-white"
                              >
                                Add
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
