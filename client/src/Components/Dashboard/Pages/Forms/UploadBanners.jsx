
// import React, { useState } from "react";
// import toast from "react-hot-toast";
// import axios from "axios";

// const MAX_BANNERS = 5;

// const UploadBanners = ({
//   formik,
//   ShopEditFormToggle,
//   updatedBannerImages,
//   setUpdatedBannerImages,
//   uploadingFiles, setUploadingFiles
// }) => {
//   const [progressMap, setProgressMap] = useState({});

//   const handleFiles = async (files, replaceIndex = null) => {
//     if (!files.length) return;

//     let uploadedBanners = ShopEditFormToggle
//       ? [...updatedBannerImages]
//       : [...(formik.values.banner || [])];

//     if (
//       replaceIndex === null &&
//       uploadedBanners.length + files.length > MAX_BANNERS
//     ) {
//       toast.error(`You can upload up to ${MAX_BANNERS} banners only`);
//       return;
//     }

//     for (const file of Array.from(files)) {
//       if (file.size > 5 * 1024 * 1024) {
//         toast.error(`${file.name} is larger than 5MB`);
//         continue;
//       }

//       setUploadingFiles((prev) => [...prev, file]);
//       setProgressMap((prev) => ({ ...prev, [file.name]: 0 }));

//       const formData = new FormData();
//       formData.append("file", file);
//       formData.append("upload_preset", "zap_dine");
//       formData.append("folder", "banners");

//       try {
//         const res = await axios.post(
//           "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
//           formData,
//           {
//             onUploadProgress: (event) => {
//               const percent = Math.round((event.loaded * 100) / event.total);
//               setProgressMap((prev) => ({
//                 ...prev,
//                 [file.name]: percent,
//               }));
//             },
//           }
//         );

//         if (res.data.secure_url && res.data.public_id) {
//           const newBanner = {
//             url: res.data.secure_url,
//             public_id: res.data.public_id,
//             size: file.size,
//           };

//           if (replaceIndex !== null) {
//             uploadedBanners[replaceIndex] = newBanner;
//           } else {
//             uploadedBanners.push(newBanner);
//           }
//         } else {
//           toast.error(`Upload failed for ${file.name}`);
//         }
//       } catch (err) {
//         toast.error(`Upload failed for ${file.name}`);
//         console.error(err);
//       } finally {
//         setUploadingFiles((prev) => prev.filter((f) => f.name !== file.name));
//         setProgressMap((prev) => {
//           const copy = { ...prev };
//           delete copy[file.name];
//           return copy;
//         });
//       }
//     }

//     if (ShopEditFormToggle) {
//       setUpdatedBannerImages(uploadedBanners);
//     } else {
//       formik.setFieldValue("banner", uploadedBanners);
//     }
//   };

//   const removeBanner = (index) => {
//     if (!ShopEditFormToggle) {
//       const updated = formik.values.banner.filter((_, i) => i !== index);
//       formik.setFieldValue("banner", updated);
//     } else {
//       const updated = updatedBannerImages.filter((_, i) => i !== index);
//       setUpdatedBannerImages(updated);
//     }
//   };

//   const updateBanner = (index, file) => {
//     handleFiles([file], index);
//   };

//   const bannerList = ShopEditFormToggle
//     ? updatedBannerImages
//     : formik.values.banner;

//   const totalBanners = bannerList?.length + uploadingFiles.length;

//   return (
//     <div className="sm:my-6">
//       <label className="block text-sm font-medium text-gray-700 mb-3">
//         Shop Banners <span className="text-gray-500">(Max-{MAX_BANNERS} Image)</span>
//       </label>

//       {/* ✅ Responsive layout wrapper */}
//       <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-2 relative h-[120px]">
//         {/* Upload box */}
//         {totalBanners < MAX_BANNERS && (
//           <div className="w-full sm:w-32 border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 transition h-[120px]">
//             <input
//               type="file"
//               accept="image/*"
//               multiple
//               onChange={(e) => handleFiles(e.target.files)}
//               className="hidden"
//               id="bannerUpload"
//             />
//             <label
//               htmlFor="bannerUpload"
//               className="flex flex-col items-center justify-center text-gray-500 hover:text-gray-700 cursor-pointer"
//             >
//               <span className="text-4xl">📂</span>
//               <p className="text-sm mt-2 text-center">
//                 Tap or <span className="underline">Browse</span>
//               </p>
//             </label>
//           </div>
//         )}

