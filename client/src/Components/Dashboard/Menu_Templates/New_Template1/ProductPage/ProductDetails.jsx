import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaHeart,
  FaRegHeart,
  FaCheck,
  FaShoppingCart,
} from "react-icons/fa";

import { FaLink } from "react-icons/fa";
import { AppContext } from "../../../../../../Context/Global_Context";
import toast from "react-hot-toast";
import { useNavigate, useOutletContext } from "react-router-dom";

const ProductDetails = ({ product, Shop, setCartOpen }) => {
  const {
    toggleWishlist,
    isInWishlist,
    addToCart,
    getItemQuantity,
    updateQuantity,
    removeFromCart,
    cart,
    wishlistLoadingKey,
    buildWishlistIdentity,
    wishlist,
  } = useContext(AppContext);
 let{mobileNavbarStyle}=useOutletContext();

  let navigate = useNavigate();
  const cartTotals = cart.reduce(
    (acc, item) => {
      const activeOption = item.selectedOption || null;

      const mrp = Number(activeOption?.price ?? item.price ?? 0);

      const offerPrice = Number(
        activeOption?.offerPrice ?? item.offerPrice ?? mrp,
      );

      const gstPercent = Number(activeOption?.gst ?? item.gst ?? 0);

      const gstType = activeOption?.gstType ?? item.gstType ?? "exclusive";

      const qty = Number(item.quantity ?? 1);

      const itemMRPTotal = mrp * qty;
      const itemOfferTotal = offerPrice * qty;
      const itemSavings = (mrp - offerPrice) * qty;

      let gstAmount = 0;
      let totalPrice = 0;

      if (gstType === "exclusive") {
        gstAmount = ((offerPrice * gstPercent) / 100) * qty;
        totalPrice = itemOfferTotal + gstAmount;
        acc.exclusiveGST += gstAmount;
      } else if (gstType === "inclusive") {
        gstAmount = ((offerPrice * gstPercent) / (100 + gstPercent)) * qty;
        totalPrice = itemOfferTotal;
        acc.inclusiveGST += gstAmount;
      } else {
        totalPrice = itemOfferTotal;
      }

      acc.totalMRP += itemMRPTotal;
      acc.subTotal += itemOfferTotal;
      acc.totalSavings += itemSavings;
      acc.totalGST += gstAmount;
      acc.totalItems += qty;
      acc.grandTotal += totalPrice;

      return acc;
    },
    {
      totalMRP: 0,
      subTotal: 0,
      totalSavings: 0,
      totalGST: 0,
      grandTotal: 0,
      totalItems: 0,
      inclusiveGST: 0,
      exclusiveGST: 0,
    },
  );
  const [qty, setQty] = useState(1);

  const isFootwear = product.footwearVariants?.length > 0;

  /* ========================================
     NORMAL PRODUCT (sizes / variants)
  ======================================== */
  const flatVariants = useMemo(() => {
    if (isFootwear) return [];
    if (product.sizes?.length) return product.sizes;
    if (product.variants?.length) return product.variants;
    return [];
  }, [product, isFootwear]);

  /* ========================================
     STATE
  ======================================== */
  // const [selectedVariant, setSelectedVariant] = useState(null);
  // const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  // 🧩 Selections
  const hasSizes =
    product?.productType === "Clothing" && product?.sizes?.length > 0;

  // 🧠 Type checks

  const hasVariants =
    product?.productType === "Grocery" && product?.variants?.length > 0;

  const hasFootwearVariants =
    product?.productType === "Footwear" &&
    product?.footwearVariants?.length > 0;
  const [selectedSize, setSelectedSize] = useState(
    hasSizes
      ? product.sizes.find((s) => s.stock > 0) || product.sizes[0]
      : null,
  );

  const [selectedVariant, setSelectedVariant] = useState(
    hasVariants
      ? product.variants.find((v) => v.stock > 0) || product.variants[0]
      : null,
  );
  /* ========================================
     DEFAULT SELECTION
  ======================================== */
  useEffect(() => {
    if (isFootwear) {
      const firstSize = product.footwearVariants[0];
      setSelectedSize(firstSize);
      setSelectedColor(firstSize?.colors?.[0]);
    } else if (flatVariants.length > 0) {
      setSelectedVariant(flatVariants[0]);
    }
  }, [product]);

  /* ========================================
     ACTIVE ITEM (PRICE SOURCE)
  ======================================== */
  const activeItem = isFootwear ? selectedColor : selectedVariant;

  /* ========================================
     IMAGES
  ======================================== */
  const images = useMemo(() => {
    if (!activeItem) return [];

    // If manually pasted URLs
    if (activeItem.ImageType === "Paste_Image_Address") {
      return activeItem.ImageAddress || [];
    }

    // If uploaded images stored as [{ url }]
    if (activeItem.ImageType === "Upload_Image") {
      return (activeItem.images || []).map((img) => img.url);
    }

    return [];
  }, [activeItem]);

  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [activeItem]);

  /* ========================================
     PRICE
  ======================================== */
  const price = activeItem?.offerPrice || activeItem?.price;
  const originalPrice = activeItem?.offerPrice ? activeItem.price : null;
  const discount = activeItem?.discount || 0;

  const [viewCount] = useState(() => Math.floor(Math.random() * 80) + 120);

  const [soldCount] = useState(() => Math.floor(Math.random() * 50) + 30);

  //Social Media

  const currentUrl = window.location.href;
  const shareText = encodeURIComponent(product?.itemName || "");
  const encodedUrl = encodeURIComponent(currentUrl);

  const socialLinks = [];

  // FACEBOOK SHARE
  if (Shop?.facebook) {
    socialLinks.push({
      icon: <FaFacebookF />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    });
  }

  // TWITTER SHARE
  if (Shop?.twitter) {
    socialLinks.push({
      icon: <FaTwitter />,
      url: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${shareText}`,
    });
  }

  // INSTAGRAM (cannot direct share, open profile)
  if (Shop?.instagram) {
    socialLinks.push({
      icon: <FaInstagram />,
      url: Shop.instagram,
    });
  }

  // WHATSAPP SHARE
  if (Shop?.whatsapp?.number) {
    socialLinks.push({
      icon: <FaWhatsapp />,
      url: `https://wa.me/${Shop?.whatsapp?.countryCode}${Shop.whatsapp.number}?text=${encodedUrl}`,
    });
  }

  // YOUTUBE (open channel)
  if (Shop?.youtube) {
    socialLinks.push({
      icon: <FaYoutube />,
      url: Shop.youtube,
    });
  }
  const [shareOpen, setShareOpen] = useState(false);
  useEffect(() => {
    const handleClickOutside = () => setShareOpen(false);
    if (shareOpen) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [shareOpen]);

  const selectedOption = useMemo(() => {
    if (isFootwear) return selectedColor || null;
    if (flatVariants.length > 0) return selectedVariant || null;
    return product;
  }, [isFootwear, selectedColor, selectedVariant, flatVariants, product]);

  const resetTimerRef = useRef(null);

  const resolveFootwearVariant = () => {
    if (!selectedFootwearSize || !selectedFootwearColor) return null;

    // Find correct size group
    const sizeGroup = product.footwearVariants.find(
      (s) => s._id === selectedFootwearSize._id,
    );

    if (!sizeGroup) return null;

    // Find correct color inside size
    const colorVariant = sizeGroup.colors.find(
      (c) => c._id === selectedFootwearColor._id,
    );

    if (!colorVariant) return null;

    return {
      type: "Footwear",

      // IDs
      sizeId: sizeGroup._id,
      colorId: colorVariant._id,

      // Display values
      size: sizeGroup.size,
      colorName: colorVariant.colorName,
      colorCode: colorVariant.colorCode,

      label: `${sizeGroup.size} / ${colorVariant.colorName}`,

      // Pricing snapshot (FROM COLOR)
      price: colorVariant.offerPrice,
      originalPrice: colorVariant.price,
      offerPrice: colorVariant.offerPrice ?? null,
      discount: colorVariant.discount ?? 0,

      // Inventory snapshot (FROM COLOR)
      stock: colorVariant.stock,
      sku: colorVariant.sku,
      barcode: colorVariant.barcode,

      // Tax snapshot
      gst: colorVariant.gst,
      gstType: colorVariant.gstType,

      // Media snapshot
      ImageType: colorVariant.ImageType,
      ImageAddress: colorVariant.ImageAddress ?? [],
      images: colorVariant.images ?? [],
    };
  };
  const resolveSelectedOption = () => {
    switch (product.productType) {
      case "Clothing": {
        if (!selectedSize) return null;

        return {
          type: "Clothing",
          variantId: selectedSize._id,
          label: selectedSize.size,

          price: selectedSize.offerPrice,
          originalPrice: selectedSize.price,
          discount: selectedSize.discount ?? 0,

          stock: selectedSize.stock,
          sku: selectedSize.sku,
          gst: selectedSize.gst,
          gstType: selectedSize.gstType,

          ImageType: selectedSize.ImageType,
          ImageAddress: selectedSize.ImageAddress ?? [],
          images: selectedSize.images ?? [],
        };
      }

      case "Grocery": {
        if (!selectedVariant) return null;

        return {
          type: "Grocery",
          variantId: selectedVariant._id,
          label: selectedVariant.label,

          price: selectedVariant.offerPrice,
          originalPrice: selectedVariant.price,
          discount: selectedVariant.discount ?? 0,

          stock: selectedVariant.stock,
          sku: selectedVariant.sku,
          gst: selectedVariant.gst,
          gstType: selectedVariant.gstType,

          ImageType: selectedVariant.ImageType,
          ImageAddress: selectedVariant.ImageAddress ?? [],
          images: selectedVariant.images ?? [],
        };
      }
      case "Footwear":
        return resolveFootwearVariant();

      // case "Electronics": {
      //   if (!selectedElectronicVariant) return null;

      //   return {
      //     type: "Electronics",
      //     variantId: selectedElectronicVariant._id,
      //     label: `${selectedElectronicVariant.brand} ${selectedElectronicVariant.model}`,

      //     price:
      //       selectedElectronicVariant.offerPrice ??
      //       selectedElectronicVariant.price,
      //     originalPrice: selectedElectronicVariant.price,
      //     discount: selectedElectronicVariant.discount ?? 0,

      //     stock: selectedElectronicVariant.stock,
      //     sku: selectedElectronicVariant.sku,
      //     gst: selectedElectronicVariant.gst,
      //     gstType: selectedElectronicVariant.gstType,

      //     ImageType: selectedElectronicVariant.ImageType,
      //     ImageAddress: selectedElectronicVariant.ImageAddress ?? [],
      //   };
      // }

      default:
        return null;
    }
  };

  const addItemLogic = () => {
    const resolvedOption = resolveSelectedOption();

    // Variant-required product types
    const variantRequiredTypes = [
      "Clothing",
      "Grocery",
      "Footwear",
      "Electronics",
    ];

    if (variantRequiredTypes.includes(product.productType) && !resolvedOption) {
      switch (product.productType) {
        case "Clothing":
          toast.error("Select size");
          break;
        case "Grocery":
          toast.error("Select variant");
          break;
        case "Footwear":
          toast.error("Select size & color");
          break;
        case "Electronics":
          toast.error("Select variant");
          break;
        default:
          toast.error("Select variant");
      }

      return false;
    }

    addToCart(product, resolvedOption, qty);
    return true;
  };
  const handleAddWithAnimation = () => {
    if (isOutOfStock || added) return;

    const success = addItemLogic();
    if (!success) return;

    setAdded(true);

    // Clear previous timer if exists
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }

    resetTimerRef.current = setTimeout(() => {
      setAdded(false);
      resetTimerRef.current = null;
    }, 5000);
  };

  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const [selectedFootwearSize, setSelectedFootwearSize] = useState(null);
  const [selectedFootwearColor, setSelectedFootwearColor] = useState(null);
  const activeSource =
    (hasSizes && selectedSize) ||
    (hasFootwearVariants && selectedFootwearColor) ||
    (hasVariants && selectedVariant) ||
    product;

  // const resolvedOption = resolveSelectedOption();

  const resolvedOption = useMemo(() => {
    return resolveSelectedOption();
  }, [
    product.productType,
    selectedSize,
    selectedVariant,
    selectedFootwearSize,
    selectedFootwearColor,
  ]);

  const currentStock = resolvedOption?.stock ?? product.stock ?? 0;

  const isOutOfStock = currentStock <= 0;

  // const cartQty = getItemQuantity(product._id, resolvedOption);

  const variantId =
    resolvedOption?.variantId || resolvedOption?.colorId || null;

  const cartKey = variantId
    ? `${product._id}_${variantId}`
    : `${product._id}_base`;

  const cartQty = getItemQuantity(cartKey);

  const isInCart = cartQty > 0;

  const wishlistKey = variantId
    ? `${product._id}_${variantId}`
    : `${product._id}_base`;

  const identity = useMemo(() => {
    return buildWishlistIdentity(product, resolvedOption);
  }, [product._id, resolvedOption]);

  const inWishlist = useMemo(() => {
    if (!identity) return false;

    return wishlist.some((w) => w.wishlistKey === identity.wishlistKey);
  }, [wishlist, identity]);
  const [variantDropdownOpen, setVariantDropdownOpen] = useState(false);

  const getProductLabelConfig = (label) => {
    switch (label) {
      case "new-arrival":
        return {
          text: "New Arrival",
          className: "bg-emerald-600 text-white",
        };

      case "best-seller":
        return {
          text: "Best Seller",
          className: "bg-amber-400 text-black",
        };

      case "limited-stock":
        return {
          text: "Limited Stock",
          className: "bg-red-600 text-white animate-pulse",
        };

      case "limited-time":
        return {
          text: "Limited Time",
          className: "bg-purple-600 text-white",
        };

      default:
        return null;
    }
  };
  const touchStartX = useRef(0);
