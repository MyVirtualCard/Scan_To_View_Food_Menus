

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useRef, useEffect } from "react";
import { CiSquarePlus } from "react-icons/ci";
import toast from "react-hot-toast";
import axios from "axios";
export default function GroceryVariants({ formik, units }) {
  const variantRefs = useRef([]);
const [uploading, setUploading] = useState(false);
const [uploadProgress, setUploadProgress] = useState(0);

  // Focus on new variant
  useEffect(() => {
    const lastIndex = formik.values.groceryVariants.length - 1;
    if (variantRefs.current[lastIndex]) {
      // variantRefs.current[lastIndex].focus();
    }
  }, [formik.values.groceryVariants.length]);

  const handleAddVariant = () => {

const newVariant = {
  label: "",
  qty: "",
  unit: "",
  price: "",
  offerPrice: "",
  discount: 0,
  gst: "",
  gstType: "exclusive",
  stock: "",

  // 🔥 IMAGE FIELDS (PER VARIANT)
  ImageType: "Upload_Image", // Upload_Image | Paste_Image_Address | Both
  ImageAddress: [],
  images: [],
};

    formik.setFieldValue("groceryVariants", [
      newVariant,
      ...formik.values.groceryVariants,
    ]);
  };

  const handleRemove = (index) => {
    const updated = [...formik.values.groceryVariants];
    updated.splice(index, 1);
    formik.setFieldValue("groceryVariants", updated);
  };
const handleVariantFileUpload = async (index, files) => {
  if (!files || files.length === 0) return;

  const maxSize = 2 * 1024 * 1024; // 2MB
  const uploadedImages = [];
  let failedCount = 0;

  setUploading(true);
  setUploadProgress(0);

  for (let i = 0; i < files.length; i++) {
    const file = files[i];

    // ❌ Size check
    if (file.size > maxSize) {
      toast.error(`${file.name} is larger than 2MB`);
      failedCount++;
      continue;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "zap_dine"); // MUST be unsigned
      formData.append("folder", "items/grocery");

      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          onUploadProgress: (progressEvent) => {
            const percent = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(percent);
          },
        }
      );

      const data = res.data;

      if (data?.secure_url && data?.public_id) {
        uploadedImages.push({
          url: data.secure_url,
          public_id: data.public_id,
        });
      } else {
        failedCount++;
      }
    } catch (err) {
      failedCount++;
      console.error(
        "Cloudinary upload error:",
        err.response?.data || err.message
      );
    }
  }

  // ✅ Append only successful uploads
  if (uploadedImages.length > 0) {
    const existing =
      formik.values.groceryVariants[index].images || [];

    formik.setFieldValue(
      `groceryVariants[${index}].images`,
      [...existing, ...uploadedImages]
    );
  }

  // ✅ Honest toasts
  if (uploadedImages.length && failedCount === 0) {
    toast.success("All images uploaded successfully");
  } else if (uploadedImages.length && failedCount > 0) {
    toast.error(`${failedCount} image(s) failed to upload`);
  } else {
    toast.error("All image uploads failed");
  }

  setUploading(false);
  setUploadProgress(0);
};


