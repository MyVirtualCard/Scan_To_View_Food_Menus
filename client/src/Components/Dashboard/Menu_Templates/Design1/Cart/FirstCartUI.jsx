import React from "react";
import { IoMdClose } from "react-icons/io";
import { GoTrash } from "react-icons/go";
import { motion,AnimatePresence } from "framer-motion";
import EmptyCart from "./EmptyCart";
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
  Items

}) => {
  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between min-h-[10vh] px-4 py-3 border-b border-gray-300 bg-white">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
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
                {cart.map((item) => {
                  const price = getItemPrice(item);
                  const total = Number(price * item.quantity);

                  return (
                    <motion.div
                      key={`${item._id}-${item.selectedSize?._id || "default"}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex items-start justify-between mb-4 px-2 py-1 bg-white rounded-xl shadow hover:shadow-md transition"
                    >
  {/* Image */}
<div className="w-16 h-16 flex-shrink-0 rounded-full overflow-hidden border border-gray-200 flex items-center justify-center shadow-sm bg-white">
  {item.ImageType === "Upload_Image" && item?.image?.url && (
    <img
      src={item.image.url}
      alt={item.itemName}
      className="w-12 h-12 object-cover rounded-full"
    />
  )}
  {item.ImageType === "Paste_Image_Address" && item?.ImageAddress && (
    <img
      src={item.ImageAddress}
      alt={item.itemName}
      className="w-12 h-12 object-cover rounded-full"
    />
  )}
  {item.ImageType === "Icon_Link" && item?.IconLink && (
    <img
      src={item.IconLink}
      alt={item.itemName}
      className="w-12 h-12 object-cover rounded-full"
    />
  )}
</div>


                      {/* Info */}
                      <div className="flex-1 ml-2">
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
                          {item.categoryName}
                        </p>
                        <p className="font-medium text-[#80AB5E] pt-1">
                          ₹{price} × {item.quantity} = ₹{total}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col items-end">
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            handleRemoveItem(item._id, item.selectedSize);
                          }}
                        >
                          <GoTrash className="text-2xl hover:scale-110 transition text-red-500" />
                        </button>
                        <div className="flex items-center mt-2 bg-[#80AB5E] rounded-xs text-white text-sm overflow-hidden shadow">
                          <button
                            disabled={item.quantity <= 1}
                            onClick={() =>
                              handleQuantityChange(
                                item._id,
                                item.selectedSize,
                                "dec"
                              )
                            }
                            className="px-2 py-1 hover:bg-red-500 disabled:opacity-90"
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
                            className="px-2 py-1 hover:bg-green-700"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Bill Summary */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gray-100 rounded-xl p-4 mt-10 text-sm shadow-inner"
                >
                  <div className="flex justify-between mb-1">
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
              {
              cart.length > 0 && (
                <motion.div
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  className="sticky bottom-0 w-full bg-gradient-to-r from-[#80AB5E] to-green-500 text-white px-5 py-2 flex items-center justify-between rounded-t-xl shadow-lg"
                >
                  <div>
                    <p className="text-sm opacity-90">Total</p>
                    <p className="font-medium text-md">₹{grandTotal.toFixed(2)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAddressInput(true)}
                    className="bg-white text-[#80AB5E] px-4 py-1 rounded-xs font-semibold shadow hover:shadow-md transition"
                  >
                    Proceed →
                  </button>
                </motion.div>
              )}
    </div>
  );
};

export default FirstCartUI;