const touchEndX = useRef(0);
const isDragging = useRef(false);
const handleTouchStart = (e) => {
  touchStartX.current = e.touches[0].clientX;
};

const handleTouchMove = (e) => {
  touchEndX.current = e.touches[0].clientX;
};

const handleTouchEnd = () => {
  const diff = touchStartX.current - touchEndX.current;

  if (Math.abs(diff) > 50) {
    if (diff > 0) {
      // 👉 swipe left (next)
      setActiveImage((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    } else {
      // 👉 swipe right (prev)
      setActiveImage((prev) =>
        prev === 0 ? images.length - 1 : prev - 1
      );
    }
  }
};
const handleMouseDown = (e) => {
  isDragging.current = true;
  touchStartX.current = e.clientX;
};

const handleMouseMove = (e) => {
  if (!isDragging.current) return;
  touchEndX.current = e.clientX;
};

const handleMouseUp = () => {
  if (!isDragging.current) return;

  const diff = touchStartX.current - touchEndX.current;

  if (Math.abs(diff) > 50) {
    if (diff > 0) {
      setActiveImage((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    } else {
      setActiveImage((prev) =>
        prev === 0 ? images.length - 1 : prev - 1
      );
    }
  }

  isDragging.current = false;
};
const [variantSheetOpen, setVariantSheetOpen] = useState(false);
const [image, setImage] = useState([]);
// const [activeImage, setActiveImage] = useState(0);
const getVariantImages = (variant) => {
  if (!variant) return [];

  if (variant.ImageType === "Paste_Image_Address") {
    if (Array.isArray(variant.ImageAddress)) {
      return variant.ImageAddress;
    }
    return [variant.ImageAddress];
  }

  if (Array.isArray(variant.images) && variant.images.length > 0) {
    return variant.images.map((img) => img?.url || img);
  }

  if (variant?.image?.url) {
    return [variant.image.url];
  }

  return [];
};
  if (!product) return null;
  /* ========================================
     UI
  ======================================== */
  return (
    <div className="max-w-9xl mx-auto p-2 sm:p-4 md:p-8 grid grid-cols-1 lg:grid-cols-2 sm:gap-6 gap-6 mt-0 sm:mt-10 relative">
      {/* ================= IMAGES ================= */}
      <div className="flex flex-col-reverse md:flex-row gap-6 lg:sticky lg:top-35 max-h-[500px]">
        {/* THUMBNAILS */}
        <div className="md:flex md:flex-col grid grid-cols-5 gap-3">
          {images.map((img, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(index)}
              className={`relative border transition-all duration-200
          ${
            activeImage === index
              ? "border-gray-400 rounded-md"
              : "border-gray-200 hover:border-gray-400"
          }
        `}
            >
              <img
                src={img}
                alt="thumb"
                className="w-16 h-16 sm:w-20 sm:h-20 object-cover"
              />
            </button>
          ))}
        </div>

        {/* MAIN IMAGE */}
        <div
  className="relative flex-1 bg-white border border-gray-200 overflow-hidden group cursor-grab active:cursor-grabbing"

  onTouchStart={handleTouchStart}
  onTouchMove={handleTouchMove}
  onTouchEnd={handleTouchEnd}

  onMouseDown={handleMouseDown}
  onMouseMove={handleMouseMove}
  onMouseUp={handleMouseUp}
  onMouseLeave={handleMouseUp}
>
          {/* IMAGE COUNTER */}
          <div className="absolute bottom-1 left-1 text-xs px-3 py-1 z-20"
           style={{color:mobileNavbarStyle?.backgroundColor}}>
            {activeImage + 1} / {images.length}
          </div>

          {/* ARROWS */}
          {images.length > 1 && (
            <>
              <button
                onClick={() =>
                  setActiveImage((prev) =>
                    prev === 0 ? images.length - 1 : prev - 1,
                  )
                }
                className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white border border-gray-300 w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full"
           
              >
                ‹
              </button>

              <button
                onClick={() =>
                  setActiveImage((prev) =>
                    prev === images.length - 1 ? 0 : prev + 1,
                  )
                }
                className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white border border-gray-300 w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full"
                           
              >
                ›
              </button>
            </>
          )}

          {/* ================= PRODUCT LABEL ================= */}
          {activeItem &&
            activeItem.productLabel !== "none" &&
            (() => {
              const labelConfig = getProductLabelConfig(
                activeItem.productLabel,
              );
              if (!labelConfig) return null;

              return (
                <div className="absolute -top-1 left-0 z-30">
                  <span
                    className={`px-4 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-md ${labelConfig.className}`}
                  >
                    {labelConfig.text}
                  </span>
                </div>
              );
            })()}

          {/* ================= SHARE BUTTON ================= */}
          <div
            className="absolute top-1 right-2 z-30"
            onMouseEnter={() => window.innerWidth > 1024 && setShareOpen(true)}
            // onMouseLeave={() => window.innerWidth > 1024 && setShareOpen(false)}
          >
            {/* Main Share Icon */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (window.innerWidth <= 1024) {
                  setShareOpen(!shareOpen);
                }
              }}
              className="w-10 h-10 flex items-center justify-center bg-white border border-gray-300 rounded-full shadow hover:scale-105 transition"
            >
              🔗
            </button>

            {/* SHARE ICONS PANEL */}
            <div
              className={`absolute top-0 right-12 flex items-center gap-3 transition-all duration-300
      ${shareOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-3 pointer-events-none"}
    `}
            >
              {/* Facebook */}
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-black text-white rounded-full hover:scale-110 transition"
                           style={{background:mobileNavbarStyle.backgroundColor,color:mobileNavbarStyle?.color}}
              >
                <FaFacebookF size={14} />
              </a>

              {/* Twitter */}
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-black text-white rounded-full hover:scale-110 transition"
                           style={{background:mobileNavbarStyle.backgroundColor,color:mobileNavbarStyle?.color}}
              >
                <FaTwitter size={14} />
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/?text=${encodeURIComponent(product?.itemName + " " + window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-black text-white rounded-full hover:scale-110 transition"
                           style={{background:mobileNavbarStyle.backgroundColor,color:mobileNavbarStyle?.color}}
              >
                <FaWhatsapp size={14} />
              </a>

              {/* Copy Link */}
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  setShareOpen(false);
                }}
                className="w-9 h-9 flex items-center justify-center bg-black text-white rounded-full hover:scale-110 transition"
                           style={{background:mobileNavbarStyle.backgroundColor,color:mobileNavbarStyle?.color}}
              >
                <FaLink size={14} />
              </button>
            </div>
          </div>

          {/* MAIN IMAGE */}
          {images[activeImage] ? (
        <div
  className="flex transition-transform duration-500 ease-out"
  style={{
    transform: `translateX(-${activeImage * 100}%)`,
  }}
>
  {images.map((img, index) => (
    <img
      key={index}
      src={img}
      className="w-full h-[250px] sm:h-[300px] object-contain flex-shrink-0"
    />
  ))}
</div>
          ) : (
            <div className="h-[400px] flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>
      </div>
      {/* ================= DETAILS ================= */}
      <div className="flex flex-col gap-4 bg-white sm:bg-transparent sm:p-8 p-2 pb-5">
        {/* ================= TITLE + SELECTED VARIANT ================= */}
        <div className="flex justify-start place-items-center  gap-1">
          {/* PRODUCT TITLE */}
          <h1
            className={`
      text-lg sm:text-2xl md:text-3xl
      font-semibold
      text-gray-900
      leading-snug
      tracking-tight
      ${product.itemName.length < 40 ? "line-clamp-1" : "line-clamp-2"}
    `}
          >
            {product.itemName}
          </h1>
<span>-</span>
          {/* ACTIVE VARIANT BADGE */}
          {activeItem && (
            <span
              className="
      text-[14px] sm:text-xs
      font-semibold
    
      whitespace-nowrap
      shrink-0
      uppercase tracking-wide
      flex place-items-center
    "
    style={{color:mobileNavbarStyle?.backgroundColor}}
            >
              {activeItem.label || activeItem.size}
            </span>
          )}
        </div>

        {/* ================= PRICE ================= */}
        {/* {activeItem && (
          <div className="flex flex-col gap-1 mt-2">
            <div className="flex items-end gap-3">
              <span className="text-3xl md:text-4xl font-bold text-gray-900">
                ₹{price}
              </span>

              {originalPrice && (
                <span className="line-through text-gray-400 text-lg">
                  ₹{originalPrice}
                </span>
              )}
            </div>

            {discount > 0 && (
              <span className="text-green-600 font-semibold text-sm">
                You save ₹{Math.max(0, originalPrice - price).toFixed(2)}(
                {discount}% OFF)
              </span>
            )}
          </div>
        )} */}
<div className="mt-3 flex items-center gap-3">

  <span className="text-3xl font-extrabold text-black">
    ₹{price}
  </span>

  {originalPrice && (
    <span className="text-lg line-through text-gray-400">
      ₹{originalPrice}
    </span>
  )}

  {discount > 0 && (
    <span className="bg-green-100 text-green-700 px-2 py-0.5 text-xs font-semibold rounded">
      {discount}% OFF
    </span>
  )}

</div>

<div className="text-green-600 text-sm font-semibold" style={{color:mobileNavbarStyle?.backgroundColor}}>
  You save ₹{originalPrice - price}
</div>
        {/* ================= VARIANT DROPDOWN ================= */}
        {/* {(isFootwear || flatVariants.length > 0) && (
          <div className="mt-2">
            <h3 className="font-medium mb-2">
              {isFootwear ? "Select Size" : "Select Option"}
            </h3>

            <div className="relative w-full">
              <button
                type="button"
                onClick={() => setVariantDropdownOpen((prev) => !prev)}
                className="w-full border border-gray-300 bg-white px-4 py-3 text-sm flex items-center justify-between hover:border-gray-400 transition"
              >
                <span className="font-medium text-gray-800">
                  {activeItem?.label ||
                    activeItem?.size ||
                    "Choose your option"}
                </span>

                <span
                  className={`transition ${
                    variantDropdownOpen ? "rotate-180" : ""
                  }`}
                >
                  ▾
                </span>
              </button>

              {variantDropdownOpen && (
                <div className="absolute z-40 top-full mt-1 w-full bg-white border border-gray-300 shadow-lg max-h-64 overflow-y-auto">
                  {(isFootwear ? product.footwearVariants : flatVariants).map(
                    (variant) => {
                      const isSelected = activeItem?._id === variant._id;

                      const offer = variant.offerPrice ?? variant.price;

                      const original = variant.price;

                      const discount =
                        variant.discount ||
                        (variant.price && variant.offerPrice
                          ? Math.round(
                              ((variant.price - variant.offerPrice) /
                                variant.price) *
                                100,
                            )
                          : 0);

                      return (
                        <button
                          key={variant._id}
                          type="button"
                          disabled={variant.stock <= 0}
                          onClick={() => {
                            if (isFootwear) {
                              setSelectedSize(variant);
                              setSelectedColor(
                                variant.colors?.find((c) => c.stock > 0) ||
                                  variant.colors?.[0] ||
                                  null,
                              );
                            } else {
                              setSelectedVariant(variant);
                            }

                            setVariantDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-3 flex flex-col gap-1 border-b last:border-none transition
                  ${isSelected ? "bg-green-50" : "hover:bg-gray-50"}
                  ${variant.stock <= 0 ? "opacity-40 cursor-not-allowed" : ""}
                `}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-sm bg-[#476F00] text-white px-2 py-1">
                              {variant.label || variant.size}
                            </span>

                            {isSelected && (
                              <span className="text-[#476F00] font-semibold">
                                ✓
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2 text-xs flex-wrap">
                            <span className="font-semibold text-gray-900">
                              ₹{offer}
                            </span>

                            {original > offer && (
                              <span className="line-through text-gray-400">
                                ₹{original}
                              </span>
                            )}

                            {discount > 0 && (
                              <span className="bg-green-100 text-[#476F00] px-2 py-[2px] text-[10px] font-semibold">
                                {discount}% OFF
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    },
                  )}
                </div>
              )}
            </div>
          </div>
        )} */}


{(isFootwear || flatVariants.length > 0) ? (
  <div className="mt-2">
    <h3 className="font-medium mb-2">
      {isFootwear ? "Select Size" : "Select Option"}
    </h3>

    <button
      onClick={() => setVariantSheetOpen(true)}
      className="flex items-center justify-between w-full px-4 py-3 rounded-md border border-gray-300 bg-white text-sm font-medium"
    >
      <span className="truncate text-gray-800">
        {activeItem?.label ||
          activeItem?.size ||
          "Choose your option"}
      </span>

      <span className="text-xs">▾</span>
    </button>
  </div>
) : (
  <p className="mt-1 text-[11px] font-semibold text-[#0a8a4b]">
    {activeItem?.label}
  </p>
)}
{/* Stock */}
{activeItem && (
  <div className="mt-0 space-y-2">

    {activeItem.stock > 0 ? (
      <>
        {/* 🔥 STOCK STATUS */}
        <div className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex items-center gap-1 text-green-600">
            ● In Stock
          </span>

          {activeItem.stock <= 5 && (
            <span className="text-red-500 animate-pulse">
              Only {activeItem.stock} left
            </span>
          )}
        </div>

        {/* 🔥 STOCK PROGRESS BAR (VISUAL URGENCY) */}
        {activeItem.stock <= 10 && (
          <div className="w-full h-1.5 bg-gray-200 rounded overflow-hidden">
            <div
              className="h-full bg-red-500 transition-all duration-500"
              style={{
                width: `${Math.max(
                  (activeItem.stock / 10) * 100,
                  10
                )}%`,
              }}
            />
          </div>
        )}

        {/* 🔥 SOCIAL PROOF (OPTIONAL BUT POWERFUL) */}
        <div className="text-xs text-gray-500">
          🔥 Selling fast – grab yours now
        </div>
      </>
    ) : (
      <div className="flex items-center justify-between">

        <span className="text-red-600 font-semibold">
          ❌ Out of Stock
        </span>

        {/* 🔥 BACK IN STOCK CTA */}
        <button className="text-xs font-semibold text-[#476F00] underline">
          Notify Me
        </button>
      </div>
    )}

  </div>
)}

        {/* ================= SHIPPING ================= */}
     {Shop?.freeDeliveryLimit && (
  <div className="mt-2 p-0 rounded-xl border border-gray-200 bg-white shadow-sm space-y-2">

    {/* 🔥 FREE SHIPPING STATUS */}
    {price >= Shop.freeDeliveryLimit ? (
      <div className="flex items-center gap-2 text-green-600 font-semibold text-sm">
        <span>🚚</span>
        <span>You unlocked FREE delivery</span>
      </div>
    ) : (
      <>
        <div className="text-sm font-medium text-gray-800">
          Add{" "}
          <span className="text-[#476F00] font-bold">
            ₹{Shop.freeDeliveryLimit - price}
          </span>{" "}
          more for FREE delivery
        </div>

        {/* 🔥 PROGRESS BAR */}
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#476F00] transition-all duration-500"
            style={{
              width: `${Math.min(
                (price / Shop.freeDeliveryLimit) * 100,
                100
              )}%`,
            }}
          />
        </div>
      </>
    )}

    {/* 🚚 DELIVERY INFO */}
    <div className="flex items-center justify-between text-xs text-gray-500">
      <span>📦 Delivery in 3–5 days</span>
      {/* <span>💰 COD Available</span> */}
    </div>

  </div>
)}
        {/* QUANTITY */}
        {resolvedOption && (
          <div>
            <h3 className="font-medium mb-2">Quantity</h3>

            <div className="flex items-center border border-gray-300 w-max rounded-full px-3 py-1 text-sm">
              {/* DECREASE */}
              <button
                onClick={() => {
                  if (isInCart) {
                    if (cartQty > 1) {
                      // updateQuantity(
                      //   product._id,
                      //   cartQty - 1,
                      //   resolvedOption
                      // );
                      updateQuantity(cartKey, cartQty - 1);
                    } else {
                      // removeFromCart(
                      //   product._id,
                      //   resolvedOption
                      // );
                      removeFromCart(cartKey);
                    }
                  } else {
                    if (qty > 1) setQty((prev) => prev - 1);
                  }
                }}
                className="px-3 text-lg"
              >
                −
              </button>

              {/* DISPLAY */}
              <span className="px-4">{isInCart ? cartQty : qty}</span>

              {/* INCREASE */}
              <button
                onClick={() => {
                  const value = isInCart ? cartQty : qty;

                  if (value >= currentStock) {
                    toast.error(`Only ${currentStock} available`);
                    return;
                  }

                  if (isInCart) {
                    updateQuantity(cartKey, cartQty + 1);
                  } else {
                    setQty((prev) => prev + 1);
                  }
                }}
                className="px-3 text-lg"
              >
                +
              </button>
            </div>
          </div>
        )}

        {/* ================= ACTION SECTION ================= */}
        <div className="mt-6 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            {/* CART BUTTON */}
            {!isInCart ? (
              <button
                onClick={handleAddWithAnimation}
                disabled={isOutOfStock || adding || added}
                className="flex items-center justify-center gap-3 py-3 text-[0.75rem] sm:text-sm font-semibold tracking-wide transition-all duration-300 bg-[#476F00] text-white hover:bg-[#548303] active:scale-95 disabled:bg-gray-400"
              >
                {adding ? (
                  <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                ) : isOutOfStock ? (
                  "Out of Stock"
                ) : added ? (
                  "Added ✓"
                ) : (
                  <>
                    <FaShoppingCart />
                    Add to Bag
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={() =>
                  navigate(
                    `/${Shop.shopUsername}/view-cart?marketplace=${Shop?.shopName}`,
                  )
                }
                className="w-full py-3 bg-[#5f6b4a] text-white font-semibold tracking-wide hover:opacity-90 transition"
              >
                Buy Now
              </button>
            )}

            {/* WISHLIST */}
            <button
              disabled={wishlistLoadingKey === wishlistKey}
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(product, resolvedOption);
              }}
              className={`flex items-center justify-center gap-3 py-3 text-[0.75rem] sm:text-sm font-semibold tracking-wide transition-all duration-300
    ${
      inWishlist
        ? "bg-red-50 border-orange-500 text-orange-600"
        : "bg-orange-500 border-gray-300 text-white hover:border-orange-400"
    }
  `}
            >
              {inWishlist ? (
                <>
                  <FaHeart className="text-orange-500 scale-110" />
                  Saved
                </>
              ) : (
                <>
                  <FaRegHeart />
                  Add to Wishlist
                </>
              )}
            </button>
          </div>
        </div>


        
        {/* ================= SHARE SECTION ================= */}
        <div className="mt-4 sm:mt-6">
          {socialLinks.length > 0 && (
            <div className="flex place-items-center justify-start gap-2">
              <h3 className="font-medium">Share with us:</h3>

              <div className="flex items-center gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-7 h-7 flex items-center justify-center rounded-full bg-black text-white hover:scale-110 hover:bg-gray-800 transition"
                  style={{background:mobileNavbarStyle?.backgroundColor,color:mobileNavbarStyle?.color}}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ================= SOCIAL PROOF ================= */}
        <div className="mt-2 flex flex-col gap-3 text-sm">
          <div className="flex items-center gap-2 text-gray-700">
            <span>👁</span>
            <span>
              <strong>{viewCount}</strong> People are viewing this right now
            </span>
          </div>

          <div className="flex items-center gap-2 text-gray-700">
            <span>🛒</span>
            <span>
              Sold <strong>{soldCount}</strong> Products in last{" "}
              <strong>9 Hours</strong>
            </span>
          </div>
        </div>
        {/* ================= TRUST BADGES ================= */}
        <div className="mt-2 sm:mt-8 border-t border-gray-200 sm:pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-lg">
                🔒
              </div>
              <div>
                <p className="font-semibold text-gray-800">Secure Payment</p>
                <p className="text-xs text-gray-500">
                  100% protected & encrypted checkout
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-lg">
                💬
              </div>
              <div>
                <p className="font-semibold text-gray-800">
                  24/7 Customer Support
                </p>
                <p className="text-xs text-gray-500">
                  We're here to help anytime
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="mt-6">
          <h3 className="font-semibold mb-2">Description</h3>
          <div
            className="text-gray-600 bg-transparent text-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
        </div>
      </div>

{variantSheetOpen && (
  <div className="fixed inset-0 z-50 flex items-end bg-black/40">

    {/* BACKDROP */}
    <div
      className="absolute inset-0"
      onClick={() => setVariantSheetOpen(false)}
    />

    {/* SHEET */}
    <div
      className="relative w-full bg-white rounded-t-2xl p-4 max-h-[70vh] overflow-y-auto animate-slideUp"
      onClick={(e) => e.stopPropagation()}
    >
      <h3 className="text-sm font-semibold mb-3">
        {isFootwear ? "Select Size" : "Select Option"}
      </h3>

      <div className="flex flex-col gap-2">
        {(isFootwear ? product.footwearVariants : flatVariants).map(
          (variant) => {
            const isSelected =
              String(activeItem?._id) === String(variant._id);

            const offer = variant.offerPrice ?? variant.price;
            const original = variant.price;

            const discount =
              variant.discount ||
              (variant.price && variant.offerPrice
                ? Math.round(
                    ((variant.price - variant.offerPrice) /
                      variant.price) *
                      100
                  )
                : 0);

            return (
              <button
                key={variant._id}
                disabled={variant.stock <= 0}
                onClick={() => {
                  let selected = variant;

                  if (isFootwear) {
                    setSelectedSize(variant);

                    const color =
                      variant.colors?.find((c) => c.stock > 0) ||
                      variant.colors?.[0] ||
                      null;

                    setSelectedColor(color);
                    selected = color;
                  } else {
                    setSelectedVariant(variant);
                  }

                  // 🔥 IMAGE SYNC
                  const imgs = getVariantImages(selected);
                  if (imgs?.length) {
                    setImage(imgs);
                    setActiveImage(0);
                  }

                  setVariantSheetOpen(false);
                }}
                className={`p-3 rounded-lg border text-left transition
                  ${
                    isSelected
                      ? "border-[#476F00] bg-green-50"
                      : "border-gray-200"
                  }
                  ${
                    variant.stock <= 0
                      ? "opacity-40 cursor-not-allowed"
                      : ""
                  }
                `}
              >
                {/* HEADER */}
                <div className="flex justify-between items-center">
                  <span className="font-medium text-sm bg-[#476F00] text-white px-2 py-1 rounded">
                    {variant.label || variant.size}
                  </span>

                  {isSelected && (
                    <span className="text-[#476F00] font-semibold">
                      ✓
                    </span>
                  )}
                </div>

                {/* PRICE */}
                <div className="flex items-center gap-2 text-xs mt-1 flex-wrap">
                  <span className="font-semibold text-gray-900">
                    ₹{offer}
                  </span>

                  {original > offer && (
                    <span className="line-through text-gray-400">
                      ₹{original}
                    </span>
                  )}

                  {discount > 0 && (
                    <span className="bg-green-100 text-[#476F00] px-2 py-[2px] text-[10px] font-semibold rounded">
                      {discount}% OFF
                    </span>
                  )}
                </div>
              </button>
            );
          }
        )}
      </div>
    </div>
  </div>
)}
    </div>
  );
};

export default ProductDetails;
