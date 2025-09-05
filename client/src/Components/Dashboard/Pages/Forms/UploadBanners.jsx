import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const UploadBanners = ({
  uploading,
  formik,
  setUploading,
  setUploadedBannerUrl,
  bannerUploading,
  setBannerUploading,
  ShopEditFormToggle,
  data,
  updatedBannerImages,
  setUpdatedBannerImages,
}) => {
  // const handleFileChange = async (e) => {
  //   const files = Array.from(e.target.files);
  //   if (!files.length) return;

  //   const maxSize = 2 * 1024 * 1024; // 2MB
  //   const uploadedBanners = [ShopEditFormToggle ? {...(data.banner) || []} : {...(formik.values.banner) || []}];

  //   setBannerUploading(true);

  //   for (const file of files) {
  //     if (file.size > maxSize) {
  //       toast.error(`${file.name} is larger than 2MB`);
  //       continue;
  //     }

  //     const formData = new FormData();
  //     formData.append("file", file);
  //     formData.append("upload_preset", "zap_dine");
  //     formData.append("folder", "items");

  //     try {
  //       const res = await fetch(
  //         "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
  //         {
  //           method: "POST",
  //           body: formData,
  //         }
  //       );

  //       const data = await res.json();

  //       if (data.secure_url && data.public_id) {
  //         uploadedBanners.push({
  //           url: data.secure_url,
  //           public_id: data.public_id,
  //           size: file.size,
  //         });
  //       } else {
  //         toast.error(`Upload failed for ${file.name}`);
  //       }
  //     } catch (err) {
  //       toast.error(`Upload failed for ${file.name}`);
  //       console.error(err);
  //     }
  //   }

  //   // ✅ Update Formik
  //   formik.setFieldValue("banner", uploadedBanners);
  //   setBannerUploading(false);
  // };

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const maxSize = 5 * 1024 * 1024; // 5MB

    // ⛳ Properly initialized array based on mode
    let uploadedBanners = ShopEditFormToggle
      ? [...updatedBannerImages]
      : [...(formik.values.banner || [])];

    setBannerUploading(true);

    for (const file of files) {
      if (file.size > maxSize) {
        toast.error(`${file.name} is larger than 5MB`);
        continue;
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "zap_dine");
      formData.append("folder", "items");

      try {
        const res = await fetch(
          "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await res.json();

        if (data.secure_url && data.public_id) {
          uploadedBanners.push({
            url: data.secure_url,
            public_id: data.public_id,
            size: file.size,
          });
        } else {
          toast.error(`Upload failed for ${file.name}`);
        }
      } catch (err) {
        toast.error(`Upload failed for ${file.name}`);
        console.error(err);
      }
    }

    if (ShopEditFormToggle) {
      // 👨‍🔧 Update mode: update local state
      setUpdatedBannerImages(uploadedBanners);
    } else {
      // 🆕 Create mode: update formik field
      formik.setFieldValue("banner", uploadedBanners);
    }

    setBannerUploading(false);
  };

  const handleUpdateBanner = (action, payload) => {
    const currentBanners = [...data.banner]; // Clone the existing array
    let updatedBanners = [];

    switch (action) {
      case "add":
        {
          const newItems = Array.isArray(payload) ? payload : [payload];
          updatedBanners = [...currentBanners, ...newItems];
        }
        break;

      case "replace":
        {
          updatedBanners = Array.isArray(payload) ? payload : [payload];
        }
        break;

      case "delete":
        {
          const publicIdToRemove = payload?.public_id;
          if (!publicIdToRemove) {
            console.warn("Missing public_id to delete");
            return;
          }

          updatedBanners = currentBanners.filter(
            (item) => item.public_id !== publicIdToRemove
          );
        }
        break;

      default:
        console.warn("Invalid banner action");
        return;
    }

    // Update the Formik field or local state:
    formik.setFieldValue("banner", updatedBanners);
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

  return (
    <>
      {!ShopEditFormToggle && (
        <>
          <div className=" flex  items-center justify-center   rounded-md">
            {bannerUploading ? (
              <div className="text-blue-500 font-medium">
                Uploading Banner...
              </div>
            ) : (
              <div className="my-4 w-full border-2 border-dashed border-gray-300  rounded-md flex items-center justify-between p-5 py-7  gap-1">
                {/* Upload Button on Left */}
                <label className="flex flex-col items-center justify-center text-gray-500 hover:text-gray-700 cursor-pointer w-50">
                  <div className="text-4xl mb-2">📷</div>
                  <span className="block text-sm font-medium">
                    Upload Banner
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                {/* Preview on Right */}
                <div className="flex gap-3 flex-wrap justify-end">
                  {formik.values?.banner?.map((img, i) => (
                    <div
                      key={i}
                      className="relative w-24 h-auto  rounded-md overflow-hidden shadow border border-gray-200"
                    >
                      {formik.values.banner.length > 0 ? (
                        <img
                          src={img.url}
                          alt={`banner-${i}`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src="https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
                          alt={`banner-${i}`}
                          className="w-32 h-32 object-cover  shadow rounded-full"
                        />
                      )}

                      <button
                        type="button"
                        onClick={() => removeBanner(i)}
                        className="absolute top-0 right-0 bg-red-500 text-white rounded-full text-xs px-1"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {ShopEditFormToggle && (
        <>
          <div className=" flex  items-center justify-center   rounded-md w-full">
            {bannerUploading ? (
              <div className="text-blue-500 font-medium">
                Updating Banner...
              </div>
            ) : (
              <div className="my-4 w-full border-2 border-dashed border-gray-300  rounded-md flex items-center justify-between p-5 gap-1 ">
                {/* Upload Button on Left */}
                <label className="flex flex-col items-center justify-center text-gray-500 hover:text-gray-700 cursor-pointer w-50">
                  <div className="text-4xl mb-2">📷</div>
                  <span className="block text-sm font-medium">
                    Update Banner
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                {/* Preview on Right */}
                <div className="flex gap-3 flex-wrap justify-end">
                  {(ShopEditFormToggle
                    ? data.banner.length > 0
                      ? data?.banner
                      : updatedBannerImages
                    : formik.values.banner
                  )?.map((img, i) => (
                    <div
                      key={i}
                      className="relative w-44 h-20 rounded-md overflow-hidden shadow border border-gray-200"
                    >
                      <>
                        <img
                          src={
                            img.url ||
                            "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
                          }
                          alt={`banner-${i}`}
                          className="w-32 h-32 object-cover  shadow rounded-full"
                        />
                      </>
                      {/* <img
      src={img.url}
      alt={`banner-${i}`}
      className="w-full h-full object-cover"
    /> */}
                      <button
                        type="button"
                        onClick={() => removeBanner(i)}
                        className="absolute top-0 right-0 bg-red-500 text-white rounded-full text-xs px-1"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
};

export default UploadBanners;
