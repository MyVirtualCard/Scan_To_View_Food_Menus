import React, { forwardRef } from "react";

const Receipt = forwardRef((props, ref) => {
  let { Shop, RecentOrder, cart, totalItems } = props;
  return (
    <div
      className="receipt bill_box"
      ref={ref}
      id="print-section"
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
        height:'max-content'
      }}
    >
      <div
        style={{
          width: "280px",
          padding: "0",
          fontFamily: '"Courier New", Courier, monospace',
          fontSize: "12px",
          margin: "0 auto",
          position: "relative",
             height:'max-content'
        }}
      >
        {/* .image */}
        <div
          className="image"
          style={{ position: "absolute", left: "-3%", top: "-2%" }}
        >
          <img
            src={RecentOrder?.logo}
            alt="logo"
            style={{ width: "60px", height: "60px", borderRadius: "50%" }}
          />
        </div>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
          <p
            style={{
              fontWeight: "bold",
              fontSize: "14px",
              textAlign: "center",
            }}
          >
            {Shop?.shopName || ""}
          </p>
          <p>{Shop?.addressLine1 || ""}</p>
          <p style={{ fontWeight: "bold", marginTop: "0.5rem" }}>CASH/BILL</p>
        </div>

        {/* user info */}
          <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "12px",
            marginBottom: "0.15rem",
            width:'100%'
          }}
        >
          <div className="left">
             <p>{RecentOrder?.fullname|| ''}</p>
          </div>
          <div className="right">
           <p>{RecentOrder?.mobilenumber || ''}</p>
          </div>
        
        </div>

{/* Date */}
      
        <div
          style={{
            fontSize: "12px",
            marginBottom: "0rem",
            display: "flex",
            justifyContent: "space-between",
            color: "#4B5563", // fallback for text-gray-600
            width:"100%"
          }}
        >
          <span>{RecentOrder?.date}</span>
          <span>{RecentOrder?.time}</span>
        </div>
          {/* Bill Meta Info */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "12px",
            marginBottom: "0.25rem",
            width:'100%'
          }}
        >
          <span style={{ display: "flex", gap: "2px" }}>
            ORD ID-<p>{RecentOrder?.orderId}</p>
          </span>
        </div>


        {/* Items Table */}
        <table style={{ width: "100%", }}>
          <thead>
            <tr style={{fontWeight:700,color:'#000'}}>
              <th style={{ textAlign: "left" }}>Sn</th>
              <th style={{ textAlign: "left" }}>Item</th>
              <th style={{ textAlign: "center" }}>Qty</th>
              <th style={{ textAlign: "right" }}>Rate</th>
              <th style={{ textAlign: "right" }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {RecentOrder?.items[0]?.length > 0 &&
              RecentOrder?.items[0]?.map((data, index) => (
                <tr key={index}>
                  <td style={{ textAlign: "left" }}>{index + 1}</td>
                  <td style={{ textAlign: "left" }}>{data.itemName?.slice(0,15)+'..'}</td>
                  <td style={{ textAlign: "center" }}>{data.quantity}</td>
                  <td style={{ textAlign: "right" }}>
                    {Math.floor(data.price)}
                  </td>
                  <td style={{ textAlign: "right" }}>
                    {Math.floor(data.price * data.quantity)}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

        {/* Summary */}
        <div
          style={{
            marginTop: "0.5rem",
            borderTop: "1px dotted black",
            paddingTop: "0.25rem",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Payment via</span>
            <span style={{ fontWeight: "bold" }}>CASH</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Price ({totalItems}-Item)</span>
            <span>₹{RecentOrder?.price}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Discount</span>
            <span>- ₹{RecentOrder?.discount}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Sub Total</span>
            <span>₹{RecentOrder?.subTotal}</span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              paddingBottom:'5px',
              borderBottom: "1px dotted #9CA3AF", // gray-400
            }}
          >
            <span>GST</span>
            <span>₹{Math.floor(RecentOrder?.tax?.gst)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>CGST</span>
            <span>₹{Math.floor(RecentOrder?.tax?.cgst)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>SGST</span>
            <span>₹{Math.floor(RecentOrder?.tax?.sgst)}</span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontWeight: "bold",
              borderTop: "1px dotted black",
              paddingTop: "0.25rem",
              marginTop: "0.25rem",
            }}
          >
            <span style={{fontWeight:900,fontSize:"0.9rem"}}>Total Amount:</span>
            <span style={{fontWeight:900,fontSize:"0.9rem"}}>₹{RecentOrder?.totalAmount}</span>
          </div>

          <div style={{ marginTop: "0.5rem", paddingBottom:'8px',   borderBottom: "1px dashed #9CA3AF" }} >
            <p style={{ textAlign: "center", fontSize:'0.7rem' }}>
              {RecentOrder?.amountInWords}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{ textAlign: "center", marginTop: "0.5rem", fontSize: "11px" }}
        >
          <p>Thank you for your visit!</p>
          <p>This software is designed by zapdine.com</p>
        </div>
      </div>
    </div>
  );
});

