// components/Bill.js
import React, {
  useContext,
  useRef,
  forwardRef,
  useMemo,
  useState,
  useEffect,
} from "react";
import "./styles/Bill.scss";
import { AppContext } from "../../../../Context/Global_Context";
import html2pdf from "html2pdf.js";
import { FcPrint } from "react-icons/fc";
import { GiSave } from "react-icons/gi";
import ReactToPrint from "react-to-print";
import toast from "react-hot-toast";
import moment from "moment";
import { IoMdArrowRoundBack } from "react-icons/io";
import { FaWhatsapp, FaPrint, FaDownload } from "react-icons/fa";
import { MdEmail, MdMessage } from "react-icons/md";

const Bill = forwardRef((props, ref) => {
  let { Shop, setshowBillModal, ShowBillModal, setOpenCart } = props;

  let {
    backendUrl,
    addToCart,
    totalItems,
    offerAmount,
    totalAmount,
    cart,
    setCart,
    removeFromCart,
    totalPrice,
    InvoiceData,
    setInvoiceData,
  } = useContext(AppContext);

  let [OrderId, setOrderId] = useState();
  const generateOrderId = () => {
    const timestamp = Date.now(); // e.g., 1721212123132
    const random = Math.floor(Math.random() * 1000); // e.g., 739
    setOrderId(timestamp + "-" + random);
    return `${timestamp}-${random}`;
  };

  const GST_RATE = Number(Shop?.gst || 0); // 5% GST
  const gstAmount = (GST_RATE / 100) * totalAmount;
  const grandTotal = Math.floor(totalAmount + gstAmount);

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

    return convert(num)+" "+"Rupees"+" Only!";
  }
  const orderData = {
    orderId: OrderId,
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
    logo:Shop?.logo?.url,
    amountInWords: numberToWords(grandTotal),
    date: moment().format("DD MMM YYYY"),
    time: moment().format("h:mm a"),
  };

  //Order Food
  const handleOrderFood = async () => {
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
        // Save to local storage (optional: before sending to backend)
        localStorage.setItem("recentOrder", JSON.stringify(orderData));
        const orderHistory =
          JSON.parse(localStorage.getItem("orderHistory")) || [];
          
        orderHistory.push(orderData);
        localStorage.setItem("orderHistory", JSON.stringify(orderHistory));
        setCart([]);
        toast.success(result.message);
        setshowBillModal(false);
       
      } else {
        toast.error("Failed to send order");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };


  useEffect(() => {
    generateOrderId();
  }, []);

  return (
    <>
      <div className="bill_receipt_container">
        <div
          className="bill_box relative"
          style={{
            fontFamily: '"Courier New", Courier, monospace',
            fontSize: "12px",
            width: "300px",
            padding: "10px",
            lineHeight: "1.5",
          }}
        >
          <div id="print-section">
            <div className="w-[280px] p-0 font-mono text-[12px] mx-auto relative">
              {/* .image */}
                {/* .image */}
        <div
          className="image"
          style={{ position: "absolute", left: "22", top: "-2" }}
        >
          <img
            src={Shop?.logo?.url}
            alt="logo"
            style={{ width: "60px", height: "60px", borderRadius: "50%" }}
          />
        </div>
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
                  ORD ID-<p>{OrderId}</p>
                </span>
              </div>
              <div className="text-right text-xs mb-2 flex justify-between text-gray-600">
                <span>{moment().format("DD MMM YYYY")}</span>
                <span> {moment().format("h:mm a")}</span>
              </div>

              {/* Items Table */}
              <table className="w-full border-spacing-y-3">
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
                  {cart?.length > 0 &&
                    cart.map((data, index) => (
                      <tr
                        key={index}
                        className={index === cart.length - 1 ? "" : ""}
                      >
                        <td>{index + 1}</td>
                        <td className="text-left">{data.itemName.slice(0,20)+'..'}</td>
                        <td className="text-center">{data.quantity}</td>
                        <td className="text-right">{Math.floor(data.price)}</td>
                        <td className="text-right">
                          {Math.floor(data.price * data.quantity)}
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
                  <span>₹{Math.floor(totalAmount + offerAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Discount</span>
                  <span>- ₹{Math.floor(offerAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Sub Total</span>
                  <span>₹{totalAmount}</span>
                </div>

                <div className="flex justify-between  border-b border-dotted border-gray-400">
                  <span>GST({Shop?.gst}%)</span>
                  <span>₹{Math.floor(gstAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>CGST</span>
                  <span>₹{Math.floor(gstAmount / 2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>SGST</span>
                  <span>₹{Math.floor(gstAmount / 2)}</span>
                </div>

                <div className="flex justify-between font-bold border-t border-dotted border-black pt-1 mt-1">
                  <span>Total Amount </span>
                  <span>₹{grandTotal}</span>
                </div>

                <div className="mt-2   border-b border-dashed border-gray-400">
                  <p className="text-center">
                    {numberToWords(grandTotal)}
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
        <button onClick={() => setshowBillModal(false)} className="back">
          <IoMdArrowRoundBack />
          Back
        </button>
        <button onClick={() => handleOrderFood()} className="print no-print">
          Place Your Order
          <GiSave />
        </button>
      </div>
    </>
  );
});

export default Bill;
