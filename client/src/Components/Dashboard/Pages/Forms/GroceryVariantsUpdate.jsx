import { motion, AnimatePresence, Reorder } from "framer-motion";
import { useContext, useEffect, useRef, useState } from "react";
import { CiSquarePlus } from "react-icons/ci";
import {
  Upload,
  Image as ImageIcon,
  Trash2,
  Info,
  Link2,
  UploadCloud,
  Plus,
} from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";
import { AppContext } from "../../../../../Context/Global_Context";

import { GripVertical, X } from "lucide-react";
import { Eye, EyeOff, PackageX, PackageCheck } from "lucide-react";
export default function GroceryVariantsUpdate({ formik, units, Id, shop }) {
  let { backendUrl } = useContext(AppContext);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [activePreviewIndex, setActivePreviewIndex] = useState(null);
  const [activeEditIndex, setActiveEditIndex] = useState(null);
  const MAX_IMAGES = 5;

  /* ---------------- ADD / REMOVE VARIANT ---------------- */
  const handleAddVariant = () => {
    const variants = formik.values.variants || [];

    // 👉 check last variant (same logic as your first function)
    if (variants.length > 0) {
      const lastIndex = variants.length - 1;
      const lastVariant = variants[lastIndex];

      const isIncomplete =
        !lastVariant.qty ||
        !lastVariant.unit ||
        !lastVariant.price ||
        lastVariant.stock === "" ||
        (lastVariant.ImageType === "Upload_Image"
          ? !lastVariant.images?.length
          : !lastVariant.ImageAddress?.length);

      if (isIncomplete) {
        toast.error("Complete the current variant before adding a new one");

        // 👉 focus last variant
        setActiveEditIndex(lastIndex);
        return;
      }
    }

    // ✅ create new variant (merged structure)
    const newVariant = {
      label: "",
      qty: "",
      unit: "",
      price: "",
      offerPrice: "",
      discount: 0,
      gst: 0,
      gstType: "exclusive",
      stock: "",
      sku: "",
      skuMode: "auto",
      barcode: "",
      productLabel: "none",

      ImageType: "Upload_Image",

      images: [],
      ImageAddress: [],

      // 🔥 keep your extra fields
      newImages: [],
      deletedImages: [],
      _tempImageUrl: "",
      deliveryType: "default",
      deliveryCharge: 0,
      deliveryNote: "",
    };

    // ✅ append at bottom (correct UX)
    const updated = [...variants, newVariant];

    formik.setFieldValue("variants", updated);

    // 👉 open newly added variant
    setActiveEditIndex(updated.length - 1);
  };

  /* ---------------- IMAGE UPLOAD (UPDATE MODE) ---------------- */
  const handleVariantFileUpload = async (index, files) => {
    if (!files || files.length === 0) return;

    const MAX = 5;
    const MAX_SIZE = 2 * 1024 * 1024;

    const variants = [...formik.values.variants];
    const variant = variants[index];

    const existingCount = variant.images?.length || 0;
    if (existingCount >= MAX) {
      toast.error("Max 5 images allowed");
      return;
    }

    const remainingSlots = MAX - existingCount;
    const filesToUpload = Array.from(files).slice(0, remainingSlots);

    if (files.length > remainingSlots) {
      toast.error(
        `Only ${remainingSlots} more image(s) allowed. Extra files ignored.`,
      );
    }

    setUploading(true);
    setUploadProgress(0);

    const uploadedImages = [];
    let failedCount = 0;

    // 🔑 Progress aggregation
    const totalBytes = filesToUpload.reduce((sum, f) => sum + f.size, 0);
    let uploadedBytes = 0;

    try {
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
          // 🔥 TEMP upload only
          formData.append("folder", "temp/items/grocery");
          formData.append("context", `temp=true|uploadedAt=${uploadedAt}`);
          formData.append("tags", "temp");

          return axios.post(
            "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
              onUploadProgress: (e) => {
                uploadedBytes += e.loaded;
                const percent = Math.min(
                  100,
                  Math.round((uploadedBytes / totalBytes) * 100),
                );
                setUploadProgress(percent);
              },
            },
          );
        })
        .filter(Boolean);

      const results = await Promise.allSettled(uploadPromises);

      for (const res of results) {
        if (res.status === "fulfilled" && res.value?.data) {
          uploadedImages.push({
            url: res.value.data.secure_url,
            public_id: res.value.data.public_id, // temp id
          });
        } else {
          failedCount++;
        }
      }

      if (uploadedImages.length > 0) {
        variants[index] = {
          ...variant,
          images: [...variant.images, ...uploadedImages],
          newImages: [...(variant.newImages || []), ...uploadedImages],
        };

        formik.setFieldValue("variants", variants);
      }

      if (uploadedImages.length && failedCount === 0) {
        toast.success("Images Added");
      } else if (uploadedImages.length && failedCount > 0) {
        toast.error(`${failedCount} image(s) failed to upload`);
      } else {
        toast.error("No images were uploaded");
      }
    } catch (err) {
      console.error("Update upload failed:", err);
      toast.error("Image upload failed");
    } finally {
      setUploadProgress(100);

      // allow user to see completion
      setTimeout(() => {
        setUploading(false);
        setUploadProgress(0);
      }, 600);
    }
  };

  const generateSku = (name, label) =>
    `${name || "PRODUCT"}-${label || "VARIANT"}`
      .toUpperCase()
      .replace(/\s+/g, "-")
      .replace(/[^A-Z0-9-]/g, "");
  const updateVariantLabelAndSku = (index, updates) => {
    const variant = formik.values.variants[index];

    const updatedVariant = {
      ...variant,
      ...updates,
    };

    const label = `${updatedVariant.qty || ""}${updatedVariant.unit || ""}`;
    updatedVariant.label = label;

    if (updatedVariant.skuMode === "auto" && formik.values.itemName) {
      updatedVariant.sku = generateSku(formik.values.itemName, label);
    }

    const updatedVariants = [...formik.values.variants];
    updatedVariants[index] = updatedVariant;

    formik.setFieldValue("variants", updatedVariants);
  };

  const handleRemove = async (index, variantId) => {
    // 🚫 NOT SAVED → frontend only
    if (!variantId) {
      const updated = [...formik.values.variants];
      updated.splice(index, 1);
      formik.setFieldValue("variants", updated);
      toast.success("Variant removed");
      return;
    }

    // ✅ SAVED → backend delete
    const toastId = toast.loading("Deleting variant...");

    try {
      await axios.delete(`${backendUrl}/api/item/grocery/${Id}/variant`, {
        data: { variantId },
        withCredentials: true,
      });

      const updated = [...formik.values.variants];
      updated.splice(index, 1);
      formik.setFieldValue("variants", updated);

      toast.dismiss(toastId);
      toast.success("Variant deleted!");
    } catch (err) {
      console.error(err);
      toast.dismiss(toastId);
      toast.error("Failed to delete variant!");
    }
  };

  const confirmDeleteVariant = (index, variantId, label) => {
    toast(
      (t) => (
        <div className="relative w-full  z-[9999] flex items-center justify-center  px-3 h-screen bg-none">
          <div className="w-[90vw] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-sm rounded-md bg-white p-4 shadow-xl border border-gray-300">
            <p className="text-sm font-semibold text-gray-800">
              Delete this {label} variant permanently?
            </p>

            <p className="mt-1 text-xs text-gray-500">
              All images and related data for this variant will be permanently
              deleted. This action cannot be undone.
            </p>

            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => toast.dismiss(t.id)}
                className="px-3 py-1.5 text-sm rounded-sm bg-gray-100 hover:bg-gray-200"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  handleRemove(index, variantId);
                }}
                className="px-3 py-1.5 text-sm rounded-sm bg-red-600 text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ),
      {
        duration: Infinity,
        position: "top-center", // fallback safety
      },
    );
  };

  useEffect(() => {
    if (!formik.values.variants?.length) return;

    const normalized = formik.values.variants.map((v) => ({
      ...v,
      label: v.label ?? "",
      qty: v.qty ?? "",
      unit: v.unit ?? "",
      price: v.price ?? "",
      offerPrice: v.offerPrice ?? "",
      stock: v.stock ?? "",
      sku: v.sku ?? "",
      barcode: v.barcode ?? "",
      gst: v.gst ?? 0,
      gstType: v.gstType ?? "exclusive",
      productLabel: v.productLabel ?? "none",
      ImageType: v.ImageType ?? "Upload_Image",
      images: v.images ?? [],
      ImageAddress: v.ImageAddress ?? [],
      showItem: v.showItem,
      outOfStock: v.outOfStock,
      newImages: [],
      deletedImages: [],
      _tempImageUrl: "",
      deliveryType: v.deliveryType,
      deliveryCharge: v.deliveryCharge,
      deliveryNote: v.deliveryNote,
    }));

    formik.setFieldValue("variants", normalized, false);
    // eslint-disable-next-line
  }, []);
  const deleteVariantImage = async ({
    itemId,
    variantId,
    public_id,
    index,
    imageIndex,
  }) => {
    const variant = formik.values.variants[index];

    // 🟢 CASE 1: New image or unsaved variant → UI ONLY
    if (!variantId || !public_id) {
      const updatedImages = [...variant.images];
      updatedImages.splice(imageIndex, 1);

      formik.setFieldValue(`variants[${index}].images`, updatedImages);
      return;
    }

    // 🔴 CASE 2: Saved variant → backend delete
    const toastId = toast.loading("Deleting image...");

    try {
      await axios.delete(
        `${backendUrl}/api/item/deleteImage/${itemId}/grocery/variant-image`,
        {
          data: { variantId, public_id },
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        },
      );

      // ✅ Update UI after backend success
      const updatedImages = [...variant.images];
      updatedImages.splice(imageIndex, 1);

      formik.setFieldValue(`variants[${index}].images`, updatedImages);

      toast.dismiss(toastId);
      toast.success("Image deleted successfully");
    } catch (err) {
      toast.dismiss(toastId);
      toast.error("Failed to delete image");
    }
  };

  const isVariantInvalid = (variant) => {
    return (
      !variant.label ||
      !variant.price ||
      !variant.stock ||
      (variant.ImageType === "Upload_Image"
        ? !variant.images?.length
        : !variant.ImageAddress?.length)
    );
  };
  const syncOutOfStockFromStock = (index, stock) => {
    const isOut = Number(stock) <= 0;

    formik.setFieldValue(`variants[${index}].outOfStock`, isOut);
  };
  useEffect(() => {
    console.log("showItem =", formik.values.showItem);
  }, [formik.values.showItem]);

  /* ---------------- UI ---------------- */
  return (
    <motion.div
      layout
      className="form_group mt-0 space-y-6 border border-gray-300 pt-4 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="absolute">
        <small>{formik.values.variants.index}</small>
      </div>
      {/* Header */}
      <div className="flex items-center justify-between w-full flex-wrap gap-3 px-2">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          🧺 Grocery Variants
        </h3>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={handleAddVariant}
          className="flex items-center gap-2    bg-gradient-to-r
        from-[#35A853]
        to-[#55C96C]
 hover:bg-gradient-to-l text-white px-4 py-2 rounded-sm text-sm shadow-md"
        >
          <CiSquarePlus className="text-white text-2xl" /> Add Variant
        </motion.button>
      </div>

      {/* Show top-level error */}
      {typeof formik.errors.variants === "string" && (
        <p className="text-red-500 text-sm">{formik.errors.variants}</p>
      )}

      {/* Variant Cards */}
      <div className="grid w-full lg:grid-cols-3 gap-5 relative">
        {/* ✅ VARIANT FORM LIST */}
        <div className="col-span-full lg:col-span-3 space-y-4 relative">
          <AnimatePresence initial={false}>
            {formik.values.variants.map((variant, index) => {
              const imageError =
                formik.touched.variants?.[index] &&
                (formik.errors.variants?.[index]?.images ||
                  formik.errors.variants?.[index]?.ImageAddress);
              const invalid = isVariantInvalid(variant);
              const isEditing = activeEditIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  className="relative bg-white border border-gray-200 rounded-lg p-1 hover:shadow-md transition-all duration-300"
                >
                  <motion.div
                    layout
                    animate={
                      isEditing
                        ? { borderColor: "#22c55e" } // green
                        : invalid
                          ? { borderColor: "#ef4444" } // red
                          : { borderColor: "#e5e7eb" } // gray
                    }
                    transition={{ duration: 0.3 }}
                    className={`flex items-center justify-between bg-white border rounded-md px-3 py-2 shadow-sm transition
    ${invalid ? "animate-pulse" : ""}
  `}
                  >
                    {/* LEFT SIDE */}
                    <div className="flex items-center gap-3">
                      {/* IMAGE */}
                      <div className="relative w-16 h-14 flex items-center justify-center border border-gray-300 rounded-lg bg-gray-50 ">
                        <img
                          src={
                            variant.ImageType === "Upload_Image" &&
                            variant?.images?.length > 0
                              ? variant.images[0].url
                              : variant.ImageType === "Paste_Image_Address" &&
                                  variant?.ImageAddress?.length > 0
                                ? variant.ImageAddress[0]
                                : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRq-WudczOAWTf9JrCEBdPTZcRlii_HIqG8Q&s"
                          }
                          alt={variant.label || "Variant image"}
                          className={`w-full h-full object-contain ${
                            !variant?.images?.length &&
                            !variant?.ImageAddress?.length
                              ? "opacity-100"
                              : "opacity-100"
                          }`}
                          onError={(e) =>
                            (e.currentTarget.src =
                              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRq-WudczOAWTf9JrCEBdPTZcRlii_HIqG8Q&s")
                          }
                        />
                      </div>

                      {/* INFO */}
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-semibold text-gray-800 flex flex-col gap-1">
                          <span>{variant.label || "New Variant"}</span>
                          <div className="font-semibold text-gray-900 flex gap-3">
                            <span>
                              ₹{variant.offerPrice || variant.price || 0}
                            </span>
                            <span>
                              {variant.offerPrice &&
                                variant.price &&
                                variant.offerPrice < variant.price && (
                                  <span className="line-through">
                                    ₹{variant.price}
                                  </span>
                                )}
                            </span>
                          </div>

                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                              variant.stock > 0
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            {variant.stock > 0 ? "In Stock" : "Out"}
                          </span>
                        </div>

                        {/* ✅ Editing Tick */}
                        {isEditing && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="text-green-600 text-sm"
                            title="Currently editing"
                          >
                            ✅
                          </motion.span>
                        )}

                        {/* 🚨 Invalid Warning */}
                        {!isEditing && invalid && (
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="text-red-500 text-sm"
                            title="Incomplete variant"
                          >
                            ⚠️
                          </motion.span>
                        )}
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex items-center gap-2">
                      {/* EDIT / CLOSE */}
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        whileHover={{ scale: 1.05 }}
                        type="button"
                        onClick={() =>
                          setActiveEditIndex(isEditing ? null : index)
                        }
                        className={`flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-full transition
    ${
      isEditing
        ? "bg-green-100 text-green-700"
        : invalid
          ? "bg-red-600 text-white hover:bg-red-700"
          : "bg-blue-600 text-white hover:bg-blue-700"
    }
  `}
                      >
                        {isEditing ? (
                          <>
                            🔽 <span>Editing</span>
                          </>
                        ) : invalid ? (
                          <>
                            ✏️ <span>Edit</span>
                          </>
                        ) : (
                          <>
                            ✏️ <span>Edit</span>
                          </>
                        )}
                      </motion.button>

                      {/* DELETE */}
                      {formik.values.variants.length > 1 && (
                        <>
                          {!isEditing && (
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.85 }}
                              whileHover={{ scale: 1.1 }}
                              onClick={() =>
                                confirmDeleteVariant(
                                  index,
                                  variant._id,
                                  variant.label,
                                )
                              }
                              className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50 text-red-600 hover:bg-red-100"
                              title="Delete Variant"
                            >
                              🗑️
                            </motion.button>
                          )}
                        </>
                      )}
                    </div>
                  </motion.div>

                  {activeEditIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-2 border border-dashed border-blue-300 rounded-lg p-3 bg-blue-50"
                    >
                      {/* Quantity + Unit + Stock */}
                      <div className="grid grid-cols-3 sm:grid-cols-3 gap-4">
                        {/* Quantity */}
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            Pack Size <sup className="text-red-500">*</sup>
                          </label>
                          <input
                            type="number"
                            name={`variants[${index}].qty`}
                            value={variant.qty ?? ""}
                            onChange={(e) =>
                              updateVariantLabelAndSku(index, {
                                qty: e.target.value,
                              })
                            }
                            placeholder={`e.g. 500${variant.unit}`}
                            className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                          />
                          {formik.touched.variants?.[index]?.qty &&
                            formik.errors.variants?.[index]?.qty && (
                              <p className="text-red-500 text-xs mt-1">
                                {formik.errors.variants[index].qty}
                              </p>
                            )}
                        </div>

                        {/* Unit */}
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            Unit <sup className="text-red-500">*</sup>
                          </label>
                          <select
                            name={`variants[${index}].unit`}
                            value={variant.unit ?? ""}
                            onChange={(e) =>
                              updateVariantLabelAndSku(index, {
                                unit: e.target.value,
                              })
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
                          {formik.touched.variants?.[index]?.unit &&
                            formik.errors.variants?.[index]?.unit && (
                              <p className="text-red-500 text-xs mt-1">
                                {formik.errors.variants[index].unit}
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
                            name={`variants[${index}].stock`}
                            value={variant.stock ?? ""}
                            onChange={formik.handleChange}
                            placeholder="Qty"
                            className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                          />
                          {formik.touched.variants?.[index]?.stock &&
                            formik.errors.variants?.[index]?.stock && (
                              <p className="text-red-500 text-xs mt-1">
                                {formik.errors.variants[index].stock}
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
                            name={`variants[${index}].price`}
                            value={variant.price ?? ""}
                            onChange={(e) => {
                              const price = Number(e.target.value);
                              formik.setFieldValue(
                                `variants[${index}].price`,
                                price,
                              );
                              if (variant.offerPrice) {
                                const discount = price
                                  ? Math.round(
                                      ((price - variant.offerPrice) / price) *
                                        100,
                                    )
                                  : 0;
                                formik.setFieldValue(
                                  `variants[${index}].discount`,
                                  discount,
                                );
                              }
                            }}
                            placeholder="e.g. 100"
                            className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                          />
                          {formik.touched.variants?.[index]?.price &&
                            formik.errors.variants?.[index]?.price && (
                              <p className="text-red-500 text-xs mt-1">
                                {formik.errors.variants[index].price}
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
                            name={`variants[${index}].offerPrice`}
                            value={variant.offerPrice ?? ""}
                            onChange={(e) => {
                              const offerPrice = Number(e.target.value);
                              formik.setFieldValue(
                                `variants[${index}].offerPrice`,
                                offerPrice,
                              );
                              if (variant.price) {
                                const discount = variant.price
                                  ? Math.round(
                                      ((variant.price - offerPrice) /
                                        variant.price) *
                                        100,
                                    )
                                  : 0;
                                formik.setFieldValue(
                                  `variants[${index}].discount`,
                                  discount,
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
                            name={`variants[${index}].gst`}
                            value={variant.gst ?? ""}
                            onChange={(e) =>
                              formik.setFieldValue(
                                `variants[${index}].gst`,
                                Number(e.target.value),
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
                          {formik.touched.variants?.[index]?.gst &&
                            formik.errors.variants?.[index]?.gst && (
                              <p className="text-red-500 text-xs mt-1">
                                {formik.errors.variants[index].gst}
                              </p>
                            )}
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            GST Type
                          </label>
                          <select
                            name={`variants[${index}].gstType`}
                            value={variant.gstType ?? ""}
                            onChange={formik.handleChange}
                            className="border rounded-md p-2 w-full text-sm bg-white focus:ring-2 focus:ring-green-400 outline-none"
                          >
                            <option value="exclusive">Exclusive</option>
                            <option value="inclusive">Inclusive</option>
                          </select>
                          {formik.touched.variants?.[index]?.gstType &&
                            formik.errors.variants?.[index]?.gstType && (
                              <p className="text-red-500 text-xs mt-1">
                                {formik.errors.variants[index].gstType}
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
                            value={variant.sku ?? ""}
                            onChange={(e) => {
                              const value = e.target.value
                                .toUpperCase()
                                .replace(/\s+/g, "-");

                              const updatedVariants = [
                                ...formik.values.variants,
                              ];
                              updatedVariants[index] = {
                                ...variant,
                                sku: value,
                                skuMode: "manual", // 🔥 LOCK IT
                              };

                              formik.setFieldValue("variants", updatedVariants);
                            }}
                            className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                          />

                          <p className="text-[10px] text-gray-400 mt-1">
                            {variant.sku
                              ? `Current: ${variant.sku}`
                              : `Auto: ${generateSku(
                                  formik.values.itemName,
                                  variant.label,
                                )}`}
                          </p>

                          {formik.touched.variants?.[index]?.sku &&
                            formik.errors.variants?.[index]?.sku && (
                              <p className="text-red-500 text-xs mt-1">
                                {formik.errors.variants[index].sku}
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
                            value={variant.barcode ?? ""}
                            onChange={(e) =>
                              formik.setFieldValue(
                                `variants[${index}].barcode`,
                                e.target.value,
                              )
                            }
                            className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                          />
                        </div>
                      </div>

                      {/* 🖼️ Variant Images */}
                      <div className="mt-5 pt-1">
                        <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-1">
                          🖼️ Variant Images{" "}
                          <sup className="text-red-500">*</sup>
                        </h4>

                        {/* ===============================
 🖼️ VARIANT IMAGE SOURCE
 =============================== */}
                        <div className="space-y-2 mb-4">
                          <label className="text-sm font-medium text-gray-700">
                            Image Source
                          </label>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                            {/* UPLOAD IMAGE */}
                            {/* UPLOAD IMAGE */}
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.96 }}
                              onClick={() => {
                                formik.setFieldValue(
                                  `variants[${index}].ImageType`,
                                  "Upload_Image",
                                );
                              }}
                              className={`border rounded-sm p-4 text-left transition-all ${
                                variant.ImageType === "Upload_Image"
                                  ? "border-indigo-500 bg-indigo-50 shadow-sm"
                                  : "border-gray-300 bg-white hover:bg-gray-50"
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <UploadCloud
                                  size={22}
                                  className={
                                    variant.ImageType === "Upload_Image"
                                      ? "text-indigo-600"
                                      : "text-gray-400"
                                  }
                                />

                                <div>
                                  <p className="text-sm font-semibold text-gray-800">
                                    Upload Images
                                  </p>
                                  <p className="text-xs text-gray-500 mt-0.5">
                                    Recommended. Upload from your device.
                                  </p>
                                </div>
                              </div>
                            </motion.button>

                            {/* PASTE IMAGE LINKS */}
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.96 }}
                              onClick={() => {
                                formik.setFieldValue(
                                  `variants[${index}].ImageType`,
                                  "Paste_Image_Address",
                                );
                              }}
                              className={`border rounded-sm p-4 text-left transition-all ${
                                variant.ImageType === "Paste_Image_Address"
                                  ? "border-indigo-500 bg-indigo-50 shadow-sm"
                                  : "border-gray-300 bg-white hover:bg-gray-50"
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <Link2
                                  size={22}
                                  className={
                                    variant.ImageType === "Paste_Image_Address"
                                      ? "text-indigo-600"
                                      : "text-gray-400"
                                  }
                                />

                                <div>
                                  <p className="text-sm font-semibold text-gray-800">
                                    Paste Image Links
                                  </p>
                                  <p className="text-xs text-gray-500 mt-0.5">
                                    Use only if images are hosted online.
                                  </p>
                                </div>
                              </div>
                            </motion.button>
                          </div>

                          {/* Helper Note */}
                          <div className="flex items-start gap-2 text-xs text-gray-500">
                            <Info size={14} className="mt-0.5" />
                            <p>
                              Uploaded images are more reliable. External links
                              may stop working if the source is removed.
                            </p>
                          </div>
                        </div>

                        {/* ================= UPLOAD MODE ================= */}
                        {variant.ImageType === "Upload_Image" && (
                          <div className="space-y-4">
                            {/* Upload Zone */}
                            {variant.images?.length < 5 && (
                              <>
                                <label
                                  className={`relative cursor-pointer border-2 border-dashed rounded-sm p-5 flex flex-col items-center justify-center transition group
    ${
      imageError
        ? "border-red-500 bg-red-50"
        : uploading
          ? "border-violet-400 bg-green-50 cursor-not-allowed"
          : "border-gray-400 hover:border-violet-400 hover:bg-green-50"
    }`}
                                >
                                  {/* ❌ Image Validation Error */}
                                  {formik.touched.variants?.[index] &&
                                    (formik.errors.variants?.[index]?.images ||
                                      formik.errors.variants?.[index]
                                        ?.ImageAddress) && (
                                      <p className="text-xs text-red-600 absolute bottom-1 right-2 text-start">
                                        {formik.errors.variants[index].images ||
                                          formik.errors.variants[index]
                                            .ImageAddress}
                                      </p>
                                    )}

                                  {/* Icon */}
                                  <div className="mb-2">
                                    {uploading ? (
                                      <span className="text-2xl animate-pulse">
                                        ⏳
                                      </span>
                                    ) : (
                                      <span className="text-3xl">📸</span>
                                    )}
                                  </div>

                                  {/* Text */}
                                  <p className="text-sm font-semibold text-gray-600 group-hover:text-gray-700">
                                    {uploading
                                      ? "Uploading images…"
                                      : "Click to upload product images"}
                                  </p>

                                  <p className="text-xs text-gray-500 mt-1 group-hover:text-green-600">
                                    JPG, PNG, WEBP • Max 2MB per image
                                  </p>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    disabled={uploading}
                                    className="hidden"
                                    onChange={(e) =>
                                      handleVariantFileUpload(
                                        index,
                                        e.target.files,
                                      )
                                    }
                                  />

                                  {/* Progress Bar */}
                                  {uploading && (
                                    <div className="absolute -bottom-2 left-0 w-full px-4 pb-3 ">
                                      <div className="flex justify-between text-[11px] text-gray-600 mb-1">
                                        <span>Uploading…</span>
                                        <span>{uploadProgress}%</span>
                                      </div>
                                      <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
                                        <div
                                          className="h-full bg-gradient-to-r from-indigo-400 to-indigo-600
              transition-all duration-300"
                                          style={{
                                            width: `${uploadProgress}%`,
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
                                {/* Instructions */}
                                <div className="flex items-start gap-2 text-xs text-gray-600">
                                  <Info size={14} className="mt-0.5" />
                                  <p>
                                    Upload up to <strong>5 images</strong>.
                                    First image becomes the
                                    <strong> cover photo</strong>.
                                  </p>
                                </div>
                              </>
                            )}

                            {/* Preview Grid */}

                            <div>
                              {/* Preview Grid */}
                              {variant.images?.length > 0 && (
                                <div>
                                  {/* Preview Grid with Drag & Drop (Upload Mode) */}
                                  {variant.images?.length > 0 && (
                                    <Reorder.Group
                                      axis="x"
                                      values={variant.images}
                                      onReorder={(newOrder) => {
                                        // ✅ Persist order in Formik (create + update safe)
                                        formik.setFieldValue(
                                          `variants[${index}].images`,
                                          newOrder,
                                        );
                                      }}
                                      className="grid grid-cols-3 sm:grid-cols-7 gap-3 my-4"
                                    >
                                      {variant.images.map((img, i) => (
                                        <Reorder.Item
                                          key={img.public_id || img.url} // ✅ stable key
                                          value={img}
                                          whileHover={{ scale: 1.02 }}
                                          className="group relative rounded-md overflow-hidden
        border border-gray-300 bg-white shadow-sm hover:border-green-800"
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
                                                const current =
                                                  variant.images[i];

                                                // 🟢 New image (not saved yet)
                                                if (!current.public_id) {
                                                  const updated =
                                                    variant.images.filter(
                                                      (_, idx) => idx !== i,
                                                    );
                                                  formik.setFieldValue(
                                                    `variants[${index}].images`,
                                                    updated,
                                                  );
                                                  return;
                                                }

                                                // 🔴 Existing image (update session → backend delete)
                                                deleteVariantImage({
                                                  itemId: Id,
                                                  variantId: variant._id,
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
                                              className="absolute bottom-1 left-1 bg-green-600
          text-white text-[10px] px-2 py-0.5 rounded"
                                            >
                                              Cover
                                            </span>
                                          )}
                                        </Reorder.Item>
                                      ))}
                                    </Reorder.Group>
                                  )}
                                  <p className="text-xs text-gray-600">
                                    Drag images to reorder. First image is used
                                    as cover.
                                  </p>
                                </div>
                              )}
                            </div>

                            {/* Uploading Skeletons */}
                            {uploading && variant?.images?.length === 0 && (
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
                        {variant.ImageType === "Paste_Image_Address" && (
                          <div className="space-y-4 relative">
                            {/* INPUT + ADD */}
                            <div className="flex gap-2">
                              <input
                                type="text"
                                placeholder="Paste image URL (https://...)"
                                value={variant._tempImageUrl || ""}
                                disabled={
                                  variant.ImageAddress?.length >= MAX_IMAGES
                                }
                                onChange={(e) =>
                                  formik.setFieldValue(
                                    `variants[${index}]._tempImageUrl`,
                                    e.target.value,
                                  )
                                }
                                className="flex-1 border rounded-md px-3 py-2 text-sm
       focus:ring-green-500 outline-none
        disabled:bg-gray-100 disabled:cursor-not-allowed"
                              />

                              <motion.button
                                type="button"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.9 }}
                                disabled={
                                  !variant._tempImageUrl?.trim() ||
                                  variant.ImageAddress?.length >= MAX_IMAGES
                                }
                                onClick={() => {
                                  const url = variant._tempImageUrl?.trim();
                                  if (!url) return;

                                  const existing = variant.ImageAddress || [];

                                  if (existing.includes(url)) {
                                    toast.error("Image already added");
                                    return;
                                  }

                                  if (existing.length >= MAX_IMAGES) {
                                    toast.error(
                                      `Maximum ${MAX_IMAGES} images allowed`,
                                    );
                                    return;
                                  }

                                  formik.setFieldValue(
                                    `variants[${index}].ImageAddress`,
                                    [...existing, url],
                                  );

                                  formik.setFieldValue(
                                    `variants[${index}]._tempImageUrl`,
                                    "",
                                  );
                                }}
                                className="px-4 py-2 text-sm rounded-sm font-semibold
        bg-green-600 text-white flex items-center gap-1
        hover:bg-green-700 transition
        disabled:opacity-40 disabled:cursor-not-allowed"
                              >
                                <Plus /> Add
                              </motion.button>
                            </div>

                            {/* ERROR */}
                            {formik.touched.variants?.[index] &&
                              formik.errors.variants?.[index]?.ImageAddress && (
                                <p className="text-xs text-red-600">
                                  {formik.errors.variants[index].ImageAddress}
                                </p>
                              )}

                            <p className="text-xs text-gray-500">
                              Max {MAX_IMAGES} images. First image is used as
                              product cover.
                            </p>

                            {/* PREVIEW + DRAG */}
                            {variant.ImageAddress?.length > 0 && (
                              <>
                                <Reorder.Group
                                  axis="x"
                                  values={variant.ImageAddress}
                                  onReorder={(newOrder) =>
                                    formik.setFieldValue(
                                      `variants[${index}].ImageAddress`,
                                      newOrder,
                                    )
                                  }
                                  className="grid grid-cols-3 sm:grid-cols-7 gap-3 my-4"
                                >
                                  {variant.ImageAddress.map((url, i) => (
                                    <Reorder.Item
                                      key={url} // ✅ stable key (URL is unique here)
                                      value={url}
                                      whileHover={{ scale: 1.03 }}
                                      className="group relative rounded-md overflow-hidden
            border border-gray-300 bg-white shadow-sm  hover:border-green-800"
                                    >
                                      <img
                                        src={url}
                                        onError={(e) =>
                                          (e.currentTarget.src =
                                            "https://via.placeholder.com/150?text=Invalid+Image")
                                        }
                                        className="w-auto h-24 object-cover mx-auto "
                                      />

                                      <div className="count absolute -top-1 font-semibold left-0">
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
                                            variant.ImageAddress.filter(
                                              (_, idx) => idx !== i,
                                            );
                                          formik.setFieldValue(
                                            `variants[${index}].ImageAddress`,
                                            updated,
                                          );
                                        }}
                                        className="absolute top-1 right-1 bg-red-500 text-white
              p-1 rounded-full opacity-0 group-hover:opacity-100
              hover:bg-red-600 transition"
                                      >
                                        <X size={14} />
                                      </button>

                                      {/* COVER */}
                                      {i === 0 && (
                                        <span
                                          className="absolute bottom-0 left-0 bg-green-600
              text-white text-[10px] px-2 py-0.5 rounded"
                                        >
                                          Cover Image
                                        </span>
                                      )}
                                    </Reorder.Item>
                                  ))}
                                </Reorder.Group>
                                <p className="text-xs text-gray-600">
                                  Drag images to reorder. First image is used as
                                  cover.
                                </p>
                              </>
                            )}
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
                              variant.productLabel === item.value;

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
                                  name={`variants[${index}].productLabel`}
                                  value={item.value}
                                  checked={variant.productLabel === item.value}
                                  onChange={() =>
                                    formik.setFieldValue(
                                      `variants[${index}].productLabel`,
                                      item.value,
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
                          Pick one highlight (optional). Customers will see this
                          badge on the product card.
                        </small>
                      </div>
                      <div className=" py-3 bg-white space-y-3">
                        <div className="flex items-center justify-between">
                          {/* TITLE */}
                          <div>
                            <h3 className="text-sm font-semibold text-gray-800">
                              Variant Availability
                            </h3>
                            <p className="text-xs text-gray-500">
                              Control whether this specific pack can be ordered
                              by customers
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                          {/* VARIANT STOCK TOGGLE */}
                          <motion.div
                            whileTap={{ scale: 0.96 }}
                            onClick={() => {
                              // IN STOCK → OOS
                              if (!variant.outOfStock) {
                                formik.setFieldValue(
                                  `variants[${index}]._lastStock`,
                                  variant.stock,
                                );

                                formik.setFieldValue(
                                  `variants[${index}].stock`,
                                  0,
                                );

                                syncOutOfStockFromStock(index, 0);
                                return;
                              }

                              // OOS → RESTORE STOCK
                              const restoredStock =
                                variant._lastStock && variant._lastStock > 0
                                  ? variant._lastStock
                                  : 1;

                              formik.setFieldValue(
                                `variants[${index}].stock`,
                                restoredStock,
                              );

                              syncOutOfStockFromStock(index, restoredStock);
                            }}
                            className={`cursor-pointer flex items-center justify-between px-4 py-3 rounded-lg border transition
                          ${
                            variant.outOfStock
                              ? "bg-red-50 border-red-400 text-red-700"
                              : "bg-green-50 border-green-400 text-green-700"
                          }`}
                          >
                            <div className="flex items-center gap-3">
                              {variant.outOfStock ? (
                                <PackageX className="w-5 h-5" />
                              ) : (
                                <PackageCheck className="w-5 h-5" />
                              )}

                              <div>
                                <p className="font-semibold text-sm">
                                  {variant.outOfStock
                                    ? "Out of Stock"
                                    : "In Stock"}
                                </p>
                                <p className="text-xs opacity-70">
                                  {variant.outOfStock
                                    ? "Customers cannot order this pack"
                                    : "Available for purchase"}
                                </p>
                              </div>
                            </div>

                            <motion.div
                              layout
                              className={`w-12 h-6 rounded-full p-1 flex ${
                                variant.outOfStock
                                  ? "bg-red-500 justify-end"
                                  : "bg-green-500 justify-end"
                              }`}
                            >
                              <motion.div
                                layout
                                className="w-4 h-4 bg-white rounded-full shadow"
                              />
                            </motion.div>
                          </motion.div>
                        </div>
                      </div>

                      <div className="py-3 bg-white space-y-4 border-t border-gray-200">
                        {/* HEADER */}
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-sm font-semibold text-gray-800">
                              🚚 Delivery Settings
                            </h3>
                            <p className="text-[11px] text-gray-500">
                              How delivery will be charged for this variant
                            </p>
                          </div>

                          {/* LIVE BADGE */}
                          <span className="text-[10px] px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                            {variant.deliveryType === "free"
                              ? "Free Delivery"
                              : variant.deliveryType === "custom"
                                ? `₹${variant.deliveryCharge || 0}`
                                : shop[0]?.deliveryType === "custom"
                                  ? `₹${shop[0]?.deliveryPrice}`
                                  : "Shop Rule"}
                          </span>
                        </div>

                        {/* DELIVERY MODE CARDS */}
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            {
                              value: "default",
                              title: "Shop Rule",
                              desc: "Use shop delivery settings",
                            },
                            {
                              value: "free",
                              title: "Free",
                              desc: "No delivery charge",
                            },
                            {
                              value: "custom",
                              title: "Custom",
                              desc: "Set your own charge",
                            },
                          ].map((type) => {
                            const active = variant.deliveryType === type.value;

                            return (
                              <div
                                key={type.value}
                                onClick={() => {
                                  const typeValue = type.value;

                                  formik.setFieldValue(
                                    `variants[${index}].deliveryType`,
                                    typeValue,
                                  );

                                  // 🔥 HARD RESET LOGIC (IMPORTANT)
                                  if (typeValue === "free") {
                                    formik.setFieldValue(
                                      `variants[${index}].deliveryCharge`,
                                      0,
                                    );
                                  }

                                  if (typeValue === "default") {
                                    formik.setFieldValue(
                                      `variants[${index}].deliveryCharge`,
                                      0,
                                    );
                                  }

                                  if (typeValue === "custom") {
                                    // optional: preload shop value
                                    formik.setFieldValue(
                                      `variants[${index}].deliveryCharge`,
                                      shop[0]?.deliveryPrice || 0,
                                    );
                                  }
                                }}
                                className={`cursor-pointer border rounded-md p-3 text-center transition
            ${
              active
                ? "border-green-500 bg-green-50 shadow-sm"
                : "border-gray-300 hover:border-gray-400"
            }`}
                              >
                                <p className="text-xs font-semibold text-gray-800">
                                  {type.title}
                                </p>
                                <p className="text-[10px] text-gray-500 mt-1">
                                  {type.desc}
                                </p>
                              </div>
                            );
                          })}
                        </div>

                        {/* 🔥 LIVE PREVIEW (IMPORTANT UX) */}
                        <div className="text-xs bg-gray-50 border border-gray-300 text-gray-700 rounded-md p-3">
                          {variant.deliveryType === "free" && (
                            <span className="text-green-700 font-medium">
                              🚚 Free delivery will be shown to customers
                            </span>
                          )}

                          {variant.deliveryType === "custom" && (
                            <span className="text-gray-700">
                              💰 Delivery Charge: ₹{variant.deliveryCharge || 0}
                            </span>
                          )}

                          {variant.deliveryType === "default" && (
                            <>
                              {shop[0]?.deliveryType === "custom" ? (
                                <span>
                                  ₹{shop[0]?.deliveryPrice} delivery <br />
                                  Free above ₹{shop[0]?.freeDeliveryLimit}
                                </span>
                              ) : shop[0]?.deliveryType === "free" ? (
                                <span className="text-green-700">
                                  Free delivery
                                </span>
                              ) : (
                                <span>No delivery configured</span>
                              )}
                            </>
                          )}
                        </div>

                        {/* CUSTOM INPUT */}
                        {variant.deliveryType === "custom" && (
                          <div>
                            <label className="block text-xs font-medium text-gray-600 mb-1">
                              Delivery Charge (₹)
                            </label>

                            <input
                              type="number"
                              placeholder="e.g. 40"
                              value={variant.deliveryCharge || ""}
                              onChange={(e) => {
                                const value = Number(e.target.value);
                                if (value < 0) return;

                                formik.setFieldValue(
                                  `variants[${index}].deliveryCharge`,
                                  value,
                                );
                              }}
                              className="border rounded-md p-2 w-full text-sm focus:border-green-400 outline-none"
                            />
                          </div>
                        )}

                        {/* NOTE */}
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            Delivery Note
                          </label>

                          <input
                            type="text"
                            placeholder="e.g. Free delivery today"
                            value={variant.deliveryNote || ""}
                            onChange={(e) =>
                              formik.setFieldValue(
                                `variants[${index}].deliveryNote`,
                                e.target.value,
                              )
                            }
                            className="border rounded-md p-2 w-full text-sm focus:border-green-400 outline-none"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
