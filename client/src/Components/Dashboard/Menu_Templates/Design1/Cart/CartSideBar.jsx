// import React, { useContext, useState, useEffect, useRef } from "react";
// import { IoMdClose } from "react-icons/io";
// import { FcFullTrash } from "react-icons/fc";
// import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
// import { FaArrowLeft } from "react-icons/fa6";
// import { PiContactlessPayment } from "react-icons/pi";
// import { FaHistory } from "react-icons/fa";
// import { IoReceiptSharp } from "react-icons/io5";
// import { BsPrinterFill } from "react-icons/bs";
// import { FiDownload } from "react-icons/fi";

// import { AppContext } from "../../../../../../Context/Global_Context";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import moment from "moment";
// import toast from "react-hot-toast";
// import axios from "axios";
// import html2canvas from "html2canvas";
// import html2pdf from "html2pdf.js";

// import Receipt from "./Receipt";

// const CartSideBar = ({
//   setshowBillModal,
//   setShowAddressInput,
//   showAddressInput,
//   Shop,
//   RecentOrder,
//   setRecentOrder,
//   setOpenCart,
// }) => {
//   const {
//     cart,
//     setCart,
//     totalItems,
//     totalAmount,
//     removeFromCart,
//     offerAmount,
//     backendUrl,
//     setInvoiceData,
//   } = useContext(AppContext);

//   const billRef = useRef();
//   const GST_RATE = Number(Shop?.gst || 0);
//   const gstAmount = (GST_RATE / 100) * totalAmount;
//   const grandTotal = Math.floor(totalAmount + gstAmount);

//   const [orderId, setOrderId] = useState();
//   const [orderMethod, setOrderMethod] = useState(null);
//   const [recentOrderToggle, setRecentOrderToggle] = useState(false);
//   const [isDownloading, setIsDownloading] = useState(false);

//   // ✅ Generate OrderId
//   const generateOrderId = () => {
//     const timestamp = Date.now();
//     const random = Math.floor(Math.random() * 1000);
//     setOrderId(`${timestamp}-${random}`);
//   };

//   useEffect(() => {
//     generateOrderId();
//     if (RecentOrder?.orderId) fetchRecentOrder();
//   }, []);

//   const fetchRecentOrder = async () => {
//     const res = await axios.get(
//       `${backendUrl}/api/orders/${RecentOrder?.orderId}`
//     );
//     setRecentOrder(res?.data?.data);
//   };

//   // ✅ Formik Setup
//   const formik = useFormik({
//     initialValues: { fullname: "", mobilenumber: "", address: "" },
//     validationSchema: Yup.object({
//       fullname: Yup.string().required("FullName is required!"),
//       mobilenumber: Yup.string()
//         .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit number!")
//         .required("Phone is required"),
//       address: Yup.string().required("Address is required!"),
//     }),
//     onSubmit: () => {},
//   });

// // ✅ Handle Quantity Change (now respects selectedSize)
// const handleQuantityChange = (id, selectedSize, action) => {
//   const updated = cart.map((item) => {
//     if (
//       item._id === id &&
//       (item.productType === "Clothing"
//         ? item.selectedSize === selectedSize
//         : true)
//     ) {
//       const newQty = action === "inc" ? item.quantity + 1 : item.quantity - 1;
//       return { ...item, quantity: Math.max(newQty, 1) };
//     }
//     return item;
//   });
//   setCart(updated);
// };

// // ✅ Remove Item (now respects selectedSize)
// const handleRemoveItem = (id, selectedSize) => {
//   setCart((prev) =>
//     prev.filter(
//       (i) =>
//         !(
//           i._id === id &&
//           (i.productType === "Clothing"
//             ? i.selectedSize === selectedSize
//             : true)
//         )
//     )
//   );
// };

//   // ✅ Place Order (WhatsApp)
//   const handleOrderFood = async () => {
//     formik.handleSubmit();
//     const orderData = {
//       orderId,
//       fullname: formik.values.fullname,
//       address: formik.values.address,
//       mobilenumber: formik.values.mobilenumber,
//       orderMethod,
//       shopUsername: Shop?.shopUsername,
//       items: [cart],
//       paymentType: "CASH",
//       price: totalAmount + offerAmount,
//       discount: offerAmount,
//       subTotal: totalAmount,
//       tax: { gst: gstAmount, cgst: gstAmount / 2, sgst: gstAmount / 2 },
//       totalAmount: grandTotal,
//       logo: Shop?.logo?.url,
//       date: moment().format("DD MMM YYYY"),
//       time: moment().format("h:mm a"),
//     };

