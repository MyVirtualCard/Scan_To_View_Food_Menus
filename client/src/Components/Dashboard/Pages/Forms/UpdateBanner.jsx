

import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { AppContext } from "../../../../../Context/Global_Context";
import { Reorder, motion } from "framer-motion";
import { GripVertical, Trash2, ImagePlus } from "lucide-react";

const MAX_BANNERS = 5;

export default function UpdateBanner({ formik }) {
  let{backendUrl}=useContext(AppContext)
  const [uploadingFiles, setUploadingFiles] = useState([]);
  const [progressMap, setProgressMap] = useState({});
  const [deletingIndex, setDeletingIndex] = useState(null);
  const bannerList = formik.values.banner || [];
  
  const totalBanners = bannerList.length + uploadingFiles.length;
// const handleFiles = async (event) => {
//   const files = Array.from(event.target.files);
//   if (!files.length) return;

//   if (files.length + bannerList.length > MAX_BANNERS) {
//     toast.error(`Max ${MAX_BANNERS} banners allowed`);
//     return;
//   }

//   let uploaded = [...bannerList];
//   let successCount = 0;
//   let failCount = 0;

//   for (const file of files) {
//     if (file.size > 5 * 1024 * 1024) {
//       toast.error(`${file.name} exceeds 5MB`);
//       failCount++;
//       continue;
//     }

//     setUploadingFiles((p) => [...p, file]);
//     setProgressMap((p) => ({ ...p, [file.name]: 0 }));
// const shopTempId = formik.values?._id || "draft";
//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("upload_preset", "zap_dine");
// formData.append("folder", `temp/banners/${shopTempId}`);
// formData.append("tags", "temp");
//     try {
//       const res = await axios.post(
//         "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
//         formData,
//         {
//           onUploadProgress: (e) => {
//             const percent = Math.round((e.loaded * 100) / e.total);
//             setProgressMap((p) => ({ ...p, [file.name]: percent }));
//           },
//         }
//       );

//       uploaded.push({
//         url: res.data.secure_url,
//         public_id: res.data.public_id, // temp/...
//         size: file.size,
//         _temp: true,
//       });

//       successCount++;
//       formik.setFieldValue("banner", uploaded, false);
//     } catch (err) {
//       console.error(err);
//       failCount++;
//     } finally {
//       setUploadingFiles((p) => p.filter((f) => f.name !== file.name));
//       setProgressMap((p) => {
//         const copy = { ...p };
//         delete copy[file.name];
//         return copy;
//       });
//     }
//   }

//   if (successCount && !failCount) {
//     toast.success(`${successCount} banner(s) uploaded`);
//   } else if (successCount && failCount) {
//     toast.error(`${successCount} uploaded, ${failCount} failed`);
//   } else {
//     toast.error("Banner upload failed");
//   }
// };
const handleFiles = async (event) => {
  const files = Array.from(event.target.files);
  if (!files.length) return;

  if (files.length + bannerList.length > MAX_BANNERS) {
    toast.error(`Max ${MAX_BANNERS} banners allowed`);
    return;
  }

  const shopTempId = formik.values._id || "draft";
  let uploaded = [...bannerList];

  let success = 0;
  let failed = 0;

  for (const file of files) {
    if (file.size > 5 * 1024 * 1024) {
      toast.error(`${file.name} exceeds 5MB`);
      failed++;
      continue;
    }

    setUploadingFiles(p => [...p, file]);
    setProgressMap(p => ({ ...p, [file.name]: 0 }));

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine");
    formData.append("folder", `temp/banners/${shopTempId}`);
    formData.append("tags", "temp");

    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
        formData,
        {
          onUploadProgress: (e) => {
            const percent = Math.round((e.loaded * 100) / e.total);
            setProgressMap(p => ({ ...p, [file.name]: percent }));
          },
        }
      );

      uploaded.push({
        url: res.data.secure_url,
        public_id: res.data.public_id,
        _temp: true,
      });

      success++;
      formik.setFieldValue("banner", uploaded, false);
    } catch (err) {
      console.error(err);
      failed++;
    } finally {
      setUploadingFiles(p => p.filter(f => f.name !== file.name));
      setProgressMap(p => {
        const c = { ...p };
        delete c[file.name];
        return c;
      });
    }
  }

  if (success && !failed) toast.success(`${success} banner(s) uploaded`);
  else if (success && failed) toast.error(`${success} uploaded, ${failed} failed`);
  else toast.error("Banner upload failed");
};

