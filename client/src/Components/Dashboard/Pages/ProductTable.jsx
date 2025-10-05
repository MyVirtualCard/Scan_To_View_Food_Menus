import { motion, AnimatePresence } from "framer-motion";
import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { MdInventory } from "react-icons/md";
import { useState } from "react";
const ProductTable = ({
  products,
  setItemFormToggle,
  setItemEditFormToggle,
  setSingleItemId,
  HandleDelete,
}) => {
  const [loadingProducts, setLoadingProducts] = useState(false);
  return (
    <div className="bg-white shadow rounded-lg py-4">
      {/* TABLE VIEW - Desktop */}
      <div className="hidden md:block overflow-x-auto w-full rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          {/* Header */}
          <thead className="bg-gray-600 text-white font-medium">
            <tr>
              <th className="px-2 py-3 text-center text-[0.9rem]">S.No</th>
              <th className="px-4 py-3 text-center text-[0.9rem]">Image</th>
              <th className="px-4 py-3 text-left text-[0.9rem]">
                Product Name
              </th>
              <th className="px-4 py-3 text-center text-[0.9rem]">MRP</th>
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
                      <img
                        src={
                          data.ImageType === "Upload_Image" && data.image?.url
                            ? data.image.url
                            : data.ImageType === "Paste_Image_Address" &&
                              data.ImageAddress
                            ? data.ImageAddress
                            : data.ImageType === "Icon_Link" && data.IconLink
                            ? data.IconLink
                            : "https://via.placeholder.com/100"
                        }
                        alt={data.itemName}
                        className="w-auto h-16 object-cover rounded mx-auto shadow-sm"
                      />
                    </td>

                    {/* Product Name */}
                    <td className="px-4 py-3 text-left font-medium text-gray-800">
                      {data.itemName}
                    </td>

                    {/* MRP */}
                    <td className="px-2 py-3 text-center font-semibold text-gray-800">
                      {data.productType === "Clothing" &&
                      data.sizes?.length > 0 ? (
                        <div className="flex flex-wrap gap-1 justify-center">
                          {data.sizes.map((s, i) => (
                            <div
                              key={i}
                              className="bg-white px-2 py-1 rounded shadow-sm text-xs border"
                            >
                              <small>{s.size}</small> ₹{s.price}
                            </div>
                          ))}
                        </div>
                      ) : (
                        `₹${data.price || "-"}`
                      )}
                    </td>

                    {/* Offer Price */}
                    <td className="px-2 py-3 text-center text-green-700 font-semibold">
                      {data.productType === "Clothing" &&
                      data.sizes?.length > 0 ? (
                        <div className="flex flex-wrap gap-1 justify-center">
                          {data.sizes.map(
                            (s, i) =>
                              s.offerPrice && (
                                <div
                                  key={i}
                                  className="bg-green-700 text-white px-2 py-1 rounded text-xs"
                                >
                                  <small>{s.size}</small> ₹{s.offerPrice}
                                </div>
                              )
                          )}
                        </div>
                      ) : data.offerPrice ? (
                        `₹${data.offerPrice}`
                      ) : (
                        <span className="text-gray-500">-</span>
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

                      {data.productType === "Clothing" && (
                        <div className="flex flex-wrap justify-center gap-1">
                          {data.sizes?.length > 0 ? (
                            data.sizes.map((s, i) => (
                              <div
                                key={i}
                                className="flex flex-col items-center text-xs bg-white px-2 py-1 rounded shadow-sm"
                              >
                                <small>{s.size}</small>
                                <span className="text-gray-600">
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
                        <span>Warranty: {data.warranty || "-"}</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-2 py-3 text-center">
                      <div className="flex justify-center items-center gap-4">
                        <button
                          className="text-red-600 hover:text-red-800 flex items-center gap-1"
                          onClick={() => HandleDelete(data._id)}
                        >
                          <MdDeleteOutline /> Delete
                        </button>
                        <button
                          className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1"
                          onClick={() => {
                            setItemEditFormToggle(true);
                            setSingleItemId(data.slug);
                          }}
                        >
                          <CiEdit /> Edit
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

      {/* CARD VIEW - Mobile */}
      <div className="block md:hidden space-y-4 mt-4 mb-7">
        {products.length > 0 && 
        <div className="w-full mb-1">
          <div className="bg-white shadow-sm rounded-md p-3 flex items-center justify-between border border-gray-200">
            <h2 className="text-gray-800 font-semibold text-sm sm:text-base flex items-center gap-2">
              <MdInventory className="text-blue-500" /> Total Products
            </h2>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={products.length} // triggers animation on change
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-blue-100 text-blue-800 font-medium px-3 py-1 rounded-full text-xs sm:text-sm"
              >
                {products.length}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
        }
        

        <AnimatePresence>
          {loadingProducts ? (
            Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={i}
                className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm relative animate-pulse"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <div className="absolute top-2 left-2 bg-gray-300 rounded-full w-6 h-6"></div>
                <div className="flex gap-4 items-center">
                  <div className="w-20 h-20 bg-gray-300 rounded-md"></div>
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                  <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                </div>
              </motion.div>
            ))
          ) : products?.length > 0 ? (
            products?.map((data, index) => (
              <motion.div
                key={data._id}
                className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm relative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                {/* Serial Number */}
                <span className="absolute top-2 left-2 bg-gray-800 text-white text-xs px-2 py-0.5 rounded-full">
                  #{index + 1}
                </span>

                <div className="flex gap-4 items-center">
                  <img
                    src={
                      data.ImageType === "Upload_Image" && data.image?.url
                        ? data.image.url
                        : data.ImageType === "Paste_Image_Address" &&
                          data.ImageAddress
                        ? data.ImageAddress
                        : data.ImageType === "Icon_Link" && data.IconLink
                        ? data.IconLink
                        : "https://via.placeholder.com/120"
                    }
                    alt={data.itemName}
                    className="w-20 h-20 rounded-md object-cover border shadow-sm"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {data.itemName}
                    </h3>
                    <p className="text-xs text-gray-500">{data.productType}</p>
                  </div>
                </div>

                {/* Prices */}
                <div className="mt-3">
                  <p className="text-sm text-gray-700">
                    <strong>MRP:</strong>{" "}
                    {data.productType === "Clothing"
                      ? data.sizes?.map((s, i) => (
                          <span
                            key={i}
                            className="bg-gray-100 px-2 py-0.5 mx-1 rounded text-xs"
                          >
                            {s.size}: ₹{s.price}
                          </span>
                        ))
                      : `₹${data.price || "-"}`}
                  </p>

                  {/* Offer Section */}
                  {((data.productType === "Clothing" &&
                    data.sizes?.some((s) => s.offerPrice)) ||
                    (data.productType !== "Clothing" && data.offerPrice)) && (
                    <div className="my-3 p-2 rounded-md bg-amber-100 border border-amber-300">
                      <p className="text-sm text-green-800 font-semibold flex items-center gap-2 mb-1">
                        <span className="text-gray-600  px-0 py-0.5 rounded text-xs uppercase">
                          Offer Prices :
                        </span>
                        {data.productType !== "Clothing" && (
                          <span className="text-base font-bold">
                            ₹{data.offerPrice}
                          </span>
                        )}
                      </p>

                      {/* Clothing Offers */}
                      {data.productType === "Clothing" && (
                        <div className="flex flex-wrap gap-2 mt-1">
                          {data.sizes
                            ?.filter((s) => s.offerPrice)
                            .map((s, i) => (
                              <span
                                key={i}
                                className="bg-green-700 text-white px-2 py-1 rounded-full text-xs shadow-sm flex items-center gap-1"
                              >
                                <strong>{s.size}</strong> ₹{s.offerPrice}
                              </span>
                            ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Product Details */}
                <div className="mt-3 text-xs text-gray-600">
                  {data.productType === "Grocery" && (
                    <p>
                      Stock: {data.stock}/{data.qty} | Unit: {data.unit || "-"}
                    </p>
                  )}
                  {data.productType === "Clothing" &&
                    data.sizes?.map((s, i) => (
                      <p key={i}>
                        {s.size}: Stock {s.stock}
                      </p>
                    ))}
                  {data.productType === "Electronics" && (
                    <p>Warranty: {data.warranty || "-"}</p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 mt-3">
                  <button
                    className="text-red-600 hover:text-red-800 flex items-center gap-1 text-sm"
                    onClick={() => HandleDelete(data._id)}
                  >
                    <MdDeleteOutline /> Delete
                  </button>
                  <button
                    className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1 text-sm"
                    onClick={() => {
                      setItemEditFormToggle(true);
                      setSingleItemId(data.slug);
                    }}
                  >
                    <CiEdit /> Edit
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              className="text-center text-gray-500 py-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              No products found.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProductTable;