//     try {
//       const res = await fetch(`${backendUrl}/api/orders/send-to-owner`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(orderData),
//       });
//       const result = await res.json();

//       if (result.success) {
//         setInvoiceData(orderData);
//         setOpenCart(false);
//         setShowAddressInput(false);
//         setshowBillModal(true);
//         setRecentOrder(orderData);
//         localStorage.setItem("recentOrder", JSON.stringify(orderData));
//         const history = JSON.parse(localStorage.getItem("orderHistory")) || [];
//         history.push(orderData);
//         localStorage.setItem("orderHistory", JSON.stringify(history));
//         setCart([]);
//         toast.success("Order Placed!");

//         setTimeout(() => {
//           window.open(
//             `https://wa.me/+91${Shop?.phone}?text=Order%20${orderId}`,
//             "_blank"
//           );
//         }, 2000);
//       }
//     } catch (error) {
//       console.error("Order error:", error);
//       toast.error("Failed to send order");
//     }
//   };

//   // ✅ Download PDF
//   const handleDownloadPDF = () => {
//     if (!billRef.current) return;
//     setIsDownloading(true);
//     const toastId = toast.loading("Generating PDF...");

//     setTimeout(() => {
//       const element = document.getElementById("print-section");
//       html2pdf()
//         .set({
//           filename: `${RecentOrder?.fullname || "Invoice"}-${
//             RecentOrder?.orderId || orderId
//           }.pdf`,
//           html2canvas: { scale: 10, useCORS: true },
//           jsPDF: { unit: "mm", format: [80, 200], orientation: "portrait" },
//         })
//         .from(element)
//         .save();

//       toast.dismiss(toastId);
//       toast.success("Download successful!", { id: toastId });
//       setIsDownloading(false);
//     }, 500);
//   };

//   // ✅ Print
//   const handlePrint = (thermal = false) => {
//     const content = document.getElementById("print-section");
//     if (!content) return toast.error("Nothing to print!");
//     const win = window.open("", "_blank", "width=400,height=600");

//     win.document.write(`
//       <html>
//         <head>
//           <title>Receipt</title>
//           <style>
//             body { font-family: 'Courier New', monospace; font-size: 11px; margin:0; padding:10px; width:${
//               thermal ? "58mm" : "100%"
//             }; }
//             .line { border-top: 1px dashed black; margin: 5px 0; }
//           </style>
//         </head>
//         <body onload="window.print(); window.close();">
//           ${content.innerHTML}
//         </body>
//       </html>
//     `);
//     win.document.close();
//   };

//   return (
//     <div className="w-full h-full flex flex-col bg-white">
//       {/* Header */}
//       <div className="flex items-center justify-between px-4 py-3 border-b">
//         <h4 className="font-semibold text-lg">My Cart</h4>
//         <div className="flex gap-4 items-center">
//           <FaHistory
//             onClick={() => setRecentOrderToggle(true)}
//             className="cursor-pointer text-gray-600"
//           />
//           <IoMdClose
//             onClick={() => setshowBillModal(false)}
//             className="cursor-pointer text-gray-600"
//           />
//         </div>
//       </div>

