

import { motion, AnimatePresence, Reorder } from "framer-motion";
import { useState } from "react";
import { useRef, useEffect } from "react";
import { CiSquarePlus } from "react-icons/ci";
import toast from "react-hot-toast";
import axios from "axios";
import { X, GripVertical } from "lucide-react";

export default function FootwearFields({ formik }) {
  console.log(formik.values.footwearVariants)
  const getError = (index, field) =>
    formik.touched.footwearVariants?.[index]?.[field] &&
    formik.errors.footwearVariants?.[index]?.[field];
  const variantRefs = useRef([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [activeEditIndex, setActiveEditIndex] = useState(null);
  const MAX_IMAGES = 5;

  
  // Focus on new variant
  useEffect(() => {
    const lastIndex = formik.values.footwearVariants.length - 1;
    if (variantRefs.current[lastIndex]) {
      // variantRefs.current[lastIndex].focus();
    }
  }, [formik.values.footwearVariants.length]);

  const handleAddVariant = () => {
    const newVariant = {
           brand: "",
                color: "",
                stock: "",
                price: "",
                offerPrice: "",
                discount: 0,
                size: "",
                gst: 0,
                gstType: "exclusive",
      sku: "",
      skuMode: "auto", // 🔥 auto | manual
      barcode: "",
      productLabel: "none",
      ImageType: "Upload_Image",
      ImageAddress: [],
      images: [],
    };

    formik.setFieldValue("footwearVariants", [
      newVariant,
      ...formik.values.footwearVariants,
    ]);
  };

  const handleRemove = (index) => {
    const updated = [...formik.values.footwearVariants];
    updated.splice(index, 1);
    formik.setFieldValue("footwearVariants", updated);
  };
  const handleVariantFileUpload = async (index, files) => {
    if (!files || files.length === 0) return;

    const MAX_IMAGES = 5;
    const MAX_SIZE = 2 * 1024 * 1024;

    const existing = formik.values.footwearVariants[index].images || [];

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
      formik.setFieldValue(`footwearVariants[${index}].images`, [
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

  const generateSku = (name, label) =>
    `${name || "PRODUCT"}-${label || "VARIANT"}`
      .toUpperCase()
      .replace(/\s+/g, "-")
      .replace(/[^A-Z0-9-]/g, "");

  const updateVariantLabelAndSku = (index, updates) => {
    const variant = formik.values.footwearVariants[index];

    const updatedVariant = {
      ...variant,
      ...updates,
    };

    const label = `${updatedVariant.qty || ""}${updatedVariant.unit || ""}`;
    updatedVariant.label = label;

    if (updatedVariant.skuMode === "auto" && formik.values.itemName) {
      updatedVariant.sku = generateSku(formik.values.itemName, label);
    }

    const updatedVariants = [...formik.values.footwearVariants];
    updatedVariants[index] = updatedVariant;

    formik.setFieldValue("footwearVariants", updatedVariants);
  };

  useEffect(() => {
    const updated = formik.values.footwearVariants.map((v) => {
      if (v.skuMode === "auto") {
        return {
          ...v,
          sku: generateSku(formik.values.itemName, v.label),
        };
      }
      return v;
    });

    formik.setFieldValue("footwearVariants", updated);
  }, [formik.values.itemName]);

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
  const isProbablyUrl = (value) => {
    try {
      new URL(value, window.location.origin);
      return true;
    } catch {
      return false;
    }
  };
  return (
    <div className="relative form_group mt-5 space-y-5">
         <div className="absolute">
        <small>{formik.values.footwearVariants.index}</small>
      </div>
      {/* Header */}
      <div className="flex items-center justify-between w-full flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          👟 Footwear Variants
        </h3>
      </div>

      {/* Top-level error */}
      {typeof formik.errors.footwearVariants === "string" && (
        <p className="text-red-500 text-sm">{formik.errors.footwearVariants}</p>
      )}

      <div className="grid w-full lg:grid-cols-1 gap-5">
        {/*Footer Variants Form */}
        <div className="col-span-full lg:col-span-1 space-y-4">
          <AnimatePresence>
            {formik.values.footwearVariants.map((variant, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative bg-white border border-gray-200 rounded-md p-3 transition text-sm hover:shadow-md"
              >
                {/* Remove Button */}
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

                {/* BRAND */}
                <div className="my-2">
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

                {/* SIZE + COLOR + STOCK */}
                <div className="grid grid-cols-3 gap-3 mt-2">
                  {/* Size */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      Size <sup className="text-red-500">*</sup>
                    </label>
                    <select
                      name={`footwearVariants[${index}].size`}
                      value={variant.size}
                      onChange={formik.handleChange}
                      className={`border rounded-md p-2 w-full bg-white outline-none ${
                        getError(index, "size")
                          ? "border-red-400 focus:ring-red-200"
                          : "focus:ring-blue-400"
                      }`}
                    >
                      <option value="">Select Size</option>
                      {[5, 6, 7, 8, 9, 10, 11].map((s) => (
                        <option key={s} value={s}>
                          {s} UK/India
                        </option>
                      ))}
                    </select>
                    {getError(index, "size") && (
                      <p className="text-red-500 text-xs mt-1">
                        {formik.errors.footwearVariants[index].size}
                      </p>
                    )}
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
                      placeholder="e.g. Black, Blue"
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
                      className={`border rounded-md p-2 w-full outline-none ${
                        getError(index, "stock")
                          ? "border-red-400 focus:ring-red-200"
                          : "focus:ring-blue-400"
                      }`}
                    />
                    {getError(index, "stock") && (
                      <p className="text-red-500 text-xs mt-1">
                        {formik.errors.footwearVariants[index].stock}
                      </p>
                    )}
                  </div>
                </div>

                {/* PRICE + OFFER PRICE */}
                <div className="grid grid-cols-2 gap-3 mt-3">
                  {/* Price */}
                  <div className="relative">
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
                      className={`border rounded-md p-2 w-full outline-none ${
                        getError(index, "price")
                          ? "border-red-400 focus:ring-red-200"
                          : "focus:ring-blue-400"
                      }`}
                    />
                    {getError(index, "price") && (
                      <p className="text-red-500 text-xs mt-1">
                        {formik.errors.footwearVariants[index].price}
                      </p>
                    )}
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
                            ((variant.price - offerPrice) / variant.price) * 100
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
                      className={`border rounded-md p-2 w-full bg-white outline-none ${
                        getError(index, "gst")
                          ? "border-red-400 focus:ring-red-200"
                          : "focus:ring-blue-400"
                      }`}
                    >
                      <option value="">Select GST</option>
                      {[0,2,4,6,8,10,12,14,16, 18].map((g) => (
                        <option key={g} value={g}>
                          {g}%
                        </option>
                      ))}
                    </select>
                    {getError(index, "gst") && (
                      <p className="text-red-500 text-xs mt-1">
                        {formik.errors.footwearVariants[index].gst}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      GST Type
                    </label>
                    <select
                      name={`footwearVariants[${index}].gstType`}
                      value={variant.gstType}
                      onChange={formik.handleChange}
                      className={`border rounded-md p-2 w-full bg-white outline-none ${
                        getError(index, "gstType")
                          ? "border-red-400 focus:ring-red-200"
                          : "focus:ring-blue-400"
                      }`}
                    >
                      <option value="exclusive">Exclusive</option>
                      <option value="inclusive">Inclusive</option>
                    </select>
                    {getError(index, "gstType") && (
                      <p className="text-red-500 text-xs mt-1">
                        {formik.errors.footwearVariants[index].gstType}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>


      </div>
    </div>
  );
}
