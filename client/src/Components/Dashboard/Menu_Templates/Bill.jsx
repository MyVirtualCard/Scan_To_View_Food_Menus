// components/Bill.js
import React, { useContext, useRef,forwardRef  } from "react";
import "./styles/Bill.scss";
import { AppContext } from "../../../../Context/Global_Context";
import html2pdf from "html2pdf.js";
import { FcPrint } from "react-icons/fc";
import { GiSave } from "react-icons/gi";
import ReactToPrint from "react-to-print";
const Bill = forwardRef(({ Shop }, ref)=>{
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
  } = useContext(AppContext);

  // Generate a unique bill number using timestamp and random digits
  const billNumber = `BILL  NO -${Math.floor(0 + Math.random() * 100)}`;

  // Format current date and time
  const currentDateTime = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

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

    return convert(num) + " Only";
  }
  //   const handleQuantityChange = (itemName, action) => {

  //   const updatedItems = cart.map((item) => {
  //     if (item.itemName === itemName) {
  //       const newQty = action === "inc" ? item.quantity + 1 : item.quantity - 1;
  //       return { ...item, quantity: Math.max(newQty, 1) }; // Prevent going below 1
  //     }
  //     return item;
  //   });
  //   setCart(updatedItems);
  // };

  const orderData = {
    orderId: billNumber,
    shopUsername: Shop?.shopUsername,
    items: [cart],
    paymentType: "CASH",
    price: totalAmount + offerAmount,
    discount: offerAmount,
    subTotal: totalAmount,
    tax: {
      cgst: Math.floor(gstAmount),
      sgst: Math.floor(gstAmount),
    },
    totalAmount: grandTotal,
    amountInWords: numberToWords(grandTotal),
    date: new Date().toISOString(),
  };

  const handleDownload = () => {
    const element = document.getElementById("print-section");

    const opt = {
      margin: 0,
      filename: `${Shop?.shopName}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: {
        unit: "px",
        format: [element.offsetWidth, element.offsetHeight],
        orientation: "portrait",
      },
    };

    window.scrollTo(0, 0); // Optional: avoids rendering clipped elements
    html2pdf().set(opt).from(element).save();
  };

  const handlePrintAndSend = async () => {
    // 1. Trigger print
    handleDownload();

    // 2. Send order to backend (for shop owner)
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
        console.log("Order sent to shop owner");
      } else {
        console.error("Failed to send order");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <>
      <div className="bill_receipt_container" ref={ref}>
        <div
          className="bill_box relative"
          style={{
            fontFamily: '"Courier New", Courier, monospace',
            fontSize: "12px",
            width: "300px",
            padding: "10px",
            lineHeight: "1.5",
          }}
          id="print-section"
         
        >
          <div className="shop_name">
            <h4>{Shop?.shopName || ""}</h4>
            <p>{Shop?.addressLine1 || ""}</p>
          </div>

          <div className="title">CASH/BILL</div>
          <div className="date">
            <div className="left">
              <p>{billNumber}</p>
            </div>
            <div className="right">
              <p>{currentDateTime.split(",")[0]}</p>
              <p>{currentDateTime.split(",")[1]}</p>
            </div>
          </div>

          <div className="p-1 w-full max-w-md font-mono text-xs border">
            <div className="overflow-x-auto flex-grow">
              <table className="w-full  border-spacing-y-2">
                <thead className="border-b border-gray-300 text-left">
                  <tr className="border-b border-gray-500">
                    <th>Sn</th>
                    <th>Item</th>
                    <th className="text-center">Qty</th>
                    <th className="text-right">Rate</th>
                    <th className="text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {cart?.length > 0 ? (
                    <>
                      {cart?.map((data, index) => {
                        return (
                          <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{data?.itemName || ""}</td>
                            <td className="text-center">{data.quantity}</td>
                            <td className="text-right">{data?.price}</td>
                            <td className="text-right">
                              {data?.price * data.quantity}
                            </td>
                          </tr>
                        );
                      })}
                    </>
                  ) : (
                    ""
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer info */}
            <div className="mt-2 border-t border-dotted border-black pt-2 space-y-1">
              <div className="flex justify-between">
                <span>Payment via</span>
                <span>CASH</span>
              </div>
              <div className="flex justify-between">
                <span> Price ({totalItems}-Item)</span>
                <span>₹{totalAmount + offerAmount}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount:</span>
                <span>- ₹{offerAmount}</span>
              </div>
              <div className="flex justify-between">
                <span>Sub Total:</span>
                <span>₹{totalAmount}</span>
              </div>

              {/* <div className="flex justify-between">
                <span>Taxable:</span>
                <span>750.00</span>
              </div> */}
              <div className="flex justify-between">
                <span>CGST:</span>
                <span>₹{Math.floor(gstAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span>SGST:</span>
                <span>₹{Math.floor(gstAmount)}</span>
              </div>
              <div className="flex justify-between font-semibold mt-1 border-t border-dotted border-black pt-1">
                <span>Total Due:</span>
                <span>₹{grandTotal}</span>
              </div>
              <div className="mt-2">
                <p>Rupees {numberToWords(grandTotal)}</p>
              </div>
            </div>
          </div>

          {/* Fixed Footer */}
          <div className="absolute bottom-0 mt-4  p-1 text-xs flex flex-col gap-1  text-center">
            <div className="flex justify-center text-center w-full">
              <span className="text-center">Thank you for your visit!</span>
            </div>
            <div>This software is designed by zapdine.com</div>
          </div>
        </div>

        <button onClick={() => handlePrintAndSend()} className="print">
          <FcPrint />
          Print & Send Order
          <GiSave />
        </button>
      </div>
    </>
  );
});

export default Bill;
