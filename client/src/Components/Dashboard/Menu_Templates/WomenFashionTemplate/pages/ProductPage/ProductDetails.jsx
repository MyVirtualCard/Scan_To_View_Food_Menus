// import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
// import {
//   FaFacebookF,
//   FaTwitter,
//   FaPinterestP,
//   FaInstagram,
//   FaWhatsapp,
//   FaYoutube,
//   FaHeart,
//   FaRegHeart,
//   FaCheck,
//   FaShoppingCart,
// } from "react-icons/fa";

// import { FaLink } from "react-icons/fa";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import toast from "react-hot-toast";
// import { useNavigate, useOutletContext } from "react-router-dom";
// import {
//   CheckCircle2,
//   ChevronLeft,
//   ChevronRight,
//   ShoppingBag,
//   Headphones,
//   RotateCcw,
//   ShieldCheck,
//   Star,
//   StarHalf,
//   Truck,
// } from "lucide-react";

// import { Facebook, MessageCircle, Send, Copy, Share2 } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// const ProductDetails = ({ product, Shop, setCartOpen }) => {
//   const {
//     toggleWishlist,
//     isInWishlist,
//     addToCart,
//     getItemQuantity,
//     updateQuantity,
//     removeFromCart,
//     cart,
//     wishlistLoadingKey,
//     buildWishlistIdentity,
//     wishlist,
//   } = useContext(AppContext);
//   let { mobileNavbarStyle } = useOutletContext();

//   let navigate = useNavigate();
//   const cartTotals = (Array.isArray(cart) ? cart : []).reduce(
//     (acc, item) => {
//       const activeOption = item.selectedOption || null;

//       const mrp = Number(activeOption?.price ?? item.price ?? 0);

//       const offerPrice = Number(
//         activeOption?.offerPrice ?? item.offerPrice ?? mrp,
//       );

//       const gstPercent = Number(activeOption?.gst ?? item.gst ?? 0);

//       const gstType = activeOption?.gstType ?? item.gstType ?? "exclusive";

//       const qty = Number(item.quantity ?? 1);

//       const itemMRPTotal = mrp * qty;
//       const itemOfferTotal = offerPrice * qty;
//       const itemSavings = (mrp - offerPrice) * qty;

//       let gstAmount = 0;
//       let totalPrice = 0;

//       if (gstType === "exclusive") {
//         gstAmount = ((offerPrice * gstPercent) / 100) * qty;
//         totalPrice = itemOfferTotal + gstAmount;
//         acc.exclusiveGST += gstAmount;
//       } else if (gstType === "inclusive") {
//         gstAmount = ((offerPrice * gstPercent) / (100 + gstPercent)) * qty;
//         totalPrice = itemOfferTotal;
//         acc.inclusiveGST += gstAmount;
//       } else {
//         totalPrice = itemOfferTotal;
//       }

//       acc.totalMRP += itemMRPTotal;
//       acc.subTotal += itemOfferTotal;
//       acc.totalSavings += itemSavings;
//       acc.totalGST += gstAmount;
//       acc.totalItems += qty;
//       acc.grandTotal += totalPrice;

//       return acc;
//     },
//     {
//       totalMRP: 0,
//       subTotal: 0,
//       totalSavings: 0,
//       totalGST: 0,
//       grandTotal: 0,
//       totalItems: 0,
//       inclusiveGST: 0,
//       exclusiveGST: 0,
//     },
//   );
//   const [qty, setQty] = useState(1);

//   const isFootwear = product.footwearVariants?.length > 0;

//   /* ========================================
//      NORMAL PRODUCT (sizes / variants)
//   ======================================== */
//   // const flatVariants = useMemo(() => {
//   //   if (isFootwear) return [];
//   //   if (product.sizes?.length) return product.sizes;
//   //   if (product.variants?.length) return product.variants;
//   //   if (product.electronicsVariants?.length) return product.electronicsVariants;
//   //   return [];
//   // }, [product, isFootwear]);
//   const flatVariants = useMemo(() => {
//     if (!product) return [];

//     // footwear handled separately
//     if (isFootwear) {
//       return product.footwearVariants || [];
//     }

//     // priority-based selection
//     if (product.electronicsVariants?.length) {
//       return product.electronicsVariants;
//     }

//     if (product.variants?.length) {
//       return product.variants;
//     }

//     if (product.sizes?.length) {
//       return product.sizes;
//     }

//     return [];
//   }, [product, isFootwear]);
//   /* ========================================
//      STATE
//   ======================================== */
//   // const [selectedVariant, setSelectedVariant] = useState(null);
//   // const [selectedSize, setSelectedSize] = useState(null);
//   const [selectedColor, setSelectedColor] = useState(null);
//   const [selectedFootwearSize, setSelectedFootwearSize] = useState(null);
//   const [selectedFootwearColor, setSelectedFootwearColor] = useState(null);
//   // 🧩 Selections
//   const hasSizes =
//     product?.productType === "Clothing" && product?.sizes?.length > 0;

//   // 🧠 Type checks

//   const hasVariants =
//     product?.productType === "Grocery" && product?.variants?.length > 0;

//   const hasFootwearVariants =
//     product?.productType === "Footwear" &&
//     product?.footwearVariants?.length > 0;
//   const hasElectronicsVariants =
//     product?.productType === "Electronics" &&
//     product?.electronicsVariants?.length > 0;

//   const [selectedSize, setSelectedSize] = useState(
//     hasSizes
//       ? product.sizes.find((s) => s.stock > 0) || product.sizes[0]
//       : null,
//   );

//   const [selectedVariant, setSelectedVariant] = useState(
//     hasVariants
//       ? product.variants.find((v) => v.stock > 0) || product.variants[0]
//       : null,
//   );

//   const [selectedElectronics, setSelectedElectronics] = useState(
//     hasElectronicsVariants
//       ? product.electronicsVariants.find((v) => v.stock > 0) ||
//           product.electronicsVariants[0]
//       : null,
//   );
//   /* ========================================
//      DEFAULT SELECTION
//   ======================================== */
//   useEffect(() => {
//     if (isFootwear) {
//       const firstSize =
//         product.footwearVariants?.find((size) =>
//           size.colors?.some((color) => Number(color.stock) > 0),
//         ) ||
//         product.footwearVariants?.[0] ||
//         null;
//       const firstColor =
//         firstSize?.colors?.find((color) => Number(color.stock) > 0) ||
//         firstSize?.colors?.[0] ||
//         null;

//       setSelectedSize(firstSize);
//       setSelectedColor(firstColor);
//       setSelectedFootwearSize(firstSize);
//       setSelectedFootwearColor(firstColor);
//     } else if (flatVariants.length > 0) {
//       const firstAvailable =
//         flatVariants.find((variant) => Number(variant.stock) > 0) ||
//         flatVariants[0];
//       if (product.productType === "Electronics") {
//         setSelectedElectronics(firstAvailable);
//       } else {
//         setSelectedVariant(firstAvailable);
//       }
//       if (product.productType === "Clothing") setSelectedSize(firstAvailable);
//     }
//   }, [product, isFootwear]);

//   /* ========================================
//      ACTIVE ITEM (PRICE SOURCE)
//   ======================================== */

//   const [activeImage, setActiveImage] = useState(0);

//   const activeItem = isFootwear
//     ? selectedFootwearColor || selectedColor || product
//     : product?.productType === "Clothing"
//       ? selectedSize || product
//       : product?.productType === "Electronics"
//         ? selectedElectronics || product
//         : product?.productType === "Grocery"
//           ? selectedVariant || product
//           : product;

//   const images = useMemo(() => {
//     if (!activeItem) return [];

//     if (activeItem.ImageType === "Paste_Image_Address") {
//       return Array.isArray(activeItem.ImageAddress)
//         ? activeItem.ImageAddress
//         : activeItem.ImageAddress
//           ? [activeItem.ImageAddress]
//           : [];
//     }

//     if (activeItem.ImageType === "Upload_Image") {
//       return (activeItem.images || []).map((img) => img?.url).filter(Boolean);
//     }

//     return (activeItem.images || []).map((img) => img?.url).filter(Boolean);
//   }, [activeItem]);

//   const price = Number(
//     activeItem?.offerPrice ??
//       activeItem?.price ??
//       product?.offerPrice ??
//       product?.price ??
//       0,
//   );

//   const originalPrice = Number(activeItem?.price ?? product?.price ?? price);

//   const discount =
//     originalPrice > price
//       ? Math.round(((originalPrice - price) / originalPrice) * 100)
//       : 0;

//   useEffect(() => {
//     setActiveImage(0);
//   }, [activeItem]);

//   //Social Media

//   const currentUrl = window.location.href;
//   const shareText = encodeURIComponent(product?.itemName || "");
//   const encodedUrl = encodeURIComponent(currentUrl);

//   const socialLinks = [];

//   // FACEBOOK SHARE
//   if (Shop?.facebook) {
//     socialLinks.push({
//       icon: <FaFacebookF />,
//       url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
//     });
//   }

//   // TWITTER SHARE
//   if (Shop?.twitter) {
//     socialLinks.push({
//       icon: <FaTwitter />,
//       url: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${shareText}`,
//     });
//   }

//   // INSTAGRAM (cannot direct share, open profile)
//   if (Shop?.instagram) {
//     socialLinks.push({
//       icon: <FaInstagram />,
//       url: Shop.instagram,
//     });
//   }

//   // WHATSAPP SHARE
//   if (Shop?.whatsapp?.number) {
//     socialLinks.push({
//       icon: <FaWhatsapp />,
//       url: `https://wa.me/${Shop?.whatsapp?.countryCode}${Shop.whatsapp.number}?text=${encodedUrl}`,
//     });
//   }

