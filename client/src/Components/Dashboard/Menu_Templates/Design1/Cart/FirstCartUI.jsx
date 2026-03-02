import React, { useContext } from "react";
import { IoMdClose } from "react-icons/io";
import { GoTrash } from "react-icons/go";
import { motion, AnimatePresence } from "framer-motion";
import EmptyCart from "./EmptyCart";
import { IoArrowForward } from "react-icons/io5";
import { AppContext } from "../../../../../../Context/Global_Context";

const FirstCartUI = ({
  cart,
  setshowBillModal,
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
}) => {
let{updateQuantity,removeFromCart,   getItemQuantity,}=useContext(AppContext);

  const cartTotals = cart.reduce(
    (acc, item) => {
      // Detect correct pricing source
      const baseData =
        item.productType === "Clothing"
          ? item.selectedSize
          : item.productType === "Grocery"
          ? item.selectedVariant || item.selectedSize || item
          : item;

      const basePrice = Number(baseData?.price ?? 0);
      const offerPrice = Number(baseData?.offerPrice ?? basePrice);
      const gstPercent = Number(baseData?.gst ?? 0);
      const gstType = baseData?.gstType || "exclusive";
      const qty = Number(item.quantity ?? 1);

      let gstAmount = 0;
      let totalPrice = 0;

      if (gstType === "exclusive") {
        gstAmount = ((offerPrice * gstPercent) / 100) * qty;
        totalPrice = (offerPrice + (offerPrice * gstPercent) / 100) * qty;
        acc.exclusiveGST += gstAmount;
      } else if (gstType === "inclusive") {
        gstAmount = ((offerPrice * gstPercent) / (100 + gstPercent)) * qty;
        totalPrice = offerPrice * qty;
        acc.inclusiveGST += gstAmount;
      } else {
        totalPrice = offerPrice * qty;
      }

      acc.totalGST += gstAmount;
      acc.subTotal += offerPrice * qty;
      acc.totalItems += qty;
      acc.grandTotal += totalPrice;

      return acc;
    },
    {
      subTotal: 0,
      totalGST: 0,
      grandTotal: 0,
      totalItems: 0,
      inclusiveGST: 0,
      exclusiveGST: 0,
    }
  );
  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between min-h-[10vh] px-4 py-3 bg-white">
        <h2 className="text-lg sm:text-2xl font-semibold text-gray-700">
          Your cart
        </h2>
        <IoMdClose
          onClick={() => setshowBillModal(false)}
          className="cursor-pointer text-gray-500 hover:text-red-500 transition"
          size={22}
        />
      </div>

      {/* Cart Items */}
      <div className="flex-1 py-1">
        <AnimatePresence>
          {cart.length > 0 ? (
            <>
              <div className="header border-b border-gray-300 w-[95%] flex justify-between place-items-center mx-auto">
                <div className="left mb-3">
                  <p className="text-gray-500">Product</p>
                </div>
                <div className="right mb-3">
                  <p className="text-gray-500">Total</p>
                </div>
              </div>
              <>
               {cart.map((item) => {
  // 🧮 Get final price depending on product type
  const price =
    item.productType === "Clothing"
      ? Number(item.selectedSize?.offerPrice ?? item.selectedSize?.price ?? 0)
      : Number(
          item.selectedVariant?.offerPrice ??
            item.selectedVariant?.price ??
            item.selectedSize?.offerPrice ??
            item.selectedSize?.price ??
            item.offerPrice ??
            item.price ??
            0
        );
  const total = Number(price * (item.quantity || 1));
console.log(item)
  return (
    <motion.div
      key={`${item._id}-${item.selectedSize?._id || item.selectedVariant?._id || "default"}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="flex w-full flex-col items-start justify-between mt-4 mb-4 px-2 py-1 bg-white rounded-xl shadow hover:shadow-md transition"
    >
      <div className="row1 w-[100%] flex justify-between place-items-start">
        {/* 🖼️ Product Image */}
        <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border border-gray-300 flex items-center justify-center shadow-sm bg-white">
          {item.ImageType === "Upload_Image" && item?.image?.url && (
            <img
              src={item.image.url}
              alt={item.itemName}
              className="w-full h-full object-cover"
            />
          )}
          {item.ImageType === "Paste_Image_Address" && item?.ImageAddress && (
            <img
              src={item.ImageAddress}
              alt={item.itemName}
              className="w-full h-full object-cover"
            />
          )}
          {item.ImageType === "Icon_Link" && item?.IconLink && (
            <img
              src={item.IconLink}
              alt={item.itemName}
              className="w-15 h-15 object-cover"
            />
          )}
        </div>

        {/* 🏷️ Product Info */}
        <div className="ml-2 flex-1 w-60">
          <h3 className="text-md font-semibold text-gray-800">
            {item.itemName}{" "}
            <span className="text-[#80AB5E]">
              {item.productType === "Clothing" && item.selectedSize
                ? `(${item.selectedSize.size})`
                : item.productType === "Grocery" &&
                  (item.selectedVariant?.label || item.selectedSize?.label)
                ? `(${item.selectedVariant?.label || item.selectedSize?.label})`
                : ""}
            </span>
          </h3>
          <p className="text-xs text-gray-500">{item.productType}</p>

          {/* 🧾 Quantity × Price Display */}
          <p className="font-medium text-gray-500 pt-1">
            {item.productType === "Clothing" && item.selectedSize
              ? `${item.quantity
                } x ₹${
                  item.selectedSize?.offerPrice || item.selectedSize?.price
                }`
              : item.productType === "Grocery" &&
                (item.selectedVariant || item.selectedSize)
              ? `${item.quantity}
                x ₹${
                  item.selectedVariant?.offerPrice ||
                  item.selectedVariant?.price ||
                  item.selectedSize?.offerPrice ||
                  item.selectedSize?.price
                }`
              : `${item?.quantity || ""}${item?.unit || ""} x ₹${price}`}
          </p>
        </div>

        {/* 💰 Total */}
        <div className="total w-20 text-[#616097] justify-end flex">
          <p>Rs.{total}</p>
        </div>
      </div>

{/* ➕➖ Quantity Actions */}
<div className="flex flex-1 w-full justify-between items-center gap-6 my-2">
  <div className="flex items-center border border-gray-400 rounded-full px-2 text-gray-600 text-sm overflow-hidden shadow">
    {/* ➖ Decrease */}
    <button
      disabled={item.quantity <= 1}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();

        const quantity = getItemQuantity(
          item._id,
          item.selectedSize,
          item.selectedVariant
        );

        if (quantity > 1) {
          updateQuantity(
            item._id,
            quantity - 1,
            item.selectedSize,
            item.selectedVariant
          );
        } else {
          removeFromCart(item._id, item.selectedSize, item.selectedVariant);
        }
      }}
      className="px-2 py-1 text-lg disabled:opacity-40"
    >
      −
    </button>

    {/* Quantity Display */}
    <span className="px-2">{item.quantity}</span>

    {/* ➕ Increase */}
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        updateQuantity(
          item._id,
          getItemQuantity(item._id, item.selectedSize, item.selectedVariant) + 1,
          item.selectedSize,
          item.selectedVariant
        );
      }}
      className="px-2 py-1 text-lg"
    >
      +
    </button>
  </div>

  {/* 🗑️ Remove Button */}
  <button
    onClick={(e) => {
      e.preventDefault();
      handleRemoveItem(item._id, item.selectedSize, item.selectedVariant);
    }}
  >
    <GoTrash className="text-lg hover:scale-110 transition text-red-500" />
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
                <div className="estimated w-full flex flex-col justify-center place-items-center">
                  <h4 className="text-lg text-gray-800 font-semibold flex gap-4">
                    Estimated Total{" "}
                    <span className="text-gray-600 text-lg font-medium">
                      Rs.{cartTotals.subTotal}
                    </span>
                  </h4>

                  <p className="text-center text-gray-600 my-3">
                    Taxes,Discounts and Shipping calculated at checkout.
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
              <EmptyCart Items={Items} setshowBillModal={setshowBillModal} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sticky Footer */}
      {cart.length > 0 && (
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
      )}
    </div>
  );
};

export default FirstCartUI;