export default Receipt;

// <div className="w-[280px] p-0 font-mono text-[12px] mx-auto">

//       <div className="text-center mb-2">
//         <p className="font-bold text-sm text-center">
//           {Shop?.shopName || ""}
//         </p>
//         <p>{Shop?.addressLine1 || ""}</p>
//         <p className="font-bold mt-2">CASH/BILL</p>
//       </div>

//       <div className="flex justify-between text-xs mb-1">
//         <span className="flex gap-0.2">
//           ORD ID-<p>{RecentOrder?.orderId}</p>
//         </span>
//       </div>
//       <div className="text-right text-xs mb-2 flex justify-between text-gray-600">
//         <span>{RecentOrder?.date}</span>
//         <span> {RecentOrder?.time}</span>
//       </div>

//       <table className="w-full border-spacing-y-0">
//         <thead className="border-b border-black">
//           <tr className="border-b border-black">
//             <th className="text-left">Sn</th>
//             <th className="text-left">Item</th>
//             <th className="text-center">Qty</th>
//             <th className="text-right">Rate</th>
//             <th className="text-right">Total</th>
//           </tr>
//         </thead>
//         <tbody>
//           {RecentOrder?.items[0]?.length > 0 &&
//             RecentOrder?.items[0]?.map((data, index) => (
//               <tr
//                 key={index}
//                 className={index === cart.length - 1 ? "" : ""}
//               >
//                 <td>{index + 1}</td>
//                 <td className="text-left">{data.itemName}</td>
//                 <td className="text-center">{data.quantity}</td>
//                 <td className="text-right">{data.price}</td>
//                 <td className="text-right">{data.price * data.quantity}</td>
//               </tr>
//             ))}
//         </tbody>
//       </table>

//       <div className="mt-2 border-t border-dotted border-black pt-1 space-y-[2px]">
//         <div className="flex justify-between">
//           <span>Payment via</span>
//           <span className="font-bold">CASH</span>
//         </div>
//         <div className="flex justify-between">
//           <span>Price ({totalItems}-Item)</span>
//           <span>₹{RecentOrder?.price}</span>
//         </div>
//         <div className="flex justify-between">
//           <span>Discount:</span>
//           <span>- ₹{RecentOrder?.discount}</span>
//         </div>
//         <div className="flex justify-between">
//           <span>Sub Total:</span>
//           <span>₹{RecentOrder?.subTotal}</span>
//         </div>

//         <div className="flex justify-between border-b border-dotted border-gray-400">
//           <span>GST:</span>
//           <span>₹{RecentOrder?.tax?.gst}</span>
//         </div>
//         <div className="flex justify-between">
//           <span>CGST:</span>
//           <span>₹{RecentOrder?.tax?.cgst}</span>
//         </div>
//         <div className="flex justify-between">
//           <span>SGST:</span>
//           <span>₹{RecentOrder?.tax?.sgst}</span>
//         </div>

//         <div className="flex justify-between font-bold border-t border-dotted border-black pt-1 mt-1">
//           <span>Total Due:</span>
//           <span>₹{RecentOrder?.totalAmount}</span>
//         </div>

//         <div className="mt-2">
//           <p className="text-center">
//             Rupees {RecentOrder?.amountInWords} Only
//           </p>
//         </div>
//       </div>

//       <div className="text-center mt-2 text-[11px]">
//         <p>Thank you for your visit!</p>
//         <p>This software is designed by zapdine.com</p>
//       </div>
//     </div>