//   // YOUTUBE (open channel)
//   if (Shop?.youtube) {
//     socialLinks.push({
//       icon: <FaYoutube />,
//       url: Shop.youtube,
//     });
//   }
//   const [shareOpen, setShareOpen] = useState(false);
//   useEffect(() => {
//     const handleClickOutside = () => setShareOpen(false);
//     if (shareOpen) {
//       document.addEventListener("click", handleClickOutside);
//     }
//     return () => document.removeEventListener("click", handleClickOutside);
//   }, [shareOpen]);

//   const selectedOption = useMemo(() => {
//     if (isFootwear) return selectedFootwearColor || selectedColor || null;
//     if (product.productType === "Clothing") return selectedSize || null;
//     if (product.productType === "Electronics")
//       return selectedElectronics || null;
//     if (product.productType === "Grocery") return selectedVariant || null;
//     return product;
//   }, [
//     isFootwear,
//     selectedColor,
//     selectedFootwearColor,
//     selectedSize,
//     selectedElectronics,
//     selectedVariant,
//     product,
//   ]);

//   const resetTimerRef = useRef(null);

//   const resolveFootwearVariant = () => {
//     if (!selectedFootwearSize || !selectedFootwearColor) return null;

//     // Find correct size group
//     const sizeGroup = product.footwearVariants.find(
//       (s) => s._id === selectedFootwearSize._id,
//     );

//     if (!sizeGroup) return null;

//     // Find correct color inside size
//     const colorVariant = sizeGroup.colors.find(
//       (c) => c._id === selectedFootwearColor._id,
//     );

//     if (!colorVariant) return null;

//     return {
//       type: "Footwear",

//       // IDs
//       sizeId: sizeGroup._id,
//       colorId: colorVariant._id,

//       // Display values
//       size: sizeGroup.size,
//       colorName: colorVariant.colorName,
//       colorCode: colorVariant.colorCode,

//       label: `${sizeGroup.size} / ${colorVariant.colorName}`,

//       // Pricing snapshot (FROM COLOR)
//       price: colorVariant.offerPrice,
//       originalPrice: colorVariant.price,
//       offerPrice: colorVariant.offerPrice ?? null,
//       discount: colorVariant.discount ?? 0,

//       // Inventory snapshot (FROM COLOR)
//       stock: colorVariant.stock,
//       sku: colorVariant.sku,
//       barcode: colorVariant.barcode,

//       // Tax snapshot
//       gst: colorVariant.gst,
//       gstType: colorVariant.gstType,

//       // Media snapshot
//       ImageType: colorVariant.ImageType,
//       ImageAddress: colorVariant.ImageAddress ?? [],
//       images: colorVariant.images ?? [],
//     };
//   };
//   const resolveSelectedOption = () => {
//     switch (product.productType) {
//       case "Clothing": {
//         if (!selectedSize) return null;

//         return {
//           type: "Clothing",
//           variantId: selectedSize._id,
//           label: selectedSize.size,

//           price: selectedSize.price,
//           offerPrice: selectedSize.offerPrice ?? selectedSize.price,
//           originalPrice: selectedSize.price,
//           discount: selectedSize.discount ?? 0,

//           stock: selectedSize.stock,
//           sku: selectedSize.sku,
//           gst: selectedSize.gst,
//           gstType: selectedSize.gstType,

//           ImageType: selectedSize.ImageType,
//           ImageAddress: selectedSize.ImageAddress ?? [],
//           images: selectedSize.images ?? [],
//         };
//       }

//       case "Grocery": {
//         if (!selectedVariant) return null;

//         return {
//           type: "Grocery",
//           variantId: selectedVariant._id,
//           label: selectedVariant.label,

//           price: selectedVariant.price,
//           offerPrice: selectedVariant.offerPrice ?? selectedVariant.price,
//           originalPrice: selectedVariant.price,
//           discount: selectedVariant.discount ?? 0,

//           stock: selectedVariant.stock,
//           sku: selectedVariant.sku,
//           gst: selectedVariant.gst,
//           gstType: selectedVariant.gstType,

//           ImageType: selectedVariant.ImageType,
//           ImageAddress: selectedVariant.ImageAddress ?? [],
//           images: selectedVariant.images ?? [],
//         };
//       }
//       case "Footwear": {
//         if (!selectedFootwearSize || !selectedFootwearColor) return null;

//         const color = selectedFootwearColor;

//         const offer = color.offerPrice ?? color.price;

//         return {
//           type: "Footwear",

//           sizeId: selectedFootwearSize._id,
//           colorId: color._id,

//           size: selectedFootwearSize.size,
//           colorName: color.colorName,
//           colorCode: color.colorCode,

//           label: `${selectedFootwearSize.size} / ${color.colorName}`,

//           price: offer,
//           originalPrice: color.price,
//           offerPrice: color.offerPrice ?? null,

//           discount:
//             color.discount ??
//             (color.price && color.offerPrice
//               ? Math.round(
//                   ((color.price - color.offerPrice) / color.price) * 100,
//                 )
//               : 0),

//           stock: color.stock ?? 0,
//           sku: color.sku,
//           barcode: color.barcode,

//           gst: color.gst,
//           gstType: color.gstType,

//           ImageType: color.ImageType,
//           ImageAddress: color.ImageAddress ?? [],
//           images: color.images ?? [],
//         };
//       }
//       case "Electronics": {
//         if (!selectedElectronics) return null;

//         return {
//           type: "Electronics",
//           variantId: selectedElectronics._id,
//           label: `${selectedElectronics.brand} ${selectedElectronics.model}`,

//           price: selectedElectronics.price,
//           offerPrice:
//             selectedElectronics.offerPrice ?? selectedElectronics.price,
//           originalPrice: selectedElectronics.price,
//           discount: selectedElectronics.discount ?? 0,

//           stock: selectedElectronics.stock,
//           sku: selectedElectronics.sku,
//           gst: selectedElectronics.gst,
//           gstType: selectedElectronics.gstType,

//           ImageType: selectedElectronics.ImageType,
//           ImageAddress: selectedElectronics.ImageAddress ?? [],
//         };
//       }

//       default:
//         return null;
//     }
//   };

//   const addItemLogic = () => {
//     // ❌ remove this line:
//     // const resolvedOption = resolveSelectedOption();
//     // ✅ use already computed value
//     if (
//       ["Clothing", "Grocery", "Footwear", "Electronics"].includes(
//         product.productType,
//       ) &&
//       !resolvedOption
//     ) {
//       switch (product.productType) {
//         case "Clothing":
//           toast.error("Select size");
//           break;
//         case "Grocery":
//           toast.error("Select variant");
//           break;
//         case "Footwear":
//           toast.error("Select size & color");
//           break;
//         case "Electronics":
//           toast.error("Select variant");
//           break;
//         default:
//           toast.error("Select variant");
//       }

//       return false;
//     }

//     if (qty > currentStock) {
//       toast.error(`Only ${currentStock} available`);
//       return false;
//     }
//     addToCart(product, resolvedOption, qty);
//     return true;
//   };
//   const handleAddWithAnimation = () => {
//     if (isOutOfStock || added) return;

//     const success = addItemLogic();
//     if (!success) return;

//     setAdded(true);

//     // Clear previous timer if exists
//     if (resetTimerRef.current) {
//       clearTimeout(resetTimerRef.current);
//     }

//     resetTimerRef.current = setTimeout(() => {
//       setAdded(false);
//       resetTimerRef.current = null;
//     }, 5000);
//   };

//   const [adding, setAdding] = useState(false);
//   const [added, setAdded] = useState(false);

//   const activeSource =
//     (hasSizes && selectedSize) ||
//     (hasFootwearVariants && selectedFootwearColor) ||
//     (hasVariants && selectedVariant) ||
//     product;

//   const resolvedOption = useMemo(() => {
//     return resolveSelectedOption();
//   }, [
//     product.productType,
//     selectedSize,
//     selectedVariant,
//     selectedFootwearSize,
//     selectedFootwearColor,
//     selectedElectronics,
//   ]);

//   // const currentStock = resolvedOption?.stock ?? product.stock ?? 0;

//   const currentStock = useMemo(() => {
//     if (product.productType === "Footwear") {
//       return selectedFootwearColor?.stock ?? 0; // 🔥 DIRECT
//     }

//     return resolvedOption?.stock ?? product.stock ?? 0;
//   }, [
//     product.productType,
//     resolvedOption,
//     selectedFootwearColor,
//     product.stock,
//   ]);
//   // const isOutOfStock = currentStock <= 0;
//   const isOutOfStock = useMemo(() => {
//     if (product.productType === "Footwear") {
//       // ✅ no selection → NOT out of stock
//       if (!selectedFootwearSize || !selectedFootwearColor) {
//         return false;
//       }

//       return (selectedFootwearColor?.stock ?? 0) <= 0;
//     }

//     return currentStock <= 0;
//   }, [
//     product.productType,
//     selectedFootwearSize,
//     selectedFootwearColor,
//     currentStock,
//   ]);
//   // const cartQty = getItemQuantity(product._id, resolvedOption);

//   const variantId =
//     resolvedOption?.variantId || resolvedOption?.colorId || null;

//   const cartKey = variantId
//     ? `${product._id}_${variantId}`
//     : `${product._id}_base`;

//   const cartQty = getItemQuantity(cartKey);

//   const isInCart = cartQty > 0;

//   useEffect(() => {
//     setQty(1);
//   }, [product?._id, variantId]);

//   // Free-delivery progress is based on the current cart subtotal plus this
//   // product's pending quantity only when this exact option is not in the cart.
//   const cartSubtotal = useMemo(() => {
//     return (Array.isArray(cart) ? cart : []).reduce((sum, cartItem) => {
//       console.log(cartItem);
//       const option = cartItem.selectedOption || null;
//       const unitPrice = Number(
//         option?.offerPrice ??
//           cartItem.offerPrice ??
//           option?.price ??
//           cartItem.price ??
//           0,
//       );
//       const itemQty = Math.max(0, Number(cartItem.quantity ?? 1));
//       return sum + unitPrice * itemQty;
//     }, 0);
//   }, [cart]);

