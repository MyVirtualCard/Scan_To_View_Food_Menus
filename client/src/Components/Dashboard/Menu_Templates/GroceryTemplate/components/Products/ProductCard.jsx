import React from "react";
import { Heart, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const ProductCard = ({ item, Shop }) => {
  // Extract primary variant data
  const variant = item?.variants?.[0] || {};
  const imageUrl =
    variant.ImageType === "Paste_Image_Address"
      ? variant.ImageAddress?.[0]
      : variant.images?.[0]?.url;

  // Theme colors from your DB
  const primaryColor = Shop?.theme?.core?.primary || "#4f7c00";

  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative flex flex-col h-full">
      {/* Badges & Wishlist */}
      <div className="flex justify-between items-start mb-4 z-10 relative">
        {variant.discount > 0 ? (
          <span
            className="text-white text-[10px] font-bold px-2 py-1 rounded"
            style={{ backgroundColor: primaryColor }}
          >
            {variant.discount}% OFF
          </span>
        ) : (
          <div></div>
        )}
        <button className="text-gray-300 hover:text-red-500 transition-colors">
          <Heart size={20} />
        </button>
      </div>

      {/* Product Image */}
      <Link
        to={`/${Shop?.shopUsername}/product/${item.slug}`}
        className="w-full h-40 flex items-center justify-center mb-4"
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={item.itemName}
            className="h-full max-h-40 object-contain hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center text-xs text-gray-400">
            No Image
          </div>
        )}
      </Link>

      {/* Product Details */}
      <div className="mt-auto flex flex-col flex-1">
        <Link to={`/${Shop?.shopUsername}/product/${item.slug}`}>
          <h3 className="font-bold text-gray-900 line-clamp-1">
            {item.itemName}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mb-2">
          {variant.label} {variant.unit}
        </p>

        {/* Pricing & Add to Cart */}
        <div className="flex justify-between items-center mt-auto pt-2">
          <div className="flex items-end gap-2 flex-wrap">
            <span className="font-bold text-lg text-gray-900">
              ₹{variant.offerPrice || variant.price}
            </span>
            {variant.offerPrice < variant.price && (
              <span className="text-sm text-gray-400 line-through mb-0.5">
                ₹{variant.price}
              </span>
            )}
          </div>

          <button
            className="text-white px-3 py-2 rounded flex items-center text-sm font-medium transition-opacity hover:opacity-90 shrink-0"
            style={{
              backgroundColor:
                Shop?.theme?.productCard?.buttonBackground || primaryColor,
            }}
          >
            <ShoppingCart size={16} className="sm:mr-1" />{" "}
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
