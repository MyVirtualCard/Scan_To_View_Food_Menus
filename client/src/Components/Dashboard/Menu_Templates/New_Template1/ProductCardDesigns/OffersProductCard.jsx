import React, { useContext, useEffect, useMemo, useState } from "react";
import { ChevronDown, Heart, Minus, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import { motion, AnimatePresence } from "framer-motion";
import { IoAdd } from "react-icons/io5";

export const OffersProductCard = ({ Shop, item, Categories = [] }) => {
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
    toggleWishlist,
    isInWishlist,
    isInWishlistBySelection,
    buildWishlistIdentity,
    wishlist,
    wishlistLoadingKey,
  } = useContext(AppContext);
  const navigate = useNavigate();
  // const [isVariantSheetOpen, setIsVariantSheetOpen] = useState(false);
  let theme = Shop?.theme;
  const productTheme = theme?.productCard || {};
  const {
    background = "#ffffff",
    subTitleColor = "#111827",
    titleColor = "#111827",
    priceColor = "#111827",
    ratingColor = "#16a34a",
    offerBadgeBackground = "#4f7c00",
    offerBadgeText = "#ffffff",

    buttonBackground = "#476F00",
    buttontextColor = "#000",
    buttonHoverBackground = "#5f9404",
    buttonHovertextColor = "000",
    savedPriceColor = "#476F00",

    borderRadius = 12,
    shadow = true,
  } = productTheme;
  const cardTheme = {
    bg: background,
    title: titleColor,
    subtitle: subTitleColor,
    price: priceColor,
    rating: ratingColor,
    badgeBg: offerBadgeBackground,
    badgeText: offerBadgeText,
    btnBg: buttonBackground,
    btnText: buttontextColor,
    btnHoverBg: buttonHoverBackground,
    btnHoverText: buttonHovertextColor,
    savedPrice: savedPriceColor,
    radius: `${borderRadius}px`,
    shadow: shadow ? "0 2px 8px rgba(0,0,0,0.08)" : "none",
  };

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

  const isElectronics =
    item?.productType === "Electronics" &&
    Array.isArray(item?.electronicsVariants) &&
    item.electronicsVariants.length > 0;
  const hasVariants = isGrocery || isClothing || isFootwear || isElectronics;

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
  const [selectedElectronics, setSelectedElectronics] = useState(
    isElectronics
      ? item.electronicsVariants.find((v) => v.stock > 0) ||
          item.electronicsVariants[0]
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
    if (isElectronics) return selectedElectronics || item;
    return item;
  }, [
    isFootwear,
    isClothing,
    isGrocery,
    isElectronics,
    selectedElectronics,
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

  const images = useMemo(() => {
    const source = activeSource || item;

    if (!source) return ["/placeholder.png"];

    // 🔥 Handle Paste Image Address
    if (source.ImageType === "Paste_Image_Address") {
      if (Array.isArray(source.ImageAddress)) {
        return source.ImageAddress;
      }
      return [source.ImageAddress];
    }

    // 🔥 Handle uploaded images array
    if (Array.isArray(source.images) && source.images.length > 0) {
      return source.images.map((img) => img?.url || img);
    }

    // 🔥 Single image fallback
    if (source?.image?.url) return [source.image.url];

    return ["/placeholder.png"];
  }, [activeSource, item]);
  const [isHovered, setIsHovered] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(0);

  const hasMultipleImages = images.length > 1;
  useEffect(() => {
    if (!isHovered || !hasMultipleImages) return;

    let interval = setInterval(() => {
      setHoverIndex((prev) => (prev + 1) % images.length);
    }, 1500);

    return () => clearInterval(interval);
  }, [isHovered, images, hasMultipleImages]);
  const handleMouseEnter = () => {
    if (!hasMultipleImages) return;
    setIsHovered(true);
    setHoverIndex(1); // start from 2nd image
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setHoverIndex(0); // 🔥 reset to first image
  };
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
    isElectronics,
    selectedElectronics,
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

    if (isElectronics) {
      if (!selectedElectronics) return null;

      return {
        type: "Electronics",
        variantId: selectedElectronics._id,
        label: selectedElectronics.label || selectedElectronics.size,
        price: selectedElectronics.offerPrice ?? selectedElectronics.price,
        originalPrice: selectedElectronics.price,
        offerPrice: selectedElectronics.offerPrice ?? null,
        discount: selectedElectronics.discount ?? 0,
        stock: selectedElectronics.stock,
        sku: selectedElectronics.sku,
        ImageType: selectedElectronics.ImageType,
        ImageAddress: selectedElectronics.ImageAddress ?? [],
        images: selectedElectronics.images ?? [],
      };
    }
    return null;
  }, [
    isFootwear,
    isClothing,
    isGrocery,
    isElectronics,
    selectedElectronics,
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
          (v) => String(v._id) === String(selectedVariant?._id),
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
          (s) => String(s._id) === String(selectedFootwearSize?._id),
        ) ||
        item?.footwearVariants?.find((s) =>
          s.colors?.some((c) => c.stock > 0),
        ) ||
        item?.footwearVariants?.[0] ||
        null;

      const nextColor =
        nextSize?.colors?.find(
          (c) => String(c._id) === String(selectedFootwearColor?._id),
        ) ||
        nextSize?.colors?.find((c) => c.stock > 0) ||
        nextSize?.colors?.[0] ||
        null;

      setSelectedFootwearSize(nextSize);
      setSelectedFootwearColor(nextColor);
      setSelectedVariant(null);
      setSelectedSize(null);
    }

    if (isElectronics) {
      const nextVariant =
        item?.electronicsVariants?.find(
          (v) => String(v._id) === String(selectedElectronics?._id),
        ) ||
        item?.electronicsVariants?.find((v) => !v.outOfStock && v.stock > 0) ||
        item?.electronicsVariants?.[0] ||
        null;
  setSelectedElectronics(nextVariant)
      setSelectedVariant(null);
      setSelectedSize(null);
      setSelectedFootwearSize(null);
      setSelectedFootwearColor(null);
    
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
    if (isElectronics && selectedElectronics) {
      return {
        title: item?.brand || item?.shopName || "Product",
        subtitle: item?.itemName,
        label: selectedElectronics?.label || selectedElectronics?.size || "",
        price: selectedElectronics?.offerPrice ?? selectedElectronics?.price ?? 0,
        originalPrice: selectedElectronics?.price ?? 0,
        image:
          selectedElectronics?.ImageAddress?.[0] ||
          selectedElectronics?.images?.[0]?.url ||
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
    isElectronics,
    isFootwear,
    selectedElectronics,
    selectedVariant,
    selectedSize,
    selectedFootwearSize,
    selectedFootwearColor,
  ]);
  const wishlistVariantKey = useMemo(() => {
    if (!resolvedSelection) return null;

    if (resolvedSelection.type === "Footwear") {
      return `${resolvedSelection.sizeId}-${resolvedSelection.colorId}`;
    }

    return resolvedSelection.variantId || null;
  }, [resolvedSelection]);

  const wishlistIdentity = buildWishlistIdentity(item, resolvedSelection);

  const isWishlisted =
    wishlistIdentity &&
    (wishlistLoadingKey === wishlistIdentity.wishlistKey ||
      wishlist.some(
        (entry) => entry.wishlistKey === wishlistIdentity.wishlistKey,
      ));

  const hexToRGBA = (hex, alpha = 0.12) => {
    if (!hex) return `rgba(0,0,0,${alpha})`;

    const cleanHex = hex.replace("#", "");

    const bigint = parseInt(cleanHex, 16);

    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;

    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const titleRef = React.useRef(null);
  const [isSingleLine, setIsSingleLine] = useState(false);

  useEffect(() => {
    if (!titleRef.current) return;

    const el = titleRef.current;

    const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
    const lines = Math.round(el.offsetHeight / lineHeight);

    setIsSingleLine(lines === 1);
  }, [item?.itemName, selectedLabel]);

  const normalizedVariants = useMemo(() => {
    if (isGrocery) {
      return item.variants.map((v) => ({
        id: v._id,
        label: v.label || v.size,
        price: v.offerPrice ?? v.price,
        originalPrice: v.price,
        discount:
          v.discount ||
          (v.price && v.offerPrice
            ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
            : 0),
        stock: v.stock,
        type: "Grocery",
        raw: v,
      }));
    }

    if (isClothing) {
      return item.sizes.map((s) => ({
        id: s._id,
        label: s.size || s.label,
        price: s.offerPrice ?? s.price,
        originalPrice: s.price,
        discount:
          s.discount ||
          (s.price && s.offerPrice
            ? Math.round(((s.price - s.offerPrice) / s.price) * 100)
            : 0),
        stock: s.stock,
        type: "Clothing",
        raw: s,
      }));
    }

    return [];
  }, [item, isGrocery, isClothing]);
  const activeItem = useMemo(() => {
    if (isFootwear) return selectedFootwearColor || selectedFootwearSize;
    if (isClothing) return selectedSize;
    return selectedVariant;
  }, [
    isFootwear,
    isClothing,
    selectedVariant,
    selectedSize,
    selectedFootwearSize,
    selectedFootwearColor,
  ]);

  const PriceBlock = ({ price, original, discount }) => (
    <div className="mt-1 flex items-center gap-1.5 flex-wrap">
      <span className="text-[18px] font-bold text-[#2b2b2b]">₹{price}</span>

      {original > price && (
        <span className="text-[11px] text-[#8a8a8a] line-through">
          ₹{original}
        </span>
      )}

      {discount > 0 && (
        <span
          className="rounded px-1.5 py-[1px] text-[9px] font-bold"
          style={{
            borderColor: hexToRGBA(cardTheme.savedPrice, 0.4),
            backgroundColor: hexToRGBA(cardTheme.savedPrice, 0.12),
            color: hexToRGBA(cardTheme.savedPrice, 1),
          }}
        >
          {discount}% OFF
        </span>
      )}
    </div>
  );
  return (
    <div
      onClick={handleOpenProduct}
      className="shrink-0 border border-gray-300 sm:pb-4"
      style={{
        backgroundColor: cardTheme.bg,
        borderRadius: '5px',
        boxShadow: cardTheme.shadow,
      }}
    >
      <div
        className="relative p-2"
        style={{
          borderRadius: cardTheme.radius,
          backgroundColor: "#fafafa",
          border: "1px solid #e8e8e8",
        }}
      >
        {/* DISCOUNT BADGE */}
        {discount > 0 && (
          <div
            className="absolute top-1 left-1 z-10  text-[8px] px-2 py-0.5 rounded-none rounded-br-lg rounded-tl-lg"
            style={{
              backgroundColor: cardTheme.badgeBg,
              color: cardTheme.badgeText,
            }}
          >
            {discount}% OFF
          </div>
        )}

        {/* WISHLIST */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(item, resolvedSelection);
          }}
          className="absolute top-0 right-0 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-transparent shadow"
        >
          <Heart
            size={18}
            style={{
              color: isWishlisted ? cardTheme.btnBg : "#9ca3af",
              fill: isWishlisted ? cardTheme.btnBg : "none",
            }}
          />
        </button>
        <div
          className="relative flex h-[100px] sm:h-[150px] items-center justify-center overflow-hidden"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {hasMultipleImages ? (
            images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={item?.itemName}
                className={`absolute h-[100px] sm:h-[150px] w-full object-contain transition-opacity duration-500 ${
                  index === hoverIndex ? "opacity-100" : "opacity-0"
                } ${isOutOfStock ? "opacity-50" : ""}`}
                loading="lazy"
                onError={(e) => (e.target.src = "/placeholder.png")}
              />
            ))
          ) : (
            <img
              src={images[0]}
              alt={item?.itemName}
              className={`h-[100px] w-full object-contain ${
                isOutOfStock ? "opacity-50" : ""
              }`}
              loading="lazy"
              onError={(e) => (e.target.src = "/placeholder.png")}
            />
          )}
        </div>

        <div className="absolute -bottom-4 right-1.5 z-10">
          <AnimatePresence mode="wait">
            {cartQty > 0 ? (
              <motion.div
                key="counter"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center rounded-full bg-white border border-gray-200 shadow-md overflow-hidden"
              >
                {/* DECREASE */}
                <button
                  onClick={handleDecrease}
                  className="flex items-center justify-center w-7 h-7 active:scale-90 transition"
                  style={{ color: cardTheme.btnBg }}
                >
                  <Minus size={14} strokeWidth={2.5} />
                </button>

                {/* COUNT */}
                <motion.span
                  key={cartQty}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  className="flex items-center justify-center min-w-[28px] px-1 text-[12px] font-bold"
                  style={{ color: cardTheme.btnBg }}
                >
                  {cartQty}
                </motion.span>

                {/* INCREASE */}
                <button
                  onClick={handleIncrease}
                  className="flex items-center justify-center w-7 h-7 active:scale-90 transition"
                  style={{
                    background: cardTheme.btnBg,
                    color: "#fff",
                  }}
                >
                  <Plus size={14} strokeWidth={2.5} />
                </button>
              </motion.div>
            ) : (
              <motion.button
                key="add"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                type="button"
                onClick={handleAdd}
                disabled={isOutOfStock}
                className="flex h-8 w-8 items-center justify-center bg-white rounded-md shadow-md active:scale-90 transition"
                style={{
                  border: `1px solid ${cardTheme.btnBg}`,
                  color: cardTheme.btnBg,
                }}
              >
                <Plus size={16} strokeWidth={2.4} />
              </motion.button>
            )}
          </AnimatePresence>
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
                    isSelected ? "border border-gray-400" : "border-gray-300"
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
        <h3
          ref={titleRef}
          className="mt-1 line-clamp-2 min-h-[30px] text-[12px] font-medium leading-[1.2]"
          style={{ color: cardTheme.title }}
        >
          {item?.itemName}
          {isSingleLine ||
            (selectedLabel && (
              <span style={{ color: cardTheme.subtitle }}>
                {" "}
                - {selectedLabel}
              </span>
            ))}
        </h3>

        <div className="mt-1 flex items-end gap-1">
          <span
            className="text-[16px] font-bold leading-none"
            style={{ color: cardTheme.price }}
          >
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
          <div
            className="mt-1.5 border border-dashed px-1.5 py-1 text-[10px] font-medium leading-none"
            style={{
              borderColor: hexToRGBA(cardTheme.savedPrice, 0.4),
              backgroundColor: hexToRGBA(cardTheme.savedPrice, 0.12), // light shade
              color: hexToRGBA(cardTheme.savedPrice, 1),
            }}
          >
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
                    <p
                      className="mt-0.5 text-[12px] font-medium text-[#0b8f43]"
                      style={{
                        color: cardTheme.badgeBg,
                      }}
                    >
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
                                <span
                                  className="rounded bg-[#8ab84f] px-1.5 py-[1px] text-[9px] font-bold text-white"
                                  style={{
                                    borderColor: hexToRGBA(
                                      cardTheme.savedPrice,
                                      0.4,
                                    ),
                                    backgroundColor: hexToRGBA(
                                      cardTheme.savedPrice,
                                      0.12,
                                    ), // light shade
                                    color: hexToRGBA(cardTheme.savedPrice, 1),
                                  }}
                                >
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
                              style={{
                                borderColor: hexToRGBA(cardTheme.btnBg, 0.9),
                                backgroundColor: hexToRGBA(
                                  cardTheme.btnBg,
                                  0.82,
                                ), // light shade
                                color: hexToRGBA(cardTheme.btnText, 1),
                              }}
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
                              ((size.price - size.offerPrice) / size.price) *
                                100,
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
                            ? "border-[#c7c7c7] bg-[#f5faec]"
                            : "border-[#ececec] bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          {/* <div className="min-w-0 flex-1">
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
                        </div> */}
                          <PriceBlock
                            price={selection.price}
                            original={selection.originalPrice}
                            discount={selection.discount}
                          />
                          {qty > 0 ? (
                            <div
                              className="flex h-8 items-center overflow-hidden rounded-[2px] bg-[#0b8f43] px-1 text-white"
                              style={{
                                borderColor: hexToRGBA(cardTheme.btnBg, 0.9),
                                backgroundColor: hexToRGBA(
                                  cardTheme.btnBg,
                                  0.82,
                                ),
                                color: hexToRGBA(cardTheme.btnText, 1),
                              }}
                            >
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
                              style={{
                                borderColor: hexToRGBA(cardTheme.btnBg, 0.9),
                                backgroundColor: hexToRGBA(
                                  cardTheme.btnBg,
                                  0.82,
                                ),
                                color: hexToRGBA(cardTheme.btnText, 1),
                              }}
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
                          ? "border-[#c7c7c7] bg-[#f5faec]"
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
                            //                           <div
                            //                             key={color._id}
                            //                             onClick={() => {
                            //                               setSelectedFootwearSize(size);
                            //                               setSelectedFootwearColor(color);
                            //                             }}
                            //                             className={`flex w-full cursor-pointer items-center justify-between rounded-[8px] border p-2 ${
                            //                               isSelectedColor
                            //                                 ? "border-[#c7c7c7] bg-[#f8fff0]"
                            //                                 : "border-[#ededed] bg-white"
                            //                             }`}
                            //                           >

                            //   <PriceBlock
                            //     price={selection.price}
                            //     original={selection.originalPrice}
                            //     discount={selection.discount}
                            //   />

                            //                             {qty > 0 ? (
                            //                               <div className="flex h-8 items-center overflow-hidden rounded-[2px] bg-[#0b8f43] px-1 text-white" style={{
                            //   borderColor: hexToRGBA(cardTheme.btnBg, 0.9),
                            //   backgroundColor: hexToRGBA(cardTheme.btnBg, 0.82),
                            //   color: hexToRGBA(cardTheme.btnText, 1),
                            // }}>
                            //                                 <button
                            //                                   type="button"
                            //                                   onClick={(e) => {
                            //                                     e.stopPropagation();
                            //                                     setSelectedFootwearSize(size);
                            //                                     setSelectedFootwearColor(color);
                            //                                     updateQuantity?.(footwearCartKey, qty - 1);
                            //                                   }}
                            //                                   className="flex h-7 w-7 items-center justify-center"
                            //                                 >
                            //                                   -
                            //                                 </button>

                            //                                 <span className="min-w-[18px] text-center text-[12px] font-semibold">
                            //                                   {qty}
                            //                                 </span>

                            //                                 <button
                            //                                   type="button"
                            //                                   onClick={(e) => {
                            //                                     e.stopPropagation();
                            //                                     setSelectedFootwearSize(size);
                            //                                     setSelectedFootwearColor(color);
                            //                                     addToCart?.(item, selection, 1);
                            //                                   }}
                            //                                   className="flex h-7 w-7 items-center justify-center"
                            //                                 >
                            //                                   +
                            //                                 </button>
                            //                               </div>
                            //                             ) : (
                            //                               <button
                            //                                 type="button"
                            //                                 onClick={(e) => {
                            //                                   e.stopPropagation();
                            //                                   setSelectedFootwearSize(size);
                            //                                   setSelectedFootwearColor(color);
                            //                                   addToCart?.(item, selection, 1);
                            //                                 }}
                            //                                 className="h-8 min-w-[70px] rounded-[2px] bg-[#0b8f43] px-3 text-[13px] font-semibold text-white"
                            //                                 style={{
                            //   borderColor: hexToRGBA(cardTheme.btnBg, 0.9),
                            //   backgroundColor: hexToRGBA(cardTheme.btnBg, 0.82),
                            //   color: hexToRGBA(cardTheme.btnText, 1),
                            // }}
                            //                               >
                            //                                 Add
                            //                               </button>
                            //                             )}
                            //                           </div>
                            <div
                              key={color._id}
                              onClick={() => {
                                setSelectedFootwearSize(size);
                                setSelectedFootwearColor(color);
                              }}
                              className={`flex flex-col items-start w-full justify-start gap-3 rounded-[10px] border p-3 transition ${
                                isSelectedColor
                                  ? "border-[#46ad71] bg-[#e0f3c9]"
                                  : "border-[#a8a8a8] bg-white"
                              }`}
                            >
                              {/* 🔹 LEFT: SIZE + COLOR */}
                              <div className="flex items-center gap-2 min-w-0 flex-1 w-full">
                                {/* Color dot */}
                                <span
                                  className="h-7 w-7 rounded-full border border-gray-500 shrink-0"
                                  style={{
                                    backgroundColor: color.colorCode || "#ccc",
                                  }}
                                />

                                {/* Label */}
                                <div className="flex flex-col leading-tight">
                                  <span className="text-[12px] font-semibold text-[#222] truncate">
                                    {size.size} /{" "}
                                    {color.colorName || color.color}
                                  </span>

                                  <span className="text-[10px] text-gray-500">
                                    {color.stock > 0
                                      ? "In Stock"
                                      : "Out of Stock"}
                                  </span>
                                </div>
                              </div>

                              <div className="flex justify-between w-full">
                                {/* 🔹 MIDDLE: PRICE */}
                                <div className="flex flex-col items-end">
                                  <PriceBlock
                                    price={selection.price}
                                    original={selection.originalPrice}
                                    discount={selection.discount}
                                  />
                                </div>

                                {/* 🔹 RIGHT: ACTION */}
                                {qty > 0 ? (
                                  <div
                                    className="flex h-8 items-center overflow-hidden rounded-md px-1"
                                    style={{
                                      borderColor: hexToRGBA(
                                        cardTheme.btnBg,
                                        0.9,
                                      ),
                                      backgroundColor: hexToRGBA(
                                        cardTheme.btnBg,
                                        0.82,
                                      ),
                                      color: hexToRGBA(cardTheme.btnText, 1),
                                    }}
                                  >
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        updateQuantity?.(
                                          footwearCartKey,
                                          qty - 1,
                                        );
                                      }}
                                      className="flex h-7 w-7 items-center justify-center"
                                    >
                                      -
                                    </button>

                                    <span className="min-w-[18px] text-center text-[12px] font-semibold">
                                      {qty}
                                    </span>

                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        addToCart?.(item, selection, 1);
                                      }}
                                      className="flex h-7 w-7 items-center justify-center"
                                    >
                                      +
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      addToCart?.(item, selection, 1);
                                    }}
                                    className="h-8 min-w-[60px] rounded-sm px-3 text-[12px] font-semibold flex place-items-center justify-center gap-1"
                                    style={{
                                      borderColor: hexToRGBA(
                                        cardTheme.btnBg,
                                        0.9,
                                      ),
                                      backgroundColor: hexToRGBA(
                                        cardTheme.btnBg,
                                        0.82,
                                      ),
                                      color: hexToRGBA(cardTheme.btnText, 1),
                                    }}
                                  >
                                    <IoAdd /> Add
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                           {isElectronics &&
                  item.electronicsVariants.map((variant) => {
                    const selection = {
                      type: "Electronics",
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
                        onClick={() => setSelectedElectronics(variant)}
                        className={`mb-3 cursor-pointer rounded-[10px] border p-3 ${
                          String(selectedElectronics?._id) === String(variant._id)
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
                                <span
                                  className="rounded bg-[#8ab84f] px-1.5 py-[1px] text-[9px] font-bold text-white"
                                  style={{
                                    borderColor: hexToRGBA(
                                      cardTheme.savedPrice,
                                      0.4,
                                    ),
                                    backgroundColor: hexToRGBA(
                                      cardTheme.savedPrice,
                                      0.12,
                                    ), // light shade
                                    color: hexToRGBA(cardTheme.savedPrice, 1),
                                  }}
                                >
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
                                  setSelectedElectronics(variant);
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
                                  setSelectedElectronics(variant);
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
                                setSelectedElectronics(variant);
                                addToCart?.(item, selection, 1);
                              }}
                              className="h-8 min-w-[70px] rounded-[2px] bg-[#0b8f43] px-3 text-[13px] font-semibold text-white"
                              style={{
                                borderColor: hexToRGBA(cardTheme.btnBg, 0.9),
                                backgroundColor: hexToRGBA(
                                  cardTheme.btnBg,
                                  0.82,
                                ), // light shade
                                color: hexToRGBA(cardTheme.btnText, 1),
                              }}
                            >
                              Add
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        )}
    </div>
  );
};
