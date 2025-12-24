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
  const [activePreviewIndex, setActivePreviewIndex] = useState(null);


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
  sku: "",
  skuMode: "auto", // 🔥 auto | manual
  barcode: "",
  productLabel:"none",
  gstType: "exclusive",
  stock: "",
  ImageType: "Upload_Image",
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

    const MAX_IMAGES = 5;
    const MAX_SIZE = 2 * 1024 * 1024; // 2MB

    const existing = formik.values.groceryVariants[index].images || [];

    if (existing.length >= MAX_IMAGES) {
      toast.error("Maximum 5 images allowed per variant");
      return;
    }

    const remainingSlots = MAX_IMAGES - existing.length;
    const selectedFiles = Array.from(files);

    if (selectedFiles.length > remainingSlots) {
      toast.error(
        `Only ${remainingSlots} more image(s) allowed. Extra files ignored.`
      );
    }

    const filesToUpload = selectedFiles.slice(0, remainingSlots);

    const uploadedImages = [];
    let failedCount = 0;

    setUploading(true);
    setUploadProgress(0);

    for (let file of filesToUpload) {
      // ❌ Size check
      if (file.size > MAX_SIZE) {
        toast.error(`${file.name} exceeds 2MB`);
        failedCount++;
        continue;
      }

      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "zap_dine");
        formData.append("folder", "items/grocery");

        const res = await axios.post(
          "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
            onUploadProgress: (e) => {
              const percent = Math.round((e.loaded * 100) / e.total);
              setUploadProgress(percent);
            },
          }
        );

        if (res.data?.secure_url && res.data?.public_id) {
          uploadedImages.push({
            url: res.data.secure_url,
            public_id: res.data.public_id,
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

    // ✅ Append successful uploads
    if (uploadedImages.length > 0) {
      formik.setFieldValue(`groceryVariants[${index}].images`, [
        ...existing,
        ...uploadedImages,
      ]);
    }

    // ✅ Honest feedback
    if (uploadedImages.length && failedCount === 0) {
      toast.success("Images uploaded successfully");
    } else if (uploadedImages.length && failedCount > 0) {
      toast.error(`${failedCount} image(s) failed to upload`);
    } else {
      toast.error("No images were uploaded");
    }

    setUploading(false);
    setUploadProgress(0);
  };
const generateSku = (name, label) =>
  `${name || "PRODUCT"}-${label || "VARIANT"}`
    .toUpperCase()
    .replace(/\s+/g, "-")
    .replace(/[^A-Z0-9-]/g, "");

const updateVariantLabelAndSku = (index, updates) => {
  const variant = formik.values.groceryVariants[index];

  const updatedVariant = {
    ...variant,
    ...updates,
  };

  const label = `${updatedVariant.qty || ""}${updatedVariant.unit || ""}`;
  updatedVariant.label = label;

  if (
    updatedVariant.skuMode === "auto" &&
    formik.values.itemName
  ) {
    updatedVariant.sku = generateSku(formik.values.itemName, label);
  }

  const updatedVariants = [...formik.values.groceryVariants];
  updatedVariants[index] = updatedVariant;

  formik.setFieldValue("groceryVariants", updatedVariants);
};

useEffect(() => {
  const updated = formik.values.groceryVariants.map((v) => {
    if (v.skuMode === "auto") {
      return {
        ...v,
        sku: generateSku(formik.values.itemName, v.label),
      };
    }
    return v;
  });

  formik.setFieldValue("groceryVariants", updated);
}, [formik.values.itemName]);

console.log(formik.values.groceryVariants)

  return (
    <motion.div
      layout
      className="form_group mt-0 space-y-6 border-t border-gray-200 pt-4 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="absolute">
        <small>{formik.values.groceryVariants.index}</small>
      </div>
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
      <div className="grid w-full lg:grid-cols-3 gap-5 relative">
        {/* ✅ VARIANT FORM LIST */}
        <div className="col-span-full lg:col-span-3 space-y-4 relative">
          <AnimatePresence initial={false}>
            {formik.values.groceryVariants.map((variant, index) => {
              const imageError =
                formik.touched.groceryVariants?.[index] &&
                (formik.errors.groceryVariants?.[index]?.images ||
                  formik.errors.groceryVariants?.[index]?.ImageAddress);

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  className="relative bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-300"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActivePreviewIndex(
                        activePreviewIndex === index ? null : index
                      )
                    }
                    className="absolute top-2 right-2 text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700 transition"
                  >
                    👁 Preview
                  </button>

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
onChange={(e) =>
  updateVariantLabelAndSku(index, { qty: e.target.value })
}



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
onChange={(e) =>
  updateVariantLabelAndSku(index, { unit: e.target.value })
}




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
                          formik.setFieldValue(
                            `groceryVariants[${index}].price`,
                            price
                          );
                          if (variant.offerPrice) {
                            const discount = price
                              ? Math.round(
                                  ((price - variant.offerPrice) / price) * 100
                                )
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
                                  ((variant.price - offerPrice) /
                                    variant.price) *
                                    100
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
                  {/* 🔢 SKU & BARCODE */}
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    {/* SKU */}
                    <div className="relative">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        🔖 SKU <sup className="text-red-500">*</sup>
                      </label>
 
<input
  type="text"
  value={variant.sku}
  onChange={(e) => {
    const value = e.target.value
      .toUpperCase()
      .replace(/\s+/g, "-");

    const updatedVariants = [...formik.values.groceryVariants];
    updatedVariants[index] = {
      ...variant,
      sku: value,
      skuMode: "manual", // 🔥 LOCK IT
    };

    formik.setFieldValue("groceryVariants", updatedVariants);
  }}
  className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
/>



                     <p className="text-[10px] text-gray-400 mt-1">
  {variant.sku
    ? `Current: ${variant.sku}`
    : `Auto: ${generateSku(formik.values.itemName, variant.label)}`}
</p>

                      {formik.touched.groceryVariants?.[index]?.sku &&
                        formik.errors.groceryVariants?.[index]?.sku && (
                          <p className="text-red-500 text-xs mt-1">
                            {formik.errors.groceryVariants[index].sku}
                          </p>
                        )}
                    </div>

                    {/* BARCODE */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        🧾 Barcode
                      </label>
                      <input
                        type="text"
                        placeholder="Optional"
                        value={variant.barcode}
                        onChange={(e) =>
                          formik.setFieldValue(
                            `groceryVariants[${index}].barcode`,
                            e.target.value
                          )
                        }
                        className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                      />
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
                       
                        onChange={(e) => {
  const type = e.target.value;
  formik.setFieldValue(`groceryVariants[${index}].ImageType`, type);

  if (type === "Upload_Image") {
    formik.setFieldValue(`groceryVariants[${index}].ImageAddress`, []);
  } else {
    formik.setFieldValue(`groceryVariants[${index}].images`, []);
  }
}}

                        className="border rounded-md p-2 text-sm w-full bg-white"
                      >
                        <option value="Upload_Image">Upload Images</option>
                        <option value="Paste_Image_Address">
                          Paste Image Links
                        </option>
                      </select>
                    </div>

                    {/* ================= UPLOAD MODE ================= */}
                    {variant.ImageType === "Upload_Image" && (
                      <div className="space-y-4">
                        {/* Upload Zone */}
                        {variant.images?.length < 5 && (
                          <>
                            <label
                              className={`relative cursor-pointer border-2 border-dashed rounded-lg p-5 flex flex-col items-center justify-center transition
    ${
      imageError
        ? "border-red-500 bg-red-50"
        : uploading
        ? "border-green-400 bg-green-50 cursor-not-allowed"
        : "border-gray-400 hover:border-green-400 hover:bg-green-50"
    }`}
                            >
                              {/* ❌ Image Validation Error */}
                              {formik.touched.groceryVariants?.[index] &&
                                (formik.errors.groceryVariants?.[index]
                                  ?.images ||
                                  formik.errors.groceryVariants?.[index]
                                    ?.ImageAddress) && (
                                  <p className="text-xs text-red-600 absolute bottom-1 right-2 text-start">
                                    {formik.errors.groceryVariants[index]
                                      .images ||
                                      formik.errors.groceryVariants[index]
                                        .ImageAddress}
                                  </p>
                                )}
                              <span className="text-3xl mb-1">
                                {uploading ? "⏳" : "📤"}
                              </span>

                              <span className="text-sm font-semibold text-gray-700">
                                {uploading
                                  ? "Uploading images..."
                                  : "Click to upload images"}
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

                            <span className="text-[11px] text-gray-500">
                              Max file size: 2MB per image • JPG / PNG / WEBP
                            </span>
                          </>
                        )}

                        {/* Preview Grid */}
                        {variant.images?.length > 0 && (
                          <div className="grid grid-cols-3 sm:grid-cols-8 gap-3">
                            {variant.images.map((img, i) => (
                              <div
                                key={i}
                                className="group relative justify-center rounded-sm overflow-hidden border border-gray-300 shadow-sm bg-white"
                              >
                                <img
                                  src={img.url}
                                  className="w-50 h-30 object-cover transition group-hover:scale-102"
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
                                    className="absolute top-1 right-1 bg-red-400 text-white text-[0.6rem] flex justify-center place-items-center rounded-full w-5 h-5 opacity-0 group-hover:opacity-100 hover:bg-red-500 transition"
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
                      <div className="space-y-4 relative">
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
                        {/* ❌ Image Validation Error */}
                        {formik.touched.groceryVariants?.[index] &&
                          (formik.errors.groceryVariants?.[index]?.images ||
                            formik.errors.groceryVariants?.[index]
                              ?.ImageAddress) && (
                            <p className="text-xs text-red-600 absolute -bottom-2 right-15 text-start">
                              {formik.errors.groceryVariants[index].images ||
                                formik.errors.groceryVariants[index]
                                  .ImageAddress}
                            </p>
                          )}
                        <p className="text-xs text-gray-500">
                          You can add multiple image URLs. JPG, PNG, WEBP
                          recommended.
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

                  <AnimatePresence>
                    {activePreviewIndex === index && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="absolute z-50 right-4 bottom-4 w-64 bg-white border border-gray-300 rounded-lg shadow-xl p-3"
                      >
                        <p className="font-semibold text-sm text-gray-800 mb-1">
                          {variant.label || "Variant Preview"}
                        </p>

                        <p className="text-xs text-gray-600 mb-1">
                          Price: ₹{variant.offerPrice || variant.price || 0}
                          {variant.discount > 0 && (
                            <span className="text-red-500 ml-1">
                              ({variant.discount}% OFF)
                            </span>
                          )}
                        </p>

                        <p className="text-xs text-gray-500 mb-2">
                          Stock: {variant.stock || 0}
                        </p>

                        {/* Image Preview */}
                        <div className="grid grid-cols-3 gap-1">
                          {(variant.images?.length > 0
                            ? variant.images.map((i) => i.url)
                            : variant.ImageAddress
                          )
                            ?.slice(0, 3)
                            ?.map((img, i) => (
                              <img
                                key={i}
                                src={img}
                                className="h-12 w-full object-cover rounded"
                              />
                            ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                                {/* Product Highlight */}
              <div className="mt-4">
                <label className="block text-gray-700 font-medium mb-2">
                  Product Highlight
                </label>

                {/* Scrollable container for mobile, grid for larger screens */}
                <div
                  className="   grid grid-cols-2 gap-3 p-2
    sm:grid-cols-3
    md:grid-cols-4
    lg:grid-cols-5
    xl:grid-cols-6
    overflow-visible"
                >
                  {[
                    {
                      value: "none",
                      label: "None",
                      color: "gray",
                      icon: "",
                      tooltip: "No highlight badge will be shown",
                    },
                    {
                      value: "limited-time",
                      label: "Limited Time",
                      color: "blue",
                      icon: "⏳",
                      tooltip: "Available only for a short period",
                    },
                    {
                      value: "limited-stock",
                      label: "Limited Stock",
                      color: "red",
                      icon: "📦",
                      tooltip: "Hurry! Only a few left in stock",
                    },
                    {
                      value: "new-arrival",
                      label: "New Arrival",
                      color: "green",
                      icon: "🆕",
                      tooltip: "Recently added to the store",
                    },
                    {
                      value: "best-seller",
                      label: "Best Seller",
                      color: "orange",
                      icon: "🔥",
                      tooltip: "Customer favorite product",
                    },
                  ].map((item) => {
                 const isSelected =
  variant.productLabel === item.value;

                    return (
                      <label
                        key={item.value}
                        className={`
            relative flex items-center justify-center cursor-pointer rounded-md p-2 flex-shrink-0 transition min-w-[100px]
            ${
              isSelected
                ? `border-1 border-${item.color}-500 bg-${item.color}-50 shadow-md`
                : "border border-gray-200 hover:border-gray-400 bg-white"
            } 
            hover:scale-105
          `}
                      >
                      <input
  type="radio"
  name={`groceryVariants[${index}].productLabel`}
  value={item.value}
  checked={variant.productLabel === item.value}
  onChange={() =>
    formik.setFieldValue(
      `groceryVariants[${index}].productLabel`,
      item.value
    )
  }
  className="absolute opacity-0 w-0 h-0"
/>


                        {/* Badge Content */}
                        <div className="flex items-center gap-1 justify-center">
                          {item.icon && (
                            <span className={`text-${item.color}-600 text-sm`}>
                              {item.icon}
                            </span>
                          )}
                          <span
                            className={`text-${item.color}-700 font-semibold text-xs sm:text-sm truncate`}
                          >
                            {item.label}
                          </span>
                        </div>

                        {/* Tooltip */}
                        <span className="absolute hidden group-hover:block sm:group-hover:block bg-black text-white text-xs rounded-md px-2 py-1 -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                          {item.tooltip}
                        </span>

                        {/* Active selection indicator */}
                        {isSelected && (
                          <span
                            className={`absolute -top-1 -right-1 w-2 h-2 rounded-full bg-${item.color}-500 shadow-md animate-pulse`}
                          ></span>
                        )}
                      </label>
                    );
                  })}
                </div>

                <small className="block text-gray-500 mt-2 italic text-sm">
                  Pick one highlight (optional). Customers will see this badge
                  on the product card.
                </small>
              </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
