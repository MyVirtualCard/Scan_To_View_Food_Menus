import axios from "axios";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { X, Plus, GripVertical, PlusIcon, Trash, Info, Link2, UploadCloud } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Eye, EyeOff, PackageX, PackageCheck } from "lucide-react";
const MAX_IMAGES = 5;
import { CiSquarePlus } from "react-icons/ci";
import { useRef } from "react";
import { AppContext } from "../../../../../Context/Global_Context";
export default function FootwearFieldsUpdate({ formik ,Id,shop}) {
  let{backendUrl}=useContext(AppContext)
  const variants = formik.values.footwearVariants || [];
const colorSectionRef = useRef(null);
  /* ---------------- HELPERS ---------------- */

  const update = (path, value) => formik.setFieldValue(path, value);

  const emptyColor = {
    colorName: "",
    colorCode: "#000000",
    price: "",
    offerPrice: "",
    discount: 0,
    stock: "",
    gst: 0,
    gstType: "exclusive",
    sku: "",
    barcode: "",
    productLabel: "none",
    ImageType: "Upload_Image",
    ImageAddress: [],
    images: [],
    _tempImageUrl: "",
                       deliveryType: "default",
          deliveryCharge: 0,
          deliveryNote: "",
  };

  /* ---------------- SIZE ---------------- */
const addSize = () => {
  const newSizeIndex = variants.length;

  const newSize = {
    size: "",
    colors: [{ ...emptyColor }],
  };

  formik.setFieldValue("footwearVariants", [...variants, newSize]);

  // ✅ Close everything, open new size cleanly
  setActiveSize(newSizeIndex);
  setActiveColor({ [newSizeIndex]: 0 });
};

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const handleFootwearImageUpload = async (sizeIndex, colorIndex, files) => {
    if (!files?.length) return;

    const variants = [...formik.values.footwearVariants];
    const color = variants[sizeIndex].colors[colorIndex];

    const existing = color.images || [];

    if (existing.length >= MAX_IMAGES) {
      toast.error(`Maximum ${MAX_IMAGES} images allowed`);
      return;
    }

    const remaining = MAX_IMAGES - existing.length;
    const toUpload = Array.from(files).slice(0, remaining);

    setUploading(true);
    setUploadProgress(0);

    const MAX_SIZE = 2 * 1024 * 1024; // 2MB
    const progressMap = new Map();

    const totalBytes = toUpload.reduce((s, f) => s + f.size, 0);

    const uploads = toUpload
      .map((file) => {
        if (file.size > MAX_SIZE) {
          toast.error(`${file.name} exceeds 2MB`);
          return null;
        }

        const formData = new FormData();
        const uploadedAt = Date.now();

        formData.append("file", file);
        formData.append("upload_preset", "zap_dine");

        // 🔥 TEMP footwear folder (important)
        formData.append("folder", "temp/items/footwear");
        formData.append("context", `temp=true|uploadedAt=${uploadedAt}`);
        formData.append("tags", "temp");

        return axios.post(
          "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
          formData,
          {
            onUploadProgress: (e) => {
              progressMap.set(file.name, e.loaded);
              const loaded = [...progressMap.values()].reduce(
                (a, b) => a + b,
                0
              );
              setUploadProgress(Math.round((loaded / totalBytes) * 100));
            },
          }
        );
      })
      .filter(Boolean);

    const results = await Promise.allSettled(uploads);

    const uploaded = results
      .filter((r) => r.status === "fulfilled")
      .map((r) => ({
        url: r.value.data.secure_url,
        public_id: r.value.data.public_id,
      }));

    if (uploaded.length) {
      variants[sizeIndex].colors[colorIndex].images = [
        ...existing,
        ...uploaded,
      ];

      formik.setFieldValue("footwearVariants", variants);
      toast.success("Images uploaded");
    }

    setUploading(false);
    setUploadProgress(100);
  };

  /* ---------------- COLOR ---------------- */
const addColor = (sizeIndex) => {
  const copy = [...variants];
  const colors = copy[sizeIndex].colors;
  const last = colors.at(-1);

  if (last && !last.colorName) {
    toast.error("Finish current color first");
    return;
  }

  colors.push({ ...emptyColor });

  update("footwearVariants", copy);

  setActiveColor((prev) => ({
    ...prev,
    [sizeIndex]: colors.length - 1,
  }));
};


  /* ---------------- IMAGE REMOVE ---------------- */
  const isProbablyUrl = (value) => {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  };
  const getColorError = (i, j, field) =>
    formik.touched.footwearVariants?.[i]?.colors?.[j]?.[field] &&
    formik.errors.footwearVariants?.[i]?.colors?.[j]?.[field];
useEffect(() => {
  if (!formik.values.footwearVariants?.length) {
    addSize(); // auto-create first size
    formik.setFieldValue("activeFootwearSize", 0);
  }
}, []);

const [activeSize, setActiveSize] = useState(null);
useEffect(() => {
  const variants = formik.values.footwearVariants;
  if (!variants?.length) return;

  if (activeSize === null) {
    setActiveSize(0);
    setActiveColor({ 0: 0 });
  }
}, [formik.values.footwearVariants]);
useEffect(() => {
  const variants = formik.values.footwearVariants;
  if (!variants?.length) return;

  const normalized = variants.map(v => ({
    ...v,
    size:
      typeof v.size === "string"
        ? Number(v.size)
        : typeof v.size === "object"
        ? Number(v.size.value)
        : v.size,
  }));

  // only update if normalization changed something
  const changed = normalized.some(
    (v, i) => v.size !== variants[i].size
  );

  if (changed) {
    formik.setFieldValue("footwearVariants", normalized);
  }
}, []);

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

const [activeColor, setActiveColor] = useState({});
//Second UI
const renderPriceStockSKU = (i, j, c) => (
  <>
    {/* PRICE / STOCK */}
    <div className="grid grid-cols-3 gap-4">
      {[
        { key: "price", label: "Price (₹)", icon: "💰" },
        { key: "offerPrice", label: "Offer Price (₹)", icon: "🏷️" },
        { key: "stock", label: "Stock", icon: "📦" },
      ].map(({ key, label, icon }) => (
        <div key={key}>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            {icon} {label}
          </label>

          <input
            type="number"
            value={c[key]}
            onChange={(e) =>
              update(
                `footwearVariants[${i}].colors[${j}].${key}`,
                e.target.value
              )
            }
            className={`w-full border rounded-md px-3 py-2 text-sm outline-none
              ${
                getColorError(i, j, key)
                  ? "border-red-400 focus:ring-red-200"
                  : "border-gray-300 focus:ring-blue-200"
              }`}
          />

          {getColorError(i, j, key) && (
            <p className="text-xs text-red-500 mt-1">
              {formik.errors.footwearVariants[i].colors[j][key]}
            </p>
          )}
        </div>
      ))}
    </div>

    {/* SKU */}
    <div className="mt-3">
      <label className="block text-xs font-medium text-gray-700 mb-1">
        🔖 SKU
      </label>
      <input
        value={c.sku}
        onChange={(e) =>
          update(
            `footwearVariants[${i}].colors[${j}].sku`,
            e.target.value.toUpperCase()
          )
        }
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-blue-200"
      />
    </div>
  </>
);
const [showColorPicker, setShowColorPicker] = useState(null);

//First UI
const renderColorEditor = (i, j, c) => (
  <div className="border border-gray-200 rounded-md bg-gray-50 p-4 space-y-4">

    {/* COLOR NAME */}
    <div>
      <label className="text-xs font-semibold text-gray-600 mb-1 block">
        Color name
      </label>
      <input
        value={c.colorName}
        onChange={(e) =>
          update(
            `footwearVariants[${i}].colors[${j}].colorName`,
            e.target.value
          )
        }
        placeholder="e.g. Navy Blue"
        className={`w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none
              ${
                getColorError(i, j)
                  ? "border-red-400 focus:ring-red-200"
                  : "border-gray-300 focus:ring-blue-200"
              }`}
      />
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
                `footwearVariants[${i}].colors[${j}].colorName`,
                color.name
              );
              update(
                `footwearVariants[${i}].colors[${j}].colorCode`,
                color.code
              );
            }}
            className="w-7 h-7 rounded-full border shadow-sm"
            style={{ backgroundColor: color.code }}
          />
        ))}

        {/* CUSTOM COLOR (UPDATE, NOT ADD) */}
        <motion.button
  type="button"
  whileTap={{ scale: 0.9 }}
  onClick={() =>
    setShowColorPicker({ sizeIndex: i, colorIndex: j })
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
  {/* 🔥 PRICE / STOCK / SKU */}
    {renderPriceStockSKU(i, j, c)}

{/* 🖼️ COLOR IMAGES */}
<div>
  <label className="block text-sm font-semibold text-gray-800 mb-2">
    🖼️ Images for {c.colorName || "This Color"}
  </label>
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
    const updated = formik.values.footwearVariants.map((fv, fi) =>
      fi === i
        ? {
            ...fv,
            colors: fv.colors.map((c, ci) =>
              ci === j ? { ...c, ImageType: "Upload_Image" } : c
            ),
          }
        : fv
    );

    formik.setFieldValue("footwearVariants", updated);
  }}
  className={`border rounded-md p-4 text-left transition-all ${
    c.ImageType === "Upload_Image"
      ? "border-indigo-500 bg-indigo-50 shadow-sm"
      : "border-gray-300 bg-white hover:bg-gray-50"
  }`}