//   const displayedQty = isInCart ? cartQty : qty;
//   const pendingProductSubtotal = isInCart ? 0 : price * qty;
//   const deliveryQualifyingTotal = cartSubtotal + pendingProductSubtotal;
//   const freeDeliveryLimit = Math.max(0, Number(Shop?.freeDeliveryLimit ?? 0));
//   const deliveryAmountLeft = Math.max(
//     0,
//     freeDeliveryLimit - deliveryQualifyingTotal,
//   );
//   const deliveryProgress =
//     freeDeliveryLimit > 0
//       ? Math.min(100, (deliveryQualifyingTotal / freeDeliveryLimit) * 100)
//       : 0;
//   const hasFreeDelivery =
//     freeDeliveryLimit > 0 && deliveryQualifyingTotal >= freeDeliveryLimit;

//   const wishlistKey = variantId
//     ? `${product._id}_${variantId}`
//     : `${product._id}_base`;

//   const identity = useMemo(() => {
//     return buildWishlistIdentity(product, resolvedOption);
//   }, [product._id, resolvedOption]);

//   const inWishlist = useMemo(() => {
//     if (!identity) return false;

//     return wishlist.some((w) => w.wishlistKey === identity.wishlistKey);
//   }, [wishlist, identity]);
//   const [variantDropdownOpen, setVariantDropdownOpen] = useState(false);

//   const getProductLabelConfig = (label) => {
//     switch (label) {
//       case "new-arrival":
//         return {
//           text: "New Arrival",
//           className: "bg-emerald-600 text-white",
//         };

//       case "best-seller":
//         return {
//           text: "Best Seller",
//           className: "bg-amber-400 text-black",
//         };

//       case "limited-stock":
//         return {
//           text: "Limited Stock",
//           className: "bg-red-600 text-white animate-pulse",
//         };

//       case "limited-time":
//         return {
//           text: "Limited Time",
//           className: "bg-purple-600 text-white",
//         };

//       default:
//         return null;
//     }
//   };
//   const touchStartX = useRef(0);
//   const touchEndX = useRef(0);
//   const isDragging = useRef(false);
//   const handleTouchStart = (e) => {
//     touchStartX.current = e.touches[0].clientX;
//   };

//   const handleTouchMove = (e) => {
//     touchEndX.current = e.touches[0].clientX;
//   };

//   const handleTouchEnd = () => {
//     const diff = touchStartX.current - touchEndX.current;

//     if (Math.abs(diff) > 50) {
//       if (diff > 0) {
//         // 👉 swipe left (next)
//         setActiveImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
//       } else {
//         // 👉 swipe right (prev)
//         setActiveImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
//       }
//     }
//   };
//   const handleMouseDown = (e) => {
//     isDragging.current = true;
//     touchStartX.current = e.clientX;
//   };

//   const handleMouseMove = (e) => {
//     if (!isDragging.current) return;
//     touchEndX.current = e.clientX;
//   };

//   const handleMouseUp = () => {
//     if (!isDragging.current) return;

//     const diff = touchStartX.current - touchEndX.current;

//     if (Math.abs(diff) > 50) {
//       if (diff > 0) {
//         setActiveImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
//       } else {
//         setActiveImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
//       }
//     }

//     isDragging.current = false;
//   };
//   const [variantSheetOpen, setVariantSheetOpen] = useState(false);
//   const [image, setImage] = useState([]);
//   // const [activeImage, setActiveImage] = useState(0);
//   const getVariantImages = (variant) => {
//     if (!variant) return [];

//     if (variant.ImageType === "Paste_Image_Address") {
//       if (Array.isArray(variant.ImageAddress)) {
//         return variant.ImageAddress;
//       }
//       return [variant.ImageAddress];
//     }

//     if (Array.isArray(variant.images) && variant.images.length > 0) {
//       return variant.images.map((img) => img?.url || img);
//     }

//     if (variant?.image?.url) {
//       return [variant.image.url];
//     }

//     return [];
//   };

//   const selectedLabel = useMemo(() => {
//     // FOOTWEAR
//     if (isFootwear) {
//       if (selectedSize && selectedColor) {
//         return `${selectedSize.size} / ${
//           selectedColor.colorName || selectedColor.color || "Color"
//         }`;
//       }

//       if (selectedSize) {
//         return `${selectedSize.size} / Select color`;
//       }

//       if (selectedColor) {
//         return `${selectedColor.colorName || selectedColor.color} / Select size`;
//       }

//       return "Choose your size & color";
//     }

//     // NORMAL / ELECTRICAL / ANY VARIANT
//     if (!activeItem) return "Choose your option";

//     return (
//       activeItem.label ||
//       activeItem.size ||
//       activeItem.name ||
//       activeItem.model ||
//       activeItem.capacity ||
//       activeItem.title ||
//       "Choose your option"
//     );
//   }, [isFootwear, selectedSize, selectedColor, activeItem]);
//   const calculateDiscount = (price, offer) => {
//     if (!price || !offer || price <= offer) return null;
//     const saved = price - offer;
//     const percent = Math.round((saved / price) * 100);
//     return { saved, percent };
//   };
//   const [expanded, setExpanded] = useState(false);

//   const visibleVariants = expanded
//     ? flatVariants
//     : window.innerWidth < 767
//       ? flatVariants.slice(0, 2)
//       : flatVariants.slice(0, 4);

//   const handleVariantSelect = (variant, image) => {
//     if (variant.stock <= 0) return;

//     setSelectedVariant(variant);

//     if (image) {
//       setImage([image]);
//       setActiveImage(0);
//     }

//     setVariantSheetOpen(false);
//   };
//   const rating = Number(product?.rating ?? 0);
//   const ratingCount = Number(
//     product?.ratingCount ?? product?.reviews?.length ?? 0,
//   );

//   const productUrl = window.location.href;
//   const productName = product?.itemName || "Check out this product";

//   const shareLinks = [
//     {
//       icon: <MessageCircle size={16} />,
//       url: `https://wa.me/?text=${encodeURIComponent(
//         `${productName}\n${productUrl}`,
//       )}`,
//     },
//     {
//       icon: <Send size={16} />,
//       url: `https://t.me/share/url?url=${encodeURIComponent(
//         productUrl,
//       )}&text=${encodeURIComponent(productName)}`,
//     },
//     {
//       icon: <Facebook size={16} />,
//       url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
//         productUrl,
//       )}`,
//     },
//   ];
//   // const selectedVariant = selectedVariantData || product?.variants?.[0];
//   const variant = selectedVariant || selectedOption;

//   const shareLines = [
//     `🛍️ Product Name : ${product.itemName}`,
//     product.productType && `📂 Category: ${product.productType}`,

//     variant?.label && `📦 Variant: ${variant.label}`,
//     variant?.qty &&
//       variant?.unit &&
//       `⚖️ Quantity: ${variant.qty} ${variant.unit}`,

//     variant?.colorName && `🎨 Color: ${variant.colorName}`,
//     variant?.size && `👟 Size: ${variant.size}`,

//     variant?.sku && `🏷️ SKU: ${variant.sku}`,

//     variant?.price && `💵 MRP: ₹${variant.price}`,
//     variant?.offerPrice && `💰 Offer Price: ₹${variant.offerPrice}`,

//     variant?.discount > 0 && `🔥 Save ${variant.discount}%`,

//     "",
//     "🔗 View Product:",
//     window.location.href,
//   ];

//   const shareWhatsappText = shareLines.filter(Boolean).join("\n");

//   const imageUrl =
//     variant?.images?.[0]?.url ||
//     variant?.ImageAddress?.[0] ||
//     product?.images?.[0]?.url ||
//     product?.ImageAddress?.[0] ||
//     null;

//   const handleShare = async () => {
//     try {
//       const shareData = {
//         title: product.itemName,
//         text: shareWhatsappText,
//         // url: window.location.href,
//       };

//       if (imageUrl && navigator.canShare && navigator.canShare({ files: [] })) {
//         const response = await fetch(imageUrl);

//         const blob = await response.blob();

//         const extension = blob.type.split("/")[1] || "jpg";

//         const file = new File([blob], `${product.itemName}.${extension}`, {
//           type: blob.type,
//         });

//         if (navigator.canShare({ files: [file] })) {
//           await navigator.share({
//             ...shareData,
//             files: [file],
//           });
//           return;
//         }
//       }

//       await navigator.share(shareData);
//     } catch (err) {
//       if (err.name !== "AbortError") {
//         console.error(err);
//       }
//     }
//   };
//   if (!product) return null;
//   /* ========================================
//      UI
//   ======================================== */

//   return (
//     <motion.section
//       key={product._id}
//       initial={{ opacity: 0, y: 14 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.35, ease: "easeOut" }}
//       className="mx-auto w-full max-w-[1440px] px-2 pb-1 sm:px-4 lg:px-6 "
//     >
//       <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6">
//         {/* ================= IMAGE GALLERY ================= */}

//         <motion.div
//           initial={{ opacity: 0, scale: 0.985 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.4 }}
//           className="min-w-0 lg:sticky lg:top-4"
//         >
//           <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
//             {/* Main image */}
//             <div
//               className="group relative flex aspect-square max-h-[560px] items-center justify-center overflow-hidden bg-white"
//               onTouchStart={handleTouchStart}
//               onTouchMove={handleTouchMove}
//               onTouchEnd={handleTouchEnd}
//               onMouseDown={handleMouseDown}
//               onMouseMove={handleMouseMove}
//               onMouseUp={handleMouseUp}
//               onMouseLeave={handleMouseUp}
//             >
//               {images.length > 0 ? (
//                 <AnimatePresence mode="wait">
//                   <motion.img
//                     key={`${product._id}-${activeImage}-${images[activeImage]}`}
//                     src={images[activeImage] || images[0]}
//                     alt={product.itemName}
//                     draggable={false}
//                     initial={{ opacity: 0, scale: 1.025 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0, scale: 0.99 }}
//                     transition={{ duration: 0.25 }}
//                     className="h-full w-full select-none object-contain p-3 sm:p-5"
//                   />
//                 </AnimatePresence>
//               ) : (
//                 <div className="flex flex-col items-center gap-2 text-gray-300">
//                   <ShoppingBag size={48} strokeWidth={1.2} />
//                   <span className="text-xs">No image available</span>
//                 </div>
//               )}

