// import React, { useContext, useEffect, useState, useRef } from "react";
// import TimePicker from "react-time-picker";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import "react-time-picker/dist/TimePicker.css";
// import "react-clock/dist/Clock.css";
// import axios from "axios";
// import "./AddItemForm.scss";
// import { IoMdClose } from "react-icons/io";
// import { AppContext } from "../../../../../Context/Global_Context";
// import toast from "react-hot-toast";
// import { AutoImage, UpdateAutoImage } from "./AutoImage";
// import ReactQuill from "react-quill-new";
// import "react-quill-new/dist/quill.snow.css";
// import ProductDescriptionEditor from "./ProductDescriptionEditor";
// import { motion, AnimatePresence } from "framer-motion";
// import UpdateItemForm from "./UpdateItemForm";
// import ProductTypeSelector from "./ProductTypeSelector";
// import FootwearFields from "./FootWearFields";
// import GroceryVariants from "./GroceryVariants";
// import ClothingVariants from "./ClothingVariants";
// import ElectronicsFields from "./ElectronicsFields";
// const AddItemForm = ({
//   onSuccess,
//   setItemFormToggle,
//   selectedCategory,
//   ItemFormToggle,
//   setSelectedItem,
//   setSelectedCategory,
//   ItemEditFormToggle,
//   setItemEditFormToggle,
//   SingleItemId,
//   setSingleItemId,
//   // fetchItemsByCategory,
//   fetchItems,
//   usage,
//   limit,
//   setUsage,
//   setSingleItemSlug,
//   SingleItemSlug,
// }) => {
//   let { backendUrl, setReload, setItems, shop } = useContext(AppContext);
//   let [data, setData] = useState("");
//   const [uploading, setUploading] = useState(false);
//   const [uploadedUrl, setUploadedUrl] = useState("");
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const allSizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];
//   const HandleFetchItem = async () => {
//     if (!SingleItemId) return;

//     const toastId = toast.loading("Fetching...");
//     try {
//       const res = await axios.get(
//         `${backendUrl}/api/item/slug/${SingleItemSlug}/${shop[0]?._id}`,
//         {
//           withCredentials: true,
//         }
//       );
//       toast.dismiss(toastId);

//       setData(res.data.item);
//       // setUploadedUrl(res.data.item.image); // optional
//     } catch (error) {
//       toast.dismiss(toastId);
//       toast.error(error?.message || "Failed to fetch item");
//     }
//   };

//   useEffect(() => {
//     if (!SingleItemId) return; // ✅ only run if SingleItemId exists
//     HandleFetchItem();
//   }, [SingleItemId]);

//   //Upload Image

//   const handleFileChange = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     // ✅ Check file size (2MB = 2 * 1024 * 1024 bytes)
//     const maxSize = 2 * 1024 * 1024;
//     if (file.size > maxSize) {
//       toast.error("Image size should be under 2MB");
//       return;
//     }

//     setUploading(true);
//     setUploadProgress(0); // reset progress

//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("upload_preset", "zap_dine"); // your preset
//     formData.append("folder", "items"); // optional folder

//     try {
//       const res = await axios.post(
//         "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
//         formData,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//           onUploadProgress: (progressEvent) => {
//             const percent = Math.round(
//               (progressEvent.loaded * 100) / progressEvent.total
//             );
//             setUploadProgress(percent);
//           },
//         }
//       );

//       const data = res.data;

//       if (data.secure_url && data.public_id) {
//         setUploadedUrl(data.secure_url); // show preview

//         // ✅ set both in Formik
//         formik.setFieldValue("image", {
//           url: data.secure_url,
//           public_id: data.public_id,
//         });
//       } else {
//         toast.error("Image upload failed");
//       }
//     } catch (err) {
//       toast.error("Upload failed");
//       console.error("Cloudinary error", err);
//     } finally {
//       setUploading(false);
//     }
//   };

//   const units = [
//     // General
//     "Piece",
//     "Pack",
//     "Set",
//     "Pair",
//     "Combo",

//     // Weight
//     "Kg",
//     "Gram",
//     "mg",
//     "Quintal",
//     "Tonne",

//     // Volume
//     "Litre",
//     "ml",
//     "Gallon",
//     "Pint",

//     // Length / Dimension
//     "mm",
//     "cm",
//     "Inch",
//     "Foot",
//     "Meter",
//     "Yard",

//     // Quantity / Bulk
//     "Nos",
//     "Dozen",
//     "Gross",
//     "Roll",
//     "Sheet",
//     "Box",
//     "Carton",
//     "Case",

//     // Clothing / Footwear
//     "Size",

//     // Jewelry
//     "Carat",

//     // Electronics
//     "Unit",
//   ];

//   const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

//   //auto image
//   const [images, setImages] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [page, setPage] = useState(1);
//   const [showTooltip, setShowTooltip] = useState(false);
//   const [tooltipText, setTooltipText] = useState("Search Image");
//   const [hasMore, setHasMore] = useState(true);
//   const [categories, setCategories] = useState([]);
//   const [parentCategory, setParentCategory] = useState("");
//   const [subCategories, setSubCategories] = useState([]);
//   const [subCategory, setSubCategory] = useState("");