//         {/* Uploaded + Uploading Section */}
//         <div
//           className="
//     border border-gray-300 rounded-md 
//     p-3 sm:p-4 flex-1 bg-gray-50 h-auto  sm:h-[120px]
//     overflow-x-auto sm:overflow-visible 
//     scrollbar-thin scrollbar-thumb-gray-300
//   "
//         >
//           {/* Make inner container inline-flex so banners show on mobile scroll */}
//           <div className="inline-flex sm:flex sm:flex-wrap gap-3 sm:gap-4 w-full  h-[120px] ">
//             {/* Uploading files */}
//             {uploadingFiles.map((file) => (
//               <div
//                 key={file.name}
//                 className="relative flex-shrink-0 w-28 sm:w-32 h-[100%] sm:h-[80%] rounded-md overflow-hidden border border-gray-300 bg-white shadow flex items-center justify-center"
//               >
//                 <span className="text-[10px] sm:text-xs text-gray-600 truncate px-1 text-center">
//                   {file.name}
//                 </span>
//                 <div className="absolute bottom-0 left-0 w-full bg-gray-200 h-2">
//                   <div
//                     className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 transition-all"
//                     style={{ width: `${progressMap[file.name] || 0}%` }}
//                   />
//                 </div>
//                 <span className="absolute bottom-1 right-1 text-[10px] sm:text-xs bg-black/60 text-white px-1 rounded">
//                   {progressMap[file.name] || 0}%
//                 </span>
//               </div>
//             ))}

//             {/* Uploaded banners */}
//             {bannerList?.map((img, i) => (
//               <div
//                 key={i}
//                 className="relative flex-shrink-0 w-28 sm:w-32 h-20 sm:h-24 rounded-md overflow-hidden border border-gray-300 bg-white shadow group"
//                 onDragOver={(e) => e.preventDefault()}
//                 onDrop={(e) => {
//                   e.preventDefault();
//                   if (e.dataTransfer.files.length) {
//                     updateBanner(i, e.dataTransfer.files[0]);
//                   }
//                 }}
//               >
//                 <img
//                   src={img.url}
//                   alt={`banner-${i}`}
//                   className="w-full h-full object-cover"
//                 />

//                 {/* Remove */}
//                 <button
//                   type="button"
//                   onClick={() => removeBanner(i)}
//                   className="absolute top-1 right-1 bg-red-500 text-white rounded-full text-[10px] sm:text-xs px-1 opacity-80 hover:opacity-100 cursor-pointer"
//                 >
//                   ✕
//                 </button>

             
//               </div>
//             ))}

//             {uploadingFiles.length === 0 && bannerList?.length === 0 && (
//               <p className="text-gray-400 text-sm text-center w-full h-full flex justify-center place-items-center">
//                 No banners uploaded yet
//               </p>
//             )}
//           </div>
//         </div>

//         {/* Error */}
//         {formik.touched.banner && formik.errors.banner && (
//           <p className="text-red-500 text-sm mt-1 sm:mt-0 absolute bottom-2 right-2">
//             {formik.errors.banner}
//           </p>
//         )}
//       </div>
//       <p className="text-xs text-gray-600 mt-1">
//         Note : Each banner must be under 5MB!.
//       </p>
//     </div>
//   );
// };

// export default UploadBanners;
import React, { useContext, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Reorder } from "framer-motion";
import { GripVertical, Trash2, ImagePlus } from "lucide-react";
import { AppContext } from "../../../../../Context/Global_Context";

const MAX_BANNERS = 5;

