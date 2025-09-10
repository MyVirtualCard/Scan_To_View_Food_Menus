import React, { useContext, useState, useEffect, useRef } from "react";
import TimePicker from "react-time-picker";
import { useFormik } from "formik";
import * as Yup from "yup";
import "react-time-picker/dist/TimePicker.css";
import "react-clock/dist/Clock.css";
import axios from "axios";
import "./AddCategoryForm.scss";
const availableDaysList = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
import { IoMdClose } from "react-icons/io";
import { AppContext } from "../../../../../Context/Global_Context";
import toast from "react-hot-toast";
import {
  CategoryGenerate,
  UpdateCategoryGenerate,
} from "./GenerateDescription";
import { AutoImage, UpdateAutoImage } from "./AutoImage";
const AddCategoryForm = ({
  onSuccess,
  setCategoryFormToggle,
  SelectedShop,
  SeletedCategory,
  setSeletedCategory,
  CategoryEditFormToggle,
  setCategoryEditFormToggle,
  SingleCategoryId,
  setSingleCategoryId,
  CategoryFormToggle,
  shop,
  CategoryCount,
  setCategoryCount,
  FetchCategory,
}) => {
  let { backendUrl, setReload } = useContext(AppContext);
  const [activeUpload, setActiveUpload] = useState("image");
  const [uploadedUrl, setUploadedUrl] = useState("");
  let [data, setData] = useState();
  // Fetch Specific Category data
  let HandleFetchCategory = async () => {
    const toastId = toast.loading("Fetching...");
    try {
      await axios
        .get(
          `${backendUrl}/api/category/singleCategory/${SeletedCategory?.shopUsername}/${SingleCategoryId}`,
          { withCredentials: true }
        )
        .then((res) => {
          toast.dismiss(toastId); // ✅ remove loading
          setData(res.data.data[0]);
        })
        .catch((error) => {
          toast.dismiss(toastId);
          console.error(error.message);
        });
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (CategoryEditFormToggle) {
      HandleFetchCategory();
    }
  }, [CategoryEditFormToggle]);


// helper slugify (keeps slashes for nested slugs like parent/child)
const slugify = (text = "") =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s\-\/]/g, "") // allow letters, numbers, dashes and slashes
    .replace(/\s+/g, "-")
    .replace(/\/+/g, "/")
    .replace(/^-+|-+$/g, "");
  //Submit Form
