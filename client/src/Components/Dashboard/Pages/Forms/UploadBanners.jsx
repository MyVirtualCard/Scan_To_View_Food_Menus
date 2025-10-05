

// import React, { useState } from "react";
// import toast from "react-hot-toast";
// import axios from "axios";

// const MAX_BANNERS = 5;

// const UploadBanners = ({
//   formik,
//   ShopEditFormToggle,
//   updatedBannerImages,
//   setUpdatedBannerImages,
// }) => {
//   const [uploadingFiles, setUploadingFiles] = useState([]);
//   const [progressMap, setProgressMap] = useState({});

//   const handleFiles = async (files, replaceIndex = null) => {
//     if (!files.length) return;

//     let uploadedBanners = ShopEditFormToggle
//       ? [...updatedBannerImages]
//       : [...(formik.values.banner || [])];

//     // check max limit only when not replacing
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
//             uploadedBanners[replaceIndex] = newBanner; // replace
//           } else {
//             uploadedBanners.push(newBanner); // add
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
//     <div className="my-6">
//       <label className="block text-sm font-medium text-gray-700 mb-3">
//         Shop Banners <span className="text-gray-500">(max {MAX_BANNERS})</span>
//       </label>

//       <div className="flex items-start gap-6 relative">
//         {/* Upload box */}
//         {totalBanners < MAX_BANNERS && (
//           <div className="flex-shrink-0 w-52 border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 transition">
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
//                 Drag & Drop or <span className="underline">Browse</span>
//               </p>
//             </label>
//           </div>
//         )}

//         {/* Uploaded + Uploading */}
//         <div className="flex flex-wrap gap-4 border border-gray-300 rounded-lg p-4 flex-1 bg-gray-50 min-h-[120px]">
//           {/* Uploading files */}
//           {uploadingFiles.map((file) => (
//             <div
//               key={file.name}
//               className="relative w-32 h-24 rounded-md overflow-hidden border border-gray-300 bg-white shadow flex items-center justify-center"
//             >
//               <span className="text-xs text-gray-600 truncate px-1">
//                 {file.name}
//               </span>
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

//           {/* Uploaded banners */}
//           {bannerList?.map((img, i) => (
//             <div
//               key={i}
//               className="relative w-32 h-24 rounded-md overflow-hidden border border-gray-300 bg-white shadow group"
//               onDragOver={(e) => e.preventDefault()}
//               onDrop={(e) => {
//                 e.preventDefault();
//                 if (e.dataTransfer.files.length) {
//                   updateBanner(i, e.dataTransfer.files[0]);
//                 }
//               }}
//             >
//               <img
//                 src={img.url}
//                 alt={`banner-${i}`}
//                 className="w-full h-full object-cover"
//               />

//               {/* Remove */}
//               <button
//                 type="button"
//                 onClick={() => removeBanner(i)}
//                 className="absolute top-1 right-1 bg-red-500 text-white rounded-full text-xs px-1 opacity-80 hover:opacity-100"
//               >
//                 ✕
//               </button>

//               {/* Update via click */}
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) => updateBanner(i, e.target.files[0])}
//                 className="hidden"
//                 id={`updateBanner-${i}`}
//               />
//               <label
//                 htmlFor={`updateBanner-${i}`}
//                 className="absolute bottom-1 right-1 bg-blue-500 text-white text-xs px-1.5 py-0.5 rounded cursor-pointer opacity-80 hover:opacity-100"
//               >
//                 ✎
//               </label>

//               {/* Drag overlay indicator */}
//               <div className="absolute inset-0 bg-blue-500/20 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs text-blue-700 font-semibold transition">
//                 Drop to Replace
//               </div>
//             </div>
//           ))}

//           {uploadingFiles.length === 0 && bannerList?.length === 0 && (
//             <p className="text-gray-400 text-sm">No banners uploaded yet</p>
//           )}
//         </div>
//         {/* Error */}
//         {formik.touched.banner && formik.errors.banner && (
//           <p className="text-red-500 text-sm mt-0 absolute bottom-2 right-2">
//             {formik.errors.banner}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UploadBanners;


