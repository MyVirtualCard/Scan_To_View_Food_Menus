import React, { useContext } from "react";

import { useNavigate, useOutletContext } from "react-router-dom";
import EmptyWishList from "../../WishListPage/EmptyWishList";
import { Home, ListOrdered, Menu } from "lucide-react";
import { FaArrowRight } from "react-icons/fa";
import { useState } from "react";
import { AppContext } from "../../../../../../../../Context/Global_Context";
import { motion, AnimatePresence } from "framer-motion";

const WishList = ({ Categories }) => {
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
    removeFromWishlist,
  } = useContext(AppContext);

  const normalizedWishlist = wishlist
    .map((w) => {
      const product = w.productId;
      if (!product) return null;

      let selectedOption = null;

      if (w.variantId) {
        // Clothing / Grocery (flat variants[])
        if (product.variants?.length) {
          selectedOption = product.variants.find(
            (v) => v._id.toString() === w.variantId.toString(),
          );
        }

        // Footwear (nested structure)
        if (!selectedOption && product.footwearVariants?.length) {
          for (const sizeGroup of product.footwearVariants) {
            const found = sizeGroup.colors?.find(
              (c) => c._id.toString() === w.variantId.toString(),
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
    })
    .filter(Boolean);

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
    <div className="px-1 py-0 max-w-7xl justify-start my-3">
      <h2 className="text-lg font-semibold mb-6 text-start">
        Your WishList - ({wishlist.length})
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-5 ">
        {normalizedWishlist.map((item) => {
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
              0,
          );

          const originalPrice = Number(
            selectedOption?.price ?? item.price ?? item.basePrice ?? 0,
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
              className="flex flex-col  w-full bg-white hover:shadow-sm transition gap-6"
            >
              <div className="flex justify-between items-start place-items-start gap-8 border-b border-gray-300 p-1 sm:p-2 ">
                {/* 🖼 Image */}
                <div className=" flex-shrink-0 rounded-lg  flex flex-col items-center gap-4 justify-center sm:p-1  mx-auto">
                  <div className="image w-30 h-20 sm:w-40  sm:h-30">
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
                    }}
                    className="text-sm sm:text-md text-gray-800 line-clamp-1 sm:line-clamp-2 text-start hover:text-blue-500 cursor-pointer hover:underline"
                  >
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
                  {/* <div className="flex gap-4 font-semibold mt-3">
               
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
                              (v) => v._id.toString() === variantId.toString(),
                            );
                          }
                          if (item.sizes?.length) {
                            selectedVariantObject = item.sizes.find(
                              (v) => v._id.toString() === variantId.toString(),
                            );
                          }
                          // Footwear
                          if (
                            !selectedVariantObject &&
                            item.footwearVariants?.length
                          ) {
                            for (const sizeGroup of item.footwearVariants) {
                              const found = sizeGroup.colors?.find(
                                (c) =>
                                  c._id.toString() === variantId.toString(),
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

 
                    <div
                      onClick={(e) => {
                        e.stopPropagation();

                        removeFromWishlist(
                          item._id.toString(),
                          item.wishlistVariantId || null,
                        );
                      }}
                      className="text-red-500 text-sm sm:text-[1rem] cursor-pointer"
                    >
                      REMOVE
                    </div>
                  </div> */}

                  <div className="flex justify-start gap-5 mt-3 font-semibold w-full">
                    {/* MOVE TO CART */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();

                        const productId = item._id.toString();
                        const variantId = item.wishlistVariantId || null;

                        let selectedVariantObject = null;

                        if (variantId) {
                          if (item.variants?.length) {
                            selectedVariantObject = item.variants.find(
                              (v) => v._id.toString() === variantId.toString(),
                            );
                          }

                          if (!selectedVariantObject && item.sizes?.length) {
                            selectedVariantObject = item.sizes.find(
                              (v) => v._id.toString() === variantId.toString(),
                            );
                          }

                          if (
                            !selectedVariantObject &&
                            item.footwearVariants?.length
                          ) {
                            for (const sizeGroup of item.footwearVariants) {
                              const found = sizeGroup.colors?.find(
                                (c) =>
                                  c._id.toString() === variantId.toString(),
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
                      className=" py-2.5 text-sm font-medium rounded-md
      text-green-600
      active:scale-[0.97]
      transition-all duration-150
     hover:text-green-700"
                    >
                      Move to Cart
                    </button>

                    {/* REMOVE */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromWishlist(
                          item._id.toString(),
                          item.wishlistVariantId || null,
                        );
                      }}
                      className=" py-2.5 text-sm font-medium rounded-md
       text-red-600 
      active:scale-[0.97]
      transition-all duration-150
      hover:text-red-700"
                    >
                      Remove
                    </button>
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

const MyWishList = () => {
  let {
    cart,
    updateQuantity,
    removeFromCart,
    moveToWishlist,
    toggleWishlist,
    isInWishlist,
    fetchWishlist,
    wishlist,
    client,
  } = useContext(AppContext);
  let navigate = useNavigate();
  let { Shop, Items, Categories, setSidebarOpen, lastSegment } =
    useOutletContext();
  const FREE_LIMIT = Shop?.freeDeliveryLimit || 0;
  const DELIVERY_CHARGE = Shop?.deliveryPrice || 0;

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

  // 🚚 Delivery Charge Calculation
  const deliveryCharge =
    !FREE_LIMIT || FREE_LIMIT <= 0
      ? DELIVERY_CHARGE
      : cartTotals.grandTotal >= FREE_LIMIT
        ? 0
        : DELIVERY_CHARGE;

  const finalGrandTotal =
    cartTotals.grandTotal + cartTotals.totalGST + deliveryCharge;

  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  const isMainDomain =
    hostname === "onlineshop4u.in" || hostname === "localhost";
  const productsPath = isMainDomain ? `/${Shop?.shopUsername}` : `/`;

  return (
    <>
      <div
        className="cart_product w-full max-w-7xl mx-auto sm:mb-5 relative z-9
     "
      >
        {/* Cart Items */}
        {wishlist.length > 0 ? (
          <>
            <button
              onClick={() => setSidebarOpen(true)}
              className="sm:hidden bg-white border text-gray-700 border-gray-200 my-1
                      p-2 rounded-sm
                         hover:bg-gray-100 active:scale-95 transition flex place-items-center justify-start gap-2"
            >
              <Menu size={20} /> <span>My {lastSegment}</span>
            </button>
            {/* ================= BREADCRUMB ================= */}
            <nav className="text-[1rem] sm:text-sm text-gray-500 flex  items-center gap-1 sm:w-[80%] w-full sm:py-4 p-1">
              <button
                onClick={() => navigate(productsPath)}
                className="text-gray-800 hover:text-gray-700 transition flex place-items-center justify-start gap-1"
              >
                <Home size={window.innerWidth > 776 ? 15 : 12} />
                Home
              </button>

              <span className="text-gray-400">
                <FaArrowRight />
              </span>
              <button
                onClick={() =>
                  navigate(
                    isMainDomain
                      ? `/${Shop?.shopUsername}/categories`
                      : `/categories`,
                  )
                }
                className="text-gray-800 hover:text-gray-700 transition capitalize"
              >
                Categories
              </button>

              <span className="text-gray-400">
                <FaArrowRight />
              </span>

              <button
                onClick={() =>
                  navigate(
                    isMainDomain
                      ? `/${Shop?.shopUsername}/products`
                      : `/products`,
                  )
                }
                className="text-gray-800 hover:text-gray-700 transition capitalize"
              >
                All Products
              </button>
            </nav>

            <div className="flex justify-start flex-col md:flex-row gap-4 w-full  min-h-[30vh] relative border border-b-gray-300 ">
              <div className="left flex-6 bg-white sm:p-1 sm:pb-4  w-full h-full relative ">
                <WishList Categories={Categories} />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex-1 mb-10 z-9">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gray-400 mt-0 relative"
              >
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="bg-white border text-gray-700 border-gray-200 fixed top-20 left-2
      p-2 rounded-sm
         hover:bg-gray-100 active:scale-95 transition flex place-items-center justify-start gap-2"
                >
                  <Menu size={20} /> <span>My {lastSegment}</span>
                </button>
                <EmptyWishList
                  Shop={Shop}
                  Items={Items}
                  Categories={Categories}
                />
                {/* {wishlist.length > 0 && <WishList Categories={Categories} />} */}
              </motion.div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default MyWishList;
