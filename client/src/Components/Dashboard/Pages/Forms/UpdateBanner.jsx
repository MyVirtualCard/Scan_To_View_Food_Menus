// export default UpdateBanner;
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { IoCloseSharp } from "react-icons/io5";

// const MAX_BANNERS = 5;

// const UpdateBanner = ({
//   formik,
//   updatedBannerImages,
//   setUpdatedBannerImages,
//   ShopEditFormToggle,
//   existingBanners = [],
// }) => {
//   const [uploadingFiles, setUploadingFiles] = useState([]);
//   const [progressMap, setProgressMap] = useState({});
//   const [previewImages, setPreviewImages] = useState([]);

//   // Initialize previewImages once
//   useEffect(() => {
//     setPreviewImages([...existingBanners, ...updatedBannerImages]);
//   }, [existingBanners, updatedBannerImages]);

//   // Handle file uploads
//   const handleFiles = async (files, replaceIndex = null) => {
//     if (!files.length) return;

//     let uploadedBanners = [...updatedBannerImages];

//     if (replaceIndex === null && uploadedBanners.length + files.length > MAX_BANNERS) {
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
//               setProgressMap((prev) => ({ ...prev, [file.name]: percent }));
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

//     // Update state + Formik
//     setUpdatedBannerImages(uploadedBanners);
//     formik.setFieldValue("banner", uploadedBanners);
//   };

//   const removeBanner = (index) => {
//     const updated = updatedBannerImages.filter((_, i) => i !== index);
//     setUpdatedBannerImages(updated);
//     formik.setFieldValue("banner", updated);
//   };

//   const updateBanner = (index, file) => {
//     handleFiles([file], index);
//   };

//   const handleRemovePreview = (index) => {
//     const updated = [...previewImages];
//     updated.splice(index, 1);
//     setPreviewImages(updated);

//     // Remove from Formik + updatedBannerImages if in uploaded list
//     const uploadedIndex = index - existingBanners.length;
//     if (uploadedIndex >= 0) {
//       removeBanner(uploadedIndex);
//     }
//   };

//   return (
//     <div className="my-6">
//       <label className="block text-sm font-medium text-gray-700 mb-3">
//         Update Banners <span className="text-gray-500">(max {MAX_BANNERS})</span>
//       </label>

//       <div className="flex items-start gap-6">
//         {/* Upload New */}
//         {updatedBannerImages.length + uploadingFiles.length < MAX_BANNERS && (
//           <div className="flex-shrink-0 w-52 border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 transition">
//             <input
//               type="file"
//               accept="image/*"
//               multiple
//               onChange={(e) => handleFiles(e.target.files)}
//               className="hidden"
//               id="updateBannerUpload"
//             />
//             <label
//               htmlFor="updateBannerUpload"
//               className="flex flex-col items-center justify-center text-gray-500 hover:text-gray-700 cursor-pointer"
//             >
//               <span className="text-4xl">📂</span>
//               <p className="text-sm mt-2 text-center">
//                 Add More <span className="underline">Browse</span>
//               </p>
//             </label>
//           </div>
//         )}

//         {/* Uploaded banners */}
//         <div className="flex flex-wrap gap-4 border border-gray-300 rounded-lg p-4 flex-1 bg-gray-50 min-h-[120px]">
//           {uploadingFiles.map((file) => (
//             <div
//               key={file.name}
//               className="relative w-32 h-24 rounded-md overflow-hidden border border-gray-300 bg-white shadow flex items-center justify-center"
//             >
//               <span className="text-xs text-gray-600 truncate px-1">{file.name}</span>
//               <div className="absolute bottom-0 left-0 w-full bg-gray-200 h-2">
//                 <div
//                   className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 transition-all"
//                   style={{ width: `${progressMap[file.name] || 0}%` }}
//                 />
//               </div>
//               <span className="absolute bottom-2 right-2 text-xs bg-black/60 text-white px-1 rounded">
//                 {progressMap[file.name] || 0}%
//               </span>
//             </div>
//           ))}

