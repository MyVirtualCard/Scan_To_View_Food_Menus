import React, { useContext } from "react";
import { IoMdClose } from "react-icons/io";
import { GoTrash } from "react-icons/go";
import { motion, AnimatePresence } from "framer-motion";
import EmptyCart from "./EmptyCart";
import { IoArrowForward } from "react-icons/io5";
import { AppContext } from "../../../../../../../Context/Global_Context";

const FirstCartUI = ({
  cart,
  setCartOpen,
  handleRemoveItem,
  handleQuantityChange,

  getItemPrice,
  totalItems,
  totalAmount,
  offerAmount,
  gstAmount,
  grandTotal,
  Shop,
  setShowAddressInput,
  Items,
  Categories,
}) => {
  let { updateQuantity, removeFromCart, getItemQuantity } =
    useContext(AppContext);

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

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between min-h-[10vh] px-4 py-3 bg-white border-b border-gray-300">
        <h2 className="text-lg sm:text-2xl font-semibold text-gray-700">
          Your cart
        </h2>
        <IoMdClose
          onClick={() => setCartOpen(false)}
          className="cursor-pointer text-gray-500 hover:text-red-500 transition"
          size={22}
        />
      </div>

      {/* Cart Items */}
      <div className="flex-1 py-0">
        <AnimatePresence>
          {cart.length > 0 ? (
            <>
              <>
                {cart.map((item) => {
                  const activeOption = item.selectedOption || null;
                  const imageSourceObject = activeOption || item;

                  let imageSrc = "/placeholder.png";

                  if (imageSourceObject?.ImageType === "Upload_Image") {
                    imageSrc =
                      imageSourceObject?.images?.[0]?.url ||
                      imageSourceObject?.image?.url ||
                      "/placeholder.png";
                  } else if (
                    imageSourceObject?.ImageType === "Paste_Image_Address"
                  ) {
                    imageSrc =
                      imageSourceObject?.ImageAddress?.[0] ||
                      imageSourceObject?.ImageAddress ||
                      "/placeholder.png";
                  } else if (imageSourceObject?.ImageType === "Icon_Link") {
                    imageSrc =
                      imageSourceObject?.IconLink || "/placeholder.png";
                  }

                  const selectedOption = item.selectedOption || null;

                  const price = Number(
                    selectedOption?.offerPrice ??
                      selectedOption?.price ??
                      item.offerPrice ??
                      item.price ??
                      0,
                  );

                  const originalPrice = Number(
                    selectedOption?.price ?? item.price ?? 0,
                  );

                  const total = price * item.quantity;

                  // 🔥 Slice product name (production safe)
                  const productName =
                    item.itemName?.length > 45
                      ? item.itemName.slice(0, 45) + "..."
                      : item.itemName;

                  // 🔥 Variant label builder
                  const variantDetails = [
                    selectedOption?.size,
                    selectedOption?.label,
                    selectedOption?.variantName,
                    selectedOption?.color,
                  ]
                    .filter(Boolean)
                    .join(" • ");

                  const variantData = {
                    Size: selectedOption?.size,
                    Color: selectedOption?.color,
                    Variant:
                      selectedOption?.label || selectedOption?.variantName,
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
                      className="flex flex-col w-full mt-4 mb-4 px-3 py-2 bg-white rounded-xl shadow-sm hover:shadow-md transition"
                    >
                      <div className="flex justify-between items-start gap-3">
                        {/* 🖼 Image */}
                        <div className="w-20 h-20 flex-shrink-0 rounded-lg border border-gray-200 bg-white flex items-center justify-center p-1">
                          <img
                            src={imageSrc}
                            alt={item.itemName}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>

                        {/* 📦 Product Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-md font-semibold text-gray-800 truncate line-clamp-1">
                            {productName}
                          </h3>

                          {formattedVariants.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                              {formattedVariants.map(({ key, value }) => (
                                <span
                                  key={key}
                                  className="text-xs bg-gray-100 text-gray-700 px-0 py-1 rounded-md"
                                >
                                  <span className="font-medium">{key}:</span>{" "}
                                  {value}
                                </span>
                              ))}
                            </div>
                          )}

                          <p className="text-xs text-gray-400 mt-1">
                            {item.productType}
                          </p>

                          {/* 💰 Price display */}
                          <div className="mt-2 flex items-center gap-2">
                            <span className="text-sm font-semibold text-gray-800">
                              ₹{price}
                            </span>

                            {originalPrice > price && (
                              <span className="text-xs text-gray-400 line-through">
                                ₹{originalPrice}
                              </span>
                            )}
                          </div>

                          {/* Quantity x price */}
                          <p className="text-xs text-gray-500 mt-1">
                            {item.quantity} × ₹{price}
                          </p>
                        </div>

                        {/* 🧮 Total */}
                        {/* <div className="text-sm font-semibold text-indigo-600">
                          ₹{total}
                        </div> */}
                      </div>

                      {/* ➕➖ Quantity Controls */}
                      <div className="flex justify-between items-center mt-3">
                        <div className="flex items-center border border-gray-300 rounded-full px-3 py-1 text-sm">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item._id,
                                item.quantity - 1,
                                selectedOption,
                              )
                            }
                            className="px-2 text-lg"
                          >
                            −
                          </button>

                          <span className="px-3">{item.quantity}</span>

                          <button
                            onClick={() =>
                              updateQuantity(
                                item._id,
                                item.quantity + 1,
                                selectedOption,
                              )
                            }
                            className="px-2 text-lg"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() =>
                            removeFromCart(item._id, selectedOption)
                          }
                          className="text-red-500 hover:scale-110 transition"
                        >
                          <GoTrash />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </>

              {/* Bill Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-100 rounded-xl p-2 mt-2 text-sm shadow-inner"
              >
                <div className="estimated w-full flex flex-col justify-center place-items-center px-3">
                  <div className="flex justify-between w-full py-4  border-y border-gray-300 ">
                    <h4 className="text-lg text-gray-800 font-semibold flex gap-4">
                      Estimated Total{" "}
                    </h4>
                    <h4 className="text-lg text-gray-800 font-semibold flex gap-4">
                      ₹{cartTotals.subTotal.toFixed(2)}
                    </h4>
                  </div>

                  {cartTotals.totalSavings > 0 && (
                    <div className="flex justify-between w-full  py-4 ">
                      <h4 className="text-lg text-gray-700 italic flex gap-4">
                        You Saved{" "}
                      </h4>
                      <h4 className="text-lg text-gray-700 italic  flex gap-4">
                        <span>₹{cartTotals.totalSavings.toFixed(2)}</span>
                      </h4>
                    </div>
                  )}

                  <p className="text-center text-gray-600 my-3">
                    Shipping, taxes, and discounts will be calculated at
                    checkout.
                  </p>
                </div>
              </motion.div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-gray-400 mt-0"
            >
              <EmptyCart
                Items={Items}
                setCartOpen={setCartOpen}
                Categories={Categories}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sticky Footer */}
      {/* {cart.length > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="sticky bottom-0 w-[90%] bg-white text-white px-5 py-2 flex items-center justify-center rounded-t-xl shadow-lg mx-auto"
        >
          <button
            type="button"
            onClick={() => setShowAddressInput(true)}
            className="group w-full h-full px-4 py-3 font-semibold  
             bg-gradient-to-r from-[#4f6dc0] to-[#435ea8]
             hover:from-[#405f99] hover:to-[#4466c4] 
             rounded-sm flex justify-center items-center gap-4"
          >
            Proceed Check out
            <IoArrowForward className="text-2xl transform transition-transform duration-300 group-hover:translate-x-2" />
          </button>
        </motion.div>
      )} */}
      {/* 🛒 Sticky Checkout Bar */}
      {cart.length > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="sticky bottom-0 w-full bg-white border-t border-gray-200 shadow-lg px-2 sm:px-4 py-3"
        >
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
            {/* 💰 Total Section */}
            <div className="flex flex-col">
              <span className="text-xs text-gray-500">Total Payable</span>
              <span className="text-sm sm:text-lg font-bold text-gray-900">
                ₹{cartTotals.subTotal.toFixed(2)}
              </span>

              {cartTotals.totalSavings > 0 && (
                <span className="text-xs text-green-700">
                  You saved ₹{cartTotals.totalSavings.toFixed(2)}
                </span>
              )}
            </div>

            {/* 🚀 CTA */}
            <button
              type="button"
              onClick={() => setShowAddressInput(true)}
              disabled={cartTotals.totalItems === 0}
              className="group flex items-center justify-center gap-1 sm:gap-3
          bg-indigo-600 hover:bg-indigo-700
          disabled:bg-gray-300 disabled:cursor-not-allowed
          text-white font-semibold
          px-3 sm:px-6 py-3 rounded-sm
          transition-all duration-300 text-[0.8rem] sm:text-sm"
            >
              Proceed to Checkout
              <IoArrowForward className="text-xl transform transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default FirstCartUI;