//       {/* Cart Items */}
//       {!showAddressInput && !recentOrderToggle && (
//         <div className="flex-1 overflow-y-auto p-4">
//           {cart.length > 0 ? (
//             <>
//               {cart.map((item, i) => (
//                 <div
//                   key={i}
//                   className="flex items-center justify-between mb-3 p-2 bg-gray-50 rounded-md shadow-sm"
//                 >
//                   {/* Item Image */}
//                   <div className="w-12 h-12 flex-shrink-0">
//                     {item.ImageType === "Upload_Image" && item?.image?.url && (
//                       <img
//                         src={item.image.url}
//                         className="w-full h-full object-cover rounded-full"
//                       />
//                     )}
//                     {item.ImageType === "Paste_Image_Address" &&
//                       item?.ImageAddress && (
//                         <img
//                           src={item.ImageAddress}
//                           className="w-full h-full object-cover rounded-full"
//                         />
//                       )}
//                     {item.ImageType === "Icon_Link" && item?.IconLink && (
//                       <img
//                         src={item.IconLink}
//                         className="w-full h-full object-cover rounded-full"
//                       />
//                     )}
//                   </div>
//                   {/* Info */}
//                   <div className="flex-1 ml-3">
//                      <h3 className="text-sm font-semibold">
//     {item.itemName}{" "}
//     {item.productType === "Clothing" && item.selectedSize
//       ? `(${item.selectedSize})`
//       : ""}
//   </h3>
//   <p className="text-xs text-gray-500">{item.categoryName}</p>
//   <p className="font-semibold">
//     ₹{item.finalPrice * item.quantity}
//   </p>
//                   </div>
//                   {/* Actions */}
//                   <div className="flex flex-col items-end">
//                     <button
//                       onClick={(e) => {
//                         removeFromCart(item._id),
//                           e.preventDefault(),
//                           e.stopPropagation();
//                       }}
//                     >
//                       <FcFullTrash className="text-2xl" />
//                     </button>
//                     <div className="flex items-center mt-1 bg-green-600 rounded text-white">
//                       <button
//                         disabled={item.quantity <= 1}
//                         onClick={(e) =>{
//                           handleQuantityChange(item.itemName, "dec"),
//                               e.preventDefault(),
//                           e.stopPropagation();
//                         }
//                         }
//                         className="px-2"
//                       >
//                         −
//                       </button>
//                       <span className="px-2">{item.quantity}</span>
//                       <button
//                         onClick={(e) =>
//                         {
//                           handleQuantityChange(item.itemName, "inc"),
//                               e.preventDefault(),
//                           e.stopPropagation();

//                         }
//                         }
//                         className="px-2"
//                       >
//                         +
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}

//               {/* Bill Summary */}
//               <div className="bg-gray-100 rounded p-3 mt-4 text-sm">
//                 <div className="flex justify-between">
//                   <span>Items ({totalItems})</span>
//                   <span>₹{totalAmount + offerAmount}</span>
//                 </div>
//                 <div className="flex justify-between text-red-500">
//                   <span>Discount</span>
//                   <span>-₹{offerAmount}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>Sub-Total</span>
//                   <span>₹{totalAmount}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>GST ({Shop?.gst}%)</span>
//                   <span>₹{Math.floor(gstAmount)}</span>
//                 </div>
//                 <div className="border-t border-dashed mt-2 pt-2 flex justify-between font-bold">
//                   <span>Grand Total</span>
//                   <span>₹{grandTotal}</span>
//                 </div>
//               </div>
//             </>
//           ) : (
//             <p className="text-center text-gray-400">Your cart is empty!</p>
//           )}
//         </div>
//       )}

//       {/* Sticky Footer */}
//       {!showAddressInput && cart.length > 0 && (
//         <div className="fixed bottom-0 w-full bg-green-600 text-white px-4 py-3 flex items-center justify-between">
//           <div>
//             <p className="font-semibold">₹{grandTotal}</p>
//             <p className="text-xs">Total</p>
//           </div>
//           <button
//           type="button"
//             onClick={() => setShowAddressInput(true)}
//             className="bg-white text-green-600 px-5 py-2 rounded-md font-semibold"
//           >
//             Proceed →
//           </button>
//         </div>
//       )}

//       {/* Address + Order Method */}
//       {showAddressInput && (
//         <div className="p-4">
//           <div className="flex items-center gap-3 mb-4">
//             <FaArrowLeft
//               onClick={() => setShowAddressInput(false)}
//               className="cursor-pointer"
//             />
//             <h4 className="font-semibold">Enter Details</h4>
//           </div>
//           <div className="flex gap-2 mb-4">
//             <button
//               onClick={() => setOrderMethod("WhatsApp")}
//               className={`px-4 py-2 border rounded flex items-center gap-2 ${
//                 orderMethod === "WhatsApp"
//                   ? "bg-green-600 text-white"
//                   : "border-gray-400"
//               }`}
//             >
//               <FaWhatsapp /> WhatsApp
//             </button>
//             <button
//               disabled
//               className="px-4 py-2 border rounded flex items-center gap-2 opacity-50 cursor-not-allowed"
//             >
//               <PiContactlessPayment /> UPI
//             </button>
//             <button
//               disabled
//               className="px-4 py-2 border rounded flex items-center gap-2 opacity-50 cursor-not-allowed"
//             >
//               <FaEnvelope /> Email
//             </button>
//           </div>