const handleAddImageLink = (index, url) => {
  if (!url) return;

  const existing = formik.values.groceryVariants[index].ImageAddress || [];

  formik.setFieldValue(
    `groceryVariants[${index}].ImageAddress`,
    [...existing, url]
  );
};

  return (
    <motion.div
      layout
      className="form_group mt-0 space-y-6 border-t border-gray-200 pt-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between w-full flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          🧺 Grocery Variants
        </h3>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={handleAddVariant}
          className="flex items-center gap-2 from-purple-500 to-indigo-500 bg-gradient-to-r hover:bg-gradient-to-l text-white px-4 py-2 rounded-sm text-sm shadow-md"
        >
          <CiSquarePlus className="text-white text-2xl" /> Add Variant
        </motion.button>
      </div>

      {/* Show top-level error */}
      {typeof formik.errors.groceryVariants === "string" && (
        <p className="text-red-500 text-sm">{formik.errors.groceryVariants}</p>
      )}

      {/* Variant Cards */}
      <div className="grid w-full lg:grid-cols-3 gap-5">
        {/* ✅ VARIANT FORM LIST */}
        <div className="col-span-full lg:col-span-2 space-y-4 relative">
          <AnimatePresence initial={false}>
            {formik.values.groceryVariants.map((variant, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                className="relative bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-300"
              >
                {/* Remove Button */}
                {formik.values.groceryVariants.length > 1 && (
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    type="button"
                    onClick={() => handleRemove(index)}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-xs font-bold"
                  >
                    ✕
                  </motion.button>
                )}

                {/* Quantity + Unit + Stock */}
                <div className="grid grid-cols-3 sm:grid-cols-3 gap-4">
                  {/* Quantity */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Pack Size <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="number"
                      name={`groceryVariants[${index}].qty`}
                      value={variant.qty}
                      onChange={(e) => {
                        const qty = e.target.value;
                        formik.setFieldValue(`groceryVariants[${index}].qty`, qty);
                        formik.setFieldValue(
                          `groceryVariants[${index}].label`,
                          `${qty}${variant.unit || ""}`
                        );
                      }}
                      placeholder={`e.g. 500${variant.unit}`}
                      className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                    />
                    {formik.touched.groceryVariants?.[index]?.qty &&
                      formik.errors.groceryVariants?.[index]?.qty && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.groceryVariants[index].qty}
                        </p>
                      )}
                  </div>

                  {/* Unit */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Unit <sup className="text-red-500">*</sup>
                    </label>
                    <select
                      name={`groceryVariants[${index}].unit`}
                      value={variant.unit}
                      onChange={(e) => {
                        const unit = e.target.value;
                        formik.setFieldValue(`groceryVariants[${index}].unit`, unit);
                        formik.setFieldValue(
                          `groceryVariants[${index}].label`,
                          `${variant.qty || ""}${unit}`
                        );
                      }}
                      className="border rounded-md p-2 w-full text-sm bg-white focus:ring-2 focus:ring-green-400 outline-none"
                    >
                      <option value="">Select Unit</option>
                      {units.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                    {formik.touched.groceryVariants?.[index]?.unit &&
                      formik.errors.groceryVariants?.[index]?.unit && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.groceryVariants[index].unit}
                        </p>
                      )}
                  </div>

                  {/* Stock */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Stock <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="number"
                      name={`groceryVariants[${index}].stock`}
                      value={variant.stock}
                      onChange={formik.handleChange}
                      placeholder="Qty"
                      className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                    />
                    {formik.touched.groceryVariants?.[index]?.stock &&
                      formik.errors.groceryVariants?.[index]?.stock && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.groceryVariants[index].stock}
                        </p>
                      )}
                  </div>
                </div>

                {/* Price + Offer Price */}
                <div className="grid grid-cols-2 gap-4 mt-3">
                  {/* MRP */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      MRP (₹) <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="number"
                      name={`groceryVariants[${index}].price`}
                      value={variant.price}
                      onChange={(e) => {
                        const price = Number(e.target.value);
                        formik.setFieldValue(`groceryVariants[${index}].price`, price);
                        if (variant.offerPrice) {
                          const discount = price
                            ? Math.round(((price - variant.offerPrice) / price) * 100)
                            : 0;
                          formik.setFieldValue(
                            `groceryVariants[${index}].discount`,
                            discount
                          );
                        }
                      }}
                      placeholder="e.g. 100"
                      className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                    />
                    {formik.touched.groceryVariants?.[index]?.price &&
                      formik.errors.groceryVariants?.[index]?.price && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.groceryVariants[index].price}
                        </p>
                      )}
                  </div>

                  {/* Offer Price */}
                  <div className="relative">
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Offer Price (₹)
                    </label>
                    <input
                      type="number"
                      name={`groceryVariants[${index}].offerPrice`}
                      value={variant.offerPrice}
                      onChange={(e) => {
                        const offerPrice = Number(e.target.value);
                        formik.setFieldValue(
                          `groceryVariants[${index}].offerPrice`,
                          offerPrice
                        );
                        if (variant.price) {
                          const discount = variant.price
                            ? Math.round(
                                ((variant.price - offerPrice) / variant.price) * 100
                              )
                            : 0;
                          formik.setFieldValue(
                            `groceryVariants[${index}].discount`,
                            discount
                          );
                        }
                      }}
                      placeholder="e.g. 80"
                      className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                    />
                    {variant.discount > 0 && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute right-2 top-[34px] text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full"
                      >
                        {variant.discount}% OFF
                      </motion.span>
                    )}
                  </div>
                </div>

                {/* GST Settings */}
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      GST (%)
                    </label>
                    <select
                      name={`groceryVariants[${index}].gst`}
                      value={variant.gst}
                      onChange={(e) =>
                        formik.setFieldValue(
                          `groceryVariants[${index}].gst`,
                          Number(e.target.value)
                        )
                      }
                      className="border rounded-md p-2 w-full text-sm bg-white focus:ring-2 focus:ring-green-400 outline-none"
                    >
                      <option value="">Select</option>
                      {[0, 2, 5, 12, 18, 28].map((g) => (
                        <option key={g} value={g}>
                          {g}%
                        </option>
                      ))}
                    </select>
                    {formik.touched.groceryVariants?.[index]?.gst &&
                      formik.errors.groceryVariants?.[index]?.gst && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.groceryVariants[index].gst}
                        </p>
                      )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      GST Type
                    </label>
                    <select
                      name={`groceryVariants[${index}].gstType`}
                      value={variant.gstType}
                      onChange={formik.handleChange}
                      className="border rounded-md p-2 w-full text-sm bg-white focus:ring-2 focus:ring-green-400 outline-none"
                    >
                      <option value="exclusive">Exclusive</option>
                      <option value="inclusive">Inclusive</option>
                    </select>
                    {formik.touched.groceryVariants?.[index]?.gstType &&
                      formik.errors.groceryVariants?.[index]?.gstType && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.groceryVariants[index].gstType}
                        </p>
                      )}
                  </div>
                </div>
 {/* 🖼️ Variant Images */}