import React, { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

const MAX_BANNERS = 5;

const UploadBanners = ({
  formik,
  ShopEditFormToggle,
  updatedBannerImages,
  setUpdatedBannerImages,
}) => {
  const [uploadingFiles, setUploadingFiles] = useState([]);
  const [progressMap, setProgressMap] = useState({});

  const handleFiles = async (files, replaceIndex = null) => {
    if (!files.length) return;

    let uploadedBanners = ShopEditFormToggle
      ? [...updatedBannerImages]
      : [...(formik.values.banner || [])];

    if (replaceIndex === null && uploadedBanners.length + files.length > MAX_BANNERS) {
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
              setProgressMap((prev) => ({
                ...prev,
                [file.name]: percent,
              }));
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

    if (ShopEditFormToggle) {
      setUpdatedBannerImages(uploadedBanners);
    } else {
      formik.setFieldValue("banner", uploadedBanners);
    }
  };

  const removeBanner = (index) => {
    if (!ShopEditFormToggle) {
      const updated = formik.values.banner.filter((_, i) => i !== index);
      formik.setFieldValue("banner", updated);
    } else {
      const updated = updatedBannerImages.filter((_, i) => i !== index);
      setUpdatedBannerImages(updated);
    }
  };

  const updateBanner = (index, file) => {
    handleFiles([file], index);
  };

  const bannerList = ShopEditFormToggle
    ? updatedBannerImages
    : formik.values.banner;

  const totalBanners = bannerList?.length + uploadingFiles.length;

  return (
    <div className="my-6">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Shop Banners <span className="text-gray-500">(max {MAX_BANNERS})</span>
      </label>

      {/* ✅ Responsive layout wrapper */}
      <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 relative">
        {/* Upload box */}
        {totalBanners < MAX_BANNERS && (
          <div className="w-full sm:w-52 border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 transition min-h-[120px]">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handleFiles(e.target.files)}
              className="hidden"
              id="bannerUpload"
            />
            <label
              htmlFor="bannerUpload"
              className="flex flex-col items-center justify-center text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              <span className="text-4xl">📂</span>
              <p className="text-sm mt-2 text-center">
                Tap or <span className="underline">Browse</span>
              </p>
            </label>
          </div>
        )}

{/* Uploaded + Uploading Section */}
<div
  className="
    border border-gray-300 rounded-lg 
    p-3 sm:p-4 flex-1 bg-gray-50 min-h-[120px]
    overflow-x-auto sm:overflow-visible 
    scrollbar-thin scrollbar-thumb-gray-300
  "
>
  {/* Make inner container inline-flex so banners show on mobile scroll */}
  <div className="inline-flex sm:flex sm:flex-wrap gap-3 sm:gap-4 w-max sm:w-auto">
    {/* Uploading files */}
    {uploadingFiles.map((file) => (
      <div
        key={file.name}
        className="relative flex-shrink-0 w-28 sm:w-32 h-20 sm:h-24 rounded-md overflow-hidden border border-gray-300 bg-white shadow flex items-center justify-center"
      >
        <span className="text-[10px] sm:text-xs text-gray-600 truncate px-1 text-center">
          {file.name}
        </span>
        <div className="absolute bottom-0 left-0 w-full bg-gray-200 h-2">
          <div
            className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 transition-all"
            style={{ width: `${progressMap[file.name] || 0}%` }}
          />
        </div>
        <span className="absolute bottom-1 right-1 text-[10px] sm:text-xs bg-black/60 text-white px-1 rounded">
          {progressMap[file.name] || 0}%
        </span>
      </div>
    ))}

    {/* Uploaded banners */}
    {bannerList?.map((img, i) => (
      <div
        key={i}
        className="relative flex-shrink-0 w-28 sm:w-32 h-20 sm:h-24 rounded-md overflow-hidden border border-gray-300 bg-white shadow group"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (e.dataTransfer.files.length) {
            updateBanner(i, e.dataTransfer.files[0]);
          }
        }}
      >
        <img
          src={img.url}
          alt={`banner-${i}`}
          className="w-full h-full object-cover"
        />

        {/* Remove */}
        <button
          type="button"
          onClick={() => removeBanner(i)}
          className="absolute top-1 right-1 bg-red-500 text-white rounded-full text-[10px] sm:text-xs px-1 opacity-80 hover:opacity-100"
        >
          ✕
        </button>

        {/* Update */}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => updateBanner(i, e.target.files[0])}
          className="hidden"
          id={`updateBanner-${i}`}
        />
        <label
          htmlFor={`updateBanner-${i}`}
          className="absolute bottom-1 right-1 bg-blue-500 text-white text-[10px] sm:text-xs px-1.5 py-0.5 rounded cursor-pointer opacity-80 hover:opacity-100"
        >
          ✎
        </label>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-blue-500/20 opacity-0 group-hover:opacity-100 flex items-center justify-center text-[10px] sm:text-xs text-blue-700 font-semibold transition">
          Drop to Replace
        </div>
      </div>
    ))}

    {uploadingFiles.length === 0 && bannerList?.length === 0 && (
      <p className="text-gray-400 text-sm text-center w-full">
        No banners uploaded yet
      </p>
    )}
  </div>
</div>



        {/* Error */}
        {formik.touched.banner && formik.errors.banner && (
          <p className="text-red-500 text-sm mt-1 sm:mt-0 absolute bottom-2 right-2">
            {formik.errors.banner}
          </p>
        )}
      </div>
    </div>
  );
};

export default UploadBanners;