//               {/* Product label */}
//               {activeItem?.productLabel &&
//                 activeItem.productLabel !== "none" &&
//                 (() => {
//                   const config = getProductLabelConfig(activeItem.productLabel);
//                   return config ? (
//                     <span
//                       className={`absolute left-3 top-3 z-10 rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-sm ${config.className}`}
//                     >
//                       {config.text}
//                     </span>
//                   ) : null;
//                 })()}

//               {/* Image counter */}
//               {images.length > 1 && (
//                 <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
//                   {activeImage + 1} / {images.length}
//                 </span>
//               )}

//               {/* Share */}
//               <button
//                 type="button"
//                 onClick={handleShare}
//                 aria-label="Share product"
//                 className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gray-100 bg-white/95 text-gray-700 shadow-sm transition hover:scale-105 hover:text-emerald-700"
//               >
//                 <Share2 size={17} />
//               </button>

//               {/* Image arrows */}
//               {images.length > 1 && (
//                 <>
//                   <button
//                     type="button"
//                     aria-label="Previous image"
//                     onClick={() =>
//                       setActiveImage((prev) =>
//                         prev === 0 ? images.length - 1 : prev - 1,
//                       )
//                     }
//                     className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-100 bg-white/95 text-gray-700 opacity-100 shadow-sm transition hover:bg-emerald-700 hover:text-white sm:opacity-0 sm:group-hover:opacity-100"
//                   >
//                     <ChevronLeft size={19} />
//                   </button>

//                   <button
//                     type="button"
//                     aria-label="Next image"
//                     onClick={() =>
//                       setActiveImage((prev) =>
//                         prev === images.length - 1 ? 0 : prev + 1,
//                       )
//                     }
//                     className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-100 bg-white/95 text-gray-700 opacity-100 shadow-sm transition hover:bg-emerald-700 hover:text-white sm:opacity-0 sm:group-hover:opacity-100"
//                   >
//                     <ChevronRight size={19} />
//                   </button>
//                 </>
//               )}
//             </div>

//             {/* Thumbnail strip */}
//             {images.length > 1 && (
//               <div className="flex gap-2 overflow-x-auto border-t border-gray-100 bg-gray-50/70 p-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//                 {images.map((img, index) => (
//                   <button
//                     key={`${img}-${index}`}
//                     type="button"
//                     onClick={() => setActiveImage(index)}
//                     className={`h-[58px] w-[58px] shrink-0 overflow-hidden rounded-lg border-2 bg-white transition ${
//                       activeImage === index
//                         ? "border-emerald-600 shadow-sm"
//                         : "border-transparent hover:border-gray-300"
//                     }`}
//                   >
//                     <img
//                       src={img}
//                       alt={`${product.itemName} ${index + 1}`}
//                       loading="lazy"
//                       className="h-full w-full object-contain p-1"
//                     />
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Trust points - desktop */}
//           <div className="mt-3 hidden grid-cols-3 gap-2 sm:grid">
//             {[
//               { icon: ShieldCheck, label: "Secure checkout" },
//               { icon: Truck, label: "Reliable delivery" },
//               { icon: RotateCcw, label: "Easy support" },
//             ].map(({ icon: Icon, label }) => (
//               <div
//                 key={label}
//                 className="flex items-center justify-center gap-2 rounded-xl border border-gray-100 bg-white px-2 py-3 text-[11px] font-medium text-gray-600"
//               >
//                 <Icon size={16} className="text-emerald-700" />
//                 {label}
//               </div>
//             ))}
//           </div>
//         </motion.div>

//         {/* ================= PRODUCT INFORMATION ================= */}

//         <motion.div
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.4, delay: 0.06 }}
//           className="min-w-0 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm sm:p-5"
//         >
//           {/* Category and wishlist */}
//           <div className="mb-2 flex items-center justify-between gap-2">
//             <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
//               {product.productType || "Product"}
//             </span>

//             <button
//               type="button"
//               disabled={wishlistLoadingKey === wishlistKey}
//               onClick={() => toggleWishlist(product, resolvedOption)}
//               className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition ${
//                 inWishlist
//                   ? "border-rose-200 bg-rose-50 text-rose-600"
//                   : "border-gray-200 bg-white text-gray-600 hover:border-rose-200 hover:text-rose-600"
//               }`}
//             >
//               {inWishlist ? <FaHeart /> : <FaRegHeart />}
//               {inWishlist ? "Saved" : "Wishlist"}
//             </button>
//           </div>

//           {/* Title */}
//           <h1 className="text-xl font-extrabold leading-snug tracking-tight text-gray-900 sm:text-2xl">
//             {product.itemName}
//           </h1>

//           {/* Selected option */}
//           {activeItem && activeItem !== product && (
//             <p className="mt-1 text-xs font-medium text-emerald-700">
//               {selectedLabel}
//             </p>
//           )}

//           {/* Rating: render only real product review data */}
//           {ratingCount > 0 && rating > 0 && (
//             <div className="mt-2 flex flex-wrap items-center gap-2">
//               <div className="flex items-center gap-0.5 text-amber-400">
//                 {[1, 2, 3, 4, 5].map((star) => (
//                   <Star
//                     key={star}
//                     size={13}
//                     fill={rating >= star ? "currentColor" : "none"}
//                     className={rating >= star ? "" : "text-gray-300"}
//                   />
//                 ))}
//               </div>

//               <span className="text-xs font-bold text-gray-800">
//                 {rating.toFixed(1)}
//               </span>

//               <span className="text-[11px] text-gray-400">
//                 ({ratingCount} reviews)
//               </span>
//             </div>
//           )}

//           {/* Price panel */}
//           <div className="mt-4 rounded-xl bg-[#f7faf7] p-3 sm:p-4">
//             <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
//               <motion.span
//                 key={price}
//                 initial={{ opacity: 0.5, y: 4 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="text-3xl font-black tracking-tight text-gray-950 sm:text-4xl"
//               >
//                 ₹{Number(price).toLocaleString("en-IN")}
//               </motion.span>

//               {originalPrice > price && (
//                 <>
//                   <span className="pb-1 text-sm text-gray-400 line-through">
//                     ₹{Number(originalPrice).toLocaleString("en-IN")}
//                   </span>

//                   <span className="mb-1 rounded-md bg-emerald-100 px-2 py-1 text-[10px] font-extrabold text-emerald-800">
//                     {discount}% OFF
//                   </span>
//                 </>
//               )}
//             </div>

//             {originalPrice > price && (
//               <p className="mt-1 text-xs font-semibold text-emerald-700">
//                 You save ₹{(originalPrice - price).toLocaleString("en-IN")}
//               </p>
//             )}

//             <p className="mt-1 text-[10px] text-gray-500">
//               Price shown for the selected option
//             </p>
//           </div>

//           {/* Variant selection */}
//           {flatVariants.length > 0 && (
//             <div className="mt-4">
//               <div className="mb-2 flex items-center justify-between gap-2">
//                 <h3 className="text-sm font-bold text-gray-900">
//                   {isFootwear ? "Size & Colour" : "Select option"}
//                 </h3>

//                 <span className="max-w-[60%] truncate text-[11px] font-semibold text-emerald-700">
//                   {selectedLabel}
//                 </span>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setVariantSheetOpen(true)}
//                 className="flex w-full items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-3 py-3 text-left transition hover:border-emerald-600 hover:bg-emerald-50/40 active:scale-[0.99]"
//               >
//                 <div className="min-w-0">
//                   <p className="truncate text-sm font-bold text-gray-800">
//                     {selectedLabel || "Choose your option"}
//                   </p>
//                   <p className="mt-0.5 text-[10px] text-gray-500">
//                     {flatVariants.length} options available
//                   </p>
//                 </div>

//                 <ChevronRight size={19} className="shrink-0 text-emerald-700" />
//               </button>
//             </div>
//           )}

//           {/* Stock */}
//           <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
//             {currentStock > 0 ? (
//               <div className="flex items-center gap-2">
//                 <span className="relative flex h-2.5 w-2.5">
//                   <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
//                   <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-600" />
//                 </span>
//                 <span className="text-xs font-bold text-emerald-700">
//                   In stock
//                 </span>
//               </div>
//             ) : (
//               <span className="rounded-md bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-600">
//                 Out of stock
//               </span>
//             )}

//             {currentStock > 0 && currentStock <= 5 && (
//               <span className="text-[11px] font-semibold text-orange-600">
//                 Only {currentStock} left
//               </span>
//             )}
//           </div>

