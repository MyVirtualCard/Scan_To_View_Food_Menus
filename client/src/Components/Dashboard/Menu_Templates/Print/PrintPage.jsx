import { useRef } from "react";
import ReactToPrint from "react-to-print";
import Bill from "../Bill";

const PrintPage = ({ Shop }) => {
  const componentRef = useRef();

  return (
    <div>
      {/* Print Trigger Button */}
      <ReactToPrint
        trigger={() => <button>Print</button>}
        content={() => componentRef.current}
      />

      {/* Bill to be printed */}
      <div
        style={{
          visibility: "hidden",
          height: 0,
          overflow: "hidden",
          position: "absolute",
        }}
      >
        <Bill ref={componentRef} Shop={Shop} />
      </div>
    </div>
  );
};

export default PrintPage;