//           {updatedBannerImages.map((img, i) => (
//             <div
//               key={i}
//               className="relative w-32 h-24 rounded-md overflow-hidden border border-gray-300 bg-white shadow group"
//             >
//               <img src={img.url || null} alt={`banner-${i}`} className="w-full h-full object-cover" />
//               <button
//                 type="button"
//                 onClick={() => removeBanner(i)}
//                 className="absolute top-1 right-1 bg-red-500 text-white rounded-full text-xs px-1 opacity-80 hover:opacity-100"
//               >
//                 ✕
//               </button>
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) => updateBanner(i, e.target.files[0])}
//                 className="hidden"
//                 id={`replaceBanner-${i}`}
//               />
//               <label
//                 htmlFor={`replaceBanner-${i}`}
//                 className="absolute bottom-1 right-1 bg-blue-500 text-white text-xs px-1.5 py-0.5 rounded cursor-pointer opacity-80 hover:opacity-100"
//               >
//                 ✎
//               </label>
//             </div>
//           ))}

//           {previewImages.map((img, index) => (
//             <div key={index} className="relative w-32 h-20 rounded overflow-hidden">
//               <img
//                 src={img instanceof File ? URL.createObjectURL(img) : img.url || null}
//                 alt="banner"
//                 className="w-full h-full object-cover"
//               />
//               <button
//                 type="button"
//                 onClick={() => handleRemovePreview(index)}
//                 className="absolute top-0 right-0 bg-black bg-opacity-50 text-white p-1 rounded-sm"
//               >
//                 <IoCloseSharp size={16} />
//               </button>
//             </div>
//           ))}

//           {uploadingFiles.length === 0 && updatedBannerImages.length === 0 && (
//             <p className="text-gray-400 text-sm">No banners uploaded yet</p>
//           )}

//           {formik.touched.banner && formik.errors.banner && (
//             <p className="text-red-500 text-sm mt-0 absolute bottom-2 right-2">
//               {formik.errors.banner}
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UpdateBanner;

//,.........................

import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { IoCloseSharp } from "react-icons/io5";

const MAX_BANNERS = 5;

