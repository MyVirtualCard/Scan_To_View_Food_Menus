import React, { useState, useMemo, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Check, Star } from "lucide-react";
import { AppContext } from "../../../../../../../Context/Global_Context";


const ProductCard = ({ item, Categories }) => {
  const navigate = useNavigate();
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useContext(AppContext);

  const [added, setAdded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  /* ---------------- TYPE DETECTION ---------------- */

  const isClothing = item.productType === "Clothing";
  const isGrocery = item.productType === "Grocery";
  const isFootwear = item.productType === "Footwear";

  /* ---------------- DEFAULT VARIANT ---------------- */

  const selectedOption = useMemo(() => {
    if (isClothing && item.sizes?.length) {
      return item.sizes.find(s => s.stock > 0) || item.sizes[0];
    }

    if (isGrocery && item.variants?.length) {
      return item.variants.find(v => v.stock > 0) || item.variants[0];
    }

    if (isFootwear && item.footwearVariants?.length) {
      const sizeGroup =
        item.footwearVariants.find(s =>
          s.colors?.some(c => c.stock > 0)
        ) || item.footwearVariants[0];

      const color =
        sizeGroup?.colors?.find(c => c.stock > 0) ||
        sizeGroup?.colors?.[0];

      return color || null;
    }

    return null;
  }, [item]);

  /* ---------------- IMAGE SOURCE ---------------- */

  const images = useMemo(() => {
    const source = selectedOption || item;

    if (source?.ImageType === "Paste_Image_Address") {
      if (Array.isArray(source.ImageAddress))
        return source.ImageAddress;
      if (typeof source.ImageAddress === "string")
        return [source.ImageAddress];
    }

    if (Array.isArray(source?.images)) {
      return source.images.map(img => img.url || img);
    }

    if (source?.image?.url) {
      return [source.image.url];
    }

    return [];
  }, [selectedOption, item]);

  /* ---------------- PRICING ---------------- */

  const displayPrice =
    selectedOption?.offerPrice ??
    selectedOption?.price ??
    item.offerPrice ??
    item.price ??
    0;

  const originalPrice =
    selectedOption?.price ??
    item.price ??
    0;

  const discount =
    originalPrice > displayPrice
      ? Math.round(
          ((originalPrice - displayPrice) / originalPrice) * 100
        )
      : 0;

  const isOutOfStock =
    selectedOption?.stock === 0 ||
    item.stock === 0;

  /* ---------------- HANDLERS ---------------- */

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (isOutOfStock) return;

    addToCart(item, selectedOption);
    setAdded(true);

    setTimeout(() => setAdded(false), 2000);
  };

  const handleNavigate = () => {
    const category = Categories.find(
      (c) => c._id === item.parentCategory
    );
    if (!category) return;

    navigate(
      `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`
    );
  };

  /* ---------------- RENDER ---------------- */

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
    >
      {/* DISCOUNT BADGE */}
      {discount > 0 && (
        <div className="absolute top-2 left-2 z-10 bg-red-500 text-white text-xs px-2 py-1 font-semibold">
          {discount}% OFF
        </div>
      )}

      {/* WISHLIST */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(item, selectedOption);
        }}
        className="absolute top-2 right-2 z-10 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow"
      >
        <Heart
          size={18}
          className={
            isInWishlist(item._id, selectedOption?._id || null)
              ? "text-red-500 fill-red-500"
              : "text-gray-400"
          }
        />
      </button>

      {/* IMAGE */}
      <div
        className="relative h-56 cursor-pointer"
        onClick={handleNavigate}
      >
        {images.length > 0 ? (
          <img
            src={images[activeIndex]}
            alt={item.itemName}
            className="w-full h-full object-contain p-4"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
            No Image
          </div>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-red-600 text-white text-xs px-3 py-1">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* INFO */}
      <div className="p-4 flex flex-col gap-2">

        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 min-h-[40px]">
          {item.itemName}
        </h3>

        {/* RATING */}
        {item?.ratings?.average && (
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="flex items-center gap-1 bg-emerald-600 text-white px-2 py-[2px]">
              {item.ratings.average.toFixed(1)}
              <Star size={12} className="fill-white" />
            </div>
            <span>({item.ratings.count})</span>
          </div>
        )}

        {/* PRICE */}
        <div className="flex items-baseline gap-3">
          <span className="text-lg font-bold text-gray-900">
            ₹{displayPrice}
          </span>

          {originalPrice > displayPrice && (
            <span className="text-sm text-gray-500 line-through">
              ₹{originalPrice}
            </span>
          )}
        </div>

        {/* ADD TO CART */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className={`w-full py-2 text-sm font-semibold transition ${
            added
              ? "bg-emerald-100 text-emerald-700"
              : "bg-gradient-to-r from-red-500 to-orange-500 text-white hover:opacity-90"
          } ${
            isOutOfStock ? "bg-gray-300 text-gray-600" : ""
          }`}
        >
          {added ? (
            <span className="flex justify-center items-center gap-2">
              <Check size={16} />
              Added
            </span>
          ) : (
            <span className="flex justify-center items-center gap-2">
              <ShoppingBag size={16} />
              Add to Bag
            </span>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
