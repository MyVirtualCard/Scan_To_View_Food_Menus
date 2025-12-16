

import { motion, AnimatePresence } from "framer-motion";
import { PlusCircle, Shirt, Tag, Layers } from "lucide-react";
import { useEffect, useRef } from "react";

export default function ClothingVariants({ formik, allSizes }) {
  console.log(formik.values.sizes)
  const getError = (index, field) =>
    formik.touched.sizes?.[index]?.[field] &&
    formik.errors.sizes?.[index]?.[field];

  // ✅ Add default S, M, L if no sizes exist
  useEffect(() => {
    if (!formik.values.sizes || formik.values.sizes.length === 0) {
      const defaults = ["S"].map((s) => ({
        size: s,
        price: 0,
        offerPrice: 0,
        discount: 0,
        stock: 0,
        outOfStock: false,
        selected: false,
        gst: "",
        gstType: "exclusive",
        brand: "",
      }));
      formik.setFieldValue("sizes", defaults);
      formik.setFieldValue("activeSize", 0);
    }
  }, []);

  // ✅ Light revalidation (no spam)
  const revalidateTimeout = useRef(null);
  useEffect(() => {
    if (formik.values.productType === "Clothing") {
      clearTimeout(revalidateTimeout.current);
      revalidateTimeout.current = setTimeout(() => {
        formik.validateField("sizes");
      }, 250);
    }
  }, [JSON.stringify(formik.values.sizes)]);

  const activeIndex = formik.values.activeSize;
  const activeSize = formik.values.sizes?.[activeIndex] || null;

  const handleAddSize = (size) => {
    if (!size) return;
    const updated = [...formik.values.sizes];
    updated.push({
      size,
      price: 0,
      offerPrice: 0,
      discount: 0,
      stock: 0,
      outOfStock: false,
      selected: false,
      gst: "",
      gstType: "exclusive",
      brand: "",
    });
    formik.setFieldValue("sizes", updated);
    formik.setFieldValue("activeSize", updated.length - 1);
  };

  return (
    <div className="form_group mt-3 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Shirt className="text-blue-600" /> Clothing Variants
        </h3>
        <small className="text-gray-500">Manage pricing and stock by size</small>
      </div>

      {/* Validation error */}
      {formik.errors.sizes && typeof formik.errors.sizes === "string" && (
        <p className="text-red-500 text-sm font-medium">
          {formik.errors.sizes}
        </p>
      )}

      {/* Size Selector Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-4">
        <AnimatePresence>
          {formik.values.sizes?.map((item, index) => (
            <motion.div
              key={item.size}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              className={`relative rounded-md border p-3 text-center shadow-sm cursor-pointer transition-all ${
                activeIndex === index
                  ? "border-blue-600 bg-blue-50 shadow-md"
                  : "border-gray-200 bg-white hover:border-blue-300"
              }`}
              onClick={() => {
                // ✅ mark selected + activate editor
                const updated = formik.values.sizes.map((s, i) => ({
                  ...s,
                  selected: i === index,
                }));
                formik.setFieldValue("sizes", updated);
                formik.setFieldValue("activeSize", index);
              }}
            >
              <h4 className="font-semibold text-gray-800">{item.size}</h4>
              <p className="text-xs text-gray-500">Stock: {item.stock || 0}</p>

              {item.discount > 0 && (
                <span className="absolute top-0 left-0 text-[8px] bg-red-100 text-red-600 font-semibold px-1.5 py-0.5 rounded">
                  {item.discount}% OFF
                </span>
              )}
           
              <button
                type="button"
                className="absolute -top-2 -right-2 text-red-500 bg-white rounded-full shadow-sm w-5 h-5 flex items-center justify-center text-xs hover:bg-red-100"
                onClick={(e) => {
                  e.stopPropagation();
                  const updated = [...formik.values.sizes];
                  updated.splice(index, 1);
                  formik.setFieldValue("sizes", updated);
                  if (activeIndex === index)
                    formik.setFieldValue("activeSize", null);
                }}
              >
                ×
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Add new size */}
        {allSizes
          .filter((size) => !formik.values.sizes?.some((s) => s.size === size))
          .map((size) => (
            <motion.button
              key={size}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleAddSize(size)}
              className="flex items-center justify-center border border-dashed border-blue-400 text-blue-600 rounded-md py-3 px-2 sm:text-sm text-[0.7rem] hover:bg-blue-50 transition"
            >
              <PlusCircle className="w-4 h-4 mr-1" /> Add {size}
            </motion.button>
          ))}
      </div>

      {/* Active Editor */}
      {activeSize && (
        <motion.div
          layout
          className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 space-y-4"
        >
          <h4 className="text-gray-700 font-semibold flex items-center gap-2">
            <Tag className="text-blue-600" /> Edit {activeSize.size} Details
          </h4>

          {/* Fields */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {/* Brand */}
            <div className="col-span-2">
              <label className="text-xs text-gray-500">Brand</label>
              <input
                type="text"
                value={activeSize.brand || ""}
                onChange={(e) => {
                  const updated = [...formik.values.sizes];
                  updated[activeIndex].brand = e.target.value;
                  formik.setFieldValue("sizes", updated);
                }}
                placeholder="Eg: Levis, Raymond"
                className="w-full border rounded-md p-2 text-sm focus:ring-1 focus:ring-blue-400 outline-none"
              />
            </div>

            {/* Size readonly */}
            <div>
              <label className="text-xs text-gray-500">Size</label>
              <input
                type="text"
                value={activeSize.size}
                readOnly
                disabled
                className="w-full border rounded-md p-2 text-sm bg-gray-100"
              />
            </div>

            {/* MRP */}
            <div>
              <label className="text-xs text-gray-500">MRP (₹)</label>
              <input
                type="number"
                value={activeSize.price || ""}
                placeholder="💲 Enter MRP"
                onChange={(e) => {
                  const val = Number(e.target.value);
                  const updated = [...formik.values.sizes];
                  updated[activeIndex].price = val > 0 ? val : 0;
                  const { offerPrice } = updated[activeIndex];
                  updated[activeIndex].discount =
                    val && offerPrice
                      ? Math.round(((val - offerPrice) / val) * 100)
                      : 0;
                  formik.setFieldValue("sizes", updated);
                }}
                className={`w-full border rounded-md p-2 text-sm outline-none ${
                  getError(activeIndex, "price")
                    ? "border-red-400 focus:ring-red-200"
                    : "focus:ring-blue-400"
                }`}
              />
            </div>

            {/* Offer */}
            <div>
              <label className="text-xs text-gray-500">Offer (₹)</label>
              <input
                type="number"
                placeholder="🏷️ Offer"
                value={activeSize.offerPrice || ""}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  const updated = [...formik.values.sizes];
                  updated[activeIndex].offerPrice = val > 0 ? val : 0;
                  const { price } = updated[activeIndex];
                  updated[activeIndex].discount =
                    price && val
                      ? Math.round(((price - val) / price) * 100)
                      : 0;
                  formik.setFieldValue("sizes", updated);
                }}
                className="w-full border rounded-md p-2 text-sm focus:ring-1 focus:ring-green-400 outline-none"
              />
            </div>

            {/* Stock */}
            <div>
              <label className="text-xs text-gray-500">Stock</label>
              <input
                type="number"
                placeholder="📦 Enter Stock"
                value={activeSize.stock || ""}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  const updated = [...formik.values.sizes];
                  updated[activeIndex].stock = val > 0 ? val : 0;
                  updated[activeIndex].outOfStock = val <= 0;
                  formik.setFieldValue("sizes", updated);
                }}
                className={`w-full border rounded-md p-2 text-sm outline-none ${
                  getError(activeIndex, "stock")
                    ? "border-red-400 focus:ring-red-200"
                    : "focus:ring-yellow-300"
                }`}
              />
            </div>

            {/* GST */}
            <div>
              <label className="text-xs text-gray-500">GST %</label>
              <select
                value={activeSize.gst || ""}
                onChange={(e) => {
                  const updated = [...formik.values.sizes];
                  updated[activeIndex].gst = Number(e.target.value);
                  formik.setFieldValue("sizes", updated);
                }}
                className="w-full border rounded-md p-2 bg-white text-sm focus:ring-1 focus:ring-green-300 outline-none"
              >
                <option value="">Select</option>
                {[0, 2, 5, 12, 18, 28].map((g) => (
                  <option key={g} value={g}>
                    {g}%
                  </option>
                ))}
              </select>
            </div>

            {/* GST Type */}
            <div>
              <label className="text-xs text-gray-500">GST Type</label>
              <select
                value={activeSize.gstType}
                onChange={(e) => {
                  const updated = [...formik.values.sizes];
                  updated[activeIndex].gstType = e.target.value;
                  formik.setFieldValue("sizes", updated);
                }}
                className="w-full border rounded-md p-2 bg-white text-sm focus:ring-1 focus:ring-blue-300 outline-none"
              >
                <option value="exclusive">Exclusive</option>
                <option value="inclusive">Inclusive</option>
              </select>
            </div>
          </div>

          {/* Preview */}
          <motion.div
            layout
            className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-md p-4 shadow-inner"
          >
            <div className="flex items-center justify-between">
              <h5 className="text-gray-700 font-semibold text-sm flex items-center gap-2">
                <Layers className="text-blue-600 w-4 h-4" />
                {formik.values.itemName || "Product"} ({activeSize.size})
              </h5>
              {activeSize.outOfStock && (
                <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                  Out of Stock
                </span>
              )}
            </div>

            <div className="mt-2 grid sm:grid-cols-2 gap-2 text-sm">
              <p>
                💰 Price:{" "}
                <span className="font-semibold">
                  ₹{activeSize.offerPrice || activeSize.price || 0}
                </span>{" "}
                {activeSize.discount > 0 && (
                  <span className="text-red-500 font-medium">
                    ({activeSize.discount}% OFF)
                  </span>
                )}
              </p>
              <p>
                🧾 GST: {activeSize.gst || 0}% ({activeSize.gstType})
              </p>
              <p>📦 Stock: {activeSize.stock || 0}</p>
              <p>🏷️ Brand: {activeSize.brand || "—"}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
