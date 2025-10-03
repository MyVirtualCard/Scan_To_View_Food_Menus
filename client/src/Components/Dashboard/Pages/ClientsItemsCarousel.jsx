// import { useState,useEffect } from "react";
// import { FaEye } from "react-icons/fa";

// import { FaChevronDown, FaChevronUp } from "react-icons/fa";
// const ClientsItemsCarousel = ({ order, navigate }) => {
//   if (!order?.items?.length) return null;

//   const [showAll, setShowAll] = useState(false);
//   // Inside your component

//   const [isAboveSm, setIsAboveSm] = useState(window.innerWidth > 767);

//   useEffect(() => {
//     const handleResize = () => setIsAboveSm(window.innerWidth > 767);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const visibleCount = isAboveSm ? 4 : 2;
//   const itemsToShow = showAll
//     ? order.items
//     : order.items.slice(0, visibleCount);
//   return (
//     <div className="relative py-6 w-full">
//       {/* Grid */}
//       <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
//         {itemsToShow.map((item) => (
//           <div
//             key={item._id}
//             className="bg-white rounded-2xl p-2 shadow-md hover:shadow-xl transition duration-300 relative border border-gray-300 group"
//           >
//             {/* Image */}
//             <div className="relativew-full mx-auto  sm:w-45 h-36 sm:h-38 rounded-xl overflow-hidden border border-gray-200 mb-3 justify-center">
//               <img
//                 src={
//                   item.ImageType === "Paste_Image_Address"
//                     ? item.ImageAddress
//                     : item?.image?.url || "/placeholder.png"
//                 }
//                 alt={item.itemName}
//                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//               />
//               <div className="hidden sm:block absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition" />
//               <button
//                 onClick={() =>
//                   navigate(
//                     `/${item?.shopUsername}/product/${item?.slug || item?._id}`
//                   )
//                 }
//                 className="absolute flex items-center justify-center text-white transition sm:opacity-0 sm:group-hover:opacity-100 sm:bottom-2 sm:right-2 sm:bg-black/40 sm:rounded-full sm:p-2 inset-0 sm:inset-auto"
//               >
//                 <FaEye className="text-2xl" />
//               </button>
//             </div>

//             {/* Info */}
//             <div className="space-y-1">
//               <p className="text-sm sm:text-base font-semibold text-gray-900 truncate">
//                 {item.itemName}
//               </p>
//               {item.selectedSize?.size && (
//                 <p className="text-xs text-gray-500">
//                   Size: {item.selectedSize.size}
//                 </p>
//               )}
//               <p className="text-xs text-gray-500">
//                 Qty: {item.quantity} × {item.packOf}
//                 {item?.unit}
//               </p>
//             </div>

//             {/* Price + Status */}
//             <div className="mt-2 sm:mt-3 flex items-center justify-between">
//               <p className="text-green-600 font-bold text-sm sm:text-base">
//                 ₹
//                 {(
//                   (item.selectedSize?.offerPrice || item.finalPrice) *
//                   item.quantity
//                 ).toFixed(2)}
//               </p>
//               <span
//                 className={`px-2 py-0.5 text-[10px] sm:text-xs font-semibold rounded-full ${
//                   item.outofStock
//                     ? "bg-red-100 text-red-600"
//                     : "bg-green-100 text-green-600"
//                 }`}
//               >
//                 {item.outofStock ? "Out of Stock" : "Purchased"}
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Show All Button */}
//       {!showAll && order.items.length > visibleCount && (
//         <div className="flex justify-center mt-4">
//           <button
//             onClick={() => setShowAll(true)}
//             className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-full shadow-md hover:bg-indigo-700 hover:scale-105 transition"
//           >
//             Show All <FaChevronDown className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* Show Less Button */}
//       {showAll && (
//         <div className="flex justify-center mt-4">
//           <button
//             onClick={() => setShowAll(false)}
//             className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-full shadow-md hover:bg-indigo-700 hover:scale-105 transition"
//           >
//             <FaChevronUp className="w-4 h-4" /> Show Less
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ClientsItemsCarousel;
import { useState, useEffect, useMemo } from "react";
import { FaEye, FaChevronDown, FaChevronUp } from "react-icons/fa";

