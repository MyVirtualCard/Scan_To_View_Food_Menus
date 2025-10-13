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
import ProductTypeSelector from "./ProductTypeSelector";
import ProductTypeUpdateSelector from "./ProductTypeUpdateSelector";
const UpdateItemForm = ({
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
}) => {
  let { backendUrl, setReload, setItems, shop } = useContext(AppContext);
  let [data, setData] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");
  const allSizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];
  const [initialValues, setInitialValues] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  useEffect(() => {
    if (SingleItemId) {
      HandleFetchItem();
    }
  }, [SingleItemId]);

  // const HandleFetchItem = async () => {
  //   const toastId = toast.loading("Fetching...");
  //   try {
  //     const res = await axios.get(
  //       `${backendUrl}/api/item/slug/${SingleItemId}`,
  //       { withCredentials: true }
  //     );

  //     toast.dismiss(toastId);
  //     const item = res.data.item;
  //     setId(item._id);
  //     // ✅ Map parentCategory and subCategory by name
  //     const parentCatName = item.parentCategoryName || "";
  //     const subCatName = item.subCategoryName || "";

  //     // ✅ Map API data to Formik initialValues
  //     setInitialValues({
  //       shopUsername: item.shopUsername || "",
  //       parentCategory: parentCatName,
  //       subCategory: subCatName,
  //       productType: item.productType || "Grocery",
  //       productLabel: item?.productLabel || "",
  //       itemName: item.itemName || "",
  //       description: item.description || "",
  //       showItem: item.showItem ?? true,
  //       outOfStock: item.outOfStock ?? false,
  //       ImageType: item.ImageType || "Upload_Image",
  //       ImageAddress: item.ImageAddress || "",
  //       IconLink: item.IconLink || "",
  //       image: item.image || { url: "", public_id: "" },

  //       slug: item.slug || "",

  //       // 🔹 Product Codes
  //       sku: item?.sku || "",
  //       barcode: item?.barcode || "",
  //       hsnCode: item?.hsnCode || "",

  //       // 🔹 SEO / Meta
  //       metaTitle: item?.metaTitle || "",
  //       metaDescription: item?.metaDescription || "",
  //       metaKeywords: item?.metaKeywords || "",
  //       tags: item?.tags || "",
  //       // Clothing
  //       // sizes: item?.sizes || initialValues?.sizes,
  //       sizes: item?.sizes?.map((s) => ({ ...s, selected: true })) || [],

  //       // Grocery
  //       unit: item?.unit || "Kg",
  //       packOf: item?.packOf || 1,
  //       qty: item?.qty || 1,
  //       price: item?.price || "",
  //       offerPrice: item?.offerPrice || "",
  //       gst: item?.gst || 0,
  //       gstType: item?.gstType || "exclusive",
  //       discount: item?.discount || 0,
  //       stock: item?.stock || "",
  //       expiryDate: item?.expiryDate || "",
  //       manufactureDate: item?.manufactureDate || "",
  //       organic: item?.organic || false,

  //       // Electronics
  //       brand: item?.brand || "",
  //       model: item?.model || "",
  //       warranty: item?.warranty || "",
  //       color: item?.color || "",
  //       features: item?.features || "",
  //       qtyElectronics: item?.qty || 1,
  //       priceElectronics: item?.price || "",
  //       offerPriceElectronics: item?.offerPrice || "",
  //       discountElectronics: item?.discount || 0,
  //       stockElectronics: item?.stock || "",

  //       // Furniture
  //       material: item.furniture?.material || "",
  //       dimensions: item.furniture?.dimensions || "",
  //       weightCapacity: item.furniture?.weightCapacity || "",
  //       furnitureColor: item.furniture?.color || "",
  //       qtyFurniture: item.furniture?.qty || 1,
  //       priceFurniture: item.furniture?.price || "",
  //       offerPriceFurniture: item.furniture?.offerPrice || "",
  //       discountFurniture: item.furniture?.discount || 0,
  //       stockFurniture: item.furniture?.stock || "",
  //     });
  //   } catch (error) {
  //     toast.dismiss(toastId);
  //     toast.error(error.message);
  //   }
  // };

  // Update Session
