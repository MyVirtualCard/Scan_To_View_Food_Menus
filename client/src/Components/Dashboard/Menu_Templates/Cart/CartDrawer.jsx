// CartDrawer.jsx
import { useContext, useEffect, useState, useRef, useCallback } from "react";
import { AppContext } from "../../../../../Context/Global_Context";
import { LuBadgeMinus, LuBadgePlus } from "react-icons/lu";
import "./CartDrawer.scss";
import OrderFrom from "./OrderFrom";
import axios from "axios";
import Receipt from "./Receipt";
import html2pdf from "html2pdf.js"; // for optional PDF export
import { PiCookingPotFill } from "react-icons/pi";
import toast from "react-hot-toast";
import ReactToPrint from "react-to-print";
import { FiDownload } from "react-icons/fi";
import { TbInvoice } from "react-icons/tb";
import { FcPrint } from "react-icons/fc";
import { IoMdPrint } from "react-icons/io";
import html2canvas from "html2canvas";
import { FaWhatsapp } from "react-icons/fa";
import { IoReceiptSharp } from "react-icons/io5";
import { BsPrinterFill } from "react-icons/bs";
const CartDrawer = ({
  Shop,
  showModal,
  setshowModal,
  RecentOrder,
  OrderHistory,
  setRecentOrder,
  handlePlaceOrder,
  setshowBillModal,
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
  } = useContext(AppContext);
  const billRef = useRef();

  const GST_RATE = Number(Shop?.gst || 0); // 5% GST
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

  const gstAmount = (GST_RATE / 100) * totalAmount;
  const grandTotal = Math.floor(totalAmount + gstAmount);
  let FetchRecentOrder = async () => {
    let res = await axios.get(
      `${backendUrl}/api/orders/${RecentOrder?.orderId}`
    );
    setRecentOrder(res?.data?.data);
  };

  useEffect(() => {
    FetchRecentOrder();
  }, []);

  //Manual Printer
  const handleManualPrint = () => {
    const content = document.getElementById("print-section");

    if (!content) {
      alert("Nothing to print");
      return;
    }

    const printWindow = window.open("", "PRINT", "height=600,width=400");

    printWindow.document.write(`
    <html>
      <head>
        <title>Zapdine Receipt</title>
        <style>
          * {
            font-family: 'Courier New', monospace;
            font-size: 12px;
            color: black;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          th, td {
            padding: 4px;
            text-align: left;
          }
          .center {
            text-align: center;
          }
          .bold {
            font-weight: bold;
          }
          .border-b {
            border-bottom: 1px dashed black;
          }
        </style>
      </head>
      <body onload="window.print(); window.close();">
        ${content.innerHTML}
      </body>
    </html>
  `);

    printWindow.document.close();
    printWindow.focus();
  };
  //Thermal Printer
  const handlePrintThermal = () => {
    const content = document.getElementById("print-section");

    if (!content) return alert("Nothing to print!");

    const printWindow = window.open("", "_blank", "width=400,height=600");
    printWindow.document.write(`
    <html>
      <head>
        <title>Thermal Receipt</title>
        <style>
          body {
            font-family: 'Courier New', monospace;
            font-size: 11px;
            width: 58mm;
            padding: 5mm;
            margin: auto;
            color: black;
          }
          table { width: 100%; border-collapse: collapse; }
          th, td { text-align: left; padding: 2px; }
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
            filename: `Invoice-${RecentOrder?.orderId || "ZapDine"}.pdf`,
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
// const handleShareImage = async () => {
//   if (!billRef.current) return;

//   const toastId = toast.loading("Preparing image...");
//   try {
//     const canvas = await html2canvas(billRef.current, {
//       useCORS: true,
//       scale: 2,
//     });

//     const dataUrl = canvas.toDataURL("image/png");
//     const response = await fetch(dataUrl);
//     const blob = await response.blob();

//     const file = new File([blob], "receipt.png", { type: blob.type });

//     if (navigator.canShare && navigator.canShare({ files: [file] })) {
//       await navigator.share({
//         files: [file],
//         title: "ZapDine Receipt",
//         text: "Here is your bill receipt.",
//       });

//       toast.success("Shared via WhatsApp", { id: toastId });
//     } else {
//       toast.error("Sharing not supported on this device.", { id: toastId });
//     }
//   } catch (err) {
//     toast.error("Failed to share image", { id: toastId });
//     console.error(err);
//   }
// };
const handleShareToWhatsApp = async (phoneNumber = `+91${Shop?.phone}`) => {
  if (!billRef.current) return;
  const canvas = await html2canvas(billRef.current, { useCORS: true, scale: 2 });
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



  return (
    <div className="w-full mx-auto cart_session">
      {/* //New */}
      <div className="w-full max-w-xl mx-auto px-4">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          🛒 {totalItems} Item{totalItems !== 1 ? "s" : ""} in your cart
        </h2>

        {cart.length === 0 ? (
          <p className="text-center text-red-500 mt-10">Your cart is empty!</p>
        ) : (
          <>
            <div className="space-y-6">
              {cart.map((item, index) => {
                const isOutOfStock = item.stock === 0;

                return (
                  <div
                    key={index}
                    className="flex flex-col md:flex-row gap-4 border p-2 sm:p-2 rounded shadow-sm bg-white"
                  >
                    <div className="w-20 align-center flex items-center content-center justify-center">
                      <img
                        src={
                          item.image?.url || "https://via.placeholder.com/150"
                        }
                        alt={item.itemName}
                        className=" h-15 w-15 object-cover rounded-full flex items-center content-center justify-center"
                      />
                    </div>

                    <div className="w-full flex flex-col justify-between">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="text-lg font-semibold">
                            {item.itemName}
                          </h3>
                          <p className="text-sm text-gray-600">
                            Seller: {item.shopUsername}
                          </p>
                        </div>

                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="text-red-500 hover:underline text-sm"
                        >
                          {window.innerWidth <= 776 ? (
                            <div className="text-3xl hover:no-underline">🗑</div>
                          ) : (
                            "Remove"
                          )}
                        </button>
                      </div>

                      <div className="mt-2 flex justify-between items-center">
                        <div className="space-x-2">
                          {item.offerPrice != null ? (
                            <>
                              <span className="line-through text-gray-400">
                                ₹{item.price * item.quantity}
                              </span>
                              <span className="text-green-600 font-semibold">
                                ₹{item.offerPrice * item.quantity}
                              </span>
                              <span className="text-sm text-red-500 font-medium">
                                {Math.round(
                                  ((item.price - item.offerPrice) /
                                    item.price) *
                                    100
                                )}
                                % Off
                              </span>
                            </>
                          ) : (
                            <span className="font-semibold">
                              ₹{item.price * item.quantity}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-sm">Qty</span>
                          <button
                            disabled={item.quantity <= 1}
                            onClick={() =>
                              handleQuantityChange(item.itemName, "dec")
                            }
                            className="p-1 rounded-full border hover:bg-gray-100"
                          >
                            ➖
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() =>
                              handleQuantityChange(item.itemName, "inc")
                            }
                            className="p-1 rounded-full border hover:bg-gray-100"
                          >
                            ➕
                          </button>
                        </div>
                      </div>

                      {isOutOfStock && (
                        <div className="text-red-600 text-sm mt-1">
                          ❌ Out of Stock
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Total Section */}
            <div className="mt-8 bg-[#2a6853] text-white p-6 rounded-lg shadow-md space-y-2">
              <div className="flex justify-between text-lg font-semibold">
                <span>Price ({totalItems}-Item)</span>
                <span>₹{totalAmount + offerAmount}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount</span>
                <span>- ₹{offerAmount}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Sub-Total</span>
                <span>₹{totalAmount}</span>
              </div>
              <div className="flex justify-between">
                <span>GST {Shop.gst}%</span>
                <span>₹{Math.floor(gstAmount)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-white pt-2">
                <span>Grand Total</span>
                <span>₹{grandTotal}</span>
              </div>

              <button
                disabled={cart.length === 0 || cart.some((i) => i.stock === 0)}
                className="mt-4 w-full py-2 bg-white text-[#2a6853] font-semibold rounded hover:bg-[#ff6d4c] hover:text-[#fff] disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
                onClick={() => {
                  setOpenCart(false);
                  handlePlaceOrder();
                  setshowBillModal(true);
                }}
              >
                <PiCookingPotFill /> Place Order
              </button>
            </div>
          </>
        )}
      </div>

      {/* //Form */}
      {showModal && (
        <div className="form_container">
          <OrderFrom
            showModal={showModal}
            setshowModal={setshowModal}
            gstAmount={gstAmount}
            grandTotal={grandTotal}
            totalAmount={totalAmount}
            offerAmount={offerAmount}
            Shop={Shop}
            totalItems={totalItems}
            setOpenCart={setOpenCart}
          />
        </div>
      )}

      {/* //Orders */}
      <div className="orders_container">
        <div className="order_title">
          <h4>Recent Order</h4>
        </div>

        {RecentOrder != null && (
          <div className=" sm:flex gap-6  justify-center items-center ">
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

            <div className="actions flex sm:flex-col p-3 gap-5 h-auto justify-center">
              <div
                className="down flex flex-col gap-1 items-center justify-start max-h-max cursor-pointer "
                onClick={handleDownloadPDF}
              >
                <FiDownload className="text-5xl p-3 rounded-lg border border-blue-700 text-blue-500 text-blue-700" />
                <button className="text-sm font-bold text-blue-700 hover:drop-shadow-2xl">
                  <small>
                    {isDownloading ? "Downloading..." : "Download PDF"}
                  </small>
                </button>
              </div>
              <div
                className="down flex flex-col gap-1 items-center justify-start max-h-max cursor-pointer"
                onClick={handleShareToWhatsApp} // this should be the image share handler
              >
                <FaWhatsapp className="text-5xl p-3 rounded-lg border border-green-600 text-green-700 hover:scale-105 transition duration-200" />
                <button className="text-sm font-bold text-green-700 hover:drop-shadow-2xl">
                  <small>
                    {isSharing ? "Sharing..." : "Share on WhatsApp"}
                  </small>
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
        {RecentOrder == null && (
          <p className="w-full flex items-center justify-start text-green-500 text-sm">
            Order Not Yet Placed!
          </p>
        )}
      </div>
      {/* History */}

      <div className="history_container">
        <div className="history_title">
          <h4>
            Order History -{" "}
            {OrderHistory?.length < 10 && OrderHistory?.length > 0
              ? "0" + OrderHistory?.length
              : OrderHistory?.length}
          </h4>
        </div>
        {OrderHistory != null ? (
          <>
            <div className="histories">
              {OrderHistory.map((data, index) => {
                return (
                  <div
                    className="history_bill_box relative"
                    style={{
                      fontFamily: '"Courier New", Courier, monospace',
                      fontSize: "12px",
                      width: "300px",
                      maxWidth: "300px",
                      padding: "10px",
                      lineHeight: "1.5",
                    }}
                    key={index}
                  >
                    <div id="print-section">
                      <div className="w-[300px]  font-mono text-[11px]  mx-auto p-2">
                        {/* Header */}
                        <div className="text-center mb-2">
                          <p className="font-bold text-sm text-center">
                            {Shop?.shopName || ""}
                          </p>
                          <p>{Shop?.addressLine1 || ""}</p>
                          <p className="font-bold mt-2">CASH/BILL</p>
                        </div>

                        {/* Bill Meta Info */}
                        <div className="flex justify-between text-xs mb-1">
                          <span className="flex  gap-0.2">
                            ORD ID-<p>{data?.orderId}</p>
                          </span>
                        </div>
                        <div className="text-right text-xs mb-2 flex justify-between text-gray-600">
                          <span>{data?.date}</span>
                          <span> {data?.time}</span>
                        </div>

                        {/* Items Table */}
                        <table className="w-full border-spacing-y-0">
                          <thead className="border-b border-black">
                            <tr className="border-b border-black">
                              <th className="text-left">Sn</th>
                              <th className="text-left">Item</th>
                              <th className="text-center">Qty</th>
                              <th className="text-right">Rate</th>
                              <th className="text-right">Total</th>
                            </tr>
                          </thead>
                          <tbody>
                            {data?.items[0]?.length > 0 &&
                              data?.items[0]?.map((data, index) => (
                                <tr
                                  key={index}
                                  className={
                                    index === cart.length - 1 ? "" : ""
                                  }
                                >
                                  <td>{index + 1}</td>
                                  <td className="text-left">{data.itemName}</td>
                                  <td className="text-center">
                                    {data.quantity}
                                  </td>
                                  <td className="text-right">{data.price}</td>
                                  <td className="text-right">
                                    {data.price * data.quantity}
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>

                        {/* Summary */}
                        <div className="mt-2 border-t border-dotted border-black pt-1 space-y-[2px]">
                          <div className="flex justify-between">
                            <span>Payment via</span>
                            <span className="font-bold">CASH</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Price ({totalItems}-Item)</span>
                            <span>₹{data?.price}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Discount:</span>
                            <span>- ₹{data?.discount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Sub Total:</span>
                            <span>₹{data?.subTotal}</span>
                          </div>

                          <div className="flex justify-between  border-b border-dotted border-gray-400">
                            <span>GST:</span>
                            <span>₹{data?.tax?.gst}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>CGST:</span>
                            <span>₹{data?.tax?.cgst}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>SGST:</span>
                            <span>₹{data?.tax?.sgst}</span>
                          </div>

                          <div className="flex justify-between font-bold border-t border-dotted border-black pt-1 mt-1">
                            <span>Total Due:</span>
                            <span>₹{data?.totalAmount}</span>
                          </div>

                          <div className="mt-2">
                            <p className="text-center">
                              Rupees {data?.amountInWords} Only
                            </p>
                          </div>
                        </div>

                        {/* Footer */}
                        <div className="text-center mt-2 text-[11px]">
                          <p>Thank you for your visit!</p>
                          <p>This software is designed by zapdine.com</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <p className="w-full flex items-center justify-start text-green-500 text-sm">
            History Not Found!
          </p>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
