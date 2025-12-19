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
import AIGenerateButton from "./GenerateDescription";
import { AutoImage, UpdateAutoImage } from "./AutoImage";
import UpdateCategoryForm from "./UpdateCategoryForm";
import { motion } from "framer-motion";
import { Minus, Plus, RotateCcw } from "lucide-react"; // reset icon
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
  const [categories, setCategories] = useState([]);
  let [data, setData] = useState();
  const [uploadProgress, setUploadProgress] = useState(0);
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
  let HandleFetchCategoryNames = async () => {
    const toastId = toast.loading("Fetching...");
    try {
      await axios
        .get(
          `${backendUrl}/api/category/AllCategoryNames/${shop[0]?.shopUsername}`,
          { withCredentials: true }
        )
        .then((res) => {
          toast.dismiss(toastId); // ✅ remove loading

          if (res.data?.success) {
            setCategories(res.data?.allCategories);
          } else {
            setCategories([]);
          }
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
    HandleFetchCategoryNames();
  }, []);

  useEffect(() => {
    if (CategoryEditFormToggle) {
      // HandleFetchCategory();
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
      shopUsername: shop[0]?.shopUsername,
      categoryName: "",
      categoryImageName: "",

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
      description: Yup.string()
        .max(1000, "Description cannot exceed 500 characters")
        .required("Description is required!"),
      // slug rules: lowercase letters, numbers, -, and / (for nested)
      slug: Yup.string()
        .matches(
          /^[a-z0-9\-\/]*$/,
          "Slug can only contain lowercase letters, numbers, dashes and slashes"
        )
        .max(200, "Slug too long")
        .nullable()
        .required("Slug is required!"),
      sortOrder: Yup.number()
        .typeError("Sort order must be a number")
        .min(0, "Sort order cannot be negative")
        .max(100000, "Sort order too large")
        .nullable(),
      status: Yup.string()
        .oneOf(["active", "inactive"], "Invalid status")
        .required("Status is required!"),
      metaTitle: Yup.string()
        .max(60, "Meta Title should not exceed 60 characters")
        .nullable(),
      metaDescription: Yup.string()
        .max(350, "Meta Description should not exceed 350 characters")
        .nullable(),
      metaKeywords: Yup.string()
        .max(200, "Meta Keywords should not exceed 200 characters")
        .nullable(),
      parentCategory: Yup.string().nullable(),
      ImageType: Yup.string()
        .oneOf(["Upload_Image", "Paste_Image_Address", "Icon_Link"])
        .required("Please select an image type!"),

      image: Yup.object().when("ImageType", {
        is: "Upload_Image",
        then: (schema) =>
          schema.shape({
            url: Yup.string()
              .required("Image upload is required!")
              .url("Invalid image URL format!"),
            public_id: Yup.string().nullable(),
          }),
        otherwise: (schema) =>
          schema.shape({
            url: Yup.string().url("Invalid image URL format!"),
            public_id: Yup.string().nullable(),
          }),
      }),

      ImageAddress: Yup.string().when("ImageType", {
        is: "Paste_Image_Address",
        then: (schema) => schema.required("Image address is required!"),
        // .url("Must be a valid URL"),
        otherwise: (schema) => schema.notRequired(),
      }),

      IconLink: Yup.string().when("ImageType", {
        is: "Icon_Link",
        then: (schema) =>
          schema.required("Icon link is required!").url("Must be a valid URL!"),
        otherwise: (schema) => schema.notRequired(),
      }),
    }),

    onSubmit: async (values, { resetForm, setErrors, setSubmitting }) => {
      setSubmitting(true);
      const toastId = toast.loading("Creating...");

      try {
        // Final slug fallback:
        let finalSlug =
          values.slug && values.slug.trim() ? values.slug.trim() : "";
        if (!finalSlug && values.categoryName) {
          // if parentCategory exists and has slug, construct nested slug
          let baseSlug = slugify(values.categoryName);
          if (
            values.parentCategory &&
            Array.isArray(categories) &&
            categories.length > 0
          ) {
            const parent = categories.find(
              (c) => c._id === values.parentCategory
            );
            if (parent?.slug) finalSlug = `${baseSlug}`;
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
        console.log(error);

        // If backend returned field-level validation errors as an object e.g. { slug: '...', categoryName: '...' }
        const serverErrors = error?.response?.data?.errors;
        if (serverErrors && typeof serverErrors === "object") {
          setErrors(serverErrors);
        } else {
          console.log(error);
          // fallback message
          toast.error(
            error?.response?.data?.message || "Error creating category"
          );
        }
      } finally {
        setSubmitting(false);
      }
    },
  });
const handleFormSubmit = async (e) => {
  e.preventDefault();

  try {
    // Mark all fields as touched
    await formik.setTouched(
      Object.keys(formik.values).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {})
    );

    // ✅ Capture the validation result (don't rely on formik.errors yet)
    const errors = await formik.validateForm();

    if (Object.keys(errors).length > 0) {
      // Find the first error field
      const firstErrorField = Object.keys(errors)[0];

      // Try to scroll smoothly to it
      const errorElement = document.querySelector(
        `[name="${firstErrorField.replace(/\./g, '\\.')}"]`
      );

      if (errorElement) {
        errorElement.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
        // Focus for better UX
        errorElement.focus({ preventScroll: true });
      }

      return; // Stop submission
    }

    // Submit form
    await formik.submitForm();
  } catch (error) {
    console.error("Validation error:", error);
  }
};




  //Upload Image
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error("Image size should be under 2MB");
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine");
    formData.append("folder", "categories"); // for category images

    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          onUploadProgress: (progressEvent) => {
            const percent = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(percent);
          },
        }
      );

      if (res.data.secure_url && res.data.public_id) {
        formik.setFieldValue("image", {
          url: res.data.secure_url,
          public_id: res.data.public_id,
        });
        setUploadedUrl(res.data.secure_url);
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

    // ✅ Check file size (5MB = 5 * 1024 * 1024 bytes)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error("Image size should be under 5MB");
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
      {CategoryFormToggle && (
        <>
          <div className="category_container  z-[1000]">
            <form
              onSubmit={handleFormSubmit}
              className="p-4 space-y-4 form_container bg-white z-[1000] max-w-9xl "
            >
              <h2 className="text-lg font-semibold">Add New Category</h2>
              <div
                className="close_form"
                onClick={() => setCategoryFormToggle(false)}
              >
                <IoMdClose />
              </div>

              {/* ===============================
   🏷️ Category Name + Parent Category
   =============================== */}
              <div
                className={`grid ${
                  categories?.length > 0
                    ? "grid-cols-1 sm:grid-cols-2 gap-4"
                    : "grid-cols-1"
                }`}
              >
                {/* Category Name */}
                <div className="form_group relative">
                  <label>
                    Product Category Name <sup className="text-red-500">*</sup>
                  </label>
                  <input
                    type="text"
                    name="categoryName"
                    className="w-full border p-2 rounded-md"
                    {...formik.getFieldProps("categoryName")}
                  />
                  {formik.touched.categoryName &&
                    formik.errors.categoryName && (
                      <div className="text-red-500 text-sm absolute -bottom-5 right-0">
                        {formik.errors.categoryName}
                      </div>
                    )}
                </div>

                {/* Parent Category (only if categories exist) */}
                {categories?.length > 0 && (
                  <div className="form_group">
                    <label htmlFor="parentCategory">Parent Category</label>
                    <select
                      name="parentCategory"
                      id="parentCategory"
                      value={formik.values.parentCategory}
                      onChange={formik.handleChange}
                      className="w-full border border-gray-400 outline-none rounded-md p-2 text-gray-700"
                    >
                      <option value="">None (Top Level)</option>
                      {categories?.map((cat, index) => (
                        <option key={index} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Slug */}
              <div className="form_group relative">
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
                  <div className="text-red-500 text-sm absolute bottom-0 right-0">
                    {formik.errors.slug}
                  </div>
                )}

                <p className="text-xs text-gray-500">
                  Auto-generated from name, but editable
                </p>
              </div>

              {/* Existing Conditional Section (Available Days / Description) */}

              <div className="form_group relative">
                <label>Category Description</label>
                <div className="relative w-full">
                  <textarea
                    name="description"
                    id="description"
                    cols="30"
                    rows="5"
                    placeholder="Write something about this category!"
                    className="w-full border p-2 pr-16"
                    {...formik.getFieldProps("description")}
                  ></textarea>
                  {/* <div className="absolute top-2 right-4">
                    <AIGenerateButton
                      backendUrl={backendUrl}
                      formik={formik}
                      fieldName="categoryName"
                      apiEndpoint="generate-description"
                    />
                  </div> */}
                </div>
                {formik.touched.description && formik.errors.description && (
                  <div className="text-red-500 text-sm absolute -bottom-5 right-0">
                    {formik.errors.description}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-1 sm:gap-6">
                {/* 🖼️ CATEGORY IMAGE SECTION
  =============================== */}
                <div className="w-full">
                  <label
                    htmlFor="image"
                    className="text-gray-700 font-medium mb-2 block"
                  >
                    Category Image
                  </label>

                  <div className="mb-4">
                    <label
                      htmlFor="ImageType"
                      className="text-sm text-gray-600"
                    >
                      Image Type
                    </label>
                    <select
                      name="ImageType"
                      onBlur={formik.handleBlur}
                      onChange={formik.handleChange}
                      value={formik.values.ImageType}
                      className="w-full mt-1 border border-gray-300 rounded-md p-2 outline-none text-gray-500"
                    >
                      <option value="Upload_Image">Upload_Image</option>
                      <option value="Paste_Image_Address">
                        Paste_Image_Address
                      </option>
                      <option value="Icon_Link">Icon_Link</option>
                    </select>
                  </div>

                  {/* Upload Image */}
                  {formik.values.ImageType === "Upload_Image" && (
                    <div className="my-4 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-1 sm:p-4 rounded-md bg-gray-50 relative sm:max-h-[150px]">
                      <div className="relative flex flex-row sm:flex-row w-full items-center justify-between gap-4">
                        {/* Upload Button */}
                        <label className={`cursor-pointer text-center sm:w-60 w-full text-gray-500 hover:text-gray-700 flex flex-col items-center justify-center border-1 border-gray-200 p-4 rounded-md bg-white transition hover:shadow-sm ${
                              formik.errors.image && formik.touched.image
                                ? "border-red-400"
                                : "border-gray-200"
                            }`}>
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
                            {/* ⚠️ Error */}
                       
{formik.touched.image && formik.errors.image?.url && (
  <p className="text-red-500 text-xs text-center mt-1">
    {typeof formik.errors.image.url === "string"
      ? formik.errors.image.url
      : formik.errors.image.url.message || "Invalid image"}
  </p>
)}

                        </label>

                        {/* Preview */}
                        <div className="flex flex-col justify-center items-center gap-2 sm:w-48 w-full relative">
                          <img
                            src={
                              formik.values?.image?.url ||
                              "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
                            }
                            alt="item preview"
                            className={`w-28 h-28 object-cover ${
                              uploading ? "filter blur-sm brightness-90" : ""
                            }`}
                          />
                          {uploading && (
                            <div className="absolute w-28 h-28 top-0 left-1/2 -translate-x-1/2 flex items-center justify-center bg-gray-200 bg-opacity-30 rounded">
                              <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-8 w-8 border-t-blue-500 animate-spin"></div>
                            </div>
                          )}
                          <p className="text-xs text-gray-500 text-center">
                            <sup className="text-red-500">*</sup>Only files up
                            to <strong>2MB</strong> are allowed.
                          </p>

                        
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Paste Image Address */}
                  {formik.values.ImageType === "Paste_Image_Address" && (
                    <div className="flex flex-col gap-4 w-full relative ">
                      <div className="flex flex-col sm:flex-col gap-4 w-full ">
                        <div className=" w-full flex flex-col sm:flex-row justify-center place-items-center sm:justify-start gap-4">
                          <img
                            src={
                              formik.values.ImageAddress?.length > 0
                                ? formik.values.ImageAddress
                                : "https://img.freepik.com/free-vector/illustration-cloud-storage_53876-37579.jpg?w=996"
                            }
                            alt="Preview"
                            className="w-40 h-auto object-cover shadow rounded-sm"
                          />

                          {/* Search Input */}
                          <div className="flex-1 relative sm:flex-1/2  flex flex-col gap-2">
                            <label
                              htmlFor="categoryImageName"
                              className="text-sm font-medium text-gray-700"
                            >
                              Enter Image Name to Search
                            </label>
                            <input
                              type="text"
                              name="categoryImageName"
                              id="categoryImageName"
                              placeholder="e.g., Apple image png"
                              onBlur={formik.handleBlur}
                              onChange={formik.handleChange}
                              value={formik.values.categoryImageName}
                              className={`border rounded-md p-2 py-3 w-full sm:w-90 text-gray-700 text-sm focus:outline-none focus:ring-2 ${
                                formik.errors.categoryImageName &&
                                formik.touched.categoryImageName
                                  ? "border-red-400 focus:ring-red-400"
                                  : "border-gray-400 focus:ring-indigo-400"
                              }`}
                            />
                            <p className="text-xs text-gray-500">
                              🔍 Try searching for{" "}
                              <span className="font-medium">“Banana png”</span>,{" "}
                              <span className="font-medium">
                                “Apple transparent”
                              </span>
                              , or{" "}
                              <span className="font-medium">
                                “Vegetable icon”
                              </span>
                              .
                            </p>

                            {/* Auto Search Result Tooltip / Component */}
                            <div className="absolute sm:right-[5%] right-[5%] top-8 sm:top-8 z-10">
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
                          </div>
                        </div>
                        {/* Image Gallery */}
                        {images.length > 0 && (
                          <div className="w-full">
                            <h4 className="text-gray-800 font-semibold text-sm mb-2">
                              Select Your Perfect Image
                            </h4>

                            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-2 border border-gray-200 rounded-lg p-2 bg-white shadow max-h-40 overflow-y-auto">
                              {images.map((url, idx) => (
                                <img
                                  key={idx}
                                  src={url}
                                  alt={`option-${idx}`}
                                  className="w-full h-full object-contain border border-gray-300 rounded-md cursor-pointer hover:ring-1 hover:ring-gray-400 transition-all"
                                  onClick={() => {
                                    formik.setFieldValue("ImageAddress", url);
                                    toast.success("Image selected ✅");
                                  }}
                                />
                              ))}

                              <div
                                ref={loaderRef}
                                className="col-span-full flex justify-center py-0"
                              >
                                {loading && (
                                  <span className="text-gray-500 text-xs">
                                    Loading...
                                  </span>
                                )}
                                {!hasMore && !loading && (
                                  <span className="text-gray-400 text-xs">
                                    No more results!
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                   <div className="flex flex-col gap-2">
  <label className="text-sm font-medium text-gray-700">
    Paste Image Address
  </label>
  <input
    type="text"
    name="ImageAddress"
    id="ImageAddress"
    placeholder="https://img.asistostech.com/free-photo/..."
    onBlur={formik.handleBlur}
    onChange={formik.handleChange}
    value={formik.values.ImageAddress}
    className={`mt-1 border rounded-md p-2 text-sm focus:outline-none focus:ring-2 ${
      formik.errors.ImageAddress && formik.touched.ImageAddress
        ? "border-red-400 focus:ring-red-400"
        : "border-gray-400 focus:ring-indigo-400"
    }`}
  />
  {/* ⚠️ Error Message */}
  {formik.touched.ImageAddress && formik.errors.ImageAddress && (
    <p className="text-red-500 text-xs mt-0">{formik.errors.ImageAddress}</p>
  )}
</div>
                      </div>
                    </div>
                  )}


                  {/* Icon Link */}
                  {formik.values.ImageType === "Icon_Link" && (
                    <div className="form_group serviceImage mt-4">
                      <label
                        htmlFor="Image"
                        className="block text-sm text-gray-600 mb-1"
                      >
                        Icon Preview
                      </label>
                      <img
                        src={
                          formik.values.IconLink?.length > 0
                            ? formik.values.IconLink
                            : "https://img.icons8.com/?size=100&id=OZzk5umGngVd&format=png&color=000000"
                        }
                        alt="icon preview"
                        className="w-16 h-16 object-contain border border-gray-300 rounded-md mb-2"
                      />
                      <label
                        htmlFor="IconLink"
                        className="text-sm font-medium text-gray-700"
                      >
                        Paste Icon Link
                      </label>
                      <input
                        type="text"
                        placeholder="https://img.icons8.com/..."
                        name="IconLink"
                        id="IconLink"
                        onBlur={formik.handleBlur}
                        onChange={formik.handleChange}
                        value={formik.values.IconLink}
                        className={`mt-1 border rounded-md p-2 w-full ${
                          formik.errors.IconLink && formik.touched.IconLink
                            ? "border-red-400"
                            : "border-gray-300"
                        }`}
                      />
                      {formik.errors.IconLink && formik.touched.IconLink && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.IconLink}
                        </p>
                      )}
                    </div>
                  )}
                </div>
                {/* ==============================
      🏞️ CATEGORY BANNER SECTION
  =============================== */}
                <div className="w-full">
                  <label
                    htmlFor="banner"
                    className="text-gray-700 font-medium mb-2 block"
                  >
                    Category Banner{" "}
                    <small className="text-gray-400">(Optional)</small>
                  </label>

                  <div className="mb-4">
                    <label
                      htmlFor="BannerImageType"
                      className="text-sm text-gray-600"
                    >
                      Image Type
                    </label>
                    <select
                      name="BannerImageType"
                      onBlur={formik.handleBlur}
                      onChange={formik.handleChange}
                      value={formik.values.BannerImageType}
                      className="w-full mt-1 border border-gray-300 rounded-md p-2 outline-none text-gray-500"
                    >
                      <option value="Upload_Image">Upload_Image</option>
                      <option value="Paste_Image_Address">
                        Paste_Image_Address
                      </option>
                    </select>
                  </div>

                  {/* Banner Upload */}
                  {formik.values.BannerImageType === "Upload_Image" && (
                    <div className="my-1 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md sm:max-h-[150px]">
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

                        <div className="flex relative flex-col justify-center items-center gap-1">
                          <img
                            src={
                              formik.values?.banner?.url ||
                              "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
                            }
                            alt="banner"
                            className={`${
                              formik.values?.banner?.url
                                ? "w-auto h-24"
                                : "w-28 h-28"
                            } object-cover shadow rounded-sm`}
                          />
                          {bannerUploading && (
                            <div className="absolute w-28 h-28 top-0 left-1/2 -translate-x-1/2 flex items-center justify-center bg-gray-200 bg-opacity-30 rounded">
                              <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-8 w-8 border-t-blue-500 animate-spin"></div>
                            </div>
                          )}
                          <p className="text-xs text-gray-500 text-center">
                            <sup className="text-red-500">*</sup>Only files up
                            to <strong>5MB</strong> are allowed.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Banner URL */}
                  {formik.values.BannerImageType === "Paste_Image_Address" && (
                    <div className="form_group serviceImage">
                      <label htmlFor="BannerImageType">
                        <img
                          src={
                            formik.values.BannerImageAddress?.length > 0
                              ? formik.values.BannerImageAddress
                              : "https://img.freepik.com/free-vector/illustration-cloud-storage_53876-37579.jpg?w=996"
                          }
                          alt="banner preview"
                          className="w-auto h-32 object-cover shadow rounded-sm"
                        />
                      </label>
                      <label
                        htmlFor="BannerImageAddress"
                        className="text-sm font-medium text-gray-700"
                      >
                        Paste Image Address
                      </label>
                      <input
                        type="text"
                        placeholder="https://img.asistostech.com/free-photo/"
                        name="BannerImageAddress"
                        id="BannerImageAddress"
                        onBlur={formik.handleBlur}
                        onChange={formik.handleChange}
                        value={formik.values.BannerImageAddress}
                        className={`border mt-1 rounded-md p-2 w-full ${
                          formik.errors.BannerImageAddress &&
                          formik.touched.BannerImageAddress
                            ? "border-red-400"
                            : "border-gray-300"
                        }`}
                      />
                      {formik.errors.BannerImageAddress && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.BannerImageAddress}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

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
                {formik.errors.metaTitle && formik.touched.metaTitle && (
                  <div className="error text-red-500 text-sm mt-1">
                    {formik.errors.metaTitle}
                  </div>
                )}

                <label htmlFor="metaDescription">Meta Description</label>
                <textarea
                  name="metaDescription"
                  id="metaDescription"
                  rows="3"
                  className="w-full border p-2"
                  {...formik.getFieldProps("metaDescription")}
                ></textarea>
                {formik.errors.metaDescription &&
                  formik.touched.metaDescription && (
                    <div className="error text-red-500 text-sm mt-1">
                      {formik.errors.metaDescription}
                    </div>
                  )}

                <label htmlFor="metaKeywords">Meta Keywords</label>
                <input
                  type="text"
                  name="metaKeywords"
                  id="metaKeywords"
                  className="w-full border p-2"
                  {...formik.getFieldProps("metaKeywords")}
                />
                {formik.errors.metaKeywords && formik.touched.metaKeywords && (
                  <div className="error text-red-500 text-sm mt-1">
                    {formik.errors.metaKeywords}
                  </div>
                )}
                <p className="text-xs text-gray-500">
                  Suggested automatically. You can still edit manually.
                </p>
              </div>

              <div className="flex flex-col gap-1">
                {/* Label */}
                <label
                  htmlFor="sortOrder"
                  className="text-sm font-medium text-gray-700"
                >
                  Sort Order
                </label>

                {/* Input Controls */}
                <div className="flex items-center gap-2">
                  {/* Decrement */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() =>
                      formik.setFieldValue(
                        "sortOrder",
                        Math.max((formik.values.sortOrder || 0) - 1, 0) // no negatives
                      )
                    }
                    className="p-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 shadow-sm flex items-center justify-center"
                  >
                    <Minus size={16} />
                  </motion.button>

                  {/* Input */}
                  <motion.input
                    type="number"
                    name="sortOrder"
                    id="sortOrder"
                    min="0"
                    value={formik.values.sortOrder || 0}
                    onChange={formik.handleChange}
                    className="w-24 text-center border border-gray-300 outline-none p-2 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition font-medium"
                    whileFocus={{ scale: 1.05 }}
                  />

                  {/* Increment */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() =>
                      formik.setFieldValue(
                        "sortOrder",
                        (formik.values.sortOrder || 0) + 1
                      )
                    }
                    className="p-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 shadow-sm flex items-center justify-center"
                  >
                    <Plus size={16} />
                  </motion.button>

                  {/* Reset to Default */}
                  <motion.button
                    type="button"
                    whileTap={{ rotate: -90, scale: 0.9 }}
                    onClick={() => formik.setFieldValue("sortOrder", 0)}
                    className="p-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 shadow-sm flex items-center justify-center"
                    title="Reset to Default"
                  >
                    <RotateCcw size={16} />
                  </motion.button>
                </div>

                {/* Helper Text */}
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
                  className="border p-2 border-gray-400 rounded-md text-gray-700 outline-none"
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
              <div className="actions flex justify-end gap-4 w-full pb-15 ">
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
        <div className="z-[1000] category_container">

   <UpdateCategoryForm
          setCategoryFormToggle={setCategoryFormToggle}
          CategoryFormToggle={CategoryFormToggle}
          SelectedShop={SelectedShop}
          SeletedCategory={SeletedCategory}
          setSeletedCategory={setSeletedCategory}
          CategoryEditFormToggle={CategoryEditFormToggle}
          setCategoryEditFormToggle={setCategoryEditFormToggle}
          SingleCategoryId={SingleCategoryId}
          setSingleCategoryId={setSingleCategoryId}
          shop={shop}
          CategoryCount={CategoryCount}
          setCategoryCount={setCategoryCount}
          FetchCategory={FetchCategory}
        />
        </div>
     
      )}
    </>
  );
};

export default AddCategoryForm;