const HandleFetchItem = async () => {
  const toastId = toast.loading("Fetching...");
  try {
    const res = await axios.get(
      `${backendUrl}/api/item/slug/${SingleItemId}`,
      { withCredentials: true }
    );

    toast.dismiss(toastId);
    const item = res.data.item;
    setId(item._id);

    // Map API categories
    const parentCatName = item.parentCategoryName || "";
    const subCatName = item.subCategoryName || "";

    // Map initial values for Formik
    const initialData = {
      shopUsername: item.shopUsername || "",
      parentCategory: parentCatName,
      subCategory: subCatName,
      productType: item.productType || "Grocery",
      productLabel: item.productLabel || "",
      itemName: item.itemName || "",
      description: item.description || "",
      showItem: item.showItem ?? true,
      outOfStock: item.outOfStock ?? false,
      ImageType: item.ImageType || "Upload_Image",
      ImageAddress: item.ImageAddress || "",
      IconLink: item.IconLink || "",
      image: item.image || { url: "", public_id: "" },
      slug: item.slug || "",

      // Product Codes
      sku: item.sku || "",
      barcode: item.barcode || "",
      hsnCode: item.hsnCode || "",

      // SEO / Meta
      metaTitle: item.metaTitle || "",
      metaDescription: item.metaDescription || "",
      metaKeywords: item.metaKeywords || "",
      tags: item.tags || "",

      // ----- CLOTHING -----
      sizes: item.sizes?.map((s) => ({
        ...s,
        selected: true,
      })) || [],

      // ----- GROCERY -----
      variants: item.variants?.map((v) => ({
        label: v.label,
        qty: v.qty,
        unit: v.unit,
        price: v.price,
        offerPrice: v.offerPrice || "",
        gst: v.gst || 0,
        gstType: v.gstType || "exclusive",
        discount: v.discount || 0,
        stock: v.stock || 0,
        sku: v.sku || "",
        barcode: v.barcode || "",
        selected: true,
      })) || [],
      brand: item.brand || "",
      organic: item.organic || false,
      expiryDate: item.expiryDate || "",
      manufactureDate: item.manufactureDate || "",

      // ----- ELECTRONICS -----
      electronics: {
        brand: item.brand || "",
        model: item.model || "",
        warranty: item.warranty || "",
        color: item.color || "",
        features: item.features || "",
        qty: item.qty || 1,
        price: item.price || "",
        offerPrice: item.offerPrice || "",
        discount: item.discount || 0,
        stock: item.stock || "",
      },

      // ----- FURNITURE -----
      furniture: {
        material: item.furniture?.material || "",
        dimensions: item.furniture?.dimensions || "",
        weightCapacity: item.furniture?.weightCapacity || "",
        color: item.furniture?.color || "",
        qty: item.furniture?.qty || 1,
        price: item.furniture?.price || "",
        offerPrice: item.furniture?.offerPrice || "",
        discount: item.furniture?.discount || 0,
        stock: item.furniture?.stock || "",
      },
    };

    setInitialValues(initialData);
  } catch (error) {
    toast.dismiss(toastId);
    toast.error(error.response?.data?.message || error.message);
  }
};


  const handleUpdateFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine");
    formData.append("folder", "items");

    try {
      const maxSize = 2 * 1024 * 1024;
      if (file.size > maxSize) {
        toast.error("Image size should be under 2MB");
        return;
      }

      setUploading(true);

      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload`,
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

      const uploadedImage = {
        url: response.data.secure_url,
        public_id: response.data.public_id,
      };

      setUploadedUrl(uploadedImage.url); // for preview

      // ✅ Update Formik so the new image is saved
      formik.setFieldValue("image", uploadedImage);
    } catch (err) {
      console.error("Image upload failed", err);
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
      setUploadProgress(0); // reset progress after upload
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

  let [Id, setId] = useState(null);
  const loaderRef = useRef(null);
  const HandleFetchCategoryNames = async () => {
    const toastId = toast.loading("Fetching...");
    try {
      const res = await axios.get(
        `${backendUrl}/api/category/AllCategoryNames/${shop[0]?.shopUsername}`,
        { withCredentials: true }
      );

      toast.dismiss(toastId);

      if (res.data?.success) {
        setCategories(res.data.allCategories || []);
      } else {
        setCategories([]);
      }
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error.message || "Error fetching categories");
      console.error(error);
    }
  };

  useEffect(() => {
    if (shop[0]?.shopUsername) {
      HandleFetchCategoryNames();
    }
  }, [shop]);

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

  // const validationSchema = Yup.object().shape({
  //   itemName: Yup.string().required("Item name is required!"),
  //   description: Yup.string().required("Description is required!"),
  //   parentCategory: Yup.string()
  //     .required("Please select a product category!")
  //     .notOneOf([""], "Please select a valid product category!"),

  //   productType: Yup.string().required("Product type is required!"),

  //   // Grocery
  //   // In your Yup validation schema
  //   unit: Yup.string().when("productType", {
  //     is: "Grocery",
  //     then: (schema) =>
  //       schema.required("Unit type is required (Kg, Gram, Litre, Pack, etc.)"),
  //   }),

  //   qty: Yup.number().when("productType", {
  //     is: "Grocery",
  //     then: (schema) =>
  //       schema
  //         .typeError("Quantity must be a number")
  //         .min(1, "Quantity must be at least 1")
  //         .required("Quantity per package is required"),
  //   }),

  //   stock: Yup.number()
  //     .transform((value, originalValue) =>
  //       String(originalValue).trim() === "" ? undefined : value
  //     )
  //     .when("productType", {
  //       is: "Grocery",
  //       then: (schema) =>
  //         schema
  //           .typeError("Stock must be a number")
  //           .min(0, "Stock cannot be negative")
  //           .required("Stock is required")
  //           .test(
  //             "not-empty",
  //             "Stock is required",
  //             (value) => value !== undefined && value !== null
  //           ),
  //       otherwise: (schema) => schema.notRequired(),
  //     }),

  //   price: Yup.number().when("productType", {
  //     is: "Grocery",
  //     then: (schema) =>
  //       schema
  //         .typeError("Price must be a number")
  //         .positive("Price must be greater than 0")
  //         .required("Price is required"),
  //   }),

  //   offerPrice: Yup.number()
  //     .nullable()
  //     .when(["productType", "price"], {
  //       is: (productType, price) => productType === "Grocery" && !!price,
  //       then: (schema) =>
  //         schema
  //           .typeError("Offer Price must be a number")
  //           .max(Yup.ref("price"), "Offer Price cannot exceed MRP"),
  //     }),

  //   // Clothing validation
  //   sizes: Yup.array().when("productType", {
  //     is: "Clothing",
  //     then: (schema) =>
  //       schema
  //         .test(
  //           "at-least-one-size",
  //           "At least one size must have Price and Stock",
  //           (sizes) => {
  //             if (!sizes) return false;
  //             return sizes.some((s) => s?.selected && s.price && s.stock > 0);
  //           }
  //         )
  //         .of(
  //           Yup.object().shape({
  //             size: Yup.string(),
  //             selected: Yup.boolean(),
  //             price: Yup.number().when("selected", {
  //               is: true,
  //               then: (s) => s.required("Price required for this size"),
  //             }),
  //             offerPrice: Yup.number().nullable(),
  //             stock: Yup.number().when("selected", {
  //               is: true,
  //               then: (s) =>
  //                 s
  //                   .required("Stock required")
  //                   .min(0, "Stock cannot be negative"),
  //             }),
  //             discount: Yup.number().nullable(),
  //           })
  //         ),
  //     otherwise: (schema) => schema.notRequired(),
  //   }),

  //   // Electronics
  //   brand: Yup.string().when("productType", {
  //     is: "Electronics",
  //     then: (schema) => schema.required("Brand is required"),
  //     otherwise: (schema) => schema.notRequired(),
  //   }),
  //   model: Yup.string().when("productType", {
  //     is: "Electronics",
  //     then: (schema) => schema.required("Model number is required"),
  //     otherwise: (schema) => schema.notRequired(),
  //   }),
  //   warranty: Yup.string().when("productType", {
  //     is: "Electronics",
  //     then: (schema) => schema.required("Warranty info is required"),
  //     otherwise: (schema) => schema.notRequired(),
  //   }),
  // });

  // Create / Update Item Formik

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
              label: Yup.string().required("Variant label is required!"),
              qty: Yup.number()
                .typeError("Quantity must be a number")
                .positive("Quantity must be greater than 0")
                .required("Quantity is required!"),
              unit: Yup.string().required("Unit is required!"),
              price: Yup.number()
                .typeError("Price must be a number")
                .positive("Price must be greater than 0")
                .required("Price is required!"),
              offerPrice: Yup.number()
                .nullable()
                .max(Yup.ref("price"), "Offer price cannot exceed price"),
              discount: Yup.number()
                .nullable()
                .min(0, "Discount cannot be negative"),
              gst: Yup.number()
                .nullable()
                .min(0)
                .max(100)
                .required("GST is required!"),
              gstType: Yup.string().oneOf(["exclusive", "inclusive"]),
              stock: Yup.number()
                .typeError("Stock must be a number")
                .min(0)
                .required("Stock is required!"),
            })
          )
          .min(1, "At least one grocery variant is required!"),
    }),

    // Clothing validation
    sizes: Yup.array().when("productType", {
      is: "Clothing",
      then: (schema) =>
        schema
          .test(
            "at-least-one-size",
            "At least one size must have Price and Stock",
            (sizes) => {
              if (!sizes) return false;
              return sizes.some((s) => s?.selected && s.price && s.stock > 0);
            }
          )
          .of(
            Yup.object().shape({
              size: Yup.string(),
              selected: Yup.boolean(),
              price: Yup.number().when("selected", {
                is: true,
                then: (s) => s.required("Price required for this size"),
              }),
              offerPrice: Yup.number().nullable(),
              stock: Yup.number().when("selected", {
                is: true,
                then: (s) =>
                  s
                    .required("Stock required")
                    .min(0, "Stock cannot be negative"),
              }),
              discount: Yup.number().nullable(),
            })
          ),
      otherwise: (schema) => schema.notRequired(),
    }),

    // Electronics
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
  // const formik = useFormik({
  //   enableReinitialize: true, // ✅ important for updates
  //   initialValues:
  //     initialValues ||
  //     {
  //       /* same as your create initialValues */
  //     },
  //   validationSchema: validationSchema,
  //   onSubmit: async (values, { resetForm }) => {
  //     let payload = {
  //       itemId: SingleItemId, // ✅ include ID for update
  //       itemName: values.itemName,
  //       description: values.description,
  //       productType: values.productType,
  //       shopUsername: values.shopUsername,
  //       parentCategory: values.parentCategory,
  //       subCategory: values.subCategory,
  //       showItem: values.showItem,
  //       image: values.image,
  //       ImageType: values.ImageType,
  //       ImageAddress: values.ImageAddress,
  //       IconLink: values.IconLink,
  //       productLabel: values.productLabel,
  //       slug: values.slug,
  //       // 🔹 New fields
  //       sku: values.sku || undefined, // optional, backend will auto if missing
  //       barcode: values.barcode,
  //       hsnCode: values.hsnCode,
  //       metaTitle: values.metaTitle,
  //       metaDescription: values.metaDescription,
  //       metaKeywords: values.metaKeywords ? values.metaKeywords : [],
  //       tags: values.tags ? values.tags : [],
  //     };

  //     // Build type-specific data (same logic as create)
  //     switch (values.productType) {
  //       case "Clothing":
  //         payload.clothing = {
  //           sizes: values.sizes
  //             .filter((s) => s.selected && s.price)
  //             .map((s) => ({
  //               size: s.size,
  //               price: Number(s.price),
  //               offerPrice: s.offerPrice ? Number(s.offerPrice) : null,
  //               discount: s.discount ? Number(s.discount) : 0,
  //               gst: s?.gst || 0,
  //               gstType: s?.gstType || "exclusive",
  //               stock: s.stock ? Number(s.stock) : 0,
  //               finalPrice: s.offerPrice
  //                 ? Number(s.offerPrice)
  //                 : Number(s.price) -
  //                   (Number(s.price) * (Number(s.discount) || 0)) / 100,
  //             })),
  //         };
  //         break;
  //       case "Grocery":
  //         payload.grocery = {
  //           unit: values.unit,
  //           packOf: values.packOf,
  //           qty: Number(values.qty),
  //           price: Number(values.price),
  //           offerPrice: values.offerPrice ? Number(values.offerPrice) : null,
  //           gst: values?.gst || 0,
  //           gstType: values?.gstType || "exclusive",
  //           discount: Number(values.discount),
  //           stock: Number(values.stock),
  //           expiryDate: values.expiryDate || null,
  //           manufactureDate: values.manufactureDate || null,
  //           organic: values.organic,
  //           finalPrice: values.offerPrice
  //             ? Number(values.offerPrice)
  //             : Number(values.price) -
  //               (Number(values.price) * (values.discount || 0)) / 100,
  //         };
  //         break;
  //       case "Electronics":
  //         payload.electronics = {
  //           brand: values.brand,
  //           model: values.model,
  //           warranty: values.warranty,
  //           color: values.color,
  //           features: values.features,
  //           qty: Number(values.qtyElectronics),
  //           price: Number(values.priceElectronics),
  //           offerPrice: values.offerPriceElectronics
  //             ? Number(values.offerPriceElectronics)
  //             : null,
  //           gst: values?.gst || 0,
  //           gstType: values?.gstType || "exclusive",
  //           discount: Number(values.discountElectronics),
  //           stock: Number(values.stockElectronics),
  //           finalPrice: values.offerPriceElectronics
  //             ? Number(values.offerPriceElectronics)
  //             : Number(values.priceElectronics) -
  //               (Number(values.priceElectronics) *
  //                 (values.discountElectronics || 0)) /
  //                 100,
  //         };
  //         break;
  //       case "Furniture":
  //         payload.furniture = {
  //           material: values.material,
  //           dimensions: values.dimensions,
  //           weightCapacity: values.weightCapacity,
  //           color: values.furnitureColor,
  //           qty: Number(values.qtyFurniture),
  //           price: Number(values.priceFurniture),
  //           offerPrice: values.offerPriceFurniture
  //             ? Number(values.offerPriceFurniture)
  //             : null,
  //           discount: Number(values.discountFurniture),
  //           stock: Number(values.stockFurniture),
  //           finalPrice: values.offerPriceFurniture
  //             ? Number(values.offerPriceFurniture)
  //             : Number(values.priceFurniture) -
  //               (Number(values.priceFurniture) *
  //                 (values.discountFurniture || 0)) /
  //                 100,
  //           gst: values?.gst || 0,
  //           gstType: values?.gstType || "exclusive",
  //         };
  //         break;
  //       default:
  //         payload.price = Number(values.price);
  //         payload.offerPrice = values.offerPrice
  //           ? Number(values.offerPrice)
  //           : null;
  //         payload.discount = Number(values.discount);
  //         break;
  //     }

  //     // ✅ Update API call
  //     const toastId = toast.loading("Updating...");
  //     try {
  //       const res = await axios.put(
  //         `${backendUrl}/api/item/update/${Id}`,
  //         payload,
  //         {
  //           headers: {
  //             Authorization: `Bearer ${localStorage.getItem("token")}`,
  //             "Content-Type": "application/json",
  //           },
  //           withCredentials: true,
  //         }
  //       );

  //       toast.dismiss(toastId);
  //       toast.success(res.data.message);
  //       fetchItems();
  //       setReload((prev) => !prev);
  //       setItemFormToggle(false);
  //       setItemEditFormToggle(false);
  //       onSuccess && onSuccess();
  //     } catch (error) {
  //       toast.dismiss(toastId);
  //       toast.error(error?.response?.data?.message || "Error updating item");
  //     }
  //   },
  // });
const formik = useFormik({
  enableReinitialize: true,
  initialValues: initialValues || {
    // same as your fetch/mapped initialValues
  },
  validationSchema: validationSchema,
onSubmit: async (values, { resetForm }) => {
  const payload = {
    itemId: Id, // current product ID
    itemName: values.itemName,
    description: values.description,
    productType: values.productType,
    shopUsername: values.shopUsername,
    parentCategory: values.parentCategory,
    subCategory: values.subCategory,
    showItem: values.showItem,
    image: values.image,
    ImageType: values.ImageType,
    ImageAddress: values.ImageAddress,
    IconLink: values.IconLink,
    productLabel: values.productLabel,
    slug: values.slug,
    sku: values.sku || undefined,
    barcode: values.barcode || undefined,
    hsnCode: values.hsnCode || undefined,
    metaTitle: values.metaTitle || "",
    metaDescription: values.metaDescription || "",
    metaKeywords: Array.isArray(values.metaKeywords)
      ? values.metaKeywords
      : values.metaKeywords?.split?.(",").map((kw) => kw.trim()) || [],
    tags: Array.isArray(values.tags)
      ? values.tags
      : values.tags?.split?.(",").map((t) => t.trim()) || [],
  };

  // ----- Product Type Specific -----
  switch (values.productType) {
    case "Clothing":
      payload.clothing = {
        sizes: values.sizes
          .filter((s) => s.price)
          .map((s) => ({
            size: s.size,
            price: Number(s.price),
            offerPrice: s.offerPrice ? Number(s.offerPrice) : null,
            discount: s.discount ? Number(s.discount) : 0,
            gst: s.gst || 0,
            gstType: s.gstType || "exclusive",
            stock: s.stock ? Number(s.stock) : 0,
            finalPrice: s.offerPrice
              ? Number(s.offerPrice)
              : Number(s.price) - (Number(s.price) * (s.discount || 0)) / 100,
          })),
      };
      break;

    case "Grocery":
      payload.grocery = {
        variants: (values.variants || []).map((v) => ({
          label: v.label || `${v.qty || ""}${v.unit || ""}`,
          qty: Number(v.qty) || 0,
          unit: v.unit || "",
          price: Number(v.price) || 0,
          offerPrice: v.offerPrice ? Number(v.offerPrice) : null,
          gst: Number(v.gst) || 0,
          gstType: v.gstType || "exclusive",
          discount:
            v.price && v.offerPrice
              ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
              : v.discount || 0,
          stock: Number(v.stock) || 0,
          sku: v.sku || null,
          barcode: v.barcode || null,
        })),
        brand: values.brand || "",
        organic: values.organic || false,
        expiryDate: values.expiryDate || null,
        manufactureDate: values.manufactureDate || null,
        outOfStock: (values.variants || []).every((v) => Number(v.stock) <= 0),
      };
      break;

    case "Electronics":
      payload.electronics = {
        brand: values.brand,
        model: values.model,
        warranty: values.warranty,
        color: values.color,
        features: values.features,
        qty: Number(values.qtyElectronics) || 1,
        price: Number(values.priceElectronics) || 0,
        offerPrice: values.offerPriceElectronics
          ? Number(values.offerPriceElectronics)
          : null,
        discount: Number(values.discountElectronics) || 0,
        stock: Number(values.stockElectronics) || 0,
        finalPrice: values.offerPriceElectronics
          ? Number(values.offerPriceElectronics)
          : Number(values.priceElectronics) - (Number(values.priceElectronics) * (values.discountElectronics || 0)) / 100,
        gst: Number(values.gst) || 0,
        gstType: values.gstType || "exclusive",
      };
      break;

    case "Furniture":
      payload.furniture = {
        material: values.material,
        dimensions: values.dimensions,
        weightCapacity: values.weightCapacity,
        color: values.furnitureColor,
        qty: Number(values.qtyFurniture) || 1,
        price: Number(values.priceFurniture) || 0,
        offerPrice: values.offerPriceFurniture ? Number(values.offerPriceFurniture) : null,
        discount: Number(values.discountFurniture) || 0,
        stock: Number(values.stockFurniture) || 0,
        finalPrice: values.offerPriceFurniture
          ? Number(values.offerPriceFurniture)
          : Number(values.priceFurniture) - (Number(values.priceFurniture) * (values.discountFurniture || 0)) / 100,
        gst: Number(values.gst) || 0,
        gstType: values.gstType || "exclusive",
      };
      break;

    default:
      payload.price = Number(values.price) || 0;
      payload.offerPrice = values.offerPrice ? Number(values.offerPrice) : null;
      payload.discount = Number(values.discount || 0);
      break;
  }

  // ----- API Call -----
  const toastId = toast.loading("Updating...");
  try {
    const res = await axios.put(`${backendUrl}/api/item/update/${Id}`, payload, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      withCredentials: true,
    });

    toast.dismiss(toastId);
    toast.success(res.data.message);

    fetchItems();
    setReload((prev) => !prev);
    setItemFormToggle(false);
    setItemEditFormToggle(false);
    onSuccess && onSuccess();
  } catch (error) {
    toast.dismiss(toastId);
    toast.error(error?.response?.data?.message || "Error updating item");
  }
}

});

  console.log(formik.errors);
  const slugify = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/[\s\_]+/g, "-") // replace spaces/underscores with -
      .replace(/[^a-z0-9\-\/]+/g, "") // remove invalid chars (keep / for hierarchy)
      .replace(/\-+/g, "-"); // collapse multiple dashes
  };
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
      <form
        onSubmit={formik.handleSubmit}
        className="p-1 space-y-3 Item_form_container"
      >
        <h2 className="text-lg font-semibold">Update Product</h2>
        <div
          className="close_form"
          onClick={() => {
            setItemEditFormToggle(false), setItemFormToggle(false);
          }}
        >
          <IoMdClose />
        </div>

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
                        cat.parentCategory === formik.values.parentCategory
                    )
                    ?.children?.map((sub, index) => (
                      <option key={index} value={sub}>
                        {sub}
                      </option>
                    ))}
                </select>

                {formik.touched.subCategory && formik.errors.subCategory && (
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

        <ProductTypeUpdateSelector formik={formik} />

        {/* Clothing Product Fields */}
        {formik.values.productType === "Clothing" && (
          <div className="form_group mt-4 space-y-4 relative">
            {/* Available Sizes Label */}
            <div className="flex items-center justify-between gap-4">
              <small className="text-gray-500 flex-1 font-medium">
                Available Sizes
              </small>
              <div className="relative group text-green-500 text-lg cursor-pointer">
                📏
                <span className="absolute -bottom-0 mb-1 left-20-translate-x-1/4 w-max px-2 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  Size selection for the product
                </span>
              </div>
            </div>

            {/* Size Buttons */}
            <div className="flex gap-5 flex-wrap mb-4">
              {formik.values.sizes?.map((item, index) => (
                <div key={item.size} className="relative">
                  <button
                    type="button"
                    className={`px-8 py-2 min-w-[100px] rounded border transition relative ${
                      formik.values.activeSize === index
                        ? "bg-blue-600 text-white border-blue-700"
                        : "bg-white text-gray-700 border-gray-400 hover:bg-gray-100"
                    }`}
                    onClick={() => {
                      const updated = [...formik.values.sizes];
                      updated[index].selected = true; // ✅ always mark selected
                      formik.setFieldValue("sizes", updated);
                      formik.setFieldValue("activeSize", index);
                    }}
                  >
                    {item.size || ""}
                  </button>
                  {/* Remove Size (X button) */}
                  <span
                    onClick={() => {
                      const updated = formik.values.sizes.filter(
                        (_, i) => i !== index
                      );
                      formik.setFieldValue("sizes", updated);
                      // Reset activeSize if the deleted one was active
                      if (formik.values.activeSize === index) {
                        formik.setFieldValue("activeSize", null);
                      }
                    }}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs cursor-pointer hover:bg-red-600"
                  >
                    ✕
                  </span>
                  {/* Discount Badge */}
                  {item.offerPrice && item.price && item.discount > 0 && (
                    <span className="absolute -bottom-2 -right-2 bg-red-500 text-white px-1.5 py-0.5 rounded-sm text-xs font-bold">
                      {item.discount || ""}%
                    </span>
                  )}

                  {/* Out of Stock Badge */}
                  {item.stock === 0 && (
                    <span className="absolute min-w-[100px] -top-6 text-center left-0 bg-gray-800 text-white px-1.5 py-0.5 rounded-sm text-xs font-bold w-[85px]">
                      Out of Stock
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Active Size Fields */}
            {formik.values.activeSize !== null &&
              formik.values.sizes?.[formik.values.activeSize] && (
                <div className="mt-0 flex flex-wrap gap-4">
                  {/* Size (readonly) */}
                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400">
                      📏
                    </span>
                    <input
                      type="text"
                      value={
                        formik.values.sizes?.[formik.values.activeSize]?.size ||
                        ""
                      }
                      readOnly
                      className="w-full border rounded-lg p-2 pl-8 bg-gray-100"
                    />
                  </div>

                  {/* Price (MRP) */}
                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">
                      💲
                      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 w-max px-2 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        Original price of the size
                      </span>
                    </span>
                    <input
                      type="number"
                      value={
                        formik.values.sizes?.[formik.values.activeSize]
                          ?.price || ""
                      }
                      onChange={(e) => {
                        const updated = [...formik.values.sizes];
                        const val = Number(e.target.value);
                        updated[formik.values.activeSize].price =
                          val > 0 ? val : 0;

                        const { offerPrice } =
                          updated[formik.values.activeSize];
                        if (val && offerPrice) {
                          updated[formik.values.activeSize].discount =
                            Math.round(((val - offerPrice) / val) * 100);
                        } else {
                          updated[formik.values.activeSize].discount = 0;
                        }

                        formik.setFieldValue("sizes", updated);
                      }}
                      placeholder="MRP"
                      className={`w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition ${
                        formik.touched.sizes?.[formik.values.activeSize]
                          ?.price &&
                        formik.errors.sizes?.[formik.values.activeSize]?.price
                          ? "border-red-500"
                          : ""
                      }`}
                    />
                    {formik.touched.sizes?.[formik.values.activeSize]?.price &&
                      formik.errors.sizes?.[formik.values.activeSize]
                        ?.price && (
                        <div className="text-red-500 text-sm mt-1">
                          {formik.errors.sizes[formik.values.activeSize].price}
                        </div>
                      )}
                  </div>

                  {/* Offer Price */}
                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">
                      🏷️
                      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 w-max px-2 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        Discounted price for the size
                      </span>
                    </span>
                    <input
                      type="number"
                      value={
                        formik.values.sizes?.[formik.values.activeSize]
                          ?.offerPrice || ""
                      }
                      onChange={(e) => {
                        const updated = [...formik.values.sizes];
                        const val = Number(e.target.value);
                        updated[formik.values.activeSize].offerPrice =
                          val > 0 ? val : 0;

                        const { price } = updated[formik.values.activeSize];
                        if (price && val) {
                          updated[formik.values.activeSize].discount =
                            Math.round(((price - val) / price) * 100);
                        } else {
                          updated[formik.values.activeSize].discount = 0;
                        }

                        formik.setFieldValue("sizes", updated);
                      }}
                      placeholder="Offer Price"
                      className={`w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition ${
                        formik.touched.sizes?.[formik.values.activeSize]
                          ?.offerPrice &&
                        formik.errors.sizes?.[formik.values.activeSize]
                          ?.offerPrice
                          ? "border-red-500"
                          : ""
                      }`}
                    />
                    {formik.touched.sizes?.[formik.values.activeSize]
                      ?.offerPrice &&
                      formik.errors.sizes?.[formik.values.activeSize]
                        ?.offerPrice && (
                        <div className="text-red-500 text-sm mt-1">
                          {
                            formik.errors.sizes[formik.values.activeSize]
                              .offerPrice
                          }
                        </div>
                      )}
                  </div>

                  {/* Stock */}
                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">
                      📦
                      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 w-max px-2 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        Stock quantity for the size
                      </span>
                    </span>
                    <input
                      type="number"
                      value={
                        formik.values.sizes?.[formik.values.activeSize]
                          ?.stock || ""
                      }
                      onChange={(e) => {
                        const updated = [...formik.values.sizes];
                        const stock = Number(e.target.value);
                        updated[formik.values.activeSize].stock =
                          stock > 0 ? stock : 0;
                        updated[formik.values.activeSize].outOfStock =
                          stock <= 0;
                        formik.setFieldValue("sizes", updated);
                      }}
                      placeholder="Stock"
                      className={`w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition ${
                        formik.touched.sizes?.[formik.values.activeSize]
                          ?.stock &&
                        formik.errors.sizes?.[formik.values.activeSize]?.stock
                          ? "border-red-500"
                          : ""
                      }`}
                    />
                    {formik.touched.sizes?.[formik.values.activeSize]?.stock &&
                      formik.errors.sizes?.[formik.values.activeSize]
                        ?.stock && (
                        <div className="text-red-500 text-sm mt-1">
                          {formik.errors.sizes[formik.values.activeSize].stock}
                        </div>
                      )}
                  </div>
                  {/* GST Section */}
                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">
                      💰
                    </span>
                    <select
                      name="gst"
                      value={
                        formik.values.sizes?.[formik.values.activeSize]?.gst ||
                        ""
                      }
                      onChange={(e) => {
                        const updated = [...formik.values.sizes];
                        const gst = Number(e.target.value);
                        updated[formik.values.activeSize].gst =
                          gst >= 0 ? gst : 0;
                        formik.setFieldValue("sizes", updated);
                      }}
                      className="w-full border rounded-lg p-2 pl-8 bg-white focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    >
                      <option value="">GST %</option>
                      <option value="0">0%</option>
                      <option value="2">2%</option>
                      <option value="5">5%</option>
                      <option value="12">12%</option>
                      <option value="18">18%</option>
                      <option value="28">28%</option>
                    </select>
                  </div>

                  {/* GST Type Selector */}
                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400">
                      ⚖️
                    </span>
                    <select
                      value={
                        formik.values.sizes?.[formik.values.activeSize]
                          ?.gstType || ""
                      }
                      onChange={(e) => {
                        const updated = [...formik.values.sizes];
                        updated[formik.values.activeSize].gstType =
                          e.target.value;
                        formik.setFieldValue("sizes", updated);
                      }}
                      className="w-full border rounded-lg p-2 pl-8 bg-white"
                    >
                      {/* <option value="">Select GST Type</option> */}
                      <option value="exclusive">Exclusive</option>
                      <option value="inclusive">Inclusive</option>
                    </select>
                  </div>
                </div>
              )}

            {/* Live Preview */}
            {formik.values.activeSize !== null &&
              formik.values.sizes?.[formik.values.activeSize] && (
                <>
                  <small>Preview Data</small>
                  <div className="mt-0 p-3 rounded-lg border border-gray-400 bg-gray-50 flex flex-col gap-2">
                    {/* Name & Size */}
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700 font-medium">
                        {formik.values.itemName} (
                        {formik.values.sizes?.[formik.values.activeSize]
                          ?.size || "—"}{" "}
                        - <small>size</small>)
                      </span>
                      {formik.values.sizes?.[formik.values.activeSize]
                        ?.outOfStock && (
                        <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-sm text-xs font-medium">
                          Out of Stock
                        </span>
                      )}
                    </div>

                    {/* Price Block */}
                    <div className="flex items-center gap-2">
                      {formik.values.sizes?.[formik.values.activeSize]
                        ?.offerPrice ? (
                        <>
                          <span className="line-through text-gray-400">
                            ₹
                            {
                              formik.values.sizes?.[formik.values.activeSize]
                                ?.price
                            }
                          </span>
                          <span className="text-green-700 font-bold">
                            ₹
                            {
                              formik.values.sizes?.[formik.values.activeSize]
                                ?.offerPrice
                            }
                          </span>
                          {formik.values.sizes?.[formik.values.activeSize]
                            ?.discount > 0 && (
                            <span className="ml-2 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                              {
                                formik.values.sizes?.[formik.values.activeSize]
                                  ?.discount
                              }
                              % Off
                            </span>
                          )}
                        </>
                      ) : (
                        <span>
                          ₹
                          {formik.values.sizes?.[formik.values.activeSize]
                            ?.price || "—"}
                        </span>
                      )}
                    </div>

                    {/* GST Calculation */}
                    {formik.values.sizes?.[formik.values.activeSize]?.gst >
                      0 && (
                      <div className="text-sm text-gray-600">
                        GST:{" "}
                        {formik.values.sizes?.[formik.values.activeSize]?.gst}%
                        (
                        {formik.values.sizes?.[formik.values.activeSize]
                          ?.gstType || "—"}
                        )
                        <br />
                        Final Price:{" "}
                        <span className="font-semibold text-blue-700">
                          ₹
                          {(() => {
                            const active =
                              formik.values.sizes[formik.values.activeSize];
                            const base = active.offerPrice || active.price || 0;
                            const gstAmt = (base * active.gst) / 100;
                            return active.gstType === "exclusive"
                              ? base + gstAmt
                              : base;
                          })()}
                        </span>
                      </div>
                    )}
                  </div>
                </>
              )}

            {/* Add More Sizes */}
            <div className="mb-4 absolute right-0 top-0">
              <small className="block mb-2 text-xs font-medium text-gray-700">
                Add More Sizes
              </small>
              <select
                onChange={(e) => {
                  const sizeToEnable = e.target.value;
                  if (!sizeToEnable) return;

                  const updated = [...formik.values.sizes];
                  updated.push({
                    size: sizeToEnable,
                    price: 0,
                    offerPrice: 0,
                    discount: 0,
                    stock: 0,
                    outOfStock: false,
                    selected: true,
                  });

                  formik.setFieldValue("sizes", updated);
                  formik.setFieldValue("activeSize", updated.length - 1);
                }}
                className="border border-gray-600 px-3 py-1 rounded"
              >
                <option value="">-- Select Size --</option>
                {allSizes
                  .filter(
                    (size) => !formik.values.sizes?.some((s) => s.size === size)
                  )
                  .map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
              </select>
            </div>
          </div>
        )}
{/* Grocery Section */}
{formik.values.productType === "Grocery" && (
  <div className="form_group mt-0 space-y-6">
    {/* Header */}
    <div className="flex items-center justify-between w-full flex-wrap gap-3">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          🧺 Grocery Variants
        </h3>
        <p className="text-sm text-gray-500">
          Add or edit quantity/pack size options for this product.
        </p>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        type="button"
        onClick={() =>
          formik.setFieldValue("variants", [
            ...(formik.values.variants || []),
            {
              label: "",
              qty: "",
              unit: "",
              price: "",
              offerPrice: "",
              discount: 0,
              gst: 0,
              gstType: "exclusive",
              stock: "",
              sku: "",
              barcode: "",
            },
          ])
        }
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-sm text-sm shadow-md transition"
      >
        ➕ Add Variant
      </motion.button>
    </div>

    <div className="grid lg:grid-cols-2 gap-6">
      {/* Left Side: Form List */}
      <div className="space-y-5">
        <AnimatePresence>
          {Array.isArray(formik.values.variants) &&
            formik.values.variants.map((v, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative bg-white border border-gray-300 rounded-md sm:p-4 shadow-sm hover:shadow-md transition"
              >
                {/* Remove Button */}
                {formik.values.variants.length > 1 && (
                  <motion.button
                    whileHover={{ rotate: 90, scale: 1.1 }}
                    onClick={() => {
                      const updated = formik.values.variants.filter(
                        (_, i) => i !== index
                      );
                      formik.setFieldValue("variants", updated);
                    }}
                    className="absolute top-3 right-3 text-red-500 hover:text-red-700 transition"
                    title="Remove variant"
                  >
                    ✕
                  </motion.button>
                )}

                {/* Row 1: Qty + Unit */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      Quantity
                    </label>
                    <input
                      type="number"
                      name={`variants[${index}].qty`}
                      placeholder="500"
                      value={v.qty}
                      onChange={(e) => {
                        const qty = e.target.value;
                        formik.setFieldValue(`variants[${index}].qty`, qty);
                        formik.setFieldValue(
                          `variants[${index}].label`,
                          `${qty}${v.unit || ""}`
                        );
                      }}
                      className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-300 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      Unit
                    </label>
                    <select
                      name={`variants[${index}].unit`}
                      value={v.unit}
                      onChange={(e) => {
                        const unit = e.target.value;
                        formik.setFieldValue(`variants[${index}].unit`, unit);
                        formik.setFieldValue(
                          `variants[${index}].label`,
                          `${v.qty || ""}${unit}`
                        );
                      }}
                      className="w-full border rounded-lg p-2 bg-white focus:ring-2 focus:ring-green-300 focus:outline-none"
                    >
                      <option value="">Select Unit</option>
                      {units.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 2: Price + Offer + Stock */}
                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      MRP (₹)
                    </label>
                    <input
                      type="number"
                      name={`variants[${index}].price`}
                      value={v.price}
                      onChange={(e) => {
                        const price = Number(e.target.value);
                        formik.setFieldValue(`variants[${index}].price`, price);
                        if (v.offerPrice) {
                          const discount = price
                            ? Math.round(((price - v.offerPrice) / price) * 100)
                            : 0;
                          formik.setFieldValue(`variants[${index}].discount`, discount);
                        }
                      }}
                      className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-300 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      Offer Price (₹)
                    </label>
                    <input
                      type="number"
                      name={`variants[${index}].offerPrice`}
                      value={v.offerPrice}
                      onChange={(e) => {
                        const offerPrice = Number(e.target.value);
                        formik.setFieldValue(
                          `variants[${index}].offerPrice`,
                          offerPrice
                        );
                        if (v.price) {
                          const discount = v.price
                            ? Math.round(((v.price - offerPrice) / v.price) * 100)
                            : 0;
                          formik.setFieldValue(`variants[${index}].discount`, discount);
                        }
                      }}
                      className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-300 focus:outline-none"
                    />
                  </div>

                  {/* <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      Stock
                    </label>
                    <input
                      type="number"
                      name={`variants[${index}].stock`}
                      value={v.stock}
                      onChange={formik.handleChange}
                      className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-300 focus:outline-none"
                    />
                  </div> */}
                   {/* Stock + Unit Label on Right */}
                <div className="relative">
                  <label className="block text-gray-700 font-medium mb-1">
                    Stock
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name={`variants[${index}].stock`}
                      placeholder="---"
                      value={v.stock}
                      onChange={formik.handleChange}
                      className="border rounded-md p-2 w-full pr-14 focus:ring-2 focus:ring-green-400 outline-none"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 text-sm">
                      {v.unit || "unit"}
                    </span>
                  </div>
                </div>
                </div>

                {/* Row 3: GST */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      GST %
                    </label>
                    <select
                      name={`variants[${index}].gst`}
                      value={v.gst}
                      onChange={(e) =>
                        formik.setFieldValue(
                          `variants[${index}].gst`,
                          Number(e.target.value)
                        )
                      }
                      className="w-full border rounded-lg p-2 bg-white focus:ring-2 focus:ring-green-300 focus:outline-none"
                    >
                      {[0, 2, 5, 12, 18, 28].map((g) => (
                        <option key={g} value={g}>
                          {g}%
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      GST Type
                    </label>
                    <select
                      name={`variants[${index}].gstType`}
                      value={v.gstType}
                      onChange={formik.handleChange}
                      className="w-full border rounded-lg p-2 bg-white focus:ring-2 focus:ring-green-300 focus:outline-none"
                    >
                      <option value="exclusive">Exclusive</option>
                      <option value="inclusive">Inclusive</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            ))}
        </AnimatePresence>
      </div>

      {/* Right Side: Live Preview */}
      <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-md p-4 shadow-inner space-y-5">
        <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <span>🧾</span> Grocery Variants Preview
        </h4>

        {(!formik.values.variants || formik.values.variants.length === 0) && (
          <p className="text-gray-500 text-sm text-center italic">
            No variants added yet.
          </p>
        )}

        <AnimatePresence>
          {formik.values.variants?.map((v, i) => {
            const displayLabel = v.label || `${v.qty || ""}${v.unit || ""}`;
            const base = Number(v.offerPrice || v.price || 0);
            const gstPercent = Number(v.gst || 0);
            let gstValue = 0;
            let finalPrice = base;

            if (v.gstType === "exclusive") {
              gstValue = (base * gstPercent) / 100;
              finalPrice = base + gstValue;
            } else if (v.gstType === "inclusive") {
              gstValue = (base * gstPercent) / (100 + gstPercent);
            }

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-white border border-green-200 rounded-xl p-4 shadow-sm hover:shadow-md transition duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <h5 className="font-semibold text-gray-800 text-base flex items-center gap-2">
                    🏷️ {displayLabel || "Unnamed Variant"}
                  </h5>
                  {v.discount > 0 && (
                    <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                      {v.discount}% OFF
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-700">
                  <p>
                    <span className="font-medium text-gray-600">Qty:</span>{" "}
                    {v.qty || "-"} {v.unit || ""}
                  </p>
                  <p>
                    <span className="font-medium text-gray-600">Stock:</span>{" "}
                    {v.stock || "-"}
                  </p>
                  <p>
                    <span className="font-medium text-gray-600">MRP:</span>{" "}
                    ₹{v.price ? v.price.toFixed(2) : "-"}
                  </p>
                  <p>
                    <span className="font-medium text-gray-600">Offer:</span>{" "}
                    {v.offerPrice ? `₹${v.offerPrice.toFixed(2)}` : "—"}
                  </p>
                  <p>
                    <span className="font-medium text-gray-600">GST:</span>{" "}
                    {v.gst || 0}% ({v.gstType})
                  </p>
                  <p>
                    <span className="font-medium text-gray-600">GST Value:</span>{" "}
                    ₹{gstValue.toFixed(2)}
                  </p>
                  <p className="col-span-2 border-t pt-2 mt-1 flex justify-between items-center">
                    <span className="font-medium text-gray-800">Final Price:</span>
                    <span className="text-green-700 font-bold text-lg">
                      ₹{finalPrice.toFixed(2)}
                    </span>
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  </div>
)}

        {/* Electronics */}
        {formik.values.productType === "Electronics" && (
          <div className="mt-2 space-y-6">
            {/* Card Container */}
            <div className="bg-white shadow-md border border-gray-200 rounded-2xl p-2 py-4 md:p-2">
              {/* <h3 className="text-lg font-semibold text-gray-800 mb-3 border-b border-gray-300 pb-2">
        ⚙️ Electronics Details
      </h3> */}

              {/* Row 1: Brand, Model, Warranty */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {/* Brand */}
                <div className="relative group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Brand
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400">
                      🏷️
                    </span>
                    <input
                      type="text"
                      name="brand"
                      value={formik.values.brand}
                      onChange={formik.handleChange}
                      placeholder="e.g. Samsung"
                      className="w-full border border-gray-300 rounded-lg p-2 pl-9 focus:ring-1 focus:ring-green-400 focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Model */}
                <div className="relative group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Model
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400">
                      📝
                    </span>
                    <input
                      type="text"
                      name="model"
                      value={formik.values.model}
                      onChange={formik.handleChange}
                      placeholder="e.g. A32 Pro"
                      className="w-full border border-gray-300 rounded-lg p-2 pl-9 focus:ring-1 focus:ring-green-400 focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Warranty */}
                <div className="relative group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Warranty
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400">
                      ⏱️
                    </span>
                    <input
                      type="text"
                      name="warranty"
                      value={formik.values.warranty}
                      onChange={formik.handleChange}
                      placeholder="e.g. 1 Year"
                      className="w-full border border-gray-300 rounded-lg p-2 pl-9 focus:ring-1 focus:ring-green-400 focus:outline-none transition"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: SKU, Color, Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                {/* SKU */}
                <div className="relative group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    SKU / Code
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400">
                      🔑
                    </span>
                    <input
                      type="text"
                      name="sku"
                      value={formik.values.sku}
                      onChange={formik.handleChange}
                      placeholder="e.g. ELX-1234"
                      className="w-full border border-gray-300 rounded-lg p-2 pl-9 focus:ring-1 focus:ring-green-400 focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Color */}
                <div className="relative group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Color
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400">
                      🎨
                    </span>
                    <input
                      type="text"
                      name="color"
                      value={formik.values.color}
                      onChange={formik.handleChange}
                      placeholder="e.g. Black"
                      className="w-full border border-gray-300 rounded-lg p-2 pl-9 focus:ring-1 focus:ring-green-400 focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Features */}
                <div className="relative group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Features
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400">
                      ✨
                    </span>
                    <input
                      type="text"
                      name="features"
                      value={formik.values.features}
                      onChange={formik.handleChange}
                      placeholder="e.g. Bluetooth, Fast Charging"
                      className="w-full border border-gray-300 rounded-lg p-2 pl-9 focus:ring-1 focus:ring-green-400 focus:outline-none transition"
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Pricing & Stock */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                {/* MRP */}
                <div className="relative group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    MRP (₹)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400">
                      💲
                    </span>
                    <input
                      type="number"
                      name="priceElectronics"
                      value={formik.values.priceElectronics || ""}
                      placeholder="e.g. 10000"
                      onChange={(e) => {
                        const price = Number(e.target.value);
                        formik.setFieldValue(
                          "priceElectronics",
                          price > 0 ? price : ""
                        );
                        const offer =
                          Number(formik.values.offerPriceElectronics) || 0;
                        const discount =
                          price && offer
                            ? Math.round(((price - offer) / price) * 100)
                            : 0;
                        formik.setFieldValue("discountElectronics", discount);
                      }}
                      className="w-full border border-gray-300 rounded-lg p-2 pl-9 focus:ring-1 focus:ring-green-400 focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Offer Price */}
                <div className="relative group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Offer Price (₹)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400">
                      🏷️
                    </span>
                    <input
                      type="number"
                      name="offerPriceElectronics"
                      value={formik.values.offerPriceElectronics || ""}
                      placeholder="e.g. 9000"
                      onChange={(e) => {
                        const offer = Number(e.target.value);
                        formik.setFieldValue(
                          "offerPriceElectronics",
                          offer > 0 ? offer : ""
                        );
                        const price =
                          Number(formik.values.priceElectronics) || 0;
                        const discount =
                          price && offer
                            ? Math.round(((price - offer) / price) * 100)
                            : 0;
                        formik.setFieldValue("discountElectronics", discount);
                      }}
                      className="w-full border border-gray-300 rounded-lg p-2 pl-9 focus:ring-1 focus:ring-green-400 focus:outline-none transition"
                    />
                    {formik.values.priceElectronics &&
                      formik.values.offerPriceElectronics &&
                      formik.values.discountElectronics > 0 && (
                        <span className="absolute right-3 top-2 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                          {formik.values.discountElectronics}% Off
                        </span>
                      )}
                  </div>
                </div>

                {/* Stock */}
                <div className="relative group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Stock Quantity
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400">
                      📦
                    </span>
                    <input
                      type="number"
                      name="stockElectronics"
                      value={formik.values.stockElectronics || ""}
                      placeholder="e.g. 50"
                      onChange={(e) => {
                        const stock = Number(e.target.value);
                        formik.setFieldValue(
                          "stockElectronics",
                          stock > 0 ? stock : 0
                        );
                        formik.setFieldValue("outOfStock", stock <= 0);
                      }}
                      className="w-full border border-gray-300 rounded-lg p-2 pl-9 focus:ring-1 focus:ring-green-400 focus:outline-none transition"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ✅ Live Preview */}
            {(formik.values.priceElectronics ||
              formik.values.offerPriceElectronics) && (
              <div className="bg-gradient-to-r from-gray-50 to-green-50 border border-gray-300 rounded-2xl shadow-sm p-4 mt-2 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h4 className="font-semibold text-gray-800">
                    {formik.values.brand} {formik.values.model}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {formik.values.features}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {formik.values.outOfStock ? (
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-medium">
                      Out of Stock
                    </span>
                  ) : formik.values.offerPriceElectronics ? (
                    <>
                      <span className="line-through text-gray-400 text-sm">
                        ₹{formik.values.priceElectronics}
                      </span>
                      <span className="text-green-700 font-bold text-lg">
                        ₹{formik.values.offerPriceElectronics}
                      </span>
                      {formik.values.discountElectronics > 0 && (
                        <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                          {formik.values.discountElectronics}% Off
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-gray-700 font-semibold text-lg">
                      ₹{formik.values.priceElectronics}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Product Highlight */}
        <div className="mt-4">
          <label className="block text-gray-700 font-medium mb-2">
            Product Highlight
          </label>

          {/* Responsive container */}
          <div
            className="
    grid grid-cols-2 gap-3 p-2
    sm:grid-cols-3
    md:grid-cols-4
    lg:grid-cols-5
    xl:grid-cols-6
    overflow-visible
  "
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
              const isSelected = formik.values.productLabel === item.value;
              return (
                <label
                  key={item.value}
                  className={`
          relative flex items-center justify-center cursor-pointer rounded-md p-2
          transition min-w-[100px]
          ${
            isSelected
              ? `border border-${item.color}-500 bg-${item.color}-50 shadow-md`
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
            Pick one highlight (optional). Customers will see this badge on the
            product card.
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

              <option value="Paste_Image_Address">Paste_Image_Address</option>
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
                  Click to Update Product image
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUpdateFileChange}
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
                {formik.touched.image?.url && formik.errors.image?.url && (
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
                  <span className="font-medium">“Apple transparent”</span>, or{" "}
                  <span className="font-medium">“Vegetable icon”</span>.
                </p>

                {/* Auto Search Result Tooltip / Component */}
                <div className="absolute sm:left-[30%] left-80 top-7 sm:top-8 z-10">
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
                      <span className="text-gray-500 text-xs">Loading...</span>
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
                  formik.errors.ImageAddress && formik.touched.ImageAddress
                    ? "border-red-400 focus:ring-red-400"
                    : "border-gray-400 focus:ring-indigo-400"
                }`}
              />
              {formik.errors.ImageAddress && formik.touched.ImageAddress && (
                <p className="text-red-500 text-xs mt-1">
                  {formik.errors.ImageAddress}
                </p>
              )}
              <div className="error text-red-500 text-xs mt-1 right-0 absolute">
                {formik.errors.ImageAddress}
              </div>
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
              <div className="error">{formik.errors.IconLink}</div>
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
              <label className="text-gray-500 text-1xl font-medium">
                SKU{" "}
                <small className="text-gray-500 text-sm">
                  (Leave blank for auto)
                </small>
              </label>
              <input
                type="text"
                name="sku"
                className="w-full border p-2"
                placeholder="Auto-generated if left blank"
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
              <label className="text-gray-500 text-1xl font-medium">
                Barcode
              </label>
              <input
                type="text"
                name="barcode"
                className="w-full border p-2"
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
              </label>
              <input
                type="text"
                name="hsnCode"
                className="w-full border p-2"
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
              <label className="text-gray-500 text-1xl font-medium">
                Meta Title
              </label>
              <input
                type="text"
                name="metaTitle"
                className="w-full border p-2"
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
              <label className="text-gray-500 text-1xl font-medium">
                Meta Keywords{" "}
                <small className="text-gray-500 text-sm">
                  (comma separated)
                </small>
              </label>
              <input
                type="text"
                name="metaKeywords"
                className="w-full border p-2"
                placeholder="Auto-generated from Item Name & Category"
                {...formik.getFieldProps("metaKeywords")}
              />
              {formik.touched.metaKeywords && formik.errors.metaKeywords && (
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
              <label className="text-gray-500 text-1xl font-medium">
                Meta Description
              </label>
              <textarea
                name="metaDescription"
                id="metaDescription"
                rows={3}
                className="w-full border p-2"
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
                  formik.setFieldValue("showItem", !formik.values.showItem)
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
                  formik.setFieldValue("outOfStock", !formik.values.outOfStock)
                }
              />
              Out Of Stock
            </label>
          </div>
        </div>
        <div className="actions flex justify-end gap-4 w-full">
          {/* Save Button */}
          <button
            type="button"
            className={`mt-4 px-6 py-2  justify-end rounded bg-gray-600 text-white ${
              uploading ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-700"
            }`}
            onClick={() => setItemEditFormToggle(false)}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={uploading}
            className={`mt-4 px-6 py-2  justify-end rounded bg-green-600 text-white ${
              uploading ? "opacity-50 cursor-not-allowed" : "hover:bg-green-700"
            }`}
          >
            Update
          </button>
        </div>
      </form>
    </>
  );
};

export default UpdateItemForm;