//           {orderMethod === "WhatsApp" && (
//             <form className="space-y-3">
//               <input
//                 type="text"
//                 name="fullname"
//                 placeholder="Full Name"
//                 className="w-full border rounded p-2"
//                 value={formik.values.fullname}
//                 onChange={formik.handleChange}
//               />
//               {formik.errors.fullname && (
//                 <small className="text-red-500">{formik.errors.fullname}</small>
//               )}

//               <input
//                 type="text"
//                 name="mobilenumber"
//                 placeholder="Mobile Number"
//                 className="w-full border rounded p-2"
//                 value={formik.values.mobilenumber}
//                 onChange={formik.handleChange}
//               />
//               {formik.errors.mobilenumber && (
//                 <small className="text-red-500">
//                   {formik.errors.mobilenumber}
//                 </small>
//               )}

//               <textarea
//                 name="address"
//                 placeholder="Delivery Address"
//                 className="w-full border rounded p-2"
//                 value={formik.values.address}
//                 onChange={formik.handleChange}
//               ></textarea>
//               {formik.errors.address && (
//                 <small className="text-red-500">{formik.errors.address}</small>
//               )}
//             </form>
//           )}

//           <div className="fixed bottom-0 w-full bg-green-600 text-white px-4 py-3 flex items-center justify-between">
//             <div>
//               <p className="font-semibold">₹{grandTotal}</p>
//               <p className="text-xs">Total</p>
//             </div>
//             <button
//               disabled={!orderMethod}
//               onClick={handleOrderFood}
//               className="bg-white text-green-600 px-5 py-2 rounded-md font-semibold"
//             >
//               {orderMethod === "UPI" ? "Proceed to Pay" : "Send Order"} →
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Recent Order */}
//       {recentOrderToggle && RecentOrder && (
//         <div className="p-4">
//           <Receipt ref={billRef} Shop={Shop} RecentOrder={RecentOrder} />
//           <div className="flex justify-around mt-4">
//             <div
//               onClick={handleDownloadPDF}
//               className="cursor-pointer text-blue-600 flex flex-col items-center"
//             >
//               <FiDownload className="text-3xl" />
//               <small>{isDownloading ? "Downloading..." : "Download PDF"}</small>
//             </div>
//             <div
//               onClick={() => handlePrint(true)}
//               className="cursor-pointer text-gray-600 flex flex-col items-center"
//             >
//               <IoReceiptSharp className="text-3xl" />
//               <small>Thermal Print</small>
//             </div>
//             <div
//               onClick={() => handlePrint(false)}
//               className="cursor-pointer text-red-500 flex flex-col items-center"
//             >
//               <BsPrinterFill className="text-3xl" />
//               <small>Normal Print</small>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CartSideBar;