const UploadBanners = ({ formik }) => {
  const { backendUrl } = useContext(AppContext);

  const [uploadingFiles, setUploadingFiles] = useState([]);
  const [progressMap, setProgressMap] = useState({});
  const [deletingIndex, setDeletingIndex] = useState(null);

  const bannerList = formik.values.banner || [];
  const shopTempId = formik.values?._id || "draft";

  /* ================= UPLOAD ================= */
  const handleFiles = async (event) => {
    const files = Array.from(event.target.files);
    if (!files.length) return;

    if (files.length + bannerList.length > MAX_BANNERS) {
      toast.error(`Max ${MAX_BANNERS} banners allowed`);
      return;
    }

    let uploaded = [...bannerList];
    let success = 0;
    let failed = 0;

    for (const file of files) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} exceeds 5MB`);
        failed++;
        continue;
      }

      setUploadingFiles((p) => [...p, file]);
      setProgressMap((p) => ({ ...p, [file.name]: 0 }));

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
              setProgressMap((p) => ({ ...p, [file.name]: percent }));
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
        setUploadingFiles((p) => p.filter((f) => f.name !== file.name));
        setProgressMap((p) => {
          const copy = { ...p };
          delete copy[file.name];
          return copy;
        });
      }
    }

    if (success && !failed) toast.success(`${success} banner(s) uploaded`);
    else if (success && failed)
      toast.error(`${success} uploaded, ${failed} failed`);
    else toast.error("Banner upload failed");
  };

  /* ================= DELETE ================= */
  const removeBanner = async (index) => {
    const banner = bannerList[index];
    if (!banner?.public_id) return;

    // 🔥 TEMP banner → frontend only
    if (banner._temp || !formik.values?._id) {
      const updated = bannerList.filter((_, i) => i !== index);
      formik.setFieldValue("banner", updated, false);
      return;
    }

    // 🔥 SAVED banner → backend delete
    const toastId = toast.loading("Deleting banner...");
    setDeletingIndex(index);

    try {
      await axios.delete(
        `${backendUrl}/api/shop/${formik.values._id}/banner`,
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

  /* ================= UI ================= */
  return (
    <div className="my-6">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Shop Banners
        <span className="ml-2 text-xs text-gray-400">(max {MAX_BANNERS})</span>
      </label>

      <div className="bg-gray-50 border border-gray-300 rounded-md p-4">
        <Reorder.Group
          axis="x"
          values={bannerList}
          onReorder={(newOrder) =>
            uploadingFiles.length === 0 &&
            formik.setFieldValue("banner", newOrder, false)
          }
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 relative"
        >
          {/* UPLOAD TILE */}
          {bannerList.length < MAX_BANNERS && (
            <label
              htmlFor="banner-upload"
              className="flex flex-col gap-3 items-center justify-center h-24 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-indigo-400 hover:bg-indigo-50"
            >
              <ImagePlus className="w-7 h-7 text-gray-400" />
              <span className="text-xs text-gray-500">Upload banner</span>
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

          {/* UPLOADING PLACEHOLDERS */}
          {uploadingFiles.map((file) => (
            <div
              key={file.name}
              className="relative w-auto h-24 rounded-md border border-gray-300 border-dashed bg-indigo-50 flex flex-col items-center justify-center"
            >
              <div className="w-6 h-6 border-2 border-indigo-300 border-t-indigo-600 rounded-full animate-spin mb-2" />
              <span className="text-[10px] truncate text-gray-500">{file.name.slice(0,20)+'...'}</span>
              <span className="absolute bottom-1 right-1 text-[10px] bg-white text-gray-500 px-1 rounded">
                {progressMap[file.name] ?? 0}%
              </span>
            </div>
          ))}

          {/* BANNERS */}
          {bannerList.map((img, index) => (
            <Reorder.Item
              key={img.public_id}
              value={img}
              className="relative group bg-white border border-gray-300 rounded-sm overflow-hidden"
            >
              <img src={img.url} className="w-full h-24 object-cover" />

              <span className="absolute top-1 left-1 text-[10px] px-2 py-0.5 rounded bg-black/60 text-white">
                {index === 0 ? "Cover" : `#${index + 1}`}
              </span>

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex justify-center items-center gap-2">
                <div className="bg-white p-2 rounded cursor-grab">
                  <GripVertical size={16} />
                </div>

                {bannerList.length > 1 && (
                  <button
                    disabled={deletingIndex === index}
                    onClick={() => removeBanner(index)}
                    className="bg-red-600 p-2 rounded text-white hover:bg-red-700 disabled:opacity-40"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </Reorder.Item>
          ))}

          {!bannerList.length && !uploadingFiles.length && (
            <div className="col-span-full text-center absolute left-1/2 top-1/2 text-sm text-orange-400 py-6">
              No banners uploaded yet!
            </div>
          )}
        </Reorder.Group>

        <p className="mt-3 text-xs text-gray-500">
          Drag to reorder. First banner is used as cover.
        </p>
      </div>
    </div>
  );
};

export default UploadBanners;
