

import axios from "axios";
import { motion, AnimatePresence,Reorder } from "framer-motion";
import { PlusCircle, Shirt, Tag, Layers, Info, Link2, UploadCloud, Plus } from "lucide-react";
import { useState } from "react";
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { GripVertical, X } from "lucide-react";
import { CiSquarePlus } from "react-icons/ci";
import { useContext } from "react";
import { AppContext } from "../../../../../Context/Global_Context";

import { Eye, EyeOff, PackageX, PackageCheck } from "lucide-react";
export default function ClothingVariantUpdate({ formik, allSizes,Id,shop }) {
  let { backendUrl } = useContext(AppContext);
const createEmptyClothingVariant = (size) => ({
  size,
  brand: "",
  price: "",
  offerPrice: "",
  discount: 0,
  stock: 0,
  outOfStock: false,

  sku: "",
  skuMode: "auto",
  barcode: "",

  productLabel: "none",

  gst: "",
  gstType: "exclusive",

  ImageType: "Upload_Image",
  ImageAddress: formik.values?.sizes?.ImageAddress||[],
  images: formik.values?.sizes?.images || [],

  _tempImageUrl: "", // ✅ REQUIRED
                 deliveryType: "default",
          deliveryCharge: 0,
          deliveryNote: "",
});


  const getError = (index, field) =>
    formik.touched.sizes?.[index]?.[field] &&
    formik.errors.sizes?.[index]?.[field];
    
const MAX_IMAGES = 5;
const MAX_SIZE = 2 * 1024 * 1024;

const isProbablyUrl = (value) => {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
};
const [uploading, setUploading] = useState(false);
const [uploadProgress, setUploadProgress] = useState(0);
const uploadIndexRef = useRef(null);

const handleClothingImageUpload = async (files) => {
  if (!files?.length) return;
uploadIndexRef.current = activeIndex;
  if (uploadIndexRef.current !== activeIndex) return;
  const existing = activeSize.images || [];
  if (existing.length >= MAX_IMAGES) {
    toast.error("Maximum 5 images allowed");
    return;
  }

  const remaining = MAX_IMAGES - existing.length;
  const toUpload = Array.from(files).slice(0, remaining);

  setUploading(true);
  setUploadProgress(0);

  let uploadedBytes = 0;
  const totalBytes = toUpload.reduce((s, f) => s + f.size, 0);
const progressMap = new Map();
  const uploads = toUpload.map((file) => {
    if (file.size > MAX_SIZE) {
      toast.error(`${file.name} exceeds 2MB`);
      return null;
    }

    const formData = new FormData();
        const progressMap = new Map();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine");
    formData.append("tags", "temp");
    formData.append("folder", "temp/items/clothing");

    return axios.post(
      "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
      formData,
      {
   

onUploadProgress: (e) => {
    progressMap.set(file.name, e.loaded);
    const totalLoaded = [...progressMap.values()].reduce((a, b) => a + b, 0);
    setUploadProgress(Math.round((totalLoaded / totalBytes) * 100));
  }

      }
    );
  }).filter(Boolean);

  const results = await Promise.allSettled(uploads);

  const uploaded = results
    .filter(r => r.status === "fulfilled")
    .map(r => ({
      url: r.value.data.secure_url,
      public_id: r.value.data.public_id,
    }));

  if (uploaded.length) {
    const updated = [...formik.values.sizes];
    updated[activeIndex].images = [...existing, ...uploaded];
    formik.setFieldValue("sizes", updated);
    toast.success("Images uploaded");
  }

  setUploading(false);
};


useEffect(() => {
  if (!formik.values.sizes || formik.values.sizes.length === 0) {
    formik.setFieldValue("sizes", [
      createEmptyClothingVariant("S"),
    ]);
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
const activeIndex =
  typeof formik.values.activeSize === "number"
    ? formik.values.activeSize
    : null;

const activeSize =
  activeIndex !== null
    ? formik.values.sizes?.[activeIndex]
    : null;



const handleAddSize = (size) => {
  if (!size) return;

  if (formik.values.sizes.some(s => s.size === size)) {
    toast.error(`Size ${size} already exists`);
    return;
  }

  const updated = [
    ...formik.values.sizes,
    createEmptyClothingVariant(size),
  ];

  formik.setFieldValue("sizes", updated);
  formik.setFieldValue("activeSize", updated.length - 1);
};

useEffect(() => {
  if (!activeSize) return;
  if (activeSize.skuMode !== "auto") return;
  if (!formik.values.itemName) return;

  const updated = [...formik.values.sizes];
  updated[activeIndex].sku =
    `${formik.values.itemName}-${activeSize.size}`
      .toUpperCase()
      .replace(/\s+/g, "-")
      .replace(/[^A-Z0-9-]/g, "");

  formik.setFieldValue("sizes", updated);
}, [formik.values.itemName, activeSize?.size]);

const deleteSizeImage = async ({
  itemId,
  sizeId,        // ✅ correct name
  public_id,
  activeIndex,   // UI index (frontend only)
  imageIndex,
}) => {
    
  const size = formik.values.sizes?.[activeIndex];
  if (!size) return;

  // 🟢 CASE 1: Unsaved image (UI-only)
  if (!sizeId || !public_id) {
    const updatedImages = size.images.filter((_, i) => i !== imageIndex);
    formik.setFieldValue(
      `sizes[${activeIndex}].images`,
      updatedImages
    );
    return;
  }

  // 🔴 CASE 2: Saved image → backend delete
  const toastId = toast.loading("Deleting image...");

  try {
    await axios.delete(
      `${backendUrl}/api/item/deleteImage/${itemId}/clothing/size-image`,
      {
        data: {
          sizeId,      // ✅ backend expects this
          public_id,
        },
        withCredentials: true,
      }
    );

    // ✅ Update UI after backend success
    const updatedImages = size.images.filter(
      (_, i) => i !== imageIndex
    );

    formik.setFieldValue(
      `sizes[${activeIndex}].images`,
      updatedImages
    );

    toast.dismiss(toastId);
    toast.success("Image deleted successfully");
  } catch (err) {
    toast.dismiss(toastId);
    toast.error(
      err?.response?.data?.message || "Failed to delete image"
    );
  }
};
console.log(activeSize)
const handleRemoveClothingSize = async (index, sizeId) => {
  const sizesCount = formik.values.sizes.length;

  // 🟢 CASE 1: More than one size → local remove only
  if (sizesCount > 1) {
    const updated = [...formik.values.sizes];
    updated.splice(index, 1);
    formik.setFieldValue("sizes", updated);

    const current = formik.values.activeSize;
    if (current === index) {
      formik.setFieldValue("activeSize", null);
    } else if (current > index) {
      formik.setFieldValue("activeSize", current - 1);
    }

    toast.success("Size removed");
    return;
  }

  // 🔴 CASE 2: Last size → must go through backend
  const toastId = toast.loading("Deleting size...");

  try {
    await axios.delete(
      `${backendUrl}/api/item/clothing/${Id}/size`,
      {
        data: { sizeId },
        withCredentials: true,
      }
    );

    // Backend succeeded → update UI
    formik.setFieldValue("sizes", []);
    formik.setFieldValue("activeSize", null);

    toast.dismiss(toastId);
    toast.success("Size deleted");

  } catch (err) {
    console.error(err);
    toast.dismiss(toastId);
    toast.error(
      err?.response?.data?.message || "Failed to delete size"
    );
  }
};


const confirmDeleteClothingSize = (index, sizeId, sizeLabel) => {
  toast(
    (t) => (
      <div className="relative w-full  z-[9999] flex items-center justify-center  px-3 h-screen bg-none">
        <div className="w-[90vw] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-sm rounded-md bg-white p-4 shadow-xl border border-gray-300">
          <p className="text-sm font-semibold text-gray-800">
            Delete size <span className="text-red-600">{sizeLabel}</span> permanently?
          </p>

          <p className="mt-1 text-xs text-gray-500">
            All images and data for this size will be permanently deleted.
            This action cannot be undone.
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
                handleRemoveClothingSize(index, sizeId);
              }}
              className="px-3 py-1.5 text-sm rounded-sm bg-red-600 text-white hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    ),
    { duration: Infinity }
  );
};


  return (
    <div className="form_group mt-3 space-y-2">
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

<div className="flex gap-4 flex-wrap justify-start w-full">
  <button
    type="button"
    className="px-3 py-1.5 text-xs rounded-sm bg-red-100 text-red-700 hover:bg-red-200"
    onClick={() => {
      const updated = formik.values.sizes.map(s => ({
        ...s,
        _lastStock: s.stock,
        stock: 0,
        outOfStock: true,
      }));
      formik.setFieldValue("sizes", updated);
      toast.success("All sizes marked out of stock");
    }}
  >
    Mark All Out of Stock
  </button>

  <button
    type="button"
    className="px-3 py-1.5 text-xs rounded-sm bg-green-100 text-green-700 hover:bg-green-200"
    onClick={() => {
      const updated = formik.values.sizes.map(s => ({
        ...s,
        stock:
          s.stock > 0
            ? s.stock
            : s._lastStock && s._lastStock > 0
            ? s._lastStock
            : 1,
        outOfStock: false,
      }));
      formik.setFieldValue("sizes", updated);
      toast.success("All sizes restored");
    }}
  >
    Restore All Sizes
  </button>
</div>
      {/* Size Selector Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-4">
        {/* <AnimatePresence>
          {formik.values.sizes?.map((item, index) => (
<motion.div
  key={item._id || item.size}
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ scale: activeIndex === index ? 1.03 : 1.01 }}
  className={`
    relative rounded-md border p-3 text-center shadow-sm cursor-pointer transition-all
    ${
      activeIndex === index
        ? "border-blue-600 bg-blue-50 shadow-md"
        : item.outOfStock || item.stock === 0
        ? "border-gray-300 bg-gray-100 opacity-60"
        : "border-gray-300 bg-white hover:border-blue-300"
    }
  `}
  onClick={() => formik.setFieldValue("activeSize", index)}
>

            <AnimatePresence mode="wait">
  {item.outOfStock || item.stock === 0 ? (
    <motion.div
      key="oos"
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.6, opacity: 0 }}
       className="absolute top-0 left-0"
    >
      <PackageX className="w-5 h-5 text-red-500" />
    </motion.div>
  ) : (
    <motion.div
      key="instock"
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.6, opacity: 0 }}
       className="absolute top-0 left-0"
    >
      <PackageCheck className="w-5 h-5 text-green-500" />
    </motion.div>
  )}
</AnimatePresence>

              <h4 className="font-semibold text-gray-800">{item.size}</h4>
              <p className="text-xs text-gray-500">Stock: {item.stock || 0}</p>

              {item.discount > 0 && (
                <span className="absolute top-0 left-0 text-[8px] bg-red-100 text-red-600 font-semibold px-1.5 py-0.5 rounded">
                  {item.discount}% OFF
                </span>
              )}
           
          <button
  type="button"
  className="absolute -top-1 -right-1 text-red-500 bg-white rounded-full shadow-sm w-5 h-5 flex items-center justify-center text-lg hover:bg-red-100"
  onClick={(e) => {
    e.stopPropagation();
    confirmDeleteClothingSize(index, item._id, item.size);
  }}
>
  ×
</button>

            </motion.div>
          ))}
        </AnimatePresence> */}
<AnimatePresence>
  {formik.values.sizes?.map((item, index) => {
    const isActive = activeIndex === index;
    const isOut = item.stock === 0 || item.outOfStock;

    return (
      <motion.div
        key={item._id || item.size}
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: isActive ? 1.03 : 1.02 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        onClick={() => formik.setFieldValue("activeSize", index)}
        className={`
          relative rounded-lg p-3 text-center cursor-pointer border transition-all
          ${
            isActive
              ? "border-blue-600 bg-blue-50 shadow-md"
              : isOut
              ? "border-gray-300 bg-gray-100 grayscale"
              : "border-gray-300 bg-white hover:border-blue-300"
          }
        `}
      >
        {/* AVAILABILITY BADGE */}
        <div className="absolute -top-0 -left-0">
          <AnimatePresence mode="wait">
            {isOut ? (
              <motion.span
                key="oos"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                className="px-2 py-0.5 text-[10px] font-semibold rounded-full
                  bg-red-100 text-red-700"
              >
                OUT
              </motion.span>
            ) : (
              <motion.span
                key="instock"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                className="px-2 py-0.5 text-[10px] font-semibold rounded-full flex justify-start place-items-start
                  bg-green-100 text-green-700"
              >
              {item.stock} left
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* DISCOUNT */}
        {item.discount > 0 && (
          <span className="absolute top-0 right-1 text-[10px]
            bg-red-100 text-red-600 font-semibold px-2 py-0.5 rounded-full">
            {item.discount}% OFF
          </span>
        )}

        {/* SIZE */}
        <h4 className="my-1 text-md font-semibold text-gray-800">
          {item.size}
        </h4>

        {/* STOCK INFO */}
        {/* <p className="mt-1 text-xs font-medium text-gray-600">
          Stock: {item.stock}
        </p> */}

        {/* DELETE */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            confirmDeleteClothingSize(index, item._id, item.size);
          }}
          className="absolute -top-2 -right-2 w-6 h-6 rounded-full
            bg-white border border-gray-300 text-red-500
            flex items-center justify-center text-xs
            hover:bg-red-50 hover:border-red-400 transition"
        >
          ×
        </button>
      </motion.div>
    );
  })}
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
          className="bg-white border border-gray-200 rounded-lg shadow-sm p-1 space-y-4"
        >
          <h4 className="text-gray-700 font-semibold flex items-center gap-2">
            <Tag className="text-blue-600" /> Edit {activeSize.size} Details
          </h4>

          {/* Fields */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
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
{/* SKU */}
<div className="col-span-2">
  <label className="text-xs text-gray-500">SKU</label>
  <input
    type="text"
    value={activeSize.sku}
    onChange={(e) => {
      const updated = [...formik.values.sizes];
      updated[activeIndex].sku =
        e.target.value.toUpperCase().replace(/\s+/g, "-");
      updated[activeIndex].skuMode = "manual";
      formik.setFieldValue("sizes", updated);
    }}
    className="w-full border rounded-md p-2 text-sm"
  />
</div>

{/* Barcode */}
<div>
  <label className="text-xs text-gray-500">Barcode</label>
  <input
    type="text"
    value={activeSize.barcode}
    onChange={(e) => {
      const updated = [...formik.values.sizes];
      updated[activeIndex].barcode = e.target.value;
      formik.setFieldValue("sizes", updated);
    }}
    className="w-full border rounded-md p-2 text-sm"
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
{/* 🖼️ Variant Images */}
<div className="mt-5 pt-1">
  <h4 className="text-sm font-semibold text-gray-800 mb-3">
    🖼️ Size-{activeSize.size} Images <sup className="text-red-500">*</sup>
  </h4>
  {/* ===============================
   🖼️ VARIANT IMAGE SOURCE
   =============================== */}
  <div className="space-y-3 mb-4">
  
    <label className="text-sm font-medium text-gray-700">
      Image Source
    </label>
  
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
  
      {/* UPLOAD IMAGE */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
  onClick={() => {
  const updated = formik.values.sizes.map((s, i) =>
    i === activeIndex
      ? { ...s, ImageType: "Upload_Image" }
      : s
  );
  formik.setFieldValue("sizes", updated);
}}

        className={`border rounded-md p-4 text-left transition-all ${
          activeSize.ImageType === "Upload_Image"
            ? "border-indigo-500 bg-indigo-50 shadow-sm"
            : "border-gray-300 bg-white hover:bg-gray-50"
        }`}
      >
        <div className="flex items-start gap-3">
          <UploadCloud
            size={22}
            className={
              activeSize.ImageType === "Upload_Image"
                ? "text-indigo-600"
                : "text-gray-400"
            }
          />
          <div>
            <p className="text-sm font-semibold text-gray-800">
              Upload Images
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              Recommended. Upload directly from your device.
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
  const updated = formik.values.sizes.map((s, i) =>
    i === activeIndex
      ? { ...s, ImageType: "Paste_Image_Address" }
      : s
  );
  formik.setFieldValue("sizes", updated);
}}

        className={`border rounded-md p-4 text-left transition-all ${
          activeSize.ImageType === "Paste_Image_Address"
            ? "border-indigo-500 bg-indigo-50 shadow-sm"
            : "border-gray-300 bg-white hover:bg-gray-50"
        }`}
      >
        <div className="flex items-start gap-3">
          <Link2
            size={22}
            className={
              activeSize.ImageType === "Paste_Image_Address"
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
      <Info size={14} className="mt-0.5 text-gray-400" />
      <p>
        Uploaded images are more reliable. External links may break if the
        source is removed.
      </p>
    </div>
  </div>
{/* ================= UPLOAD MODE ================= */}
{activeSize.ImageType === "Upload_Image" && (
  <div className="space-y-4">
    {/* Upload Zone */}
    {activeSize?.images?.length < MAX_IMAGES && (
      <>
        <label
                                                  className={`relative cursor-pointer border-2 border-dashed rounded-sm p-5 flex flex-col items-center justify-center transition group
    ${
       uploading
        ? "border-violet-400 bg-green-50 cursor-not-allowed"
        : "border-gray-400 hover:border-violet-400 hover:bg-green-50"
    }`}
        >
                {/* Icon */}
      <div className="mb-2">
        {uploading ? (
          <span className="text-2xl animate-pulse">⏳</span>
        ) : (
          <span className="text-3xl">📸</span>
        )}
      </div>

      {/* Text */}
      <p className="text-sm font-semibold text-gray-600 group-hover:text-gray-700">
        {uploading ? "Uploading images…" : "Click to upload product images"}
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
              handleClothingImageUpload(e.target.files)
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
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}
          {!uploading && uploadProgress === 100 && (
            <div className="absolute bottom-0 left-0 w-full px-4 pb-3">
              <div className="flex items-center gap-2 text-xs text-green-700">
                <span className="animate-bounce">✅</span>
                <span>Upload complete</span>
              </div>
            </div>
          )}
        </label>

        {/* Instructions */}
          <div className="flex items-start gap-2 text-xs text-gray-600">
            <Info size={14} className="mt-0.5" />
            <p>
              Upload up to <strong>5 images</strong>. First image becomes the
              <strong> cover photo</strong>.
            </p>
          </div>
      </>
    )}


    {/* Preview Grid */}
 
       {activeSize?.images?.length > 0 && (
        <>
      <Reorder.Group
        axis="x"
        values={activeSize.images}
        onReorder={(newOrder) => {
          const updated = [...formik.values.sizes];
          updated[activeIndex].images = newOrder;
          formik.setFieldValue("sizes", updated);
        }}
        className="grid grid-cols-3 sm:grid-cols-8 gap-3"
      >
        {activeSize.images?.map((img, i) => (
          <Reorder.Item
            key={img.public_id || img.url}
            value={img}
            whileHover={{ scale: 1.03 }}
            className="group relative rounded-md overflow-hidden
            border border-gray-300 bg-white shadow-sm hover:border-green-500"
          >
            {/* IMAGE */}
            <img
              src={img.url}
              className="w-auto h-24 object-cover mx-auto"
            />

            {/* INDEX */}
            <div className="absolute -top-1 left-0">
              <small className="text-[0.7rem] text-gray-700 p-1 font-bold">
                #{i + 1}
              </small>
            </div>

            {/* DRAG HANDLE */}
            {!uploading && (
              <div
                className="absolute inset-0 flex items-center justify-center
                bg-black/0 group-hover:bg-black/10
                opacity-0 group-hover:opacity-100 transition cursor-grab"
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
    onClick={() =>
      deleteSizeImage({
        itemId: Id,           // 🔥 item ID
        sizeId: activeSize._id || null,      // 🔥 size ID (if saved)
        public_id: img.public_id || null,    // 🔥 cloudinary id
        activeIndex,                         // UI index
        imageIndex: i,                       // image index
      })
    }
    className="absolute top-1 right-1 bg-red-500 text-white p-1
    rounded-full opacity-0 group-hover:opacity-100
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
           <p className="text-xs text-gray-600">
      Drag images to reorder. First image is used as cover.
    </p>
    </>
    )}


    {/* Uploading Skeletons */}
    {uploading && activeSize.images.length === 0 && (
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
{activeSize.ImageType === "Paste_Image_Address" && (
  <div className="space-y-4 relative">
    {/* INPUT + ADD */}
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Paste image URL (https://...)"
        value={activeSize._tempImageUrl || ""}
        disabled={activeSize.ImageAddress?.length >= MAX_IMAGES}
        onChange={(e) => {
          const updated = [...formik.values.sizes];
          updated[activeIndex]._tempImageUrl = e.target.value;
          formik.setFieldValue("sizes", updated);
        }}
        className="flex-1 border rounded-md px-3 py-2 text-sm
        focus:ring-green-500 outline-none
        disabled:bg-gray-100 disabled:cursor-not-allowed"
      />

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        disabled={
          !activeSize._tempImageUrl?.trim() ||
          activeSize.ImageAddress?.length >= MAX_IMAGES
        }
        onClick={() => {
          const url = activeSize._tempImageUrl?.trim();
          if (!url) return;

          if (!isProbablyUrl(url)) {
            toast.error("Invalid image URL");
            return;
          }

          const existing = activeSize.ImageAddress || [];

          if (existing.includes(url)) {
            toast.error("Image already added");
            return;
          }

          if (existing.length >= MAX_IMAGES) {
            toast.error(`Maximum ${MAX_IMAGES} images allowed`);
            return;
          }

          const updated = [...formik.values.sizes];
          updated[activeIndex].ImageAddress = [...existing, url];
          updated[activeIndex]._tempImageUrl = "";
          formik.setFieldValue("sizes", updated);
        }}
        className="px-4 py-2 text-sm rounded-sm font-semibold
        bg-green-600 text-white flex items-center gap-1
        hover:bg-green-700 transition
        disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Plus/> Add
      </motion.button>
    </div>

    <p className="text-xs text-gray-500">
      Max {MAX_IMAGES} images. First image is used as product cover.
    </p>

    {/* PREVIEW + DRAG */}
 
     {activeSize?.ImageAddress?.length > 0 && (
      <>
            <Reorder.Group
        axis="x"
        values={activeSize.ImageAddress}
        onReorder={(newOrder) => {
          const updated = [...formik.values.sizes];
          updated[activeIndex].ImageAddress = newOrder;
          formik.setFieldValue("sizes", updated);
        }}
        className="grid grid-cols-3 sm:grid-cols-7 gap-3 my-4"
      >
        {activeSize.ImageAddress.map((url, i) => (
          <Reorder.Item
            key={url}
            value={url}
            whileHover={{ scale: 1.03 }}
            className="group relative rounded-md overflow-hidden
            border border-gray-300 bg-white shadow-sm hover:border-green-600"
          >
            <img
              src={url}
              onError={(e) =>
                (e.currentTarget.src =
                  "https://via.placeholder.com/150?text=Invalid+Image")
              }
              className="w-auto h-24 object-cover mx-auto"
            />

            <div className="absolute -top-1 left-0">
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
                const updated = [...formik.values.sizes];
                updated[activeIndex].ImageAddress =
                  updated[activeIndex].ImageAddress.filter(
                    (_, idx) => idx !== i
                  );
                formik.setFieldValue("sizes", updated);
              }}
              className="absolute top-1 right-1 bg-red-500 text-white
              p-1 rounded-full opacity-0 group-hover:opacity-100
              hover:bg-red-600 transition"
            >
              <X size={14} />
            </button>

            {/* COVER */}
            {i === 0 && (
              <span className="absolute bottom-1 left-1 bg-green-600
              text-white text-[10px] px-2 py-0.5 rounded">
                Cover Image
              </span>
            )}
          </Reorder.Item>
        ))}
      </Reorder.Group>
        <p className="text-xs text-gray-600">
      Drag images to reorder. First image is used as cover.
    </p>
      </>

    )}
  
   
  </div>
)}

</div>



             
                {/* Product Highlight */}
<div className="mt-8">
  <label className="block text-gray-700 font-medium mb-2">
    Product Highlight
  </label>

  <div
    className="
      grid grid-cols-2 gap-3 p-2
      sm:grid-cols-3
      md:grid-cols-4
      lg:grid-cols-5
      xl:grid-cols-6
    "
  >
    {[
      {
        value: "none",
        label: "None",
        icon: "",
        tooltip: "No highlight badge will be shown",
        classes: {
          active: "border-gray-400 bg-gray-100",
          text: "text-gray-700",
          dot: "bg-gray-400",
        },
      },
      {
        value: "limited-time",
        label: "Limited Time",
        icon: "⏳",
        tooltip: "Available only for a short period",
        classes: {
          active: "border-blue-500 bg-blue-50",
          text: "text-blue-700",
          dot: "bg-blue-500",
        },
      },
      {
        value: "limited-stock",
        label: "Limited Stock",
        icon: "📦",
        tooltip: "Hurry! Only a few left in stock",
        classes: {
          active: "border-red-500 bg-red-50",
          text: "text-red-700",
          dot: "bg-red-500",
        },
      },
      {
        value: "new-arrival",
        label: "New Arrival",
        icon: "🆕",
        tooltip: "Recently added to the store",
        classes: {
          active: "border-green-500 bg-green-50",
          text: "text-green-700",
          dot: "bg-green-500",
        },
      },
      {
        value: "best-seller",
        label: "Best Seller",
        icon: "🔥",
        tooltip: "Customer favorite product",
        classes: {
          active: "border-orange-500 bg-orange-50",
          text: "text-orange-700",
          dot: "bg-orange-500",
        },
      },
    ].map((item) => {
      const isSelected = activeSize.productLabel === item.value;

      return (
        <label
          key={item.value}
          className={`
            group relative flex items-center justify-center
            cursor-pointer rounded-md p-2 min-w-[100px]
            border transition-all
            ${
              isSelected
                ? `${item.classes.active} shadow-md`
                : "border-gray-300 bg-white hover:border-gray-400"
            }
            hover:scale-105
          `}
        >
          <input
            type="radio"
            className="absolute opacity-0 w-0 h-0"
            checked={isSelected}
            onChange={() => {
              const updated = [...formik.values.sizes];
              updated[activeIndex].productLabel = item.value;
              formik.setFieldValue("sizes", updated);
            }}
          />

          {/* Badge Content */}
          <div className={`flex items-center gap-1 ${item.classes.text}`}>
            {item.icon && <span className="text-sm">{item.icon}</span>}
            <span className="font-semibold text-xs sm:text-sm truncate">
              {item.label}
            </span>
          </div>

          {/* Tooltip */}
          <span
            className="
              absolute -top-6 left-1/2 -translate-x-1/2
              bg-black text-white text-[0.6rem] rounded-sm px-2 py-1
              whitespace-nowrap z-10
              opacity-0 group-hover:opacity-100
              transition-opacity
            "
          >
            {item.tooltip}
          </span>

          {/* Active Indicator */}
          {isSelected && (
            <span
              className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${item.classes.dot} animate-pulse`}
            />
          )}
        </label>
      );
    })}
  </div>

  <small className="block text-gray-500 mt-2 italic text-sm">
    Pick one highlight (optional). Customers will see this badge on the product card.
  </small>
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

          {/* SIZE AVAILABILITY */}
<div className="py-4 bg-white space-y-4 border-t border-gray-200">
  <div>
    <h3 className="text-sm font-semibold text-gray-800">
      Size Availability
    </h3>
    <p className="text-xs text-gray-500">
      Control whether this size can be ordered by customers
    </p>
  </div>

  <motion.div
    whileTap={{ scale: 0.96 }}
    onClick={() => {
      const updated = [...formik.values.sizes];
      const current = updated[activeIndex];

      if (!current.outOfStock) {
        current._lastStock = current.stock;
        current.stock = 0;
        current.outOfStock = true;
      } else {
        current.stock =
          current._lastStock && current._lastStock > 0
            ? current._lastStock
            : 1;
        current.outOfStock = false;
      }

      formik.setFieldValue("sizes", updated);
    }}
    className={`cursor-pointer flex items-center justify-between px-4 py-3 rounded-sm border transition
      ${
        activeSize.outOfStock
          ? "bg-red-50 border-red-400 text-red-700"
          : "bg-green-50 border-green-400 text-green-700"
      }`}
  >
    <div className="flex items-center gap-3">
      {activeSize.outOfStock ? (
        <PackageX className="w-5 h-5" />
      ) : (
        <PackageCheck className="w-5 h-5" />
      )}

      <div>
        <p className="font-semibold text-sm">
          {activeSize.outOfStock
            ? `Size ${activeSize.size} – Out of Stock`
            : `Size ${activeSize.size} – Available`}
        </p>
        <p className="text-xs opacity-80">
          {activeSize.outOfStock
            ? "Customers cannot order this size"
            : "Customers can order this size"}
        </p>
      </div>
    </div>

    <motion.div
      layout
      className={`w-12 h-6 rounded-full p-1 flex justify-end
        ${activeSize.outOfStock ? "bg-red-500" : "bg-green-500"}`}
    >
      <motion.div className="w-4 h-4 bg-white rounded-full shadow" />
    </motion.div>
  </motion.div>

  <p className="text-[11px] text-gray-400">
    Tip: Stock <b>0</b> automatically disables this size. Turning it back on restores the last quantity.
  </p>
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
      {activeSize.deliveryType === "free"
        ? "Free Delivery"
        : activeSize.deliveryType === "custom"
        ? `₹${activeSize.deliveryCharge || 0}`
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
      const active = activeSize.deliveryType === type.value;

      return (
        <div
          key={type.value}
     
          onClick={() => {
  const typeValue = type.value;

  formik.setFieldValue(
    `sizes[${activeIndex}].deliveryType`,
    typeValue
  );

  // 🔥 HARD RESET LOGIC (IMPORTANT)
  if (typeValue === "free") {
    formik.setFieldValue(
      `sizes[${activeIndex}].deliveryCharge`,
      0
    );
  }

  if (typeValue === "default") {
    formik.setFieldValue(
      `sizes[${activeIndex}].deliveryCharge`,
      0
    );
  }

  if (typeValue === "custom") {
    // optional: preload shop value
    formik.setFieldValue(
      `sizes[${activeIndex}].deliveryCharge`,
      shop[0]?.deliveryPrice || 0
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
    {activeSize.deliveryType === "free" && (
      <span className="text-green-700 font-medium">
        🚚 Free delivery will be shown to customers
      </span>
    )}

    {activeSize.deliveryType === "custom" && (
      <span className="text-gray-700">
        💰 Delivery Charge: ₹{activeSize.deliveryCharge || 0}
      </span>
    )}

    {activeSize.deliveryType === "default" && (
      <>
        {shop[0]?.deliveryType === "custom" ? (
          <span>
            ₹{shop[0]?.deliveryPrice} delivery <br />
            Free above ₹{shop[0]?.freeDeliveryLimit}
          </span>
        ) : shop[0]?.deliveryType === "free" ? (
          <span className="text-green-700">Free delivery</span>
        ) : (
          <span>No delivery configured</span>
        )}
      </>
    )}
  </div>

  {/* CUSTOM INPUT */}
  {activeSize.deliveryType === "custom" && (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">
        Delivery Charge (₹)
      </label>

      <input
        type="number"
        placeholder="e.g. 40"
        value={activeSize.deliveryCharge || ""}
        onChange={(e) => {
          const value = Number(e.target.value);
          if (value < 0) return;

          formik.setFieldValue(
            `sizes[${activeIndex}].deliveryCharge`,
            value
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
      value={activeSize.deliveryNote || ""}
      onChange={(e) =>
        formik.setFieldValue(
          `sizes[${activeIndex}].deliveryNote`,
          e.target.value
        )
      }
      className="border rounded-md p-2 w-full text-sm focus:border-green-400 outline-none"
    />
  </div>

</div>
        </motion.div>
      )}
    </div>
  );
}
