import { motion, AnimatePresence } from "framer-motion";

export default function FootwearFields({ formik }) {
    console.log(formik)
  return (
    <div className="form_group mt-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between w-full flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          👟 Footwear Variants
        </h3>

        {/* Add Variant */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={() =>
            formik.setFieldValue("footwearVariants", [
              ...formik.values.footwearVariants,
              {
                size: "",
                color: "",
                stock: "",
                price: "",
                offerPrice: "",
                discount: 0,
                  brand: "", 
                gst: "",
                gstType: "exclusive",
              },
            ])
          }
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-sm shadow-sm"
        >
          ➕ Add Variant
        </motion.button>
      </div>

      <div className="grid w-full lg:grid-cols-3 gap-5">
        {/* VARIANT FORM LIST */}
        <div className="col-span-full lg:col-span-2 space-y-4">
          <AnimatePresence>
            {formik.values.footwearVariants.map((variant, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative bg-white border border-gray-200 rounded-md p-2 transition text-sm"
              >
                {/* Remove */}
                {formik.values.footwearVariants.length > 1 && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    type="button"
                    onClick={() => {
                      const updated = [...formik.values.footwearVariants];
                      updated.splice(index, 1);
                      formik.setFieldValue("footwearVariants", updated);
                    }}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-xs"
                  >
                    ✕
                  </motion.button>
                )}
{/* BRAND NAME */}
<div className="my-3">
  <label className="block text-gray-700 font-medium mb-1">
    Brand Name <small className="text-gray-500">(Optional)</small>
  </label>
  <input
    type="text"
    name={`footwearVariants[${index}].brand`}
    value={variant.brand}
    onChange={formik.handleChange}
    placeholder="e.g. Nike, Adidas, Bata"
    className="border rounded-md p-2 w-full focus:ring-1 focus:ring-blue-400 outline-none"
  />
</div>

                {/* SIZE + STOCK */}
                <div className="grid grid-cols-3 gap-3">
                  {/* Size */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      Size <sup className="text-red-500">*</sup>
                    </label>
                    <select
                      name={`footwearVariants[${index}].size`}
                      value={variant.size}
                      onChange={formik.handleChange}
                      className="border rounded-md p-2 w-full bg-white focus:ring-1 focus:ring-blue-400 outline-none"
                    >
                      <option value="">Select Size</option>
                      {[5, 6, 7, 8, 9, 10, 11].map((size) => (
                        <option key={size} value={size}>
                          {size} UK/India
                        </option>
                      ))}
                    </select>
                  </div>
    {/* Color */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      Color <small className="text-gray-500">(Optional)</small>
                    </label>
                    <input
                      type="text"
                      name={`footwearVariants[${index}].color`}
                      value={variant.color}
                      onChange={formik.handleChange}
                      placeholder="e.g. Black , Blue"
                      className="border rounded-md p-2 w-full focus:ring-1 focus:ring-blue-400 outline-none"
                    />
                  </div>

                  {/* Stock */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      Stock <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="number"
                      name={`footwearVariants[${index}].stock`}
                      value={variant.stock}
                      onChange={formik.handleChange}
                      placeholder="e.g. 10"
                      className="border rounded-md p-2 w-full focus:ring-1 focus:ring-blue-400 outline-none"
                    />
                  </div>
                </div>

                {/* PRICE + OFFER PRICE */}
                <div className="grid grid-cols-2 gap-3 mt-3">
                  {/* MRP */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      MRP (₹) <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="number"
                      name={`footwearVariants[${index}].price`}
                      value={variant.price}
                      onChange={(e) => {
                        const price = Number(e.target.value);
                        formik.setFieldValue(
                          `footwearVariants[${index}].price`,
                          price > 0 ? price : ""
                        );

                        if (variant.offerPrice) {
                          const discount = Math.round(
                            ((price - variant.offerPrice) / price) * 100
                          );
                          formik.setFieldValue(
                            `footwearVariants[${index}].discount`,
                            discount
                          );
                        }
                      }}
                      placeholder="e.g. 999"
                      className="border rounded-md p-2 w-full focus:ring-1 focus:ring-blue-400 outline-none"
                    />
                  </div>

                  {/* Offer Price */}
                  <div className="relative">
                    <label className="block text-gray-700 font-medium mb-1">
                      Offer Price (₹)
                    </label>
                    <input
                      type="number"
                      name={`footwearVariants[${index}].offerPrice`}
                      value={variant.offerPrice}
                      onChange={(e) => {
                        const offerPrice = Number(e.target.value);
                        formik.setFieldValue(
                          `footwearVariants[${index}].offerPrice`,
                          offerPrice > 0 ? offerPrice : ""
                        );

                        if (variant.price) {
                          const discount = Math.round(
                            ((variant.price - offerPrice) /
                              variant.price) *
                              100
                          );
                          formik.setFieldValue(
                            `footwearVariants[${index}].discount`,
                            discount
                          );
                        }
                      }}
                      placeholder="e.g. 799"
                      className="border rounded-md p-2 w-full focus:ring-1 focus:ring-blue-400 outline-none"
                    />

                    {variant.discount > 0 && (
                      <span className="absolute right-2 top-[34px] text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full">
                        {variant.discount}% OFF
                      </span>
                    )}
                  </div>
                </div>

                {/* GST */}
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      GST (%)
                    </label>
                    <select
                      name={`footwearVariants[${index}].gst`}
                      value={variant.gst}
                      onChange={(e) =>
                        formik.setFieldValue(
                          `footwearVariants[${index}].gst`,
                          Number(e.target.value)
                        )
                      }
                      className="border rounded-md p-2 w-full bg-white focus:ring-1 focus:ring-blue-400 outline-none"
                    >
                      <option value="">Select GST</option>
                      {[0, 5, 12, 18].map((g) => (
                        <option key={g} value={g}>
                          {g}%
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      GST Type
                    </label>
                    <select
                      name={`footwearVariants[${index}].gstType`}
                      value={variant.gstType}
                      onChange={formik.handleChange}
                      className="border rounded-md p-2 w-full bg-white focus:ring-1 focus:ring-blue-400 outline-none"
                    >
                      <option value="exclusive">Exclusive</option>
                      <option value="inclusive">Inclusive</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* PREVIEW */}
        <div className="bg-blue-50 border border-blue-200 rounded-md p-4 shadow-inner">
          <h4 className="text-base font-semibold text-gray-800 mb-2 flex items-center gap-2">
            👟 Preview
          </h4>

          {formik.values.footwearVariants.length === 0 ? (
            <p className="text-gray-500 italic text-sm text-center py-6">
              No variants added yet.
            </p>
          ) : (
            <div className="flex flex-wrap gap-3 sm:flex-nowrap sm:overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-blue-100 scroll-smooth snap-x snap-mandatory">
              {formik.values.footwearVariants.map((v, i) => {
                const base = Number(v.offerPrice || v.price || 0);
                const gstPercent = Number(v.gst || 0);
                let gstValue = 0;
                let finalPrice = base;

                if (v.gstType === "exclusive") {
                  gstValue = (base * gstPercent) / 100;
                  finalPrice = base + gstValue;
                } else {
                  gstValue =
                    (base * gstPercent) / (100 + gstPercent);
                }

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="min-w-full sm:min-w-[180px] bg-white border border-blue-100 rounded-md p-3 shadow-sm hover:shadow-md transition-all duration-200 snap-center"
                  >
                  <p className="font-semibold text-gray-800 text-sm mb-1">
  {v.brand && <span className="text-blue-600">{v.brand}</span>} 
  {v.brand && " • "}
  Size {v.size}
  {v.color && ` • ${v.color.slice(0, 1).toUpperCase() + v.color.slice(1, 50)} Color`}
</p>

                    
                    <p className="text-xs text-gray-500 mb-1">
                      ₹{finalPrice.toFixed(2)}{" "}
                      {v.discount > 0 && (
                        <span className="text-red-500 font-medium">
                          ({v.discount}% OFF)
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-gray-600">
                      Stock: {v.stock || 0} | GST: {v.gst}% {v.gstType}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
