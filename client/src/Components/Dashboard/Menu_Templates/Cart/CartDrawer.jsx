// CartDrawer.jsx
import { useContext, useEffect, useState, useRef, useCallback } from "react";
import { AppContext } from "../../../../../Context/Global_Context";
import { LuBadgeMinus, LuBadgePlus } from "react-icons/lu";
import "./CartDrawer.scss";
import OrderFrom from "./OrderFrom";
import axios from "axios";
import { useReactToPrint } from "react-to-print";
import Receipt from "./Receipt";
import html2pdf from "html2pdf.js"; // for optional PDF export
import { PiCookingPotFill } from "react-icons/pi";
import BluetoothReceiptPrinter from "./BluetoothReceiptPrinter";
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

  } = useContext(AppContext);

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
    setRecentOrder(res.data.data);
  };

  useEffect(() => {
    FetchRecentOrder();
  }, []);

  const [isPrinting, setIsPrinting] = useState(false);

  const receiptRef = useRef(null);

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>Receipt</title>
          <style>
            @page {
              size: 58mm auto;
              margin: 0;
            }
            body {
              font-family: Arial, sans-serif;
              width: 58mm;
              padding: 5px;
              font-size: 12px;
            }
            .header {
              text-align: center;
              font-weight: bold;
              margin-bottom: 10px;
            }
            .subheader {
              text-align: center;
              margin-bottom: 10px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 10px;
            }
            th, td {
              padding: 3px 0;
            }
            .right-align {
              text-align: right;
            }
            .center-align {
              text-align: center;
            }
            .divider {
              border-top: 1px dashed #000;
              margin: 10px 0;
            }
            .footer {
              text-align: center;
              margin-top: 15px;
              font-size: 10px;
            }
          </style>
        </head>
        <body>
          ${receiptRef.current.innerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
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
              className="flex flex-col md:flex-row gap-4 border p-4 sm:p-4 rounded shadow-sm bg-white"
            >
              <div className="w-full md:w-1/4">
                <img
                  src={item.image?.url || "https://via.placeholder.com/150"}
                  alt={item.itemName}
                  className="w-full h-24 object-cover rounded"
                />
              </div>

              <div className="w-full md:w-3/4 flex flex-col justify-between">
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{item.itemName}</h3>
                    <p className="text-sm text-gray-600">
                      Seller: {item.shopUsername}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-red-500 hover:underline text-sm"
                  >
                    {window.innerWidth <= 776 ? <div className="text-3xl hover:no-underline">🗑</div> : "Remove"}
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
                            ((item.price - item.offerPrice) / item.price) * 100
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
                      onClick={() => handleQuantityChange(item.itemName, "dec")}
                      className="p-1 rounded-full border hover:bg-gray-100"
                    >
                      ➖
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.itemName, "inc")}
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
        <PiCookingPotFill/>  Place Order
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
          />
        </div>
      )}

      {/* //Orders */}
      <div className="orders_container">
        <div className="order_title">
          <h4>Recent Order</h4>
        </div>

        {RecentOrder?.items?.[0]?.length > 0 && (
          <div style={{ display: "block" }}>
            <Receipt
              ref={receiptRef}
              Shop={Shop}
              totalItems={totalItems}
              RecentOrder={RecentOrder}
              cart={cart}
            />
          </div>
        )}
        {RecentOrder?.items?.[0]?.length > 0 ? (
          <>
            {/* Print Buttons */}
            <div className="flex justify-center w-full items-center">
              <BluetoothReceiptPrinter />
            </div>
          </>
        ) : (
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