//   const loaderRef = useRef(null);

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const { data } = await axios.get(
//           `${backendUrl}/api/category/AllCategoryNames/${shop[0]?.shopUsername}`,
//           { withCredentials: true }
//         );
//         if (data.success) {
//           setCategories(data.categoryTree);
//         }
//       } catch (error) {
//         console.error("Error fetching categories:", error);
//       }
//     };
//     fetchCategories();
//   }, [shop[0]?.shopUsername]);

//   const validationSchema = Yup.object().shape({
//     itemName: Yup.string().required("Item name is required!"),
//     description: Yup.string().required("Description is required!"),
//     parentCategory: Yup.string()
//       .required("Please select a product category!")
//       .notOneOf([""], "Please select a valid product category!"),

//     productType: Yup.string().required("Product type is required!"),
//     // 🆕 Grocery Variants
//     groceryVariants: Yup.array().when("productType", {
//       is: "Grocery",
//       then: (schema) =>
//         schema
//           .of(
//             Yup.object().shape({
//               label: Yup.string().trim().required("Variant label is required!"),

//               qty: Yup.number()
//                 .typeError("Quantity must be a number")
//                 .positive("Quantity must be greater than 0")
//                 .required("Quantity is required!"),

//               unit: Yup.string().trim().required("Unit is required!"),

//               price: Yup.number()
//                 .typeError("Price must be a number")
//                 .positive("Price must be greater than 0")
//                 .required("Price is required!"),

//               offerPrice: Yup.number()
//                 .nullable()
//                 .transform((value, originalValue) =>
//                   String(originalValue).trim() === "" ? null : value
//                 )
//                 .min(0, "Offer price cannot be negative")
//                 .max(Yup.ref("price"), "Offer price cannot exceed price"),

//               discount: Yup.number()
//                 .nullable()
//                 .transform((value, originalValue) =>
//                   String(originalValue).trim() === "" ? null : value
//                 )
//                 .min(0, "Discount cannot be negative"),

//               gst: Yup.number()
//                 .typeError("GST must be a number")
//                 .min(0, "GST cannot be negative")
//                 .max(100, "GST cannot exceed 100%")
//                 .required("GST is required!"),

//               gstType: Yup.string()
//                 .oneOf(["exclusive", "inclusive"], "Invalid GST type")
//                 .required("GST type is required!"),

//               stock: Yup.number()
//                 .typeError("Stock must be a number")
//                 .min(0, "Stock cannot be negative")
//                 .required("Stock is required!"),
//             })
//           )
//           .min(1, "At least one grocery variant is required!"),
//     }),
//     footwearVariants: Yup.array().when("productType", {
//       is: "Footwear",
//       then: (schema) =>
//         schema
//           .of(
//             Yup.object().shape({
//               size: Yup.number()
//                 .typeError("Size must be a number")
//                 .required("Size is required!"),
//               price: Yup.number()
//                 .typeError("Price must be a number")
//                 .required("Price is required!"),
//               stock: Yup.number()
//                 .typeError("Stock must be a number")
//                 .required("Stock is required!"),
//               gst: Yup.number()
//                 .typeError("GST must be a number")
//                 .required("GST is required!"),
//               gstType: Yup.string().required("GST type is required!"),
//             })
//           )
//           .min(1, "Add at least one footwear variant!"),
//     }),

//     sizes: Yup.array().when("productType", {
//       is: "Clothing",
//       then: (schema) =>
//         schema
//           .of(
//             Yup.object().shape({
//               size: Yup.string().nullable().notRequired(),
//               selected: Yup.boolean().default(false),
//               price: Yup.number()
//                 .transform((val, orig) => (orig === "" ? null : val))
//                 .nullable()
//                 .when("selected", {
//                   is: true,
//                   then: (s) =>
//                     s
//                       .typeError("Price must be a number")
//                       .required("Price required for this size")
//                       .moreThan(0, "Price must be greater than 0"),
//                 }),
//               offerPrice: Yup.number()
//                 .transform((val, orig) => (orig === "" ? null : val))
//                 .nullable(),
//               stock: Yup.number()
//                 .transform((val, orig) => (orig === "" ? null : val))
//                 .nullable()
//                 .when("selected", {
//                   is: true,
//                   then: (s) =>
//                     s
//                       .typeError("Stock must be a number")
//                       .required("Stock required")
//                       .min(1, "Stock must be at least 1"),
//                 }),
//               discount: Yup.number().nullable(),
//             })
//           )
//           .test(
//             "at-least-one-size",
//             "At least one size must have Price and Stock",
//             (sizes) => {
//               if (!Array.isArray(sizes) || sizes.length === 0) return false;
//               return sizes.some(
//                 (s) => Number(s?.price) > 0 && Number(s?.stock) > 0
//               );
//             }
//           )
//           .required("At least one valid size is required"),
//       otherwise: (schema) => schema.notRequired(),
//     }),

//     // Electronics
// electronics: Yup.object().when("productType", {
//   is: "Electronics",
//   then: (schema) =>
//     schema
//       .shape({
//         brand: Yup.string().trim().required("Brand is required"),
//         model: Yup.string().trim().required("Model is required"),
//         warranty: Yup.string().nullable(),
//         color: Yup.string().nullable(),
//         features: Yup.string().nullable(),

//         price: Yup.number()
//           .typeError("Price must be a number")
//           .required("Price is required")
//           .moreThan(0),

//         offerPrice: Yup.number()
//           .nullable()
//           .test("less-than-price", "Offer price must be less than price", function (v) {
//             if (!v) return true;
//             return v < this.parent.price;
//           }),

//         stock: Yup.number()
//           .typeError("Stock must be a number")
//           .required("Stock is required")
//           .min(1),
//       })
//       .required(),
//   otherwise: (schema) => schema.strip(), // 🔥 IMPORTANT
// }),

//     ImageType: Yup.string()
//       .oneOf(["Upload_Image", "Paste_Image_Address"])
//       .required("Please select an image type!"),

//     image: Yup.object().when("ImageType", {
//       is: "Upload_Image",
//       then: (schema) =>
//         schema.shape({
//           url: Yup.string()
//             .required("Image upload is required!")
//             .url("Invalid image URL format!"),
//           public_id: Yup.string().nullable(),
//         }),
//       otherwise: (schema) =>
//         schema.shape({
//           url: Yup.string().url("Invalid image URL format!"),
//           public_id: Yup.string().nullable(),
//         }),
//     }),

//     ImageAddress: Yup.string().when("ImageType", {
//       is: "Paste_Image_Address",
//       then: (schema) => schema.required("Image address is required!"),

//       otherwise: (schema) => schema.notRequired(),
//     }),
//     IconLink: Yup.string().when("ImageType", {
//       is: "Icon_Link",
//       then: (schema) =>
//         schema.required("Icon link is required!").url("Must be a valid URL!"),
//       otherwise: (schema) => schema.notRequired(),
//     }),
//   });

//   // Create
//   const formik = useFormik({
//     initialValues: {
//       categoryName: selectedCategory?.categoryName || "",
//       shopUsername: shop[0]?.shopUsername || "",
//       parentCategory: "",
//       subCategory: "",
//       productType: "Grocery", // default
//       productLabel: "",

//       // Common
//       itemName: "",
//       description: "",
//       showItem: true,
//       outOfStock: false,

//       ImageType: "Upload_Image",
//       ImageAddress: "",
//       IconLink: "",
//       image: { url: "", public_id: "" },

//       // 🔹 Product Codes
//       sku: "",
//       barcode: "",
//       hsnCode: "",

//       // 🔹 SEO / Meta
//       metaTitle: "",
//       metaDescription: "",
//       metaKeywords: "",
//       tags: "",

//       // Clothing
//       sizes: [
//         {
//           size: "S",
//           brand: "",
//           selected: false,
//           price: "",
//           offerPrice: "",
//           discount: 0,
//           stock: 0,
//           gst: 0,
//           gstType: "exclusive",
//         },
//         // {
//         //   size: "M",
//         //   brand: "",
//         //   selected: false,
//         //   price: "",
//         //   offerPrice: "",
//         //   discount: 0,
//         //   stock: 0,
//         //   gstType: "exclusive",
//         // },
//         // {
//         //   size: "L",
//         //   brand: "",
//         //   selected: false,
//         //   price: "",
//         //   offerPrice: "",
//         //   discount: 0,
//         //   stock: 0,
//         //   gst: 0,
//         //   gstType: "exclusive",
//         // },
//         // {
//         //   size: "XL",
//         //   brand: "",
//         //   selected: false,
//         //   price: "",
//         //   offerPrice: "",
//         //   discount: 0,
//         //   stock: 0,
//         //   gst: 0,
//         //   gstType: "exclusive",
//         // },
//         // {
//         //   size: "2XL",
//         //   brand: "",
//         //   selected: false,
//         //   price: "",
//         //   offerPrice: "",
//         //   discount: 0,
//         //   stock: 0,
//         //   gst: 0,
//         //   gstType: "exclusive",
//         // },
//         // {
//         //   size: "3XL",
//         //   brand: "",
//         //   selected: false,
//         //   price: "",
//         //   offerPrice: "",
//         //   discount: 0,
//         //   stock: 0,
//         //   gst: 0,
//         //   gstType: "exclusive",
//         // },
//       ],
//       groceryVariants: [
//         {
//           label: "1Kg",
//           qty: 1,
//           unit: "Kg",
//           price: "",
//           offerPrice: "",
//           discount: 0,
//           gst: 0,
//           gstType: "exclusive",
//           stock: "",
//         },
//       ],

//       footwearVariants: [
//         {
//           size: "",
//           color: "",
//           stock: "",
//           price: "",
//           offerPrice: "",
//           discount: 0,
//           brand: "",
//           gst: "",
//           gstType: "exclusive",
//         },
//       ],

//       expiryDate: "",
//       manufactureDate: "",
//       organic: false,

//       // Electronics
// electronics: {
//   brand: "",
//   model: "",
//   warranty: "",
//   color: "",
//   features: "",
//   sku: "",
//   qty: 1,
//   price: "",
//   offerPrice: "",
//   stock: "",
//   outOfStock: false,
// },

//       // Furniture
//       material: "",
//       dimensions: "",
//       weightCapacity: "",
//       furnitureColor: "",
//       qtyFurniture: 1,
//       priceFurniture: "",
//       offerPriceFurniture: "",
//       discountFurniture: 0,
//       stockFurniture: "",
//     },

//     validationSchema: validationSchema,

//     onSubmit: async (values, { resetForm }) => {
//       let payload = {
//         itemName: values.itemName,
//         description: values.description,
//         productType: values.productType,
//         shopUsername: shop[0]?.shopUsername,
//         parentCategory: values.parentCategory,
//         subCategory: values.subCategory,
//         showItem: values.showItem,
//         image: values.image,
//         ImageType: values.ImageType,
//         ImageAddress: values.ImageAddress,
//         IconLink: values.IconLink,
//         productLabel: values.productLabel,

//         // 🔹 New fields
//         sku: values.sku || undefined, // optional, backend will auto if missing
//         barcode: values.barcode,
//         hsnCode: values.hsnCode,
//         metaTitle: values.metaTitle,
//         metaDescription: values.metaDescription,
//         metaKeywords: values.metaKeywords
//           ? values.metaKeywords.split(",").map((kw) => kw.trim())
//           : [],
//         tags: values.tags ? values.tags.split(",").map((t) => t.trim()) : [],
//       };

//       // ✅ Type-specific
//       switch (values.productType) {
//         case "Clothing":
//           payload.clothing = {
//             sizes: values.sizes
//               .filter((s) => s.price && s.stock > 0)
//               .map((s) => ({
//                 size: s.size,
//                 brand: s.brand || "",
//                 price: Number(s.price) || 0,
//                 offerPrice: s.offerPrice ? Number(s.offerPrice) : null,
//                 discount:
//                   s.price && s.offerPrice
//                     ? Math.round(((s.price - s.offerPrice) / s.price) * 100)
//                     : s.discount || 0,
//                 gst: s.gst ? Number(s.gst) : 0,
//                 gstType: s.gstType || "exclusive",
//                 stock: s.stock ? Number(s.stock) : 0,
//               })),
//           };
//           break;

//         case "Grocery":
//           payload.grocery = {
//             variants: values.groceryVariants.map((v) => ({
//               label: v.label,
//               qty: Number(v.qty),
//               unit: v.unit,
//               price: Number(v.price),
//               offerPrice: v.offerPrice ? Number(v.offerPrice) : null,
//               discount: v.discount ? Number(v.discount) : 0,
//               gst: v.gst ? Number(v.gst) : 0,
//               gstType: v.gstType,
//               stock: v.stock ? Number(v.stock) : 0,
//             })),
//           };
//           break;
//         case "Footwear":
//           payload.footwear = {
//             variants: values.footwearVariants.map((v) => ({
//               brand: v.brand,
//               size: Number(v.size),
//               color: v.color,
//               price: Number(v.price),
//               offerPrice: v.offerPrice ? Number(v.offerPrice) : null,
//               discount: v.discount ? Number(v.discount) : 0,
//               gst: v.gst ? Number(v.gst) : 0,
//               gstType: v.gstType,
//               stock: v.stock ? Number(v.stock) : 0,
//             })),
//           };
//           break;
//     case "Electronics":
// payload.electronics = {
//   brand: values.electronics.brand,
//   model: values.electronics.model,
//   warranty: values.electronics.warranty || "",
//   color: values.electronics.color || "",
//   features: values.electronics.features || "",
//   sku: values.electronics.sku || null,
//   qty: values.electronics.qty || 1,
//   price: Number(values.electronics.price),
//   offerPrice: values.electronics.offerPrice
//     ? Number(values.electronics.offerPrice)
//     : null,
//   stock: Number(values.electronics.stock),
// };

//   break;

//         case "Furniture":
//           payload.furniture = {
//             material: values.material,
//             dimensions: values.dimensions,
//             weightCapacity: values.weightCapacity || "",
//             color: values.furnitureColor,
//             qty: values.qtyFurniture ? Number(values.qtyFurniture) : 0,
//             price: values.priceFurniture ? Number(values.priceFurniture) : 0,
//             gst: values.gst ? Number(values.gst) : 0,
//             gstType: values.gstType,
//             offerPrice: values.offerPriceFurniture
//               ? Number(values.offerPriceFurniture)
//               : null,
//             discount: values.discountFurniture
//               ? Number(values.discountFurniture)
//               : 0,
//             stock: values.stockFurniture ? Number(values.stockFurniture) : 0,
//             finalPrice: values.offerPriceFurniture
//               ? Number(values.offerPriceFurniture)
//               : values.priceFurniture
//               ? Number(values.priceFurniture) -
//                 (Number(values.priceFurniture) *
//                   (values.discountFurniture || 0)) /
//                   100
//               : 0,
//           };
//           break;

//         default:
//           payload.price = values.price ? Number(values.price) : 0;
//           payload.offerPrice = values.offerPrice
//             ? Number(values.offerPrice)
//             : null;
//           (payload.gst = values.gst ? Number(values.gst) : 0),
//             (payload.gstType = values.gstType),
//             (payload.discount = values.discount ? Number(values.discount) : 0);
//           break;
//       }

//       // API Call
//       const toastId = toast.loading("Creating...");
//       try {
//         const res = await axios.post(`${backendUrl}/api/item`, payload, {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//             "Content-Type": "application/json",
//           },
//           withCredentials: true,
//         });

//         toast.dismiss(toastId);
//         toast.success(res.data.message);
//         resetForm();
//         fetchItems();
//         setReload((prev) => !prev);
//         setSelectedCategory(res.data?.category);
//         setUsage((prev) => prev + 1);
//         setTimeout(() => setItemFormToggle(false), 500);
//         onSuccess && onSuccess();
//       } catch (error) {
//         toast.dismiss(toastId);
//         toast.error(error?.response?.data?.message || "Error creating item");
//       }
//     },
//   });
//   console.log(formik.values)
//   function markAllTouched(values) {
//     const touched = {};
//     Object.keys(values).forEach((key) => {
//       const value = values[key];
//       if (
//         value !== null &&
//         typeof value === "object" &&
//         !Array.isArray(value)
//       ) {
//         touched[key] = markAllTouched(value);
//       } else if (Array.isArray(value)) {
//         touched[key] = value.map((v) =>
//           typeof v === "object" ? markAllTouched(v) : true
//         );
//       } else {
//         touched[key] = true;
//       }
//     });
//     return touched;
//   }

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       // 🔹 Step 1: Recursively mark all fields (including nested) as touched
//       const allTouched = markAllTouched(formik.values);
//       await formik.setTouched(allTouched);

//       // 🔹 Step 2: Validate entire form
//       const errors = await formik.validateForm();

//       if (Object.keys(errors).length > 0) {
//         // Find the first invalid field key (even nested)
//         const firstErrorKey = findFirstErrorKey(errors);

//         if (firstErrorKey) {
//           const selector = `[name="${firstErrorKey
//             .replace(/\./g, "\\.")
//             .replace(/\[/g, "\\[")
//             .replace(/\]/g, "\\]")}"]`;

//           const errorElement = document.querySelector(selector);

//           if (errorElement) {
//             errorElement.scrollIntoView({
//               behavior: "smooth",
//               block: "center",
//             });
//             errorElement.focus({ preventScroll: true });

//             // Highlight the field visually
//             errorElement.classList.add("ring-1", "ring-red-400");
//             setTimeout(
//               () => errorElement.classList.remove("ring-1", "ring-red-400"),
//               500
//             );
//           } else {
//             // If field not in DOM (like hidden section), show a toast
//             toast.error("Please fill all required fields!");
//           }
//         }

//         return; // Stop submission
//       }

//       // 🔹 Step 3: Submit form if valid
//       await formik.submitForm();
//     } catch (err) {
//       console.error("Validation error:", err);
//     }
//   };

//   // 🧩 Helper function to get first nested error key
//   function findFirstErrorKey(obj, prefix = "") {
//     for (const key in obj) {
//       const value = obj[key];
//       const fullKey = prefix ? `${prefix}.${key}` : key;

//       if (typeof value === "string") {
//         return fullKey;
//       }
//       if (typeof value === "object" && value !== null) {
//         const nested = findFirstErrorKey(value, fullKey);
//         if (nested) return nested;
//       }
//     }
//     return null;
//   }

//   const slugify = (text) => {
//     return text
//       .toString()
//       .toLowerCase()
//       .trim()
//       .replace(/[\s\_]+/g, "-") // replace spaces/underscores with -
//       .replace(/[^a-z0-9\-\/]+/g, "") // remove invalid chars (keep / for hierarchy)
//       .replace(/\-+/g, "-"); // collapse multiple dashes
//   };
//   const [manualEdit, setManualEdit] = useState({
//     sku: false,
//     metaTitle: false,
//     metaDescription: false,
//     metaKeywords: false,
//     tags: false,
//   });

//   useEffect(() => {
//     const category = formik.values.productType || "Other";
//     const itemName = formik.values.itemName || "";

//     // 🔹 SKU
//     if (!manualEdit.sku) {
//       const shortId = Math.random().toString(36).substring(2, 6).toUpperCase();
//       formik.setFieldValue(
//         "sku",
//         `${itemName.slice(0, 3).toUpperCase()}-${shortId}`
//       );
//     }

//     // 🔹 Meta Title
//     if (!manualEdit.metaTitle) {
//       formik.setFieldValue(
//         "metaTitle",
//         `${itemName} | ${category} | ${shop[0]?.shopName || ""}`
//       );
//     }

//     // 🔹 Meta Description
//     if (!manualEdit.metaDescription) {
//       formik.setFieldValue(
//         "metaDescription",
//         `Buy ${itemName} from our ${category} collection at ${
//           shop[0]?.shopName || ""
//         }. Best prices and quality guaranteed.`
//       );
//     }

//     // 🔹 Meta Keywords
//     if (!manualEdit.metaKeywords) {
//       const keywords = [itemName, category, shop[0]?.shopName]
//         .filter(Boolean)
//         .map((k) => k.toLowerCase());
//       formik.setFieldValue("metaKeywords", keywords.join(", "));
//     }

//     // 🔹 Tags
//     if (!manualEdit.tags) {
//       const tags = [itemName, category].filter(Boolean);
//       formik.setFieldValue("tags", tags.join(", "));
//     }
//   }, [formik.values.itemName, formik.values.productType, shop]);
//   // ✅ Place Row here, not inside JSX
//   const Row = ({ label, value, bold, highlight }) => (
//     <div
//       className={`flex justify-between ${
//         bold ? "font-semibold" : "font-normal"
//       } ${highlight ? "text-green-700" : "text-gray-700"}`}
//     >
//       <span>{label}</span>
//       <span>{value}</span>
//     </div>
//   );

//   return (
//     <>
//       {ItemFormToggle && (
//         <>
//           <div className="relative itemform_container z-[1000] ">
//             <div
//               className="close_form z-[1000]"
//               onClick={() => setItemFormToggle(false)}
//             >
//               <IoMdClose />
//             </div>
//             <form
//               onSubmit={handleFormSubmit}
//               className="p-1 space-y-3 Item_form_container max-w-6xl "
//             >
//               <h2 className="text-lg font-semibold">Add New Product</h2>

//               {/* category */}
//               <div className="category flex time_group justify-between w-full mx:flex-col">
//                 {/* Parent Category */}
//                 {categories?.length > 0 && (
//                   <div className="form_group relative">
//                     <label
//                       htmlFor="parentCategory"
//                       className="text-gray-500 text-1xl font-medium"
//                     >
//                       Product Category{" "}
//                       <small className="text-red-700 text-md">*</small>
//                     </label>
//                     <select
//                       name="parentCategory"
//                       id="parentCategory"
//                       value={formik.values.parentCategory}
//                       onChange={formik.handleChange}
//                       className="w-full border border-gray-400 outline-none rounded-md p-2 select text-gray-700"
//                     >
//                       <option value="">{`<---  Select Your Product Category  --->`}</option>
//                       {categories?.map((cat, index) => (
//                         <option key={index} value={cat.parentCategory}>
//                           {cat.parentCategory}
//                         </option>
//                       ))}
//                     </select>
//                     {formik.touched.parentCategory &&
//                       formik.errors.parentCategory && (
//                         <p className="text-red-500 text-sm mt-1 absolute bottom-1 right-5">
//                           {formik.errors.parentCategory}
//                         </p>
//                       )}
//                   </div>
//                 )}

//                 {/* Sub-Category */}
//                 {formik.values.parentCategory &&
//                   categories?.find(
//                     (cat) => cat.parentCategory === formik.values.parentCategory
//                   )?.children?.length > 0 && (
//                     <div className="form_group">
//                       <label
//                         htmlFor="subCategory"
//                         className="text-gray-500 text-1xl font-medium"
//                       >
//                         Sub-Category <small>(optional)</small>
//                       </label>
//                       <select
//                         name="subCategory"
//                         id="subCategory"
//                         value={formik.values.subCategory}
//                         onChange={formik.handleChange}
//                         onBlur={formik.handleBlur}
//                         className={`w-full border outline-none rounded-md p-2 select text-gray-700
//           ${
//             formik.touched.subCategory && formik.errors.subCategory
//               ? "border-red-500"
//               : "border-gray-400"
//           }`}
//                       >
//                         <option value="">{`<-- Select Sub-Category -->`}</option>
//                         {categories
//                           ?.find(
//                             (cat) =>
//                               cat.parentCategory ===
//                               formik.values.parentCategory
//                           )
//                           ?.children?.map((sub, index) => (
//                             <option key={index} value={sub}>
//                               {sub}
//                             </option>
//                           ))}
//                       </select>

//                       {formik.touched.subCategory &&
//                         formik.errors.subCategory && (
//                           <p className="text-red-500 text-sm mt-1">
//                             {formik.errors.subCategory}
//                           </p>
//                         )}
//                     </div>
//                   )}
//               </div>

//               {/* productName */}
//               <div className="form_group relative mb-4">
//                 <label className="text-gray-500 text-1xl font-medium">
//                   Product Name <small className="text-red-700 text-md">*</small>
//                 </label>
//                 <input
//                   type="text"
//                   name="itemName"
//                   className="w-full border p-2"
//                   {...formik.getFieldProps("itemName")}
//                 />
//                 {formik.touched.itemName && formik.errors.itemName && (
//                   <div className="text-red-500 text-sm  error">
//                     {formik.errors.itemName}
//                   </div>
//                 )}
//                 <div className="slug absolute -bottom-5 right-2">
//                   <small className="text-blue-700">
//                     <span className="text-gray-700 font-semibold">Slug : </span>
//                     {slugify(
//                       [
//                         shop[0]?.shopUsername,
//                         formik.values.parentCategory,
//                         formik.values.subCategory,
//                         formik.values.itemName,
//                       ]
//                         .filter(Boolean) // remove empty/null values
//                         .join("/")
//                     )}
//                   </small>
//                 </div>
//               </div>

//               {/* Decription */}
//               <ProductDescriptionEditor formik={formik} />

//               {/* Product Type */}
//               <ProductTypeSelector formik={formik} />

//               {/* Clothing Product Fields */}

//               {formik.values.productType === "Clothing" && (
//                 <ClothingVariants
//                   formik={formik}
//                   allSizes={["XS", "S", "M", "L", "XL", "2XL", "3XL"]}
//                 />
//               )}
//               {/* 🧺 Grocery Section */}
//               {formik.values.productType === "Grocery" && (
//                 <GroceryVariants formik={formik} units={units} />
//               )}
//               {/* Electronics */}

//               {formik.values.productType === "Electronics" && (
//                 <ElectronicsFields formik={formik} />
//               )}

//               {formik.values.productType === "Footwear" && (
//                 <FootwearFields formik={formik} />
//               )}

//               {/* Product Highlight */}
//               <div className="mt-4">
//                 <label className="block text-gray-700 font-medium mb-2">
//                   Product Highlight
//                 </label>

//                 {/* Scrollable container for mobile, grid for larger screens */}
//                 <div
//                   className="   grid grid-cols-2 gap-3 p-2
//     sm:grid-cols-3
//     md:grid-cols-4
//     lg:grid-cols-5
//     xl:grid-cols-6
//     overflow-visible"
//                 >
//                   {[
//                     {
//                       value: "",
//                       label: "None",
//                       color: "gray",
//                       icon: "",
//                       tooltip: "No highlight badge will be shown",
//                     },
//                     {
//                       value: "limited-time",
//                       label: "Limited Time",
//                       color: "blue",
//                       icon: "⏳",
//                       tooltip: "Available only for a short period",
//                     },
//                     {
//                       value: "limited-stock",
//                       label: "Limited Stock",
//                       color: "red",
//                       icon: "📦",
//                       tooltip: "Hurry! Only a few left in stock",
//                     },
//                     {
//                       value: "new-arrival",
//                       label: "New Arrival",
//                       color: "green",
//                       icon: "🆕",
//                       tooltip: "Recently added to the store",
//                     },
//                     {
//                       value: "best-seller",
//                       label: "Best Seller",
//                       color: "orange",
//                       icon: "🔥",
//                       tooltip: "Customer favorite product",
//                     },
//                   ].map((item) => {
//                     const isSelected =
//                       formik.values.productLabel === item.value;
//                     return (
//                       <label
//                         key={item.value}
//                         className={`
//             relative flex items-center justify-center cursor-pointer rounded-md p-2 flex-shrink-0 transition min-w-[100px]
//             ${
//               isSelected
//                 ? `border-1 border-${item.color}-500 bg-${item.color}-50 shadow-md`
//                 : "border border-gray-200 hover:border-gray-400 bg-white"
//             }
//             hover:scale-105
//           `}
//                       >
//                         <input
//                           type="radio"
//                           name="productLabel"
//                           value={item.value}
//                           checked={isSelected}
//                           onChange={formik.handleChange}
//                           className="absolute opacity-0 w-0 h-0"
//                         />

//                         {/* Badge Content */}
//                         <div className="flex items-center gap-1 justify-center">
//                           {item.icon && (
//                             <span className={`text-${item.color}-600 text-sm`}>
//                               {item.icon}
//                             </span>
//                           )}
//                           <span
//                             className={`text-${item.color}-700 font-semibold text-xs sm:text-sm truncate`}
//                           >
//                             {item.label}
//                           </span>
//                         </div>

//                         {/* Tooltip */}
//                         <span className="absolute hidden group-hover:block sm:group-hover:block bg-black text-white text-xs rounded-md px-2 py-1 -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap z-10 opacity-0 group-hover:opacity-100 transition-opacity">
//                           {item.tooltip}
//                         </span>

//                         {/* Active selection indicator */}
//                         {isSelected && (
//                           <span
//                             className={`absolute -top-1 -right-1 w-2 h-2 rounded-full bg-${item.color}-500 shadow-md animate-pulse`}
//                           ></span>
//                         )}
//                       </label>
//                     );
//                   })}
//                 </div>

//                 <small className="block text-gray-500 mt-2 italic text-sm">
//                   Pick one highlight (optional). Customers will see this badge
//                   on the product card.
//                 </small>
//               </div>

//               <label htmlFor="image" className="text-gray-600">
//                 Product Image
//               </label>
//               <div className="image_type">
//                 <div className="banner_type">
//                   <label htmlFor="ImageType">Image Type</label>
//                   <select
//                     name="ImageType"
//                     onBlur={formik.handleBlur}
//                     onChange={formik.handleChange}
//                     value={formik.values.ImageType}
//                   >
//                     <option value="Upload_Image">Upload_Image</option>

//                     <option value="Paste_Image_Address">
//                       Paste_Image_Address
//                     </option>
//                     <option value="Icon_Link">Icon_Link</option>
//                   </select>
//                 </div>
//               </div>

//               {formik.values.ImageType === "Upload_Image" && (
//                 <div className="my-4 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md bg-gray-50 relative">
//                   <div className="relative flex flex-col sm:flex-row w-full items-center justify-between gap-4">
//                     {/* Upload Button */}
//                     <label className="cursor-pointer text-center sm:w-48 w-full text-gray-500 hover:text-gray-700 flex flex-col items-center justify-center border-2 border-gray-200 p-4 rounded-md bg-white shadow-sm transition hover:shadow-md">
//                       <div className="text-4xl mb-2">📷</div>
//                       <span className="block text-sm font-medium">
//                         Click to Upload item image
//                       </span>
//                       <input
//                         type="file"
//                         accept="image/*"
//                         onChange={handleFileChange}
//                         className="hidden"
//                       />
//                     </label>

//                     {/* Preview */}
//                     <div className="flex flex-col justify-center items-center gap-2 sm:w-48 w-full relative">
//                       <img
//                         src={
//                           formik.values?.image?.url ||
//                           "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
//                         }
//                         alt="item preview"
//                         className={`w-28 h-28 object-cover rounded  border border-gray-200 transition-all ${
//                           uploading ? "filter blur-sm brightness-90" : ""
//                         }`}
//                       />

//                       {/* Overlay with spinner */}
//                       {uploading && (
//                         <div className="absolute w-28 h-28 top-0 left-1/2 -translate-x-1/2 flex items-center justify-center bg-gray-200 bg-opacity-30 rounded">
//                           <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-8 w-8 border-t-blue-500 animate-spin"></div>
//                         </div>
//                       )}

//                       <p className="text-xs text-gray-500 text-center">
//                         <sup className="text-red-500">*</sup>Only files up to{" "}
//                         <strong>2MB</strong> are allowed.
//                       </p>

//                       {/* Validation error */}
//                       {formik.touched.image?.url &&
//                         formik.errors.image?.url && (
//                           <div className="error text-red-500 text-sm mt-1 text-center">
//                             {formik.errors.image?.url}
//                           </div>
//                         )}
//                     </div>
//                   </div>

//                   {/* Upload Progress */}
//                   {uploading && (
//                     <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-11/12 bg-gray-200 rounded-full h-2 mt-4 overflow-hidden shadow-inner">
//                       <div
//                         className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white text-xs font-semibold transition-all"
//                         style={{ width: `${uploadProgress}%` }}
//                       >
//                         {uploadProgress}%
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* //ImageAddress Upload */}
//               {formik.values.ImageType === "Paste_Image_Address" && (
//                 <div className="flex flex-col gap-4 w-full">
//                   {/* Image Preview + Search Section */}
//                   <div className="flex flex-col sm:flex-row gap-4">
//                     {/* Image Preview */}
//                     <div className="sm:w-1/6 w-full flex justify-start">
//                       <label
//                         htmlFor="Image"
//                         className="w-full sm:w-[180px] border border-gray-300 rounded-lg bg-gray-50 overflow-hidden flex justify-center items-center"
//                       >
//                         <img
//                           src={
//                             formik.values.ImageAddress?.length > 0
//                               ? formik.values.ImageAddress
//                               : "https://img.freepik.com/free-vector/illustration-cloud-storage_53876-37579.jpg?w=996"
//                           }
//                           alt="Preview"
//                           className="object-contain w-full h-[120px] sm:h-[180px]"
//                         />
//                       </label>
//                     </div>

//                     {/* Search Input */}
//                     <div className="flex-1 sm:flex-1/2 relative flex flex-col gap-2">
//                       <label
//                         htmlFor="categoryImageName"
//                         className="text-sm font-medium text-gray-700"
//                       >
//                         Enter Product Name to Search
//                       </label>
//                       <input
//                         type="text"
//                         name="categoryImageName"
//                         id="categoryImageName"
//                         placeholder="e.g., Apple image png"
//                         onBlur={formik.handleBlur}
//                         onChange={formik.handleChange}
//                         value={formik.values.productImageName}
//                         className={`border rounded-md p-2 py-3 w-full sm:w-100 text-gray-700 text-sm focus:outline-none focus:ring-2 ${
//                           formik.errors.productImageName &&
//                           formik.touched.productImageName
//                             ? "border-red-400 focus:ring-red-400"
//                             : "border-gray-400 focus:ring-indigo-400"
//                         }`}
//                       />
//                       <p className="text-xs text-gray-500">
//                         🔍 Try searching for{" "}
//                         <span className="font-medium">“Banana png”</span>,{" "}
//                         <span className="font-medium">“Apple transparent”</span>
//                         , or{" "}
//                         <span className="font-medium">“Vegetable icon”</span>.
//                       </p>

//                       {/* Auto Search Result Tooltip / Component */}
//                       <div className="absolute sm:left-[35%] left-80 top-7 sm:top-8 z-10">
//                         <AutoImage
//                           backendUrl={backendUrl}
//                           formik={formik}
//                           images={images}
//                           setImages={setImages}
//                           loading={loading}
//                           setLoading={setLoading}
//                           page={page}
//                           setPage={setPage}
//                           showTooltip={showTooltip}
//                           setShowTooltip={setShowTooltip}
//                           tooltipText={tooltipText}
//                           setTooltipText={setTooltipText}
//                           hasMore={hasMore}
//                           setHasMore={setHasMore}
//                           loaderRef={loaderRef}
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   {/* Image Gallery */}
//                   {images.length > 0 && (
//                     <div className="w-full">
//                       <h4 className="text-gray-800 font-semibold text-sm mb-2">
//                         Select Your Perfect Image
//                       </h4>

//                       <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-2 border border-gray-200 rounded-lg p-2 bg-white shadow max-h-40 overflow-y-auto">
//                         {images.map((url, idx) => (
//                           <img
//                             key={idx}
//                             src={url}
//                             alt={`option-${idx}`}
//                             className="w-full h-24 object-contain border border-gray-200 rounded-md cursor-pointer hover:ring-2 hover:ring-green-500 transition-all"
//                             onClick={() => {
//                               formik.setFieldValue("ImageAddress", url);
//                               toast.success("Image selected ✅");
//                             }}
//                           />
//                         ))}

//                         <div
//                           ref={loaderRef}
//                           className="col-span-full flex justify-center py-2"
//                         >
//                           {loading && (
//                             <span className="text-gray-500 text-xs">
//                               Loading...
//                             </span>
//                           )}
//                           {!hasMore && !loading && (
//                             <span className="text-gray-400 text-xs">
//                               No more results
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {/* Paste Image Address Section */}
//                   <div className="w-full relative">
//                     <label
//                       htmlFor="ImageAddress"
//                       className="text-sm font-medium text-gray-700"
//                     >
//                       Paste Image Address
//                     </label>
//                     <input
//                       type="text"
//                       id="ImageAddress"
//                       name="ImageAddress"
//                       placeholder="https://img.asistostech.com/free-photo/..."
//                       onBlur={formik.handleBlur}
//                       onChange={formik.handleChange}
//                       value={formik.values.ImageAddress}
//                       className={`mt-1 border rounded-md p-2 py-3 w-full text-sm focus:outline-none focus:ring-2 ${
//                         formik.errors.ImageAddress &&
//                         formik.touched.ImageAddress
//                           ? "border-red-400 focus:ring-red-400"
//                           : "border-gray-400 focus:ring-indigo-400"
//                       }`}
//                     />
//                     {formik.errors.ImageAddress &&
//                       formik.touched.ImageAddress && (
//                         <p className="text-red-500 text-xs mt-1 absolute -bottom-4 right-0">
//                           {formik.errors.ImageAddress}
//                         </p>
//                       )}
//                   </div>
//                 </div>
//               )}
//               {/* //Icon_Tag Upload*/}
//               {formik.values.ImageType == "Icon_Link" ? (
//                 <>
//                   <div className="form_group serviceImage">
//                     <label htmlFor="Image">
//                       <img
//                         src={
//                           formik.values.IconLink != null &&
//                           formik.values.IconLink != undefined &&
//                           formik.values.IconLink.length > 0
//                             ? formik.values.IconLink
//                             : "https://img.icons8.com/?size=100&id=OZzk5umGngVd&format=png&color=000000"
//                         }
//                         alt=""
//                         className="icon_image"
//                       />

//                       {/* <i className="bx bxs-edit-location"></i> */}
//                     </label>
//                     <label htmlFor="IconLink">Paste Icon Link</label>
//                     <input
//                       type="text"
//                       placeholder="Eg : https://img.icons8.com/?size=100&id=0W25y0EGmKP4&format=png&color=000000"
//                       name="IconLink"
//                       id="IconLink"
//                       onBlur={formik.handleBlur}
//                       onChange={formik.handleChange}
//                       value={formik.values.IconLink}
//                       className={
//                         formik.errors.IconLink && formik.touched.IconLink
//                           ? "input_error"
//                           : "input_success"
//                       }
//                     />
//                     {formik.errors.IconLink && formik.touched.IconLink && (
//                       <div className="error text-red-500 text-sm mt-1">
//                         {formik.errors.IconLink}
//                       </div>
//                     )}
//                   </div>
//                 </>
//               ) : (
//                 ""
//               )}
//               {/* ===== Product Codes & SEO / Meta Fields ===== */}
//               <div className="space-y-4">
//                 {/* ===== Product Codes Row ===== */}
//                 <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
//                   {/* SKU */}
//                   <div className="flex-1 form_group relative">
//                     <label className="text-gray-500 text-sm font-medium">
//                       SKU{" "}
//                       <small className="text-gray-500 text-sm">
//                         (Leave blank for auto)
//                       </small>
//                     </label>
//                     <input
//                       type="text"
//                       name="sku"
//                       className="w-full border border-gray-300 p-2"
//                       placeholder="Auto-generated  if left blank"
//                       {...formik.getFieldProps("sku")}
//                     />
//                     {formik.touched.sku && formik.errors.sku && (
//                       <div className="text-red-500 text-sm error">
//                         {formik.errors.sku}
//                       </div>
//                     )}
//                   </div>

//                   {/* Barcode */}
//                   <div className="flex-1 form_group relative">
//                     <label className="text-gray-500 text-sm font-medium">
//                       Barcode
//                       <small className="text-gray-500 text-sm">
//                         (optional)
//                       </small>
//                     </label>
//                     <input
//                       type="text"
//                       name="barcode"
//                       className="w-full border border-gray-300 p-2"
//                       {...formik.getFieldProps("barcode")}
//                     />
//                     {formik.touched.barcode && formik.errors.barcode && (
//                       <div className="text-red-500 text-sm error">
//                         {formik.errors.barcode}
//                       </div>
//                     )}
//                   </div>

//                   {/* HSN Code */}
//                   <div className="flex-1 form_group relative">
//                     <label className="text-gray-500 text-1xl font-medium">
//                       HSN Code
//                       <small className="text-gray-500 text-sm">
//                         (optional)
//                       </small>
//                     </label>
//                     <input
//                       type="text"
//                       name="hsnCode"
//                       className="w-full border border-gray-300 p-2"
//                       {...formik.getFieldProps("hsnCode")}
//                     />
//                     {formik.touched.hsnCode && formik.errors.hsnCode && (
//                       <div className="text-red-500 text-sm error">
//                         {formik.errors.hsnCode}
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 {/* ===== Meta Title & Keywords Row ===== */}
//                 <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
//                   {/* Meta Title */}
//                   <div className="flex-1 form_group relative">
//                     <label className="text-gray-500 text-sm font-medium">
//                       Meta Title
//                     </label>
//                     <input
//                       type="text"
//                       name="metaTitle"
//                       className="w-full border border-gray-300 p-2"
//                       placeholder="Auto-generated from Item Name & Category"
//                       {...formik.getFieldProps("metaTitle")}
//                     />
//                     {formik.touched.metaTitle && formik.errors.metaTitle && (
//                       <div className="text-red-500 text-sm error">
//                         {formik.errors.metaTitle}
//                       </div>
//                     )}
//                   </div>

//                   {/* Meta Keywords */}
//                   <div className="flex-1 form_group relative">
//                     <label className="text-gray-500 text-sm font-medium">
//                       Meta Keywords{" "}
//                       <small className="text-gray-500 text-sm">
//                         (comma separated)
//                       </small>
//                     </label>
//                     <input
//                       type="text"
//                       name="metaKeywords"
//                       className="w-full border border-gray-300 p-2"
//                       placeholder="Auto-generated from Item Name & Category"
//                       {...formik.getFieldProps("metaKeywords")}
//                     />
//                     {formik.touched.metaKeywords &&
//                       formik.errors.metaKeywords && (
//                         <div className="text-red-500 text-sm error">
//                           {formik.errors.metaKeywords}
//                         </div>
//                       )}
//                   </div>
//                 </div>

//                 {/* ===== Meta Description & Tags Row ===== */}
//                 <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
//                   {/* Meta Description */}
//                   <div className="flex-1 form_group relative">
//                     <label className="text-gray-500 text-sm font-medium">
//                       Meta Description
//                     </label>
//                     <textarea
//                       name="metaDescription"
//                       id="metaDescription"
//                       rows={3}
//                       className="w-full border border-gray-400 rounded-sm p-2"
//                       placeholder="Auto-generated from Item Name & Category"
//                       {...formik.getFieldProps("metaDescription")}
//                     ></textarea>
//                     {formik.touched.metaDescription &&
//                       formik.errors.metaDescription && (
//                         <div className="text-red-500 text-sm error">
//                           {formik.errors.metaDescription}
//                         </div>
//                       )}
//                   </div>

//                   {/* Tags */}
//                   <div className="flex-1 form_group relative">
//                     <label className="text-gray-500 text-1xl font-medium">
//                       Tags{" "}
//                       <small className="text-gray-500 text-sm">
//                         (comma separated)
//                       </small>
//                     </label>
//                     <input
//                       type="text"
//                       name="tags"
//                       className="w-full border p-2"
//                       placeholder="Auto-generated from Item Name & Category"
//                       {...formik.getFieldProps("tags")}
//                     />
//                     {formik.touched.tags && formik.errors.tags && (
//                       <div className="text-red-500 text-sm error">
//                         {formik.errors.tags}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-between w-full">
//                 <div className="form_group ">
//                   <label className="flex gap-1.5">
//                     <input
//                       type="checkbox"
//                       name="showItem"
//                       checked={formik.values.showItem}
//                       onChange={() =>
//                         formik.setFieldValue(
//                           "showItem",
//                           !formik.values.showItem
//                         )
//                       }
//                     />
//                     Show Product to Customers
//                   </label>
//                 </div>
//                 <div className="form_group flex align-middle justify-end w-full m-auto">
//                   <label className="flex gap-1.5 align-middle justify-end w-full m-auto">
//                     <input
//                       type="checkbox"
//                       name="outOfStock"
//                       checked={formik.values.outOfStock}
//                       onChange={() =>
//                         formik.setFieldValue(
//                           "outOfStock",
//                           !formik.values.outOfStock
//                         )
//                       }
//                     />
//                     Out Of Stock
//                   </label>
//                 </div>
//               </div>
//               <div className="actions flex justify-end gap-4 w-full pb-15">
//                 {/* Save Button */}
//                 <button
//                   type="button"
//                   className={`mt-4 px-6 py-2  justify-end rounded bg-gray-600 text-white ${
//                     uploading
//                       ? "opacity-50 cursor-not-allowed"
//                       : "hover:bg-gray-700"
//                   }`}
//                   onClick={() => setItemFormToggle(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={uploading}
//                   className={`mt-4 px-6 py-2  justify-end rounded bg-green-600 text-white ${
//                     uploading
//                       ? "opacity-50 cursor-not-allowed"
//                       : "hover:bg-green-700"
//                   }`}
//                 >
//                   {uploading ? "Uploading..." : "Save"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </>
//       )}

//       {ItemEditFormToggle && (
//         <UpdateItemForm
//           ItemFormToggle={ItemFormToggle}
//           setItemFormToggle={setItemFormToggle}
//           selectedCategory={selectedCategory}
//           setSelectedCategory={setSelectedCategory}
//           setSelectedItem={setItems}
//           ItemEditFormToggle={ItemEditFormToggle}
//           setItemEditFormToggle={setItemEditFormToggle}
//           SingleItemId={SingleItemId}
//           setSingleItemId={setSingleItemId}
//           fetchItems={fetchItems}
//           setSingleItemSlug={setSingleItemSlug}
//           SingleItemSlug={SingleItemSlug}
//         />
//       )}
//     </>
//   );
// };

// export default AddItemForm;

import React, { useContext, useEffect, useState, useRef } from "react";
import TimePicker from "react-time-picker";
import { useFormik } from "formik";
import * as Yup from "yup";
import "react-time-picker/dist/TimePicker.css";
import "react-clock/dist/Clock.css";
import axios from "axios";
import "./AddItemForm.scss";
import { IoMdClose } from "react-icons/io";
import { AppContext } from "../../../../../Context/Global_Context";
import toast from "react-hot-toast";
import { AutoImage, UpdateAutoImage } from "./AutoImage";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import ProductDescriptionEditor from "./ProductDescriptionEditor";
import { motion, AnimatePresence } from "framer-motion";
import UpdateItemForm from "./UpdateItemForm";
import ProductTypeSelector from "./ProductTypeSelector";
import FootwearFields from "./FootWearFields";
import GroceryVariants from "./GroceryVariants";
import ClothingVariants from "./ClothingVariants";
import ElectronicsVariants from "./ElectronicsFields";
const AddItemForm = ({
  onSuccess,
  setItemFormToggle,
  selectedCategory,
  ItemFormToggle,
  setSelectedItem,
  setSelectedCategory,
  ItemEditFormToggle,
  setItemEditFormToggle,
  SingleItemId,
  setSingleItemId,
  // fetchItemsByCategory,
  fetchItems,
  usage,
  limit,
  setUsage,
  setSingleItemSlug,
  SingleItemSlug,
}) => {
  let { backendUrl, setReload, setItems, shop } = useContext(AppContext);
  let [data, setData] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const allSizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];
  const HandleFetchItem = async () => {
    if (!SingleItemId) return;

    const toastId = toast.loading("Fetching...");
    try {
      const res = await axios.get(
        `${backendUrl}/api/item/slug/${SingleItemSlug}/${shop[0]?._id}`,
        {
          withCredentials: true,
        }
      );
      toast.dismiss(toastId);

      setData(res.data.item);
      // setUploadedUrl(res.data.item.image); // optional
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error?.message || "Failed to fetch item");
    }
  };

  useEffect(() => {
    if (!SingleItemId) return; // ✅ only run if SingleItemId exists
    HandleFetchItem();
  }, [SingleItemId]);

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
    setUploadProgress(0); // reset progress

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine"); // your preset
    formData.append("folder", "items"); // optional folder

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

      const data = res.data;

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

  const units = [
    // General
    "Piece",
    "Pack",
    "Set",
    "Pair",
    "Combo",

    // Weight
    "Kg",
    "Gram",
    "mg",
    "Quintal",
    "Tonne",

    // Volume
    "Litre",
    "ml",
    "Gallon",
    "Pint",

    // Length / Dimension
    "mm",
    "cm",
    "Inch",
    "Foot",
    "Meter",
    "Yard",

    // Quantity / Bulk
    "Nos",
    "Dozen",
    "Gross",
    "Roll",
    "Sheet",
    "Box",
    "Carton",
    "Case",

    // Clothing / Footwear
    "Size",

    // Jewelry
    "Carat",

    // Electronics
    "Unit",
  ];

  const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  //auto image
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipText, setTooltipText] = useState("Search Image");
  const [hasMore, setHasMore] = useState(true);
  const [categories, setCategories] = useState([]);
  const [parentCategory, setParentCategory] = useState("");
  const [subCategories, setSubCategories] = useState([]);
  const [subCategory, setSubCategory] = useState("");

  const loaderRef = useRef(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/category/AllCategoryNames/${shop[0]?.shopUsername}`,
          { withCredentials: true }
        );
        if (data.success) {
          setCategories(data.categoryTree);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, [shop[0]?.shopUsername]);

  const validationSchema = Yup.object().shape({
    itemName: Yup.string().required("Item name is required!"),
    description: Yup.string().required("Description is required!"),
    parentCategory: Yup.string()
      .required("Please select a product category!")
      .notOneOf([""], "Please select a valid product category!"),

    productType: Yup.string().required("Product type is required!"),
    // 🆕 Grocery Variants
    groceryVariants: Yup.array().when("productType", {
      is: "Grocery",
      then: (schema) =>
        schema
          .of(
            Yup.object().shape({
              label: Yup.string().trim().required("Variant label is required!"),

              qty: Yup.number()
                .typeError("Quantity must be a number")
                .positive("Quantity must be greater than 0")
                .required("Quantity is required!"),

              unit: Yup.string().trim().required("Unit is required!"),

              price: Yup.number()
                .typeError("Price must be a number")
                .positive("Price must be greater than 0")
                .required("Price is required!"),

              offerPrice: Yup.number()
                .nullable()
                .transform((value, originalValue) =>
                  String(originalValue).trim() === "" ? null : value
                )
                .min(0, "Offer price cannot be negative")
                .max(Yup.ref("price"), "Offer price cannot exceed price"),

              discount: Yup.number()
                .nullable()
                .transform((value, originalValue) =>
                  String(originalValue).trim() === "" ? null : value
                )
                .min(0, "Discount cannot be negative"),

              gst: Yup.number()
                .typeError("GST must be a number")
                .min(0, "GST cannot be negative")
                .max(100, "GST cannot exceed 100%")
                .required("GST is required!"),

              gstType: Yup.string()
                .oneOf(["exclusive", "inclusive"], "Invalid GST type")
                .required("GST type is required!"),

              stock: Yup.number()
                .typeError("Stock must be a number")
                .min(0, "Stock cannot be negative")
                .required("Stock is required!"),
            })
          )
          .min(1, "At least one grocery variant is required!"),
    }),
    footwearVariants: Yup.array().when("productType", {
      is: "Footwear",
      then: (schema) =>
        schema
          .of(
            Yup.object().shape({
              size: Yup.number()
                .typeError("Size must be a number")
                .required("Size is required!"),
              price: Yup.number()
                .typeError("Price must be a number")
                .required("Price is required!"),
              stock: Yup.number()
                .typeError("Stock must be a number")
                .required("Stock is required!"),
              gst: Yup.number()
                .typeError("GST must be a number")
                .required("GST is required!"),
              gstType: Yup.string().required("GST type is required!"),
            })
          )
          .min(1, "Add at least one footwear variant!"),
    }),

    sizes: Yup.array().when("productType", {
      is: "Clothing",
      then: (schema) =>
        schema
          .of(
            Yup.object().shape({
              size: Yup.string().nullable().notRequired(),
              selected: Yup.boolean().default(false),
              price: Yup.number()
                .transform((val, orig) => (orig === "" ? null : val))
                .nullable()
                .when("selected", {
                  is: true,
                  then: (s) =>
                    s
                      .typeError("Price must be a number")
                      .required("Price required for this size")
                      .moreThan(0, "Price must be greater than 0"),
                }),
              offerPrice: Yup.number()
                .transform((val, orig) => (orig === "" ? null : val))
                .nullable(),
              stock: Yup.number()
                .transform((val, orig) => (orig === "" ? null : val))
                .nullable()
                .when("selected", {
                  is: true,
                  then: (s) =>
                    s
                      .typeError("Stock must be a number")
                      .required("Stock required")
                      .min(1, "Stock must be at least 1"),
                }),
              discount: Yup.number().nullable(),
            })
          )
          .test(
            "at-least-one-size",
            "At least one size must have Price and Stock",
            (sizes) => {
              if (!Array.isArray(sizes) || sizes.length === 0) return false;
              return sizes.some(
                (s) => Number(s?.price) > 0 && Number(s?.stock) > 0
              );
            }
          )
          .required("At least one valid size is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
       // Electronics
     electronicsVariants: Yup.array().when("productType", {
      is: "Electronics",
      then: (schema) =>
        schema
          .of(
            Yup.object().shape({
          brand: Yup.string().when("productType", {
      is: "Electronics",
      then: (schema) => schema.required("Brand is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    model: Yup.string().when("productType", {
      is: "Electronics",
      then: (schema) => schema.required("Model number is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    warranty: Yup.string().when("productType", {
      is: "Electronics",
      then: (schema) => schema.required("Warranty info is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
            })
          )
          .min(1, "At least one Electrical variant is required!"),
    }),
 
   
    ImageType: Yup.string()
      .oneOf(["Upload_Image", "Paste_Image_Address"])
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

      otherwise: (schema) => schema.notRequired(),
    }),
    IconLink: Yup.string().when("ImageType", {
      is: "Icon_Link",
      then: (schema) =>
        schema.required("Icon link is required!").url("Must be a valid URL!"),
      otherwise: (schema) => schema.notRequired(),
    }),
  });

  // Create
  const formik = useFormik({
    initialValues: {
      categoryName: selectedCategory?.categoryName || "",
      shopUsername: shop[0]?.shopUsername || "",
      parentCategory: "",
      subCategory: "",
      productType: "Grocery", // default
      productLabel: "",

      // Common
      itemName: "",
      description: "",
      showItem: true,
      outOfStock: false,

      ImageType: "Upload_Image",
      ImageAddress: "",
      IconLink: "",
      image: { url: "", public_id: "" },

      // 🔹 Product Codes
      sku: "",
      barcode: "",
      hsnCode: "",

      // 🔹 SEO / Meta
      metaTitle: "",
      metaDescription: "",
      metaKeywords: "",
      tags: "",

      // Clothing
      sizes: [
        {
          size: "S",
          brand: "",
          selected: false,
          price: "",
          offerPrice: "",
          discount: 0,
          stock: 0,
          gst: 0,
          gstType: "exclusive",
        },
        // {
        //   size: "M",
        //   brand: "",
        //   selected: false,
        //   price: "",
        //   offerPrice: "",
        //   discount: 0,
        //   stock: 0,
        //   gstType: "exclusive",
        // },
        // {
        //   size: "L",
        //   brand: "",
        //   selected: false,
        //   price: "",
        //   offerPrice: "",
        //   discount: 0,
        //   stock: 0,
        //   gst: 0,
        //   gstType: "exclusive",
        // },
        // {
        //   size: "XL",
        //   brand: "",
        //   selected: false,
        //   price: "",
        //   offerPrice: "",
        //   discount: 0,
        //   stock: 0,
        //   gst: 0,
        //   gstType: "exclusive",
        // },
        // {
        //   size: "2XL",
        //   brand: "",
        //   selected: false,
        //   price: "",
        //   offerPrice: "",
        //   discount: 0,
        //   stock: 0,
        //   gst: 0,
        //   gstType: "exclusive",
        // },
        // {
        //   size: "3XL",
        //   brand: "",
        //   selected: false,
        //   price: "",
        //   offerPrice: "",
        //   discount: 0,
        //   stock: 0,
        //   gst: 0,
        //   gstType: "exclusive",
        // },
      ],
      groceryVariants: [
        {
          label: "1Kg",
          qty: 1,
          unit: "Kg",
          price: "",
          offerPrice: "",
          discount: 0,
          gst: 0,
          gstType: "exclusive",
          stock: "",
        },
      ],

      footwearVariants: [
        {
          size: "",
          color: "",
          stock: "",
          price: "",
          offerPrice: "",
          discount: 0,
          brand: "",
          gst: "",
          gstType: "exclusive",
        },
      ],
electronicsVariants: [
  {
    brand: "",
    model: "",
    warranty: "",
    color: "",

    features: [], // ✅ array of { title, description }

    price: "",
    offerPrice: "",
    discount: 0,

    gst: 0,
    gstType: "exclusive",

    stock: 0,

    sku: "",
    barcode: "",
  },
],

      expiryDate: "",
      manufactureDate: "",
      organic: false,
 

      // Furniture
      material: "",
      dimensions: "",
      weightCapacity: "",
      furnitureColor: "",
      qtyFurniture: 1,
      priceFurniture: "",
      offerPriceFurniture: "",
      discountFurniture: 0,
      stockFurniture: "",
    },

    validationSchema: validationSchema,

    onSubmit: async (values, { resetForm }) => {
      let payload = {
        itemName: values.itemName,
        description: values.description,
        productType: values.productType,
        shopUsername: shop[0]?.shopUsername,
        parentCategory: values.parentCategory,
        subCategory: values.subCategory,
        showItem: values.showItem,
        image: values.image,
        ImageType: values.ImageType,
        ImageAddress: values.ImageAddress,
        IconLink: values.IconLink,
        productLabel: values.productLabel,

        // 🔹 New fields
        sku: values.sku || undefined, // optional, backend will auto if missing
        barcode: values.barcode,
        hsnCode: values.hsnCode,
        metaTitle: values.metaTitle,
        metaDescription: values.metaDescription,
        metaKeywords: values.metaKeywords
          ? values.metaKeywords.split(",").map((kw) => kw.trim())
          : [],
        tags: values.tags ? values.tags.split(",").map((t) => t.trim()) : [],
      };
if (
  values.productType === "Electronics" &&
  values.electronicsVariants.filter(v => v.brand && v.model && v.price).length === 0
) {
  toast.error("Add at least one valid electronics variant");
  return;
}

      // ✅ Type-specific
      switch (values.productType) {
        case "Clothing":
          payload.clothing = {
            sizes: values.sizes
              .filter((s) => s.price && s.stock > 0)
              .map((s) => ({
                size: s.size,
                brand: s.brand || "",
                price: Number(s.price) || 0,
                offerPrice: s.offerPrice ? Number(s.offerPrice) : null,
                discount:
                  s.price && s.offerPrice
                    ? Math.round(((s.price - s.offerPrice) / s.price) * 100)
                    : s.discount || 0,
                gst: s.gst ? Number(s.gst) : 0,
                gstType: s.gstType || "exclusive",
                stock: s.stock ? Number(s.stock) : 0,
              })),
          };
          break;

        case "Grocery":
          payload.grocery = {
            variants: values.groceryVariants.map((v) => ({
              label: v.label,
              qty: Number(v.qty),
              unit: v.unit,
              price: Number(v.price),
              offerPrice: v.offerPrice ? Number(v.offerPrice) : null,
              discount: v.discount ? Number(v.discount) : 0,
              gst: v.gst ? Number(v.gst) : 0,
              gstType: v.gstType,
              stock: v.stock ? Number(v.stock) : 0,
            })),
          };
          break;
        case "Footwear":
          payload.footwear = {
            variants: values.footwearVariants.map((v) => ({
              brand: v.brand,
              size: Number(v.size),
              color: v.color,
              price: Number(v.price),
              offerPrice: v.offerPrice ? Number(v.offerPrice) : null,
              discount: v.discount ? Number(v.discount) : 0,
              gst: v.gst ? Number(v.gst) : 0,
              gstType: v.gstType,
              stock: v.stock ? Number(v.stock) : 0,
            })),
          };
          break;

// ---- PAYLOAD BUILD ----
case "Electronics":
  payload.electronics = {
    variants: values.electronicsVariants
      .filter(v => v.brand && v.model && v.price)
      .map(v => ({
        brand: v.brand,
        model: v.model,
        warranty: v.warranty || "",
        color: v.color || "",

        // ✅ CORRECT FEATURES HANDLING
        features: Array.isArray(v.features)
          ? v.features
              .filter(f => f.title)
              .map(f => ({
                title: f.title,
                description: f.description || "",
              }))
          : [],

        price: Number(v.price),
        offerPrice: v.offerPrice ? Number(v.offerPrice) : null,

        discount:
          v.price && v.offerPrice && v.offerPrice < v.price
            ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
            : 0,

        gst: Number(v.gst) || 0,
        gstType: v.gstType || "exclusive",

        stock: Number(v.stock) || 0,

        sku: v.sku || undefined,
        barcode: v.barcode || undefined,
      })),
  };
  break;

        case "Furniture":
          payload.furniture = {
            material: values.material,
            dimensions: values.dimensions,
            weightCapacity: values.weightCapacity || "",
            color: values.furnitureColor,
            qty: values.qtyFurniture ? Number(values.qtyFurniture) : 0,
            price: values.priceFurniture ? Number(values.priceFurniture) : 0,
            gst: values.gst ? Number(values.gst) : 0,
            gstType: values.gstType,
            offerPrice: values.offerPriceFurniture
              ? Number(values.offerPriceFurniture)
              : null,
            discount: values.discountFurniture
              ? Number(values.discountFurniture)
              : 0,
            stock: values.stockFurniture ? Number(values.stockFurniture) : 0,
            finalPrice: values.offerPriceFurniture
              ? Number(values.offerPriceFurniture)
              : values.priceFurniture
              ? Number(values.priceFurniture) -
                (Number(values.priceFurniture) *
                  (values.discountFurniture || 0)) /
                  100
              : 0,
          };
          break;

        default:
          payload.price = values.price ? Number(values.price) : 0;
          payload.offerPrice = values.offerPrice
            ? Number(values.offerPrice)
            : null;
          (payload.gst = values.gst ? Number(values.gst) : 0),
            (payload.gstType = values.gstType),
            (payload.discount = values.discount ? Number(values.discount) : 0);
          break;
      }


      // API Call
      const toastId = toast.loading("Creating...");
      try {
        const res = await axios.post(`${backendUrl}/api/item`, payload, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        });

        toast.dismiss(toastId);
        toast.success(res.data.message);
        resetForm();
        fetchItems();
        setReload((prev) => !prev);
        setSelectedCategory(res.data?.category);
        setUsage((prev) => prev + 1);
        setTimeout(() => setItemFormToggle(false), 500);
        onSuccess && onSuccess();
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(error?.response?.data?.message || "Error creating item");
      }
    },
  });

  function markAllTouched(values) {
    const touched = {};
    Object.keys(values).forEach((key) => {
      const value = values[key];
      if (
        value !== null &&
        typeof value === "object" &&
        !Array.isArray(value)
      ) {
        touched[key] = markAllTouched(value);
      } else if (Array.isArray(value)) {
        touched[key] = value.map((v) =>
          typeof v === "object" ? markAllTouched(v) : true
        );
      } else {
        touched[key] = true;
      }
    });
    return touched;
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    try {
      // 🔹 Step 1: Recursively mark all fields (including nested) as touched
      const allTouched = markAllTouched(formik.values);
      await formik.setTouched(allTouched);

      // 🔹 Step 2: Validate entire form
      const errors = await formik.validateForm();

      if (Object.keys(errors).length > 0) {
        // Find the first invalid field key (even nested)
        const firstErrorKey = findFirstErrorKey(errors);

        if (firstErrorKey) {
          const selector = `[name="${firstErrorKey
            .replace(/\./g, "\\.")
            .replace(/\[/g, "\\[")
            .replace(/\]/g, "\\]")}"]`;

          const errorElement = document.querySelector(selector);

          if (errorElement) {
            errorElement.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
            errorElement.focus({ preventScroll: true });

            // Highlight the field visually
            errorElement.classList.add("ring-1", "ring-red-400");
            setTimeout(
              () => errorElement.classList.remove("ring-1", "ring-red-400"),
              500
            );
          } else {
            // If field not in DOM (like hidden section), show a toast
            toast.error("Please fill all required fields!");
          }
        }

        return; // Stop submission
      }

      // 🔹 Step 3: Submit form if valid
      await formik.submitForm();
    } catch (err) {
      console.error("Validation error:", err);
    }
  };

  // 🧩 Helper function to get first nested error key
  function findFirstErrorKey(obj, prefix = "") {
    for (const key in obj) {
      const value = obj[key];
      const fullKey = prefix ? `${prefix}.${key}` : key;

      if (typeof value === "string") {
        return fullKey;
      }
      if (typeof value === "object" && value !== null) {
        const nested = findFirstErrorKey(value, fullKey);
        if (nested) return nested;
      }
    }
    return null;
  }

  const slugify = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/[\s\_]+/g, "-") // replace spaces/underscores with -
      .replace(/[^a-z0-9\-\/]+/g, "") // remove invalid chars (keep / for hierarchy)
      .replace(/\-+/g, "-"); // collapse multiple dashes
  };
  const [manualEdit, setManualEdit] = useState({
    sku: false,
    metaTitle: false,
    metaDescription: false,
    metaKeywords: false,
    tags: false,
  });

  useEffect(() => {
    const category = formik.values.productType || "Other";
    const itemName = formik.values.itemName || "";

    // 🔹 SKU
    if (!manualEdit.sku) {
      const shortId = Math.random().toString(36).substring(2, 6).toUpperCase();
      formik.setFieldValue(
        "sku",
        `${itemName.slice(0, 3).toUpperCase()}-${shortId}`
      );
    }

    // 🔹 Meta Title
    if (!manualEdit.metaTitle) {
      formik.setFieldValue(
        "metaTitle",
        `${itemName} | ${category} | ${shop[0]?.shopName || ""}`
      );
    }

    // 🔹 Meta Description
    if (!manualEdit.metaDescription) {
      formik.setFieldValue(
        "metaDescription",
        `Buy ${itemName} from our ${category} collection at ${
          shop[0]?.shopName || ""
        }. Best prices and quality guaranteed.`
      );
    }

    // 🔹 Meta Keywords
    if (!manualEdit.metaKeywords) {
      const keywords = [itemName, category, shop[0]?.shopName]
        .filter(Boolean)
        .map((k) => k.toLowerCase());
      formik.setFieldValue("metaKeywords", keywords.join(", "));
    }

    // 🔹 Tags
    if (!manualEdit.tags) {
      const tags = [itemName, category].filter(Boolean);
      formik.setFieldValue("tags", tags.join(", "));
    }
  }, [formik.values.itemName, formik.values.productType, shop]);
  // ✅ Place Row here, not inside JSX
  const Row = ({ label, value, bold, highlight }) => (
    <div
      className={`flex justify-between ${
        bold ? "font-semibold" : "font-normal"
      } ${highlight ? "text-green-700" : "text-gray-700"}`}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );

  return (
    <>
      {ItemFormToggle && (
        <>
          <div className="relative itemform_container z-[1000] ">
            <div
              className="close_form z-[1000]"
              onClick={() => setItemFormToggle(false)}
            >
              <IoMdClose />
            </div>
            <form
              onSubmit={handleFormSubmit}
              className="p-1 space-y-3 Item_form_container max-w-6xl "
            >
              <h2 className="text-lg font-semibold">Add New Product</h2>

              {/* category */}
              <div className="category flex time_group justify-between w-full mx:flex-col">
                {/* Parent Category */}
                {categories?.length > 0 && (
                  <div className="form_group relative">
                    <label
                      htmlFor="parentCategory"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      Product Category{" "}
                      <small className="text-red-700 text-md">*</small>
                    </label>
                    <select
                      name="parentCategory"
                      id="parentCategory"
                      value={formik.values.parentCategory}
                      onChange={formik.handleChange}
                      className="w-full border border-gray-400 outline-none rounded-md p-2 select text-gray-700"
                    >
                      <option value="">{`<---  Select Your Product Category  --->`}</option>
                      {categories?.map((cat, index) => (
                        <option key={index} value={cat.parentCategory}>
                          {cat.parentCategory}
                        </option>
                      ))}
                    </select>
                    {formik.touched.parentCategory &&
                      formik.errors.parentCategory && (
                        <p className="text-red-500 text-sm mt-1 absolute bottom-1 right-5">
                          {formik.errors.parentCategory}
                        </p>
                      )}
                  </div>
                )}

                {/* Sub-Category */}
                {formik.values.parentCategory &&
                  categories?.find(
                    (cat) => cat.parentCategory === formik.values.parentCategory
                  )?.children?.length > 0 && (
                    <div className="form_group">
                      <label
                        htmlFor="subCategory"
                        className="text-gray-500 text-1xl font-medium"
                      >
                        Sub-Category <small>(optional)</small>
                      </label>
                      <select
                        name="subCategory"
                        id="subCategory"
                        value={formik.values.subCategory}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className={`w-full border outline-none rounded-md p-2 select text-gray-700 
          ${
            formik.touched.subCategory && formik.errors.subCategory
              ? "border-red-500"
              : "border-gray-400"
          }`}
                      >
                        <option value="">{`<-- Select Sub-Category -->`}</option>
                        {categories
                          ?.find(
                            (cat) =>
                              cat.parentCategory ===
                              formik.values.parentCategory
                          )
                          ?.children?.map((sub, index) => (
                            <option key={index} value={sub}>
                              {sub}
                            </option>
                          ))}
                      </select>

                      {formik.touched.subCategory &&
                        formik.errors.subCategory && (
                          <p className="text-red-500 text-sm mt-1">
                            {formik.errors.subCategory}
                          </p>
                        )}
                    </div>
                  )}
              </div>

              {/* productName */}
              <div className="form_group relative mb-4">
                <label className="text-gray-500 text-1xl font-medium">
                  Product Name <small className="text-red-700 text-md">*</small>
                </label>
                <input
                  type="text"
                  name="itemName"
                  className="w-full border p-2"
                  {...formik.getFieldProps("itemName")}
                />
                {formik.touched.itemName && formik.errors.itemName && (
                  <div className="text-red-500 text-sm  error">
                    {formik.errors.itemName}
                  </div>
                )}
                <div className="slug absolute -bottom-5 right-2">
                  <small className="text-blue-700">
                    <span className="text-gray-700 font-semibold">Slug : </span>
                    {slugify(
                      [
                        shop[0]?.shopUsername,
                        formik.values.parentCategory,
                        formik.values.subCategory,
                        formik.values.itemName,
                      ]
                        .filter(Boolean) // remove empty/null values
                        .join("/")
                    )}
                  </small>
                </div>
              </div>

              {/* Decription */}
              <ProductDescriptionEditor formik={formik} />

              {/* Product Type */}
              <ProductTypeSelector formik={formik} />

              {/* Clothing Product Fields */}

              {formik.values.productType === "Clothing" && (
                <ClothingVariants
                  formik={formik}
                  allSizes={["XS", "S", "M", "L", "XL", "2XL", "3XL"]}
                />
              )}

              {/* 🧺 Grocery Section */}
              {formik.values.productType === "Grocery" && (
                <GroceryVariants formik={formik} units={units} />
              )}

              {/* Electronics */}
              {formik.values.productType === "Electronics" && (
               <ElectronicsVariants  formik={formik}/>
              )}

              {formik.values.productType === "Footwear" && (
                <FootwearFields formik={formik} />
              )}

              {/* Product Highlight */}
              <div className="mt-4">
                <label className="block text-gray-700 font-medium mb-2">
                  Product Highlight
                </label>

                {/* Scrollable container for mobile, grid for larger screens */}
                <div
                  className="   grid grid-cols-2 gap-3 p-2
    sm:grid-cols-3
    md:grid-cols-4
    lg:grid-cols-5
    xl:grid-cols-6
    overflow-visible"
                >
                  {[
                    {
                      value: "",
                      label: "None",
                      color: "gray",
                      icon: "",
                      tooltip: "No highlight badge will be shown",
                    },
                    {
                      value: "limited-time",
                      label: "Limited Time",
                      color: "blue",
                      icon: "⏳",
                      tooltip: "Available only for a short period",
                    },
                    {
                      value: "limited-stock",
                      label: "Limited Stock",
                      color: "red",
                      icon: "📦",
                      tooltip: "Hurry! Only a few left in stock",
                    },
                    {
                      value: "new-arrival",
                      label: "New Arrival",
                      color: "green",
                      icon: "🆕",
                      tooltip: "Recently added to the store",
                    },
                    {
                      value: "best-seller",
                      label: "Best Seller",
                      color: "orange",
                      icon: "🔥",
                      tooltip: "Customer favorite product",
                    },
                  ].map((item) => {
                    const isSelected =
                      formik.values.productLabel === item.value;
                    return (
                      <label
                        key={item.value}
                        className={`
            relative flex items-center justify-center cursor-pointer rounded-md p-2 flex-shrink-0 transition min-w-[100px]
            ${
              isSelected
                ? `border-1 border-${item.color}-500 bg-${item.color}-50 shadow-md`
                : "border border-gray-200 hover:border-gray-400 bg-white"
            } 
            hover:scale-105
          `}
                      >
                        <input
                          type="radio"
                          name="productLabel"
                          value={item.value}
                          checked={isSelected}
                          onChange={formik.handleChange}
                          className="absolute opacity-0 w-0 h-0"
                        />

                        {/* Badge Content */}
                        <div className="flex items-center gap-1 justify-center">
                          {item.icon && (
                            <span className={`text-${item.color}-600 text-sm`}>
                              {item.icon}
                            </span>
                          )}
                          <span
                            className={`text-${item.color}-700 font-semibold text-xs sm:text-sm truncate`}
                          >
                            {item.label}
                          </span>
                        </div>

                        {/* Tooltip */}
                        <span className="absolute hidden group-hover:block sm:group-hover:block bg-black text-white text-xs rounded-md px-2 py-1 -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                          {item.tooltip}
                        </span>

                        {/* Active selection indicator */}
                        {isSelected && (
                          <span
                            className={`absolute -top-1 -right-1 w-2 h-2 rounded-full bg-${item.color}-500 shadow-md animate-pulse`}
                          ></span>
                        )}
                      </label>
                    );
                  })}
                </div>

                <small className="block text-gray-500 mt-2 italic text-sm">
                  Pick one highlight (optional). Customers will see this badge
                  on the product card.
                </small>
              </div>

              <label htmlFor="image" className="text-gray-600">
                Product Image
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

              {formik.values.ImageType === "Upload_Image" && (
                <div className="my-4 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md bg-gray-50 relative">
                  <div className="relative flex flex-col sm:flex-row w-full items-center justify-between gap-4">
                    {/* Upload Button */}
                    <label className="cursor-pointer text-center sm:w-48 w-full text-gray-500 hover:text-gray-700 flex flex-col items-center justify-center border-2 border-gray-200 p-4 rounded-md bg-white shadow-sm transition hover:shadow-md">
                      <div className="text-4xl mb-2">📷</div>
                      <span className="block text-sm font-medium">
                        Click to Upload item image
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>

                    {/* Preview */}
                    <div className="flex flex-col justify-center items-center gap-2 sm:w-48 w-full relative">
                      <img
                        src={
                          formik.values?.image?.url ||
                          "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
                        }
                        alt="item preview"
                        className={`w-28 h-28 object-cover rounded  border border-gray-200 transition-all ${
                          uploading ? "filter blur-sm brightness-90" : ""
                        }`}
                      />

                      {/* Overlay with spinner */}
                      {uploading && (
                        <div className="absolute w-28 h-28 top-0 left-1/2 -translate-x-1/2 flex items-center justify-center bg-gray-200 bg-opacity-30 rounded">
                          <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-8 w-8 border-t-blue-500 animate-spin"></div>
                        </div>
                      )}

                      <p className="text-xs text-gray-500 text-center">
                        <sup className="text-red-500">*</sup>Only files up to{" "}
                        <strong>2MB</strong> are allowed.
                      </p>

                      {/* Validation error */}
                      {formik.touched.image?.url &&
                        formik.errors.image?.url && (
                          <div className="error text-red-500 text-sm mt-1 text-center">
                            {formik.errors.image?.url}
                          </div>
                        )}
                    </div>
                  </div>

                  {/* Upload Progress */}
                  {uploading && (
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-11/12 bg-gray-200 rounded-full h-2 mt-4 overflow-hidden shadow-inner">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white text-xs font-semibold transition-all"
                        style={{ width: `${uploadProgress}%` }}
                      >
                        {uploadProgress}%
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* //ImageAddress Upload */}
              {formik.values.ImageType === "Paste_Image_Address" && (
                <div className="flex flex-col gap-4 w-full">
                  {/* Image Preview + Search Section */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Image Preview */}
                    <div className="sm:w-1/6 w-full flex justify-start">
                      <label
                        htmlFor="Image"
                        className="w-full sm:w-[180px] border border-gray-300 rounded-lg bg-gray-50 overflow-hidden flex justify-center items-center"
                      >
                        <img
                          src={
                            formik.values.ImageAddress?.length > 0
                              ? formik.values.ImageAddress
                              : "https://img.freepik.com/free-vector/illustration-cloud-storage_53876-37579.jpg?w=996"
                          }
                          alt="Preview"
                          className="object-contain w-full h-[120px] sm:h-[180px]"
                        />
                      </label>
                    </div>

                    {/* Search Input */}
                    <div className="flex-1 sm:flex-1/2 relative flex flex-col gap-2">
                      <label
                        htmlFor="categoryImageName"
                        className="text-sm font-medium text-gray-700"
                      >
                        Enter Product Name to Search
                      </label>
                      <input
                        type="text"
                        name="categoryImageName"
                        id="categoryImageName"
                        placeholder="e.g., Apple image png"
                        onBlur={formik.handleBlur}
                        onChange={formik.handleChange}
                        value={formik.values.productImageName}
                        className={`border rounded-md p-2 py-3 w-full sm:w-100 text-gray-700 text-sm focus:outline-none focus:ring-2 ${
                          formik.errors.productImageName &&
                          formik.touched.productImageName
                            ? "border-red-400 focus:ring-red-400"
                            : "border-gray-400 focus:ring-indigo-400"
                        }`}
                      />
                      <p className="text-xs text-gray-500">
                        🔍 Try searching for{" "}
                        <span className="font-medium">“Banana png”</span>,{" "}
                        <span className="font-medium">“Apple transparent”</span>
                        , or{" "}
                        <span className="font-medium">“Vegetable icon”</span>.
                      </p>

                      {/* Auto Search Result Tooltip / Component */}
                      <div className="absolute sm:left-[35%] left-80 top-7 sm:top-8 z-10">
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
                            className="w-full h-24 object-contain border border-gray-200 rounded-md cursor-pointer hover:ring-2 hover:ring-green-500 transition-all"
                            onClick={() => {
                              formik.setFieldValue("ImageAddress", url);
                              toast.success("Image selected ✅");
                            }}
                          />
                        ))}

                        <div
                          ref={loaderRef}
                          className="col-span-full flex justify-center py-2"
                        >
                          {loading && (
                            <span className="text-gray-500 text-xs">
                              Loading...
                            </span>
                          )}
                          {!hasMore && !loading && (
                            <span className="text-gray-400 text-xs">
                              No more results
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Paste Image Address Section */}
                  <div className="w-full relative">
                    <label
                      htmlFor="ImageAddress"
                      className="text-sm font-medium text-gray-700"
                    >
                      Paste Image Address
                    </label>
                    <input
                      type="text"
                      id="ImageAddress"
                      name="ImageAddress"
                      placeholder="https://img.asistostech.com/free-photo/..."
                      onBlur={formik.handleBlur}
                      onChange={formik.handleChange}
                      value={formik.values.ImageAddress}
                      className={`mt-1 border rounded-md p-2 py-3 w-full text-sm focus:outline-none focus:ring-2 ${
                        formik.errors.ImageAddress &&
                        formik.touched.ImageAddress
                          ? "border-red-400 focus:ring-red-400"
                          : "border-gray-400 focus:ring-indigo-400"
                      }`}
                    />
                    {formik.errors.ImageAddress &&
                      formik.touched.ImageAddress && (
                        <p className="text-red-500 text-xs mt-1 absolute -bottom-4 right-0">
                          {formik.errors.ImageAddress}
                        </p>
                      )}
                  </div>
                </div>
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
                    {formik.errors.IconLink && formik.touched.IconLink && (
                      <div className="error text-red-500 text-sm mt-1">
                        {formik.errors.IconLink}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                ""
              )}
              {/* ===== Product Codes & SEO / Meta Fields ===== */}
              <div className="space-y-4">
                {/* ===== Product Codes Row ===== */}
                <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
                  {/* SKU */}
                  <div className="flex-1 form_group relative">
                    <label className="text-gray-500 text-sm font-medium">
                      SKU{" "}
                      <small className="text-gray-500 text-sm">
                        (Leave blank for auto)
                      </small>
                    </label>
                    <input
                      type="text"
                      name="sku"
                      className="w-full border border-gray-300 p-2"
                      placeholder="Auto-generated  if left blank"
                      {...formik.getFieldProps("sku")}
                    />
                    {formik.touched.sku && formik.errors.sku && (
                      <div className="text-red-500 text-sm error">
                        {formik.errors.sku}
                      </div>
                    )}
                  </div>

                  {/* Barcode */}
                  <div className="flex-1 form_group relative">
                    <label className="text-gray-500 text-sm font-medium">
                      Barcode
                      <small className="text-gray-500 text-sm">
                        (optional)
                      </small>
                    </label>
                    <input
                      type="text"
                      name="barcode"
                      className="w-full border border-gray-300 p-2"
                      {...formik.getFieldProps("barcode")}
                    />
                    {formik.touched.barcode && formik.errors.barcode && (
                      <div className="text-red-500 text-sm error">
                        {formik.errors.barcode}
                      </div>
                    )}
                  </div>

                  {/* HSN Code */}
                  <div className="flex-1 form_group relative">
                    <label className="text-gray-500 text-1xl font-medium">
                      HSN Code
                      <small className="text-gray-500 text-sm">
                        (optional)
                      </small>
                    </label>
                    <input
                      type="text"
                      name="hsnCode"
                      className="w-full border border-gray-300 p-2"
                      {...formik.getFieldProps("hsnCode")}
                    />
                    {formik.touched.hsnCode && formik.errors.hsnCode && (
                      <div className="text-red-500 text-sm error">
                        {formik.errors.hsnCode}
                      </div>
                    )}
                  </div>
                </div>

                {/* ===== Meta Title & Keywords Row ===== */}
                <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
                  {/* Meta Title */}
                  <div className="flex-1 form_group relative">
                    <label className="text-gray-500 text-sm font-medium">
                      Meta Title
                    </label>
                    <input
                      type="text"
                      name="metaTitle"
                      className="w-full border border-gray-300 p-2"
                      placeholder="Auto-generated from Item Name & Category"
                      {...formik.getFieldProps("metaTitle")}
                    />
                    {formik.touched.metaTitle && formik.errors.metaTitle && (
                      <div className="text-red-500 text-sm error">
                        {formik.errors.metaTitle}
                      </div>
                    )}
                  </div>

                  {/* Meta Keywords */}
                  <div className="flex-1 form_group relative">
                    <label className="text-gray-500 text-sm font-medium">
                      Meta Keywords{" "}
                      <small className="text-gray-500 text-sm">
                        (comma separated)
                      </small>
                    </label>
                    <input
                      type="text"
                      name="metaKeywords"
                      className="w-full border border-gray-300 p-2"
                      placeholder="Auto-generated from Item Name & Category"
                      {...formik.getFieldProps("metaKeywords")}
                    />
                    {formik.touched.metaKeywords &&
                      formik.errors.metaKeywords && (
                        <div className="text-red-500 text-sm error">
                          {formik.errors.metaKeywords}
                        </div>
                      )}
                  </div>
                </div>

                {/* ===== Meta Description & Tags Row ===== */}
                <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
                  {/* Meta Description */}
                  <div className="flex-1 form_group relative">
                    <label className="text-gray-500 text-sm font-medium">
                      Meta Description
                    </label>
                    <textarea
                      name="metaDescription"
                      id="metaDescription"
                      rows={3}
                      className="w-full border border-gray-400 rounded-sm p-2"
                      placeholder="Auto-generated from Item Name & Category"
                      {...formik.getFieldProps("metaDescription")}
                    ></textarea>
                    {formik.touched.metaDescription &&
                      formik.errors.metaDescription && (
                        <div className="text-red-500 text-sm error">
                          {formik.errors.metaDescription}
                        </div>
                      )}
                  </div>

                  {/* Tags */}
                  <div className="flex-1 form_group relative">
                    <label className="text-gray-500 text-1xl font-medium">
                      Tags{" "}
                      <small className="text-gray-500 text-sm">
                        (comma separated)
                      </small>
                    </label>
                    <input
                      type="text"
                      name="tags"
                      className="w-full border p-2"
                      placeholder="Auto-generated from Item Name & Category"
                      {...formik.getFieldProps("tags")}
                    />
                    {formik.touched.tags && formik.errors.tags && (
                      <div className="text-red-500 text-sm error">
                        {formik.errors.tags}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-between w-full">
                <div className="form_group ">
                  <label className="flex gap-1.5">
                    <input
                      type="checkbox"
                      name="showItem"
                      checked={formik.values.showItem}
                      onChange={() =>
                        formik.setFieldValue(
                          "showItem",
                          !formik.values.showItem
                        )
                      }
                    />
                    Show Product to Customers
                  </label>
                </div>
                <div className="form_group flex align-middle justify-end w-full m-auto">
                  <label className="flex gap-1.5 align-middle justify-end w-full m-auto">
                    <input
                      type="checkbox"
                      name="outOfStock"
                      checked={formik.values.outOfStock}
                      onChange={() =>
                        formik.setFieldValue(
                          "outOfStock",
                          !formik.values.outOfStock
                        )
                      }
                    />
                    Out Of Stock
                  </label>
                </div>
              </div>
              <div className="actions flex justify-end gap-4 w-full pb-15">
                {/* Save Button */}
                <button
                  type="button"
                  className={`mt-4 px-6 py-2  justify-end rounded bg-gray-600 text-white ${
                    uploading
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-gray-700"
                  }`}
                  onClick={() => setItemFormToggle(false)}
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

      {ItemEditFormToggle && (
        <UpdateItemForm
          ItemFormToggle={ItemFormToggle}
          setItemFormToggle={setItemFormToggle}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          setSelectedItem={setItems}
          ItemEditFormToggle={ItemEditFormToggle}
          setItemEditFormToggle={setItemEditFormToggle}
          SingleItemId={SingleItemId}
          setSingleItemId={setSingleItemId}
          fetchItems={fetchItems}
          setSingleItemSlug={setSingleItemSlug}
          SingleItemSlug={SingleItemSlug}
        />
      )}
    </>
  );
};

export default AddItemForm;
