import React, { forwardRef } from "react";

const Receipt = forwardRef(
  (
    {Shop,RecentOrder,cart,totalItems },ref
  ) => {
    return (
      <div
        ref={ref}
        className="bill_box receipt-container"
       style={{
  fontFamily: '"Courier New", Courier, monospace',
  fontSize: "12px",
  width: "300px",
  maxWidth: "300px",
  padding: "10px",
  lineHeight: "1.5",
  backgroundColor: "white",
  color: "black",
  margin: "0 auto",
  pageBreakInside: "avoid", // NEW
  overflow: "visible",       // NEW
}}
      >
      
          <div
            className="w-[280px] p-0 font-mono text-[12px]  mx-auto"
            id="print-section"
          >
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
                ORD ID-<p>{RecentOrder?.orderId}</p>
              </span>
            </div>
            <div className="text-right text-xs mb-2 flex justify-between text-gray-600">
              <span>{RecentOrder?.date}</span>
              <span> {RecentOrder?.time}</span>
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
                {RecentOrder?.items[0]?.length > 0 &&
                  RecentOrder?.items[0]?.map((data, index) => (
                    <tr
                      key={index}
                      className={index === cart.length - 1 ? "" : ""}
                    >
                      <td>{index + 1}</td>
                      <td className="text-left">{data.itemName}</td>
                      <td className="text-center">{data.quantity}</td>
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
                <span>₹{RecentOrder?.price}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount:</span>
                <span>- ₹{RecentOrder?.discount}</span>
              </div>
              <div className="flex justify-between">
                <span>Sub Total:</span>
                <span>₹{RecentOrder?.subTotal}</span>
              </div>

              <div className="flex justify-between  border-b border-dotted border-gray-400">
                <span>GST:</span>
                <span>₹{RecentOrder?.tax?.gst}</span>
              </div>
              <div className="flex justify-between">
                <span>CGST:</span>
                <span>₹{RecentOrder?.tax?.cgst}</span>
              </div>
              <div className="flex justify-between">
                <span>SGST:</span>
                <span>₹{RecentOrder?.tax?.sgst}</span>
              </div>

              <div className="flex justify-between font-bold border-t border-dotted border-black pt-1 mt-1">
                <span>Total Due:</span>
                <span>₹{RecentOrder?.totalAmount}</span>
              </div>

              <div className="mt-2">
                <p className="text-center">
                  Rupees {RecentOrder?.amountInWords} Only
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
    );
  }
);

export default Receipt;


