import React, { useContext, useState, useEffect, useRef, useMemo } from "react";
import TimePicker from "react-time-picker";
import { useFormik } from "formik";
import * as Yup from "yup";
import "react-time-picker/dist/TimePicker.css";
import "react-clock/dist/Clock.css";
import axios from "axios";
import "./AddCategoryForm.scss";
import { IoMdClose } from "react-icons/io";
import { AppContext } from "../../../../../Context/Global_Context";
import toast from "react-hot-toast";
import AIGenerateButton from "./GenerateDescription";
import { AutoImage, UpdateAutoImage } from "./AutoImage";
import UpdateCategoryForm from "./UpdateCategoryForm";
import { motion } from "framer-motion";
import {
  FolderPlus,
  ImagePlus,
  Layers,
  Minus,
  Plus,
  RotateCcw,
  Tag,
} from "lucide-react"; // reset icon
import UploadCategoryBanners from "./UploadCategoryBanners";
import { CheckCircle, XCircle, AlertTriangle, Eye, EyeOff } from "lucide-react";
import { UploadCloud, Link2, Info } from "lucide-react";
import CategoryTypeSelector from "./CategoryTypeSelector";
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
          { withCredentials: true },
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
          { withCredentials: true },
        )
        .then((res) => {
          toast.dismiss(toastId); // ✅ remove loading

          if (res.data?.success) {
            console.log(res.data);
            // setCategories(res.data?.allCategories);
            setCategories(res.data?.categoryTree); // {_id, categoryName}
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
      categoryType: "Grocery",
      categoryImageName: "",

      showCategory: true,
      ImageType: "Upload_Image",
      BannerImageType: "Upload_Image",
      BannerImageAddress: "",
      ImageAddress: "",
      description: "",
      image: { url: "", public_id: "" },
      banner: [],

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
          "Slug can only contain lowercase letters, numbers, dashes and slashes",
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
              (c) => c._id === values.parentCategory,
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
            error?.response?.data?.message || "Error creating category",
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
        }, {}),
      );

      // ✅ Capture the validation result (don't rely on formik.errors yet)
      const errors = await formik.validateForm();

      if (Object.keys(errors).length > 0) {
        // Find the first error field
        const firstErrorField = Object.keys(errors)[0];

        // Try to scroll smoothly to it
        const errorElement = document.querySelector(
          `[name="${firstErrorField.replace(/\./g, "\\.")}"]`,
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

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2MB");
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine");
    formData.append("folder", `temp/categories`); // ✅ TEMP
    formData.append("tags", "temp");
    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          onUploadProgress: (e) =>
            setUploadProgress(Math.round((e.loaded * 100) / e.total)),
        },
      );

      if (res.data.secure_url && res.data.public_id) {
        formik.setFieldValue("image", {
          url: res.data.secure_url,
          public_id: res.data.public_id,
          isTemp: true, // 🔑 important
        });
      } else {
        toast.error("Image upload failed");
      }
    } catch (err) {
      toast.error("Upload failed");
      console.error(err);
    } finally {
      setUploading(false);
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
          (c) => c._id === formik.values.parentCategory,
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
        `Shop ${formik.values.categoryName} Online | MyShop`,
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
        `Discover ${formik.values.categoryName}: ${shortDesc}`,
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

  // const availableParentCategories = categories?.filter(
  //   (cat) =>
  //     cat &&
  //     cat.categoryName?.toLowerCase() !==
  //       formik.values.categoryName?.trim().toLowerCase(),
  // );
  const availableParentCategories = useMemo(() => {
    if (!categories?.length) return [];

    return categories.filter((cat) => !cat.parentCategory);
    // OR just return all if API already gives only parents
  }, [categories]);
  const selectedParentCategory = categories?.find(
    (cat) => cat._id === formik.values.parentCategory,
  );

  return (
    <>
      {CategoryFormToggle && (
        <>
          <div className="category_container  z-[1000]">
            <form
              onSubmit={handleFormSubmit}
              className="p-1 space-y-4 form_container bg-white z-[1000] max-w-9xl "
            >
              <div className="flex items-start gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <FolderPlus className="text-[#4d9b5f]" size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Create Product Category
                  </h2>
                  <p className="text-sm text-gray-500">
                    Organize products and control how they appear in your store.
                  </p>
                </div>
              </div>

              <div
                className="close_form"
                onClick={() => setCategoryFormToggle(false)}
              >
                <IoMdClose />
              </div>
              {/* ===============================
 🏷️ CATEGORY DETAILS
 =============================== */}
              <div className="bg-white  p-0 space-y-2 shadow-sm">
                {/* Category Type */}
                <CategoryTypeSelector formik={formik} />

                {/* Header */}
                <div>
                  <h3 className="text-lg font-semibold text-violet-500">
                    Category Information
                  </h3>
                  <p className="text-sm text-gray-500">
                    Categories help customers find products faster. Use clear
                    and simple names.
                  </p>
                </div>
                {/* ===============================
 🧱 CATEGORY STRUCTURE
 =============================== */}
                <div className="bg-white space-y-2">
                  <div
                    className={`grid ${
                      availableParentCategories?.length > 0
                        ? "grid-cols-1 sm:grid-cols-2 gap-4"
                        : "grid-cols-1"
                    }`}
                  >
                    {/* CATEGORY NAME */}
                    <div className="form_group space-y-1 relative">
                      <label className="font-medium text-sm text-gray-700">
                        Category Name <span className="text-red-500">*</span>
                      </label>

                      <input
                        type="text"
                        name="categoryName"
                        placeholder="e.g. Electronics, Groceries, Footwear"
                        className={`w-full border rounded-md p-2 focus:border-indigo-500 ${
                          formik.touched.categoryName &&
                          formik.errors.categoryName
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                        {...formik.getFieldProps("categoryName")}
                      />

                      <p className="text-xs text-gray-500">
                        This name will be visible to customers.
                      </p>

                      {formik.touched.categoryName &&
                        formik.errors.categoryName && (
                          <p className="text-xs text-red-500">
                            {formik.errors.categoryName}
                          </p>
                        )}
                    </div>

                    {/* PARENT CATEGORY */}
                    {availableParentCategories?.length > 0 && (
                      <div className="form_group space-y-1">
                        <label className="font-medium text-sm text-gray-700">
                          Category Placement
                        </label>
                        <select
                          name="parentCategory"
                          value={formik.values.parentCategory}
                          onChange={formik.handleChange}
                          disabled={!formik.values.categoryName}
                          className={`w-full border rounded-md outline-none p-2 transition ${
                            !formik.values.categoryName
                              ? "bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed"
                              : "border-gray-300 text-gray-700 focus:border-indigo-500"
                          }`}
                        >
                          <option value="">Top Level Category</option>

                          {categories.map((cat) => (
                            <option key={cat._id} value={cat._id}>
                              {cat.name} {/* ✅ FIXED */}
                            </option>
                          ))}
                        </select>

                        {!formik.values.categoryName ? (
                          <p className="text-xs text-gray-400">
                            Enter category name to choose placement.
                          </p>
                        ) : (
                          <p className="text-xs text-gray-500">
                            Choose a parent only if this is a subcategory.
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* HIERARCHY PREVIEW */}
                  {formik.values.parentCategory && (
                    <div className="flex items-center gap-2 text-xs bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-2">
                      <span className="font-medium">Preview:</span>

                      <span>
                        {selectedParentCategory?.categoryName || "Parent"} →{" "}
                        <strong>
                          {formik.values.categoryName || "New Category"}
                        </strong>
                      </span>
                    </div>
                  )}
                </div>
                {/* Slug */}
                <div className="form_group relative">
                  <label className="font-medium text-sm text-gray-700">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    name="slug"
                    placeholder="electronics"
                    className={`w-full mt-1 border rounded-sm p-2 font-mono text-sm ${
                      formik.touched.slug && formik.errors.slug
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    {...formik.getFieldProps("slug")}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Used in website URL. Auto-generated but editable.
                  </p>
                  {formik.touched.slug && formik.errors.slug && (
                    <p className="text-xs text-red-500 mt-1 absolute bottom-1 right-2">
                      {formik.errors.slug}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div className="form_group relative">
                  <label className="font-medium text-sm text-gray-700">
                    Category Description
                  </label>
                  <textarea
                    name="description"
                    rows="4"
                    placeholder="Briefly describe what products are included in this category..."
                    className={`w-full mt-1 border border-gray-400 rounded-sm p-2 resize-none  focus:border-indigo-500 ${
                      formik.touched.description && formik.errors.description
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    {...formik.getFieldProps("description")}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Helps customers and improves search visibility.
                  </p>
                  {formik.touched.description && formik.errors.description && (
                    <p className="text-xs text-red-500 mt-1 absolute bottom-1 right-2">
                      {formik.errors.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-1 sm:gap-6">
                {/* 🖼️ CATEGORY IMAGE SECTION
  =============================== */}
                <div className="w-full">
                  {/* Header */}
                  <div className="mb-3">
                    <h3 className="text-md font-semibold text-gray-800 flex items-center gap-2">
                      <ImagePlus size={18} /> Category Image
                    </h3>
                    <p className="text-xs text-gray-500">
                      Shown in category cards and listings.
                    </p>
                  </div>
                  {/* Image Type Selector */}
                  {/* ===============================
 🖼️ IMAGE SOURCE
 =============================== */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 mb-2">
                      Image Source
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2">
                      {/* UPLOAD IMAGE */}
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() =>
                          formik.setFieldValue("ImageType", "Upload_Image")
                        }
                        className={`border rounded-sm p-4 text-left transition-all ${
                          formik.values.ImageType === "Upload_Image"
                            ? "border-[#57ad6b] bg-indigo-50 shadow-sm"
                            : "border-gray-300 bg-white hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <UploadCloud
                            size={24}
                            className={
                              formik.values.ImageType === "Upload_Image"
                                ? "text-[#57ad6b]"
                                : "text-gray-400"
                            }
                          />

                          <div>
                            <p className="text-sm font-semibold text-gray-800">
                              Upload Image
                            </p>
                            <p className="text-xs text-gray-500 mt-0.5">
                              Best choice. Upload from your device for
                              reliability.
                            </p>
                          </div>
                        </div>
                      </motion.button>

                      {/* PASTE URL */}
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() =>
                          formik.setFieldValue(
                            "ImageType",
                            "Paste_Image_Address",
                          )
                        }
                        className={`border rounded-sm p-4 text-left transition-all ${
                          formik.values.ImageType === "Paste_Image_Address"
                            ? "border-[#57ad6b] bg-indigo-50 shadow-sm"
                            : "border-gray-300 bg-white hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <Link2
                            size={24}
                            className={
                              formik.values.ImageType === "Paste_Image_Address"
                                ? "text-[#57ad6b]"
                                : "text-gray-400"
                            }
                          />

                          <div>
                            <p className="text-sm font-semibold text-gray-800">
                              Paste Image Link
                            </p>
                            <p className="text-xs text-gray-500 mt-0.5">
                              Use only if image is hosted online.
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    </div>

                    {/* Helper Note */}
                    <div className="flex items-start gap-2 text-xs text-gray-500 mt-2">
                      <Info size={14} className="mt-0.5" />
                      <p>
                        Uploaded images are more stable. External image links
                        may break if the source is removed.
                      </p>
                    </div>
                  </div>
                  {/* Upload Image */}
                  {formik.values.ImageType === "Upload_Image" && (
                    <div className="my-4 flex flex-col items-center justify-center border-2 border-dashed border-gray-400 p-1 sm:p-1 sm:px-4 rounded-none bg-gray-50 relative sm:max-h-[150px] h-[150px]">
                      <div className="relative flex flex-row sm:flex-row w-full h-full items-center justify-between gap-4">
                        {/* Upload Button */}

                        {/* UPLOAD TILE */}

                        <label
                          htmlFor="image"
                          className="flex flex-col gap-3 items-center justify-center h-24 w-[40%]  border-1 border-gray-400 border-dashed rounded-sm cursor-pointer hover:border-indigo-400 hover:bg-indigo-50"
                        >
                          <ImagePlus className="w-7 h-7 text-gray-400" />
                          <span className="text-xs text-gray-500">
                            Upload Image
                          </span>
                          <input
                            id="image"
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={handleFileChange}
                          />
                          {/* ⚠️ Error */}

                          {formik.touched.image && formik.errors.image?.url && (
                            <p className="text-red-500 text-xs text-center mt-1">
                              {typeof formik.errors.image.url === "string"
                                ? formik.errors.image.url
                                : formik.errors.image.url.message ||
                                  "Invalid image"}
                            </p>
                          )}
                        </label>

                        {/* Preview */}
                        <div className="flex flex-col justify-center items-center gap-2 sm:w-[60%] h-[100%] w-full relative ">
                          {formik.values?.image?.url && (
                            <img
                              src={formik.values?.image?.url}
                              alt="item preview"
                              className={`w-auto h-28 object-cover ${
                                uploading ? "filter blur-sm brightness-90" : ""
                              }`}
                            />
                          )}

                          {!formik.values?.image?.url && (
                            <div className="col-span-full text-center absolute left-1/2 top-1/2 -translate-1/2 text-sm text-gray-400 py-6 w-full">
                              No Category Image uploaded yet!
                            </div>
                          )}
                          {uploading && (
                            <div className="absolute w-28 h-28 top-0 left-1/2 -translate-x-1/2 flex items-center justify-center bg-gray-200 bg-opacity-30 rounded">
                              <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-8 w-8 border-t-blue-500 animate-spin"></div>
                            </div>
                          )}
                          <p className="text-xs text-green-700 text-center absolute bottom-0 right-4">
                            <strong>Note : </strong>Only files up to 2MB are
                            allowed.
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
                              className={`border rounded-sm p-2 py-3 w-full sm:w-90 text-gray-700 text-sm focus:outline-none focus:ring-2 ${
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
                                  className="w-full h-full object-contain border border-gray-300 rounded-sm cursor-pointer hover:ring-1 hover:ring-gray-400 transition-all"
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
                            className={`mt-1 border rounded-sm p-2 text-sm focus:outline-none focus:ring-2 ${
                              formik.errors.ImageAddress &&
                              formik.touched.ImageAddress
                                ? "border-red-400 focus:ring-red-400"
                                : "border-gray-400 focus:ring-indigo-400"
                            }`}
                          />
                          {/* ⚠️ Error Message */}
                          {formik.touched.ImageAddress &&
                            formik.errors.ImageAddress && (
                              <p className="text-red-500 text-xs mt-0">
                                {formik.errors.ImageAddress}
                              </p>
                            )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                {/* ==============================
      🏞️ CATEGORY BANNER SECTION
  =============================== */}
                <div className="w-full">
                  {/* Header */}
                  <div className="mb-3">
                    <h3 className="text-md font-semibold text-gray-800 flex items-center gap-2">
                      🏞️ Category Banner
                    </h3>
                    <p className="text-xs text-gray-500">
                      Optional. Used as a header image on category pages.
                    </p>
                  </div>
                  {/* ===============================
 🏞️ BANNER IMAGE SOURCE
 =============================== */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 my-2">
                      Banner Image Source
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2">
                      {/* UPLOAD BANNER */}
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() =>
                          formik.setFieldValue(
                            "BannerImageType",
                            "Upload_Image",
                          )
                        }
                        className={`border rounded-sm p-4 text-left transition-all ${
                          formik.values.BannerImageType === "Upload_Image"
                            ? "border-[#57ad6b] bg-indigo-50 shadow-sm"
                            : "border-gray-300 bg-white hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <UploadCloud
                            size={24}
                            className={
                              formik.values.BannerImageType === "Upload_Image"
                                ? "text-[#57ad6b]"
                                : "text-gray-400"
                            }
                          />

                          <div>
                            <p className="text-sm font-semibold text-gray-800">
                              Upload Banner Image
                            </p>
                            <p className="text-xs text-gray-500 mt-2">
                              Recommended. Best for full-width category banners.
                            </p>
                          </div>
                        </div>
                      </motion.button>

                      {/* PASTE BANNER URL */}
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() =>
                          formik.setFieldValue(
                            "BannerImageType",
                            "Paste_Image_Address",
                          )
                        }
                        className={`border rounded-sm p-4 text-left transition-all ${
                          formik.values.BannerImageType ===
                          "Paste_Image_Address"
                            ? "border-[#57ad6b] bg-indigo-50 shadow-sm"
                            : "border-gray-300 bg-white hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <Link2
                            size={24}
                            className={
                              formik.values.BannerImageType ===
                              "Paste_Image_Address"
                                ? "text-[#57ad6b]"
                                : "text-gray-400"
                            }
                          />

                          <div>
                            <p className="text-sm font-semibold text-gray-800">
                              Paste Banner Image Link
                            </p>
                            <p className="text-xs text-gray-500 mt-0.5">
                              Use only if banner is already hosted online.
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    </div>

                    {/* Helper Note */}
                    <div className="flex items-start gap-2 text-xs text-gray-500 mt-2">
                      <Info size={14} className="mt-0.5" />
                      <p>
                        Banner images are usually wide (landscape). Recommended
                        size:
                        <strong> 1200×400</strong> or larger.
                      </p>
                    </div>
                  </div>

                  {/* Banner Upload */}
                  {formik.values.BannerImageType === "Upload_Image" && (
                    <UploadCategoryBanners formik={formik} />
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
                          className="w-auto h-30 object-cover shadow rounded-sm"
                        />
                      </label>
                      <label
                        htmlFor="BannerImageAddress"
                        className="text-sm font-medium text-gray-800"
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
                        className={`border mt-1 rounded-sm p-1 w-full ${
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

              {/* ===============================
 🔍 SEO SETTINGS
 =============================== */}
              <div className="bg-white  space-y-2 ">
                {/* Header */}
                <div>
                  <h3 className="text-lg font-semibold text-violet-500">
                    Search Engine Visibility (SEO)
                  </h3>
                  <p className="text-sm text-gray-500">
                    This helps your category appear on Google search results.
                  </p>
                </div>

                {/* Google Preview */}
                <div className="border border-gray-300 rounded-sm p-3 bg-gray-50">
                  <p className="text-xs text-gray-500 mb-1">Google Preview</p>
                  <p className="text-blue-600 text-sm font-medium truncate">
                    {formik.values.metaTitle ||
                      "Category title will appear here"}
                  </p>
                  <p className="text-green-700 text-xs">
                    {`${shop[0]?.shopUsername || "yourshop.com"}/${formik.values.slug || "category"}`}
                  </p>
                  <p className="text-xs text-gray-700 line-clamp-2">
                    {formik.values.metaDescription ||
                      "Category description will appear here in search results."}
                  </p>
                </div>

                {/* Meta Title */}
                <div className="form_group">
                  <label className="font-medium text-sm text-gray-700">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    name="metaTitle"
                    placeholder="e.g. Buy Electronics Online at Best Price"
                    className={`w-full mt-1 border rounded-sm p-2 ${
                      formik.values.metaTitle?.length > 60
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    {...formik.getFieldProps("metaTitle")}
                  />
                  <div className="flex justify-between text-xs mt-1">
                    <span className="text-gray-500">
                      Recommended: 50–60 characters
                    </span>
                    <span
                      className={
                        formik.values.metaTitle?.length > 60
                          ? "text-red-500"
                          : "text-gray-500"
                      }
                    >
                      {formik.values.metaTitle?.length || 0}/60
                    </span>
                  </div>
                  {formik.touched.metaTitle && formik.errors.metaTitle && (
                    <p className="text-xs text-red-500 mt-1">
                      {formik.errors.metaTitle}
                    </p>
                  )}
                </div>

                {/* Meta Description */}
                <div className="form_group">
                  <label className="font-medium text-sm text-gray-700">
                    Meta Description
                  </label>
                  <textarea
                    rows="3"
                    name="metaDescription"
                    placeholder="Describe this category to attract customers from Google search"
                    className={`w-full mt-1 border rounded-sm p-2 resize-none ${
                      formik.values.metaDescription?.length > 160
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                    {...formik.getFieldProps("metaDescription")}
                  />
                  <div className="flex justify-between text-xs mt-1">
                    <span className="text-gray-500">
                      Recommended: up to 160 characters
                    </span>
                    <span
                      className={
                        formik.values.metaDescription?.length > 160
                          ? "text-red-500"
                          : "text-gray-500"
                      }
                    >
                      {formik.values.metaDescription?.length || 0}/160
                    </span>
                  </div>
                  {formik.touched.metaDescription &&
                    formik.errors.metaDescription && (
                      <p className="text-xs text-red-500 mt-1">
                        {formik.errors.metaDescription}
                      </p>
                    )}
                </div>

                {/* Meta Keywords (Optional / Advanced) */}
                <div className="form_group">
                  <label className="font-medium text-sm text-gray-700">
                    Search Keywords{" "}
                    <span className="text-gray-400">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    name="metaKeywords"
                    placeholder="electronics, mobile phones, gadgets"
                    className="w-full mt-1 border border-gray-300 rounded-sm p-2"
                    {...formik.getFieldProps("metaKeywords")}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Optional. Separate keywords with commas.
                  </p>
                </div>
              </div>

              {/* ===============================
 📊 VISIBILITY & ORDERING
 =============================== */}
              <div className="bg-white space-y-2">
                {/* Header */}
                <div>
                  <h3 className="text-lg font-semibold text-violet-500">
                    Visibility & Ordering
                  </h3>
                  <p className="text-sm text-gray-500">
                    Control where this category appears and who can see it.
                  </p>
                </div>

                {/* SORT ORDER */}
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">
                    Display Order
                  </label>

                  <div className="flex items-center gap-3 my-2">
                    {/* Decrease */}
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={() =>
                        formik.setFieldValue(
                          "sortOrder",
                          Math.max((formik.values.sortOrder || 0) - 1, 0),
                        )
                      }
                      className="w-9 h-9 rounded-sm border text-red-500 border-red-300 bg-gray-50 hover:bg-gray-100 flex items-center justify-center"
                    >
                      <Minus size={16} />
                    </motion.button>

                    {/* Value */}
                    <input
                      disabled
                      type="number"
                      min="0"
                      name="sortOrder"
                      value={formik.values.sortOrder || 0}
                      onChange={formik.handleChange}
                      className="max-w-20 text-center flex text-gray-500 place-items-center  border border-gray-300 rounded-md p-2 font-semibold   outline-none cursor-none "
                    />

                    {/* Increase */}
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={() =>
                        formik.setFieldValue(
                          "sortOrder",
                          (formik.values.sortOrder || 0) + 1,
                        )
                      }
                      className="w-9 h-9 rounded-sm border text-green-500 border-green-300 bg-gray-50 hover:bg-gray-100 flex items-center justify-center"
                    >
                      <Plus size={16} />
                    </motion.button>

                    {/* Reset */}
                    <motion.button
                      type="button"
                      whileTap={{ rotate: -90, scale: 0.9 }}
                      onClick={() => formik.setFieldValue("sortOrder", 0)}
                      className="text-sm text-red-500 hover:text-gray-800 ml-2"
                    >
                      Reset
                    </motion.button>
                  </div>

                  <p className="text-xs text-gray-500">
                    Lower number = shown earlier in category list.
                  </p>
                </div>

                {/* ===============================
 🔘 CATEGORY STATUS
 =============================== */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700 mb-3">
                    Category Status
                  </label>

                  <div className="flex gap-4 mt-3">
                    {/* ACTIVE */}
                    <motion.label
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className={`flex-1 border rounded-md p-4 cursor-pointer transition-all ${
                        formik.values.status === "active"
                          ? "border-green-500 bg-green-50 shadow-sm"
                          : "border-gray-300 bg-white"
                      }`}
                    >
                      <input
                        type="radio"
                        name="status"
                        value="active"
                        checked={formik.values.status === "active"}
                        onChange={formik.handleChange}
                        className="hidden"
                      />

                      <div className="flex items-start gap-3">
                        <CheckCircle
                          size={22}
                          className={`${
                            formik.values.status === "active"
                              ? "text-green-600"
                              : "text-gray-400"
                          }`}
                        />

                        <div>
                          <p className="font-semibold text-sm text-gray-800">
                            Active
                          </p>
                          <p className="text-xs text-gray-500">
                            Category is live and can be used for products
                          </p>
                        </div>
                      </div>
                    </motion.label>

                    {/* INACTIVE */}
                    <motion.label
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className={`flex-1 border rounded-md p-4 cursor-pointer transition-all ${
                        formik.values.status === "inactive"
                          ? "border-red-500 bg-red-50 shadow-sm"
                          : "border-gray-300 bg-white"
                      }`}
                    >
                      <input
                        type="radio"
                        name="status"
                        value="inactive"
                        checked={formik.values.status === "inactive"}
                        onChange={formik.handleChange}
                        className="hidden"
                      />

                      <div className="flex items-start gap-3">
                        <XCircle
                          size={22}
                          className={`${
                            formik.values.status === "inactive"
                              ? "text-red-600"
                              : "text-gray-400"
                          }`}
                        />

                        <div>
                          <p className="font-semibold text-sm text-gray-800">
                            Inactive
                          </p>
                          <p className="text-xs text-gray-500">
                            Products cannot be added or shown
                          </p>
                        </div>
                      </div>
                    </motion.label>
                  </div>

                  {/* WARNING NOTE */}
                  {formik.values.status === "inactive" && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-2 bg-yellow-50 border border-yellow-300 rounded-lg p-3"
                    >
                      <AlertTriangle
                        size={16}
                        className="text-yellow-600 mt-0.5"
                      />
                      <p className="text-xs text-yellow-800">
                        This category will be hidden from customers and cannot
                        be used for new products.
                      </p>
                    </motion.div>
                  )}
                </div>

                {/* ===============================
 👁 CATEGORY VISIBILITY
 =============================== */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Category Visibility
                  </label>

                  {/* Toggle Card */}
                  <div className="flex items-center justify-between bg-white mt-3 border border-gray-300 p-3">
                    <div className="flex items-start gap-3">
                      {formik.values.showCategory ? (
                        <Eye size={22} className="text-green-600 mt-0.5" />
                      ) : (
                        <EyeOff size={22} className="text-gray-500 mt-0.5" />
                      )}

                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          Show category to customers
                        </p>
                        <p className="text-xs text-gray-500">
                          Control whether customers can see this category on
                          your store.
                        </p>
                      </div>
                    </div>

                    {/* Toggle Switch */}
                    <button
                      type="button"
                      onClick={() =>
                        formik.setFieldValue(
                          "showCategory",
                          !formik.values.showCategory,
                        )
                      }
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                        formik.values.showCategory
                          ? "bg-green-500"
                          : "bg-gray-300"
                      }`}
                    >
                      <motion.span
                        layout
                        className="inline-block h-5 w-5 transform rounded-full bg-white shadow"
                        animate={{
                          x: formik.values.showCategory ? 20 : 2,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      />
                    </button>
                  </div>

                  {/* Consequence Note */}
                  {!formik.values.showCategory && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-2 bg-yellow-50 border border-yellow-300 rounded-lg p-3"
                    >
                      <AlertTriangle
                        size={16}
                        className="text-yellow-600 mt-0.5"
                      />
                      <p className="text-xs text-yellow-800">
                        Customers will not see this category on your store.
                        Products under this category will also be hidden from
                        browsing, but you can still manage them internally.
                      </p>
                    </motion.div>
                  )}
                </div>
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