//           {/* Dynamic free-delivery progress: updates with quantity and cart changes */}
//           {freeDeliveryLimit > 0 && (
//             <motion.div
//               layout
//               className={`mt-3 overflow-hidden rounded-xl border px-3 py-3 ${
//                 hasFreeDelivery
//                   ? "border-emerald-200 bg-emerald-50"
//                   : "border-amber-100 bg-amber-50/70"
//               }`}
//             >
//               <div className="flex items-start justify-between gap-3">
//                 <div className="flex min-w-0 items-start gap-2">
//                   <span
//                     className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
//                       hasFreeDelivery
//                         ? "bg-emerald-100 text-emerald-700"
//                         : "bg-amber-100 text-amber-700"
//                     }`}
//                   >
//                     {hasFreeDelivery ? (
//                       <CheckCircle2 size={16} />
//                     ) : (
//                       <Truck size={16} />
//                     )}
//                   </span>
//                   <div className="min-w-0">
//                     <AnimatePresence mode="wait" initial={false}>
//                       <motion.p
//                         key={
//                           hasFreeDelivery
//                             ? "unlocked"
//                             : `left-${Math.round(deliveryAmountLeft)}`
//                         }
//                         initial={{ opacity: 0, y: 5 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -5 }}
//                         transition={{ duration: 0.18 }}
//                         className={`text-xs font-extrabold ${hasFreeDelivery ? "text-emerald-800" : "text-gray-800"}`}
//                       >
//                         {hasFreeDelivery
//                           ? "Free delivery unlocked!"
//                           : `Add ₹${deliveryAmountLeft.toLocaleString("en-IN", { maximumFractionDigits: 2 })} more for free delivery`}
//                       </motion.p>
//                     </AnimatePresence>
//                     <p className="mt-0.5 text-[10px] text-gray-500">
//                       Cart value: ₹
//                       {deliveryQualifyingTotal.toLocaleString("en-IN", {
//                         maximumFractionDigits: 2,
//                       })}
//                       {isInCart
//                         ? ` · ${displayedQty} in cart`
//                         : ` · ${qty} selected`}
//                     </p>
//                   </div>
//                 </div>
//                 <span
//                   className={`shrink-0 text-[10px] font-extrabold ${hasFreeDelivery ? "text-emerald-700" : "text-amber-700"}`}
//                 >
//                   {Math.round(deliveryProgress)}%
//                 </span>
//               </div>

//               <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/90 ring-1 ring-black/5">
//                 <motion.div
//                   className={`h-full rounded-full ${hasFreeDelivery ? "bg-emerald-600" : "bg-amber-500"}`}
//                   initial={false}
//                   animate={{ width: `${deliveryProgress}%` }}
//                   transition={{ type: "spring", stiffness: 120, damping: 20 }}
//                 />
//               </div>
//               <div className="mt-1.5 flex justify-between text-[9px] font-medium text-gray-400">
//                 <span>₹0</span>
//                 <span>
//                   Free delivery at ₹{freeDeliveryLimit.toLocaleString("en-IN")}
//                 </span>
//               </div>
//             </motion.div>
//           )}

//           {/* Quantity */}
//           <div className="mt-4 flex items-center justify-between gap-3">
//             <div>
//               <p className="text-xs font-bold text-gray-900">Quantity</p>
//               <p className="mt-0.5 text-[10px] text-gray-400">
//                 {currentStock > 0 ? `${currentStock} available` : "Unavailable"}
//               </p>
//             </div>

//             <div className="inline-flex h-10 items-center overflow-hidden rounded-xl border border-gray-200 bg-white">
//               <button
//                 type="button"
//                 disabled={(isInCart ? cartQty : qty) <= 1}
//                 onClick={() => {
//                   if (isInCart) {
//                     if (cartQty > 1) updateQuantity(cartKey, cartQty - 1);
//                     else removeFromCart(cartKey);
//                   } else {
//                     setQty((prev) => Math.max(1, prev - 1));
//                   }
//                 }}
//                 className="flex h-full w-10 items-center justify-center text-lg text-gray-700 transition hover:bg-gray-50 disabled:opacity-30"
//               >
//                 −
//               </button>

//               <span className="min-w-9 text-center text-sm font-bold text-gray-900">
//                 {displayedQty}
//               </span>

//               <button
//                 type="button"
//                 disabled={
//                   currentStock <= 0 ||
//                   (isInCart ? cartQty : qty) >= currentStock
//                 }
//                 onClick={() => {
//                   const value = isInCart ? cartQty : qty;

//                   if (value >= currentStock) {
//                     toast.error(`Only ${currentStock} available`);
//                     return;
//                   }

//                   if (isInCart) updateQuantity(cartKey, cartQty + 1);
//                   else setQty((prev) => Math.min(currentStock, prev + 1));
//                 }}
//                 className="flex h-full w-10 items-center justify-center text-lg text-gray-700 transition hover:bg-gray-50 disabled:opacity-30"
//               >
//                 +
//               </button>
//             </div>
//           </div>

//           {/* Purchase buttons */}
//           <div className="mt-4 grid grid-cols-2 gap-2">
//             {!isInCart ? (
//               <motion.button
//                 type="button"
//                 whileTap={{ scale: 0.97 }}
//                 onClick={handleAddWithAnimation}
//                 disabled={
//                   adding ||
//                   added ||
//                   isOutOfStock ||
//                   currentStock <= 0 ||
//                   (hasVariants && !resolvedOption)
//                 }
//                 className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-gray-300 sm:text-sm"
//               >
//                 {adding ? (
//                   <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
//                 ) : added ? (
//                   <>
//                     <FaCheck /> Added
//                   </>
//                 ) : (
//                   <>
//                     <FaShoppingCart /> Add to Cart
//                   </>
//                 )}
//               </motion.button>
//             ) : (
//               <motion.button
//                 type="button"
//                 whileTap={{ scale: 0.97 }}
//                 onClick={() =>
//                   navigate(
//                     `/${Shop.shopUsername}/view-cart?marketplace=${encodeURIComponent(Shop?.shopName || "")}`,
//                   )
//                 }
//                 className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-2 text-xs font-bold text-white transition hover:bg-emerald-800 sm:text-sm"
//               >
//                 <ShoppingBag size={16} />
//                 Buy Now
//               </motion.button>
//             )}

//             <motion.button
//               type="button"
//               whileTap={{ scale: 0.97 }}
//               onClick={() => toggleWishlist(product, resolvedOption)}
//               disabled={wishlistLoadingKey === wishlistKey}
//               className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-2 text-xs font-bold transition sm:text-sm ${
//                 inWishlist
//                   ? "border-rose-200 bg-rose-50 text-rose-600"
//                   : "border-gray-200 bg-white text-gray-700 hover:border-rose-300 hover:text-rose-600"
//               }`}
//             >
//               {inWishlist ? <FaHeart /> : <FaRegHeart />}
//               {inWishlist ? "Saved" : "Wishlist"}
//             </motion.button>
//           </div>

//           {/* Compact assurance row */}
//           <div className="mt-4 grid grid-cols-3 divide-x divide-gray-100 rounded-xl bg-gray-50 py-3">
//             <div className="flex flex-col items-center gap-1 px-1 text-center">
//               <ShieldCheck size={17} className="text-emerald-700" />
//               <span className="text-[9px] font-semibold text-gray-600 sm:text-[10px]">
//                 Secure payment
//               </span>
//             </div>
//             <div className="flex flex-col items-center gap-1 px-1 text-center">
//               <Truck size={17} className="text-emerald-700" />
//               <span className="text-[9px] font-semibold text-gray-600 sm:text-[10px]">
//                 Fast delivery
//               </span>
//             </div>
//             <div className="flex flex-col items-center gap-1 px-1 text-center">
//               <Headphones size={17} className="text-emerald-700" />
//               <span className="text-[9px] font-semibold text-gray-600 sm:text-[10px]">
//                 Customer support
//               </span>
//             </div>
//           </div>

//           {/* Description */}
//           {product.description && (
//             <div className="mt-4 border-t border-gray-100 pt-3">
//               <h3 className="mb-2 text-sm font-bold text-gray-900">
//                 Product details
//               </h3>

//               <div
//                 className="max-h-48 overflow-y-auto text-xs leading-relaxed text-gray-600 [overflow-wrap:anywhere] [&_*]:max-w-full [&_img]:h-auto [&_img]:max-w-full [&_table]:w-full [&_pre]:whitespace-pre-wrap"
//                 dangerouslySetInnerHTML={{ __html: product.description }}
//               />
//             </div>
//           )}

//           {/* Share */}
//           <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
//             <span className="text-xs font-semibold text-gray-600">
//               Share this product
//             </span>

//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 onClick={handleShare}
//                 className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-emerald-100 hover:text-emerald-700"
//                 aria-label="Share product"
//               >
//                 <Share2 size={15} />
//               </button>

//               <button
//                 type="button"
//                 onClick={() => {
//                   navigator.clipboard.writeText(productUrl);
//                   toast.success("Product link copied");
//                 }}
//                 className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-emerald-100 hover:text-emerald-700"
//                 aria-label="Copy product link"
//               >
//                 <Copy size={14} />
//               </button>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       {/* ================= VARIANT SHEET ================= */}
//       <AnimatePresence>
//         {variantSheetOpen && (
//           <motion.div
//             className="fixed inset-0 z-[999] flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setVariantSheetOpen(false)}
//           >
//             <motion.div
//               initial={{ y: 40, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               exit={{ y: 40, opacity: 0 }}
//               transition={{ duration: 0.25 }}
//               onClick={(e) => e.stopPropagation()}
//               className="max-h-[78vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white p-4 shadow-2xl sm:rounded-2xl"
//             >
//               <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-gray-200 sm:hidden" />

//               <div className="mb-4 flex items-center justify-between">
//                 <div>
//                   <h3 className="text-base font-extrabold text-gray-900">
//                     {isFootwear ? "Choose size & colour" : "Choose an option"}
//                   </h3>
//                   <p className="mt-0.5 text-[11px] text-gray-500">
//                     Select an available option to continue
//                   </p>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => setVariantSheetOpen(false)}
//                   className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600"
//                 >
//                   ✕
//                 </button>
//               </div>

//               {/* Keep your existing footwear / normal variant selection grids here.
//                 Retain the existing handleVariantSelect and footwear click handlers. */}
//               {isFootwear ? (
//                 <div className="space-y-3">
//                   {product.footwearVariants?.map((size) => (
//                     <div
//                       key={size._id}
//                       className="rounded-xl border border-gray-100 p-3"
//                     >
//                       <p className="mb-2 text-xs font-bold text-gray-800">
//                         Size {size.size}
//                       </p>

