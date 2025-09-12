// import { motion, AnimatePresence } from "framer-motion";
// import { IoMdAdd } from "react-icons/io";

// const ProductTable = ({
//   products,
//   setItemFormToggle,
//   setItemEditFormToggle,
//   setSingleItemId,
//   HandleDelete,
// }) => {
//   return (
//     <div className=" bg-white shadow rounded-lg py-4">
//       {/* Table */}
//       <div className="overflow-x-auto w-full rounded-lg">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-600 text-white font-medium">
//             <tr>
//               <th className="px-2 py-3 text-center font-medium text-[0.9rem]">
//                 S.No
//               </th>
//               <th className="px-4 py-3 text-center font-medium text-[0.9rem]">
//                 Image
//               </th>
//               <th className="px-4 py-3 text-left font-medium text-[0.9rem]">
//                 Product Name
//               </th>
//               <th className="px-4 py-3 text-center font-medium text-[0.9rem]">
//                 MRP Price
//               </th>
//               <th className="px-4 py-3 text-center font-medium text-[0.9rem]">
//                 Offer Price
//               </th>
//               <th className="px-4 py-3 text-center font-medium text-[0.9rem]">
//                 Stock / Qty
//               </th>
//               <th className="px-4 py-3 text-center font-medium text-[0.9rem]">
//                 Unit / Size
//               </th>

//               <th className="px-4 py-3 text-center font-medium text-[0.9rem]">
//                 Actions
//               </th>
//             </tr>
//           </thead>

//           <tbody className="bg-gray-100 divide-y divide-gray-200">
//             <AnimatePresence>
//               {products?.length > 0 ? (
//                 products.map((data, index) => (
//                   <motion.tr
//                     key={data._id}
//                     className="text-sm text-gray-700"
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -20 }}
//                     transition={{ duration: 0.3, delay: index * 0.05 }}
//                   >
//                     <td className="px-2 py-3 text-center">{index + 1}</td>

//                     <td className="px-2 py-3 text-center">
//                       {data.ImageType === "Upload_Image" && data.image?.url && (
//                         <img
//                           src={data.image.url}
//                           alt="item"
//                           className="w-auto h-16 object-cover rounded mx-auto shadow-sm"
//                         />
//                       )}
//                       {data.ImageType === "Paste_Image_Address" &&
//                         data.ImageAddress && (
//                           <img
//                             src={data.ImageAddress}
//                             alt="item"
//                             className="w-auto h-16 object-cover rounded mx-auto shadow-sm"
//                           />
//                         )}
//                       {data.ImageType === "Icon_Link" && data.IconLink && (
//                         <img
//                           src={data.IconLink}
//                           alt="icon"
//                           className="w-auto h-16 object-cover rounded mx-auto shadow-sm"
//                         />
//                       )}
//                     </td>

//                     <td className="px-4 py-3 text-left">{data.itemName}</td>

//                     <td className="px-2 py-3 text-center font-semibold">₹{data.price}</td>
//                     <td className="px-2 py-3 text-center">
//                       {data.offerPrice ? `₹${data.offerPrice}` : "-"}
//                     </td>
//                     <td className="px-2 py-3 text-center">
//                       {data.productType === "Grocery" && <>
//                       {data.stock}/{data.qty}
//                       </> }
//                     </td>
//                     <td className="px-2 py-3 text-center">
//                       {data.productType === "Grocery" && data.unit
//                         ? data.unit
//                         : data.productType === "Clothing" &&
//                           data.size?.length > 0
//                         ? data.size.join(", ")
//                         : "-"}
//                     </td>

