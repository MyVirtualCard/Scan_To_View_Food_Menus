import React, { useContext, useState, useEffect, useRef } from "react";
import "./CartSideBar.scss";
import { IoMdClose } from "react-icons/io";
import { AppContext } from "../../../../../Context/Global_Context";
import { FcFullTrash } from "react-icons/fc";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa6";
import { PiContactlessPayment } from "react-icons/pi";
import { useFormik } from "formik";
import * as Yup from "yup";
import moment from "moment";
import toast from "react-hot-toast";
import { FaHistory } from "react-icons/fa";
import axios from "axios";
import html2canvas from "html2canvas";
import html2pdf from "html2pdf.js"; // for optional PDF export
import Receipt from "./Receipt";
import { FiDownload } from "react-icons/fi";

import { IoReceiptSharp } from "react-icons/io5";
import { BsPrinterFill } from "react-icons/bs";
const CartSideBar = ({
  setshowBillModal,
  showAddressInput,
  setShowAddressInput,
  Shop,
  showModal,
  setshowModal,
  RecentOrder,
  OrderHistory,
  setRecentOrder,
  handlePlaceOrder,
  setOpenCart,
}) => {
  const {
    cart,
    setCart,
    totalItems,
    totalAmount,
    removeFromCart,
    totalPrice,
    offerAmount,
    backendUrl,
    InvoiceData,
    addToCart,
    setInvoiceData,
  } = useContext(AppContext);
  const billRef = useRef();
  const [orderMethod, setOrderMethod] = useState(null);
  let [recentOrderToggle, setRecentOrderToggle] = useState(false);
  const GST_RATE = Number(Shop?.gst || 0); // 5% GST
  const gstAmount = (GST_RATE / 100) * totalAmount;
  const grandTotal = Math.floor(totalAmount + gstAmount);

  const handleQuantityChange = (itemName, action) => {
    const updatedItems = cart.map((item) => {
      if (item.itemName === itemName) {
        const newQty = action === "inc" ? item.quantity + 1 : item.quantity - 1;
        return { ...item, quantity: Math.max(newQty, 1) }; // Prevent going below 1
      }
      return item;
    });
    setCart(updatedItems);
  };

  let [OrderId, setOrderId] = useState();
  
  const formik = useFormik({
    initialValues: {
      fullname: "",
      mobilenumber: "",
      address: "",
    },
    validationSchema: Yup.object({
      fullname: Yup.string().required("FullName is required!"),
      mobilenumber: Yup.string()
        .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number!")
        .required("Phone is required"),
      address: Yup.string().required("Address is required!"),
    }),
    onSubmit: async () => {},
  });
  const generateOrderId = () => {
    const timestamp = Date.now(); // e.g., 1721212123132
    const random = Math.floor(Math.random() * 1000); // e.g., 739
    setOrderId(timestamp + "-" + random);
    return `${timestamp}-${random}`;
  };

  const generateWhatsAppBill = () => {
    if (!RecentOrder?.items[0] || RecentOrder?.items[0].length === 0) return "";

    let table = "-------------------------------\n";
    table += "Sn Item           Qty Rate Total\n";
    table += "-------------------------------\n";

   cart.forEach((item, index) => {
      const sn = `${index + 1}.`.padEnd(3);
      const name = (item.itemName || "").slice(0, 13).padEnd(14); // keep short & fixed width
      const qty = String(item.quantity).padEnd(4);
      const rate = String(Math.floor(item.price)).padEnd(5);
      const total = String(Math.floor(item.price * item.quantity)).padEnd(5);

      table += `${sn} ${name} ${qty}${rate}${total}\n`;
    });

    table += "-------------------------------\n";

    return table;
  };
  const customerPhone = `+91${Shop?.phone}`; // Use 91 before number for India

  const billMessage = encodeURIComponent(`
🍎 ${Shop?.shopName} 
${Shop?.addressLine1}

CASH/BILL

Name: ${formik.values.fullname}  
Ph: ${formik.values.mobilenumber}  
Date: ${moment().format("DD MMM YYYY")}   Time: ${moment().format("h:mm a")}  
ORD ID: ${OrderId}
${generateWhatsAppBill()}

Payment via: CASH

Price ({${RecentOrder?.items[0]?.length}-Item): ₹${totalAmount + offerAmount} 
Discount      : ₹-${offerAmount} 
Sub Total     : ₹${totalAmount}
GST           : ₹${Math.floor(gstAmount)}
 - CGST        ₹${gstAmount/2}
 - SGST        ₹${gstAmount/2}

Total Amount  : ₹${grandTotal}
-------------------------------
*${numberToWords(grandTotal)}*

🙏 Thank you for your visit!  
🧾 This software is designed by zapdine.com`);


  function numberToWords(num) {
    const a = [
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fourteen",
      "Fifteen",
      "Sixteen",
      "Seventeen",
      "Eighteen",
      "Nineteen",
    ];
    const b = [
      "",
      "",
      "Twenty",
      "Thirty",
      "Forty",
      "Fifty",
      "Sixty",
      "Seventy",
      "Eighty",
      "Ninety",
    ];

    const convert = (n) => {
      if (n < 20) return a[n];
      if (n < 100)
        return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
      if (n < 1000)
        return (
          a[Math.floor(n / 100)] +
          " Hundred" +
          (n % 100 ? " " + convert(n % 100) : "")
        );
      if (n < 100000)
        return (
          convert(Math.floor(n / 1000)) +
          " Thousand" +
          (n % 1000 ? " " + convert(n % 1000) : "")
        );
      if (n < 10000000)
        return (
          convert(Math.floor(n / 100000)) +
          " Lakh" +
          (n % 100000 ? " " + convert(n % 100000) : "")
        );
      return (
        convert(Math.floor(n / 10000000)) +
        " Crore" +
        (n % 10000000 ? " " + convert(n % 10000000) : "")
      );
    };

    return convert(num) + " " + "Rupees" + " Only!";
  }
  const orderData = {
    orderId: OrderId,
    fullname: formik.values.fullname,
    address: formik.values.address,
    mobilenumber: formik.values.mobilenumber,
    orderMethod: orderMethod,
    shopUsername: Shop?.shopUsername,
    items: [cart],
    paymentType: "CASH",
    price: totalAmount + offerAmount,
    discount: offerAmount,
    subTotal: totalAmount,

    tax: {
      gst: gstAmount,
      cgst: gstAmount / 2,
      sgst: gstAmount / 2,
    },
    totalAmount: grandTotal,
    logo: Shop?.logo?.url,
    amountInWords: numberToWords(grandTotal),
    date: moment().format("DD MMM YYYY"),
    time: moment().format("h:mm a"),
  };

  //Order Food
  const handleOrderFood = async () => {
    formik.handleSubmit();
    try {
      const response = await fetch(`${backendUrl}/api/orders/send-to-owner`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData), // Replace with actual order
      });
      const result = await response.json();
      if (result.success) {
        setInvoiceData(orderData);
        setOpenCart(false);
        setShowAddressInput(false);
        setshowBillModal(true);
        setRecentOrder(orderData);
        // Save to local storage (optional: before sending to backend)
        localStorage.setItem("recentOrder", JSON.stringify(orderData));
        const orderHistory =
          JSON.parse(localStorage.getItem("orderHistory")) || [];
        orderHistory.push(orderData);
        localStorage.setItem("orderHistory", JSON.stringify(orderHistory));
        setCart([]);
        toast.success(result.message);
        setTimeout(() => {
          window.open(
            `https://wa.me/${customerPhone}?text=${billMessage}`,
            "_blank"
          );
        }, 2000);
        setshowBillModal(false);
      } else {
        toast.error("Failed to send order");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  let FetchRecentOrder = async () => {
    let res = await axios.get(
      `${backendUrl}/api/orders/${RecentOrder?.orderId}`
    );
    setRecentOrder(res?.data?.data);
  };

  useEffect(() => {
    FetchRecentOrder();
    generateOrderId();
  }, []);

  const [isDownloading, setIsDownloading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const convertImageToBase64 = (url) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function () {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        canvas.getContext("2d").drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      };
      img.onerror = reject;
      img.src = url;
    });
  };

  //Download PDF
  const handleDownloadPDF = async () => {
    if (!billRef.current) return;
    setIsDownloading(true);
    const toastId = toast.loading("Generating PDF...");
    const logoBase64 = await convertImageToBase64(RecentOrder?.logo);
    setRecentOrder({ ...RecentOrder, logo: logoBase64 });
    try {
      setTimeout(() => {
        const element = document.getElementById("print-section");
        html2pdf()
          .set({
            filename: `${RecentOrder?.fullname}-Invoice-${
              RecentOrder?.orderId || "ZapDine"
            }.pdf`,
            html2canvas: {
              scale: 10, // Higher scale = better quality
              useCORS: true,
              allowTaint: false,
            },
            jsPDF: { unit: "mm", format: [80, 200], orientation: "portrait" },
          })
          .from(element)
          .save();

        toast.dismiss(toastId);

        toast.success("Download Sucessfully!", { id: toastId });
      }, 500);
    } catch (err) {
      toast.dismiss(toastId);
      toast.error("Download failed", { id: toastId });
      console.error(err);
    }

    setIsDownloading(false);
  };
  //Share Image

  const handleShareToWhatsApp = async (phoneNumber = `+91${Shop?.phone}`) => {
    if (!billRef.current) return;
    const canvas = await html2canvas(billRef.current, {
      useCORS: true,
      scale: 10,
      allowTaint: false,
    });
    const image = canvas.toDataURL("image/png");

    // Create Blob
    const blob = await (await fetch(image)).blob();
    const file = new File([blob], "receipt.png", { type: "image/png" });

    // Check if user can share file
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: "ZapDine Receipt",
        text: "Here's your bill.",
      });
    } else {
      // Fallback: download image + open WhatsApp with text
      const link = document.createElement("a");
      link.href = image;
      link.download = "receipt.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Open WhatsApp with pre-filled message
      window.open(
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
          "Please find the receipt image attached."
        )}`,
        "_blank"
      );
    }
  };
  const handleThermalPrint = () => {
    const content = document.getElementById("print-section");

    if (!content) {
      alert("Nothing to print!");
      return;
    }

    const printWindow = window.open(
      "",
      "_blank",
      "width=['100%'],height=['100%']"
    );

    printWindow.document.write(`
    <html>s
      <head>
        <title>Print Receipt</title>
        <style>
          body {
            font-family: 'Courier New', monospace;
            font-size: 11px;
            margin: 0;
            padding: 5px;
            width: 58mm;
            height:max-content;
          }
          table { width: 100%; border-collapse: collapse; }
          th, td { padding: 2px; }
          .center { text-align: center; }
          .right { text-align: right; }
          .bold { font-weight: bold; }
          .line { border-top: 1px dashed black; margin: 5px 0; }
        </style>
      </head>
      <body  onload="window.focus(); window.print(); window.close();">
        ${content.innerHTML}
      </body>
    </html>
  `);

    printWindow.document.close();
  };
  const handlePrint = () => {
    const content = document.getElementById("print-section");

    if (!content) return alert("Nothing to print!");

    const printWindow = window.open("", "_blank", "width=400,height=600");
    printWindow.document.write(`
    <html>
      <head>
        <title>Receipt</title>
        <style>
          body {
            font-family: 'Courier New', monospace;
            font-size: 11px;
            width: 58mm;
            margin: 0;
            padding: 10px;
            color: black;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          th, td {
            padding: 2px;
            text-align: left;
          }
          .center { text-align: center; }
          .right { text-align: right; }
          .bold { font-weight: bold; }
          .line { border-top: 1px dashed black; margin: 5px 0; }
        </style>
      </head>
      <body onload="window.print(); window.close();">
        ${content.innerHTML}
      </body>
    </html>
  `);
    printWindow.document.close();
  };
  return (
    <>
      <div className="side_bar_contents">
        {!showAddressInput && !recentOrderToggle ? (
          <>
            <div className="header">
              <div className="left">
                <h4>My Cart</h4>
                {/* <h2 className="">
                  - {totalItems} Item{totalItems !== 1 ? "s" : ""}🛒
                </h2> */}
              </div>
              <div className="right">
                <div
                  className="history"
                  onClick={() => setRecentOrderToggle(true)}
                >
                  <FaHistory />
                </div>

                <div className="close" onClick={() => setshowBillModal(false)}>
                  <IoMdClose />
                </div>
              </div>
            </div>
            <div className="cart_items">
              {cart.length > 0 ? (
                <>
                  <div className="space-y-6 mt-2">
                    {cart.map((item, index) => {
                      return (
                        <div
                          key={index}
                          className="flex items-center justify-between px-1 py-2 bg-white shadow-sm"
                        >
                          {/* Image */}
                          <div className="w-14 h-14 flex-shrink-0 mr-3">
                            {/* <img
                              src={
                                item.image?.url ||
                                "https://via.placeholder.com/150"
                              }
                              alt={item.itemName}
                              className="w-full h-full object-cover rounded-full"
                            /> */}
                              {item.ImageType === "Upload_Image" &&
                                  item?.image?.url && (
                                    <img
                                      src={item.image.url}
                                      alt="uploaded"
                                      className="w-full h-full object-cover rounded-full"
                                    />
                                  )}

                                {item.ImageType === "Paste_Image_Address" &&
                                  item?.ImageAddress?.length > 0 && (
                                    <img
                                      src={item.ImageAddress}
                                      alt="pasted"
                                      className="w-full h-full object-cover rounded-full"
                                    />
                                  )}

                                {item.ImageType === "Icon_Link" &&
                                  item?.IconLink?.length > 0 && (
                                    <img
                                      src={item.IconLink}
                                      alt="icon"
                                        className="w-full h-full object-cover rounded-full"
                                    />
                                  )}
                          </div>

                          {/* Info Section */}
                          <div className="flex-1">
                            <h3 className=" font-semibold text-sm">
                              {item.itemName}
                            </h3>
                            <p className="text-sm text-gray-500">
                              Type : {item.categoryName}
                            </p>
                            <p className="font-semibold mt-1">
                              ₹
                              {item.offerPrice != null
                                ? item.offerPrice * item.quantity
                                : item.price * item.quantity}
                            </p>
                          </div>

                          {/* Right: Remove + Quantity */}
                          <div className="flex flex-col items-end justify-between h-full">
                            <button
                              onClick={() => removeFromCart(item._id)}
                              className="text-red-500 text-sm hover:underline"
                            >
                              <FcFullTrash className="text-2xl" />
                            </button>

                            <div className="mt-2 flex items-center bg-green-700 rounded-sm overflow-hidden">
                              <button
                                disabled={item.quantity <= 1}
                                onClick={() =>
                                  handleQuantityChange(item.itemName, "dec")
                                }
                                className="px-2 py-0.5 text-lg text-white "
                              >
                                −
                              </button>
                              <span className="text-white text-sm">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  handleQuantityChange(item.itemName, "inc")
                                }
                                className="px-2 py-0.5 text-lg text-white "
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {/* Bill details */}
                  <div className="bg-[#f7f9fb] p-1 rounded-lg shadow text-sm w-full max-w-sm mx-auto mb-4">
                    <h3 className="font-semibold text-gray-800 mb-3">
                      Bill details
                    </h3>

                    {/* Items total */}
                    <div className="flex justify-between items-center py-1">
                      <div className="flex items-center gap-2 text-gray-700">
                        <span>🧾</span>
                        <span>Price ({totalItems}-Item)</span>
                      </div>
                      <span className="font-medium">
                        ₹{Math.floor(totalAmount + offerAmount)}
                      </span>
                    </div>
                    {/* Discount row */}
                    <div className="flex justify-between items-center py-1">
                      <div className="flex items-center gap-2 text-gray-700">
                        <span>🎁</span>
                        <span>Discount</span>
                      </div>
                      <span className="text-red-500 font-medium">
                        − ₹{offerAmount}
                      </span>
                    </div>

                    {/* Delivery charge */}
                    <div className="flex justify-between items-center py-1">
                      <div className="flex items-center gap-2 text-gray-700">
                        <span>🚚</span>
                        <span>Sub-Total</span>
                      </div>
                      <div>
                        <span className="  mr-1">₹{Math.floor(totalAmount)}</span>
                      </div>
                    </div>

                    {/* GST */}
                    <div className="flex justify-between items-center py-1">
                      <div className="flex items-center gap-2 text-gray-700">
                        <span>🧾</span>
                        <span>GST ({Shop.gst}%)</span>
                      </div>
                      <span className="font-medium">
                        ₹{Math.floor(gstAmount)}
                      </span>
                    </div>

                    {/* Grand total */}
                    <div className="border-t border-dashed border-gray-400 mt-3 pt-2 flex justify-between items-center font-semibold text-base text-black">
                      <span>Grand total</span>
                      <span>₹{grandTotal}</span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-center text-gray-400 mt-1">
                    Your cart is empty!
                  </p>
                  <div className="recentOrder_session pt-4">
                    <h4>Recent Order</h4>

                    {RecentOrder != null && (
                      <div className=" flex flex-col gap-2  justify-center items-center ">
                        <div className="receipt">
                          <Receipt
                            ref={billRef}
                            Shop={Shop}
                            cart={cart}
                            RecentOrder={RecentOrder}
                            totalItems={totalItems}
                          />
                        </div>

                        {/* Download / Print */}

                        <div className="actions flex   gap-5 h-auto justify-center">
                          <div
                            className="down flex flex-col gap-1 items-center justify-start max-h-max cursor-pointer "
                            onClick={handleDownloadPDF}
                          >
                            <FiDownload className="text-5xl p-3 rounded-lg border border-blue-700  text-blue-700" />
                            <button className="text-sm font-bold text-blue-700 hover:drop-shadow-2xl">
                              <small>
                                {isDownloading
                                  ? "Downloading..."
                                  : "Download PDF"}
                              </small>
                            </button>
                          </div>
                          <div
                            className="down flex flex-col gap-1 items-center justify-start max-h-max cursor-pointer"
                            onClick={handleShareToWhatsApp} // this should be the image share handler
                          >
                            <FaWhatsapp className="text-5xl p-3 rounded-lg border border-green-600 text-green-700 hover:scale-105 transition duration-200" />
                            <button className="text-sm font-bold text-green-700 hover:drop-shadow-2xl">
                              <small>Share on WhatsApp</small>
                            </button>
                          </div>
                          <div
                            className="down flex flex-col gap-1 items-center justify-start max-h-max cursor-pointer "
                            onClick={handleThermalPrint}
                          >
                            <IoReceiptSharp className="text-5xl p-3 rounded-lg border border-gray-600 text-black-500 text-gray-600" />
                            <button className="text-sm font-bold text-gray-600 hover:drop-shadow-2xl flex flex-col">
                              <small>Print Receipt</small>

                              <small>(Thermal)</small>
                            </button>
                          </div>
                          <div
                            className="down flex flex-col gap-1 items-center justify-start max-h-max cursor-pointer "
                            onClick={handlePrint}
                          >
                            <BsPrinterFill className="text-5xl p-3 rounded-lg border bg-red-400 border-red-400 text-black-500 text-white" />
                            <button className="text-sm font-bold text-red-400 hover:drop-shadow-2xl flex flex-col">
                              <small>Print Receipt</small>

                              <small>(Normal)</small>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
            <div className="fixed bottom-0 left-0 right-0 bg-green-600 text-white px-4 py-3 flex items-center justify-between shadow-md z-50 rounded-tl-2xl rounded-tr-2xl">
              <div>
                <p className="text-sm font-semibold">₹{grandTotal}</p>
                <p className="text-xs text-white/80 uppercase">Total</p>
              </div>
              {cart.length > 0 && (
                <button
                  className="bg-white text-green-600 px-5 py-2 rounded-md text-sm font-semibold hover:bg-gray-100 transition"
                  onClick={() => setShowAddressInput(true)}
                >
                  Proceed →
                </button>
              )}
            </div>
          </>
        ) : (
          ""
        )}

        {showAddressInput && (
          <>
            <div className="header w-full">
              <div className="left w-full flex gap-2">
                <div
                  className="icon cursor-pointer"
                  onClick={() => {
                    setshowBillModal(true), setShowAddressInput(false);
                  }}
                >
                  <FaArrowLeft />
                </div>
                <h4>Enter Your Personal details</h4>
              </div>
            </div>

            <div className="title text-md text-gray-700 px-5">
              <h5>Order Via</h5>
            </div>
            <div className="flex gap-3 flex-wrap my-4 px-5">
              <button
                onClick={() => {
                  setOrderMethod("WhatsApp");
                  // handleProceed("WhatsApp");
                }}
                className={`flex items-center gap-2 border border-gray-500 px-4 py-2 rounded-md text-sm transition-all ${
                  orderMethod === "WhatsApp"
                    ? "bg-green-600 text-white border-green-600"
                    : "text-gray-700 hover:border-green-500"
                }`}
              >
                <FaWhatsapp className="text-xl" />
                WhatsApp
              </button>

              <button
                disabled
                onClick={() => {
                  setOrderMethod("UPI");
                }}
                className={`flex items-center gap-2 border px-4 py-2 rounded-md text-sm transition-all
    ${
      orderMethod === "UPI"
        ? "bg-purple-600 text-white border-purple-600"
        : "text-gray-700 border-gray-500"
    }
    cursor-not-allowed opacity-50
  `}
              >
                <PiContactlessPayment className="text-xl" />
                UPI
              </button>

              <button
                disabled
                onClick={() => {
                  setOrderMethod("Email");
                  // handleProceed("Email");
                }}
                className={`flex items-center gap-2 border border-gray-500 px-4 py-2 rounded-md text-sm transition-all ${
                  orderMethod === "Email"
                    ? "bg-blue-600 text-white border-blue-600"
                    : "text-gray-700 hover:border-blue-500"
                }cursor-not-allowed opacity-50`}
              >
                <FaEnvelope className="text-xl" />
                Email
              </button>
              {orderMethod == null && (
                <>
                  <small className="text-red-500">
                    Select Your Order Method!
                  </small>
                </>
              )}
            </div>
            {orderMethod === "WhatsApp" && (
              <>
                <div className="title  text-gray-700 px-5">
                  <h4>Fill Up Your Details!</h4>
                </div>

                <form className="p-5  mx-5">
                  <>
                    <div className="form_group flex flex-col  relative">
                      <label
                        htmlFor="fullname"
                        className="text-sm text-gray-500"
                      >
                        Enter Your Name <sup className="text-red-500">*</sup>
                      </label>
                      <input
                        type="text"
                        placeholder="Enter Your FullName!"
                        name="fullname"
                        id="fullname"
                        className="w-full border border-gray-400 outline-none rounded p-2 mb-3"
                        onChange={formik.handleChange}
                        value={formik.values.fullname}
                      />
                      {formik.errors.fullname && (
                        <small className="text-red-500">
                          {formik.errors.fullname}
                        </small>
                      )}
                    </div>
                    <div className="form_group flex flex-col gap-1">
                      <label
                        htmlFor="mobilenumber"
                        className="text-sm text-gray-500"
                      >
                        Enter Your MobileNumber{" "}
                        <sup className="text-red-500">*</sup>
                      </label>
                      <input
                        type="text"
                        placeholder="+91-"
                        name="mobilenumber"
                        id="mobilenumber"
                        className="w-full border border-gray-400 outline-none rounded p-2 mb-3"
                        onChange={formik.handleChange}
                        value={formik.values.mobilenumber}
                      />
                      {formik.errors.mobilenumber && (
                        <small className="text-red-500">
                          {formik.errors.mobilenumber}
                        </small>
                      )}
                    </div>
                    <div className="form_group flex flex-col gap-1">
                      <label
                        htmlFor="mobilenumber"
                        className="text-sm text-gray-500"
                      >
                        Enter Your Address <sup className="text-red-500">*</sup>
                      </label>

                      <textarea
                        name="address"
                        id="address"
                        rows={4}
                        cols={4}
                        placeholder="Enter Your Delivery Address!"
                        className="w-full border border-gray-400 outline-none rounded p-2 mb-3"
                        onChange={formik.handleChange}
                        value={formik.values.address}
                      ></textarea>
                      {formik.errors.address && (
                        <small className="text-red-500 w-full justify-end items-end content-end">
                          {formik.errors.address}
                        </small>
                      )}
                    </div>
                  </>
                </form>
              </>
            )}

            <div className="fixed bottom-0 left-0 right-0 bg-green-600 text-white px-4 py-3 flex items-center justify-between shadow-md z-50 rounded-tl-2xl rounded-tr-2xl">
              <div className="flex flex-col justify-center align-center item-center content-center">
                <p className="text-sm font-semibold ">₹ {grandTotal}</p>
                <p className="text-xs text-white/80 uppercase">Total Amount</p>
              </div>
              <button
                onClick={() => handleOrderFood()}
                type="submit"
                disabled={!orderMethod}
                className="bg-white text-green-600 px-4 py-2 rounded font-semibold flex items-center gap-1"
              >
                {orderMethod === "UPI" ? "Proceed to Pay" : "Send Order"} →
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartSideBar;
