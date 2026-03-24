// import React, { useMemo, useState } from "react";
// import { Clock3, ChevronDown, Plus } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const MobileProductCard = ({
//   item,
//   Categories = [],
//   Shop,
//   addToCart,
// }) => {
//   const navigate = useNavigate();

//   const hasVariants =
//     item?.productType === "Grocery" && item?.variants?.length > 0;

//   const [selectedVariant, setSelectedVariant] = useState(
//     hasVariants
//       ? item.variants.find((v) => v.stock > 0) || item.variants[0]
//       : null
//   );

//   const activeSource = selectedVariant || item;

//   const displayPrice =
//     activeSource?.offerPrice ?? activeSource?.price ?? item?.price ?? 0;

//   const originalPrice = activeSource?.price ?? item?.price ?? 0;

//   const discount =
//     activeSource?.discount ??
//     (activeSource?.price && activeSource?.offerPrice
//       ? Math.round(
//           ((activeSource.price - activeSource.offerPrice) / activeSource.price) *
//             100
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

//   const selectedLabel =
//     selectedVariant?.label || selectedVariant?.size || "1 pc";

//   const category = Categories.find((cat) => cat._id === item.parentCategory);

//   const productUrl = category
//     ? `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`
//     : "#";

//   const handleOpenProduct = () => {
//     if (productUrl !== "#") navigate(productUrl);
//   };

//   const handleAdd = (e) => {
//     e.stopPropagation();
//     if (isOutOfStock) return;

//     if (addToCart) {
//       addToCart(item, selectedVariant || null);
//     }
//   };

//   return (
//     <div
//       onClick={handleOpenProduct}
//       className="
//         relative w-full min-w-0 cursor-pointer overflow-hidden
//         rounded-[16px] border border-[#e7e7e7] bg-white
//         shadow-[0_2px_10px_rgba(0,0,0,0.06)]
//         transition-transform duration-200 active:scale-[0.98]
//       "
//     >
//       {/* DISCOUNT BADGE */}
//       {discount > 0 && (
//         <div className="absolute left-2 top-2 z-10 rounded-md bg-[#68a61c] px-2 py-[3px] text-[10px] font-bold text-white">
//           {discount}% OFF
//         </div>
//       )}

//       {/* IMAGE */}
//       <div className="relative px-3 pt-4">
//         <div className="relative flex h-[110px] items-center justify-center rounded-[12px] bg-[#f8f8f8]">
//           <img
//             src={image}
//             alt={item?.itemName}
//             className={`h-[90px] w-[90px] object-contain ${
//               isOutOfStock ? "opacity-50" : ""
//             }`}
//             loading="lazy"
//           />

//           <button
//             type="button"
//             onClick={handleAdd}
//             className="
//               absolute bottom-[-10px] right-0 z-10
//               flex h-9 w-9 items-center justify-center
//               rounded-[10px] bg-[#0b8f43] text-white
//               shadow-md transition active:scale-95
//               disabled:bg-gray-300
//             "
//             disabled={isOutOfStock}
//           >
//             <Plus size={18} strokeWidth={2.5} />
//           </button>
//         </div>
//       </div>

//       {/* CONTENT */}
//       <div className="px-3 pb-2 pt-3">
//         {/* DELIVERY CHIP */}
//         <div className="mb-2 flex items-center gap-1 text-[10px] font-medium text-[#6b7280]">
//           <Clock3 className="h-3 w-3 text-[#b08900]" />
//           <span>10 mins</span>
//         </div>

//         {/* TITLE */}
//         <h3 className="line-clamp-2 min-h-[34px] text-[13px] font-medium leading-[1.25] text-[#202124]">
//           {item?.itemName}
//         </h3>

//         {/* VARIANT SELECT */}
//         {hasVariants && (
//           <div className="mt-2">
//             <div className="relative">
//               <select
//                 value={selectedVariant?._id || ""}
//                 onClick={(e) => e.stopPropagation()}
//                 onChange={(e) => {
//                   const variant = item.variants.find(
//                     (v) => String(v._id) === String(e.target.value)
//                   );
//                   setSelectedVariant(variant || null);
//                 }}
//                 className="
//                   h-8 w-full appearance-none rounded-md border border-[#dddddd]
//                   bg-white px-2 pr-7 text-[12px] text-[#374151] outline-none
//                 "
//               >
//                 {item.variants.map((variant) => (
//                   <option key={variant._id} value={variant._id}>
//                     {variant.label || variant.size}
//                   </option>
//                 ))}
//               </select>

//               <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-500" />
//             </div>
//           </div>
//         )}

//         {!hasVariants && (
//           <p className="mt-2 text-[12px] text-[#6b7280]">{selectedLabel}</p>
//         )}