//                     <td className="px-2 py-3 text-center">
//                       <div className="flex justify-center items-center gap-4">
//                         <button
//                           className="text-red-600 hover:text-red-800"
//                           onClick={() =>
//                             HandleDelete(data.categoryName, data._id)
//                           }
//                         >
//                           Delete
//                         </button>
//                         <button
//                           className="text-indigo-600 hover:text-indigo-900"
//                           onClick={() => {
//                             setItemEditFormToggle(true);
//                             setSingleItemId(data.slug);
//                           }}
//                         >
//                           Edit
//                         </button>
//                       </div>
//                     </td>
//                   </motion.tr>
//                 ))
//               ) : (
//                 <tr className="bg-gray-200">
//                   <td
//                     colSpan={11}
//                     className="px-4 py-3 text-center text-orange-500"
//                   >
//                     Nothing to see... yet. Add your Item!
//                   </td>
//                 </tr>
//               )}
//             </AnimatePresence>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ProductTable;
import { motion, AnimatePresence } from "framer-motion";
import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
const ProductTable = ({
  products,
  setItemFormToggle,
  setItemEditFormToggle,
  setSingleItemId,
  HandleDelete,
}) => {
  return (
    <div className="bg-white shadow rounded-lg py-4">
      {/* Table */}
      <div className="overflow-x-auto w-full rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          {/* Header */}
          <thead className="bg-gray-600 text-white font-medium">
            <tr>
              <th className="px-2 py-3 text-center text-[0.9rem]">S.No</th>
              <th className="px-4 py-3 text-center text-[0.9rem]">Image</th>
              <th className="px-4 py-3 text-left text-[0.9rem]">
                Product Name
              </th>
              <th className="px-4 py-3 text-center text-[0.9rem]">MRP Price</th>
              <th className="px-4 py-3 text-center text-[0.9rem]">
                Offer Price
              </th>
              <th className="px-4 py-3 text-center text-[0.9rem]">Details</th>
              <th className="px-4 py-3 text-center text-[0.9rem]">Actions</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="bg-gray-100 divide-y divide-gray-200">
            <AnimatePresence>
              {products?.length > 0 ? (
                products.map((data, index) => (
                  <motion.tr
                    key={data._id}
                    className="text-sm text-gray-700"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    {/* Serial No */}
                    <td className="px-2 py-3 text-center">{index + 1}</td>

                    {/* Product Image */}
                    <td className="px-2 py-3 text-center">
                      {data.ImageType === "Upload_Image" && data.image?.url && (
                        <img
                          src={data.image.url}
                          alt="item"
                          className="w-auto h-16 object-cover rounded mx-auto shadow-sm"
                        />
                      )}
                      {data.ImageType === "Paste_Image_Address" &&
                        data.ImageAddress && (
                          <img
                            src={data.ImageAddress}
                            alt="item"
                            className="w-auto h-16 object-cover rounded mx-auto shadow-sm"
                          />
                        )}
                      {data.ImageType === "Icon_Link" && data.IconLink && (
                        <img
                          src={data.IconLink}
                          alt="icon"
                          className="w-auto h-16 object-cover rounded mx-auto shadow-sm"
                        />
                      )}
                    </td>

                    {/* Product Name */}
                    <td className="px-4 py-3 text-left">{data.itemName}</td>

                    {/* Prices */}
                    <td className="px-2 py-3 text-center font-semibold">
                      {data.productType === "Grocery" && `₹${data.price}`}
                      {data.productType === "Electronics" && `₹${data.price}`}
                      {/* Clothing Product Details */}
                      {data.productType === "Clothing" && (
                        <div className="flex flex-row gap-1 justify-center">
                          {data.sizes?.length > 0 ? (
                            data.sizes.map((s) => (
                              <div
                                key={s._id.$oid}
                                className="flex justify-between items-center text-xs bg-white px-2 py-1 rounded shadow-sm"
                              >
                                <span className="text-gray-700 flex flex-col gap-0">
                                  <small>{s.size}</small>₹{s.price}
                                </span>
                              </div>
                            ))
                          ) : (
                            <span>-</span>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="px-2 py-3 text-center text-green-700 font-semibold">
                      {data.productType === "Grocery" && <>
                      {data.offerPrice ? '₹'+data.offerPrice : <span className="text-gray-500">-</span>}
                      </>}
                      {data.productType === "Electronics" &&
                        `₹${data.offerPrice}`}
                      {/* Clothing Product Details */}
                      {data.productType === "Clothing" && (
                        <div className="flex flex-row gap-1 justify-center">
                          {data.sizes?.length > 0 ? (
                            data.sizes.map((s) => (
                              <div
                                key={s._id.$oid}
                                className="flex justify-between items-center text-xs rounded shadow-sm"
                              >
                                {s.offerPrice && (
                                  <span className="text-white flex flex-col gap-0 bg-green-700 px-2 py-1 rounded-sm ">
                                    <small>{s.size}</small>₹{s.offerPrice}
                                  </span>
                                )}
                              </div>
                            ))
                          ) : (
                            <span className="text-gray-500">-</span>
                          )}
                        </div>
                      )}
                    </td>

                    {/* Dynamic Product Info */}
                    <td className="px-2 py-3 text-center">
                      {data.productType === "Grocery" && (
                        <span>
                          Stock: {data.stock}/{data.qty} | Unit:{" "}
                          {data.unit || "-"}
                        </span>
                      )}
                      {/* Clothing Product Details */}
                      {data.productType === "Clothing" && (
                        <div className="flex flex-row justify-center gap-1">
                          {data.sizes?.length > 0 ? (
                            data.sizes.map((s) => (
                              <div
                                key={s._id.$oid}
                                className="flex justify-between flex-col items-center text-xs bg-white px-2 py-1 rounded shadow-sm"
                              >
                                <small>{s.size}</small>
                                <span className="text-gray-600 text-xs">
                                  Stock: {s.stock}
                                </span>
                              </div>
                            ))
                          ) : (
                            <span>-</span>
                          )}
                        </div>
                      )}

                      {data.productType === "Electronics" && (
                        <span>
                          Warranty: {data.warranty || "-"}
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-2 py-3 text-center">
                      <div className="flex justify-center items-center gap-4">
                        <button
                          className="text-red-600 hover:text-red-800 flex justify-center place-items-center gap-0"
                          onClick={() =>
                            HandleDelete(data.categoryName, data._id)
                          }
                        >
                        <MdDeleteOutline/>  Delete
                        </button>
                        <button
                          className="text-indigo-600 hover:text-indigo-900 flex justify-center place-items-center gap-0"
                          onClick={() => {
                            setItemEditFormToggle(true);
                            setSingleItemId(data.slug);
                          }}
                        >
                         <CiEdit/> Edit
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr className="bg-gray-200">
                  <td
                    colSpan={7}
                    className="px-4 py-3 text-center text-orange-500"
                  >
                    Nothing to see... yet. Add your Item!
                  </td>
                </tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;
