import { motion, AnimatePresence } from "framer-motion";
import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { MdInventory } from "react-icons/md";
import { useState } from "react";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
const ProductTable = ({
  products,
  setItemFormToggle,
  setItemEditFormToggle,
  setSingleItemId,
  HandleDelete,
  setSingleItemSlug,
}) => {
  const [loadingProducts, setLoadingProducts] = useState(false);

const PLACEHOLDER = "https://via.placeholder.com/100";

const getProductCoverImage = (product) => {
  if (!product) return PLACEHOLDER;

  switch (product.productType) {
    // ---------------- GROCERY ----------------
    case "Grocery": {
      const v = product.variants?.[0];
      if (!v) return PLACEHOLDER;

      if (v.ImageType === "Upload_Image" && v.images?.length)
        return v.images[0].url;

      if (
        v.ImageType === "Paste_Image_Address" &&
        v.ImageAddress?.length
      )
        return v.ImageAddress[0];

      return PLACEHOLDER;
    }

    // ---------------- CLOTHING ----------------
    case "Clothing": {
      const s = product.sizes?.[0];
      if (!s) return PLACEHOLDER;

      if (s.ImageType === "Upload_Image" && s.images?.length)
        return s.images[0].url;

      if (
        s.ImageType === "Paste_Image_Address" &&
        s.ImageAddress?.length
      )
        return s.ImageAddress[0];

      return PLACEHOLDER;
    }

    // ---------------- FOOTWEAR ----------------
    case "Footwear": {
      const v = product.footwearVariants?.[0];
      if (!v) return PLACEHOLDER;

      // Footwear usually uses images array directly
      if (v.images?.length) return v.images[0].url;

      return PLACEHOLDER;
    }

    // ---------------- ELECTRONICS ----------------
    case "Electronics": {
      const v = product.electronicsVariants?.[0];
      if (!v) return PLACEHOLDER;

      if (v.images?.length) return v.images[0].url;

      return PLACEHOLDER;
    }

    // ---------------- DEFAULT ----------------
    default:
      return PLACEHOLDER;
  }
};


  return (
    <div className="bg-white  rounded-lg pt-4 pb-14">
      {/* TABLE VIEW - Desktop */}
      <div className="hidden md:block overflow-x-auto overflow-y-hidden w-full rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          {/* Header */}
          <thead className="bg-gray-600 text-white font-medium">
            <tr>
              <th className="px-2 py-3 text-center text-[0.9rem]">S.No</th>
              <th className="px-4 py-3 text-center text-[0.9rem]">Image</th>

              <th className="px-4 py-3 text-left text-[0.9rem]">
                Product Name
              </th>
              <th className="px-4 py-3 text-left text-[0.9rem]">MRP</th>
              <th className="px-4 py-3 text-left text-[0.9rem]">Offer Price</th>
              <th className="px-4 py-3 text-left text-[0.9rem]">Details</th>
              <th className="px-4 py-3 text-center text-[0.9rem]">Actions</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="bg-white divide-y divide-gray-200 border-b border-gray-300">
            <AnimatePresence>
              {products?.length > 0 ? (
                products.map((data, index) => {
                  return (
                    <motion.tr
                      key={data._id}
                      className="text-sm text-gray-700  hover:bg-[#d6d6d686]"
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
                          src={getProductCoverImage(data)}
                          alt={data.itemName}
                          className="w-auto max-w-30 h-20 object-contain rounded-md mx-auto
    cursor-pointer transition hover:scale-105"
                          onClick={() => {
                            setItemEditFormToggle(true);
                            setSingleItemId(data._id);
                            setSingleItemSlug(data.slug);
                          }}
                          onError={(e) => {
                            e.currentTarget.src =
                              "https://via.placeholder.com/100";
                          }}
                        />
                      </td>

                      {/* Product Name */}
                      <td className="px-4 py-3 text-left font-medium text-gray-800  gap-1">
                        <p>{data.itemName?.slice(0, 10)}</p>
                        <small className="text-blue-600">
                          Slug : <span>{data?.slug?.slice(0, 10)}</span>
                        </small>
                      </td>

                      {/* 🏷️ MRP (Price) */}
                      <td className="px-2 py-3 text-left font-semibold text-gray-800">
                        {data.productType === "Clothing" &&
                        data.sizes?.length > 0 ? (
                          <div className="max-h-24 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 justify-items-center">
                            {data.sizes.map((s, i) => (
                              <div
                                key={i}
                                className="bg-white border border-gray-300 shadow-sm rounded-md px-1 py-1 w-full text-xs flex flex-col items-center hover:border-gray-400 transition"
                              >
                                <span className="font-medium text-gray-700">
                                  {s.size}
                                </span>
                                <span className="text-gray-600">
                                  ₹{s.price}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          ""
                        )}

                        {data.productType === "Grocery" &&
                        data.variants?.length > 0 ? (
                          <div className="max-h-24 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 justify-items-center">
                            {data.variants.map((v, i) => (
                              <div
                                key={i}
                                className="bg-white border border-gray-300 shadow-sm rounded-md px-2 py-1 w-full text-xs flex flex-col items-center hover:border-gray-400 transition"
                              >
                                <span className="font-medium text-gray-700 text-[0.6rem]">
                                  {v.label}
                                </span>
                                <span className="text-gray-600 text-[0.6rem]">
                                  ₹{v.price}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          ""
                        )}
                        {data.productType === "Footwear" &&
                        data.footwearVariants?.length > 0 ? (
                          <div className="max-h-24 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 justify-items-center">
                            {data.footwearVariants.map((v, i) => (
                              <div
                                key={i}
                                className="bg-white border border-gray-300 shadow-sm rounded-md px-2 py-1 w-full text-xs flex flex-col items-center hover:border-gray-400 transition"
                              >
                                <span className="font-medium text-gray-700 text-[0.7rem]">
                                  Size-{v.size}
                                </span>
                                <span className="text-gray-600 text-[0.7rem]">
                                  ₹{v.price}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          ""
                        )}

                        {data.productType === "Electronics" &&
                        data.electronicsVariants?.length > 0 ? (
                          <div className="max-h-24 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 justify-items-start">
                            {data.electronicsVariants.map((v, i) => (
                              <div
                                key={i}
                                className="bg-white  shadow-sm rounded-md px-2 py-1 w-full text-xs flex flex-col items-start hover:border-gray-400 transition gap-1"
                              >
                                <span className="text-gray-600 text-[1rem]">
                                  ₹{v.price}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          ""
                        )}
                      </td>

                      {/* 💚 Offer Price */}
                      <td className="px-2 py-3 text-left text-green-700 font-semibold">
                        {data.productType === "Clothing" &&
                        data.sizes?.length > 0 ? (
                          // 🧥 Clothing sizes with offer price
                          <div className="max-h-24 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 justify-items-start">
                            {data.sizes.some((s) => s.offerPrice) ? (
                              data.sizes
                                .filter((s) => s.offerPrice)
                                .map((s, i) => (
                                  <div
                                    key={i}
                                    className="bg-green-50 border border-green-300 rounded-md px-2 py-1 w-full text-xs flex flex-col items-center hover:bg-green-100 transition"
                                  >
                                    <span className="font-medium text-green-800">
                                      {s.size}
                                    </span>
                                    <span className="text-green-700">
                                      ₹{s.offerPrice}
                                    </span>
                                  </div>
                                ))
                            ) : (
                              <span className="text-gray-400 font-light col-span-full">
                                Null
                              </span>
                            )}
                          </div>
                        ) : (
                          ""
                        )}
                        {data.productType === "Grocery" &&
                        data.variants?.length > 0 ? (
                          // 🛒 Grocery variants with offer price
                          <div className="max-h-24 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 justify-items-start">
                            {data.variants.some((v) => v.offerPrice) ? (
                              data.variants
                                .filter((v) => v.offerPrice)
                                .map((v, i) => (
                                  <div
                                    key={i}
                                    className="bg-green-50 border border-green-300 rounded-md px-2 py-1 w-full text-[0.7rem] flex flex-col items-center hover:bg-green-100 transition"
                                  >
                                    <span className="font-medium text-green-800 truncate">
                                      {v.label}
                                    </span>
                                    <span className="text-green-700">
                                      ₹{v.offerPrice}
                                    </span>
                                  </div>
                                ))
                            ) : (
                              <span className="text-gray-400 font-light col-span-full text-left">
                                Null
                              </span>
                            )}
                          </div>
                        ) : data.offerPrice ? (
                          // 🏷️ Single product with offer price
                          <span className="text-green-700">
                            ₹{data.offerPrice}
                          </span>
                        ) : (
                          ""
                        )}
                        {data.productType === "Footwear" &&
                        data.footwearVariants?.length > 0 ? (
                          // 🛒 footwear variants with offer price
                          <div className="max-h-24 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 justify-items-start">
                            {data.footwearVariants.some((v) => v.offerPrice) ? (
                              data.footwearVariants
                                .filter((v) => v.offerPrice)
                                .map((v, i) => (
                                  <div
                                    key={i}
                                    className="bg-green-50 border border-green-300 rounded-md px-2 py-1 w-full text-[0.7rem] flex flex-col items-center hover:bg-green-100 transition"
                                  >
                                    <span className="font-medium text-green-800 truncate">
                                      Size -{v.size}
                                    </span>
                                    <span className="text-green-700">
                                      ₹{v.offerPrice}
                                    </span>
                                  </div>
                                ))
                            ) : (
                              <span className="text-gray-400 font-light col-span-full text-left">
                                Null
                              </span>
                            )}
                          </div>
                        ) : data.offerPrice ? (
                          // 🏷️ Single product with offer price
                          <span className="text-green-700">
                            ₹{data.offerPrice}
                          </span>
                        ) : (
                          ""
                        )}
                        {data.productType === "Electronics" &&
                        data.electronicsVariants?.length > 0 ? (
                          // 🛒 Grocery variants with offer price
                          <div className="max-h-24 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 justify-items-start">
                            {data.electronicsVariants.some(
                              (v) => v.offerPrice
                            ) ? (
                              data.electronicsVariants
                                .filter((v) => v.offerPrice)
                                .map((v, i) => (
                                  <div
                                    key={i}
                                    className="bg-green-50  px-2 py-1 w-full text-[1rem] flex flex-col items-center hover:bg-green-100 transition"
                                  >
                                    <span className="text-green-700">
                                      ₹{v.offerPrice}
                                    </span>
                                  </div>
                                ))
                            ) : (
                              <span className="text-gray-400 font-light col-span-full text-left">
                                Null
                              </span>
                            )}
                          </div>
                        ) : data.offerPrice ? (
                          // 🏷️ Single product with offer price
                          <span className="text-green-700">
                            ₹{data.offerPrice}
                          </span>
                        ) : (
                          ""
                        )}
                      </td>

                      {/* Dynamic Info */}
                      <td className="px-2 py-3 text-left ">
                        {data.productType === "Grocery" && (
                          <div className="flex flex-wrap justify-start gap-1">
                            {data.variants?.length > 0 ? (
                              data.variants.map((v, i) => (
                                <div
                                  key={i}
                                  className="flex flex-col items-center text-xs bg-white px-2 py-1 rounded shadow-sm"
                                >
                                  <small>{v.label}</small>
                                  <span className="text-gray-600">
                                    Stock: {v.stock} | GST: {v.gst}%
                                  </span>
                                </div>
                              ))
                            ) : (
                              <span>
                                Stock: {data.stock}/{data.qty} | Unit:{" "}
                                {data.unit || "-"}
                              </span>
                            )}
                          </div>
                        )}

                        {data.productType === "Clothing" && (
                          <div className="flex flex-wrap justify-start gap-1">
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
                        {data.productType === "Footwear" && (
                          <div className="flex flex-wrap justify-start gap-1">
                            {data.footwearVariants?.length > 0 ? (
                              data.footwearVariants.map((v, i) => (
                                <div
                                  key={i}
                                  className="flex flex-col items-center text-xs bg-white px-2 py-1 rounded shadow-sm"
                                >
                                  <small>Size-{v.size}</small>
                                  <span className="text-gray-600">
                                    Stock: {v.stock}
                                  </span>
                                </div>
                              ))
                            ) : (
                              <span>
                                Stock: {data.stock}/{data.qty} | Unit:{" "}
                                {data.unit || "-"}
                              </span>
                            )}
                          </div>
                        )}
                        {data.productType === "Electronics" && (
                          <div className="flex flex-wrap justify-start gap-1">
                            {data.electronicsVariants?.length > 0 ? (
                              data.electronicsVariants.map((v, i) => (
                                <div
                                  key={i}
                                  className="flex flex-col items-start gap-1 text-xs bg-white px-2 py-1 rounded shadow-sm"
                                >
                                  <small>Warranty : {v.warranty}</small>
                                  <span className="text-gray-600">
                                    Stock: {v.stock} | GST: {v.gst}%
                                  </span>
                                </div>
                              ))
                            ) : (
                              <span>
                                Stock: {data.stock}/{data.qty} | Unit:{" "}
                                {data.unit || "-"}
                              </span>
                            )}
                          </div>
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
                              setSingleItemId(data._id);
                              setSingleItemSlug(data.slug);
                            }}
                          >
                            <CiEdit /> Edit
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })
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
      <div className="block md:hidden space-y-4 mt-1 mb-7 mx-auto">
        {products.length > 0 && (
          <div className="w-full mb-1">
            <div className="bg-white shadow-sm rounded-md p-3 flex items-center justify-between border border-gray-200 mx-auto">
              <h2 className="text-gray-800 font-semibold text-sm sm:text-base flex items-center gap-2">
                <MdInventory className="text-blue-500" /> Total Products
              </h2>
            </div>
            <AnimatePresence>
              {loadingProducts ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm animate-pulse relative"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <div className="flex gap-4">
                      <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                        <div className="h-3 bg-gray-100 rounded w-2/3"></div>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : products?.length > 0 ? (
                products.map((data, index) => (
                  <motion.div
                    key={data._id}
                    className="bg-white border border-gray-300 rounded-sm p-4   transition-all duration-200 relative overflow-hidden mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    {/* Index Badge */}
                    <span className="absolute top-0 left-0 bg-gray-800 text-white text-[10px] px-2 py-0.5 rounded-sm z-1">
                      #{index + 1}
                    </span>

                    {/* Header */}
                    <div className="flex items-start gap-4">
                      <img
                        src={getProductCoverImage(data)}
                        alt={data.itemName}
                        className="w-auto max-w-30 h-20 object-contain rounded-md mx-auto
    cursor-pointer transition hover:scale-105"
                        onClick={() => {
                          setItemEditFormToggle(true);
                          setSingleItemId(data.slug);
                        }}
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://via.placeholder.com/100";
                        }}
                      />

                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm sm:text-base line-clamp-1">
                          {data.itemName}
                        </h3>
                        <p className="text-xs text-gray-500 mt-0.5 capitalize">
                          {data.productType}
                        </p>

                        {/* 🔹 Prices */}
                        <div className="mt-2 text-sm">
                          <p className="text-gray-700">
                            <p className="font-semibold">MRP:</p>
                            {(() => {
                              // Map the correct field based on product type
                              if (
                                data.productType === "Clothing" &&
                                Array.isArray(data.sizes)
                              ) {
                                return (
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {data.sizes.map((s, i) => (
                                      <span
                                        key={i}
                                        className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-md text-[11px]"
                                      >
                                        {s.size}: ₹{s.price}
                                      </span>
                                    ))}
                                  </div>
                                );
                              }

                              if (
                                data.productType === "Grocery" &&
                                Array.isArray(data.variants)
                              ) {
                                return (
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {data.variants.map((v, i) => (
                                      <span
                                        key={i}
                                        className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-md text-[11px]"
                                      >
                                        {v.label}: ₹{v.price}
                                      </span>
                                    ))}
                                  </div>
                                );
                              }

                              if (
                                data.productType === "Footwear" &&
                                Array.isArray(data.footwearVariants)
                              ) {
                                return (
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {data.footwearVariants.map((f, i) => (
                                      <span
                                        key={i}
                                        className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-md text-[11px]"
                                      >
                                        {f.size}: ₹{f.price}
                                      </span>
                                    ))}
                                  </div>
                                );
                              }

                              // Default fallback
                              return ` ₹${data.price || "-"}`;
                            })()}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* 🔹 Offer Prices */}
                    {(() => {
                      // Map product types to their respective variant keys and label fields
                      const variantMap = {
                        Clothing: { key: "sizes", label: "size" },
                        Grocery: { key: "variants", label: "label" },
                        Footwear: { key: "footwearVariants", label: "size" },
                      };

                      const variantInfo = variantMap[data.productType];
                      const variants = variantInfo ? data[variantInfo.key] : [];

                      // Check if any offer prices exist
                      const hasOffer =
                        (Array.isArray(variants) &&
                          variants.some((v) => v.offerPrice)) ||
                        (!!data.offerPrice && !variantInfo);

                      if (!hasOffer) return null;

                      return (
                        <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-2">
                          <p className="text-[12px] font-semibold text-green-700 mb-1">
                            🎉 Offer Prices:
                          </p>

                          {/* Render variant-based offers */}
                          {Array.isArray(variants) && variants.length > 0 ? (
                            variants
                              .filter((v) => v.offerPrice)
                              .map((v, i) => (
                                <span
                                  key={i}
                                  className="inline-block bg-green-600 text-white px-2 py-0.5 rounded-full text-[11px] mr-1 mb-1"
                                >
                                  {v[variantInfo.label]}: ₹{v.offerPrice}
                                </span>
                              ))
                          ) : (
                            // Fallback for single offer price
                            <span className="inline-block bg-green-600 text-white px-2 py-0.5 rounded-full text-[11px]">
                              ₹{data.offerPrice}
                            </span>
                          )}
                        </div>
                      );
                    })()}

                    {/* 🔹 Product Details */}
                    <div className="mt-3 text-xs text-gray-600 space-y-1">
                      {(() => {
                        switch (data.productType) {
                          case "Grocery":
                            return (
                              <p>
                                🏷️ Stock: {data.stock ?? "-"} /{" "}
                                {data.qty ?? "-"} | Unit: {data.unit || "-"}
                              </p>
                            );

                          case "Clothing":
                            return (
                              <>
                                {data.sizes?.map((s, i) => (
                                  <p key={i}>
                                    👕 {s.size}: Stock {s.stock ?? "-"}
                                  </p>
                                ))}
                              </>
                            );

                          case "Footwear":
                            return (
                              <>
                                {data.footwearVariants?.map((f, i) => (
                                  <p key={i}>
                                    👟 {f.size}: Stock {f.stock ?? "-"}
                                  </p>
                                ))}
                              </>
                            );

                          case "Electronics":
                            return (
                              <p>
                                🛠️ Warranty: {data.warranty || "-"} | Stock:{" "}
                                {data.stock ?? "-"}
                              </p>
                            );

                          default:
                            return <p>📦 Stock: {data.stock ?? "-"}</p>;
                        }
                      })()}
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-10 mt-4 border-t border-gray-100 pt-2">
                      <button
                        className="text-red-600 hover:text-red-800 flex items-center gap-1 text-sm"
                        onClick={() => HandleDelete(data._id)}
                      >
                        <MdDeleteOutline /> Delete
                      </button>
                      <button
                        className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1 text-sm"
                        onClick={() => {
                          setItemEditFormToggle(true);
                          setSingleItemSlug(data.slug);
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
        )}
      </div>
    </div>
  );
};

export default ProductTable;