const UploadingBanner = ({ progress = 0 }) => (
  <div className="relative h-32 rounded-md border border-dashed border-indigo-400 bg-indigo-50 overflow-hidden">
    {/* shimmer */}
    <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-indigo-100 via-indigo-200 to-indigo-100" />

    {/* content */}
    <div className="relative z-10 h-full flex flex-col items-center justify-center text-indigo-700 text-xs font-medium">
      <span>Uploading…</span>
      <span className="mt-1">{progress}%</span>

      {/* progress bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-indigo-200">
        <div
          className="h-1 bg-indigo-600 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  </div>
);

  /* ================= DELETE ================= */
  const removeBanner = async (index) => {
    const banner = bannerList[index];
    if (!banner?.public_id) return;

    const toastId = toast.loading("Deleting banner...");
    setDeletingIndex(index);

    try {
      await axios.delete(
        `${backendUrl}/api/shop/${formik?.values?._id}/banner`,
        {
          data: { public_id: banner.public_id },
          withCredentials: true,
        }
      );

      const updated = bannerList.filter((_, i) => i !== index);
      formik.setFieldValue("banner", updated, false);

      toast.success("Banner deleted");
    } catch {
      toast.error("Delete failed");
    } finally {
      toast.dismiss(toastId);
      setDeletingIndex(null);
    }
  };

  /* ================= IMAGE PREVIEW ================= */
  const ImagePreview = ({ src, progress, onDelete, disabled }) => {
    return (
      <div className={`relative border bg-white shadow ${disabled ? "opacity-50" : ""}`}>
        <img src={src} className="w-full h-auto object-cover" />

        {progress !== undefined && (
          <div className="absolute bottom-0 left-0 w-full h-2 bg-gray-200">
            <div
              className="h-2 bg-gradient-to-r from-purple-500 to-indigo-600"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {onDelete && (
          <button
            disabled={disabled}
            onClick={onDelete}
            className={`absolute top-1 right-1 text-xs px-2 py-1 rounded-full
              ${disabled ? "bg-gray-400" : "bg-red-500 hover:bg-red-600"}
              text-white`}
          >
            ✕
          </button>
        )}
      </div>
    );
  };

  return (
<div className="my-6">
  <label className="block text-sm font-semibold text-gray-700 mb-2">
    Update Banners
    <span className="ml-2 text-xs font-normal text-gray-400">
      (max {MAX_BANNERS})
    </span>
  </label>

  <div className="bg-gray-50 border border-gray-300 rounded-none p-4 relative h-[200px] place-items-start my-auto flex flex-col justify-center">

      <Reorder.Group
  axis="x"
  values={bannerList}
  onReorder={(newOrder) =>
    uploadingFiles.length === 0 &&
    formik.setFieldValue("banner", newOrder, false)
  }
  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 relative w-full"
>


      {/* ───────── UPLOAD TILE ───────── */}
      {bannerList.length < MAX_BANNERS && (
        <label
          htmlFor="banner-upload"
          className="
            flex flex-col items-center justify-center
            h-28 rounded-md border-2 border-dashed
            border-gray-300 text-gray-500 cursor-pointer
            hover:border-indigo-400 hover:bg-indigo-50
            transition group
          "
        >
          <ImagePlus className="w-7 h-7 mb-1 text-gray-400 group-hover:text-indigo-500" />
          <span className="text-xs font-medium">Upload banner</span>
          <input
            id="banner-upload"
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={handleFiles}
          />
        </label>
      )}
{/* ───────── UPLOADING PLACEHOLDERS ───────── */}
{uploadingFiles.map((file) => (
  <div
    key={file.name}
    className="
      relative flex flex-col items-center justify-center
      h-28 rounded-md border border-dashed border-indigo-300
      bg-indigo-50 text-indigo-600
    "
  >
    {/* Spinner */}
    <div className="w-6 h-6 border-2 border-indigo-300 border-t-indigo-600 rounded-full animate-spin mb-2" />

    {/* Filename */}
    <span className="text-[10px] truncate max-w-[90%] text-center">
      {file.name}
    </span>

    {/* Progress */}
    <span className="absolute bottom-1 right-1 text-[10px] bg-white px-1 rounded shadow">
      {progressMap[file.name] ?? 0}%
    </span>
  </div>
))}

      {/* ───────── BANNERS ───────── */}
      {bannerList.map((img, index) => (
        <Reorder.Item
          key={img.public_id}
          value={img}
          className="
         relative group bg-white border h-24 border-gray-300 rounded-sm overflow-hidden
          "
        >
          {/* IMAGE */}
          <img
            src={img.url}
            alt={`Banner ${index + 1}`}
            className="w-full h-28 object-cover"
          />

          {/* COVER / ORDER BADGE */}
          <span
            className={`
              absolute top-1 left-1 text-[10px] px-2 py-0.5 rounded
              ${
                index === 0
                  ? "bg-indigo-600 text-white"
                  : "bg-black/60 text-white"
              }
            `}
          >
            {index === 0 ? "Cover banner" : `#${index + 1}`}
          </span>

          {/* HOVER ACTIONS */}
          <div
            className="
              absolute inset-0 flex items-center justify-center
              bg-black/40 opacity-0 group-hover:opacity-100
              transition
            "
          >
            <div className="flex gap-2">
              {/* DRAG */}
              <div
                title="Reorder"
                className="bg-white p-2 rounded cursor-grab active:cursor-grabbing"
              >
                <GripVertical size={16} />
              </div>

              {/* DELETE (HIDE IF ONLY ONE) */}
              {bannerList.length > 1 && (
                <button
                  type="button"
                  title="Delete banner"
                  // disabled={deletingIndex === index}
                    disabled={deletingIndex === index || uploadingFiles.length > 0}
                  onClick={() => removeBanner(index)}
                  className="
                    bg-red-600 text-white p-2 rounded
                    hover:bg-red-700 disabled:opacity-40
                  "
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </div>
        </Reorder.Item>
      ))}

      {/* ───────── EMPTY STATE ───────── */}
      {!bannerList.length && !uploadingFiles.length && (
        <div className="col-span-full text-center text-sm text-gray-400 py-6">
          No banners uploaded yet!
        </div>
      )}
    </Reorder.Group>

    {/* HELPER TEXT */}

    
{bannerList.length >1 &&      <p className=" mt-2 text-xs text-gray-500">
          Drag to reorder. First banner is used as cover.
        </p>}
   
        
<p className="mt-3 text-xs text-orange-500 flex items-center gap-1 absolute bottom-2 left-4">
  <span className="font-semibold">Note:</span> Banner images must be under 5 MB each
</p>
  </div>
</div>


  );
}