const UpdateBanner = ({
  formik,
  updatedBannerImages,
  setUpdatedBannerImages,
  ShopEditFormToggle,
  existingBanners = [],
}) => {
  const [uploadingFiles, setUploadingFiles] = useState([]);
  const [progressMap, setProgressMap] = useState({});
  const [previewImages, setPreviewImages] = useState([]);

  // Initialize previews when existing/updated banners change
  useEffect(() => {
    setPreviewImages([...existingBanners, ...updatedBannerImages]);
  }, [existingBanners, updatedBannerImages]);

  // Upload handler
  const handleFiles = async (files, replaceIndex = null) => {
    if (!files.length) return;

    let uploadedBanners = [...updatedBannerImages];

    if (
      replaceIndex === null &&
      uploadedBanners.length + files.length > MAX_BANNERS
    ) {
      toast.error(`You can upload up to ${MAX_BANNERS} banners only`);
      return;
    }

    for (const file of Array.from(files)) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} is larger than 5MB`);
        continue;
      }

      setUploadingFiles((prev) => [...prev, file]);
      setProgressMap((prev) => ({ ...prev, [file.name]: 0 }));

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "zap_dine");
      formData.append("folder", "banners");

      try {
        const res = await axios.post(
          "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
          formData,
          {
            onUploadProgress: (event) => {
              const percent = Math.round((event.loaded * 100) / event.total);
              setProgressMap((prev) => ({ ...prev, [file.name]: percent }));
            },
          }
        );

        if (res.data.secure_url && res.data.public_id) {
          const newBanner = {
            url: res.data.secure_url,
            public_id: res.data.public_id,
            size: file.size,
          };

          if (replaceIndex !== null) {
            uploadedBanners[replaceIndex] = newBanner;
          } else {
            uploadedBanners.push(newBanner);
          }
        } else {
          toast.error(`Upload failed for ${file.name}`);
        }
      } catch (err) {
        toast.error(`Upload failed for ${file.name}`);
        console.error(err);
      } finally {
        setUploadingFiles((prev) => prev.filter((f) => f.name !== file.name));
        setProgressMap((prev) => {
          const copy = { ...prev };
          delete copy[file.name];
          return copy;
        });
      }
    }

    setUpdatedBannerImages(uploadedBanners);
    formik.setFieldValue("banner", uploadedBanners);
  };

  const removeBanner = (index) => {
    const updated = updatedBannerImages.filter((_, i) => i !== index);
    setUpdatedBannerImages(updated);
    formik.setFieldValue("banner", updated);
  };

  const updateBanner = (index, file) => {
    handleFiles([file], index);
  };

  const handleRemovePreview = (index) => {
    const updated = [...previewImages];
    updated.splice(index, 1);
    setPreviewImages(updated);

    const uploadedIndex = index - existingBanners.length;
    if (uploadedIndex >= 0) {
      removeBanner(uploadedIndex);
    }
  };

  return (
    <div className="my-6">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Update Banners{" "}
        <span className="text-gray-500">(max {MAX_BANNERS})</span>
      </label>

      <div className="flex items-start gap-6">
        {/* Upload New */}
        {updatedBannerImages.length + uploadingFiles.length < MAX_BANNERS && (
          <div className="flex-shrink-0 w-52 border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 transition">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handleFiles(e.target.files)}
              className="hidden"
              id="updateBannerUpload"
            />
            <label
              htmlFor="updateBannerUpload"
              className="flex flex-col items-center justify-center text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              <span className="text-4xl">📂</span>
              <p className="text-sm mt-2 text-center">
                Add More <span className="underline">Browse</span>
              </p>
            </label>
          </div>
        )}

        {/* Uploaded banners */}
        <div className="flex relative flex-wrap gap-4 border border-gray-300 rounded-lg p-4 flex-1 bg-gray-50 min-h-[120px]">
          {/* Upload progress */}
          {uploadingFiles.map((file) => (
            <div
              key={file.name}
              className="relative w-32 h-24 rounded-md overflow-hidden border border-gray-300 bg-white shadow flex items-center justify-center"
            >
              <span className="text-xs text-gray-600 truncate px-1">
                {file.name}
              </span>
              <div className="absolute bottom-0 left-0 w-full bg-gray-200 h-2">
                <div
                  className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 transition-all"
                  style={{ width: `${progressMap[file.name] || 0}%` }}
                />
              </div>
              <span className="absolute bottom-2 right-2 text-xs bg-black/60 text-white px-1 rounded">
                {progressMap[file.name] || 0}%
              </span>
            </div>
          ))}

          {/* Saved banners */}
          {updatedBannerImages.map((img, i) => (
            <div
              key={i}
              className="relative w-32 h-24 rounded-md overflow-hidden border border-gray-300 bg-white shadow group"
            >
              <img
                src={img.url || null}
                alt={`banner-${i}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeBanner(i)}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full text-xs px-1 opacity-80 hover:opacity-100"
              >
                ✕
              </button>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => updateBanner(i, e.target.files[0])}
                className="hidden"
                id={`replaceBanner-${i}`}
              />
              <label
                htmlFor={`replaceBanner-${i}`}
                className="absolute bottom-1 right-1 bg-blue-500 text-white text-xs px-1.5 py-0.5 rounded cursor-pointer opacity-80 hover:opacity-100"
              >
                ✎
              </label>
            </div>
          ))}

          {/* Preview Images */}
          {previewImages.map((img, index) => (
            <div
              key={index}
              className="relative w-32 h-20 rounded overflow-hidden"
            >
              <img
                src={
                  img instanceof File
                    ? URL.createObjectURL(img)
                    : img.url || null
                }
                alt={`banner-preview-${index}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => handleRemovePreview(index)}
                className="absolute top-0 right-0 bg-black bg-opacity-50 text-white p-1 rounded-sm"
              >
                <IoCloseSharp size={16} />
              </button>
            </div>
          ))}

          {/* Empty State */}
          {uploadingFiles.length === 0 && updatedBannerImages.length === 0 && (
            <p className="text-gray-400 text-sm">No banners uploaded yet</p>
          )}

          {/* Validation Error */}
          {formik.touched.banner && formik.errors.banner && (
            <p className="text-red-500 text-sm mt-0 absolute bottom-2 right-2">
              {typeof formik.errors.banner === "string"
                ? formik.errors.banner
                : "Please upload at least one banner!"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UpdateBanner;
