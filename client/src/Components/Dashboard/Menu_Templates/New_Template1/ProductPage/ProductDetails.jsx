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
import { useNavigate } from "react-router-dom";

const ProductDetails = ({ product, Shop,setCartOpen }) => {

  const { toggleWishlist, isInWishlist,addToCart,    getItemQuantity,
    updateQuantity,
    removeFromCart,cart,wishlistLoadingKey,buildWishlistIdentity,wishlist } = useContext(AppContext);
 
    let navigate=useNavigate()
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
   const hasSizes = product?.productType === "Clothing" && product?.sizes?.length > 0;

  // 🧠 Type checks

  const hasVariants =
    product?.productType === "Grocery" && product?.variants?.length > 0;

  const hasFootwearVariants =
    product?.productType === "Footwear" && product?.footwearVariants?.length > 0;
  const [selectedSize, setSelectedSize] = useState(
    hasSizes ? product.sizes.find((s) => s.stock > 0) || product.sizes[0] : null,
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
    return (activeItem.images || []).map(img => img.url);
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
                 images:selectedSize.images ?? [],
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
          images:selectedVariant.images ?? [],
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

    addToCart(product, resolvedOption,qty);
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
  selectedFootwearColor
]);

const currentStock =
  resolvedOption?.stock ?? product.stock ?? 0;

const isOutOfStock = currentStock <= 0;

// const cartQty = getItemQuantity(product._id, resolvedOption);



