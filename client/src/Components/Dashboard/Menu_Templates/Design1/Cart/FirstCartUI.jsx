import React from "react";
import { IoMdClose } from "react-icons/io";
import { GoTrash } from "react-icons/go";
import { motion, AnimatePresence } from "framer-motion";
import EmptyCart from "./EmptyCart";
import { IoArrowForward } from "react-icons/io5";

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
                  const price = getItemPrice(item);
                  const total = Number(price * item.quantity);

                  return (
                    <motion.div
                      key={`${item._id}-${item.selectedSize?._id || "default"}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex w-full flex-col items-start justify-between mt-4 mb-4 px-2 py-1 bg-white rounded-xl shadow hover:shadow-md transition"
                    >
                      <div className="row1 w-[100%] flex justify-between place-items-start">
                        {/* Image */}
                        <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border border-gray-300 flex items-center justify-center shadow-sm bg-green-500">
                          {item.ImageType === "Upload_Image" &&
                            item?.image?.url && (
                              <img
                                src={item.image.url}
                                alt={item.itemName}
                                className="w-full h-full object-cover "
                              />
                            )}
                          {item.ImageType === "Paste_Image_Address" &&
                            item?.ImageAddress && (
                              <img
                                src={item.ImageAddress}
                                alt={item.itemName}
                                className="w-full h-full object-cover "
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
                        {/* Info */}
                        <div className="ml-2 flex-1 w-60">
                          <h3 className="text-md font-semibold text-gray-800">
                            {item.itemName}{" "}
                            <span className="text-[#80AB5E]">
                              {item.productType === "Clothing" &&
                              item.selectedSize
                                ? `(${item.selectedSize.size})`
                                : ""}
                            </span>
                          </h3>
                          <p className="text-xs text-gray-500">
                            {item.productType}
                          </p>
                          <p className="font-medium text-gray-500  pt-1">
                            {item?.quantity}
                            {item?.unit} x {price}
                          </p>
                        </div>

                        <div className="total w-20 text-[#616097] justify-end flex">
                          <p>Rs.{total}</p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-1 w-full justify-between place-items-center gap-6 my-2">
                        <div className="flex items-center  border border-gray-400 rounded-full px-2 text-gray-600 text-sm overflow-hidden shadow">
                          <button
                            disabled={item.quantity <= 1}
                            onClick={() =>
                              handleQuantityChange(
                                item._id,
                                item.selectedSize,
                                "dec"
                              )
                            }
                            className="px-2 py-1 text-lg  disabled:opacity-40"
                          >
                            −
                          </button>
                          <span className="px-2">{item.quantity}</span>
                          <button
                            onClick={() =>
                              handleQuantityChange(
                                item._id,
                                item.selectedSize,
                                "inc"
                              )
                            }
                            className="px-2 py-1 text-lg"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            handleRemoveItem(item._id, item.selectedSize);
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
                {/* <div className="flex justify-between mb-1">
                  <span>Items ({totalItems})</span>
                  <span>₹{totalAmount + offerAmount}</span>
                </div>
                <div className="flex justify-between text-red-500 mb-1">
                  <span>Discount</span>
                  <span>-₹{offerAmount}</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span>Sub-Total</span>
                  <span>₹{totalAmount}</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span>GST ({Shop?.gst}%)</span>
                  <span>₹{gstAmount.toFixed(2)}</span>
                </div>
                <div className="border-t border-dashed mt-2 pt-2 flex justify-between font-bold text-gray-800">
                  <span>Grand Total</span>
                  <span className="text-green-700">
                    ₹{grandTotal.toFixed(2)}
                  </span>
                </div> */}

                <div className="estimated w-full flex flex-col justify-center place-items-center">
                  <h4 className="text-lg text-gray-800 font-semibold flex gap-4">
                    Estimated Total{" "}
                    <span className="text-gray-600 text-lg font-medium">
                      Rs. {totalAmount + offerAmount}{" "}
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
