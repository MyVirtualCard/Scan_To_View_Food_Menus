import React, { useRef, useState } from "react";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { CiSquarePlus } from "react-icons/ci";
import toast from "react-hot-toast";
import axios from "axios";
import { Eye, EyeOff, PackageX, PackageCheck } from "lucide-react";
import { X, GripVertical } from "lucide-react";
import { useContext } from "react";
import { AppContext } from "../../../../../Context/Global_Context";
import FeaturesEditor from "./FeatureEditor";
export default function ElectronicsFieldsUpdate({ formik, Id,confirm, setConfirm }) {
  let { backendUrl } = useContext(AppContext);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const MAX_IMAGES = 5;
  const [showColorPicker, setShowColorPicker] = useState(null);
  const colorSectionRef = useRef(null);
  const [activeVariantIndex, setActiveVariantIndex] = useState(null);


  /* ---------------- HELPERS ---------------- */

  const update = (path, value) => formik.setFieldValue(path, value);
  const handleAddVariant = () => {
    const newVariant = {
      // DOMAIN FIELDS
      brand: "",
      model: "",
      colorName: "",
      colorCode: "#000000",
      warranty: "",
      features: [],

      // PRICING
      price: "",
      offerPrice: "",
      discount: 0,

      // TAX
      gst: "",
      gstType: "exclusive",

      // INVENTORY
      stock: 0,
      outOfStock: false,
      _lastStock: null,

      // IDENTIFIERS
      skuMode: "auto",
      sku: "",
      barcode: "",

      // MEDIA
      ImageType: "Upload_Image",
      ImageAddress: [],
      images: [],

      // UI
      productLabel: "none",
    };

    formik.setFieldValue("electronicsVariants", [
      newVariant,
      ...formik.values.electronicsVariants,
    ]);
  };

  const PRESET_COLORS = [
    { name: "Black", code: "#000000" },
    { name: "White", code: "#FFFFFF" },
    { name: "Grey", code: "#6B7280" },
    { name: "Brown", code: "#92400E" },
    { name: "Tan", code: "#D2B48C" },
    { name: "Navy Blue", code: "#1E3A8A" },
    { name: "Blue", code: "#3B82F6" },
    { name: "Red", code: "#DC2626" },
    { name: "Green", code: "#16A34A" },
    { name: "Olive", code: "#556B2F" },
    { name: "Beige", code: "#F5F5DC" },
    { name: "Maroon", code: "#7F1D1D" },
    { name: "Yellow", code: "#FACC15" },
  ];

  const handleVariantFileUpload = async (index, files) => {
    if (!files || files.length === 0) return;

    const MAX_IMAGES = 5;
    const MAX_SIZE = 2 * 1024 * 1024;

    const existing = formik.values.electronicsVariants[index].images || [];

    if (existing.length >= MAX_IMAGES) {
      toast.error("Maximum 5 images allowed per variant");
      return;
    }

    const remainingSlots = MAX_IMAGES - existing.length;
    const filesToUpload = Array.from(files).slice(0, remainingSlots);

    if (files.length > remainingSlots) {
      toast.error(
        `Only ${remainingSlots} more image(s) allowed. Extra files ignored.`
      );
    }

    setUploading(true);
    setUploadProgress(0);

    const uploadedImages = [];
    let failedCount = 0;

    // 🔑 TOTAL BYTES FOR ALL FILES
    const totalBytes = filesToUpload.reduce((sum, f) => sum + f.size, 0);

    let uploadedBytes = 0;

    const uploadPromises = filesToUpload
      .map((file) => {
        if (file.size > MAX_SIZE) {
          toast.error(`${file.name} exceeds 2MB`);
          failedCount++;
          return null;
        }

        const formData = new FormData();
        const uploadedAt = Date.now();

        formData.append("file", file);
        formData.append("upload_preset", "zap_dine");
        formData.append("tags", "temp");
        // 🔥 TEMP upload
        formData.append("folder", "temp/items/electronics");
        formData.append("context", `temp=true|uploadedAt=${uploadedAt}`);
        formData.append("tags", "temp");

        return axios.post(
          "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
            onUploadProgress: (e) => {
              uploadedBytes += e.loaded;
              const percent = Math.round((uploadedBytes / totalBytes) * 100);
              setUploadProgress(percent);
            },
          }
        );
      })
      .filter(Boolean);

    const results = await Promise.allSettled(uploadPromises);

    for (const res of results) {
      if (res.status === "fulfilled" && res.value?.data) {
        uploadedImages.push({
          url: res.value.data.secure_url,
          public_id: res.value.data.public_id,
        });
      } else {
        failedCount++;
      }
    }

    if (uploadedImages.length > 0) {
      formik.setFieldValue(`electronicsVariants[${index}].images`, [
        ...existing,
        ...uploadedImages,
      ]);
    }

    if (uploadedImages.length && failedCount === 0) {
      toast.success("Images Added");
    } else if (uploadedImages.length && failedCount > 0) {
      toast.error(`${failedCount} image(s) failed to upload`);
    } else {
      toast.error("No images were uploaded");
    }

    setUploading(false);
    setUploadProgress(100);
  };
  const isProbablyUrl = (value) => {
    try {
      new URL(value, window.location.origin);
      return true;
    } catch {
      return false;
    }
  };
  const syncOutOfStockFromStock = (index, stock) => {
    const isOut = Number(stock) <= 0;

    formik.setFieldValue(`electronicsVariants[${index}].outOfStock`, isOut);
  };
  const hasValidImages = (variant) => {
    if (variant.ImageType === "Upload_Image") {
      return Array.isArray(variant.images) && variant.images.length > 0;
    }

    if (variant.ImageType === "Paste_Image_Address") {
      return (
        Array.isArray(variant.ImageAddress) && variant.ImageAddress.length > 0
      );
    }

    return false;
  };
  const getColorError = (i) =>
    formik.touched.electronicsVariants?.[i] &&
    formik.errors.electronicsVariants?.[i];
  const WARRANTY_OPTIONS = [
    { value: "No Warranty", label: "No Warranty", icon: "❌", tone: "gray" },
    { value: "3 Months", label: "3 Months", icon: "🛠️", tone: "blue" },
    { value: "6 Months", label: "6 Months", icon: "🔧", tone: "indigo" },
    { value: "8 Months", label: "8 Months", icon: "⚙️", tone: "red" },
    { value: "1 Year", label: "1 Year", icon: "🛡️", tone: "green" },
    { value: "2 Years", label: "2 Years", icon: "🛡️🛡️", tone: "emerald" },
    { value: "3 Years", label: "3 Years", icon: "🛡️🛡️🛡️", tone: "orange" },
  ];

  const deleteVariantImage = async ({
    itemId,
    variantId,
    public_id,
    index,
    imageIndex,
  }) => {
    const variant = formik.values.electronicsVariants[index];

    if (!variant) return;

    // 🛑 Do not allow deleting last image
    if (variant.images.length <= 1) {
      toast.error("At least one image is required");
      return;
    }

    // 🟢 TEMP IMAGE → UI ONLY
    if (!public_id || public_id.startsWith("temp/")) {
      const updatedImages = variant.images.filter((_, i) => i !== imageIndex);

      formik.setFieldValue(
        `electronicsVariants[${index}].images`,
        updatedImages
      );
      return;
    }

    // 🔴 SAVED IMAGE → BACKEND DELETE
    const toastId = toast.loading("Deleting image...");

    try {
      await axios.delete(
        `${backendUrl}/api/item/deleteImage/${itemId}/electronic/variant-image`,
        {
          data: { variantId, public_id },
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      const updatedImages = variant.images.filter((_, i) => i !== imageIndex);

      formik.setFieldValue(
        `electronicsVariants[${index}].images`,
        updatedImages
      );

      toast.dismiss(toastId);
      toast.success("Image deleted successfully");
    } catch (err) {
      toast.dismiss(toastId);
      toast.error("Failed to delete image");
    }
  };

  const handleRemoveElectronicsVariant = async (index, variantId) => {
    // 🛑 UI SAFETY: prevent deleting last variant
    if (formik.values.electronicsVariants.length <= 1) {
      toast.error("At least one electronics variant is required");
      return;
    }

    const toastId = toast.loading("Deleting variant...");

    try {
      await axios.delete(`${backendUrl}/api/item/electronics/${Id}/variant`, {
        data: { variantId },
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });

      const updated = [...formik.values.electronicsVariants];
      updated.splice(index, 1);

      formik.setFieldValue("electronicsVariants", updated);

      toast.dismiss(toastId);
      toast.success("Variant deleted successfully");
    } catch (err) {
      console.error("Delete electronics variant error:", err);
      toast.dismiss(toastId);
      toast.error("Failed to delete variant");
    }
  };

const InlineConfirmAlert = ({
  open,
  title,
  message,
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center h-full">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onCancel}
      />

      {/* Alert Box */}
      <div className="relative z-10 w-[90%] max-w-sm rounded-md bg-white p-5 shadow-xl border">
        <p className="text-sm font-semibold text-gray-800">
          {title}
        </p>

        <p className="mt-2 text-xs text-gray-600 leading-relaxed">
          {message}
        </p>

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-3 py-1.5 text-sm rounded-sm bg-gray-100 hover:bg-gray-200"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-3 py-1.5 text-sm rounded-sm bg-red-600 text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

  return (
    <motion.div layout className="space-y-6  pt-1 relative w-full">

      {/* HEADER */}
      <div className="flex justify-between items-center flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-gray-800">
          ⚡ Electronics Variants
        </h3>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddVariant}
          className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-sm text-sm shadow-md"
        >
          <CiSquarePlus className="text-xl" />
          Add Variant
        </motion.button>
      </div>
      {formik.values.electronicsVariants.map((v, index) => {
        const isActive = activeVariantIndex === index;

        const label = `${v.brand} ${v.model}${
          v.colorName ? " - " + v.colorName : ""
        }`;
        const imageError =
          formik.touched.electronicsVariants?.[index] &&
          (formik.errors.electronicsVariants?.[index]?.images ||
            formik.errors.electronicsVariants?.[index]?.ImageAddress);

        return (
          <motion.div
            key={index}
            layout
            className="bg-white border border-gray-300 rounded-sm overflow-hidden w-full"
          >
            {/* ===== COLLAPSED HEADER ===== */}
            <div
              className="flex items-center justify-between px-4 py-3
                   hover:bg-gray-50 transition"
         
            >
              {/* LEFT */}
              <div className="flex items-center gap-2">
                {/* Color Swatch */}
                <div
                  className="w-6 h-6 rounded-full border border-gray-400"
                  style={{ backgroundColor: v.colorCode || "#e5e7eb" }}
                />

                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {v.brand || "Brand"} {v.model || "Model"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {v.colorName || "No color"} • ₹
                    {v.offerPrice || v.price || 0} • Stock: {v.stock}
                  </p>
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex items-center gap-3">
                
                {formik.values.electronicsVariants.length > 1 && (
                  <button
                    type="button"
                   onClick={() =>
    setConfirm({
      open: true,
      index,
      variantId: v._id,
    })
  }
                    className="text-white text-[0.7rem] border bg-red-400 py-1 px-2 rounded-sm hover:bg-red-500"
                  >
                    🗑️ Remove
                  </button>
                )}
                <button
                  type="button"
                  className="text-xs px-3 py-1 rounded-sm
                       border border-indigo-400 bg-gray-600 text-white
                       hover:bg-gray-500"
                            onClick={() => setActiveVariantIndex(isActive ? null : index)}
                >
                  {isActive ? "Close" : "✏️ Edit"}
                </button>

              </div>
            </div>

            {/* ===== EXPANDED BODY ===== */}
            <AnimatePresence initial={false}>
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="border-t border-gray-200 p-4 relative"
                >
                  <div className="grid lg:grid-cols-1 gap-5">
                    {/* FORM */}
                    <div className="lg:col-span-2 space-y-4">
                      <AnimatePresence initial={false}>
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          className="relative bg-white border border-gray-300 rounded-sm p-4 hover:shadow-md"
                        >
                          {/* BASIC INFO */}
                          <div className="grid sm:grid-cols-2 gap-4">
                            <Input
                              label="Brand *"
                              value={v.brand}
                              onChange={(e) =>
                                formik.setFieldValue(
                                  `electronicsVariants[${index}].brand`,
                                  e.target.value
                                )
                              }
                            />

                            <Input
                              label="Model *"
                              value={v.model}
                              onChange={(e) =>
                                formik.setFieldValue(
                                  `electronicsVariants[${index}].model`,
                                  e.target.value
                                )
                              }
                            />
                          </div>
                          <div className="grid grid-cols-1 gap-3 my-2">
                            {/* COLOR NAME */}
                            <div className="relative">
                              <label className="text-xs font-semibold text-gray-600 mb-1 block">
                                Color name
                              </label>
                              <input
                                value={v.colorName}
                                onChange={(e) =>
                                  update(
                                    `electronicsVariants[${index}].colorName`,
                                    e.target.value
                                  )
                                }
                                placeholder="e.g. Navy Blue"
                                className={`w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none
              ${
                getColorError(index)
                  ? "border-red-400 focus:ring-red-200"
                  : "border-gray-300 focus:ring-blue-200"
              }`}
                              />
                              <div
                                className="w-7 h-7 rounded-sm shadow-sm absolute right-2 bottom-1"
                                style={{ backgroundColor: v.colorCode }}
                              ></div>
                            </div>

                            {/* COLOR PICKER */}
                            <div>
                              <label className="text-xs font-semibold text-gray-600 mb-1 block">
                                Pick color
                              </label>

                              <div className="flex flex-wrap gap-2">
                                {PRESET_COLORS.map((color) => (
                                  <button
                                    key={color.code}
                                    type="button"
                                    title={color.name}
                                    onClick={() => {
                                      update(
                                        `electronicsVariants[${index}].colorName`,
                                        color.name
                                      );
                                      update(
                                        `electronicsVariants[${index}].colorCode`,
                                        color.code
                                      );
                                    }}
                                    className="w-7 h-7 rounded-full border border-gray-400 shadow-sm"
                                    style={{ backgroundColor: color.code }}
                                  />
                                ))}

                                {/* CUSTOM COLOR (UPDATE, NOT ADD) */}
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() =>
                                    setShowColorPicker({ sizeIndex: index })
                                  }
                                  className="w-7 h-7 rounded-full border-2 border-dashed
             border-gray-400 flex items-center justify-center
             text-sm font-bold hover:bg-gray-100"
                                  title="Custom color"
                                >
                                  +
                                </motion.button>
                              </div>
                            </div>
                          </div>

                          {/* PRICE */}
                          <div className="grid sm:grid-cols-3 gap-4 mt-3">
                            <NumberInput
                              label="MRP (₹)"
                              value={v.price}
                              onChange={(e) => {
                                const price = Number(e.target.value);
                                const offer = Number(v.offerPrice);

                                let discount =
                                  offer && offer < price
                                    ? Math.round(
                                        ((price - offer) / price) * 100
                                      )
                                    : 0;

                                formik.setFieldValue(
                                  `electronicsVariants[${index}].price`,
                                  price
                                );
                                formik.setFieldValue(
                                  `electronicsVariants[${index}].discount`,
                                  discount
                                );
                              }}
                            />

                            <NumberInput
                              label="Offer Price (₹)"
                              value={v.offerPrice}
                              onChange={(e) => {
                                const offer = Number(e.target.value);
                                const price = Number(v.price);

                                let discount =
                                  price && offer < price
                                    ? Math.round(
                                        ((price - offer) / price) * 100
                                      )
                                    : 0;

                                formik.setFieldValue(
                                  `electronicsVariants[${index}].offerPrice`,
                                  offer
                                );
                                formik.setFieldValue(
                                  `electronicsVariants[${index}].discount`,
                                  discount
                                );
                              }}
                            />

                            <NumberInput
                              label="Stock"
                              value={v.stock}
                              onChange={(e) =>
                                formik.setFieldValue(
                                  `electronicsVariants[${index}].stock`,
                                  Number(e.target.value)
                                )
                              }
                            />
                          </div>

                          {/* GST */}
                          <div className="grid sm:grid-cols-2 gap-4 mt-3 relative">
                            <Select
                              label="GST (%)"
                              value={v.gst}
                              options={[
                                0, 2, 4, 5, 6, 8, 10, 12, 14, 16, 18, 28,
                              ]}
                              onChange={(e) =>
                                formik.setFieldValue(
                                  `electronicsVariants[${index}].gst`,
                                  Number(e.target.value)
                                )
                              }
                            />

                            <Select
                              label="GST Type"
                              value={v.gstType}
                              options={["exclusive", "inclusive"]}
                              onChange={(e) =>
                                formik.setFieldValue(
                                  `electronicsVariants[${index}].gstType`,
                                  e.target.value
                                )
                              }
                            />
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
                                value={v.sku}
                                onChange={(e) => {
                                  const value = e.target.value
                                    .toUpperCase()
                                    .replace(/\s+/g, "-");

                                  const updated = [
                                    ...formik.values.electronicsVariants,
                                  ];
                                  updated[index] = {
                                    ...v,
                                    sku: value,
                                    skuMode: "manual",
                                  };

                                  formik.setFieldValue(
                                    "electronicsVariants",
                                    updated
                                  );
                                }}
                                className="flex items-center gap-2 border outline-none border-gray-400 rounded-sm px-3 py-2 focus-within:ring-2 ring-indigo-400 transition w-full"
                              />

                              <p className="text-[10px] text-gray-400 mt-1">
                                {v.skuMode === "manual"
                                  ? `Manual: ${v.sku}`
                                  : `Auto: ${v.sku}`}
                              </p>

                              <span className="text-[10px] text-gray-500">
                                SKU Mode:{" "}
                                {v.skuMode === "auto"
                                  ? "Auto-generated"
                                  : "Manual"}
                              </span>

                              {formik.touched.electronicsVariants?.[index]
                                ?.sku &&
                                formik.errors.electronicsVariants?.[index]
                                  ?.sku && (
                                  <p className="text-red-500 text-xs mt-1">
                                    {
                                      formik.errors.electronicsVariants[index]
                                        .sku
                                    }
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
                                value={v.barcode}
                                onChange={(e) =>
                                  formik.setFieldValue(
                                    `electronicsVariants[${index}].barcode`,
                                    e.target.value
                                  )
                                }
                                className="flex items-center gap-2 border outline-none border-gray-400 rounded-sm px-3 py-2 focus-within:ring-2 ring-indigo-400 transition w-full"
                              />
                            </div>
                          </div>

                          {/* <FeaturesEditor
                            value={v.features}
                            onChange={(features) =>
                              formik.setFieldValue(
                                `electronicsVariants[${index}].features`,
                                features
                              )
                            }
                          /> */}
                          <FeaturesEditor
                            value={v.features}
                            onChange={(features) =>
                              formik.setFieldValue(
                                `electronicsVariants[${index}].features`,
                                features
                              )
                            }
                          />
                          <div className="mt-4">
                            <label className="block text-[11px] uppercase tracking-wide text-gray-600 mb-2">
                              Warranty
                            </label>

                            <div className="grid grid-cols-2 sm:grid-cols-7 gap-3">
                              {WARRANTY_OPTIONS.map((opt) => {
                                const isSelected = v.warranty === opt.value;

                                return (
                                  <motion.button
                                    key={opt.value}
                                    type="button"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.96 }}
                                    onClick={() =>
                                      formik.setFieldValue(
                                        `electronicsVariants[${index}].warranty`,
                                        opt.value
                                      )
                                    }
                                    className={`
            relative flex flex-col items-center justify-center gap-1
            px-3 py-3 rounded-md border text-sm font-medium
            transition-all duration-200
            ${
              isSelected
                ? `border-${opt.tone}-500 bg-${opt.tone}-50 shadow-md`
                : "border-gray-300 bg-white hover:border-gray-400"
            }
          `}
                                  >
                                    {/* ICON */}
                                    <span
                                      className={`text-xl ${
                                        isSelected
                                          ? `text-${opt.tone}-600`
                                          : "text-gray-500"
                                      }`}
                                    >
                                      {opt.icon}
                                    </span>

                                    {/* LABEL */}
                                    <span
                                      className={`text-xs ${
                                        isSelected
                                          ? `text-${opt.tone}-700 font-semibold`
                                          : "text-gray-700"
                                      }`}
                                    >
                                      {opt.label}
                                    </span>

                                    {/* SELECTED DOT */}
                                    {isSelected && (
                                      <motion.span
                                        layoutId={`warranty-dot-${index}`}
                                        className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-${opt.tone}-500`}
                                      />
                                    )}
                                  </motion.button>
                                );
                              })}
                            </div>

                            <p className="text-[11px] text-gray-400 mt-2">
                              Select the warranty period applicable for this
                              variant.
                            </p>
                          </div>
                          {/* 🖼️ Variant Images */}
                          <div className="mt-5 pt-1 relative">
                            <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-1">
                              🖼️ Variant Images{" "}
                              <sup className="text-red-500">*</sup>
                            </h4>

                            {/* Image Type Switch */}
                            <div className="mb-4">
                              <select
                                value={v.ImageType}
                                onChange={(e) => {
                                  const type = e.target.value;
                                  formik.setFieldValue(
                                    `electronicsVariants[${index}].ImageType`,
                                    type
                                  );
                                }}
                                className="border rounded-md p-2 text-sm w-full bg-white border-gray-400 text-gray-700 outline-none"
                              >
                                <option value="Upload_Image">
                                  Upload Images
                                </option>
                                <option value="Paste_Image_Address">
                                  Paste Image Links
                                </option>
                              </select>
                            </div>

                            {/* ================= UPLOAD MODE ================= */}
                            {v.ImageType === "Upload_Image" && (
                              <div className="space-y-4">
                                {/* Upload Zone */}
                                {v.images?.length < 5 && (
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
                                      {formik.touched.electronicsVariants?.[
                                        index
                                      ] &&
                                        (formik.errors.electronicsVariants?.[
                                          index
                                        ]?.images ||
                                          formik.errors.electronicsVariants?.[
                                            index
                                          ]?.ImageAddress) && (
                                          <p className="text-xs text-red-600 absolute bottom-1 right-2 text-start">
                                            {formik.errors.electronicsVariants[
                                              index
                                            ].images ||
                                              formik.errors.electronicsVariants[
                                                index
                                              ].ImageAddress}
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
                                          handleVariantFileUpload(
                                            index,
                                            e.target.files
                                          )
                                        }
                                      />

                                      {/* Progress Bar Overlay */}
                                      {/* Upload Progress */}
                                      {uploading && (
                                        <div className="absolute bottom-0 left-0 w-full px-4 pb-3">
                                          {/* Label */}
                                          <div className="flex justify-between text-[11px] text-gray-600 mb-1">
                                            <span className="font-medium">
                                              Uploading images…
                                            </span>
                                            <span className="tabular-nums">
                                              {uploadProgress}%
                                            </span>
                                          </div>

                                          {/* Progress Track */}
                                          <div className="relative h-2 w-full rounded-full bg-gray-200 overflow-hidden">
                                            {/* Animated Bar */}
                                            <div
                                              className="absolute left-0 top-0 h-full rounded-full
                   bg-gradient-to-r from-green-400 via-emerald-500 to-green-600
                   transition-[width] duration-300 ease-out
                   animate-pulse"
                                              style={{
                                                width: `${uploadProgress}%`,
                                              }}
                                            />

                                            {/* Shine effect */}
                                            <div
                                              className="absolute inset-0 bg-white/30
                   animate-[shimmer_1.5s_infinite]"
                                              style={{
                                                maskImage:
                                                  "linear-gradient(120deg, transparent 30%, white 50%, transparent 70%)",
                                              }}
                                            />
                                          </div>
                                        </div>
                                      )}
                                      {!uploading && uploadProgress === 100 && (
                                        <div className="absolute bottom-0 left-0 w-full px-4 pb-3">
                                          <div className="flex items-center gap-2 text-xs text-green-700">
                                            <span className="animate-bounce">
                                              ✅
                                            </span>
                                            <span>Upload complete</span>
                                          </div>
                                        </div>
                                      )}
                                    </label>

                                    <span className="text-[11px] text-gray-500">
                                      Max file size: 2MB per image • JPG / PNG /
                                      WEBP
                                    </span>
                                  </>
                                )}

                                {/* Preview Grid */}

                                <div>
                                  {v.images?.length > 0 && (
                                    <Reorder.Group
                                      axis="x"
                                      values={v.images}
                                      onReorder={(newOrder) =>
                                        formik.setFieldValue(
                                          `electronicsVariants[${index}].images`,
                                          newOrder
                                        )
                                      }
                                      className="grid grid-cols-3 sm:grid-cols-7 gap-3"
                                    >
                                      {v.images.map((img, i) => (
                                        <Reorder.Item
                                          key={img.public_id || img.url}
                                          value={img}
                                          whileHover={{ scale: 1.03 }}
                                          className="group relative rounded-md overflow-hidden border border-gray-300 bg-white shadow-sm hover:border-green-500"
                                        >
                                          {/* IMAGE */}
                                          <img
                                            src={img.url}
                                            className="w-auto h-24 object-cover mx-auto"
                                          />
                                          <div className="count absolute -top-1 font-semibold left-0">
                                            <small className="text-[0.7rem] text-gray-700 p-1 font-bold">
                                              #{i + 1}
                                            </small>
                                          </div>
                                          {/* DRAG HANDLE */}
                                          {!uploading && (
                                            <div
                                              className="absolute inset-0 flex items-center justify-center
    bg-black/0 group-hover:bg-black/10
    opacity-0 group-hover:opacity-100
    transition cursor-grab"
                                            >
                                              <div className="bg-blue-500 text-white p-1 rounded-sm">
                                                <GripVertical size={16} />
                                              </div>
                                            </div>
                                          )}

                                          {/* REMOVE */}
                                          {!uploading && (
                                            <button
                                              type="button"
                                              disabled={uploading}
                                              onClick={() => {
                                                const current = v.images[i];

                                                // 🟢 TEMP IMAGE (not saved yet)
                                                if (
                                                  !current?.public_id ||
                                                  current.public_id.startsWith(
                                                    "temp/"
                                                  )
                                                ) {
                                                  const updated =
                                                    v.images.filter(
                                                      (_, idx) => idx !== i
                                                    );

                                                  formik.setFieldValue(
                                                    `electronicsVariants[${index}].images`,
                                                    updated
                                                  );
                                                  return;
                                                }

                                                // 🔴 SAVED IMAGE (delete via backend)
                                                deleteVariantImage({
                                                  itemId: Id,
                                                  variantId: v._id,
                                                  public_id: current.public_id,
                                                  index,
                                                  imageIndex: i,
                                                });
                                              }}
                                              className="absolute top-1 right-1 bg-red-500 text-white
               p-1 rounded-full opacity-0 group-hover:opacity-100
               hover:bg-red-600 transition"
                                            >
                                              <X size={14} />
                                            </button>
                                          )}

                                          {/* COVER BADGE */}
                                          {i === 0 && (
                                            <span
                                              className="absolute bottom-0 left-0 bg-green-600 text-white
          text-[10px] px-2 py-0.5 rounded-sm"
                                            >
                                              Cover Image
                                            </span>
                                          )}
                                        </Reorder.Item>
                                      ))}
                                    </Reorder.Group>
                                  )}
                                </div>

                                {/* Uploading Skeletons */}
                                {uploading && (
                                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                    {[1, 2, 3].map((_, i) => (
                                      <div
                                        key={i}
                                        className="h-24 rounded-lg bg-gray-300 animate-pulse"
                                      />
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}

                            {/* ================= PASTE MODE ================= */}
                            {v.ImageType === "Paste_Image_Address" && (
                              <div className="space-y-4">
                                {/* INPUT + ADD */}
                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    placeholder="Paste image URL (https://...)"
                                    value={v._tempImageUrl || ""}
                                    onChange={(e) =>
                                      formik.setFieldValue(
                                        `electronicsVariants[${index}]._tempImageUrl`,
                                        e.target.value
                                      )
                                    }
                                    disabled={
                                      v.ImageAddress?.length >= MAX_IMAGES
                                    }
                                    className="flex-1 border border-gray-400 rounded-md px-3 py-2 text-sm
        focus:ring-green-500 outline-none
        disabled:bg-gray-100 disabled:cursor-not-allowed"
                                  />

                                  <motion.button
                                    type="button"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.9 }}
                                    disabled={
                                      !v._tempImageUrl?.trim() ||
                                      v.ImageAddress?.length >= MAX_IMAGES
                                    }
                                    onClick={() => {
                                      const url = v._tempImageUrl?.trim();
                                      if (!url) return;

                                      if (!isProbablyUrl(url)) {
                                        toast.error("Invalid image URL");
                                        return;
                                      }

                                      const existing = v.ImageAddress || [];
                                      if (existing.includes(url)) {
                                        toast.error("Image already added");
                                        return;
                                      }

                                      if (existing.length >= MAX_IMAGES) {
                                        toast.error(
                                          `Maximum ${MAX_IMAGES} images allowed`
                                        );
                                        return;
                                      }

                                      formik.setFieldValue(
                                        `electronicsVariants[${index}].ImageAddress`,
                                        [...existing, url]
                                      );

                                      formik.setFieldValue(
                                        `electronicsVariants[${index}]._tempImageUrl`,
                                        ""
                                      );
                                    }}
                                    className="px-4 py-2 rounded-md font-semibold text-sm
        bg-green-600 text-white flex items-center gap-2
        hover:bg-green-700 transition
        disabled:opacity-40 disabled:cursor-not-allowed"
                                  >
                                    <CiSquarePlus className="text-lg" />
                                    Add
                                  </motion.button>
                                </div>

                                <p className="text-xs text-gray-500">
                                  Max {MAX_IMAGES} images. First image is used
                                  as product cover.
                                </p>

                                {/* IMAGE PREVIEW + DRAG */}
                                <AnimatePresence>
                                  {v.ImageAddress?.length > 0 && (
                                    <Reorder.Group
                                      axis="x"
                                      values={v.ImageAddress}
                                      onReorder={(newOrder) =>
                                        formik.setFieldValue(
                                          `electronicsVariants[${index}].ImageAddress`,
                                          newOrder
                                        )
                                      }
                                      className="grid grid-cols-3 sm:grid-cols-7 gap-4"
                                    >
                                      {v.ImageAddress.map((url, i) => (
                                        <Reorder.Item
                                          key={url}
                                          value={url}
                                          whileHover={{ scale: 1.03 }}
                                          className="relative group rounded-md overflow-hidden border border-gray-300 bg-white shadow-sm hover:border-green-500"
                                        >
                                          {/* IMAGE */}
                                          <img
                                            src={url}
                                            onError={(e) =>
                                              (e.currentTarget.src =
                                                "/placeholder.png")
                                            }
                                            className="w-auto h-20 object-cover justify-center place-items-center place-content-center mx-auto"
                                          />

                                          <div className="count absolute -top-2 font-semibold left-0">
                                            <small className="text-[0.7rem] text-gray-700 p-1 font-bold">
                                              #{i + 1}
                                            </small>
                                          </div>
                                          {/* DRAG HANDLE */}
                                          <div
                                            className="absolute inset-0 flex items-center justify-center
    bg-black/0 group-hover:bg-black/10
    opacity-0 group-hover:opacity-100
    transition cursor-grab"
                                          >
                                            <div className="bg-blue-500 text-white p-1 rounded-sm">
                                              <GripVertical size={16} />
                                            </div>
                                          </div>

                                          {/* REMOVE */}
                                          <button
                                            type="button"
                                            onClick={() => {
                                              const updated =
                                                v.ImageAddress.filter(
                                                  (img) => img !== url
                                                );
                                              formik.setFieldValue(
                                                `electronicsVariants[${index}].ImageAddress`,
                                                updated
                                              );
                                            }}
                                            className="absolute top-1 right-1 bg-red-400 text-white p-1 rounded-full
                opacity-0 group-hover:opacity-100 transition hover:bg-red-500 hover:text-white"
                                          >
                                            <X size={14} />
                                          </button>

                                          {/* COVER BADGE */}
                                          {v.ImageAddress[0] === url && (
                                            <span className="absolute bottom-0 left-0 bg-green-600 text-white text-[10px] px-2 py-0.5 rounded-sm">
                                              Cover Image
                                            </span>
                                          )}
                                        </Reorder.Item>
                                      ))}
                                    </Reorder.Group>
                                  )}
                                </AnimatePresence>
                              </div>
                            )}
                            {!hasValidImages(v) && (
                              <div className="absolute bottom-2 right-2 text-xs font-semibold text-red-600 bg-red-100 px-2 py-0.5 rounded">
                                ⚠ Images required!
                              </div>
                            )}
                          </div>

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
                                  v.productLabel === item.value;

                                return (
                                  <label
                                    key={item.value}
                                    className={`
            relative flex items-center justify-center cursor-pointer rounded-md p-2 flex-shrink-0 transition min-w-[100px]
            ${
              isSelected
                ? `border-1 border-${item.color}-500 bg-${item.color}-50 shadow-md`
                : "border border-gray-300 hover:border-gray-400 bg-white"
            } 
            hover:scale-105
          `}
                                  >
                                    <input
                                      type="radio"
                                      name={`electronicsVariants[${index}].productLabel`}
                                      value={item.value}
                                      checked={v.productLabel === item.value}
                                      onChange={() =>
                                        formik.setFieldValue(
                                          `electronicsVariants[${index}].productLabel`,
                                          item.value
                                        )
                                      }
                                      className="absolute opacity-0 w-0 h-0"
                                    />

                                    {/* Badge Content */}
                                    <div className="flex items-center gap-1 justify-center">
                                      {item.icon && (
                                        <span
                                          className={`text-${item.color}-600 text-sm`}
                                        >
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
                              Pick one highlight (optional). Customers will see
                              this badge on the product card.
                            </small>
                          </div>

                          <div className="py-4 bg-white space-y-4 border-t border-gray-200">
                            {/* TITLE */}
                            <div>
                              <h3 className="text-sm font-semibold text-gray-800">
                                Variant Availability
                              </h3>
                              <p className="text-xs text-gray-500">
                                Control whether this specific pack can be
                                ordered by customers
                              </p>
                            </div>

                            {/* STOCK TOGGLE */}
                            <motion.div
                              whileTap={{ scale: 0.96 }}
                              onClick={() => {
                                // IN STOCK → OUT OF STOCK
                                if (!v.outOfStock) {
                                  formik.setFieldValue(
                                    `electronicsVariants[${index}]._lastStock`,
                                    v.stock
                                  );

                                  formik.setFieldValue(
                                    `electronicsVariants[${index}].stock`,
                                    0
                                  );

                                  syncOutOfStockFromStock(index, 0);
                                  return;
                                }

                                // OUT OF STOCK → RESTORE
                                const restoredStock =
                                  v._lastStock && v._lastStock > 0
                                    ? v._lastStock
                                    : 1;

                                formik.setFieldValue(
                                  `electronicsVariants[${index}].stock`,
                                  restoredStock
                                );

                                syncOutOfStockFromStock(index, restoredStock);
                              }}
                              className={`cursor-pointer flex items-center justify-between px-4 py-3 rounded-sm border transition
      ${
        v.outOfStock
          ? "bg-red-50 border-red-400 text-red-700"
          : "bg-green-50 border-green-400 text-green-700"
      }`}
                            >
                              {/* LEFT */}
                              <div className="flex items-center gap-3">
                                {v.outOfStock ? (
                                  <PackageX className="w-5 h-5" />
                                ) : (
                                  <PackageCheck className="w-5 h-5" />
                                )}

                                <div>
                                  <p className="font-semibold text-sm">
                                    {v.outOfStock ? "Out of Stock" : "In Stock"}
                                  </p>
                                  <p className="text-xs opacity-80">
                                    {v.outOfStock
                                      ? "Customers cannot place orders for this pack"
                                      : "Customers can order this pack"}
                                  </p>
                                </div>
                              </div>

                              {/* TOGGLE */}
                              <motion.div
                                layout
                                className={`w-12 h-6 rounded-full p-1 flex items-center transition-colors
        ${
          v.outOfStock ? "bg-red-500 justify-end" : "bg-green-500 justify-end"
        }`}
                              >
                                <motion.div
                                  layout
                                  className="w-4 h-4 bg-white rounded-full shadow"
                                />
                              </motion.div>
                            </motion.div>

                            {/* HELPER NOTE */}
                            <p className="text-[11px] text-gray-400 leading-snug">
                              Tip: Setting stock to <b>0</b> automatically marks
                              this variant as out of stock. Turning it back on
                              restores the last quantity.
                            </p>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

/* ===== UI HELPERS ===== */

const Input = ({ label, icon: Icon, ...props }) => (
  <div className="space-y-1">
    <label className="text-[11px] uppercase tracking-wide text-gray-600">
      {label}
    </label>
    <div className="flex items-center gap-2 border border-gray-400 rounded-sm px-3 py-2 focus-within:ring-2 ring-indigo-400 transition">
      {Icon && <Icon className="text-gray-400 text-sm" />}
      <input
        {...props}
        className="bg-transparent outline-none w-full text-sm"
      />
    </div>
  </div>
);

const NumberInput = Input;

const Select = ({ label, options, icon: Icon, ...props }) => (
  <div className="space-y-1">
    <label className="text-[11px] uppercase tracking-wide text-gray-600">
      {label}
    </label>
    <div className="flex items-center gap-2 border border-gray-400 rounded-sm px-3 py-2 focus-within:ring-2 ring-indigo-400">
      {Icon && <Icon className="text-gray-400 text-sm" />}
      <select {...props} className="bg-transparent outline-none w-full text-sm">
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  </div>
);

// const FeaturesEditor = ({ value = [], onChange }) => {
//   // 🔒 Ensure at least one feature
//   const safeValue =
//     value.length === 0 ? [{ title: "", description: "" }] : value;

//   const [activeIndex, setActiveIndex] = useState(0);

//   const addFeature = () => {
//     const updated = [...safeValue, { title: "", description: "" }];
//     onChange(updated);
//     setActiveIndex(updated.length - 1);
//   };

//   const update = (i, key, val) => {
//     const copy = [...safeValue];
//     copy[i][key] = val;
//     onChange(copy);
//   };

//   const remove = (i) => {
//     if (safeValue.length === 1) return;

//     const copy = [...safeValue];
//     copy.splice(i, 1);
//     onChange(copy);

//     if (activeIndex === i) {
//       setActiveIndex(0);
//     }
//   };

//   return (
//     <div className="mt-2 bg-gray-50 rounded-xl p-3 border border-gray-200">
//       {/* HEADER */}
//       <div className="flex justify-between items-center mb-4">
//         <span className="text-sm font-semibold text-gray-800 flex items-center gap-2">
//           ⚙️ Key Features
//         </span>

//         <button
//           type="button"
//           onClick={addFeature}
//           className="text-xs px-3 py-1.5 rounded-md
//                      border border-indigo-400
//                      bg-indigo-50 text-indigo-700
//                      hover:bg-indigo-100 transition"
//         >
//           + Add Feature
//         </button>
//       </div>

//       {/* FEATURES */}
//       <div className="space-y-2">
//         {safeValue.map((f, i) => {
//           const isActive = i === activeIndex;

//           return (
//             <div
//               key={i}
//               className={`rounded-lg border transition
//                 ${
//                   isActive
//                     ? "border-indigo-400 bg-white"
//                     : "border-gray-300 bg-white"
//                 }
//               `}
//             >
//               {/* HEADER ROW */}
//               <button
//                 type="button"
//                 onClick={() => setActiveIndex(i)}
//                 className="w-full flex items-center justify-between px-4 py-3 text-left"
//               >
//                 <div className="flex items-center gap-4 justify-start w-[90%]">
//                   <span
//                     className={`text-xs font-semibold px-2 flex-1 py-0.5 rounded-full
//                       ${
//                         i === 0
//                           ? "bg-green-100 text-green-700"
//                           : "bg-gray-100 text-gray-600"
//                       }`}
//                   >
//                     {i === 0 ? "Primary" : `Feature ${i + 1}`}
//                   </span>

//                   <span className="text-sm font-medium flex-11 text-gray-800 truncate">
//                     {f.title || "Untitled feature"}
//                   </span>
//                 </div>

//                 <span
//                   className="text-xs text-white font-semibold 
//                 border border-gray-300 py-1 px-2 rounded-sm bg-gray-600 hover:bg-gray-400"
//                 >
//                   {isActive ? "Editing" : "✏️ Edit"}
//                 </span>
//               </button>

//               {/* EDIT PANEL */}
//               <AnimatePresence initial={false}>
//                 {isActive && (
//                   <motion.div
//                     initial={{ opacity: 0, height: 0 }}
//                     animate={{ opacity: 1, height: "auto" }}
//                     exit={{ opacity: 0, height: 0 }}
//                     transition={{ duration: 0.2 }}
//                     className="px-4 pb-4 space-y-3"
//                   >
//                     {/* TITLE */}
//                     <input
//                       placeholder="Feature title (e.g. Bluetooth 5.3)"
//                       value={f.title}
//                       onChange={(e) => update(i, "title", e.target.value)}
//                       className="w-full text-sm font-medium
//                                  border border-gray-300 rounded-md
//                                  px-3 py-2
//                                  focus:ring-2 focus:ring-indigo-400
//                                  outline-none"
//                     />

//                     {/* DESCRIPTION */}
//                     <textarea
//                       placeholder="Explain the benefit in one short sentence"
//                       value={f.description}
//                       onChange={(e) => update(i, "description", e.target.value)}
//                       rows={3}
//                       className="w-full text-sm text-gray-700
//                                  border border-gray-300 rounded-md
//                                  px-3 py-2 resize-none
//                                  focus:ring-2 focus:ring-indigo-400
//                                  outline-none"
//                     />

//                     {/* ACTIONS */}
//                     <div className="flex justify-between items-center">
//                       {safeValue.length > 1 && (
//                         <button
//                           type="button"
//                           onClick={() => remove(i)}
//                           className="text-xs text-red-600 hover:underline"
//                         >
//                           Remove
//                         </button>
//                       )}

//                       <button
//                         type="button"
//                         onClick={() => setActiveIndex(null)}
//                         className="text-xs px-3 py-1.5 rounded-sm
//                                    bg-green-600 text-white
//                                    hover:bg-green-700 transition"
//                       >
//                         Done
//                       </button>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>
//           );
//         })}
//       </div>

//       {/* HELPER */}
//       <p className="mt-3 text-[11px] text-gray-500">
//         Tip: Only one feature is edited at a time. The first feature is
//         highlighted on the product page.
//       </p>
//     </div>
//   );
// };
