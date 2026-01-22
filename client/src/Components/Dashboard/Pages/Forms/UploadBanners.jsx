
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
          {/* UPLOAD TILE */}
          {bannerList.length < MAX_BANNERS && (
            <label
              htmlFor="banner-upload"
              className="flex flex-col gap-3 items-center justify-center h-24  border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-indigo-400 hover:bg-indigo-50"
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
              className="relative group bg-white border h-24 border-gray-300 rounded-sm overflow-hidden"
            >
              <img src={img.url} className="w-full h-24 object-cover" />

              <span className="absolute top-1 left-0 text-[10px] px-2 py-0.5 rounded bg-black/60 text-white">
                {index === 0 ? "Cover Image" : `#${index + 1}`}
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
            <div className="col-span-full text-center absolute left-1/2 top-1/2 -translate-1/2 text-sm text-gray-400 py-6">
              No banners uploaded yet!
            </div>
          )}
        </Reorder.Group>


{bannerList.length >1 &&      <p className=" mt-2 text-xs text-gray-500">
          Drag to reorder. First banner is used as cover.
        </p>}
   
        
<p className="mt-3 text-xs text-orange-500 flex items-center gap-1 absolute bottom-2 left-4">
  <span className="font-semibold">Note:</span> Banner images must be under 5 MB each
</p>
      </div>
    </div>
  );
};

export default UploadBanners;