<div className="mt-5 pt-1">
  <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-1">
    🖼️ Variant Images <sup className="text-red-500">*</sup>
  </h4>

  {/* Image Type Switch */}
  <div className="mb-4">
    <select
      value={variant.ImageType}
      onChange={(e) =>
        formik.setFieldValue(
          `groceryVariants[${index}].ImageType`,
          e.target.value
        )
      }
      className="border rounded-md p-2 text-sm w-full bg-white"
    >
      <option value="Upload_Image">Upload Images</option>
      <option value="Paste_Image_Address">Paste Image Links</option>
    </select>
  </div>


{/* ================= UPLOAD MODE ================= */}
{variant.ImageType === "Upload_Image" && (
  <div className="space-y-4">

    {/* Upload Zone */}
    <label
      className={`relative cursor-pointer border-2 border-dashed rounded-lg p-5 flex flex-col items-center justify-center transition
        ${
          uploading
            ? "border-green-400 bg-green-50 cursor-not-allowed"
            : "border-gray-300 hover:border-green-400 hover:bg-green-50"
        }`}
    >
      <span className="text-3xl mb-1">
        {uploading ? "⏳" : "📤"}
      </span>

      <span className="text-sm font-semibold text-gray-700">
        {uploading ? "Uploading images..." : "Click to upload images"}
      </span>

      <span className="text-xs text-gray-500">
        {uploading
          ? `${uploadProgress}% completed`
          : "You can upload multiple times"}
      </span>

      <input
        type="file"
        accept="image/*"
        multiple
        disabled={uploading}
        className="hidden"
        onChange={(e) =>
          handleVariantFileUpload(index, e.target.files)
        }
      />

      {/* Progress Bar Overlay */}
      {uploading && (
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-200 rounded-b-lg overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-300"
            style={{ width: `${uploadProgress}%` }}
          />
        </div>
      )}
    </label>

    {/* Preview Grid */}
    {variant.images?.length > 0 && (
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {variant.images.map((img, i) => (
          <div
            key={i}
            className="group relative rounded-sm overflow-hidden border border-gray-300 shadow-sm bg-white"
          >
            <img
              src={img.url}
              className="w-full h-24 object-cover transition group-hover:scale-105"
            />

            {/* Remove */}
            {!uploading && (
              <button
                type="button"
                onClick={() => {
                  const updated = [...variant.images];
                  updated.splice(i, 1);
                  formik.setFieldValue(
                    `groceryVariants[${index}].images`,
                    updated
                  );
                }}
                className="absolute top-1 right-1 bg-black/70 text-white text-xs rounded-full px-2 py-0.5 opacity-0 group-hover:opacity-100 transition"
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>
    )}

    {/* Uploading Skeletons */}
    {uploading && (
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {[1, 2, 3].map((_, i) => (
          <div
            key={i}
            className="h-24 rounded-lg bg-gray-200 animate-pulse"
          />
        ))}
      </div>
    )}
  </div>
)}



{/* ================= PASTE MODE ================= */}
{variant.ImageType === "Paste_Image_Address" && (
  <div className="space-y-4">

    {/* Paste Input + Add Button */}
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Paste image URL (https://...)"
        className="border rounded-md p-2 text-sm w-full"
        value={variant._tempImageUrl || ""}
        onChange={(e) =>
          formik.setFieldValue(
            `groceryVariants[${index}]._tempImageUrl`,
            e.target.value
          )
        }
      />

      <button
        type="button"
        onClick={() => {
          const url = variant._tempImageUrl?.trim();

          // ❌ basic validation
          if (!url) return;
          if (!/^https?:\/\/.+/i.test(url)) {
            toast.error("Please enter a valid image URL");
            return;
          }

          const existing = variant.ImageAddress || [];

          // ❌ prevent duplicates
          if (existing.includes(url)) {
            toast.error("This image URL is already added");
            return;
          }

          formik.setFieldValue(
            `groceryVariants[${index}].ImageAddress`,
            [...existing, url]
          );

          // clear temp input
          formik.setFieldValue(
            `groceryVariants[${index}]._tempImageUrl`,
            ""
          );
        }}
        className="px-4 py-2 text-sm rounded-md bg-green-600 text-white hover:bg-green-700 transition"
      >
        Add
      </button>
    </div>

    <p className="text-xs text-gray-500">
      You can add multiple image URLs. JPG, PNG, WEBP recommended.
    </p>

    {/* Preview Grid */}
    {variant.ImageAddress?.length > 0 && (
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {variant.ImageAddress.map((url, i) => (
          <div
            key={i}
            className="group relative rounded-sm overflow-hidden border border-gray-300 shadow-sm bg-white"
          >
            <img
              src={url}
              alt={`variant-${index}-img-${i}`}
              className="w-full h-24 object-cover transition group-hover:scale-105"
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/150?text=Invalid+Image";
              }}
            />

            {/* Remove */}
            <button
              type="button"
              onClick={() => {
                const updated = [...variant.ImageAddress];
                updated.splice(i, 1);
                formik.setFieldValue(
                  `groceryVariants[${index}].ImageAddress`,
                  updated
                );
              }}
              className="absolute top-1 right-1 bg-black/70 text-white text-xs rounded-full px-2 py-0.5 opacity-0 group-hover:opacity-100 transition"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    )}
  </div>
)}

</div>


              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* ✅ PREVIEW SECTION */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-sm sm:p-4 p-2 shadow-inner max-h-[500px] overflow-y-auto">
          <h4 className="text-base font-semibold text-gray-800 mb-2 flex items-center gap-2">
            🧾 Live Preview
          </h4>

          {formik.values.groceryVariants.length === 0 ? (
            <p className="text-gray-500 italic text-sm text-center py-6">
              No variants added yet.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {formik.values.groceryVariants.map((v, i) => {
                const displayLabel =
                  v.label || `${v.qty || ""}${v.unit ? ` ${v.unit}` : ""}`;
                const base = Number(v.offerPrice || v.price || 0);
                const gstPercent = Number(v.gst || 0);
                let gstValue = 0;
                let finalPrice = base;

                if (v.gstType === "exclusive") {
                  gstValue = (base * gstPercent) / 100;
                  finalPrice = base + gstValue;
                } else {
                  gstValue = (base * gstPercent) / (100 + gstPercent);
                }

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white border border-green-200 rounded-md p-3 shadow-sm cursor-pointer hover:shadow-md transition-all"
                  >
                    <p className="font-semibold text-gray-800 text-sm mb-1">
                      {displayLabel}
                    </p>
                    <p className="text-xs text-gray-600 mb-1">
                      ₹{finalPrice.toFixed(2)}{" "}
                      {v.discount > 0 && (
                        <span className="text-red-500 font-medium">
                          ({v.discount}% OFF)
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-gray-500">
                      Stock: {v.stock || 0} | GST: {v.gst}% {v.gstType}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