//         {/* PRICE */}
//         <div className="mt-2 flex items-end gap-1.5">
//           <span className="text-[22px] font-bold leading-none text-[#111827]">
//             ₹{displayPrice}
//           </span>

//           {originalPrice > displayPrice && (
//             <span className="text-[11px] text-[#9ca3af] line-through">
//               ₹{originalPrice}
//             </span>
//           )}
//         </div>
//       </div>

//       {/* SAVE STRIP */}
//       {discount > 0 && (
//         <div className="border-t border-[#ecf3de] bg-[#dff0bd] px-3 py-1.5 text-[11px] font-medium text-[#5a7f17]">
//           Har Din Sasta!
//         </div>
//       )}
//     </div>
//   );
// };

// export default MobileProductCard;


import React, { useEffect, useMemo, useState } from "react";
import { Clock3, ChevronDown, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MobileProductCard = ({
  item,
  Categories = [],
  Shop,
  addToCart,
}) => {
  const navigate = useNavigate();

  const isGrocery =
    item?.productType === "Grocery" && Array.isArray(item?.variants) && item.variants.length > 0;

  const isClothing =
    item?.productType === "Clothing" && Array.isArray(item?.sizes) && item.sizes.length > 0;

  const isFootwear =
    item?.productType === "Footwear" &&
    Array.isArray(item?.footwearVariants) &&
    item.footwearVariants.length > 0;

  const [selectedVariant, setSelectedVariant] = useState(
    isGrocery ? item.variants.find((v) => v.stock > 0) || item.variants[0] : null
  );

  const [selectedSize, setSelectedSize] = useState(
    isClothing ? item.sizes.find((s) => s.stock > 0) || item.sizes[0] : null
  );

  const [selectedFootwearSize, setSelectedFootwearSize] = useState(
    isFootwear
      ? item.footwearVariants.find((size) =>
          size?.colors?.some((c) => c.stock > 0)
        ) || item.footwearVariants[0]
      : null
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
    if (isFootwear) return selectedFootwearColor || selectedFootwearSize || item;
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
    activeSource?.offerPrice ?? activeSource?.price ?? item?.price ?? 0;

  const originalPrice = activeSource?.price ?? item?.price ?? 0;

  const discount =
    activeSource?.discount ??
    (activeSource?.price && activeSource?.offerPrice
      ? Math.round(
          ((activeSource.price - activeSource.offerPrice) / activeSource.price) * 100
        )
      : 0);

  const isOutOfStock =
    typeof activeSource?.stock === "number"
      ? activeSource.stock <= 0
      : item?.stock <= 0;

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

    return "/placeholder.png";
  }, [activeSource, item]);

  const selectedLabel = useMemo(() => {
    if (isFootwear) {
      const sizeLabel = selectedFootwearSize?.size || "";
      const colorLabel =
        selectedFootwearColor?.colorName ||
        selectedFootwearColor?.color ||
        "";
      return [sizeLabel, colorLabel].filter(Boolean).join(" / ") || "Select";
    }

    if (isClothing) {
      return selectedSize?.size || selectedSize?.label || "Select size";
    }

    if (isGrocery) {
      return selectedVariant?.label || selectedVariant?.size || "Select variant";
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

  const category = Categories.find((cat) => cat._id === item.parentCategory);

  const productUrl = category
    ? `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`
    : "#";

  const handleOpenProduct = () => {
    if (productUrl !== "#") navigate(productUrl);
  };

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

  const handleAdd = (e) => {
    e.stopPropagation();
    if (isOutOfStock) return;

    if (addToCart) {
      addToCart(item, resolvedSelection);
    }
  };

  return (
    <div
      onClick={handleOpenProduct}
      className="
        relative w-full min-w-0 cursor-pointer overflow-hidden
        rounded-[18px] border border-[#e8e8e8] bg-white
        shadow-[0_2px_12px_rgba(0,0,0,0.06)]
        transition-transform duration-200 active:scale-[0.98]
      "
    >
      {discount > 0 && (
        <div className="absolute left-2 top-2 z-10 rounded-md bg-[#69a61d] px-2 py-[3px] text-[10px] font-bold text-white">
          {discount}% OFF
        </div>
      )}

      <div className="relative px-3 pt-4">
        <div className="relative flex h-[118px] items-center justify-center rounded-[14px] bg-[#f7f7f7]">
          <img
            src={image}
            alt={item?.itemName}
            className={`h-[94px] w-[94px] object-contain ${
              isOutOfStock ? "opacity-50" : ""
            }`}
            loading="lazy"
          />

          {!isOutOfStock && isFootwear && selectedFootwearColor?.colorCode && (
            <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 shadow-sm">
              <span
                className="h-3.5 w-3.5 rounded-full border border-gray-300"
                style={{ backgroundColor: selectedFootwearColor.colorCode }}
              />
              <span className="max-w-[60px] truncate text-[10px] font-medium text-[#374151]">
                {selectedFootwearColor.colorName || selectedFootwearColor.color}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={handleAdd}
            className="
              absolute bottom-[-10px] right-0 z-10
              flex h-9 w-9 items-center justify-center
              rounded-[10px] bg-[#0b8f43] text-white
              shadow-md transition active:scale-95
              disabled:bg-gray-300
            "
            disabled={isOutOfStock}
          >
            <Plus size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="px-3 pb-3 pt-3">
        <div className="mb-2 flex items-center gap-1 text-[10px] font-medium text-[#6b7280]">
          <Clock3 className="h-3 w-3 text-[#b08900]" />
          <span>10 mins</span>
        </div>

        <h3 className="line-clamp-2 min-h-[34px] text-[13px] font-medium leading-[1.25] text-[#202124]">
          {item?.itemName}
        </h3>

        {isGrocery && (
          <div className="mt-2 relative">
            <select
              value={selectedVariant?._id || ""}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => {
                const found = item.variants.find(
                  (v) => String(v._id) === String(e.target.value)
                );
                setSelectedVariant(found || null);
              }}
              className="h-8 w-full appearance-none rounded-md border border-[#dddddd] bg-white px-2 pr-7 text-[12px] text-[#374151] outline-none"
            >
              {item.variants.map((variant) => (
                <option key={variant._id} value={variant._id}>
                  {variant.label || variant.size}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-500" />
          </div>
        )}

        {isClothing && (
          <div className="mt-2 relative">
            <select
              value={selectedSize?._id || ""}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => {
                const found = item.sizes.find(
                  (s) => String(s._id) === String(e.target.value)
                );
                setSelectedSize(found || null);
              }}
              className="h-8 w-full appearance-none rounded-md border border-[#dddddd] bg-white px-2 pr-7 text-[12px] text-[#374151] outline-none"
            >
              {item.sizes.map((size) => (
                <option key={size._id} value={size._id}>
                  {size.size || size.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-500" />
          </div>
        )}

        {isFootwear && (
          <div className="mt-2 space-y-2" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <select
                value={selectedFootwearSize?._id || ""}
                onChange={(e) => {
                  const found = item.footwearVariants.find(
                    (size) => String(size._id) === String(e.target.value)
                  );
                  setSelectedFootwearSize(found || null);
                }}
                className="h-8 w-full appearance-none rounded-md border border-[#dddddd] bg-white px-2 pr-7 text-[12px] text-[#374151] outline-none"
              >
                {item.footwearVariants.map((size) => (
                  <option key={size._id} value={size._id}>
                    Size {size.size}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-500" />
            </div>
{/* 
            {!!selectedFootwearSize?.colors?.length && (
              <div className="flex flex-wrap gap-2">
                {selectedFootwearSize.colors.map((color) => {
                  const isSelected =
                    String(selectedFootwearColor?._id) === String(color._id);

                  return (
                    <button
                      key={color._id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFootwearColor(color);
                      }}
                      className={`flex items-center gap-1.5 rounded-full border px-2 py-1 text-[11px] transition ${
                        isSelected
                          ? "border-[#0b8f43] bg-[#ecfdf3] text-[#0b8f43]"
                          : "border-gray-300 bg-white text-gray-700"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-gray-300"
                        style={{ backgroundColor: color.colorCode || "#ccc" }}
                      />
                      <span className="max-w-[70px] truncate">
                        {color.colorName || color.color || "Color"}
                      </span>
                    </button>
                  );
                })}
              </div>
            )} */}
          </div>
        )}

        {!isGrocery && !isClothing && !isFootwear && (
          <p className="mt-2 text-[12px] text-[#6b7280]">{selectedLabel}</p>
        )}

        <div className="mt-2 flex items-end gap-1.5">
          <span className="text-[22px] font-bold leading-none text-[#111827]">
            ₹{displayPrice}
          </span>

          {originalPrice > displayPrice && (
            <span className="text-[11px] text-[#9ca3af] line-through">
              ₹{originalPrice}
            </span>
          )}
        </div>

        {discount > 0 && (
          <p className="mt-1 text-[11px] font-medium text-[#5a7f17]">
            You save ₹{Math.max(0, originalPrice - displayPrice)}
          </p>
        )}
      </div>

      {discount > 0 && (
        <div className="border-t border-[#ecf3de] bg-[#dff0bd] px-3 py-1.5 text-[11px] font-medium text-[#5a7f17]">
          Har Din Sasta!
        </div>
      )}
    </div>
  );
};

export default MobileProductCard;