//.......................................................
import React, { useContext } from "react";
import { IoMdClose } from "react-icons/io";
import { FcFullTrash } from "react-icons/fc";
import { FaArrowLeft, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { PiContactlessPayment } from "react-icons/pi";
import { AppContext } from "../../../../../../Context/Global_Context";
import { motion, AnimatePresence } from "framer-motion";
import { GoTrash } from "react-icons/go";

import { useNavigate } from "react-router-dom";
import EmptyCart from "./EmptyCart";
import { Trash } from "lucide-react";
const CartSideBar = ({
  Shop,
  setShowAddressInput,
  showAddressInput,
  setshowBillModal,
  Items
}) => {
  let navigate = useNavigate();
  const { cart, setCart, totalItems, totalAmount, offerAmount } =
    useContext(AppContext);

  const GST_RATE = Number(Shop?.gst || 0);
  const gstAmount = Number((GST_RATE / 100) * totalAmount);
  const grandTotal = Number(totalAmount + gstAmount);

  // ✅ Update quantity
  const handleQuantityChange = (id, selectedSize, action) => {
    setCart((prev) =>
      prev.map((item) => {
        if (
          item._id === id &&
          (item.productType === "Clothing"
            ? item.selectedSize?._id === selectedSize?._id
            : true)
        ) {
          const newQty =
            action === "inc" ? item.quantity + 1 : item.quantity - 1;
          return { ...item, quantity: Math.max(newQty, 1) };
        }
        return item;
      })
    );
  };

  // ✅ Remove item
  const handleRemoveItem = (id, selectedSize) => {
    setCart((prev) =>
      prev.filter(
        (i) =>
          !(
            i._id === id &&
            (i.productType === "Clothing"
              ? i.selectedSize?._id === selectedSize?._id
              : true)
          )
      )
    );
  };

  // ✅ Get item price
  const getItemPrice = (item) => {
    if (item.finalPrice) return Number(item.finalPrice);
    if (item.productType === "Clothing" && item.selectedSize) {
      const sizeData = item.sizes?.find(
        (s) => s.size === item.selectedSize?.size
      );
      if (sizeData) return Number(sizeData.offerPrice ?? sizeData.price);
    }
    return Number(item.offerPrice ?? item.price ?? 0);
  };

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-b from-white to-gray-50  rounded-xl shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between px-1 py-4 border-b border-gray-300 bg-white rounded-t-xl">
        <h4 className="font-semibold text-lg text-gray-800">🛒 My Cart</h4>
        <IoMdClose
          onClick={() => setshowBillModal(false)}
          className="cursor-pointer text-gray-500 hover:text-red-500 transition"
          size={22}
        />
      </div>
    {/* Cart Items */}
      {!showAddressInput && (
        <div className="flex-1 overflow-y-auto py-2">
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
                      <div className="w-20 h-20 flex-shrink-0 rounded-xs overflow-hidden border border-gray-200">
                        {item.ImageType === "Upload_Image" && item?.image?.url && (
                          <img
                            src={item.image.url}
                            className="w-full h-full object-cover"
                            alt={item.itemName}
                          />
                        )}
                        {item.ImageType === "Paste_Image_Address" && item?.ImageAddress && (
                          <img
                            src={item.ImageAddress}
                            className="w-full h-full object-cover"
                            alt={item.itemName}
                          />
                        )}
                        {item.ImageType === "Icon_Link" && item?.IconLink && (
                          <img
                            src={item.IconLink}
                            className="w-full h-full object-cover"
                            alt={item.itemName}
                          />
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 ml-2">
                        <h3 className="text-md font-semibold text-gray-800">
                          {item.itemName}{" "}
                          <span className="text-[#80AB5E]">
  {item.productType === "Clothing" && item.selectedSize
                            ? `(${item.selectedSize.size})`
                            : ""}
                          </span>
                        
                        </h3>
                        <p className="text-xs text-gray-500">{item.categoryName}</p>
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
                              handleQuantityChange(item._id, item.selectedSize, "dec")
                            }
                            className="px-2 py-1 hover:bg-red-500 disabled:opacity-90"
                          >
                            −
                          </button>
                          <span className="px-2">{item.quantity}</span>
                          <button
                            onClick={() =>
                              handleQuantityChange(item._id, item.selectedSize, "inc")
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
                    <span className="text-green-700">₹{grandTotal.toFixed(2)}</span>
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
      )}

      {/* Sticky Footer */}
      {!showAddressInput && cart.length > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="sticky bottom-0 w-full bg-gradient-to-r from-green-600 to-green-700 text-white px-5 py-2 flex items-center justify-between rounded-t-xl shadow-lg"
        >
          <div>
          
            <p className="text-sm opacity-90">Total</p>
              <p className="font-medium text-md">₹{grandTotal.toFixed(2)}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddressInput(true)}
            className="bg-white text-green-700 px-4 py-1 rounded-xs font-semibold shadow hover:shadow-md transition"
          >
            Proceed →
          </button>
        </motion.div>
      )}

      {/* Address + Order Method */}
      {showAddressInput && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5"
        >
          <div className="flex items-center gap-3 mb-5">
            <FaArrowLeft
              onClick={() => setShowAddressInput(false)}
              className="cursor-pointer text-gray-600 hover:text-green-700 transition"
            />
            <h4 className="font-semibold text-lg text-gray-800">
              Enter Details
            </h4>
          </div>

          <div className="flex gap-3 mb-4">
            <button className="flex-1 px-4 py-3 rounded-lg flex items-center justify-center gap-2 bg-green-600 text-white shadow hover:bg-green-700 transition">
              <FaWhatsapp /> WhatsApp
            </button>
            <button
              disabled
              className="flex-1 px-4 py-3 rounded-lg flex items-center justify-center gap-2 bg-gray-200 text-gray-500 cursor-not-allowed"
            >
              <PiContactlessPayment /> UPI
            </button>
            <button
              disabled
              className="flex-1 px-4 py-3 rounded-lg flex items-center justify-center gap-2 bg-gray-200 text-gray-500 cursor-not-allowed"
            >
              <FaEnvelope /> Email
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default CartSideBar;