//                       <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
//                         {size.colors?.map((color) => {
//                           const selected =
//                             String(selectedFootwearSize?._id) ===
//                               String(size._id) &&
//                             String(selectedFootwearColor?._id) ===
//                               String(color._id);

//                           const image =
//                             color.ImageType === "Paste_Image_Address"
//                               ? color.ImageAddress?.[0]
//                               : color.images?.[0]?.url;

//                           return (
//                             <button
//                               key={color._id}
//                               type="button"
//                               disabled={color.stock <= 0}
//                               onClick={() => {
//                                 if (color.stock <= 0) return;

//                                 setSelectedSize(size);
//                                 setSelectedColor(color);
//                                 setSelectedFootwearSize(size);
//                                 setSelectedFootwearColor(color);

//                                 setActiveImage(0);
//                                 setVariantSheetOpen(false);
//                               }}
//                               className={`relative flex min-w-0 items-center gap-2 rounded-xl border p-2 text-left transition ${
//                                 selected
//                                   ? "border-emerald-600 bg-emerald-50 ring-1 ring-emerald-200"
//                                   : "border-gray-200 hover:border-emerald-400"
//                               } disabled:cursor-not-allowed disabled:opacity-40`}
//                             >
//                               {image && (
//                                 <img
//                                   src={image}
//                                   alt={color.colorName || "Product colour"}
//                                   className="h-12 w-12 shrink-0 rounded-lg bg-white object-contain"
//                                 />
//                               )}

//                               <span className="min-w-0">
//                                 <span className="block truncate text-xs font-bold text-gray-800">
//                                   {color.colorName}
//                                 </span>
//                                 <span className="mt-1 block text-[11px] font-semibold text-emerald-700">
//                                   ₹{color.offerPrice ?? color.price}
//                                 </span>
//                                 <span className="block text-[10px] text-gray-500">
//                                   {color.stock > 0
//                                     ? "In stock"
//                                     : "Out of stock"}
//                                 </span>
//                               </span>

//                               {selected && (
//                                 <FaCheck className="absolute right-2 top-2 text-emerald-700" />
//                               )}
//                             </button>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
//                   {flatVariants.map((variant) => {
//                     const selected =
//                       String(activeItem?._id) === String(variant._id);

//                     const image =
//                       variant.ImageType === "Paste_Image_Address"
//                         ? variant.ImageAddress?.[0]
//                         : variant.images?.[0]?.url;

//                     return (
//                       <button
//                         key={variant._id}
//                         type="button"
//                         disabled={variant.stock <= 0}
//                         onClick={() => handleVariantSelect(variant, image)}
//                         className={`relative rounded-xl border p-2 text-left transition ${
//                           selected
//                             ? "border-emerald-600 bg-emerald-50 ring-1 ring-emerald-200"
//                             : "border-gray-200 hover:border-emerald-400"
//                         } disabled:cursor-not-allowed disabled:opacity-40`}
//                       >
//                         {image && (
//                           <img
//                             src={image}
//                             alt={variant.label || variant.size || "Option"}
//                             className="mb-2 h-20 w-full rounded-lg bg-white object-contain"
//                           />
//                         )}

//                         <p className="truncate text-xs font-bold text-gray-800">
//                           {variant.label || variant.size || variant.model}
//                         </p>

//                         <p className="mt-1 text-xs font-extrabold text-emerald-700">
//                           ₹{variant.offerPrice ?? variant.price}
//                         </p>

//                         <p className="mt-1 text-[10px] text-gray-500">
//                           {variant.stock > 0 ? "In stock" : "Out of stock"}
//                         </p>

//                         {selected && (
//                           <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white">
//                             <FaCheck size={10} />
//                           </span>
//                         )}
//                       </button>
//                     );
//                   })}
//                 </div>
//               )}
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.section>
//   );
// };

// export default ProductDetails;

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
import { AppContext } from "../../../../../../../Context/Global_Context";
import toast from "react-hot-toast";
import { useNavigate, useOutletContext } from "react-router-dom";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Headphones,
  RotateCcw,
  ShieldCheck,
  Star,
  StarHalf,
  Truck,
} from "lucide-react";

