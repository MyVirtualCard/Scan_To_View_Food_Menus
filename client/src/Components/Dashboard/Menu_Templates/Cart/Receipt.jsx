// import React, { forwardRef } from "react";

// const Receipt = forwardRef(
//   (
//     {Shop,RecentOrder,cart,totalItems },ref
//   ) => {
//     return (
//       <div
//      ref={ref} // 🔥 critical: goes directly on DOM node
//       className="receipt bill_box"
//       style={{
//         fontFamily: '"Courier New", Courier, monospace',
//         fontSize: "12px",
//         width: "300px",
//         maxWidth: "300px",
//         padding: "10px",
//         lineHeight: "1.5",
//         backgroundColor: "white",
//         color: "black",
//         margin: "0 auto",
//       }}
//       >
      
//           <div
//             className="w-[280px] p-0 font-mono text-[12px]  mx-auto"
//             id="print-section"
//           >
//             {/* Header */}
//             <div className="text-center mb-2">
//               <p className="font-bold text-sm text-center">
//                 {Shop?.shopName || ""}
//               </p>
//               <p>{Shop?.addressLine1 || ""}</p>
//               <p className="font-bold mt-2">CASH/BILL</p>
//             </div>

//             {/* Bill Meta Info */}
//             <div className="flex justify-between text-xs mb-1">
//               <span className="flex  gap-0.2">
//                 ORD ID-<p>{RecentOrder?.orderId}</p>
//               </span>
//             </div>
//             <div className="text-right text-xs mb-2 flex justify-between text-gray-600">
//               <span>{RecentOrder?.date}</span>
//               <span> {RecentOrder?.time}</span>
//             </div>

//             {/* Items Table */}
//             <table className="w-full border-spacing-y-0">
//               <thead className="border-b border-black">
//                 <tr className="border-b border-black">
//                   <th className="text-left">Sn</th>
//                   <th className="text-left">Item</th>
//                   <th className="text-center">Qty</th>
//                   <th className="text-right">Rate</th>
//                   <th className="text-right">Total</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {RecentOrder?.items[0]?.length > 0 &&
//                   RecentOrder?.items[0]?.map((data, index) => (
//                     <tr
//                       key={index}
//                       className={index === cart.length - 1 ? "" : ""}
//                     >
//                       <td>{index + 1}</td>
//                       <td className="text-left">{data.itemName}</td>
//                       <td className="text-center">{data.quantity}</td>
//                       <td className="text-right">{data.price}</td>
//                       <td className="text-right">
//                         {data.price * data.quantity}
//                       </td>
//                     </tr>
//                   ))}
//               </tbody>
//             </table>

//             {/* Summary */}
//             <div className="mt-2 border-t border-dotted border-black pt-1 space-y-[2px]">
//               <div className="flex justify-between">
//                 <span>Payment via</span>
//                 <span className="font-bold">CASH</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>Price ({totalItems}-Item)</span>
//                 <span>₹{RecentOrder?.price}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>Discount:</span>
//                 <span>- ₹{RecentOrder?.discount}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>Sub Total:</span>
//                 <span>₹{RecentOrder?.subTotal}</span>
//               </div>

//               <div className="flex justify-between  border-b border-dotted border-gray-400">
//                 <span>GST:</span>
//                 <span>₹{RecentOrder?.tax?.gst}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>CGST:</span>
//                 <span>₹{RecentOrder?.tax?.cgst}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>SGST:</span>
//                 <span>₹{RecentOrder?.tax?.sgst}</span>
//               </div>

//               <div className="flex justify-between font-bold border-t border-dotted border-black pt-1 mt-1">
//                 <span>Total Due:</span>
//                 <span>₹{RecentOrder?.totalAmount}</span>
//               </div>

//               <div className="mt-2">
//                 <p className="text-center">
//                   Rupees {RecentOrder?.amountInWords} Only
//                 </p>
//               </div>
//             </div>

