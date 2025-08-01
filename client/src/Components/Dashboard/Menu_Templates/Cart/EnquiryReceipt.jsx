import React, { forwardRef } from "react";

const EnquiryReceipt = forwardRef((props, ref) => {
  let { Shop, RecentEnquiry, cart, totalItems,RecentOrder } = props;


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
            src={RecentEnquiry?.logo}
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
        
        </div>
           <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "12px",
            marginBottom: "0.25rem",
            marginTop:'2rem',
            width:'100%'
          }}
        >
          <span style={{ display: "flex", gap: "2px" }}>
            ORD ID-<p>{RecentEnquiry?.enquiryId}</p>
          </span>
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
          <span>{RecentEnquiry?.date}</span>
          <span>{RecentEnquiry?.time}</span>
        </div>
        {/* user info */}
          <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "12px",
            marginTop:'0.5rem' ,
            width:'100%'
          }}
        >
          <div className="left">
             <p>{RecentEnquiry?.fullname|| ''}</p>
          </div>
          <div className="right">
           <p>{RecentEnquiry?.mobilenumber || ''}</p>
          </div>
        
        </div>
        <div className="address">
             <p>{`${RecentEnquiry?.street || ''} ,
              ${RecentEnquiry?.state},
              ${RecentEnquiry?.pin}`}
              </p>
        </div>


          {/* Bill Meta Info */}
     


        {/* Items Table */}
        <table style={{ width: "100%", marginTop:'1rem' }}>
          <thead>
            <tr style={{fontWeight:700,color:'#000'}}>
              <th style={{ textAlign: "left" }}>Sn</th>
                 <th style={{ textAlign: "left" }}>Image</th>
              <th style={{ textAlign: "left" }}>Item</th>
          
              
            </tr>
          </thead>
          <tbody >
            {RecentEnquiry?.items[0]?.length > 0 &&
              RecentEnquiry?.items[0]?.map((data, index) => (
                <tr key={index} style={{ padding: "6px 0" }}>
                  <td style={{ textAlign: "left", padding: "6px 4px" }}>{index + 1}</td>
                  <td style={{ textAlign: "left", padding: "6px 4px" }}>
                
           {data.ImageType === "Upload_Image" &&
                                    data?.image?.url && (
                                      <img
                                        src={data.image.url}
                                        alt="uploaded"
                                       style={{ width: "40px", height: "40px", borderRadius: "2px" ,objectFit:'cover',objectPosition:'center'}}
                                      />
                                    )}

                                  {data.ImageType === "Paste_Image_Address" &&
                                    data?.ImageAddress?.length > 0 && (
                                      <img
                                        src={data.ImageAddress}
                                        alt="pasted"
                                         style={{ width: "40px", height: "40px", borderRadius: "2px" ,objectFit:'cover',objectPosition:'center'}}
                                      />
                                    )}

                                  {data.ImageType === "Icon_Link" &&
                                    data?.IconLink?.length > 0 && (
                                      <img
                                        src={data.IconLink}
                                        alt="icon"
                                         style={{ width: "40px", height: "40px", borderRadius: "2px" ,objectFit:'cover',objectPosition:'center'}}
                                      />
                                    )}
                  </td>
                  <td style={{ textAlign: "left", padding: "6px 4px" }}>{data.itemName?.slice(0,25)+'..'}</td>
                  
                </tr>
              ))}
          </tbody>
        </table>

        {/* Summary */}
        <div
          style={{
            marginTop: "0.5rem",
          
            paddingTop: "0.25rem",
          }}
        >
         
        
      
      

        
     

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontWeight: "bold",
           
              paddingTop: "0.25rem",
              marginTop: "0.25rem",
            }}
          >
            <span style={{fontWeight:900,fontSize:"0.9rem"}}>Total Product Enquiry :</span>
            <span style={{fontWeight:900,fontSize:"0.9rem"}}>{RecentEnquiry?.items[0]?.length}</span>
          </div>

          <div style={{ marginTop: "0.5rem", paddingBottom:'8px',   borderBottom: "1px dashed #9CA3AF" }} >
            {/* <p style={{ textAlign: "center", fontSize:'0.7rem' }}>
              {RecentEnquiry?.amountInWords}
            </p> */}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{ width:'100%', textAlign: "center", marginTop: "0.5rem", fontSize: "11px" }}
        >
          <p>Thank you for your visit!</p>
          <p>This software is designed by onlineshop4u.in</p>
        </div>
      </div>
    </div>
  );
});

export default EnquiryReceipt;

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
//           ORD ID-<p>{RecentEnquiry?.orderId}</p>
//         </span>
//       </div>
//       <div className="text-right text-xs mb-2 flex justify-between text-gray-600">
//         <span>{RecentEnquiry?.date}</span>
//         <span> {RecentEnquiry?.time}</span>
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
//           {RecentEnquiry?.items[0]?.length > 0 &&
//             RecentEnquiry?.items[0]?.map((data, index) => (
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
//           <span>₹{RecentEnquiry?.price}</span>
//         </div>
//         <div className="flex justify-between">
//           <span>Discount:</span>
//           <span>- ₹{RecentEnquiry?.discount}</span>
//         </div>
//         <div className="flex justify-between">
//           <span>Sub Total:</span>
//           <span>₹{RecentEnquiry?.subTotal}</span>
//         </div>

//         <div className="flex justify-between border-b border-dotted border-gray-400">
//           <span>GST:</span>
//           <span>₹{RecentEnquiry?.tax?.gst}</span>
//         </div>
//         <div className="flex justify-between">
//           <span>CGST:</span>
//           <span>₹{RecentEnquiry?.tax?.cgst}</span>
//         </div>
//         <div className="flex justify-between">
//           <span>SGST:</span>
//           <span>₹{RecentEnquiry?.tax?.sgst}</span>
//         </div>

//         <div className="flex justify-between font-bold border-t border-dotted border-black pt-1 mt-1">
//           <span>Total Due:</span>
//           <span>₹{RecentEnquiry?.totalAmount}</span>
//         </div>

//         <div className="mt-2">
//           <p className="text-center">
//             Rupees {RecentEnquiry?.amountInWords} Only
//           </p>
//         </div>
//       </div>

//       <div className="text-center mt-2 text-[11px]">
//         <p>Thank you for your visit!</p>
//         <p>This software is designed by zapdine.com</p>
//       </div>
//     </div>