import { Facebook, MessageCircle, Send, Copy, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
  const cartTotals = (Array.isArray(cart) ? cart : []).reduce(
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
      return product.footwearVariants || [];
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
  const [selectedFootwearSize, setSelectedFootwearSize] = useState(null);
  const [selectedFootwearColor, setSelectedFootwearColor] = useState(null);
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
      const firstSize =
        product.footwearVariants?.find((size) =>
          size.colors?.some((color) => Number(color.stock) > 0),
        ) ||
        product.footwearVariants?.[0] ||
        null;
      const firstColor =
        firstSize?.colors?.find((color) => Number(color.stock) > 0) ||
        firstSize?.colors?.[0] ||
        null;

      setSelectedSize(firstSize);
      setSelectedColor(firstColor);
      setSelectedFootwearSize(firstSize);
      setSelectedFootwearColor(firstColor);
    } else if (flatVariants.length > 0) {
      const firstAvailable =
        flatVariants.find((variant) => Number(variant.stock) > 0) ||
        flatVariants[0];
      if (product.productType === "Electronics") {
        setSelectedElectronics(firstAvailable);
      } else {
        setSelectedVariant(firstAvailable);
      }
      if (product.productType === "Clothing") setSelectedSize(firstAvailable);
    }
  }, [product, isFootwear]);

  /* ========================================
     ACTIVE ITEM (PRICE SOURCE)
  ======================================== */

  const [activeImage, setActiveImage] = useState(0);

  const activeItem = isFootwear
    ? selectedFootwearColor || selectedColor || product
    : product?.productType === "Clothing"
      ? selectedSize || product
      : product?.productType === "Electronics"
        ? selectedElectronics || product
        : product?.productType === "Grocery"
          ? selectedVariant || product
          : product;

  const images = useMemo(() => {
    if (!activeItem) return [];

    if (activeItem.ImageType === "Paste_Image_Address") {
      return Array.isArray(activeItem.ImageAddress)
        ? activeItem.ImageAddress
        : activeItem.ImageAddress
          ? [activeItem.ImageAddress]
          : [];
    }

    if (activeItem.ImageType === "Upload_Image") {
      return (activeItem.images || []).map((img) => img?.url).filter(Boolean);
    }

    return (activeItem.images || []).map((img) => img?.url).filter(Boolean);
  }, [activeItem]);

  const price = Number(
    activeItem?.offerPrice ??
      activeItem?.price ??
      product?.offerPrice ??
      product?.price ??
      0,
  );

  const originalPrice = Number(activeItem?.price ?? product?.price ?? price);

  const discount =
    originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  useEffect(() => {
    setActiveImage(0);
  }, [activeItem]);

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
    if (isFootwear) return selectedFootwearColor || selectedColor || null;
    if (product.productType === "Clothing") return selectedSize || null;
    if (product.productType === "Electronics")
      return selectedElectronics || null;
    if (product.productType === "Grocery") return selectedVariant || null;
    return product;
  }, [
    isFootwear,
    selectedColor,
    selectedFootwearColor,
    selectedSize,
    selectedElectronics,
    selectedVariant,
    product,
  ]);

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

          price: selectedSize.price,
          offerPrice: selectedSize.offerPrice ?? selectedSize.price,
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

          price: selectedVariant.price,
          offerPrice: selectedVariant.offerPrice ?? selectedVariant.price,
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

          price: selectedElectronics.price,
          offerPrice:
            selectedElectronics.offerPrice ?? selectedElectronics.price,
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

    if (qty > currentStock) {
      toast.error(`Only ${currentStock} available`);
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
    selectedElectronics,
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

  useEffect(() => {
    setQty(1);
  }, [product?._id, variantId]);

  // Free-delivery progress is based on the current cart subtotal plus this
  // product's pending quantity only when this exact option is not in the cart.
  const cartSubtotal = useMemo(() => {
    return (Array.isArray(cart) ? cart : []).reduce((sum, cartItem) => {
      console.log(cartItem);
      const option = cartItem.selectedOption || null;
      const unitPrice = Number(
        option?.offerPrice ??
          cartItem.offerPrice ??
          option?.price ??
          cartItem.price ??
          0,
      );
      const itemQty = Math.max(0, Number(cartItem.quantity ?? 1));
      return sum + unitPrice * itemQty;
    }, 0);
  }, [cart]);

  const displayedQty = isInCart ? cartQty : qty;
  const pendingProductSubtotal = isInCart ? 0 : price * qty;
  const deliveryQualifyingTotal = cartSubtotal + pendingProductSubtotal;
  const freeDeliveryLimit = Math.max(0, Number(Shop?.freeDeliveryLimit ?? 0));
  const deliveryAmountLeft = Math.max(
    0,
    freeDeliveryLimit - deliveryQualifyingTotal,
  );
  const deliveryProgress =
    freeDeliveryLimit > 0
      ? Math.min(100, (deliveryQualifyingTotal / freeDeliveryLimit) * 100)
      : 0;
  const hasFreeDelivery =
    freeDeliveryLimit > 0 && deliveryQualifyingTotal >= freeDeliveryLimit;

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
          className: "bg-[#702F40] text-white",
        };

      case "best-seller":
        return {
          text: "Best Seller",
          className: "bg-[#B76E79] text-white",
        };

      case "limited-stock":
        return {
          text: "Limited Stock",
          className: "bg-[#8F3B4B] text-white animate-pulse",
        };

      case "limited-time":
        return {
          text: "Limited Time",
          className: "bg-[#49343A] text-white",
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
  const rating = Number(product?.rating ?? 0);
  const ratingCount = Number(
    product?.ratingCount ?? product?.reviews?.length ?? 0,
  );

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
  if (!product) return null;
  /* ========================================
     UI
  ======================================== */

  return (
    <motion.section
      key={product._id}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="mx-auto w-full max-w-[1440px] px-1 pb-4 sm:px-4 lg:px-6"
    >
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-8">
        {/* ================= IMAGE GALLERY ================= */}

        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="min-w-0 lg:sticky lg:top-5"
        >
          <div
            className="relative overflow-hidden rounded-[26px] border bg-white shadow-[0_12px_40px_rgba(73,52,58,0.06)] sm:rounded-[30px]"
            style={{ borderColor: "#F0E3E1" }}
          >
            {/* Main image */}
            <div
              className="group relative flex aspect-square max-h-[650px] items-center justify-center overflow-hidden bg-[#FBF5F3]"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              {images.length > 0 ? (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${product._id}-${activeImage}-${images[activeImage]}`}
                    src={images[activeImage] || images[0]}
                    alt={product.itemName}
                    draggable={false}
                    initial={{ opacity: 0, scale: 1.025 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.25 }}
                    className="h-full w-full select-none object-contain p-4 sm:p-7 lg:p-9"
                  />
                </AnimatePresence>
              ) : (
                <div className="flex flex-col items-center gap-2 text-gray-300">
                  <ShoppingBag size={48} strokeWidth={1.2} />
                  <span className="text-xs">No image available</span>
                </div>
              )}

              {/* Product label */}
              {activeItem?.productLabel &&
                activeItem.productLabel !== "none" &&
                (() => {
                  const config = getProductLabelConfig(activeItem.productLabel);
                  return config ? (
                    <span
                      className={`absolute left-3 top-3 z-10 rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-sm ${config.className}`}
                    >
                      {config.text}
                    </span>
                  ) : null;
                })()}

              {/* Image counter */}
              {images.length > 1 && (
                <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
                  {activeImage + 1} / {images.length}
                </span>
              )}

              {/* Share */}
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share product"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gray-100 bg-white/95 text-gray-700 shadow-sm transition hover:scale-105 hover:text-[#702F40]"
              >
                <Share2 size={17} />
              </button>

              {/* Image arrows */}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveImage((prev) =>
                        prev === 0 ? images.length - 1 : prev - 1,
                      )
                    }
                    className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-100 bg-white/95 text-gray-700 opacity-100 shadow-sm transition hover:bg-[#702F40] hover:text-white sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <ChevronLeft size={19} />
                  </button>

                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveImage((prev) =>
                        prev === images.length - 1 ? 0 : prev + 1,
                      )
                    }
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-100 bg-white/95 text-gray-700 opacity-100 shadow-sm transition hover:bg-[#702F40] hover:text-white sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <ChevronRight size={19} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail strip */}
            {images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto border-t border-[#F0E3E1] bg-[#FFFCFB] p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {images.map((img, index) => (
                  <button
                    key={`${img}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`h-[58px] w-[58px] shrink-0 overflow-hidden rounded-lg border-2 bg-white transition ${
                      activeImage === index
                        ? "border-[#702F40] shadow-sm"
                        : "border-transparent hover:border-[#D9AEB5]"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.itemName} ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-contain p-1"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Trust points - desktop */}
          <div className="mt-4 hidden grid-cols-3 gap-2.5 sm:grid">
            {[
              { icon: ShieldCheck, label: "Secure checkout" },
              { icon: Truck, label: "Reliable delivery" },
              { icon: RotateCcw, label: "Easy support" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-100 bg-white px-2 py-3 text-[11px] font-medium text-gray-600"
              >
                <Icon size={16} className="text-[#702F40]" />
                {label}
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= PRODUCT INFORMATION ================= */}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="min-w-0 rounded-[26px] border bg-white p-4 shadow-[0_12px_40px_rgba(73,52,58,0.055)] sm:rounded-[30px] sm:p-6 lg:p-7"
          style={{ borderColor: "#F0E3E1" }}
        >
          {/* Category and wishlist */}
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="rounded-md bg-[#FFF1F2] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#702F40]">
              {product.productType || "Product"}
            </span>

            <button
              type="button"
              disabled={wishlistLoadingKey === wishlistKey}
              onClick={() => toggleWishlist(product, resolvedOption)}
              className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition ${
                inWishlist
                  ? "border-[#E8C8CC] bg-[#FFF1F2] text-[#702F40]"
                  : "border-gray-200 bg-white text-gray-600 hover:border-[#E8C8CC] hover:text-[#702F40]"
              }`}
            >
              {inWishlist ? <FaHeart /> : <FaRegHeart />}
              {inWishlist ? "Saved" : "Wishlist"}
            </button>
          </div>

          {/* Title */}
          <h1 className="font-serif text-[1.65rem] font-semibold leading-tight tracking-[-0.025em] text-[#49343A] sm:text-3xl lg:text-[2.15rem]">
            {product.itemName}
          </h1>

          {/* Selected option */}
          {activeItem && activeItem !== product && (
            <p className="mt-1 text-xs font-medium text-[#702F40]">
              {selectedLabel}
            </p>
          )}

          {/* Rating: render only real product review data */}
          {ratingCount > 0 && rating > 0 && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={13}
                    fill={rating >= star ? "currentColor" : "none"}
                    className={rating >= star ? "" : "text-gray-300"}
                  />
                ))}
              </div>

              <span className="text-xs font-bold text-gray-800">
                {rating.toFixed(1)}
              </span>

              <span className="text-[11px] text-gray-400">
                ({ratingCount} reviews)
              </span>
            </div>
          )}

          {/* Price panel */}
          <div className="mt-5 rounded-[20px] border border-[#F0E3E1] bg-[#FFF6F5] p-4 sm:p-5">
            <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
              <motion.span
                key={price}
                initial={{ opacity: 0.5, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-serif text-3xl font-semibold tracking-tight text-[#702F40] sm:text-4xl"
              >
                ₹{Number(price).toLocaleString("en-IN")}
              </motion.span>

              {originalPrice > price && (
                <>
                  <span className="pb-1 text-sm text-gray-400 line-through">
                    ₹{Number(originalPrice).toLocaleString("en-IN")}
                  </span>

                  <span className="mb-1 rounded-md bg-[#B76E79] px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-white shadow-sm">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            {originalPrice > price && (
              <p className="mt-1 text-xs font-semibold text-[#702F40]">
                You save ₹{(originalPrice - price).toLocaleString("en-IN")}
              </p>
            )}

            <p className="mt-1 text-[10px] text-gray-500">
              Price shown for the selected option
            </p>
          </div>

          {/* Variant selection */}
          {flatVariants.length > 0 && (
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-gray-900">
                  {isFootwear ? "Size & Colour" : "Select option"}
                </h3>

                <span className="max-w-[60%] truncate text-[11px] font-semibold text-[#702F40]">
                  {selectedLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setVariantSheetOpen(true)}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-3 py-3 text-left transition hover:border-[#8F3B4B] hover:bg-[#FFF1F2]/40 active:scale-[0.99]"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-gray-800">
                    {selectedLabel || "Choose your option"}
                  </p>
                  <p className="mt-0.5 text-[10px] text-gray-500">
                    {flatVariants.length} options available
                  </p>
                </div>

                <ChevronRight size={19} className="shrink-0 text-[#702F40]" />
              </button>
            </div>
          )}

          {/* Stock */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            {currentStock > 0 ? (
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-[#D9AEB5] opacity-60" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-[#8F3B4B]" />
                </span>
                <span className="text-xs font-bold text-[#702F40]">
                  In stock
                </span>
              </div>
            ) : (
              <span className="rounded-md bg-[#FFF1F2] px-2.5 py-1 text-xs font-bold text-[#702F40]">
                Out of stock
              </span>
            )}

            {currentStock > 0 && currentStock <= 5 && (
              <span className="text-[11px] font-semibold text-[#8F3B4B]">
                Only {currentStock} left
              </span>
            )}
          </div>

          {/* Dynamic free-delivery progress: updates with quantity and cart changes */}
          {freeDeliveryLimit > 0 && (
            <motion.div
              layout
              className={`mt-3 overflow-hidden rounded-xl border px-3 py-3 ${
                hasFreeDelivery
                  ? "border-[#E8C8CC] bg-[#FFF1F2]"
                  : "border-[#F7E7E9] bg-[#FFF1F2]/70"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-2">
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      hasFreeDelivery
                        ? "bg-[#F7E7E9] text-[#702F40]"
                        : "bg-[#F7E7E9] text-[#702F40]"
                    }`}
                  >
                    {hasFreeDelivery ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <Truck size={16} />
                    )}
                  </span>
                  <div className="min-w-0">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p
                        key={
                          hasFreeDelivery
                            ? "unlocked"
                            : `left-${Math.round(deliveryAmountLeft)}`
                        }
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.18 }}
                        className={`text-xs font-extrabold ${hasFreeDelivery ? "text-[#542333]" : "text-gray-800"}`}
                      >
                        {hasFreeDelivery
                          ? "Free delivery unlocked!"
                          : `Add ₹${deliveryAmountLeft.toLocaleString("en-IN", { maximumFractionDigits: 2 })} more for free delivery`}
                      </motion.p>
                    </AnimatePresence>
                    <p className="mt-0.5 text-[10px] text-gray-500">
                      Cart value: ₹
                      {deliveryQualifyingTotal.toLocaleString("en-IN", {
                        maximumFractionDigits: 2,
                      })}
                      {isInCart
                        ? ` · ${displayedQty} in cart`
                        : ` · ${qty} selected`}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 text-[10px] font-extrabold ${hasFreeDelivery ? "text-[#702F40]" : "text-[#702F40]"}`}
                >
                  {Math.round(deliveryProgress)}%
                </span>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/90 ring-1 ring-black/5">
                <motion.div
                  className={`h-full rounded-full ${hasFreeDelivery ? "bg-[#8F3B4B]" : "bg-[#B76E79]"}`}
                  initial={false}
                  animate={{ width: `${deliveryProgress}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                />
              </div>
              <div className="mt-1.5 flex justify-between text-[9px] font-medium text-gray-400">
                <span>₹0</span>
                <span>
                  Free delivery at ₹{freeDeliveryLimit.toLocaleString("en-IN")}
                </span>
              </div>
            </motion.div>
          )}

          {/* Quantity */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-gray-900">Quantity</p>
              <p className="mt-0.5 text-[10px] text-gray-400">
                {currentStock > 0 ? `${currentStock} available` : "Unavailable"}
              </p>
            </div>

            <div className="inline-flex h-10 items-center overflow-hidden rounded-xl border border-gray-200 bg-white">
              <button
                type="button"
                disabled={(isInCart ? cartQty : qty) <= 1}
                onClick={() => {
                  if (isInCart) {
                    if (cartQty > 1) updateQuantity(cartKey, cartQty - 1);
                    else removeFromCart(cartKey);
                  } else {
                    setQty((prev) => Math.max(1, prev - 1));
                  }
                }}
                className="flex h-full w-10 items-center justify-center text-lg text-gray-700 transition hover:bg-gray-50 disabled:opacity-30"
              >
                −
              </button>

              <span className="min-w-9 text-center text-sm font-bold text-gray-900">
                {displayedQty}
              </span>

              <button
                type="button"
                disabled={
                  currentStock <= 0 ||
                  (isInCart ? cartQty : qty) >= currentStock
                }
                onClick={() => {
                  const value = isInCart ? cartQty : qty;

                  if (value >= currentStock) {
                    toast.error(`Only ${currentStock} available`);
                    return;
                  }

                  if (isInCart) updateQuantity(cartKey, cartQty + 1);
                  else setQty((prev) => Math.min(currentStock, prev + 1));
                }}
                className="flex h-full w-10 items-center justify-center text-lg text-gray-700 transition hover:bg-gray-50 disabled:opacity-30"
              >
                +
              </button>
            </div>
          </div>

          {/* Purchase buttons */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            {!isInCart ? (
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleAddWithAnimation}
                disabled={
                  adding ||
                  added ||
                  isOutOfStock ||
                  currentStock <= 0 ||
                  (hasVariants && !resolvedOption)
                }
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#702F40] px-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#542333] disabled:cursor-not-allowed disabled:bg-gray-300 sm:text-sm"
              >
                {adding ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : added ? (
                  <>
                    <FaCheck /> Added
                  </>
                ) : (
                  <>
                    <FaShoppingCart /> Add to Cart
                  </>
                )}
              </motion.button>
            ) : (
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() =>
                  navigate(
                    `/${Shop.shopUsername}/view-cart?marketplace=${encodeURIComponent(Shop?.shopName || "")}`,
                  )
                }
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#702F40] px-2 text-xs font-bold text-white transition hover:bg-[#542333] sm:text-sm"
              >
                <ShoppingBag size={16} />
                Buy Now
              </motion.button>
            )}

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => toggleWishlist(product, resolvedOption)}
              disabled={wishlistLoadingKey === wishlistKey}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-2 text-xs font-bold transition sm:text-sm ${
                inWishlist
                  ? "border-[#E8C8CC] bg-[#FFF1F2] text-[#702F40]"
                  : "border-gray-200 bg-white text-gray-700 hover:border-[#D9AEB5] hover:text-[#702F40]"
              }`}
            >
              {inWishlist ? <FaHeart /> : <FaRegHeart />}
              {inWishlist ? "Saved" : "Wishlist"}
            </motion.button>
          </div>

          {/* Compact assurance row */}
          <div className="mt-5 grid grid-cols-3 divide-x divide-[#E8D9D7] rounded-2xl bg-[#FFFCFB] py-3.5">
            <div className="flex flex-col items-center gap-1 px-1 text-center">
              <ShieldCheck size={17} className="text-[#702F40]" />
              <span className="text-[9px] font-semibold text-gray-600 sm:text-[10px]">
                Secure payment
              </span>
            </div>
            <div className="flex flex-col items-center gap-1 px-1 text-center">
              <Truck size={17} className="text-[#702F40]" />
              <span className="text-[9px] font-semibold text-gray-600 sm:text-[10px]">
                Fast delivery
              </span>
            </div>
            <div className="flex flex-col items-center gap-1 px-1 text-center">
              <Headphones size={17} className="text-[#702F40]" />
              <span className="text-[9px] font-semibold text-gray-600 sm:text-[10px]">
                Customer support
              </span>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div className="mt-5 border-t border-[#F0E3E1] pt-4">
              <h3 className="mb-2 text-sm font-bold text-gray-900">
                Product details
              </h3>

              <div
                className="max-h-48 overflow-y-auto text-xs leading-relaxed text-gray-600 [overflow-wrap:anywhere] [&_*]:max-w-full [&_img]:h-auto [&_img]:max-w-full [&_table]:w-full [&_pre]:whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>
          )}

          {/* Share */}
          <div className="mt-4 flex items-center justify-between border-t border-[#F0E3E1] pt-4">
            <span className="text-xs font-semibold text-gray-600">
              Share this product
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-[#F7E7E9] hover:text-[#702F40]"
                aria-label="Share product"
              >
                <Share2 size={15} />
              </button>

              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(productUrl);
                  toast.success("Product link copied");
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-[#F7E7E9] hover:text-[#702F40]"
                aria-label="Copy product link"
              >
                <Copy size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ================= VARIANT SHEET ================= */}
      <AnimatePresence>
        {variantSheetOpen && (
          <motion.div
            className="fixed inset-0 z-[999] flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVariantSheetOpen(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-t-[26px] border border-[#F0E3E1] bg-[#FFFCFB] p-5 shadow-2xl sm:rounded-[26px] sm:p-6"
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-gray-200 sm:hidden" />

              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-gray-900">
                    {isFootwear ? "Choose size & colour" : "Choose an option"}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-gray-500">
                    Select an available option to continue
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setVariantSheetOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600"
                >
                  ✕
                </button>
              </div>

              {/* Keep your existing footwear / normal variant selection grids here.
                Retain the existing handleVariantSelect and footwear click handlers. */}
              {isFootwear ? (
                <div className="space-y-3">
                  {product.footwearVariants?.map((size) => (
                    <div
                      key={size._id}
                      className="rounded-2xl border border-[#F0E3E1] bg-white p-4"
                    >
                      <p className="mb-2 text-xs font-bold text-gray-800">
                        Size {size.size}
                      </p>

                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {size.colors?.map((color) => {
                          const selected =
                            String(selectedFootwearSize?._id) ===
                              String(size._id) &&
                            String(selectedFootwearColor?._id) ===
                              String(color._id);

                          const image =
                            color.ImageType === "Paste_Image_Address"
                              ? color.ImageAddress?.[0]
                              : color.images?.[0]?.url;

                          return (
                            <button
                              key={color._id}
                              type="button"
                              disabled={color.stock <= 0}
                              onClick={() => {
                                if (color.stock <= 0) return;

                                setSelectedSize(size);
                                setSelectedColor(color);
                                setSelectedFootwearSize(size);
                                setSelectedFootwearColor(color);

                                setActiveImage(0);
                                setVariantSheetOpen(false);
                              }}
                              className={`relative flex min-w-0 items-center gap-2 rounded-2xl border p-3 text-left transition ${
                                selected
                                  ? "border-[#8F3B4B] bg-[#FFF1F2] ring-1 ring-[#E8C8CC]"
                                  : "border-[#F0E3E1] hover:border-[#B76E79]"
                              } disabled:cursor-not-allowed disabled:opacity-40`}
                            >
                              {image && (
                                <img
                                  src={image}
                                  alt={color.colorName || "Product colour"}
                                  className="h-12 w-12 shrink-0 rounded-lg bg-white object-contain"
                                />
                              )}

                              <span className="min-w-0">
                                <span className="block truncate text-xs font-bold text-gray-800">
                                  {color.colorName}
                                </span>
                                <span className="mt-1 block text-[11px] font-semibold text-[#702F40]">
                                  ₹{color.offerPrice ?? color.price}
                                </span>
                                <span className="block text-[10px] text-gray-500">
                                  {color.stock > 0
                                    ? "In stock"
                                    : "Out of stock"}
                                </span>
                              </span>

                              {selected && (
                                <FaCheck className="absolute right-2 top-2 text-[#702F40]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {flatVariants.map((variant) => {
                    const selected =
                      String(activeItem?._id) === String(variant._id);

                    const image =
                      variant.ImageType === "Paste_Image_Address"
                        ? variant.ImageAddress?.[0]
                        : variant.images?.[0]?.url;

                    return (
                      <button
                        key={variant._id}
                        type="button"
                        disabled={variant.stock <= 0}
                        onClick={() => handleVariantSelect(variant, image)}
                        className={`relative rounded-2xl border p-3 text-left transition ${
                          selected
                            ? "border-[#8F3B4B] bg-[#FFF1F2] ring-1 ring-[#E8C8CC]"
                            : "border-[#F0E3E1] hover:border-[#B76E79]"
                        } disabled:cursor-not-allowed disabled:opacity-40`}
                      >
                        {image && (
                          <img
                            src={image}
                            alt={variant.label || variant.size || "Option"}
                            className="mb-2 h-20 w-full rounded-lg bg-white object-contain"
                          />
                        )}

                        <p className="truncate text-xs font-bold text-gray-800">
                          {variant.label || variant.size || variant.model}
                        </p>

                        <p className="mt-1 text-xs font-extrabold text-[#702F40]">
                          ₹{variant.offerPrice ?? variant.price}
                        </p>

                        <p className="mt-1 text-[10px] text-gray-500">
                          {variant.stock > 0 ? "In stock" : "Out of stock"}
                        </p>

                        {selected && (
                          <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#702F40] text-white">
                            <FaCheck size={10} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default ProductDetails;
