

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
    <div className="my-6 h-auto sm:min-h-[120px]">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Update Banners{" "}
        <span className="text-gray-500">(max {MAX_BANNERS})</span>
      </label>

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 h-auto sm:h-[120px]">
        {/* Upload Box */}
        {totalBanners < MAX_BANNERS && (
          <div
            className="
              flex flex-col items-center justify-center 
              border-2 border-dashed border-gray-300 rounded-lg 
              p-4 sm:p-6 text-gray-500 cursor-pointer hover:border-purple-500 
              transition w-full sm:w-52 min-h-[120px] relative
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
         
          </div>
        )}

        {/* Uploaded + Uploading Banners */}
        <div
          className="
            flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 
            gap-3 sm:gap-4 border border-gray-200 rounded-lg 
            p-3 sm:p-4 bg-gray-50 relative w-full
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
                className="w-full h-20 sm:h-28 md:h-32 object-cover"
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
             {formik.errors.banner && formik.touched.banner && (
              <p className="text-red-500 text-xs sm:text-sm mt-2 text-center flex justify-end w-full absolute bottom-0 right-0">
                {formik.errors.banner}
              </p>
            )}
        </div>
      </div>
         <p className="text-xs text-green-800 mt-1">
        Note : Each banner must be under 5MB!.
      </p>
    </div>
  );
}
