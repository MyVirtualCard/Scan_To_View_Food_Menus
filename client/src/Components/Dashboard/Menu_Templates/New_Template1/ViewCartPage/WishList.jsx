
import React, { useContext, useEffect, useState } from "react";
import {
  FaStar,
} from "react-icons/fa";
import { useNavigate, useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import { Heart, ShoppingCart } from "lucide-react"; // ✅ Added ShoppingCart

import { AppContext } from "../../../../../../Context/Global_Context";

const WishList = ({Categories}) => {
  const navigate = useNavigate();

  const {
    wishlist,
    toggleWishlist,
    isInWishlist,
    addToCart,
    getItemQuantity,
    updateQuantity,
    removeFromCart,
    fetchWishlist,
    removeFromWishlist

  } = useContext(AppContext);

// const normalizedWishlist = wishlist.map((w) => {
//   const product = w.productId;
//   if (!product) return null;

//   let selectedOption = null;

//   if (w.variantId && product.variants?.length) {
//     selectedOption = product.variants.find(
//       (v) => v._id.toString() === w.variantId.toString()
//     );
//   }

//   return {
//     ...product,
//     selectedOption,
//     wishlistVariantId: w.variantId || null,
//     quantity: 1,
//   };
// }).filter(Boolean);
const normalizedWishlist = wishlist.map((w) => {
  const product = w.productId;
  if (!product) return null;

  let selectedOption = null;

  if (w.variantId) {

    // Clothing / Grocery (flat variants[])
    if (product.variants?.length) {
      selectedOption = product.variants.find(
        (v) => v._id.toString() === w.variantId.toString()
      );
    }

    // Footwear (nested structure)
    if (!selectedOption && product.footwearVariants?.length) {
      for (const sizeGroup of product.footwearVariants) {
        const found = sizeGroup.colors?.find(
          (c) => c._id.toString() === w.variantId.toString()
        );

        if (found) {
          selectedOption = {
            ...found,
            size: sizeGroup.size, // inject size for display
          };
          break;
        }
      }
    }
  }

  return {
    ...product,
    selectedOption,
    wishlistVariantId: w.variantId || null,
    quantity: 1,
  };
}).filter(Boolean);


  if (!wishlist) return null;

  if (wishlist.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-gray-500">
        Your wishlist is empty
      </div>
    );
  }

const isClothing = (item) => item.productType === "Clothing";
const isGrocery = (item) => item.productType === "Grocery";
const isFootwear = (item) => item.productType === "Footwear";

const getSelectedOptionByType = (item) => {
 

  if (isClothing(item)) {
    return item.selectedOption || item.sizes?.[0] || null;
  }

  if (isGrocery(item)) {
    return item.selectedOption || item.variants?.[0] || null;
  }

  if (isFootwear(item)) {
    // return item.selectedOption || item.footwearVariants?.[0]?.colors[0] || null;
     return item.selectedOption || null;
  }

  return null; // simple product
};

  return (
    <div className="px-4 py-10 max-w-7xl justify-start my-5">
      <h2 className="text-lg font-semibold mb-6 text-start">
        Saved For Later ({wishlist.length})
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-2">

{normalizedWishlist.map((item) => {

  // const selectedOption = getSelectedOptionByType(item);
  // const imageSourceObject = selectedOption || item;

  // const imageSrc =
  //   imageSourceObject?.images?.[0]?.url ||
  //   imageSourceObject?.image?.url ||
  //   imageSourceObject?.ImageAddress?.[0] ||
  //   imageSourceObject?.IconLink ||
  //   "/placeholder.png";

  // const price = Number(
  //   selectedOption?.offerPrice ??
  //   selectedOption?.price ??
  //   item.offerPrice ??
  //   item.price ??
  //   item.basePrice ??
  //   0
  // );

  // const originalPrice = Number(
  //   selectedOption?.price ??
  //   item.price ??
  //   item.basePrice ??
  //   0
  // );

  // const productName =
  //   item.itemName?.length > 100
  //     ? item.itemName.slice(0, 100) + "..."
  //     : item.itemName;

  // const variantData = {
  //   Size: selectedOption?.size,
  //   Color: selectedOption?.color,
  //   Variant: selectedOption?.label || selectedOption?.value,
  // };

  // const formattedVariants = Object.entries(variantData)
  //   .filter(([_, value]) => value)
  //   .map(([key, value]) => ({ key, value }));
//..........................

const selectedOption = getSelectedOptionByType(item);
const imageSourceObject = selectedOption || item;

// Image
const imageSrc =
  imageSourceObject?.images?.[0]?.url ||
  imageSourceObject?.ImageAddress?.[0] ||
  imageSourceObject?.image?.url ||
  imageSourceObject?.IconLink ||
  "/placeholder.png";

// Price
const price = Number(
  selectedOption?.offerPrice ??
  selectedOption?.price ??
  item.offerPrice ??
  item.price ??
  item.basePrice ??
  0
);

const originalPrice = Number(
  selectedOption?.price ??
  item.price ??
  item.basePrice ??
  0
);

// Name
const productName =
  item.itemName?.length > 100
    ? item.itemName.slice(0, 100) + "..."
    : item.itemName;

// Variant Display
const variantData = {
  Size: selectedOption?.size,
  Color: selectedOption?.colorName, // 🔥 footwear uses colorName
  Variant: selectedOption?.label || selectedOption?.value,
};

const formattedVariants = Object.entries(variantData)
  .filter(([_, value]) => value)
  .map(([key, value]) => ({ key, value }));

  return (
    <motion.div
      key={`${item._id}-${selectedOption?._id || "base"}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col w-full sm:mt-2 mb-2 px-0  py-2 bg-white hover:shadow-sm transition gap-4"
    >
      <div className="flex justify-between items-start place-items-start gap-3">

 
             {/* 🖼 Image */}
                        <div className=" flex-shrink-0 rounded-lg  flex flex-col items-center gap-4 justify-center sm:p-1  mx-auto">
                          <div className="image w-20 sm:w-30 h-20">
                            <img
                              src={imageSrc}
                              alt={item.itemName}
                              className="w-full h-full max-w-full max-h-full object-contain"
                            />
                          </div>
                          <div className="count">
                            <div className="flex items-center px-1 py-1 text-sm gap-2">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item._id,
                                    item.quantity - 1,
                                    selectedOption,
                                  )
                                }
                                className="w-6 h-6 flex place-items-center justify-center text-lg rounded-full border border-gray-300 text-gray-400"
                              >
                                −
                              </button>

                              <span className="px-3  border border-gray-300 rounded-none">
                                {item.quantity}
                              </span>

                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item._id,
                                    item.quantity + 1,
                                    selectedOption,
                                  )
                                }
                                className="w-6 h-6 flex place-items-center justify-center text-lg rounded-full border border-gray-300 text-gray-400"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

        {/* INFO */}
        <div className="flex-1 min-w-0">
          <h3 
          onClick={() => {
          const category = Categories.find(
            (cat) => cat._id === item.parentCategory,
          );

          if (!category) return;

          navigate(
            `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`,
          );
        }} className="text-sm sm:text-md text-gray-800 line-clamp-1 sm:line-clamp-2 text-start hover:text-blue-500 cursor-pointer hover:underline">
            {productName}
          </h3>

          {formattedVariants.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-1">
              {formattedVariants.map(({ key, value }) => (
                <span key={key} className="text-sm text-gray-700">
                  <span className="font-medium">{key}:</span> {value}
                </span>
              ))}
            </div>
          )}

          <div className="mt-2 flex items-center gap-4">
            <span className="text-lg font-semibold text-gray-800">
              ₹{price}
            </span>

            {originalPrice > price && (
              <span className="text-md text-gray-400 line-through">
                ₹{originalPrice}
              </span>
            )}
          </div>

          {/* ACTIONS */}
          <div className="flex gap-4 font-semibold mt-3">

            {/* Move to Cart */}
            <div
            onClick={(e) => {
  e.stopPropagation();

  const productId = item._id.toString();
  const variantId = item.wishlistVariantId || null;

  let selectedVariantObject = null;

  if (variantId) {

    // Clothing / Grocery
    if (item.variants?.length) {
      selectedVariantObject = item.variants.find(
        (v) => v._id.toString() === variantId.toString()
      );
    }
 if (item.sizes?.length) {
      selectedVariantObject = item.sizes.find(
        (v) => v._id.toString() === variantId.toString()
      );
    }
    // Footwear
    if (!selectedVariantObject && item.footwearVariants?.length) {
      for (const sizeGroup of item.footwearVariants) {
        const found = sizeGroup.colors?.find(
          (c) => c._id.toString() === variantId.toString()
        );
        if (found) {
          selectedVariantObject = {
            ...found,
            size: sizeGroup.size,
          };
          break;
        }
      }
    }
  }

  addToCart(item, selectedVariantObject);
  removeFromWishlist(productId, variantId);
}}

              className="text-green-700 text-sm sm:text-[1rem] cursor-pointer"
            >
              MOVE TO CART
            </div>


            {/* Remove */}
   
{/* <div
  onClick={(e) => {
    e.stopPropagation();
console.log(selectedOption)
    const productId = item._id?.toString();
    const variantId = selectedOption?._id?.toString() || null;

    removeFromWishlist(productId, variantId);
  }}
  className="text-red-500 text-sm sm:text-[1rem] cursor-pointer"
>
  REMOVE
</div> */}
<div
  onClick={(e) => {
    e.stopPropagation();

    removeFromWishlist(
      item._id.toString(),
      item.wishlistVariantId || null
    );
  }}
  className="text-red-500 text-sm sm:text-[1rem] cursor-pointer"
>
  REMOVE
</div>

          </div>
        </div>
      </div>
    </motion.div>
  );
})}



      </div>
    </div>
  );
};


export default WishList;