const variantId =
  resolvedOption?.variantId ||
  resolvedOption?.colorId ||
  null;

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

  return wishlist.some(
    (w) => w.wishlistKey === identity.wishlistKey
  );
}, [wishlist, identity]);
console.log("Wishlist state:", wishlist);
console.log("Current key:", identity?.wishlistKey);
  if (!product) return null;
  /* ========================================
     UI
  ======================================== */
  return (
    <div className="max-w-9xl mx-auto p-2 sm:p-4 md:p-8 grid grid-cols-1 lg:grid-cols-2 sm:gap-6 gap-6 mt-0 sm:mt-10">
      {/* ================= IMAGES ================= */}
      <div className="flex-col-reverse md:flex-row flex gap-5">
        {/* Thumbnails */}
        <div className="md:flex  md:flex-col grid grid-cols-5 gap-2 sm:gap-4">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="thumb"
              onMouseEnter={() => setActiveImage(index)}
              onClick={() => setActiveImage(index)}
              className={`h-15 w-15 sm:w-20 sm:h-20 my-auto sm:my-0 object-cover cursor-pointer rounded-none border border-gray-300 transition-all duration-200
        ${
          activeImage === index
            ? "border-green-600 scale-105 shadow-md"
            : "border-gray-200 hover:border-gray-400"
        }`}
            />
          ))}
        </div>

        {/* Main Image Wrapper */}
        <div className="relative flex-1 bg-white overflow-hidden border border-gray-300 group max-h-[600px] p-2 sm:p-0">
          {/* ================= SHARE BUTTON ================= */}
          <div
            className="absolute top-3 right-3 z-30"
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
              >
                <FaFacebookF size={14} />
              </a>

              {/* Twitter */}
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-black text-white rounded-full hover:scale-110 transition"
              >
                <FaTwitter size={14} />
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/?text=${encodeURIComponent(product?.itemName + " " + window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-black text-white rounded-full hover:scale-110 transition"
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
              >
                <FaLink size={14} />
              </button>
            </div>
          </div>

          {/* PRODUCT LABEL BADGE */}
          {activeItem?.productLabel && activeItem.productLabel !== "none" && (
            <span className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 px-3 py-1 text-[0.6rem] sm:text-xs font-mono sm:font-semibold text-white bg-black">
              {activeItem.productLabel.replace("-", " ").toUpperCase()}
            </span>
          )}

          {/* MAIN IMAGE */}
          {images[activeImage] ? (
            <img
              key={activeImage}
              src={images[activeImage]}
              alt="product"
              className="w-[100%] mx-auto sm:w-full h-[250px] sm:h-[500px] object-contain transition-all duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="h-[500px] flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>
      </div>
      {/* ================= DETAILS ================= */}
      <div className="flex flex-col gap-4 bg-[#f0e3df] sm:p-8 p-2 pb-5">
        {/* TITLE */}
        <h1 className="text-lg md:text-3xl font-[500] sm:font-semibold leading-tight">
          {product.itemName}
        </h1>
        {/* PRICE */}
        {activeItem && (
          <div className="flex items-end gap-4">
            <span className="text-2xl md:text-4xl font-semibold sm:font-bold">
              ₹{price}
            </span>

            {originalPrice && (
              <>
                <span className="line-through text-gray-400 text-lg">
                  ₹{originalPrice}
                </span>
                <span className="bg-green-100 text-green-700 text-sm px-2 py-1 rounded">
                  {discount}% OFF
                </span>
              </>
            )}
          </div>
        )}

        {/* ================= VARIANTS ================= */}

        {isFootwear && (
          <>
            <div>
              <h3 className="font-medium mb-3">Size</h3>
              <div className="flex flex-wrap gap-3">
                {product.footwearVariants.map((sizeObj) => (
                  <button
                    key={sizeObj._id}
                    onClick={() => {
                      setSelectedSize(sizeObj);
                      setSelectedColor(sizeObj.colors[0]);
                    }}
                    className={`px-5 py-1 sm:px-7 sm:py-2 border text-lg sm:font-semibold transition
              ${
                selectedSize?._id === sizeObj._id
                  ? "bg-black text-white"
                  : "hover:border-black"
              }`}
                  >
                    {sizeObj.size}
                  </button>
                ))}
              </div>
            </div>

            {selectedSize && (
              <div>
                <h3 className="font-medium mb-3">Color</h3>
                <div className="flex gap-3">
                  {selectedSize.colors.map((color) => (
                    <button
                      key={color._id}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full hover:border hover:border-gray-300  transition
                ${
                  selectedColor?._id === color._id
                    ? "border-black scale-110"
                    : "border-gray-300"
                }`}
                      style={{ backgroundColor: color.colorCode }}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {!isFootwear && flatVariants.length > 0 && (
          <div>
            <h3 className="font-medium mb-3">Select Option</h3>
            <div className="flex flex-wrap gap-3">
              {flatVariants.map((variant) => (
                <button
                  key={variant._id}
                  onClick={() => setSelectedVariant(variant)}
                  disabled={variant.stock <= 0}
                  className={`px-4 py-2 border text-sm transition
            ${
              selectedVariant?._id === variant._id
                ? "bg-black text-white"
                : "hover:border-black"
            }
            ${variant.stock <= 0 ? "opacity-40 cursor-not-allowed" : ""}
            `}
                >
                  {variant.size || variant.label || "Option"}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STOCK */}
        {activeItem && (
          <div className="">
            {activeItem.stock > 0 ? (
              <>
                <h3 className="font-medium mb-3">Availability</h3>
                <span className="text-gray-800 font-semibold border border-gray-400 p-2 ">
                  {activeItem.stock} In Stock!
                </span>
              </>
            ) : (
              <span className="text-red-500 font-medium">Out of Stock</span>
            )}
          </div>
        )}

        {/* ================= SHIPPING INFO ================= */}
        {Shop?.freeDeliveryLimit && (
          <div className="mt-2 text-sm">
            {price >= Shop.freeDeliveryLimit ? (
              <div className="flex items-center gap-2 text-green-600 font-medium">
                <span>
                  You qualify for <strong>Free Shipping</strong> 🎉
                </span>
                <span>🚚</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-gray-600">
                <span>
                  Add <strong>₹{Shop.freeDeliveryLimit - price}</strong> more to
                  get
                  <strong> Free Shipping</strong>
                </span>
                <span>🚚</span>
              </div>
            )}

            <p className="text-xs text-gray-500 mt-1">
              Estimated delivery in 3–5 business days
            </p>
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
            if (qty > 1) setQty(prev => prev - 1);
          }
        }}
        className="px-3 text-lg"
      >
        −
      </button>

      {/* DISPLAY */}
      <span className="px-4">
        {isInCart ? cartQty : qty}
      </span>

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
            setQty(prev => prev + 1);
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
   className="flex items-center justify-center gap-3 py-3 text-[0.75rem] sm:text-sm font-semibold tracking-wide transition-all duration-300 bg-black text-white hover:bg-gray-800 active:scale-95 disabled:bg-gray-400"
>
  {adding ? (
    <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"  />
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
            `/${Shop.shopUsername}/view-cart?marketplace=${Shop?.shopName}`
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
        : "bg-white border-gray-300 text-gray-800 hover:border-orange-400 hover:text-orange-500"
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
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:scale-110 hover:bg-gray-800 transition"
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
    </div>
  );
};

export default ProductDetails;
