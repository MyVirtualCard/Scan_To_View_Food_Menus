import { motion, AnimatePresence } from "framer-motion";
import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { MdInventory } from "react-icons/md";
import { useEffect, useState } from "react";
import { PackageSearch, Plus } from "lucide-react";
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

    const pickImage = (item) => {
      if (!item) return null;

      if (item.ImageType === "Upload_Image" && item.images?.length) {
        return item.images[0].url;
      }

      if (
        item.ImageType === "Paste_Image_Address" &&
        item.ImageAddress?.length
      ) {
        return item.ImageAddress[0];
      }

      // fallback (optional, safe)
      if (item.images?.length) return item.images[0].url;
      if (item.ImageAddress?.length) return item.ImageAddress[0];

      return null;
    };

    switch (product.productType) {
      // ---------------- GROCERY ----------------
      case "Grocery": {
        for (const v of product.variants || []) {
          const img = pickImage(v);
          if (img) return img;
        }
        return PLACEHOLDER;
      }

      // ---------------- CLOTHING ----------------
      case "Clothing": {
        for (const size of product.sizes || []) {
          const img = pickImage(size);
          if (img) return img;
        }
        return PLACEHOLDER;
      }

      // ---------------- FOOTWEAR ----------------
      case "Footwear": {
        for (const size of product.footwearVariants || []) {
          for (const color of size.colors || []) {
            const img = pickImage(color);
            if (img) return img;
          }
        }
        return PLACEHOLDER;
      }

      // ---------------- ELECTRONICS ----------------
      case "Electronics": {
        for (const v of product.electronicsVariants || []) {
          const img = pickImage(v);
          if (img) return img;
        }
        return PLACEHOLDER;
      }

      // ---------------- FURNITURE / OTHER ----------------
      default: {
        return product.image?.url || PLACEHOLDER;
      }
    }
  };
  const getProductImagesByType = (product) => {
    if (!product) return [];

    const collectImages = (item) => {
      if (!item) return [];

      if (item.ImageType === "Upload_Image") {
        return item.images?.map((i) => i.url) || [];
      }

      if (item.ImageType === "Paste_Image_Address") {
        return item.ImageAddress || [];
      }

      // fallback
      return [
        ...(item.images?.map((i) => i.url) || []),
        ...(item.ImageAddress || []),
      ];
    };

    switch (product.productType) {
      case "Grocery":
        return product.variants?.flatMap(collectImages) || [];

      case "Clothing":
        return product.sizes?.flatMap(collectImages) || [];

      case "Footwear":
        return product.footwearVariants?.flatMap(
          (s) => s.colors?.flatMap(collectImages) || [],
        );

      case "Electronics":
        return product.electronicsVariants?.flatMap(collectImages) || [];

      default:
        return product.image?.url ? [product.image.url] : [];
    }
  };

  const HoverImageCarousel = ({ images, alt }) => {
    const safeImages = images.length ? images : [PLACEHOLDER];
    const [index, setIndex] = useState(0);
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
      if (!hovered || safeImages.length <= 1) return;

      const interval = setInterval(() => {
        setIndex((prev) => (prev + 1) % safeImages.length);
      }, 1000); // 1s per image

      return () => clearInterval(interval);
    }, [hovered, safeImages.length]);

    return (
      <div
        className="relative w-30 h-20 mx-auto cursor-pointer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setIndex(0);
        }}
      >
        {safeImages.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={alt}
            className={`absolute inset-0 w-full h-full object-contain rounded-md
          transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
            onError={(e) => (e.currentTarget.src = PLACEHOLDER)}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white  rounded-lg pt-0 pb-14">
      {/* TABLE VIEW - Desktop */}
      <div className="hidden md:block overflow-x-auto overflow-y-hidden w-full rounded-lg">
        {products.length > 0 ? (
          <>
            <table className="min-w-full border border-gray-300">
              {/* Header */}
              <thead
                className=" bg-gradient-to-r
 from-[#8190A5]
 to-[#8190A5]

 text-white font-medium"
              >
                <tr>
                  <th className="px-2 py-3 text-center text-[0.9rem]">S.No</th>
                  <th className="px-4 py-3 text-center text-[0.9rem]">Image</th>

                  <th className="px-4 py-3 text-left text-[0.9rem]">
                    Product Name
                  </th>
                  <th className="px-4 py-3 text-left text-[0.9rem]">MRP</th>
                  <th className="px-4 py-3 text-left text-[0.9rem]">
                    Offer Price
                  </th>
                  <th className="px-4 py-3 text-left text-[0.9rem]">Details</th>
                  <th className="px-4 py-3 text-center text-[0.9rem]">
                    Actions
                  </th>
                </tr>
              </thead>

              {/* Body */}
              <tbody className="bg-white divide-y divide-gray-300 border-b border-gray-300">
                <AnimatePresence>
                  {products?.length > 0 ? (
                    products.map((data, index) => {
                      return (
                        <motion.tr
                          key={data._id}
                          className="text-sm text-gray-700  hover:bg-[#e2ffe1f8]"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                        >
                          {/* Serial No */}
                          <td className="px-2 py-3 text-center">{index + 1}</td>

                          {/* Product Image */}
                          <td className="px-2 py-3 text-center hover:scale-110 transition-all">
                            <HoverImageCarousel
                              images={getProductImagesByType(data).slice(0, 5)}
                              alt={data.itemName}
                            />
                          </td>

                          <td className="px-4 py-3 text-left font-medium text-gray-800 space-y-1">
                            {/* Product name */}
                            <p>{data.itemName?.slice(0, 14)}</p>

                            {/* Slug */}
                            <small className="text-blue-600 block">
                              Slug: <span>{data?.slug?.slice(0, 14)}</span>
                            </small>

                            {/* 👟 Footwear Colors */}
                            {data.productType === "Footwear" &&
                              data.footwearVariants?.length > 0 && (
                                <div className="flex items-center gap-1 mt-1 flex-wrap">
                                  {[
                                    ...new Map(
                                      data.footwearVariants
                                        .flatMap((v) => v.colors || [])
                                        .map((c) => [c.colorCode, c]),
                                    ).values(),
                                  ]
                                    .slice(0, 6) // ⛔ hard limit
                                    .map((color, i) => (
                                      <span
                                        key={i}
                                        title={color.colorName || "Color"}
                                        className="w-4 h-4 rounded-full border border-gray-400"
                                        style={{
                                          backgroundColor:
                                            color.colorCode || "#ccc",
                                        }}
                                      />
                                    ))}

                                  {/* +N indicator */}
                                  {data.footwearVariants.flatMap(
                                    (v) => v.colors || [],
                                  ).length > 6 && (
                                    <span className="text-[10px] text-gray-500 ml-1">
                                      +
                                      {data.footwearVariants.flatMap(
                                        (v) => v.colors || [],
                                      ).length - 6}
                                    </span>
                                  )}
                                </div>
                              )}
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
                              data.footwearVariants?.length > 0 && (
                                <div className="max-h-24 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-2">
                                  {data.footwearVariants.map((v, i) => {
                                    const prices = v.colors
                                      ?.map((c) => Number(c.price))
                                      .filter(Boolean);
                                    const minPrice = prices.length
                                      ? Math.min(...prices)
                                      : "-";

                                    return (
                                      <div
                                        key={i}
                                        className="bg-white border border-gray-300 rounded-md px-2 py-1 text-xs text-center"
                                      >
                                        <span className="font-medium">
                                          Size-{v.size}
                                        </span>
                                        <span className="block text-gray-700">
                                          ₹{minPrice}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}

                            {data.productType === "Electronics" &&
                            data.electronicsVariants?.length > 0 ? (
                              <div className="max-h-28 overflow-y-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-2">
                                {data.electronicsVariants.map((v, i) => {
                                  const hasOffer =
                                    Number(v.offerPrice) > 0 &&
                                    Number(v.offerPrice) < Number(v.price);

                                  const sellingPrice = hasOffer
                                    ? v.offerPrice
                                    : v.price;

                                  return (
                                    <div
                                      key={i}
                                      className="w-full rounded-sm border border-gray-300 bg-white px-2 py-1.5
                     text-xs flex flex-col gap-0.5 hover:border-gray-400 transition"
                                    >
                                      {/* Variant Label */}
                                      <span className="text-[11px] text-gray-500 truncate">
                                        {v.colorName || "Variant"}
                                      </span>

                                      {/* PRICE */}
                                      <div className="flex items-start flex-col gap-1">
                                        <span className="font-semibold text-gray-900 text-sm">
                                          ₹{v.price}
                                        </span>
                                        {/* 
            {hasOffer && (
              <span className="line-through text-[11px] text-gray-400">
                ₹{v.price}
              </span>
            )} */}
                                      </div>

                                      {/* STOCK */}
                                      <span
                                        className={`text-[10px] font-medium ${
                                          v.stock > 0
                                            ? "text-green-600"
                                            : "text-red-500"
                                        }`}
                                      >
                                        {v.stock > 0
                                          ? `Stock: ${v.stock}`
                                          : "Out of stock"}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            ) : null}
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
                              data.footwearVariants?.length > 0 && (
                                <div className="max-h-24 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-2">
                                  {data.footwearVariants.map((v, i) => {
                                    const offers = v.colors
                                      ?.map((c) => Number(c.offerPrice))
                                      .filter(Boolean);

                                    if (!offers.length) return null;

                                    return (
                                      <div
                                        key={i}
                                        className="bg-green-50 border border-green-300 rounded-md px-2 py-1 text-xs text-center"
                                      >
                                        <span className="font-medium">
                                          Size-{v.size}
                                        </span>
                                        <span className="block text-green-700">
                                          ₹{Math.min(...offers)}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            {data.productType === "Electronics" &&
                            data.electronicsVariants?.length > 0 ? (
                              <div
                                className="
      max-h-30 overflow-y-auto
      grid grid-cols-2
      sm:grid-cols-2
      md:grid-cols-2
      gap-2
    "
                              >
                                {data.electronicsVariants
                                  .filter(
                                    (v) =>
                                      Number(v.offerPrice) > 0 &&
                                      Number(v.offerPrice) < Number(v.price),
                                  )
                                  .map((v, i) => (
                                    <div
                                      key={i}
                                      className="
            rounded-sm border border-green-200
            bg-gradient-to-br from-green-50 to-white
            px-1 py-1
            flex flex-col gap-1
            hover:shadow-sm hover:border-green-400
            transition
          "
                                    >
                                      {/* VARIANT LABEL */}
                                      <span className="text-[11px] text-gray-600 truncate">
                                        {v.colorName || v.model || "Variant"}
                                      </span>

                                      {/* PRICE ROW */}
                                      <div className="flex items-start flex-col gap-1">
                                        <span className="text-green-700 font-semibold text-[0.7rem] sm:text-sm">
                                          ₹{v.offerPrice}
                                        </span>
                                      </div>

                                      {/* DISCOUNT (OPTIONAL BUT POWERFUL) */}
                                      <span className="text-[10px] text-green-600 font-medium">
                                        Save ₹
                                        {Number(v.price) - Number(v.offerPrice)}
                                      </span>
                                    </div>
                                  ))}

                                {/* NO OFFERS FALLBACK */}
                                {data.electronicsVariants.every(
                                  (v) =>
                                    !v.offerPrice ||
                                    Number(v.offerPrice) >= Number(v.price),
                                ) && (
                                  <span className="col-span-full text-xs text-gray-400 italic">
                                    No active offers on variants
                                  </span>
                                )}
                              </div>
                            ) : data.offerPrice ? (
                              <span className="text-green-700 font-semibold text-base">
                                ₹{data.offerPrice}
                              </span>
                            ) : null}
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
                              <div className="flex flex-wrap gap-1">
                                {data.footwearVariants?.map((v, i) => {
                                  const totalStock = v.colors?.reduce(
                                    (sum, c) => sum + Number(c.stock || 0),
                                    0,
                                  );

                                  return (
                                    <div
                                      key={i}
                                      className="bg-white px-2 py-1 rounded shadow-sm text-xs"
                                    >
                                      <small>Size-{v.size}</small>
                                      <span className="block text-gray-600">
                                        Stock: {totalStock}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {data.productType === "Electronics" && (
                              <div className="flex flex-wrap gap-2">
                                {data.electronicsVariants?.length > 0 ? (
                                  data.electronicsVariants.map((v, i) => {
                                    const lowStock = Number(v.stock) <= 5;

                                    return (
                                      <div
                                        key={i}
                                        className="
              w-auto
              rounded-sm border border-gray-300
              bg-white px-2 py-2
              text-xs
              shadow-sm
              hover:shadow-md
              transition gap-2"
                                      >
                                        {/* WARRANTY */}
                                        <div className="flex items-center justify-between mb-1 gap-3">
                                          <span className="text-gray-500">
                                            Warranty
                                          </span>
                                          <span>:</span>
                                          <span className="font-semibold text-gray-800">
                                            {v.warranty || "—"}
                                          </span>
                                        </div>

                                        {/* GST */}
                                        <div className="flex items-center justify-between gap-3">
                                          <span className="text-gray-500">
                                            GST{" "}
                                          </span>
                                          <span>:</span>
                                          <span className="font-semibold text-gray-700">
                                            {v.gst}%
                                          </span>
                                        </div>

                                        {/* LOW STOCK BADGE */}
                                        {lowStock && (
                                          <span className="mt-2 inline-block text-[10px] px-2 py-0.5 rounded bg-red-100 text-red-700">
                                            Low stock
                                          </span>
                                        )}
                                      </div>
                                    );
                                  })
                                ) : (
                                  <div className="text-xs text-gray-500">
                                    Stock: {data.stock}/{data.qty} • Unit:{" "}
                                    {data.unit || "-"}
                                  </div>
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
          </>
        ) : (
          <>
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 30,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
              }}
              className="
      mt-0

      flex
      flex-col
      items-center
      justify-center

      bg-white

      border
      border-gray-100

      rounded-3xl

      shadow-[0_10px_40px_rgba(0,0,0,0.07)]

      py-0
      px-2

      text-center
    "
            >
              {/* Icon */}

              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                className="
        w-24
        h-24

        rounded-full

        bg-green-50

        flex
        items-center
        justify-center

        mb-5
      "
              >
                <PackageSearch
                  size={45}
                  className="
          text-[#35A853]
        "
                />
              </motion.div>

              <h3
                className="
        text-xl
        sm:text-2xl

        font-black

        text-gray-900
      "
              >
                No Products Found
              </h3>

              <p
                className="
        mt-2

        text-sm

        text-gray-500

        max-w-md
      "
              >
                You haven't added any products in this category yet. Create your
                first product and start selling online.
              </p>
            </motion.div>
          </>
        )}
      </div>

      {/* CARD VIEW - Mobile */}
      <div className="block md:hidden space-y-4 mt-1 mb-7 mx-auto">
        {products.length > 0 ? (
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
                              switch (data.productType) {
                                case "Clothing":
                                  return (
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {data.sizes?.map((s, i) => (
                                        <span
                                          key={i}
                                          className="bg-gray-100 border border-gray-300 px-2 py-0.5 rounded-sm text-[11px]"
                                        >
                                          {s.size}: ₹{s.price}
                                        </span>
                                      ))}
                                    </div>
                                  );

                                case "Grocery":
                                  return (
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {data.variants?.map((v, i) => (
                                        <span
                                          key={i}
                                          className="bg-gray-100 border border-gray-300 px-2 py-0.5 rounded-sm text-[11px]"
                                        >
                                          {v.label}: ₹{v.price}
                                        </span>
                                      ))}
                                    </div>
                                  );

                                case "Footwear":
                                  return (
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {data.footwearVariants?.map(
                                        (variant, i) =>
                                          variant.colors?.map((color, j) => (
                                            <span
                                              key={`${i}-${j}`}
                                              className="bg-gray-100 border border-gray-300 px-2 py-0.5 rounded-sm text-[11px]"
                                            >
                                              {variant.size} • {color.colorName}
                                              : ₹{color.price}
                                            </span>
                                          )),
                                      )}
                                    </div>
                                  );

                                case "Electronics":
                                  return (
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {data.electronicsVariants?.map(
                                        (item, i) => (
                                          <span
                                            key={i}
                                            className="bg-gray-100 border border-gray-300 px-2 py-0.5 rounded-sm text-[11px]"
                                          >
                                            {item.brand} • {item.colorName}: ₹
                                            {item.price}
                                          </span>
                                        ),
                                      )}
                                    </div>
                                  );

                                default:
                                  return `₹${data.price ?? "-"}`;
                              }
                            })()}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* 🔹 Offer Prices */}
                    {(() => {
                      switch (data.productType) {
                        case "Clothing":
                          return (
                            <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-2">
                              <p className="text-[12px] font-semibold text-green-700 mb-1">
                                🎉 Offer Prices:
                              </p>

                              {data.sizes
                                ?.filter((s) => s.offerPrice)
                                .map((s, i) => (
                                  <span
                                    key={i}
                                    className="inline-block bg-green-600 text-white px-2 py-0.5 rounded-full text-[11px] mr-1 mb-1"
                                  >
                                    {s.size}: ₹{s.offerPrice}
                                  </span>
                                ))}
                            </div>
                          );

                        case "Grocery":
                          return (
                            <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-2">
                              <p className="text-[12px] font-semibold text-green-700 mb-1">
                                🎉 Offer Prices:
                              </p>

                              {data.variants
                                ?.filter((v) => v.offerPrice)
                                .map((v, i) => (
                                  <span
                                    key={i}
                                    className="inline-block bg-green-600 text-white px-2 py-0.5 rounded-full text-[11px] mr-1 mb-1"
                                  >
                                    {v.label}: ₹{v.offerPrice}
                                  </span>
                                ))}
                            </div>
                          );

                        case "Footwear":
                          return (
                            <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-2">
                              <p className="text-[12px] font-semibold text-green-700 mb-1">
                                🎉 Offer Prices:
                              </p>

                              {data.footwearVariants?.flatMap((variant) =>
                                variant.colors
                                  ?.filter((color) => color.offerPrice)
                                  .map((color, i) => (
                                    <span
                                      key={`${variant.size}-${i}`}
                                      className="inline-block bg-green-600 text-white px-2 py-0.5 rounded-full text-[11px] mr-1 mb-1"
                                    >
                                      {variant.size} • {color.colorName}: ₹
                                      {color.offerPrice}
                                    </span>
                                  )),
                              )}
                            </div>
                          );

                        case "Electronics":
                          return (
                            <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-2">
                              <p className="text-[12px] font-semibold text-green-700 mb-1">
                                🎉 Offer Prices:
                              </p>

                              {data.electronicsVariants
                                ?.filter((item) => item.offerPrice)
                                .map((item, i) => (
                                  <span
                                    key={i}
                                    className="inline-block bg-green-600 text-white px-2 py-0.5 rounded-full text-[11px] mr-1 mb-1"
                                  >
                                    {item.brand} • {item.colorName}: ₹
                                    {item.offerPrice}
                                  </span>
                                ))}
                            </div>
                          );

                        default:
                          return data.offerPrice ? (
                            <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-2">
                              <p className="text-[12px] font-semibold text-green-700 mb-1">
                                🎉 Offer Price:
                              </p>

                              <span className="inline-block bg-green-600 text-white px-2 py-0.5 rounded-full text-[11px]">
                                ₹{data.offerPrice}
                              </span>
                            </div>
                          ) : null;
                      }
                    })()}

                    {/* 🔹 Product Details */}
                    <div className="mt-3 text-xs text-gray-600 space-y-1">
                      {(() => {
                        switch (data.productType) {
                          case "Grocery":
                            return Array.isArray(data.variants) ? (
                              data.variants.map((v, i) => (
                                <p key={i}>
                                  🏷️ {v.label} • Stock: {v.stock ?? "-"} • Qty:{" "}
                                  {v.qty ?? "-"} {v.unit || ""}
                                </p>
                              ))
                            ) : (
                              <p>
                                🏷️ Stock: {data.stock ?? "-"} • Qty:{" "}
                                {data.qty ?? "-"} • Unit: {data.unit ?? "-"}
                              </p>
                            );

                          case "Clothing":
                            return data.sizes?.map((s, i) => (
                              <p key={i}>
                                👕 {s.size} • Stock: {s.stock ?? "-"}
                              </p>
                            ));

                          case "Footwear":
                            return data.footwearVariants?.map((variant, i) => (
                              <div key={i} className="mb-2">
                                <p className="font-medium">
                                  👟 Size {variant.size}
                                </p>

                                {variant.colors?.map((color, j) => (
                                  <div
                                    key={j}
                                    className="flex items-center gap-2 ml-5 mt-1"
                                  >
                                    <span
                                      className="w-3 h-3 rounded-full border"
                                      style={{
                                        backgroundColor: color.colorCode,
                                      }}
                                    />

                                    <span>{color.colorName}</span>

                                    <span
                                      className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                                        color.stock > 10
                                          ? "bg-green-100 text-green-700"
                                          : color.stock > 0
                                            ? "bg-yellow-100 text-yellow-700"
                                            : "bg-red-100 text-red-700"
                                      }`}
                                    >
                                      Stock: {color.stock}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            ));
                          case "Electronics":
                            return data.electronicsVariants?.map((item, i) => (
                              <div key={i} className="mb-2">
                                <p className="font-medium">
                                  🎧 {item.brand} {item.model}
                                </p>

                                <div className="flex items-center gap-2 mt-1 flex-wrap">
                                  <span
                                    className="w-3 h-3 rounded-full border"
                                    style={{ backgroundColor: item.colorCode }}
                                  />

                                  <span>{item.colorName}</span>

                                  <span className="text-blue-600 text-xs font-medium">
                                    Warranty: {item.warranty}
                                  </span>

                                  <span
                                    className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                                      item.stock > 10
                                        ? "bg-green-100 text-green-700"
                                        : item.stock > 0
                                          ? "bg-yellow-100 text-yellow-700"
                                          : "bg-red-100 text-red-700"
                                    }`}
                                  >
                                    Stock: {item.stock}
                                  </span>
                                </div>
                              </div>
                            ));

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
        ) : (
          <>
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 30,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
              }}
              className="
      mt-0

      flex
      flex-col
      items-center
      justify-center

      bg-white

      border
      border-gray-100

      rounded-3xl

      shadow-[0_10px_40px_rgba(0,0,0,0.07)]

      py-0
      px-2

      text-center
    "
            >
              {/* Icon */}

              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                className="
        w-24
        h-24

        rounded-full

        bg-green-50

        flex
        items-center
        justify-center

        mb-5
      "
              >
                <PackageSearch
                  size={45}
                  className="
          text-[#35A853]
        "
                />
              </motion.div>

              <h3
                className="
        text-xl
        sm:text-2xl

        font-black

        text-gray-900
      "
              >
                No Products Found
              </h3>

              <p
                className="
        mt-2

        text-sm

        text-gray-500

        max-w-md
      "
              >
                You haven't added any products in this category yet. Create your
                first product and start selling online.
              </p>

              {/* Add Button */}

              <button
                onClick={() => setItemFormToggle(true)}
                className="
        mt-6

        flex
        items-center
        gap-2

        px-6
        py-3

        rounded-full


        bg-gradient-to-r
        from-[#35A853]
        to-[#55C96C]


        text-white

        font-bold


        shadow-lg
        shadow-green-200


        hover:-translate-y-1

        active:scale-95


        transition-all
      "
              >
                <Plus size={18} />
                Add First Product
              </button>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductTable;