>
  <div className="flex items-start gap-3">
    <UploadCloud
      size={22}
      className={
        c.ImageType === "Upload_Image"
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
    const updated = formik.values.footwearVariants.map((fv, fi) =>
      fi === i
        ? {
            ...fv,
            colors: fv.colors.map((c, ci) =>
              ci === j
                ? { ...c, ImageType: "Paste_Image_Address" }
                : c
            ),
          }
        : fv
    );

    formik.setFieldValue("footwearVariants", updated);
  }}
  className={`border rounded-md p-4 text-left transition-all ${
    c.ImageType === "Paste_Image_Address"
      ? "border-indigo-500 bg-indigo-50 shadow-sm"
      : "border-gray-300 bg-white hover:bg-gray-50"
  }`}
>
  <div className="flex items-start gap-3">
    <Link2
      size={22}
      className={
        c.ImageType === "Paste_Image_Address"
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

  
  {/* ---------- UPLOAD MODE ---------- */}
{c.ImageType === "Upload_Image" && (
  <div className="space-y-4">
    {/* Upload Zone */}
    {c.images?.length < MAX_IMAGES && (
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
              handleFootwearImageUpload(i, j, e.target.files)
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
              Upload up to <strong>5 images</strong>. First image becomes the
              <strong> cover photo</strong>.
            </p>
          </div>
      </>
    )}

    {/* Preview Grid */}
    {c.images?.length > 0 && (
      <>
      <Reorder.Group
        axis="x"
        values={c.images}
        onReorder={(newOrder) =>
          update(
            `footwearVariants[${i}].colors[${j}].images`,
            newOrder
          )
        }
        className="grid grid-cols-3 sm:grid-cols-7 gap-3 my-4"
      >
        {c.images.map((img, imgIndex) => (
          <Reorder.Item
            key={img.public_id || img.url}
            value={img}
            whileHover={{ scale: 1.02 }}
            className="group relative rounded-md overflow-hidden
              border border-gray-300 bg-white shadow-sm
              hover:border-green-800"
          >
            {/* IMAGE */}
            <img
              src={img.url}
              className="w-auto h-24 object-cover mx-auto"
            />

            {/* INDEX */}
            <span className="absolute top-0 left-0 bg-white/80
              text-[10px] px-1.5 py-0.5 font-bold">
              #{imgIndex + 1}
            </span>

            {/* DRAG */}
            {!uploading && (
              <div className="absolute inset-0 flex items-center justify-center
                bg-black/0 group-hover:bg-black/10
                opacity-0 group-hover:opacity-100 transition cursor-grab">
                <div className="bg-blue-500 text-white p-1 rounded-sm">
                  <GripVertical size={16} />
                </div>
              </div>
            )}

            {/* REMOVE */}
            {!uploading && (
          <button
  type="button"
  onClick={() => deleteFootwearImage(i, j, img)}
  className="absolute top-1 right-1 bg-red-500 text-white
    p-1 rounded-full opacity-0 group-hover:opacity-100
    hover:bg-red-600 transition"
>
  <X size={14} />
</button>

            )}

            {/* COVER */}
            {imgIndex === 0 && (
              <span className="absolute bottom-0 left-0 bg-green-600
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

    {/* Skeletons */}
    {uploading && c.images?.length ==0 && (
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {[1, 2, 3].map((_, i) => (
          <div
            key={i}
            className="h-24 rounded-sm bg-gray-200 animate-pulse"
          />
        ))}
      </div>
    )}
  </div>
)}




 {/* ================= PASTE MODE ================= */}
{c.ImageType === "Paste_Image_Address" && (
  <div className="space-y-4">
    {/* INPUT + ADD */}
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Paste image URL (https://...)"
        value={c._tempImageUrl || ""}
        onChange={(e) =>
          update(
            `footwearVariants[${i}].colors[${j}]._tempImageUrl`,
            e.target.value
          )
        }
        disabled={c.ImageAddress?.length >= MAX_IMAGES}
        className="flex-1 border border-gray-400 rounded-md px-3 py-2 text-sm
                   focus:ring-green-500 outline-none
                   disabled:bg-gray-100 disabled:cursor-not-allowed"
      />

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        disabled={
          !c._tempImageUrl?.trim() ||
          c.ImageAddress?.length >= MAX_IMAGES
        }
        onClick={() => {
          const url = c._tempImageUrl?.trim();
          if (!url) return;

          if (!isProbablyUrl(url)) {
            toast.error("Invalid image URL");
            return;
          }

          const existing = c.ImageAddress || [];

          if (existing.includes(url)) {
            toast.error("Image already added");
            return;
          }

          if (existing.length >= MAX_IMAGES) {
            toast.error(`Maximum ${MAX_IMAGES} images allowed`);
            return;
          }

          update(
            `footwearVariants[${i}].colors[${j}].ImageAddress`,
            [...existing, url]
          );

          update(
            `footwearVariants[${i}].colors[${j}]._tempImageUrl`,
            ""
          );
        }}
        className="px-4 py-2 rounded-sm font-semibold text-sm
                   bg-green-600 text-white flex items-center gap-2
                   hover:bg-green-700 transition
                   disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <CiSquarePlus className="text-lg" />
        Add
      </motion.button>
    </div>

    <p className="text-xs text-gray-500">
      Max {MAX_IMAGES} images. First image is used as product cover.
    </p>

    {/* IMAGE PREVIEW + DRAG */}
    <AnimatePresence>
      {c.ImageAddress?.length > 0 && (
        <>
        <Reorder.Group
          axis="x"
          values={c.ImageAddress}
          onReorder={(newOrder) =>
            update(
              `footwearVariants[${i}].colors[${j}].ImageAddress`,
              newOrder
            )
          }
          className="grid grid-cols-3 sm:grid-cols-7 gap-4"
        >
          {c.ImageAddress.map((url, imgIndex) => (
            <Reorder.Item
              key={url}
              value={url}
              whileHover={{ scale: 1.03 }}
              className="relative group rounded-md overflow-hidden
                         border border-gray-300 bg-white shadow-sm
                         hover:border-green-500"
            >
              {/* IMAGE */}
              <img
                src={url}
                onError={(e) =>
                  (e.currentTarget.src = "/placeholder.png")
                }
                className="w-auto h-24 object-cover mx-auto"
              />

              {/* COUNT */}
              <div className="absolute -top-1 left-0">
                <small className="text-[0.7rem] text-gray-700 p-1 font-bold">
                  #{imgIndex + 1}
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
                  const updated = c.ImageAddress.filter(
                    (_, idx) => idx !== imgIndex
                  );
                  update(
                    `footwearVariants[${i}].colors[${j}].ImageAddress`,
                    updated
                  );
                }}
                className="absolute top-1 right-1 bg-red-500 text-white
                           p-1 rounded-full opacity-0
                           group-hover:opacity-100
                           hover:bg-red-600 transition"
              >
                <X size={14} />
              </button>

              {/* COVER BADGE */}
              {imgIndex === 0 && (
                <span className="absolute bottom-0 left-0
                                 bg-green-600 text-white
                                 text-[10px] px-2 py-0.5 rounded-sm">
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
    </AnimatePresence>

    {/* REQUIRED WARNING */}
    {c.ImageAddress?.length === 0 && (
      <p className="text-xs text-red-500 font-semibold">
        ⚠ At least one image is required
      </p>
    )}
  </div>
)}
</div>

          {/* PRODUCT HIGHLIGHT */}
<div className="mt-6">
  <label className="block text-gray-700 font-medium mb-2 text-sm">
    Product Highlight
  </label>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
    {[
      {
        value: "none",
        label: "None",
        icon: "🚫",
        tooltip: "Remove any highlight badge",
        active: "border-gray-400 bg-gray-100",
        text: "text-gray-700",
      },
      {
        value: "limited-time",
        label: "Limited Time",
        icon: "⏳",
        tooltip: "Available only for a short period",
        active: "border-blue-500 bg-blue-50",
        text: "text-blue-700",
      },
      {
        value: "limited-stock",
        label: "Limited Stock",
        icon: "📦",
        tooltip: "Hurry! Only a few left",
        active: "border-red-500 bg-red-50",
        text: "text-red-700",
      },
      {
        value: "new-arrival",
        label: "New Arrival",
        icon: "🆕",
        tooltip: "Recently added product",
        active: "border-green-500 bg-green-50",
        text: "text-green-700",
      },
      {
        value: "best-seller",
        label: "Best Seller",
        icon: "🔥",
        tooltip: "Top selling product",
        active: "border-orange-500 bg-orange-50",
        text: "text-orange-700",
      },
    ].map((item) => {
      const isSelected = c.productLabel === item.value;

      return (
        <button
          key={item.value}
          type="button"
          title={item.tooltip}
          onClick={() =>
            update(
              `footwearVariants[${i}].colors[${j}].productLabel`,
              item.value
            )
          }
          className={`
            relative flex items-center justify-center gap-1
            rounded-md px-3 py-2 min-w-[90px]
            border transition-all duration-200
            ${
              isSelected
                ? `${item.active} shadow-sm`
                : "border-gray-300 bg-white hover:border-gray-400"
            }
            hover:scale-[1.03]
          `}
        >
          <span className="text-sm">{item.icon}</span>
          <span className={`font-semibold text-xs ${item.text}`}>
            {item.label}
          </span>

          {isSelected && (
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-current animate-pulse" />
          )}
        </button>
      );
    })}
  </div>

  <p className="mt-2 text-xs text-gray-500 italic">
    Only one highlight can be active per color.
  </p>
</div>


  </div>
);
  const isVariantInvalid = (variant) => {
    return (
      !variant.price ||
      !variant.stock ||
      (variant.ImageType === "Upload_Image"
        ? !variant.images?.length
        : !variant.ImageAddress?.length)
    );
  };
const deleteFootwearImage = async (sizeIndex, colorIndex, img) => {
  try {
    const color =
      formik.values.footwearVariants?.[sizeIndex]?.colors?.[colorIndex];

    if (!color) {
      toast.error("Invalid color reference");
      return;
    }

    // 🚫 BLOCK LAST IMAGE DELETION
    if ((color.images?.length || 0) <= 1) {
      toast.error("At least one image is required!");
      return;
    }

    if (!img?.public_id) {
      toast.error("Invalid image");
      return;
    }

    const sizeId = formik.values.footwearVariants[sizeIndex]._id;
    const colorId = color._id;

    if (!sizeId || !colorId) {
      toast.error("Missing size or color reference");
      return;
    }

    const toastId = toast.loading("Deleting image...");

    await axios.delete(
      `${backendUrl}/api/item/deleteImage/${Id}/footwear/color-image`,
      {
        data: {
          sizeId,
          colorId,
          public_id: img.public_id,
        },
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    toast.dismiss(toastId);
    toast.success("Image deleted");

    // ✅ Update UI AFTER backend success
    const updated = [...formik.values.footwearVariants];
    updated[sizeIndex].colors[colorIndex].images =
      updated[sizeIndex].colors[colorIndex].images.filter(
        (i) => i.public_id !== img.public_id
      );

    formik.setFieldValue("footwearVariants", updated);
  } catch (err) {
    console.error(err);
    toast.error(
      err?.response?.data?.message || "Failed to delete image"
    );
  }
};
const handleRemoveFootwearSize = async (index, sizeId) => {
  const variants = formik.values.footwearVariants || [];
  const sizesCount = variants.length;

  // 🟢 CASE 1: More than one size → local remove
  if (sizesCount > 1) {
    const updated = [...variants];
    updated.splice(index, 1);

    formik.setFieldValue("footwearVariants", updated);

    const current = activeSize;

    if (current === index) {
      setActiveSize(null);
      setActiveColor({});
    } else if (current > index) {
      setActiveSize(current - 1);
    }

    toast.success("Size removed...");
    return;
  }

  // 🔴 CASE 2: Last size → backend delete required
  const toastId = toast.loading("Deleting size...");

  try {
    await axios.delete(
      `${backendUrl}/api/item/footwear/${Id}/size`,
      {
        data: { sizeId },
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    // ✅ Backend success → clear UI
    formik.setFieldValue("footwearVariants", []);
    setActiveSize(null);
    setActiveColor({});

    toast.dismiss(toastId);
    toast.success("Size deleted..");
  } catch (err) {
    console.error(err);
    toast.dismiss(toastId);
    toast.error(
      err?.response?.data?.message || "Failed to delete size"
    );
  }
};
const confirmDeleteFootwearSize = (index, sizeId, sizeLabel) => {
  toast(
    (t) => (
      <div className="relative  flex items-center justify-center h-screen bg-transparent w-full">
        <div className="w-[90vw] max-w-sm rounded-md bg-white p-4 shadow-xl border border-gray-300">
          <p className="text-sm font-semibold text-gray-800">
            Delete size <span className="text-red-600">{sizeLabel}</span> permanently?
          </p>

          <p className="mt-1 text-xs text-gray-500">
            All colors and images under this size will be permanently deleted.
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
                handleRemoveFootwearSize(index, sizeId);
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
const handleDeleteFootwearColor = async (sizeIndex, colorIndex) => {
  const variants = formik.values.footwearVariants;
  const size = variants[sizeIndex];
  const color = size.colors[colorIndex];

  // 🚫 Block deleting last color
  if (size.colors.length <= 1) {
    toast.error("At least one color is required");
    return;
  }

  const toastId = toast.loading("Deleting color...");

  try {
    await axios.delete(
      `${backendUrl}/api/item/footwear/${Id}/size/color`,
      {
        data: {
          sizeId: size._id,
          colorId: color._id,
        },
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    // ✅ Update UI after backend success
    const updated = [...variants];
    updated[sizeIndex].colors.splice(colorIndex, 1);

    formik.setFieldValue("footwearVariants", updated);

    // Reset active editor safely
    setActiveColor(prev => ({
      ...prev,
      [sizeIndex]: null,
    }));

    toast.dismiss(toastId);
    toast.success("Color deleted");
  } catch (err) {
    console.error(err);
    toast.dismiss(toastId);
    toast.error(
      err?.response?.data?.message || "Failed to delete color"
    );
  }
};

  /* ---------------- UI ---------------- */

  return (
    <div className="mt-6 space-y-6">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="
    flex flex-col sm:flex-row sm:items-center sm:justify-between
    gap-4
    bg-gradient-to-r from-slate-50 to-white
    border border-gray-200
    rounded-xl
    px-0 py-0
  "
      >
        {/* LEFT */}
        <div className="flex items-start gap-3">
          <div
            className="
        w-10 h-10 rounded-lg
        bg-blue-100 text-blue-600
        flex items-center justify-center
        text-lg
      "
          >
            👟
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Footwear Variants
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Manage sizes, colors, pricing, stock and images
            </p>
          </div>
        </div>

        {/* RIGHT */}
        {variants.length > 0 && (
  <motion.button
    type="button"
    onClick={addSize}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="flex items-center gap-2
      bg-gradient-to-r from-purple-500 to-indigo-500
      hover:bg-gradient-to-l
      text-white px-4 py-2 rounded-sm
      text-sm shadow-md"
  >
    <Plus size={16} />
    Add Size
  </motion.button>
)}

      </motion.div>

      {/* NOTE */}
      <div className="text-xs text-gray-600 bg-blue-50 border border-blue-200 rounded-sm p-3">
        <b>Note:</b> Footwear works as <b>Size → Color</b>. Each color has its
        own stock, images, SKU and highlight badge.
      </div>
{variants.length === 0 && (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="border border-dashed border-gray-300 rounded-lg p-6 text-center"
  >
    <p className="text-sm text-orange-400 mb-3">
      No sizes added yet!
    </p>
    <button
      type="button"
      onClick={addSize}
      className="flex items-center gap-2 from-purple-500 to-indigo-500 bg-gradient-to-r hover:bg-gradient-to-l text-white px-4 py-2 rounded-sm text-sm shadow-md mx-auto"
    >
    <PlusIcon/> Add First Size
    </button>
  </motion.div>
)}

      <AnimatePresence>
        {variants.map((sizeBlock, i) => {
          
  const activeIndex = i;

  const colorIndex = activeColor?.[activeIndex] ?? 0;

  const activeColorData =
    formik.values.footwearVariants?.[activeIndex]?.colors?.[colorIndex];
          const usedSizes = variants
  .map((v, idx) => (idx !== i ? v.size : null))
  .filter(Boolean);
const ALL_SIZES = [5, 6, 7, 8, 9, 10, 11];
          return(
   <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-white rounded-lg border border-gray-300 p-4 space-y-4"
          >

{/* Select Size Row */}
<motion.div
  layout
  initial={{ opacity: 0, y: -6 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.25, ease: "easeOut" }}
  className="flex relative justify-between items-center gap-4
           
           py-2"
>
  {/* LEFT */}
<div className="flex flex-col gap-4">
  <span className="text-md font-semibold text-gray-700 flex items-center gap-2">
    {!sizeBlock.size ? `👟 Select Size` : `👟 Selected Size - ${sizeBlock.size}`}
    

    {/* TOOLTIP */}
    <span className="relative group cursor-pointer text-gray-400">
      ⓘ
      <span
        className="absolute z-20 hidden group-hover:block
                   w-44 text-[11px] leading-tight
                   bg-black text-white p-2 rounded
                   -top-2 left-5"
      >
        UK sizing standard. Check size chart if unsure.
      </span>
    </span>
  </span>

  <div className="grid grid-cols-4 sm:grid-cols-10 gap-5">
    {ALL_SIZES.map((s) => {
      const isUsed = usedSizes.includes(s) && sizeBlock.size !== s;
      const isActive = sizeBlock.size === s;

      const badge =
        s === 8 ? "🔥 Popular" : s === 9 ? "⚡ Fast" : null;

      return (
        <motion.button
          key={s}
          type="button"
          disabled={isUsed}
          whileTap={{ scale: 0.9 }}
          whileHover={!isUsed ? { scale: 1.05 } : {}}
          animate={
            isActive
              ? { scale: [1, 1.08, 1] }
              : { scale: 1 }
          }
          transition={{ duration: 0.25 }}
   onClick={() => {
  update(`footwearVariants[${i}].size`, s);
  setActiveSize(i);
  setActiveColor({ [i]: 0 });

  setTimeout(() => {
    colorSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 150);
}}


          className={`
            h-16 w-16 rounded-md flex flex-col items-center justify-center
            text-xs font-semibold transition relative
            ${
              isActive
                ? "bg-blue-600 text-white shadow-md"
                : isUsed
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-white border border-gray-300 hover:border-blue-500"
            }
            
          `}
        >
          <span className="text-sm leading-none">{s}</span>
          <span className="text-[10px] opacity-80">UK</span>

          {badge && !isUsed && (
            <span
              className={`
                absolute -top-1 -right-1
                text-[9px] px-1.5 py-[1px] rounded
                ${
                  isActive
                    ? "bg-white text-blue-600"
                    : "bg-blue-600 text-white"
                }
              `}
            >
              {badge}
            </span>
          )}
        </motion.button>
      );
    })}
  </div>

  {getColorError(i) && (
    <p className="text-xs text-red-500 mt-1">
      Please select a size
    </p>
  )}
</div>


{/* Right */}
<motion.button
  type="button"
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
  onClick={() =>
    confirmDeleteFootwearSize(
      i,                 // index
      sizeBlock._id,     // sizeId (CRITICAL)
      sizeBlock.size     // label (UI only)
    )
  }
  className="text-red-500 absolute -right-1 -top-1
             bg-red-100 hover:bg-red-500 hover:text-white
             p-2 rounded-full transition"
  title="Remove size"
>
  <X size={16} />
</motion.button>


</motion.div>


            {/* ERROR TEXT */}
            {getColorError(i) && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-red-500 mt-1 ml-1"
              >
                Size is required!
              </motion.p>
            )}


<div ref={colorSectionRef}>

  {/* Size Selection Note */}
  {!sizeBlock.size && (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-3 p-3 rounded-md bg-yellow-50 border border-yellow-200
                 text-xs text-yellow-800"
    >
      ⚠️ Please select a size to unlock color options
    </motion.div>
  )}


  <div className={sizeBlock.size ? "" : "opacity-40 pointer-events-none"}>
  {sizeBlock.colors.map((c, j) => {
    const isOpen = activeColor?.[i] === j;
    const invalid = isVariantInvalid(c);

    return (
<motion.div
  className={`rounded-md border transition mb-4
    ${isOpen ? "shadow-md" : "border-gray-300"}
  `}
  style={
    isOpen
      ? { borderColor: c.colorCode || "#9ca3af" } // gray-400 fallback
      : {}
  }
>

        {/* ================= HEADER ================= */}
        <div className="flex items-center justify-between p-3 ">
          {/* LEFT: COLOR */}
          <div className="flex items-center gap-3">
            <span
              className="w-7 h-7 rounded-full border border-gray-300"
              style={{ backgroundColor: c.colorCode }}
            />
          </div>

          {/* CENTER: CONTEXT */}
          <div className="flex-1 px-3">
            <p className="text-sm font-semibold text-gray-800">
              {formik.values.itemName || "Product"} — Size {sizeBlock.size}
            </p>
            <p className="text-xs text-gray-500">
              {c.colorName || "Unnamed Color"} • Stock {c.stock || 0} • ₹
              {c.price || 0}
            </p>
          </div>

          {/* RIGHT: STATUS + ACTION */}
          <div className="flex items-center gap-4">
            {/* INVALID BADGE */}
            {invalid && !isOpen && (
              <span className="text-[10px] px-2 py-0.5 rounded-sm bg-red-100 text-red-700">
                Incomplete
              </span>
            )}

            {/* EDIT / DONE */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() =>
                setActiveColor((prev) => ({
                  ...prev,
                  [i]: prev?.[i] === j ? null : j,
                }))
              }
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition
                ${
                  isOpen
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-600 text-white hover:bg-gray-700"
                }
              `}
            >
              {isOpen ?  `🔽 Editing` : "✏️ Edit"}
            </motion.button>
                  
          </div>
        </div>

        {/* ================= EDIT PANEL ================= */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="relative p-0 space-y-4 border-t border-gray-300"
            >
<AnimatePresence>
  {showColorPicker && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center
                 bg-black/20"
      onClick={() => setShowColorPicker(null)}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-lg p-5 w-72 space-y-4"
      >
        <h3 className="text-sm font-semibold text-gray-800">
          Choose Color
        </h3>

        {/* ACTUAL COLOR PICKER */}
        <input
          type="color"
          value={
            formik.values.footwearVariants[
              showColorPicker.sizeIndex
            ].colors[showColorPicker.colorIndex].colorCode
          }
          onChange={(e) => {
            const { sizeIndex, colorIndex } = showColorPicker;

            update(
              `footwearVariants[${sizeIndex}].colors[${colorIndex}].colorCode`,
              e.target.value
            );

            const colorNamePath =
              `footwearVariants[${sizeIndex}].colors[${colorIndex}].colorName`;

            const currentName =
              formik.values.footwearVariants[sizeIndex].colors[colorIndex]
                .colorName;

            if (!currentName) {
              update(colorNamePath, "Custom Color");
            }
          }}
          className="w-full h-12 cursor-pointer rounded-lg"
        />

        {/* ACTIONS */}
        <div className="flex justify-end gap-5 pt-2">
          <button
          type="button"
            onClick={() => setShowColorPicker(null)}
            className="px-3 py-1.5 text-xs rounded-md border
                       hover:bg-gray-50 border-gray-300"
          >
            Cancel
          </button>

          <button
          type="button"
            onClick={() => setShowColorPicker(null)}
            className="px-3 py-1.5 text-xs rounded-md
                       bg-blue-600 text-white hover:bg-blue-700"
          >
            Done
          </button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

              {/* COLOR EDITOR */}
              {renderColorEditor(i, j, c)}

                  {/* FOOTWEAR SIZE AVAILABILITY */}
<div className=" p-4 bg-white space-y-3 border-t border-gray-200">
  <div>
    <h3 className="text-sm font-semibold text-gray-800">
      Size Availability
    </h3>
    <p className="text-xs text-gray-500">
      This size is available if at least one color has stock
    </p>
  </div>

  {(() => {
    const colors = sizeBlock.colors ?? [];

    // normalize stock once
    const normalizedColors = colors.map((c) => ({
      ...c,
      stock: Number(c.stock) || 0,
    }));

    const allOutOfStock =
      normalizedColors.length === 0 ||
      normalizedColors.every((c) => c.stock <= 0);

    const toggleAvailability = () => {
      const updated = [...formik.values.footwearVariants];

      updated[i].colors = normalizedColors.map((c) => {
        // TURN OFF → store last valid stock
        if (!allOutOfStock) {
          return {
            ...c,
            _lastStock: c.stock > 0 ? c.stock : c._lastStock ?? 1,
            stock: 0,
          };
        }

        // TURN ON → restore safely
        return {
          ...c,
          stock:
            typeof c._lastStock === "number" && c._lastStock > 0
              ? c._lastStock
              : 1,
        };
      });

      formik.setFieldValue("footwearVariants", updated);
    };

    return (
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={toggleAvailability}
        className={`
          w-full flex items-center justify-between
          px-4 py-3 rounded-sm border transition
          ${
            allOutOfStock
              ? "bg-red-50 border-red-400 text-red-700"
              : "bg-green-50 border-green-400 text-green-700"
          }
        `}
      >
        <div className="flex items-center gap-3">
          {allOutOfStock ? (
            <PackageX className="w-5 h-5" />
          ) : (
            <PackageCheck className="w-5 h-5" />
          )}

          <div className="text-left">
            <p className="font-semibold text-sm">
              Size {sizeBlock.size} –{" "}
              {allOutOfStock ? "Unavailable" : "Available"}
            </p>
            <p className="text-xs opacity-80">
              {allOutOfStock
                ? "All colors are out of stock"
                : "At least one color is in stock"}
            </p>
          </div>
        </div>

        {/* TOGGLE */}
        <div
          className={`
            w-12 h-6 rounded-full p-1 flex
            transition-colors
            ${allOutOfStock ? "bg-red-500" : "bg-green-500"}
          `}
        >
          <div
            className={`
              w-4 h-4 bg-white rounded-full shadow
              transition-all
              ${allOutOfStock ? "ml-auto" : ""}
            `}
          />
        </div>
      </motion.button>
    );
  })()}

  <p className="text-[11px] text-gray-400 leading-snug">
    Tip: Size availability is derived from color stock.
    Turning it off sets all color stock to 0.
  </p>
</div>
 
<div className="p-3 bg-white space-y-4 border-t border-gray-200">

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
      {activeColorData.deliveryType === "free"
        ? "Free Delivery"
        : activeColorData.deliveryType === "custom"
        ? `₹${activeColorData.deliveryCharge || 0}`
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
    const active = activeColorData?.deliveryType === type.value;

    return (
      <div
        key={type.value}
        onClick={() => {
          const typeValue = type.value;

          const basePath = `footwearVariants[${i}].colors[${colorIndex}]`;

          // ✅ SET TYPE
          formik.setFieldValue(`${basePath}.deliveryType`, typeValue);

          // 🔥 RESET LOGIC (FIXED)
          if (typeValue === "free" || typeValue === "default") {
            formik.setFieldValue(`${basePath}.deliveryCharge`, 0);
          }

          if (typeValue === "custom") {
            formik.setFieldValue(
              `${basePath}.deliveryCharge`,
              shop?.[0]?.deliveryPrice || 0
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
    {activeColorData.deliveryType === "free" && (
      <span className="text-green-700 font-medium">
        🚚 Free delivery will be shown to customers
      </span>
    )}

    {activeColorData.deliveryType === "custom" && (
      <span className="text-gray-700">
        💰 Delivery Charge: ₹{activeColorData.deliveryCharge || 0}
      </span>
    )}

    {activeColorData.deliveryType === "default" && (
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
  {activeColorData.deliveryType === "custom" && (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">
        Delivery Charge (₹)
      </label>

      <input
        type="number"
        placeholder="e.g. 40"
        value={activeColorData.deliveryCharge || ""}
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
      value={activeColorData.deliveryNote || ""}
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
              {/* DELETE — ONLY IN EDIT MODE */}
         
              <motion.button
  type="button"
  className="text-red-600 text-xs  p-2 mx-auto place-items-center justify-center flex border border-red-300 my-4 w-50 hover:scale-102 transition-all hover:border-red-500 rounded-sm"
  onClick={() =>
    toast(
      (t) => (
        <div className="bg-white border border-gray-300 rounded-md p-4 shadow-lg max-w-sm">
          <p className="text-sm font-semibold text-gray-800">
            Delete this {c.colorName || ''} color permanently?
          </p>

          <p className="mt-1 text-xs text-gray-500">
            All images under this color will be permanently deleted.
            This action cannot be undone.
          </p>

          <div className="mt-4 flex justify-end gap-2">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-3 py-1.5 text-xs rounded bg-gray-100"
            >
              Cancel
            </button>

            <button
              onClick={() => {
                toast.dismiss(t.id);
                handleDeleteFootwearColor(i, j);
              }}
              className="px-3 py-1.5 text-xs rounded bg-red-600 text-white"
            >
              Delete
            </button>
          </div>
        </div>
      ),
      { duration: Infinity }
    )
  }
>
      🗑️ Delete this  {c.colorName || ''} color
</motion.button>

            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  })}

  {/* ADD COLOR */}
  <button
    type="button"
    onClick={() => addColor(i)}
    className="text-sm text-blue-600 hover:underline mt-4"
  >
    ➕ Add another color
  </button>
</div>

</div>

          </motion.div>

          )
       
})}
      </AnimatePresence>
      
    </div>
  );
}