//             {/* Footer */}
//             <div className="text-center mt-2 text-[11px]">
//               <p>Thank you for your visit!</p>
//               <p>This software is designed by zapdine.com</p>
//             </div>
//           </div>
       
//       </div>
//     );
//   }
// );

// export default Receipt;


import React, { forwardRef, useState,useRef } from "react";
import { IoMdBluetooth } from "react-icons/io";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
const Receipt = forwardRef(
  ({ Shop, RecentOrder, cart, totalItems }, ref) => {

    const [isPrinting, setIsPrinting] = useState(false);
    const [printerStatus, setPrinterStatus] = useState('');

    const printViaBluetooth = async () => {
      if (!navigator.bluetooth) {
        setPrinterStatus('Web Bluetooth not supported in this browser');
        return;
      }

      setIsPrinting(true);
      setPrinterStatus('Connecting to printer...');

      try {
        // 1. Connect to Bluetooth device
        const device = await navigator.bluetooth.requestDevice({
          acceptAllDevices: true,
          optionalServices: ['000018f0-0000-1000-8000-00805f9b34fb'] // Common thermal printer service
        });

        setPrinterStatus('Connecting to GATT server...');
        const server = await device.gatt.connect();

        // 2. Get the printer service
        setPrinterStatus('Getting printer service...');
        const service = await server.getPrimaryService('000018f0-0000-1000-8000-00805f9b34fb');

        // 3. Get the characteristic for writing data
        setPrinterStatus('Getting printer characteristic...');
        const characteristic = await service.getCharacteristic('00002af1-0000-1000-8000-00805f9b34fb');

        // 4. Prepare receipt data (ESC/POS commands)
        const receiptData = prepareReceiptData();
        
        // 5. Send data to printer
        setPrinterStatus('Printing...');
        await characteristic.writeValue(receiptData);
        
        setPrinterStatus('Print completed successfully!');
      } catch (error) {
        setPrinterStatus(`Error: ${error.message}`);
      } finally {
        setIsPrinting(false);
      }
    };

    const prepareReceiptData = () => {
      // Basic ESC/POS commands for thermal printer
      const commands = [];
      
      // Initialize printer
      commands.push(0x1B, 0x40); // ESC @ - Initialize
      
      // Set alignment center
      commands.push(0x1B, 0x61, 0x01); // ESC a 1
      
      // Header
      commands.push(...toBytes(`${Shop?.shopName || ""}\n`));
      commands.push(...toBytes(`${Shop?.addressLine1 || ""}\n`));
      commands.push(...toBytes("CASH/BILL\n\n"));
      
      // Order info
      commands.push(...toBytes(`ORD ID-${RecentOrder?.orderId}\n`));
      commands.push(...toBytes(`${RecentOrder?.date} ${RecentOrder?.time}\n\n`));
      
      // Items table header
      commands.push(0x1B, 0x61, 0x00); // Left align
      commands.push(...toBytes("Sn  Item                  Qty  Rate  Total\n"));
      commands.push(...toBytes("----------------------------------------\n"));
      
      // Items
      RecentOrder?.items[0]?.forEach((data, index) => {
        const line = [
          `${index + 1}`.padEnd(3),
          data.itemName.padEnd(20),
          data.quantity.toString().padStart(3),
          data.price.toString().padStart(5),
          (data.price * data.quantity).toString().padStart(6)
        ].join('  ');
        commands.push(...toBytes(`${line}\n`));
      });
      
      commands.push(...toBytes("\n"));
      
      // Summary
      commands.push(...toBytes(`Payment via:          CASH\n`));
      commands.push(...toBytes(`Price (${totalItems}-Item):    ₹${RecentOrder?.price}\n`));
      commands.push(...toBytes(`Discount:            -₹${RecentOrder?.discount}\n`));
      commands.push(...toBytes(`Sub Total:            ₹${RecentOrder?.subTotal}\n`));
      commands.push(...toBytes(`GST:                  ₹${RecentOrder?.tax?.gst}\n`));
      commands.push(...toBytes(`CGST:                 ₹${RecentOrder?.tax?.cgst}\n`));
      commands.push(...toBytes(`SGST:                 ₹${RecentOrder?.tax?.sgst}\n`));
      commands.push(...toBytes(`Total Due:            ₹${RecentOrder?.totalAmount}\n\n`));
      
      commands.push(0x1B, 0x61, 0x01); // Center align
      commands.push(...toBytes(`Rupees ${RecentOrder?.amountInWords} Only\n\n`));
      commands.push(...toBytes("Thank you for your visit!\n"));
      commands.push(...toBytes("This software is designed by zapdine.com\n"));
      
      // Cut paper (partial cut)
      commands.push(0x1D, 0x56, 0x41, 0x10); // GS V 65 0
      
      return new Uint8Array(commands);
    };

    const toBytes = (str) => {
      return [...str].map(c => c.charCodeAt(0));
    };
      const receiptRef = useRef(null);
    const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const shareAsPDF = async () => {
    setIsGenerating(true);
    setError(null);
    
    try {
      // 1. Convert receipt to canvas
        const canvas = await html2canvas(receiptRef.current, {
      scale: 2,
      backgroundColor: "#ffffff",
      logging: true,
      useCORS: true,
      ignoreElements: (element) => {
        // Skip elements with unsupported color functions
        const styles = window.getComputedStyle(element);
        return styles.background.includes('oklch(') || 
               styles.color.includes('oklch(');
      }
    });
      // 2. Create PDF
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [80, 200]
      });
      
      pdf.addImage(canvas, "PNG", 0, 0, 80, 0, undefined, "FAST");
      
      // 3. Get PDF blob
      const pdfBlob = pdf.output("blob");
      
      // 4. Try native share first
      if (navigator.share && navigator.canShare?.({ files: [pdfBlob] })) {
        await navigator.share({
          files: [new File([pdfBlob], "receipt.pdf", { type: "application/pdf" })],
          title: "Your Receipt",
          text: "Here's your receipt from Eaton Blankenship"
        }).catch(shareError => {
          throw new Error(`Sharing failed: ${shareError.message}`);
        });
      } else {
        // Fallback for desktop
        const pdfUrl = URL.createObjectURL(pdfBlob);
        window.open(`https://wa.me/?text=Here's%20your%20receipt%20from%20Eaton%20Blankenship&file=${pdfUrl}`, "_blank");
      }
    } catch (error) {
      console.error("Receipt sharing error:", error);
      setError({
        message: "Failed to share receipt",
        details: error.message,
        type: "sharing_error"
      });
      
      // Show user-friendly error message
      alert(`Could not share receipt: ${error.message || "Please try again later"}`);
    } finally {
      setIsGenerating(false);
    }
  };

    return (
      <div>
        <div
          ref={receiptRef}
          className="receipt bill_box"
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
          }}
        >
          <div
            className="w-[280px] p-0 font-mono text-[12px] mx-auto"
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
              <span className="flex gap-0.2">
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

              <div className="flex justify-between border-b border-dotted border-gray-400">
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

        {/* Print Controls */}
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button 
            onClick={printViaBluetooth} 
            disabled={isPrinting}
            style={{ 
              padding: '10px 20px', 
              margin: '0 5px',
              backgroundColor: isPrinting ? '#ccc' : '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize:"0.8rem"
            }}
          >
            {isPrinting ? 'Printing...' :`Print via Bluetooth`}
          </button>
          <p style={{ marginTop: '10px', color: '#666' }}>{printerStatus}</p>
        </div>
            {/* Share Button */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button
          onClick={shareAsPDF}
          disabled={isGenerating}
          style={{
            padding: "10px 20px",
            backgroundColor: isGenerating ? "#ccc" : "#25D366",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "bold"
          }}
        >
          {isGenerating ? "Generating PDF..." : "Share as PDF via WhatsApp"}
        </button>
      </div>
      </div>
    );
  }
);

export default Receipt;