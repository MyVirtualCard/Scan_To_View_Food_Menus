import { useRef } from "react";
import { useReactToPrint } from 'react-to-print';
import Bill from "../Bill";

const PrintPage = ({ Shop }) => {
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });
  return (
    <div>
      {/* Bill to be printed */}
      <div
   
      >
         <button onClick={handlePrint}>🖨️ Print</button>
        <Bill ref={componentRef} Shop={Shop} />
      </div>
    </div>
  );
};

export default PrintPage;
