

// import React, { useEffect, useState } from "react";
// const MAX_BANNERS = 5;
// export default function UpdateBanner({ formik }) {
//   const [previewImages, setPreviewImages] = useState([]);

//   useEffect(() => {
//     setPreviewImages(formik.values.banner || []);
//   }, [formik.values.banner]);

//   const handleFiles = (event) => {
//     const files = Array.from(event.target.files);

//     if (files.length + previewImages.length > 5) {
//       alert("You can upload up to 5 banners!");
//       return;
//     }

//     const newImages = files.map((file) => ({
//       url: URL.createObjectURL(file),
//       public_id: `local-${file.name}-${Date.now()}`,
//       size: file.size,
//       file,
//     }));

//     const merged = [...formik.values.banner, ...newImages];
//     formik.setFieldValue("banner", merged, false);
//   };

//   const removeBanner = (index) => {
//     const updated = formik.values.banner.filter((_, i) => i !== index);
//     formik.setFieldValue("banner", updated, false);
//   };

//   return (
//     <div className="my-6">
//       <label className="block text-sm font-medium text-gray-700 mb-3">
//         Update Banners{" "}
//         <span className="text-gray-500">(max {MAX_BANNERS})</span>
//       </label>
//       <div className="flex items-start gap-6 w-full h-[150px] place-items-center justify-start">
//         <div className="flex-shrink-0 w-[20%] h-full border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 transition relative z-10">
//           <input
//             type="file"
//             accept="image/*"
//             multiple
//             onChange={handleFiles}
//             className="hidden"
//             id="banner-upload"
//           />
//           <label
//             htmlFor="banner-upload"
//             className="flex flex-col items-center justify-center text-gray-500 hover:text-gray-700 cursor-pointer"
//           >
//             <span className="text-4xl">📂</span>
//             <p className="text-sm mt-2 text-center">
//               Add More <span className="underline">Browse</span>
//             </p>
//           </label>
//           {formik.errors.banner && formik.touched.banner && (
//             <p className="text-red-500 text-sm absolute bottom-[5%] left-5 ">
//               {formik.errors.banner}
//             </p>
//           )}
//         </div>

//         <div className="flex relative gap-3 mt-3 flex-wrap w-[80%] h-full justify-start place-items-center">
//           {previewImages.map((img, index) => (
//             <div key={index} className="relative w-44 h-24">
//               <img
//                 src={img.url}
//                 alt={`banner-${index}`}
//                 className="w-full h-full object-cover rounded"
//               />
//               <button
//                 type="button"
//                 onClick={() => removeBanner(index)}
//                 className="absolute -top-1 -right-1 bg-red-500 text-white rounded-sm px-2"
//               >
//                 ✕
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const MAX_BANNERS = 5;

export default function UpdateBanner({ formik }) {
  const [previewImages, setPreviewImages] = useState([]);
  const [uploadingFiles, setUploadingFiles] = useState([]);
  const [progressMap, setProgressMap] = useState({});

  useEffect(() => {
    setPreviewImages(formik.values.banner || []);
  }, [formik.values.banner]);

  // ✅ Handle File Uploads with Cloudinary + progress
  const handleFiles = async (event) => {
    const files = Array.from(event.target.files);
    if (!files.length) return;

    if (files.length + previewImages.length > MAX_BANNERS) {
      toast.error(`You can upload up to ${MAX_BANNERS} banners only`);
      return;
    }

    let uploadedList = [...formik.values.banner];

    for (const file of files) {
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
            onUploadProgress: (e) => {
              const percent = Math.round((e.loaded * 100) / e.total);
              setProgressMap((prev) => ({
                ...prev,
                [file.name]: percent,
              }));
            },
          }
        );

        if (res.data.secure_url) {
          uploadedList.push({
            url: res.data.secure_url,
            public_id: res.data.public_id,
            size: file.size,
          });
          formik.setFieldValue("banner", uploadedList, false);
        }
      } catch (err) {
        console.error(err);
        toast.error(`Upload failed for ${file.name}`);
      } finally {
        setUploadingFiles((prev) => prev.filter((f) => f.name !== file.name));
        setProgressMap((prev) => {
          const copy = { ...prev };
          delete copy[file.name];
          return copy;
        });
      }
    }
  };

  const removeBanner = (index) => {
    const updated = formik.values.banner.filter((_, i) => i !== index);
    formik.setFieldValue("banner", updated, false);
  };

  const bannerList = formik.values.banner || [];
  const totalBanners = bannerList.length + uploadingFiles.length;

  return (
    <div className="my-6">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Update Banners{" "}
        <span className="text-gray-500">(max {MAX_BANNERS})</span>
      </label>

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        {/* Upload Box */}
        {totalBanners < MAX_BANNERS && (
          <div
            className="
              flex flex-col items-center justify-center 
              border-2 border-dashed border-gray-300 rounded-lg 
              p-4 sm:p-6 text-gray-500 cursor-pointer hover:border-purple-500 
              transition w-full sm:w-52 min-h-[120px]
            "
          >
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFiles}
              className="hidden"
              id="banner-upload"
            />
            <label
              htmlFor="banner-upload"
              className="flex flex-col items-center justify-center text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              <span className="text-4xl sm:text-5xl">📂</span>
              <p className="text-xs sm:text-sm mt-2 text-center">
                Tap or <span className="underline">Browse</span>
              </p>
            </label>
            {formik.errors.banner && formik.touched.banner && (
              <p className="text-red-500 text-xs sm:text-sm mt-2 text-center">
                {formik.errors.banner}
              </p>
            )}
          </div>
        )}

        {/* Uploaded + Uploading Banners */}
        <div
          className="
            flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 
            gap-3 sm:gap-4 border border-gray-200 rounded-lg 
            p-3 sm:p-4 bg-gray-50
          "
        >
          {/* Uploading files with progress */}
          {uploadingFiles.map((file) => (
            <div
              key={file.name}
              className="relative rounded-md overflow-hidden shadow border border-gray-200 bg-white flex flex-col items-center justify-center h-24 sm:h-28"
            >
              <span className="text-[10px] sm:text-xs text-gray-600 px-2 truncate text-center">
                {file.name}
              </span>
              <div className="absolute bottom-0 left-0 w-full bg-gray-200 h-2">
                <div
                  className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 transition-all"
                  style={{ width: `${progressMap[file.name] || 0}%` }}
                />
              </div>
              <span className="absolute bottom-1 right-1 text-[10px] bg-black/60 text-white px-1 rounded">
                {progressMap[file.name] || 0}%
              </span>
            </div>
          ))}

          {/* Uploaded banners */}
          {bannerList.map((img, index) => (
            <div
              key={index}
              className="relative rounded-md overflow-hidden shadow border border-gray-200"
            >
              <img
                src={img.url}
                alt={`banner-${index}`}
                className="w-full h-24 sm:h-28 md:h-32 object-cover"
              />
              <button
                type="button"
                onClick={() => removeBanner(index)}
                className="
                  absolute top-1 right-1 bg-red-500 text-white 
                  rounded-full text-[10px] sm:text-xs px-1.5 py-0.5 opacity-90 
                  hover:opacity-100 transition
                "
              >
                ✕
              </button>
            </div>
          ))}

          {/* Empty state */}
          {uploadingFiles.length === 0 && bannerList.length === 0 && (
            <p className="text-gray-400 text-sm col-span-full text-center py-4">
              No banners uploaded yet
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
