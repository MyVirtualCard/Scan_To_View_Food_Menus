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
import {
  CheckCircle2,
  Headphones,
  RotateCcw,
  ShieldCheck,
  Star,
  StarHalf,
  Truck,
} from "lucide-react";

import { Facebook, MessageCircle, Send, Copy, Share2 } from "lucide-react";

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
  let { mobileNavbarStyle } = useOutletContext();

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
  // const flatVariants = useMemo(() => {
  //   if (isFootwear) return [];
  //   if (product.sizes?.length) return product.sizes;
  //   if (product.variants?.length) return product.variants;
  //   if (product.electronicsVariants?.length) return product.electronicsVariants;
  //   return [];
  // }, [product, isFootwear]);
  const flatVariants = useMemo(() => {
    if (!product) return [];

    // footwear handled separately
    if (isFootwear) {
      return product.sizes || [];
    }

    // priority-based selection
    if (product.electronicsVariants?.length) {
      return product.electronicsVariants;
    }

    if (product.variants?.length) {
      return product.variants;
    }

    if (product.sizes?.length) {
      return product.sizes;
    }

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
  const hasElectronicsVariants =
    product?.productType === "Electronics" &&
    product?.electronicsVariants?.length > 0;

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

  const [selectedElectronics, setSelectedElectronics] = useState(
    hasElectronicsVariants
      ? product.electronicsVariants.find((v) => v.stock > 0) ||
          product.electronicsVariants[0]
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
      setSelectedElectronics(flatVariants[0]);
    }
  }, [product]);

  /* ========================================
     ACTIVE ITEM (PRICE SOURCE)
  ======================================== */
  const activeItem = isFootwear
    ? selectedColor
    : selectedVariant || selectedElectronics;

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

  // const [soldCount] = useState(() => Math.floor(Math.random() * 50) + 30);
  const soldCount = ((product?._id?.charCodeAt(2) || 200) % 2000) + 100;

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
      case "Footwear": {
        if (!selectedFootwearSize || !selectedFootwearColor) return null;

        const color = selectedFootwearColor;

        const offer = color.offerPrice ?? color.price;

        return {
          type: "Footwear",

          sizeId: selectedFootwearSize._id,
          colorId: color._id,

          size: selectedFootwearSize.size,
          colorName: color.colorName,
          colorCode: color.colorCode,

          label: `${selectedFootwearSize.size} / ${color.colorName}`,

          price: offer,
          originalPrice: color.price,
          offerPrice: color.offerPrice ?? null,

          discount:
            color.discount ??
            (color.price && color.offerPrice
              ? Math.round(
                  ((color.price - color.offerPrice) / color.price) * 100,
                )
              : 0),

          stock: color.stock ?? 0,
          sku: color.sku,
          barcode: color.barcode,

          gst: color.gst,
          gstType: color.gstType,

          ImageType: color.ImageType,
          ImageAddress: color.ImageAddress ?? [],
          images: color.images ?? [],
        };
      }
      case "Electronics": {
        if (!selectedElectronics) return null;

        return {
          type: "Electronics",
          variantId: selectedElectronics._id,
          label: `${selectedElectronics.brand} ${selectedElectronics.model}`,

          price: selectedElectronics.offerPrice ?? selectedElectronics.price,
          originalPrice: selectedElectronics.price,
          discount: selectedElectronics.discount ?? 0,

          stock: selectedElectronics.stock,
          sku: selectedElectronics.sku,
          gst: selectedElectronics.gst,
          gstType: selectedElectronics.gstType,

          ImageType: selectedElectronics.ImageType,
          ImageAddress: selectedElectronics.ImageAddress ?? [],
        };
      }

      default:
        return null;
    }
  };

  const addItemLogic = () => {
    // ❌ remove this line:
    // const resolvedOption = resolveSelectedOption();
    console.log(resolvedOption);
    // ✅ use already computed value
    if (
      ["Clothing", "Grocery", "Footwear", "Electronics"].includes(
        product.productType,
      ) &&
      !resolvedOption
    ) {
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

  const resolvedOption = useMemo(() => {
    return resolveSelectedOption();
  }, [
    product.productType,
    selectedSize,
    selectedVariant,
    selectedFootwearSize,
    selectedFootwearColor,
  ]);

  // const currentStock = resolvedOption?.stock ?? product.stock ?? 0;

  const currentStock = useMemo(() => {
    if (product.productType === "Footwear") {
      return selectedFootwearColor?.stock ?? 0; // 🔥 DIRECT
    }

    return resolvedOption?.stock ?? product.stock ?? 0;
  }, [
    product.productType,
    resolvedOption,
    selectedFootwearColor,
    product.stock,
  ]);
  // const isOutOfStock = currentStock <= 0;
  const isOutOfStock = useMemo(() => {
    if (product.productType === "Footwear") {
      // ✅ no selection → NOT out of stock
      if (!selectedFootwearSize || !selectedFootwearColor) {
        return false;
      }

      return (selectedFootwearColor?.stock ?? 0) <= 0;
    }

    return currentStock <= 0;
  }, [
    product.productType,
    selectedFootwearSize,
    selectedFootwearColor,
    currentStock,
  ]);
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
        setActiveImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      } else {
        // 👉 swipe right (prev)
        setActiveImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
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
        setActiveImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      } else {
        setActiveImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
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

  const selectedLabel = useMemo(() => {
    // FOOTWEAR
    if (isFootwear) {
      if (selectedSize && selectedColor) {
        return `${selectedSize.size} / ${
          selectedColor.colorName || selectedColor.color || "Color"
        }`;
      }

      if (selectedSize) {
        return `${selectedSize.size} / Select color`;
      }

      if (selectedColor) {
        return `${selectedColor.colorName || selectedColor.color} / Select size`;
      }

      return "Choose your size & color";
    }

    // NORMAL / ELECTRICAL / ANY VARIANT
    if (!activeItem) return "Choose your option";

    return (
      activeItem.label ||
      activeItem.size ||
      activeItem.name ||
      activeItem.model ||
      activeItem.capacity ||
      activeItem.title ||
      "Choose your option"
    );
  }, [isFootwear, selectedSize, selectedColor, activeItem]);
  const calculateDiscount = (price, offer) => {
    if (!price || !offer || price <= offer) return null;
    const saved = price - offer;
    const percent = Math.round((saved / price) * 100);
    return { saved, percent };
  };
  const [expanded, setExpanded] = useState(false);

  const visibleVariants = expanded
    ? flatVariants
    : window.innerWidth < 767
      ? flatVariants.slice(0, 2)
      : flatVariants.slice(0, 4);

  const handleVariantSelect = (variant, image) => {
    if (variant.stock <= 0) return;

    setSelectedVariant(variant);

    if (image) {
      setImage([image]);
      setActiveImage(0);
    }

    setVariantSheetOpen(false);
  };
  const rating = ((product?._id?.charCodeAt(0) || 65) % 15) / 10 + 3.5;

  const ratingCount = ((product?._id?.charCodeAt(1) || 100) % 500) + 25;

  const productUrl = window.location.href;
  const productName = product?.itemName || "Check out this product";

  const shareLinks = [
    {
      icon: <MessageCircle size={16} />,
      url: `https://wa.me/?text=${encodeURIComponent(
        `${productName}\n${productUrl}`,
      )}`,
    },
    {
      icon: <Send size={16} />,
      url: `https://t.me/share/url?url=${encodeURIComponent(
        productUrl,
      )}&text=${encodeURIComponent(productName)}`,
    },
    {
      icon: <Facebook size={16} />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        productUrl,
      )}`,
    },
  ];
  // const selectedVariant = selectedVariantData || product?.variants?.[0];
  const variant = selectedVariant || selectedOption;

  const shareLines = [
    `🛍️ Product Name : ${product.itemName}`,
    product.productType && `📂 Category: ${product.productType}`,

    variant?.label && `📦 Variant: ${variant.label}`,
    variant?.qty &&
      variant?.unit &&
      `⚖️ Quantity: ${variant.qty} ${variant.unit}`,

    variant?.colorName && `🎨 Color: ${variant.colorName}`,
    variant?.size && `👟 Size: ${variant.size}`,

    variant?.sku && `🏷️ SKU: ${variant.sku}`,

    variant?.price && `💵 MRP: ₹${variant.price}`,
    variant?.offerPrice && `💰 Offer Price: ₹${variant.offerPrice}`,

    variant?.discount > 0 && `🔥 Save ${variant.discount}%`,

    "",
    "🔗 View Product:",
    window.location.href,
  ];

  const shareWhatsappText = shareLines.filter(Boolean).join("\n");

  const imageUrl =
    variant?.images?.[0]?.url ||
    variant?.ImageAddress?.[0] ||
    product?.images?.[0]?.url ||
    product?.ImageAddress?.[0] ||
    null;

  console.log(imageUrl);
  const handleShare = async () => {
    try {
      const shareData = {
        title: product.itemName,
        text: shareWhatsappText,
        // url: window.location.href,
      };

      if (imageUrl && navigator.canShare && navigator.canShare({ files: [] })) {
        const response = await fetch(imageUrl);

        const blob = await response.blob();

        const extension = blob.type.split("/")[1] || "jpg";

        const file = new File([blob], `${product.itemName}.${extension}`, {
          type: blob.type,
        });

        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            ...shareData,
            files: [file],
          });
          return;
        }
      }

      await navigator.share(shareData);
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error(err);
      }
    }
  };
  console.log(images);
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
                key={index}
                src={img}
                alt=""
                loading={index === activeImage ? "eager" : "lazy"}
                decoding="async"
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
          <div
            className="absolute bottom-1 left-1 text-xs px-3 py-1 z-20"
            style={{ color: mobileNavbarStyle?.backgroundColor }}
          >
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
                style={{
                  background: mobileNavbarStyle?.backgroundColor,
                  color: mobileNavbarStyle?.color,
                }}
              >
                <FaFacebookF size={14} />
              </a>

              {/* Twitter */}
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-black text-white rounded-full hover:scale-110 transition"
                style={{
                  background: mobileNavbarStyle.backgroundColor,
                  color: mobileNavbarStyle?.color,
                }}
              >
                <FaTwitter size={14} />
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/?text=${encodeURIComponent(product?.itemName + " " + window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-black text-white rounded-full hover:scale-110 transition"
                style={{
                  background: mobileNavbarStyle.backgroundColor,
                  color: mobileNavbarStyle?.color,
                }}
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
                style={{
                  background: mobileNavbarStyle.backgroundColor,
                  color: mobileNavbarStyle?.color,
                }}
              >
                <FaLink size={14} />
              </button>
            </div>
          </div>

          {/* MAIN IMAGE */}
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
                onLoad={(e) => {
                  console.log(
                    index,
                    e.target.naturalWidth,
                    e.target.naturalHeight,
                    img,
                  );
                }}
                alt=""
                draggable={false}
                loading={index === activeImage ? "eager" : "lazy"}
                decoding="async"
                className="w-full min-w-full h-[250px] sm:h-[350px] object-contain"
                style={{
                  imageRendering: "auto",
                }}
              />
            ))}
          </div>
        </div>
      </div>
      {/* ================= DETAILS ================= */}
      <div className="flex flex-col gap-4 bg-white sm:bg-transparent sm:px-4 p-2 pb-5">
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
              style={{ color: mobileNavbarStyle?.backgroundColor }}
            >
              {activeItem.label || activeItem.size}
            </span>
          )}
        </div>

        <div className="border-b border-gray-100 pb-4">
          {/* Rating Row */}
          <div className="flex items-center flex-wrap gap-3 mb-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => {
                if (rating >= star) {
                  return (
                    <Star
                      key={star}
                      size={16}
                      fill="currentColor"
                      className="text-amber-400"
                    />
                  );
                }

                if (rating >= star - 0.5) {
                  return (
                    <StarHalf
                      key={star}
                      size={16}
                      fill="currentColor"
                      className="text-amber-400"
                    />
                  );
                }

                return <Star key={star} size={18} className="text-gray-300" />;
              })}
            </div>

            <span className="font-semibold text-sm text-gray-800">
              {rating.toFixed(1)}
            </span>

            <span className="text-gray-500">(</span>
            <span className="text-sm text-gray-600">
              {soldCount >= 1000
                ? `${(soldCount / 1000).toFixed(1)}k Ratings`
                : `${soldCount} Ratings`}
            </span>

            <span className="text-gray-500">)</span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-3 flex-wrap">
            <span className="text-5xl font-black text-gray-900">₹{price}</span>

            {originalPrice > price && (
              <>
                <span className="text-xl text-gray-400 line-through mb-1">
                  ₹{originalPrice}
                </span>

                <span className="mb-1 px-2.5 py-1 rounded-md bg-green-50 text-green-700 text-sm font-bold">
                  {discount}% OFF
                </span>
              </>
            )}
          </div>

          {/* Savings */}
          {originalPrice > price && (
            <div className="mt-2 flex items-center gap-2">
              <span className="text-sm font-semibold text-green-700">
                You save ₹{(originalPrice - price).toFixed(0)}
              </span>

              <span className="text-xs text-gray-500">
                Inclusive of all taxes
              </span>
            </div>
          )}
        </div>
        {flatVariants.length > 0 ? (
          <div className="mt-0">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-sm text-gray-900">
                {isFootwear ? "Select Size" : "Choose Option"}
              </h3>

              {selectedLabel && (
                <span className="text-xs text-green-800 font-medium">
                  Selected: {selectedLabel}
                </span>
              )}
            </div>

            <button
              onClick={() => setVariantSheetOpen(true)}
              className="
        w-full
        bg-white
        border border-gray-300
        rounded-md
        px-4 py-4
        flex items-center justify-between
        hover:border-green-700
        active:scale-[0.99]
        transition-all
      "
            >
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-900">
                  {selectedLabel || "Select an option"}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {flatVariants.length} options available
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!selectedLabel && (
                  <span className="text-[11px] bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                    Required
                  </span>
                )}

                <svg
                  className="w-5 h-5 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </button>
          </div>
        ) : (
          <div className="mt-3 inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full">
            <span className="h-2 w-2 rounded-full bg-green-500"></span>
            <span className="text-xs font-medium">
              {activeItem?.label || "Standard Product"}
            </span>
          </div>
        )}

        {/* Stock Status */}
        {activeItem && (
          <div className="mt-3 space-y-3">
            {activeItem.stock > 0 ? (
              <>
                {/* Status Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>

                    <span className="text-sm font-semibold text-green-700">
                      In Stock
                    </span>
                  </div>

                  {activeItem.stock <= 5 && (
                    <span className="px-2 py-1 rounded-full bg-red-50 text-red-600 text-xs font-semibold">
                      Only {activeItem.stock} left
                    </span>
                  )}
                </div>

                {/* Stock Meter */}
                {activeItem.stock <= 20 && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-gray-500">
                      <span>Stock Availability</span>
                      <span>{activeItem.stock} Remaining</span>
                    </div>

                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-700 rounded-full ${
                          activeItem.stock <= 5
                            ? "bg-red-500"
                            : activeItem.stock <= 10
                              ? "bg-orange-500"
                              : "bg-green-500"
                        }`}
                        style={{
                          width: `${Math.min(
                            (activeItem.stock / 20) * 100,
                            100,
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Urgency Message */}
                {activeItem.stock <= 10 && (
                  <div className="rounded-lg bg-amber-50 border border-amber-100 px-0 py-0">
                    <p className="text-xs font-medium text-amber-700">
                      🔥 High demand. This item may sell out soon.
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-red-600">Out of Stock</p>
                    <p className="text-xs text-red-500 mt-1">
                      Currently unavailable
                    </p>
                  </div>

                  <button
                    className="
              px-4 py-2
              rounded-lg
              bg-white
              border border-red-200
              text-sm font-medium
              text-red-600
              hover:bg-red-50
              transition
            "
                  >
                    Notify Me
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= FREE DELIVERY ================= */}
        {Shop?.freeDeliveryLimit > 0 && (
          <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white">
            {price >= Shop.freeDeliveryLimit ? (
              <div className="p-0">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                    <svg
                      className="h-5 w-5 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>

                  <div>
                    <p className="font-semibold text-green-700">
                      Free Delivery Unlocked
                    </p>
                    <p className="text-xs text-gray-500">
                      Your order qualifies for free shipping
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-0 space-y-3">
                <div>
                  <p className="text-sm text-gray-700">
                    Add
                    <span className="mx-1 font-bold text-[#476F00]">
                      ₹{Shop.freeDeliveryLimit - price}
                    </span>
                    more to get free delivery
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-gray-500">
                    <span>Progress</span>
                    <span>
                      {Math.round((price / Shop.freeDeliveryLimit) * 100)}%
                    </span>
                  </div>

                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#476F00] transition-all duration-700"
                      style={{
                        width: `${Math.min(
                          (price / Shop.freeDeliveryLimit) * 100,
                          100,
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Info Bar */}
            <div className="border-t border-gray-100 bg-gray-50 px-0 py-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600">Estimated delivery</span>

                <span className="font-medium text-gray-800">
                  3–5 business days
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ================= QUANTITY ================= */}
        {resolvedOption && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900">Quantity</h3>

              <span className="text-xs text-gray-500">
                Max {currentStock} available
              </span>
            </div>

            <div className="inline-flex items-center rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              {/* Minus */}
              <button
                onClick={() => {
                  if (isInCart) {
                    if (cartQty > 1) {
                      updateQuantity(cartKey, cartQty - 1);
                    } else {
                      removeFromCart(cartKey);
                    }
                  } else {
                    if (qty > 1) setQty((prev) => prev - 1);
                  }
                }}
                disabled={(isInCart ? cartQty : qty) <= 1}
                className="
          w-12 h-12
          flex items-center justify-center
          text-lg font-semibold
          transition
          disabled:opacity-40
          hover:bg-gray-50
        "
              >
                −
              </button>

              {/* Count */}
              <div className="min-w-[60px] text-center">
                <div className="text-lg font-bold text-gray-900">
                  {isInCart ? cartQty : qty}
                </div>
              </div>

              {/* Plus */}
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
                disabled={(isInCart ? cartQty : qty) >= currentStock}
                className="
          w-12 h-12
          flex items-center justify-center
          text-lg font-semibold
          transition
          disabled:opacity-40
          hover:bg-gray-50
        "
              >
                +
              </button>
            </div>

            {currentStock <= 5 && (
              <div className="mt-2">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-red-50 text-red-600 text-xs font-medium">
                  Only {currentStock} left in stock
                </span>
              </div>
            )}
          </div>
        )}
        {/* ================= ACTION SECTION ================= */}
        <div className="mt-6 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            {/* CART BUTTON */}
            {!isInCart ? (
              <button
                onClick={handleAddWithAnimation}
                disabled={
                  adding ||
                  added ||
                  (hasVariants && !resolvedOption) ||
                  (resolvedOption && isOutOfStock)
                }
                className="flex items-center justify-center gap-3 py-3 text-[0.75rem] sm:text-sm font-semibold tracking-wide transition-all duration-300 bg-[#476F00] text-white hover:bg-[#548303] active:scale-95 disabled:bg-gray-400"
              >
                {adding ? (
                  <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                ) : !resolvedOption && hasVariants ? (
                  "Select Option"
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

        <div className="mt-2 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
            <ShieldCheck size={20} className="text-green-700" />
            <div>
              <p className="text-sm font-semibold">Secure Payment</p>
              <p className="text-xs text-gray-500">100% Protected</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
            <Truck size={20} className="text-green-700" />
            <div>
              <p className="text-sm font-semibold">Fast Delivery</p>
              <p className="text-xs text-gray-500">3-5 Business Days</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
            <RotateCcw size={20} className="text-green-700" />
            <div>
              <p className="text-sm font-semibold">Easy Returns</p>
              <p className="text-xs text-gray-500">Hassle Free</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
            <Headphones size={20} className="text-green-700" />
            <div>
              <p className="text-sm font-semibold">Support</p>
              <p className="text-xs text-gray-500">24/7 Assistance</p>
            </div>
          </div>
        </div>
        <div className="mt-2">
          <h3 className="font-semibold mb-3">Highlights</h3>

          <div className="grid grid-cols-2 gap-2">
            {[
              "Premium Quality",
              "Fresh Product",
              "Secure Checkout",
              "Fast Delivery",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} className="text-green-700" />
                {item}
              </div>
            ))}
          </div>
        </div>
        {/* DESCRIPTION */}
        <div className="mt-2">
          <h3 className="font-semibold mb-2">Description</h3>

          <div
            className="
      text-gray-600
      text-sm
      leading-relaxed
      break-words
      overflow-hidden
      whitespace-pre-wrap
      [&_*]:max-w-full
      [&_img]:max-w-full
      [&_img]:h-auto
      [&_table]:w-full
      [&_table]:table-auto
      [&_pre]:whitespace-pre-wrap
      [&_pre]:break-words
      [&_code]:break-all
    "
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
        </div>

        {/* ================= SHARE SECTION ================= */}

        <div className="mt-4 sm:mt-6">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="font-medium">Share Product:</h3>
            <button
              onClick={handleShare}
              className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition"
              style={{
                background: mobileNavbarStyle?.backgroundColor,
                color: mobileNavbarStyle?.color,
              }}
            >
              <Share2 size={18} />
            </button>

            <button
              onClick={() => {
                navigator.clipboard.writeText(productUrl);
                toast.success("Product link copied");
              }}
              className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition"
              style={{
                background: mobileNavbarStyle?.backgroundColor,
                color: mobileNavbarStyle?.color,
              }}
            >
              <Copy size={16} />
            </button>
          </div>
        </div>
      </div>

      {variantSheetOpen && (
        <div className="fixed inset-0 z-999 flex items-end bg-black/40">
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
              {isFootwear ? (
                <div className="flex flex-col gap-3">
                  {product.footwearVariants?.map((size) => (
                    <div key={size._id} className="mb-4">
                      {/* SIZE HEADER */}
                      <div className="text-sm font-semibold text-gray-800 mb-2">
                        Size {size.size}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {size.colors?.map((color) => {
                          const isSelected =
                            String(selectedColor?._id) === String(color._id);

                          const offer = color.offerPrice ?? color.price;
                          const original = color.price;

                          const image =
                            color.ImageType === "Paste_Image_Address"
                              ? color.ImageAddress?.[0]
                              : color.images?.[0]?.url;

                          return (
                            <div
                              key={color._id}
                              onClick={() => {
                                if (color.stock <= 0) return;

                                setSelectedSize(size);
                                setSelectedColor(color);

                                if (image) {
                                  setImage([image]);
                                  setActiveImage(0);
                                }

                                setVariantSheetOpen(false);
                              }}
                              className={`relative rounded-xl border p-2 cursor-pointer transition
                ${isSelected ? "border-green-600 ring-2 ring-green-200" : "border-gray-300"}
                ${color.stock <= 0 ? "opacity-40 pointer-events-none" : "hover:shadow"}
              `}
                            >
                              {/* IMAGE */}
                              <div className="w-full h-[70px] bg-gray-50 rounded-md overflow-hidden flex items-center justify-center">
                                <img
                                  src={image || "/placeholder.png"}
                                  className="h-full object-contain"
                                />
                              </div>

                              {/* NAME */}
                              <p className="text-xs font-medium mt-2 line-clamp-1">
                                {color.colorName}
                              </p>

                              {/* PRICE */}
                              <div className="flex items-center gap-1 text-xs mt-1">
                                <span className="font-semibold text-gray-900">
                                  ₹{offer}
                                </span>

                                {original > offer && (
                                  <span className="line-through text-gray-400">
                                    ₹{original}
                                  </span>
                                )}
                              </div>

                              {/* STOCK */}
                              <p className="text-[10px] text-gray-500">
                                {color.stock > 0 ? "In stock" : "Out of stock"}
                              </p>

                              {/* SELECTED BADGE */}
                              {isSelected && (
                                <span className="absolute top-1 right-1 text-green-600 text-xs font-bold">
                                  ✓
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {visibleVariants.map((variant) => {
                      const isSelected =
                        String(activeItem?._id) === String(variant._id);

                      const image =
                        variant.ImageType === "Paste_Image_Address"
                          ? variant.ImageAddress?.[0]
                          : variant.images?.[0]?.url;

                      const price = variant.price;
                      const offer = variant.offerPrice ?? price;

                      const discount = calculateDiscount(price, offer);

                      return (
                        <button
                          key={variant._id}
                          onClick={() => handleVariantSelect(variant, image)}
                          disabled={variant.stock <= 0}
                          className={`relative rounded-xl border p-3 text-left transition-all bg-white
        ${
          isSelected
            ? "border-green-700 ring-1 ring-green-200"
            : "border-gray-400 hover:shadow-md"
        }
        ${
          variant.stock <= 0
            ? "opacity-50 cursor-not-allowed"
            : "active:scale-95"
        }`}
                        >
                          {/* IMAGE */}
                          <div className="w-full h-[80px] bg-gray-50 rounded-md flex items-center justify-center overflow-hidden">
                            <img
                              src={image || "/placeholder.png"}
                              onError={(e) =>
                                (e.target.src = "/placeholder.png")
                              }
                              className="h-full object-contain transition-transform duration-200 hover:scale-105"
                            />
                          </div>

                          {/* NAME */}
                          <p className="text-xs font-medium mt-2 line-clamp-1">
                            {variant.label || variant.size}
                          </p>

                          {/* PRICE */}
                          <div className="mt-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-gray-900">
                                ₹{offer}
                              </span>

                              {price > offer && (
                                <span className="text-xs line-through text-gray-400">
                                  ₹{price}
                                </span>
                              )}
                            </div>

                            {discount && (
                              <div className="text-[11px] text-gray-700 font-medium">
                                Save ₹{Number(discount.saved).toFixed(2)} (
                                {Number(discount.percent).toFixed(2)}% OFF)
                              </div>
                            )}
                          </div>

                          {/* STOCK */}
                          <p className="text-[10px] text-gray-500 mt-1">
                            {variant.stock > 0 ? "In stock" : "Out of stock"}
                          </p>

                          {/* BADGES */}
                          {discount?.percent >= 30 && (
                            <span className="absolute top-1 left-1 bg-green-600 text-white text-[9px] px-1.5 py-[1px] rounded">
                              Best Deal
                            </span>
                          )}

                          {isSelected && (
                            <span className="absolute top-1 right-1 text-green-600 text-sm font-bold">
                              ✓
                            </span>
                          )}

                          {/* OUT OF STOCK OVERLAY */}
                          {variant.stock <= 0 && (
                            <div className="absolute inset-0 bg-white/70 flex items-center justify-center text-xs font-semibold text-gray-600 rounded-xl">
                              Out of Stock
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {window.innerWidth < 767 && (
                    <>
                      {flatVariants.length > 2 && (
                        <button
                          onClick={() => setExpanded((prev) => !prev)}
                          className="text-sm text-green-600 mt-3 font-semibold hover:underline"
                        >
                          {expanded
                            ? "Show Less"
                            : `View ${flatVariants.length} Options`}
                        </button>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