const formik = useFormik({
  initialValues: {
    shopUsername: SelectedShop?.shopUsername,
    categoryName: "",
    categoryImageName: "",
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    startHour: "06",
    startMinute: "00",
    startPeriod: "AM",
    endHour: "11",
    endMinute: "59",
    endPeriod: "AM",
    startTime: "6:00 AM",
    endTime: "11:59 PM",
    showCategory: true,
    ImageType: "Upload_Image",
    BannerImageType: "Upload_Image",
    BannerImageAddress: "",
    ImageAddress: "",
    IconLink: "",
    description: "",
    image: { url: "", public_id: "" },
    banner: { url: "", public_id: "" },

    // NEW fields
    slug: "",
    sortOrder: 0,
    status: "active",

    // SEO fields (already present if you used previous snippet)
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",

    // Parent category (optional)
    parentCategory: "",
  },

  validationSchema: Yup.object({
    categoryName: Yup.string().required("Category Name is required!"),
    description: Yup.string().max(1000, "Description cannot exceed 500 characters"),
    // slug rules: lowercase letters, numbers, -, and / (for nested)
    slug: Yup.string()
      .matches(
        /^[a-z0-9\-\/]*$/,
        "Slug can only contain lowercase letters, numbers, dashes and slashes"
      )
      .max(200, "Slug too long")
      .nullable(),
    sortOrder: Yup.number()
      .typeError("Sort order must be a number")
      .min(0, "Sort order cannot be negative")
      .max(100000, "Sort order too large")
      .nullable(),
    status: Yup.string()
      .oneOf(["active", "inactive"], "Invalid status")
      .required("Status is required"),
    metaTitle: Yup.string().max(60, "Meta Title should not exceed 60 characters").nullable(),
    metaDescription: Yup.string()
      .max(160, "Meta Description should not exceed 160 characters")
      .nullable(),
    metaKeywords: Yup.string().max(200, "Meta Keywords should not exceed 200 characters").nullable(),
    parentCategory: Yup.string().nullable(),
  }),

  onSubmit: async (values, { resetForm, setErrors, setSubmitting }) => {
    setSubmitting(true);
    const toastId = toast.loading("Creating...");

    try {
      // Build start/end times
      const startTime = `${values.startHour}:${values.startMinute} ${values.startPeriod}`;
      const endTime = `${values.endHour}:${values.endMinute} ${values.endPeriod}`;

      // Final slug fallback:
      let finalSlug = values.slug && values.slug.trim() ? values.slug.trim() : "";
      if (!finalSlug && values.categoryName) {
        // if parentCategory exists and has slug, construct nested slug
        let baseSlug = slugify(values.categoryName);
        if (values.parentCategory && Array.isArray(categories) && categories.length > 0) {
          const parent = categories.find((c) => c._id === values.parentCategory);
          if (parent?.slug) finalSlug = `${parent.slug}/${baseSlug}`;
          else finalSlug = baseSlug;
        } else {
          finalSlug = baseSlug;
        }
      } else {
        finalSlug = slugify(finalSlug);
      }

      const dataToSend = {
        ...values,
        slug: finalSlug,
        sortOrder: Number(values.sortOrder || 0),
        status: values.status || "active",
        startTime,
        endTime,
      };

      const res = await axios.post(`${backendUrl}/api/category`, dataToSend, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      toast.dismiss(toastId);
      toast.success(res.data.message || "Category created");

      // refresh & reset
      FetchCategory();
      HandleFetchCategory && HandleFetchCategory();
      setCategoryCount((prev) => prev + 1);
      setReload((prev) => !prev);
      resetForm();
      setCategoryFormToggle(false);
      onSuccess && onSuccess();
    } catch (error) {
      toast.dismiss(toastId);

      // If backend returned field-level validation errors as an object e.g. { slug: '...', categoryName: '...' }
      const serverErrors = error?.response?.data?.errors;
      if (serverErrors && typeof serverErrors === "object") {
        setErrors(serverErrors);
      } else {
        // fallback message
        toast.error(error?.response?.data?.message || "Error creating category");
      }
    } finally {
      setSubmitting(false);
    }
  },
});

  //Upload Image
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // ✅ Check file size (2MB = 2 * 1024 * 1024 bytes)
    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error("Image size should be under 2MB");
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine"); // replace with your preset
    formData.append("folder", "items"); // optional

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
        setUploadedUrl(data.secure_url); // show preview

        // ✅ set both in Formik
        formik.setFieldValue("image", {
          url: data.secure_url,
          public_id: data.public_id,
        });
      } else {
        toast.error("Image upload failed");
      }
    } catch (err) {
      toast.error("Upload failed");
      console.error("Cloudinary error", err);
    } finally {
      setUploading(false);
    }
  };
  //Upload Banner
  const handleBannerFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // ✅ Check file size (2MB = 2 * 1024 * 1024 bytes)
    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error("Image size should be under 2MB");
      return;
    }

    setBannerUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine"); // replace with your preset
    formData.append("folder", "items"); // optional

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
        setUploadedUrl(data.secure_url); // show preview

        // ✅ set both in Formik
        formik.setFieldValue("banner", {
          url: data.secure_url,
          public_id: data.public_id,
        });
      } else {
        toast.error("Banner Image upload failed");
      }
    } catch (err) {
      toast.error("Upload failed");
      console.error("Cloudinary error", err);
    } finally {
      setBannerUploading(false);
    }
  };
  //Update Form
  //Update Session
  const handleUpdateFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine"); // Cloudinary preset
    formData.append("folder", "items"); // Optional: upload to specific folder

    try {
      // ✅ Check file size (2MB = 2 * 1024 * 1024 bytes)
      const maxSize = 2 * 1024 * 1024;
      if (file.size > maxSize) {
        toast.error("Image size should be under 2MB");
        return;
      }

      setUploading(true);
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload`,
        formData
      );

      const uploadedImage = {
        url: response.data.secure_url,
        public_id: response.data.public_id,
      };

      setUploadedUrl(uploadedImage.url); // preview
      Updateformik.setFieldValue("image", uploadedImage); // full object
    } catch (err) {
      console.error("Image upload failed", err);
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  };
  const handleBannerUpdateFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine"); // Cloudinary preset
    formData.append("folder", "items"); // Optional: upload to specific folder

    try {
      // ✅ Check file size (2MB = 2 * 1024 * 1024 bytes)
      const maxSize = 2 * 1024 * 1024;
      if (file.size > maxSize) {
        toast.error("Image size should be under 2MB");
        return;
      }

      setBannerUploading(true);
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload`,
        formData
      );

      const uploadedImage = {
        url: response.data.secure_url,
        public_id: response.data.public_id,
      };

      setUploadedUrl(uploadedImage.url); // preview
      Updateformik.setFieldValue("banner", uploadedImage); // full object
    } catch (err) {
      console.error("Banner Image upload failed", err);
      toast.error("Banner Image upload failed");
    } finally {
      setBannerUploading(false);
    }
  };
  const Updateformik = useFormik({
    initialValues: {
      shopUsername: data?.shopUsername || "",
      categoryName: data?.categoryName || "",
      categoryImageName: data?.categoryImageName || "",
      availableDays: data?.availableDays || "",
      startHour: "06",
      startMinute: "00",
      startPeriod: "AM",
      endHour: "11",
      endMinute: "59",
      endPeriod: "AM",
      startTime: data?.startTime || "",
      endTime: data?.endTime || "",
      showCategory: data?.showCategory || "",
      ImageType: data?.ImageType || "",
      BannerImageType: data?.BannerImageType || "",
      BannerImageAddress: data?.BannerImageAddress || "",
      image: {
        url: data?.image?.url || "",
        public_id: data?.image?.public_id || "",
      },
      banner: {
        url: data?.banner?.url || "",
        public_id: data?.banner?.public_id || "",
      },
      ImageAddress: data?.ImageAddress || "",
      IconLink: data?.IconLink || "",
      description: data?.description || "",
    },
    enableReinitialize: true, // <- This is mandatory for edit mode

    validationSchema: Yup.object({
      categoryName: Yup.string().required("Category name is required"),
      availableDays: Yup.array()
        .of(Yup.string())
        .min(1, "Select at least one day"),
      startTime: Yup.string().required("Start time is required"),
      endTime: Yup.string().required("End time is required"),
      // image: Yup.object({
      //   url: Yup.string().url().required("Image is required"),
      //   public_id: Yup.string().required("Image public_id is required"),
      // }),
    }),

    onSubmit: async (values, { resetForm }) => {
      const toastId = toast.loading("Updating...");
      const startTime = `
        ${values.startHour} :
        ${values.startMinute}
        ${values.startPeriod}`;

      const endTime = `
        ${values.endHour}:
        ${values.endMinute} 
        ${values.endPeriod}
`;
      try {
        const payload = {
          ...values,
          startTime,
          endTime,
          // image: uploadedUrl || values.image, // fallback to original if no new image uploaded
        };

        const res = await axios.put(
          `${backendUrl}/api/category/update-singleCategory/${SingleCategoryId}`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            withCredentials: true,
          }
        );
        toast.dismiss(toastId);
        toast.success(res.data.message || "Category updated successfully!");
        setSeletedCategory(res.data?.data);
        resetForm();
        setReload((prev) => !prev); // refresh list
        // setSelectedCategory(res.data?.category);

        setTimeout(() => {
          setCategoryEditFormToggle(false); // close the edit form
        }, 1000);

        onSuccess && onSuccess(); // callback (optional)
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(error?.response?.data?.message || "Error updating item");
      }
    },
  });

  //auto image
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipText, setTooltipText] = useState("Search Image");
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [bannerUploading, setBannerUploading] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const baseSlug = formik.values.categoryName
      ?.toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "") // remove special chars
      .replace(/\s+/g, "-"); // spaces -> dashes

    if (
      baseSlug &&
      (!formik.touched.slug || !formik.values.slug) // only auto-update if not touched
    ) {
      if (formik.values.parentCategory) {
        // find parent category slug
        const parent = categories.find(
          (c) => c._id === formik.values.parentCategory
        );
        if (parent?.slug) {
          formik.setFieldValue("slug", `${parent.slug}/${baseSlug}`);
        } else {
          formik.setFieldValue("slug", baseSlug);
        }
      } else {
        formik.setFieldValue("slug", baseSlug);
      }
    }
  }, [formik.values.categoryName, formik.values.parentCategory, categories]);

  const stopwords = [
    "the",
    "a",
    "an",
    "and",
    "or",
    "with",
    "to",
    "for",
    "of",
    "in",
    "on",
    "at",
    "by",
  ];

  useEffect(() => {
    // Auto-generate Meta Title
    if (
      formik.values.categoryName &&
      (!formik.touched.metaTitle || !formik.values.metaTitle)
    ) {
      formik.setFieldValue(
        "metaTitle",
        `Shop ${formik.values.categoryName} Online | MyShop`
      );
    }

    // Auto-generate Meta Description
    if (
      formik.values.categoryName &&
      formik.values.description &&
      (!formik.touched.metaDescription || !formik.values.metaDescription)
    ) {
      const shortDesc = formik.values.description.slice(0, 150);
      formik.setFieldValue(
        "metaDescription",
        `Discover ${formik.values.categoryName}: ${shortDesc}`
      );
    }

    // Auto-generate Meta Keywords
    if (
      (formik.values.categoryName || formik.values.description) &&
      (!formik.touched.metaKeywords || !formik.values.metaKeywords)
    ) {
      const text =
        (formik.values.categoryName || "") +
        " " +
        (formik.values.description || "");

      let words = text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, "") // remove special chars
        .split(/\s+/) // split into words
        .filter((w) => w.length > 2 && !stopwords.includes(w)); // remove stopwords

      let uniqueWords = [...new Set(words)].slice(0, 8); // keep first 8 unique

      formik.setFieldValue("metaKeywords", uniqueWords.join(", "));
    }
  }, [formik.values.categoryName, formik.values.description]);
  return (
    <>
      {CategoryFormToggle &&
        // <>
        //   <div className="category_container">
        //     <form
        //       onSubmit={formik.handleSubmit}
        //       className="p-4 space-y-4 form_container"
        //     >
        //       <h2 className="text-lg font-semibold">Add New Category</h2>
        //       <div
        //         className="close_form"
        //         onClick={() => setCategoryFormToggle(false)}
        //       >
        //         <IoMdClose />
        //       </div>

        //       <div className="form_group">
        //         <label>
        //           Product Category Name <sup className="text-red-500">*</sup>
        //         </label>
        //         <input
        //           type="text"
        //           name="categoryName"
        //           className="w-full border p-2"
        //           {...formik.getFieldProps("categoryName")}
        //         />
        //         {formik.touched.categoryName && formik.errors.categoryName && (
        //           <div className="text-red-500 text-sm">
        //             {formik.errors.categoryName}
        //           </div>
        //         )}
        //       </div>

        //       {shop[0]?.type == "Pure Veg Hotels" ||
        //       shop[0].type == "Non-Veg Specials" ||
        //       shop[0].type == "Both" ? (
        //         <>
        //           <div className="form_group">
        //             <label>Available Days</label>
        //             <div className="flex gap-3 flex-wrap">
        //               {availableDaysList.map((day) => (
        //                 <label key={day} className="flex gap-1 text-gray-800">
        //                   <input
        //                     type="checkbox"
        //                     name="availableDays"
        //                     value={day}
        //                     checked={formik.values.availableDays.includes(day)}
        //                     onChange={formik.handleChange}
        //                   />
        //                   {day}
        //                 </label>
        //               ))}
        //             </div>
        //             {formik.touched.availableDays &&
        //               formik.errors.availableDays && (
        //                 <div className="text-red-500 text-sm ">
        //                   {formik.errors.availableDays}
        //                 </div>
        //               )}
        //           </div>

        //           <div className="flex time_group">
        //             <div className="flex gap-1 flex-col form_group">
        //               <label htmlFor="startTime">Start Time</label>
        //               <div className="flex gap-1 text-gray-700">
        //                 <select
        //                   name="startHour"
        //                   value={formik.values.startHour}
        //                   onChange={formik.handleChange}
        //                 >
        //                   {Array.from({ length: 12 }, (_, i) => {
        //                     const hour = (i + 1).toString().padStart(2, "0");
        //                     return (
        //                       <option key={hour} value={hour}>
        //                         {hour}
        //                       </option>
        //                     );
        //                   })}
        //                 </select>

        //                 <select
        //                   name="startMinute"
        //                   value={formik.values.startMinute}
        //                   onChange={formik.handleChange}
        //                 >
        //                   {["00", "15", "30", "45"].map((min) => (
        //                     <option key={min} value={min}>
        //                       {min}
        //                     </option>
        //                   ))}
        //                 </select>

        //                 <select
        //                   name="startPeriod"
        //                   value={formik.values.startPeriod}
        //                   onChange={formik.handleChange}
        //                 >
        //                   <option value="AM">AM</option>
        //                   <option value="PM">PM</option>
        //                 </select>
        //               </div>
        //             </div>

        //             {/* End Time */}
        //             <div className="flex gap-1 flex-col  items-start ">
        //               <label htmlFor="endTime" className="text-gray-500">
        //                 End Time
        //               </label>
        //               <div className="flex gap-1 border-gray-500 text-gray-700">
        //                 <select
        //                   name="endHour"
        //                   value={formik.values.endHour}
        //                   onChange={formik.handleChange}
        //                 >
        //                   {Array.from({ length: 12 }, (_, i) => {
        //                     const hour = (i + 1).toString().padStart(2, "0");
        //                     return (
        //                       <option key={hour} value={hour}>
        //                         {hour}
        //                       </option>
        //                     );
        //                   })}
        //                 </select>

        //                 <select
        //                   name="endMinute"
        //                   value={formik.values.endMinute}
        //                   onChange={formik.handleChange}
        //                 >
        //                   {["00", "15", "30", "45"].map((min) => (
        //                     <option key={min} value={min}>
        //                       {min}
        //                     </option>
        //                   ))}
        //                 </select>

        //                 <select
        //                   name="endPeriod"
        //                   value={formik.values.endPeriod}
        //                   onChange={formik.handleChange}
        //                 >
        //                   <option value="AM">AM</option>
        //                   <option value="PM">PM</option>
        //                 </select>
        //               </div>
        //             </div>
        //           </div>
        //         </>
        //       ) : (
        //         <div className="form_group">
        //           <label>Category Description</label>

        //           <div className="relative w-full">
        //             <textarea
        //               name="description"
        //               cols="30"
        //               rows="5"
        //               placeholder="Write something about this category!"
        //               className="w-full border p-2 pr-16" // ✅ extra right padding so text won't overlap button
        //               {...formik.getFieldProps("description")}
        //             ></textarea>

        //             {/* Absolute Generate button inside textarea */}
        //             <div className="absolute top-2 right-4">
        //               <CategoryGenerate
        //                 backendUrl={backendUrl}
        //                 formik={formik}
        //               />
        //             </div>
        //           </div>

        //           {formik.touched.description && formik.errors.description && (
        //             <div className="text-red-500 text-sm">
        //               {formik.errors.description}
        //             </div>
        //           )}
        //         </div>
        //       )}

        //       {/* Toggle Select */}
        //       <div className="mb-4">
        //         <label
        //           htmlFor="uploadTarget"
        //           className="text-gray-700 font-medium"
        //         >
        //           Select Image Type
        //         </label>
        //         <select
        //           id="uploadTarget"
        //           value={activeUpload}
        //           onChange={(e) => setActiveUpload(e.target.value)}
        //           className="ml-2 border rounded-md px-2 py-1 border-gray-300 outline-none text-gray-600"
        //         >
        //           <option value="banner" className="text-gray-600">
        //             Category Banner
        //           </option>
        //           <option value="image" className="text-gray-600">
        //             Category Image
        //           </option>
        //         </select>
        //       </div>

        //       {activeUpload === "banner" && (
        //         <>
        //           <label htmlFor="image" className="text-gray-600">
        //             Category Banner
        //           </label>
        //           <div className="image_type">
        //             <div className="banner_type">
        //               <label htmlFor="BannerImageType">Image Type</label>
        //               <select
        //                 name="BannerImageType"
        //                 onBlur={formik.handleBlur}
        //                 onChange={formik.handleChange}
        //                 value={formik.values.BannerImageType}
        //               >
        //                 <option value="Upload_Image">Upload_Image</option>

        //                 <option value="Paste_Image_Address">
        //                   Paste_Image_Address
        //                 </option>
        //               </select>
        //             </div>
        //           </div>
        //           {/* //Image Upload */}
        //           {formik.values.BannerImageType == "Upload_Image" ? (
        //             <div className="my-1 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md">
        //               {bannerUploading ? (
        //                 <div className="text-blue-500 font-medium">
        //                   Uploading Banner...
        //                 </div>
        //               ) : (
        //                 <div className="flex w-full items-center justify-between">
        //                   <label className="cursor-pointer text-center w-50 text-gray-500 hover:text-gray-700 border-r-green-600 justify-center flex-col">
        //                     <div className="text-4xl mb-2">📷</div>
        //                     <span className="block text-sm font-medium">
        //                       Click to Upload Category Banner
        //                     </span>
        //                     <input
        //                       type="file"
        //                       accept="image/*"
        //                       onChange={handleBannerFileChange}
        //                       className="hidden"
        //                     />
        //                   </label>

        //                   <div className="flex flex-col justify-center items-center gap-1">
        //                     <img
        //                       src={
        //                         formik.values?.banner?.url ||
        //                         "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
        //                       }
        //                       alt="banner"
        //                       className="w-40 h-32 object-cover  shadow rounded-sm"
        //                     />
        //                     <p className="text-xs text-gray-500">
        //                       <sup className="text-red-500">*</sup>Only files up
        //                       to <strong>2MB</strong> are allowed.
        //                     </p>
        //                   </div>
        //                 </div>
        //               )}
        //             </div>
        //           ) : (
        //             ""
        //           )}
        //           {/* //ImageAddress Upload */}
        //           {formik.values.BannerImageType == "Paste_Image_Address" ? (
        //             <div className="form_group serviceImage">
        //               {/* <label htmlFor="ServiceImage">Service Icon</label> */}

        //               <label htmlFor="BannerImageType">
        //                 <img
        //                   src={
        //                     formik.values.BannerImageAddress != null &&
        //                     formik.values.BannerImageAddress != undefined &&
        //                     formik.values.BannerImageAddress.length > 0
        //                       ? formik.values.BannerImageAddress
        //                       : "https://img.freepik.com/free-vector/illustration-cloud-storage_53876-37579.jpg?t=st=1723314357~exp=1723317957~hmac=c0048a06d35bbbc842bf16e401a16913a6c3237aa9c0fce7bed26b10f401c942&w=996"
        //                   }
        //                   alt=""
        //                   className="w-auto h-32 object-cover  shadow rounded-sm"
        //                 />

        //                 {/* <i className="bx bxs-edit-location"></i> */}
        //               </label>
        //               <div className="form_group url_link_input_group relative">
        //                 <label htmlFor="BannerImageAddress">
        //                   Paste Image Address
        //                 </label>
        //                 <input
        //                   type="text"
        //                   placeholder="Eg :https://img.asistostech.com/free-photo/"
        //                   name="BannerImageAddress"
        //                   id="BannerImageAddress"
        //                   onBlur={formik.handleBlur}
        //                   onChange={formik.handleChange}
        //                   value={formik.values.BannerImageAddress}
        //                   className={
        //                     formik.errors.BannerImageAddress &&
        //                     formik.touched.BannerImageAddress
        //                       ? "input_error"
        //                       : "input_success"
        //                   }
        //                 />

        //                 <div className="error">
        //                   {formik.errors.BannerImageAddress}
        //                 </div>
        //               </div>
        //             </div>
        //           ) : (
        //             ""
        //           )}
        //         </>
        //       )}

        //       {activeUpload === "image" && (
        //         <>
        //           <label htmlFor="image" className="text-gray-600">
        //             Category Image
        //           </label>
        //           <div className="image_type">
        //             <div className="banner_type">
        //               <label htmlFor="ImageType">Image Type</label>
        //               <select
        //                 name="ImageType"
        //                 onBlur={formik.handleBlur}
        //                 onChange={formik.handleChange}
        //                 value={formik.values.ImageType}
        //               >
        //                 <option value="Upload_Image">Upload_Image</option>

        //                 <option value="Paste_Image_Address">
        //                   Paste_Image_Address
        //                 </option>
        //                 <option value="Icon_Link">Icon_Link</option>
        //               </select>
        //             </div>
        //           </div>
        //           {/* //Image Upload */}
        //           {formik.values.ImageType == "Upload_Image" ? (
        //             <div className="my-1 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md">
        //               {uploading ? (
        //                 <div className="text-blue-500 font-medium">
        //                   Uploading Image...
        //                 </div>
        //               ) : (
        //                 <div className="flex w-full items-center justify-between">
        //                   <label className="cursor-pointer text-center w-50 text-gray-500 hover:text-gray-700 border-r-green-600 justify-center flex-col">
        //                     <div className="text-4xl mb-2">📷</div>
        //                     <span className="block text-sm font-medium">
        //                       Click to Upload Category Image
        //                     </span>
        //                     <input
        //                       type="file"
        //                       accept="image/*"
        //                       onChange={handleFileChange}
        //                       className="hidden"
        //                     />
        //                   </label>

        //                   <div className="flex flex-col justify-center items-center gap-1">
        //                     <img
        //                       src={
        //                         formik.values?.image?.url ||
        //                         "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
        //                       }
        //                       alt="image"
        //                       className="w-40 h-32 object-cover  shadow rounded-sm"
        //                     />
        //                     <p className="text-xs text-gray-500">
        //                       <sup className="text-red-500">*</sup>Only files up
        //                       to <strong>2MB</strong> are allowed.
        //                     </p>
        //                   </div>
        //                 </div>
        //               )}
        //             </div>
        //           ) : (
        //             ""
        //           )}
        //           {/* //ImageAddress Upload */}
        //           {formik.values.ImageType == "Paste_Image_Address" ? (
        //             <div className="form_group serviceImage">
        //               {/* <label htmlFor="ServiceImage">Service Icon</label> */}

        //               <div className="flex justify-start place-items-start w-full gap-5">
        //                 <label
        //                   htmlFor="Image"
        //                   className="w-1/5 border border-gray-300 rounded-md"
        //                 >
        //                   <img
        //                     src={
        //                       formik.values.ImageAddress != null &&
        //                       formik.values.ImageAddress != undefined &&
        //                       formik.values.ImageAddress.length > 0
        //                         ? formik.values.ImageAddress
        //                         : "https://img.freepik.com/free-vector/illustration-cloud-storage_53876-37579.jpg?t=st=1723314357~exp=1723317957~hmac=c0048a06d35bbbc842bf16e401a16913a6c3237aa9c0fce7bed26b10f401c942&w=996"
        //                     }
        //                     alt=""
        //                     className={`w-full ${
        //                       images.length > 0 ? "h-[200px]" : ""
        //                     } object-contain bg-gray-50 rounded-md`}
        //                   />

        //                   {/* <i className="bx bxs-edit-location"></i> */}
        //                 </label>

        //                 <div className="flex flex-col justify-center gap-1 w-1/1 relative">
        //                   <label htmlFor="categoryImageName">
        //                     Enter Image Name to Search
        //                   </label>
        //                   <input
        //                     type="text"
        //                     placeholder="Eg : Apple image png"
        //                     name="categoryImageName"
        //                     id="categoryImageName"
        //                     onBlur={formik.handleBlur}
        //                     onChange={formik.handleChange}
        //                     value={formik.values.categoryImageName}
        //                     className={`
        //                 ${
        //                   formik.errors.categoryImageName &&
        //                   formik.touched.categoryImageName
        //                     ? "input_error"
        //                     : "input_success text-gray-600"
        //                 }
        //              `}
        //                   />
        //                   {/* Helper note */}
        //                   <p className="text-xs text-gray-500 mt-1">
        //                     🔍 Try keywords like{" "}
        //                     <span className="font-medium">"Banana png"</span>,{" "}
        //                     <span className="font-medium">
        //                       "Apple transparent"
        //                     </span>
        //                     , or{" "}
        //                     <span className="font-medium">
        //                       "Vegetable icon"
        //                     </span>{" "}
        //                     for better results.
        //                   </p>

        //                   <div className="absolute left-105 top-8">
        //                     <AutoImage
        //                       backendUrl={backendUrl}
        //                       formik={formik}
        //                       images={images}
        //                       setImages={setImages}
        //                       loading={loading}
        //                       setLoading={setLoading}
        //                       page={page}
        //                       setPage={setPage}
        //                       showTooltip={showTooltip}
        //                       setShowTooltip={setShowTooltip}
        //                       tooltipText={tooltipText}
        //                       setTooltipText={setTooltipText}
        //                       hasMore={hasMore}
        //                       setHasMore={setHasMore}
        //                       loaderRef={loaderRef}
        //                     />
        //                   </div>

        //                   {/* Image Gallery */}
        //                   {images.length > 0 && (
        //                     <>
        //                       <span className="pt-5 font-semibold text-md text-gray-800">
        //                         Select Your Perfect Image
        //                       </span>
        //                       <div className="w-1/1 flex flex-col items-center place-items-start justify-start gap-3 ">
        //                         <div className="grid grid-cols-8 gap-2 min-w-1/1 border border-gray-200 rounded-lg p-1 bg-white shadow-2xl  max-h-32 overflow-y-auto ">
        //                           {images.map((url, idx) => (
        //                             <img
        //                               key={idx}
        //                               src={url}
        //                               alt={`option-${idx}`}
        //                               className="w-30 h-30 object-contain border border-gray-400 rounded-md cursor-pointer hover:ring-1 hover:ring-green-500 transition"
        //                               onClick={() => {
        //                                 formik.setFieldValue(
        //                                   "ImageAddress",
        //                                   url
        //                                 );
        //                                 toast.success("Image selected ✅");
        //                               }}
        //                             />
        //                           ))}

        //                           {/* Infinite Scroll Loader */}
        //                           <div
        //                             ref={loaderRef}
        //                             className="col-span-3 flex justify-center py-2"
        //                           >
        //                             {loading && (
        //                               <span className="text-gray-500 text-sm">
        //                                 Loading...
        //                               </span>
        //                             )}
        //                             {!hasMore && (
        //                               <span className="text-gray-400 text-xs">
        //                                 No more results
        //                               </span>
        //                             )}
        //                           </div>
        //                         </div>
        //                       </div>
        //                     </>
        //                   )}
        //                 </div>
        //               </div>

        //               <div
        //                 className="form_group url_link_input_group relative w-full
        //           "
        //               >
        //                 <label htmlFor="ImageAddress">
        //                   Paste Image Address
        //                 </label>
        //                 <input
        //                   type="text"
        //                   placeholder="Eg :https://img.asistostech.com/free-photo/"
        //                   name="ImageAddress"
        //                   id="ImageAddress"
        //                   onBlur={formik.handleBlur}
        //                   onChange={formik.handleChange}
        //                   value={formik.values.ImageAddress}
        //                   className={
        //                     formik.errors.ImageAddress &&
        //                     formik.touched.ImageAddress
        //                       ? "input_error"
        //                       : "input_success"
        //                   }
        //                 />

        //                 <div className="error">
        //                   {formik.errors.ImageAddress}
        //                 </div>
        //               </div>
        //             </div>
        //           ) : (
        //             ""
        //           )}
        //           {/* //Icon_Tag Upload*/}
        //           {formik.values.ImageType == "Icon_Link" ? (
        //             <>
        //               <div className="form_group serviceImage">
        //                 <label htmlFor="Image">
        //                   <img
        //                     src={
        //                       formik.values.IconLink != null &&
        //                       formik.values.IconLink != undefined &&
        //                       formik.values.IconLink.length > 0
        //                         ? formik.values.IconLink
        //                         : "https://img.icons8.com/?size=100&id=OZzk5umGngVd&format=png&color=000000"
        //                     }
        //                     alt=""
        //                     className="icon_image"
        //                   />

        //                   {/* <i className="bx bxs-edit-location"></i> */}
        //                 </label>
        //                 <label htmlFor="IconLink">Paste Icon Link</label>
        //                 <input
        //                   type="text"
        //                   placeholder="Eg : https://img.icons8.com/?size=100&id=0W25y0EGmKP4&format=png&color=000000"
        //                   name="IconLink"
        //                   id="IconLink"
        //                   onBlur={formik.handleBlur}
        //                   onChange={formik.handleChange}
        //                   value={formik.values.IconLink}
        //                   className={
        //                     formik.errors.IconLink && formik.touched.IconLink
        //                       ? "input_error"
        //                       : "input_success"
        //                   }
        //                 />
        //                 <div className="error">{formik.errors.IconLink}</div>
        //               </div>
        //             </>
        //           ) : (
        //             ""
        //           )}
        //         </>
        //       )}

        //       <div className="form_group pt-3">
        //         <label className="flex gap-1.5">
        //           <input
        //             type="checkbox"
        //             name="showCategory"
        //             checked={formik.values.showCategory}
        //             onChange={formik.handleChange}
        //           />
        //           Show Category to Customers
        //         </label>
        //       </div>
        //       <div className="actions flex justify-end gap-4 w-full mt-6 ">
        //         {/* Save Button */}
        //         <button
        //           type="button"
        //           className={`mt-4 px-6 py-2  justify-end rounded bg-gray-600 text-white ${
        //             uploading
        //               ? "opacity-50 cursor-not-allowed"
        //               : "hover:bg-gray-700"
        //           }`}
        //           onClick={() => setCategoryFormToggle(false)}
        //         >
        //           Cancel
        //         </button>
        //         <button
        //           type="submit"
        //           disabled={uploading}
        //           className={`mt-4 px-6 py-2  justify-end rounded bg-green-600 text-white ${
        //             uploading
        //               ? "opacity-50 cursor-not-allowed"
        //               : "hover:bg-green-700"
        //           }`}
        //         >
        //           {uploading ? "Uploading..." : "Save"}
        //         </button>
        //       </div>
        //     </form>
        //   </div>
        // </>
        ""}
      {CategoryFormToggle && (
        <>
          <div className="category_container">
            <form
              onSubmit={formik.handleSubmit}
              className="p-4 space-y-4 form_container"
            >
              <h2 className="text-lg font-semibold">Add New Category</h2>
              <div
                className="close_form"
                onClick={() => setCategoryFormToggle(false)}
              >
                <IoMdClose />
              </div>

              {/* Category Name */}
              <div className="form_group">
                <label>
                  Product Category Name <sup className="text-red-500">*</sup>
                </label>
                <input
                  type="text"
                  name="categoryName"
                  className="w-full border p-2"
                  {...formik.getFieldProps("categoryName")}
                />
                {formik.touched.categoryName && formik.errors.categoryName && (
                  <div className="text-red-500 text-sm">
                    {formik.errors.categoryName}
                  </div>
                )}
              </div>

              {/* Existing Conditional Section (Available Days / Description) */}
              {shop[0]?.type == "Pure Veg Hotels" ||
              shop[0].type == "Non-Veg Specials" ||
              shop[0].type == "Both" ? (
                <>
                  {/* Available Days */}
                  <div className="form_group">
                    <label>Available Days</label>
                    <div className="flex gap-3 flex-wrap">
                      {availableDaysList.map((day) => (
                        <label key={day} className="flex gap-1 text-gray-800">
                          <input
                            type="checkbox"
                            name="availableDays"
                            value={day}
                            checked={formik.values.availableDays.includes(day)}
                            onChange={formik.handleChange}
                          />
                          {day}
                        </label>
                      ))}
                    </div>
                    {formik.touched.availableDays &&
                      formik.errors.availableDays && (
                        <div className="text-red-500 text-sm ">
                          {formik.errors.availableDays}
                        </div>
                      )}
                  </div>

                  {/* Start & End Time */}
                  <div className="flex time_group">
                    {/* Start */}
                    <div className="flex gap-1 flex-col form_group">
                      <label htmlFor="startTime">Start Time</label>
                      <div className="flex gap-1 text-gray-700">
                        <select
                          name="startHour"
                          value={formik.values.startHour}
                          onChange={formik.handleChange}
                        >
                          {Array.from({ length: 12 }, (_, i) => {
                            const hour = (i + 1).toString().padStart(2, "0");
                            return (
                              <option key={hour} value={hour}>
                                {hour}
                              </option>
                            );
                          })}
                        </select>

                        <select
                          name="startMinute"
                          value={formik.values.startMinute}
                          onChange={formik.handleChange}
                        >
                          {["00", "15", "30", "45"].map((min) => (
                            <option key={min} value={min}>
                              {min}
                            </option>
                          ))}
                        </select>

                        <select
                          name="startPeriod"
                          value={formik.values.startPeriod}
                          onChange={formik.handleChange}
                        >
                          <option value="AM">AM</option>
                          <option value="PM">PM</option>
                        </select>
                      </div>
                    </div>

                    {/* End */}
                    <div className="flex gap-1 flex-col  items-start ">
                      <label htmlFor="endTime" className="text-gray-500">
                        End Time
                      </label>
                      <div className="flex gap-1 border-gray-500 text-gray-700">
                        <select
                          name="endHour"
                          value={formik.values.endHour}
                          onChange={formik.handleChange}
                        >
                          {Array.from({ length: 12 }, (_, i) => {
                            const hour = (i + 1).toString().padStart(2, "0");
                            return (
                              <option key={hour} value={hour}>
                                {hour}
                              </option>
                            );
                          })}
                        </select>

                        <select
                          name="endMinute"
                          value={formik.values.endMinute}
                          onChange={formik.handleChange}
                        >
                          {["00", "15", "30", "45"].map((min) => (
                            <option key={min} value={min}>
                              {min}
                            </option>
                          ))}
                        </select>

                        <select
                          name="endPeriod"
                          value={formik.values.endPeriod}
                          onChange={formik.handleChange}
                        >
                          <option value="AM">AM</option>
                          <option value="PM">PM</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="form_group">
                  <label>Category Description</label>
                  <div className="relative w-full">
                    <textarea
                      name="description"
                      cols="30"
                      rows="5"
                      placeholder="Write something about this category!"
                      className="w-full border p-2 pr-16"
                      {...formik.getFieldProps("description")}
                    ></textarea>
                    <div className="absolute top-2 right-4">
                      <CategoryGenerate
                        backendUrl={backendUrl}
                        formik={formik}
                      />
                    </div>
                  </div>
                  {formik.touched.description && formik.errors.description && (
                    <div className="text-red-500 text-sm">
                      {formik.errors.description}
                    </div>
                  )}
                </div>
              )}

              {/* Slug */}
              <div className="form_group">
                <label htmlFor="slug">Slug / URL Handle</label>
                <input
                  type="text"
                  name="slug"
                  id="slug"
                  placeholder="e.g. electronics"
                  className="w-full border p-2"
                  {...formik.getFieldProps("slug")}
                />
                {formik.touched.slug && formik.errors.slug && (
                  <div className="text-red-500 text-sm">
                    {formik.errors.slug}
                  </div>
                )}
                <p className="text-xs text-gray-500">
                  Auto-generated from name, but editable
                </p>
              </div>

              {/* Parent Category - only show if categories exist */}
              {categories.length > 0 && (
                <div className="form_group">
                  <label htmlFor="parentCategory">Parent Category</label>
                  <select
                    name="parentCategory"
                    id="parentCategory"
                    value={formik.values.parentCategory}
                    onChange={formik.handleChange}
                    className="w-full border p-2"
                  >
                    <option value="">None (Top Level)</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.categoryName}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Upload Section */}
              {/* ... keep your full image/banner upload logic here ... */}
              {/* Toggle Select */}
              <div className="mb-4">
                <label
                  htmlFor="uploadTarget"
                  className="text-gray-700 font-medium"
                >
                  Select Image Type
                </label>
                <select
                  id="uploadTarget"
                  value={activeUpload}
                  onChange={(e) => setActiveUpload(e.target.value)}
                  className="ml-2 border rounded-md px-2 py-1 border-gray-300 outline-none text-gray-600"
                >
                  <option value="banner" className="text-gray-600">
                    Category Banner
                  </option>
                  <option value="image" className="text-gray-600">
                    Category Image
                  </option>
                </select>
              </div>

              {activeUpload === "banner" && (
                <>
                  <label htmlFor="image" className="text-gray-600">
                    Category Banner
                  </label>
                  <div className="image_type">
                    <div className="banner_type">
                      <label htmlFor="BannerImageType">Image Type</label>
                      <select
                        name="BannerImageType"
                        onBlur={formik.handleBlur}
                        onChange={formik.handleChange}
                        value={formik.values.BannerImageType}
                      >
                        <option value="Upload_Image">Upload_Image</option>

                        <option value="Paste_Image_Address">
                          Paste_Image_Address
                        </option>
                      </select>
                    </div>
                  </div>
                  {/* //Image Upload */}
                  {formik.values.BannerImageType == "Upload_Image" ? (
                    <div className="my-1 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md">
                      {bannerUploading ? (
                        <div className="text-blue-500 font-medium">
                          Uploading Banner...
                        </div>
                      ) : (
                        <div className="flex w-full items-center justify-between">
                          <label className="cursor-pointer text-center w-50 text-gray-500 hover:text-gray-700 border-r-green-600 justify-center flex-col">
                            <div className="text-4xl mb-2">📷</div>
                            <span className="block text-sm font-medium">
                              Click to Upload Category Banner
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleBannerFileChange}
                              className="hidden"
                            />
                          </label>

                          <div className="flex flex-col justify-center items-center gap-1">
                            <img
                              src={
                                formik.values?.banner?.url ||
                                "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
                              }
                              alt="banner"
                              className="w-40 h-32 object-cover  shadow rounded-sm"
                            />
                            <p className="text-xs text-gray-500">
                              <sup className="text-red-500">*</sup>Only files up
                              to <strong>2MB</strong> are allowed.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    ""
                  )}
                  {/* //ImageAddress Upload */}
                  {formik.values.BannerImageType == "Paste_Image_Address" ? (
                    <div className="form_group serviceImage">
                      {/* <label htmlFor="ServiceImage">Service Icon</label> */}

                      <label htmlFor="BannerImageType">
                        <img
                          src={
                            formik.values.BannerImageAddress != null &&
                            formik.values.BannerImageAddress != undefined &&
                            formik.values.BannerImageAddress.length > 0
                              ? formik.values.BannerImageAddress
                              : "https://img.freepik.com/free-vector/illustration-cloud-storage_53876-37579.jpg?t=st=1723314357~exp=1723317957~hmac=c0048a06d35bbbc842bf16e401a16913a6c3237aa9c0fce7bed26b10f401c942&w=996"
                          }
                          alt=""
                          className="w-auto h-32 object-cover  shadow rounded-sm"
                        />

                        {/* <i className="bx bxs-edit-location"></i> */}
                      </label>
                      <div className="form_group url_link_input_group relative">
                        <label htmlFor="BannerImageAddress">
                          Paste Image Address
                        </label>
                        <input
                          type="text"
                          placeholder="Eg :https://img.asistostech.com/free-photo/"
                          name="BannerImageAddress"
                          id="BannerImageAddress"
                          onBlur={formik.handleBlur}
                          onChange={formik.handleChange}
                          value={formik.values.BannerImageAddress}
                          className={
                            formik.errors.BannerImageAddress &&
                            formik.touched.BannerImageAddress
                              ? "input_error"
                              : "input_success"
                          }
                        />

                        <div className="error">
                          {formik.errors.BannerImageAddress}
                        </div>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </>
              )}

              {activeUpload === "image" && (
                <>
                  <label htmlFor="image" className="text-gray-600">
                    Category Image
                  </label>
                  <div className="image_type">
                    <div className="banner_type">
                      <label htmlFor="ImageType">Image Type</label>
                      <select
                        name="ImageType"
                        onBlur={formik.handleBlur}
                        onChange={formik.handleChange}
                        value={formik.values.ImageType}
                      >
                        <option value="Upload_Image">Upload_Image</option>

                        <option value="Paste_Image_Address">
                          Paste_Image_Address
                        </option>
                        <option value="Icon_Link">Icon_Link</option>
                      </select>
                    </div>
                  </div>
                  {/* //Image Upload */}
                  {formik.values.ImageType == "Upload_Image" ? (
                    <div className="my-1 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md">
                      {uploading ? (
                        <div className="text-blue-500 font-medium">
                          Uploading Image...
                        </div>
                      ) : (
                        <div className="flex w-full items-center justify-between">
                          <label className="cursor-pointer text-center w-50 text-gray-500 hover:text-gray-700 border-r-green-600 justify-center flex-col">
                            <div className="text-4xl mb-2">📷</div>
                            <span className="block text-sm font-medium">
                              Click to Upload Category Image
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                            />
                          </label>

                          <div className="flex flex-col justify-center items-center gap-1">
                            <img
                              src={
                                formik.values?.image?.url ||
                                "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
                              }
                              alt="image"
                              className="w-40 h-32 object-cover  shadow rounded-sm"
                            />
                            <p className="text-xs text-gray-500">
                              <sup className="text-red-500">*</sup>Only files up
                              to <strong>2MB</strong> are allowed.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    ""
                  )}
                  {/* //ImageAddress Upload */}
                  {formik.values.ImageType == "Paste_Image_Address" ? (
                    <div className="form_group serviceImage">
                      {/* <label htmlFor="ServiceImage">Service Icon</label> */}

                      <div className="flex justify-start place-items-start w-full gap-5">
                        <label
                          htmlFor="Image"
                          className="w-1/5 border border-gray-300 rounded-md"
                        >
                          <img
                            src={
                              formik.values.ImageAddress != null &&
                              formik.values.ImageAddress != undefined &&
                              formik.values.ImageAddress.length > 0
                                ? formik.values.ImageAddress
                                : "https://img.freepik.com/free-vector/illustration-cloud-storage_53876-37579.jpg?t=st=1723314357~exp=1723317957~hmac=c0048a06d35bbbc842bf16e401a16913a6c3237aa9c0fce7bed26b10f401c942&w=996"
                            }
                            alt=""
                            className={`w-full ${
                              images.length > 0 ? "h-[200px]" : ""
                            } object-contain bg-gray-50 rounded-md`}
                          />

                          {/* <i className="bx bxs-edit-location"></i> */}
                        </label>

                        <div className="flex flex-col justify-center gap-1 w-1/1 relative">
                          <label htmlFor="categoryImageName">
                            Enter Image Name to Search
                          </label>
                          <input
                            type="text"
                            placeholder="Eg : Apple image png"
                            name="categoryImageName"
                            id="categoryImageName"
                            onBlur={formik.handleBlur}
                            onChange={formik.handleChange}
                            value={formik.values.categoryImageName}
                            className={`
                        ${
                          formik.errors.categoryImageName &&
                          formik.touched.categoryImageName
                            ? "input_error"
                            : "input_success text-gray-600"
                        }
                     `}
                          />
                          {/* Helper note */}
                          <p className="text-xs text-gray-500 mt-1">
                            🔍 Try keywords like{" "}
                            <span className="font-medium">"Banana png"</span>,{" "}
                            <span className="font-medium">
                              "Apple transparent"
                            </span>
                            , or{" "}
                            <span className="font-medium">
                              "Vegetable icon"
                            </span>{" "}
                            for better results.
                          </p>

                          <div className="absolute left-105 top-8">
                            <AutoImage
                              backendUrl={backendUrl}
                              formik={formik}
                              images={images}
                              setImages={setImages}
                              loading={loading}
                              setLoading={setLoading}
                              page={page}
                              setPage={setPage}
                              showTooltip={showTooltip}
                              setShowTooltip={setShowTooltip}
                              tooltipText={tooltipText}
                              setTooltipText={setTooltipText}
                              hasMore={hasMore}
                              setHasMore={setHasMore}
                              loaderRef={loaderRef}
                            />
                          </div>

                          {/* Image Gallery */}
                          {images.length > 0 && (
                            <>
                              <span className="pt-5 font-semibold text-md text-gray-800">
                                Select Your Perfect Image
                              </span>
                              <div className="w-1/1 flex flex-col items-center place-items-start justify-start gap-3 ">
                                <div className="grid grid-cols-8 gap-2 min-w-1/1 border border-gray-200 rounded-lg p-1 bg-white shadow-2xl  max-h-32 overflow-y-auto ">
                                  {images.map((url, idx) => (
                                    <img
                                      key={idx}
                                      src={url}
                                      alt={`option-${idx}`}
                                      className="w-30 h-30 object-contain border border-gray-400 rounded-md cursor-pointer hover:ring-1 hover:ring-green-500 transition"
                                      onClick={() => {
                                        formik.setFieldValue(
                                          "ImageAddress",
                                          url
                                        );
                                        toast.success("Image selected ✅");
                                      }}
                                    />
                                  ))}

                                  {/* Infinite Scroll Loader */}
                                  <div
                                    ref={loaderRef}
                                    className="col-span-3 flex justify-center py-2"
                                  >
                                    {loading && (
                                      <span className="text-gray-500 text-sm">
                                        Loading...
                                      </span>
                                    )}
                                    {!hasMore && (
                                      <span className="text-gray-400 text-xs">
                                        No more results
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      <div
                        className="form_group url_link_input_group relative w-full
                  "
                      >
                        <label htmlFor="ImageAddress">
                          Paste Image Address
                        </label>
                        <input
                          type="text"
                          placeholder="Eg :https://img.asistostech.com/free-photo/"
                          name="ImageAddress"
                          id="ImageAddress"
                          onBlur={formik.handleBlur}
                          onChange={formik.handleChange}
                          value={formik.values.ImageAddress}
                          className={
                            formik.errors.ImageAddress &&
                            formik.touched.ImageAddress
                              ? "input_error"
                              : "input_success"
                          }
                        />

                        <div className="error">
                          {formik.errors.ImageAddress}
                        </div>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                  {/* //Icon_Tag Upload*/}
                  {formik.values.ImageType == "Icon_Link" ? (
                    <>
                      <div className="form_group serviceImage">
                        <label htmlFor="Image">
                          <img
                            src={
                              formik.values.IconLink != null &&
                              formik.values.IconLink != undefined &&
                              formik.values.IconLink.length > 0
                                ? formik.values.IconLink
                                : "https://img.icons8.com/?size=100&id=OZzk5umGngVd&format=png&color=000000"
                            }
                            alt=""
                            className="icon_image"
                          />

                          {/* <i className="bx bxs-edit-location"></i> */}
                        </label>
                        <label htmlFor="IconLink">Paste Icon Link</label>
                        <input
                          type="text"
                          placeholder="Eg : https://img.icons8.com/?size=100&id=0W25y0EGmKP4&format=png&color=000000"
                          name="IconLink"
                          id="IconLink"
                          onBlur={formik.handleBlur}
                          onChange={formik.handleChange}
                          value={formik.values.IconLink}
                          className={
                            formik.errors.IconLink && formik.touched.IconLink
                              ? "input_error"
                              : "input_success"
                          }
                        />
                        <div className="error">{formik.errors.IconLink}</div>
                      </div>
                    </>
                  ) : (
                    ""
                  )}
                </>
              )}

              {/* SEO Section */}
              <div className="form_group">
                <h3 className="text-md font-semibold text-gray-700">
                  SEO Settings
                </h3>

                <label htmlFor="metaTitle">Meta Title</label>
                <input
                  type="text"
                  name="metaTitle"
                  id="metaTitle"
                  className="w-full border p-2"
                  {...formik.getFieldProps("metaTitle")}
                />

                <label htmlFor="metaDescription">Meta Description</label>
                <textarea
                  name="metaDescription"
                  id="metaDescription"
                  rows="3"
                  className="w-full border p-2"
                  {...formik.getFieldProps("metaDescription")}
                ></textarea>

                <label htmlFor="metaKeywords">Meta Keywords</label>
                <input
                  type="text"
                  name="metaKeywords"
                  id="metaKeywords"
                  className="w-full border p-2"
                  {...formik.getFieldProps("metaKeywords")}
                />
                <p className="text-xs text-gray-500">
                  Suggested automatically. You can still edit manually.
                </p>
              </div>

              {/* Sort Order */}
              <div className="form_group">
                <label htmlFor="sortOrder">Sort Order</label>
                <input
                  type="number"
                  name="sortOrder"
                  id="sortOrder"
                  placeholder="0"
                  className="w-32 border p-2"
                  {...formik.getFieldProps("sortOrder")}
                />
                <p className="text-xs text-gray-500">
                  Lower numbers show first in listings
                </p>
              </div>

              {/* Status */}
              <div className="form_group flex items-center gap-2">
                <label htmlFor="status">Status</label>
                <select
                  name="status"
                  id="status"
                  value={formik.values.status}
                  onChange={formik.handleChange}
                  className="border p-2"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              {/* Show Category Toggle */}
              <div className="form_group pt-3">
                <label className="flex gap-1.5">
                  <input
                    type="checkbox"
                    name="showCategory"
                    checked={formik.values.showCategory}
                    onChange={formik.handleChange}
                  />
                  Show Category to Customers
                </label>
              </div>

              {/* Actions */}
              <div className="actions flex justify-end gap-4 w-full mt-6 ">
                <button
                  type="button"
                  className={`mt-4 px-6 py-2  justify-end rounded bg-gray-600 text-white ${
                    uploading
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-gray-700"
                  }`}
                  onClick={() => setCategoryFormToggle(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className={`mt-4 px-6 py-2  justify-end rounded bg-green-600 text-white ${
                    uploading
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-green-700"
                  }`}
                >
                  {uploading ? "Uploading..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {CategoryEditFormToggle && (
        <>
          <div className="category_container">
            <form
              onSubmit={Updateformik.handleSubmit}
              className="p-4 space-y-4 form_container"
            >
              <h2 className="text-lg font-semibold">Edit Category</h2>
              <div
                className="close_form"
                onClick={() => setCategoryEditFormToggle(false)}
              >
                <IoMdClose />
              </div>

              <div className="form_group">
                <label>Category Name</label>
                <input
                  type="text"
                  name="categoryName"
                  className="w-full border-none focus:outline-none focus:border-none p-2  text-gray-500 "
                  {...Updateformik.getFieldProps("categoryName")}
                  // value={Updateformik.values.categoryName}
                />
                {formik.touched.Updateformik && formik.errors.Updateformik && (
                  <div className="text-red-500 text-sm">
                    {formik.errors.Updateformik}
                  </div>
                )}
              </div>

              {shop[0]?.type == "Pure Veg Hotels" ||
              shop[0].type == "Non-Veg Specials" ||
              shop[0].type == "Both" ? (
                <>
                  <div className="form_group">
                    <label>Available Days</label>
                    <div className="flex gap-3 flex-wrap">
                      {availableDaysList.map((day) => (
                        <label key={day} className="flex gap-1 text-gray-800">
                          <input
                            type="checkbox"
                            name="availableDays"
                            value={day}
                            checked={Updateformik.values.availableDays.includes(
                              day
                            )}
                            onChange={Updateformik.handleChange}
                          />
                          {day}
                        </label>
                      ))}
                    </div>
                    {Updateformik.touched.availableDays &&
                      Updateformik.errors.availableDays && (
                        <div className="text-red-500 text-sm ">
                          {Updateformik.errors.availableDays}
                        </div>
                      )}
                  </div>

                  <div className="flex time_group">
                    <div className="flex gap-1 flex-col form_group">
                      <label htmlFor="startTime">Start Time</label>
                      <div className="flex gap-1 text-gray-700">
                        <select
                          name="startHour"
                          value={Updateformik.values.startHour}
                          onChange={Updateformik.handleChange}
                        >
                          {Array.from({ length: 12 }, (_, i) => {
                            const hour = (i + 1).toString().padStart(2, "0");
                            return (
                              <option key={hour} value={hour}>
                                {hour}
                              </option>
                            );
                          })}
                        </select>

                        <select
                          name="startMinute"
                          value={Updateformik.values.startMinute}
                          onChange={Updateformik.handleChange}
                        >
                          {["00", "15", "30", "45"].map((min) => (
                            <option key={min} value={min}>
                              {min}
                            </option>
                          ))}
                        </select>

                        <select
                          name="startPeriod"
                          value={Updateformik.values.startPeriod}
                          onChange={Updateformik.handleChange}
                        >
                          <option value="AM">AM</option>
                          <option value="PM">PM</option>
                        </select>
                      </div>
                    </div>

                    {/* End Time */}
                    <div className="flex gap-1 flex-col  items-start ">
                      <label htmlFor="endTime" className="text-gray-500">
                        End Time
                      </label>
                      <div className="flex gap-1 border-gray-500 text-gray-700">
                        <select
                          name="endHour"
                          value={Updateformik.values.endHour}
                          onChange={Updateformik.handleChange}
                        >
                          {Array.from({ length: 12 }, (_, i) => {
                            const hour = (i + 1).toString().padStart(2, "0");
                            return (
                              <option key={hour} value={hour}>
                                {hour}
                              </option>
                            );
                          })}
                        </select>

                        <select
                          name="endMinute"
                          value={Updateformik.values.endMinute}
                          onChange={Updateformik.handleChange}
                        >
                          {["00", "15", "30", "45"].map((min) => (
                            <option key={min} value={min}>
                              {min}
                            </option>
                          ))}
                        </select>

                        <select
                          name="endPeriod"
                          value={Updateformik.values.endPeriod}
                          onChange={Updateformik.handleChange}
                        >
                          <option value="AM">AM</option>
                          <option value="PM">PM</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="form_group">
                  <label>Category Description</label>

                  <div className="relative w-full">
                    <textarea
                      name="description"
                      cols="30"
                      rows="5"
                      placeholder="Write something about this category!"
                      className="w-full border p-2 pr-16" // ✅ extra right padding so text won't overlap button
                      {...Updateformik.getFieldProps("description")}
                    ></textarea>

                    {/* Absolute Generate button inside textarea */}
                    <div className="absolute top-2 right-4">
                      <UpdateCategoryGenerate
                        backendUrl={backendUrl}
                        Updateformik={Updateformik}
                      />
                    </div>
                  </div>
                  {Updateformik.touched.description &&
                    Updateformik.errors.description && (
                      <div className="text-red-500 text-sm">
                        {Updateformik.errors.description}
                      </div>
                    )}
                </div>
              )}

              {/* Toggle Select */}
              <div className="mb-4">
                <label
                  htmlFor="uploadTarget"
                  className="text-gray-700 font-medium"
                >
                  Select Image Type
                </label>
                <select
                  id="uploadTarget"
                  value={activeUpload}
                  onChange={(e) => setActiveUpload(e.target.value)}
                  className="ml-2 border rounded-md px-2 py-1 border-gray-300 outline-none text-gray-600"
                >
                  <option value="banner" className="text-gray-600">
                    Category Banner
                  </option>
                  <option value="image" className="text-gray-600">
                    Category Image
                  </option>
                </select>
              </div>

              {activeUpload === "banner" && (
                <>
                  <label htmlFor="image" className="text-gray-600">
                    Category Banner
                  </label>
                  <div className="image_type">
                    <div className="banner_type">
                      <label htmlFor="BannerImageType">Image Type</label>
                      <select
                        name="BannerImageType"
                        onBlur={Updateformik.handleBlur}
                        onChange={Updateformik.handleChange}
                        value={Updateformik.values.BannerImageType}
                      >
                        <option value="Upload_Image">Upload_Image</option>

                        <option value="Paste_Image_Address">
                          Paste_Image_Address
                        </option>
                      </select>
                    </div>
                  </div>
                  {/* //Image Upload */}
                  {Updateformik.values.BannerImageType == "Upload_Image" ? (
                    <div className="my-1 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md">
                      {bannerUploading ? (
                        <div className="text-blue-500 font-medium">
                          Uploading Banner...
                        </div>
                      ) : (
                        <div className="flex w-full items-center justify-between">
                          <label className="cursor-pointer text-center w-50 text-gray-500 hover:text-gray-700 border-r-green-600 justify-center flex-col">
                            <div className="text-4xl mb-2">📷</div>
                            <span className="block text-sm font-medium">
                              Click to Update Category Banner
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleBannerUpdateFileChange}
                              className="hidden"
                            />
                          </label>

                          <div className="flex flex-col justify-center items-center gap-1">
                            <img
                              src={
                                Updateformik.values?.banner?.url ||
                                "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
                              }
                              alt="banner"
                              className="w-40 h-32 object-cover  shadow rounded-sm"
                            />
                            <p className="text-xs text-gray-500">
                              <sup className="text-red-500">*</sup>Only files up
                              to <strong>2MB</strong> are allowed.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    ""
                  )}
                  {/* //ImageAddress Upload */}
                  {Updateformik.values.BannerImageType ==
                  "Paste_Image_Address" ? (
                    <div className="form_group serviceImage">
                      {/* <label htmlFor="ServiceImage">Service Icon</label> */}

                      <label htmlFor="BannerImageType">
                        <img
                          src={
                            Updateformik.values.BannerImageAddress != null &&
                            Updateformik.values.BannerImageAddress !=
                              undefined &&
                            Updateformik.values.BannerImageAddress.length > 0
                              ? Updateformik.values.BannerImageAddress
                              : "https://img.freepik.com/free-vector/illustration-cloud-storage_53876-37579.jpg?t=st=1723314357~exp=1723317957~hmac=c0048a06d35bbbc842bf16e401a16913a6c3237aa9c0fce7bed26b10f401c942&w=996"
                          }
                          alt=""
                        />

                        {/* <i className="bx bxs-edit-location"></i> */}
                      </label>
                      <div className="form_group url_link_input_group">
                        <label htmlFor="BannerImageAddress">
                          Paste Image Address
                        </label>
                        <input
                          type="text"
                          placeholder="Eg :https://img.asistostech.com/free-photo/"
                          name="BannerImageAddress"
                          id="BannerImageAddress"
                          onBlur={Updateformik.handleBlur}
                          onChange={Updateformik.handleChange}
                          value={Updateformik.values.BannerImageAddress}
                          className={
                            Updateformik.errors.BannerImageAddress &&
                            Updateformik.touched.BannerImageAddress
                              ? "input_error"
                              : "input_success"
                          }
                        />

                        <div className="error">
                          {Updateformik.errors.BannerImageAddress}
                        </div>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </>
              )}

              {activeUpload === "image" && (
                <>
                  <label htmlFor="image" className="text-gray-600">
                    Category Image
                  </label>
                  <div className="image_type">
                    <div className="banner_type">
                      <label htmlFor="ImageType">Image Type</label>
                      <select
                        name="ImageType"
                        onBlur={formik.handleBlur}
                        onChange={Updateformik.handleChange}
                        value={Updateformik.values.ImageType}
                      >
                        <option value="Upload_Image">Upload_Image</option>

                        <option value="Paste_Image_Address">
                          Paste_Image_Address
                        </option>
                        <option value="Icon_Link">Icon_Link</option>
                      </select>
                    </div>
                  </div>
                  {/* //Image Upload */}
                  {Updateformik.values.ImageType == "Upload_Image" ? (
                    <div className="my-1 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md">
                      {uploading ? (
                        <div className="text-blue-500 font-medium">
                          Uploading Image...
                        </div>
                      ) : (
                        <div className="flex w-full items-center justify-between">
                          <label className="cursor-pointer text-center w-50 text-gray-500 hover:text-gray-700 border-r-green-600 justify-center flex-col">
                            <div className="text-4xl mb-2">📷</div>
                            <span className="block text-sm font-medium">
                              Click to Update Category Image
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleUpdateFileChange}
                              className="hidden"
                            />
                          </label>

                          <div className="flex flex-col justify-center items-center gap-1">
                            <img
                              src={
                                Updateformik.values?.image?.url ||
                                "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
                              }
                              alt="image"
                              className="w-40 h-32 object-cover  shadow rounded-sm"
                            />
                            <p className="text-xs text-gray-500">
                              <sup className="text-red-500">*</sup>Only files up
                              to <strong>2MB</strong> are allowed.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    ""
                  )}

                  {/* //ImageAddress Upload */}
                  {Updateformik.values.ImageType == "Paste_Image_Address" ? (
                    <div className="form_group serviceImage">
                      {/* <label htmlFor="ServiceImage">Service Icon</label> */}

                      <div className="flex justify-start place-items-start w-full gap-5">
                        <label
                          htmlFor="Image"
                          className="w-1/5 border border-gray-300 rounded-md"
                        >
                          <img
                            src={
                              Updateformik.values.ImageAddress != null &&
                              Updateformik.values.ImageAddress != undefined &&
                              Updateformik.values.ImageAddress.length > 0
                                ? Updateformik.values.ImageAddress
                                : "https://img.freepik.com/free-vector/illustration-cloud-storage_53876-37579.jpg?t=st=1723314357~exp=1723317957~hmac=c0048a06d35bbbc842bf16e401a16913a6c3237aa9c0fce7bed26b10f401c942&w=996"
                            }
                            alt=""
                            className={`w-full ${
                              images.length > 0 ? "h-[200px]" : ""
                            } object-contain bg-gray-50 rounded-md`}
                          />

                          {/* <i className="bx bxs-edit-location"></i> */}
                        </label>

                        <div className="flex flex-col justify-center gap-1 w-1/1 relative">
                          <label htmlFor="categoryImageName">
                            Enter Image Name to Search
                          </label>
                          <input
                            type="text"
                            placeholder="Eg : Apple image png"
                            name="categoryImageName"
                            id="categoryImageName"
                            onBlur={Updateformik.handleBlur}
                            onChange={Updateformik.handleChange}
                            value={Updateformik.values.categoryImageName}
                            className={`
                        ${
                          Updateformik.errors.categoryImageName &&
                          Updateformik.touched.categoryImageName
                            ? "input_error"
                            : "input_success text-gray-600"
                        }
                     `}
                          />
                          {/* Helper note */}
                          <p className="text-xs text-gray-500 mt-1">
                            🔍 Try keywords like{" "}
                            <span className="font-medium">"Banana png"</span>,{" "}
                            <span className="font-medium">
                              "Apple transparent"
                            </span>
                            , or{" "}
                            <span className="font-medium">
                              "Vegetable icon"
                            </span>{" "}
                            for better results.
                          </p>

                          <div className="absolute left-105 top-8">
                            <UpdateAutoImage
                              backendUrl={backendUrl}
                              Updateformik={Updateformik}
                              images={images}
                              setImages={setImages}
                              loading={loading}
                              setLoading={setLoading}
                              page={page}
                              setPage={setPage}
                              showTooltip={showTooltip}
                              setShowTooltip={setShowTooltip}
                              tooltipText={tooltipText}
                              setTooltipText={setTooltipText}
                              hasMore={hasMore}
                              setHasMore={setHasMore}
                              loaderRef={loaderRef}
                            />
                          </div>

                          {/* Image Gallery */}
                          {images.length > 0 && (
                            <>
                              <span className="pt-5 font-semibold text-md text-gray-800">
                                Select Your Perfect Image
                              </span>
                              <div className="w-1/1 flex flex-col items-center place-items-start justify-start gap-3 ">
                                <div className="grid grid-cols-8 gap-2 min-w-1/1 border border-gray-200 rounded-lg  bg-white shadow-2xl max-h-32 overflow-y-auto p-1 ">
                                  {images.map((url, idx) => (
                                    <img
                                      key={idx}
                                      src={url}
                                      alt={`option-${idx}`}
                                      className="w-30 h-30 object-contain border border-gray-400 rounded-md cursor-pointer hover:ring-1 hover:ring-green-500 transition"
                                      onClick={() => {
                                        Updateformik.setFieldValue(
                                          "ImageAddress",
                                          url
                                        );
                                        toast.success("Image selected ✅");
                                      }}
                                    />
                                  ))}

                                  {/* Infinite Scroll Loader */}
                                  <div
                                    ref={loaderRef}
                                    className="col-span-3 flex justify-center py-2"
                                  >
                                    {loading && (
                                      <span className="text-gray-500 text-sm">
                                        Loading...
                                      </span>
                                    )}
                                    {!hasMore && (
                                      <span className="text-gray-400 text-xs">
                                        No more results
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      <div
                        className="form_group url_link_input_group relative w-full
                  "
                      >
                        <label htmlFor="ImageAddress">
                          Paste Image Address
                        </label>
                        <input
                          type="text"
                          placeholder="Eg :https://img.asistostech.com/free-photo/"
                          name="ImageAddress"
                          id="ImageAddress"
                          onBlur={Updateformik.handleBlur}
                          onChange={Updateformik.handleChange}
                          value={Updateformik.values.ImageAddress}
                          className={
                            Updateformik.errors.ImageAddress &&
                            Updateformik.touched.ImageAddress
                              ? "input_error"
                              : "input_success"
                          }
                        />

                        <div className="error">
                          {Updateformik.errors.ImageAddress}
                        </div>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                  {/* //Icon_Tag Upload*/}
                  {Updateformik.values.ImageType == "Icon_Link" ? (
                    <>
                      <div className="form_group serviceImage">
                        <label htmlFor="Image">
                          <img
                            src={
                              Updateformik.values.IconLink != null &&
                              Updateformik.values.IconLink != undefined &&
                              Updateformik.values.IconLink.length > 0
                                ? Updateformik.values.IconLink
                                : "https://img.icons8.com/?size=100&id=OZzk5umGngVd&format=png&color=000000"
                            }
                            alt=""
                            className="icon_image"
                          />

                          {/* <i className="bx bxs-edit-location"></i> */}
                        </label>
                        <label htmlFor="IconLink">Paste Icon Link</label>
                        <input
                          type="text"
                          placeholder="Eg : https://img.icons8.com/?size=100&id=0W25y0EGmKP4&format=png&color=000000"
                          name="IconLink"
                          id="IconLink"
                          onBlur={Updateformik.handleBlur}
                          onChange={Updateformik.handleChange}
                          value={Updateformik.values.IconLink}
                          className={`${
                            Updateformik.errors.IconLink &&
                            Updateformik.touched.IconLink
                              ? "input_error"
                              : "input_success"
                          } text-gray-600`}
                        />
                        <div className="error">
                          {Updateformik.errors.IconLink}
                        </div>
                      </div>
                    </>
                  ) : (
                    ""
                  )}
                </>
              )}

              <div className="form_group ">
                <label className="flex gap-1.5">
                  <input
                    type="checkbox"
                    name="showCategory"
                    checked={Updateformik.values.showCategory}
                    onChange={(e) =>
                      Updateformik.setFieldValue(
                        "showCategory",
                        e.target.checked
                      )
                    }
                  />
                  Show Category to Customers
                </label>
              </div>
              <div className="actions flex justify-end gap-4 w-full mt-6">
                {/* Save Button */}
                <button
                  type="button"
                  className={`mt-4 px-6 py-2  justify-end rounded bg-gray-600 text-white ${
                    uploading
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-gray-700"
                  }`}
                  onClick={() => setCategoryEditFormToggle(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className={`mt-4 px-6 py-2  justify-end rounded bg-green-600 text-white ${
                    uploading
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-green-700"
                  }`}
                >
                  {uploading ? "Uploading..." : "Update"}
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </>
  );
};

export default AddCategoryForm;