const ClientsItemsCarousel = ({ order, navigate }) => {
  if (!order?.items?.length) return null;

  const [showAll, setShowAll] = useState(false);
  const [isAboveSm, setIsAboveSm] = useState(window.innerWidth > 767);

  // 🔹 Sanitize items once when order changes
  const sanitizedItems = useMemo(() => {
    return order.items.map((item) => ({
      ...item,
      finalPrice:
        item.selectedSize?.offerPrice ||
        item.selectedSize?.price ||
        item.finalPrice ||
        0,
      outofStock: item.outOfStock ?? item.outofStock ?? false,
      imageUrl:
        item.ImageType === "Paste_Image_Address"
          ? item.ImageAddress
          : item?.image?.url || "/placeholder.png",
    }));
  }, [order.items]);

  useEffect(() => {
    const handleResize = () => setIsAboveSm(window.innerWidth > 767);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleCount = isAboveSm ? 4 : 2;
  const itemsToShow = showAll
    ? sanitizedItems
    : sanitizedItems.slice(0, visibleCount);

  return (
    <div className="relative py-4 w-full">
      {/* Compact List */}
      {!showAll && (
       <div className="overflow-x-auto">
  <table className="w-full border border-gray-200 rounded-sm overflow-hidden shadow-sm">
    <thead className="bg-violet-400 text-white text-sm">
      <tr>
        <th className="px-3 py-2 text-left font-semibold">Item</th>
        <th className="px-3 py-2 text-center font-semibold">Size</th>
        <th className="px-3 py-2 text-center font-semibold">Qty</th>
        <th className="px-3 py-2 text-right font-semibold">Price</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-gray-300">
      {itemsToShow.map((item) => (
        <tr
          key={item._id}
          className="hover:bg-gray-50 bg-gray-200 transition-colors duration-200"
        >
          {/* Item Name */}
          <td className="px-3 py-2 text-sm font-medium text-gray-800 truncate">
            {item.itemName}
          </td>

          {/* Size */}
          <td className="px-3 py-2 text-center text-xs text-gray-500">
            {item.selectedSize?.size ? item.selectedSize.size : "--"}
          </td>

          {/* Qty */}
          <td className="px-3 py-2 text-center text-xs text-gray-600">
            {item.selectedSize?.size
              ? item.quantity
              : `${item.quantity} × ${item.packOf}${item?.unit || ""}`}
          </td>

          {/* Price */}
          <td className="px-3 py-2 text-right text-green-600 font-semibold text-sm">
            ₹{(item.finalPrice * item.quantity).toFixed(2)}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

      )}

      {/* Expanded Grid */}
      {showAll && (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-6 gap-4">
          {itemsToShow.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl p-2 shadow-md hover:shadow-xl transition duration-300 relative border border-gray-300 group"
            >
              {/* Image */}
              <div className="relative w-full h-46 sm:h-40 rounded-xl overflow-hidden border border-gray-200 mb-3">
                <img
                  src={item.imageUrl}
                  alt={item.itemName}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="hidden sm:block absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition" />
                <button
                  onClick={() =>
                    navigate(
                      `/${item?.shopUsername}/product/${
                        item?.slug || item?._id
                      }`
                    )
                  }
                  className="absolute flex items-center justify-center text-white transition sm:opacity-0 sm:group-hover:opacity-100 sm:bottom-2 sm:right-2 sm:bg-black/40 sm:rounded-full sm:p-2 inset-0 sm:inset-auto"
                >
                  <FaEye className="text-2xl" />
                </button>
              </div>

              {/* Info */}
              <div className="space-y-1">
                <p className="text-sm sm:text-base font-semibold text-gray-900 truncate">
                  {item.itemName}
                </p>
                {item.selectedSize?.size && (
                  <p className="text-xs text-gray-500">
                    Size: {item.selectedSize.size}
                  </p>
                )}
                <p className="text-xs text-gray-500">
                   {item.selectedSize?.size ?  
                  <span className="text-xs text-gray-500">
                Qty: {item.quantity}
              </span>
              :     <span className="text-xs text-gray-500">
                Qty: {item.quantity}  × {item.packOf}
                {item?.unit}
              </span>}
                </p>
              </div>

              {/* Price + Status */}
              <div className="mt-2 sm:mt-3 flex items-center justify-between">
                <p className="text-green-600 font-bold text-sm sm:text-base">
                  ₹{(item.finalPrice * item.quantity).toFixed(2)}
                </p>
                <span
                  className={`px-2 py-0.5 text-[10px] sm:text-xs font-semibold rounded-full ${
                    item.outofStock
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {item.outofStock ? "Out of Stock" : "Purchased"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Toggle Buttons */}
      {!showAll && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setShowAll(true)}
            className="flex items-center gap-2 px-4 py-2  text-blue-500 rounded-full  hover:scale-105 transition text-xs"
          >
            Show full Details <FaChevronDown className="w-4 h-4" />
          </button>
        </div>
      )}

      {showAll && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setShowAll(false)}
              className="flex items-center gap-2 px-4 py-2  text-blue-500 rounded-full  hover:scale-105 transition text-xs"
          >
            <FaChevronUp className="w-4 h-4" /> Show Less Details
          </button>
        </div>
      )}
    </div>
  );
};

export default ClientsItemsCarousel;