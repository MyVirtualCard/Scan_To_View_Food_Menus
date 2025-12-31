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
import FootwearFields from "./FootWearFields";
import GroceryVariants from "./GroceryVariants";
import GroceryVariantsUpdate from "./GroceryVariantsUpdate";
import ClothingVariants from "./ClothingVariants";
import ElectronicsVariants from "./ElectronicsFields";
import { useParams } from "react-router-dom";
import ClothingVariantUpdate from "./ClothingVariantUpdate";
import FootwearFieldsUpdate from "./FootWearFielsUpdate";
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
  setSingleItemSlug,
  SingleItemSlug,
  fetchItems,
}) => {
  let { backendUrl, setReload, setItems, shop } = useContext(AppContext);
  let [data, setData] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");
  const allSizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];
  const [initialValues, setInitialValues] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  // const mapItemToFormValues = (item) => ({
  //   shopUsername: item.shopUsername || "",
  //   parentCategory: item.parentCategoryName || "",
  //   subCategory: item.subCategoryName || "",
  //   productType: item.productType || "Grocery",
  //   productLabel: item.productLabel || "",
  //   itemName: item.itemName || "",
  //   description: item.description || "",
  //   showItem: item.showItem ?? true,
  //   outOfStock: item.outOfStock ?? false,

  //   ImageType: item.ImageType || "Upload_Image",
  //   ImageAddress: item.ImageAddress || [],
  //   IconLink: item.IconLink || "",
  //   image: item.image || { url: "", public_id: "" },
  //   slug: item.slug || "",

  //   sku: item.sku || "",
  //   barcode: item.barcode || "",
  //   hsnCode: item.hsnCode || "",

  //   metaTitle: item.metaTitle || "",
  //   metaDescription: item.metaDescription || "",
  //   metaKeywords: item.metaKeywords || "",
  //   tags: item.tags || "",

  //   sizes: item.sizes?.map(s => ({ ...s, selected: true })) || [],

  //   variants: item.variants?.map(v => ({
  //     ...v,
  //     unit: v.unit || "Kg",
  //     selected: true,
  //   })) || [],

  //   footwearVariants: item.footwearVariants?.map(v => ({
  //     ...v,
  //     selected: true,
  //   })) || [],
  //   electronicsVariants: item.electronicsVariants?.map(v => ({
  //     ...v,
  //     unit: v.unit || "Kg",
  //     selected: true,
  //   })) || [],

  //   furniture: {
  //     material: item.furniture?.material || "",
  //     dimensions: item.furniture?.dimensions || "",
  //     weightCapacity: item.furniture?.weightCapacity || "",
  //     color: item.furniture?.color || "",
  //     qty: item.furniture?.qty || 1,
  //     price: item.furniture?.price || "",
  //     offerPrice: item.furniture?.offerPrice || "",
  //     discount: item.furniture?.discount || 0,
  //     stock: item.furniture?.stock || 0,
  //   },
  // });

  const mapItemToFormValues = (item) => ({

    shopUsername: item.shopUsername ?? "",
    parentCategory: item.parentCategoryName ?? "",
    subCategory: item.subCategoryName ?? "",
    productType: item.productType ?? "Grocery",
    productLabel: item.productLabel ?? "none",

    itemName: item.itemName ?? "",
    description: item.description ?? "",

    showItem: item.showItem ?? true,
    outOfStock: item.outOfStock ?? false,

    ImageType: item.ImageType ?? "Upload_Image",
    ImageAddress: Array.isArray(item.ImageAddress) ? item.ImageAddress : [],
    IconLink: item.IconLink ?? "",
    image: item.image ?? { url: "", public_id: "" },
    slug: item.slug ?? "",

    sku: item.sku ?? "",
    barcode: item.barcode ?? "",
    hsnCode: item.hsnCode ?? "",

    metaTitle: item.metaTitle ?? "",
    metaDescription: item.metaDescription ?? "",
    metaKeywords: item.metaKeywords ?? "",
    tags: item.tags ?? "",

    sizes: (item.sizes ?? []).map((s) => ({
      size: s.size ?? "",
      brand: s.brand ?? "",
      selected: true,
      price: s.price ?? "",
      offerPrice: s.offerPrice ?? "",
      discount: s.discount ?? 0,
      stock: s.stock ?? 0,
      gst: s.gst ?? 0,
      gstType: s.gstType ?? "exclusive",

      sku: s.sku ?? "",
      skuMode: s.skuMode ?? "auto",
      barcode: s.barcode ?? "",

      productLabel: s.productLabel ?? "none",
      ImageType: s.ImageType ?? "Upload_Image",
      images: Array.isArray(s.images) ? s.images : [],
      ImageAddress: Array.isArray(s.ImageAddress) ? s.ImageAddress : [],

      newImages: [],
      deletedImages: [],
      _tempImageUrl: "",
      _id:s._id
    })),

    variants: (item.variants ?? []).map((v) => ({
      label: v.label ?? "",
      qty: v.qty ?? "",
      unit: v.unit ?? "Kg",
      price: v.price ?? "",
      offerPrice: v.offerPrice ?? "",
      discount: v.discount ?? 0,
      stock: v.stock ?? "",
      gst: v.gst ?? 0,
      gstType: v.gstType ?? "exclusive",

      sku: v.sku ?? "",
      skuMode: v.skuMode ?? "auto",
      barcode: v.barcode ?? "",

      productLabel: v.productLabel ?? "none",
      ImageType: v.ImageType ?? "Upload_Image",
      images: Array.isArray(v.images) ? v.images : [],
      ImageAddress: Array.isArray(v.ImageAddress) ? v.ImageAddress : [],

      newImages: [],
      deletedImages: [],
      _tempImageUrl: "",
        _id:v._id
    })),
footwearVariants: (item.footwearVariants ?? []).map((variant) => ({
  _id: variant._id, // ✅ REQUIRED

  size: variant.size ?? "",

  colors: (variant.colors ?? []).map((color) => ({
    _id: color._id, // ✅ REQUIRED

    colorName: color.colorName ?? "",
    colorCode: color.colorCode ?? "#000000",

    price: color.price ?? "",
    offerPrice: color.offerPrice ?? "",
    discount: color.discount ?? 0,
    stock: color.stock ?? "",

    gst: color.gst ?? 0,
    gstType: color.gstType ?? "exclusive",

    sku: color.sku ?? "",
    barcode: color.barcode ?? "",
    productLabel: color.productLabel ?? "none",

    ImageType: color.ImageType ?? "Upload_Image",

    ImageAddress: Array.isArray(color.ImageAddress)
      ? color.ImageAddress
      : [],

    images: Array.isArray(color.images)
      ? color.images.map((img) => ({
          _id: img._id,           // ✅ optional but recommended
          url: img.url,
          public_id: img.public_id,
        }))
      : [],

    _tempImageUrl: "",
  })),
})),


    electronicsVariants: (item.electronicsVariants ?? []).map((v) => ({
      brand: v.brand ?? "",
      model: v.model ?? "",
      warranty: v.warranty ?? "",
      price: v.price ?? "",
      offerPrice: v.offerPrice ?? "",
      discount: v.discount ?? 0,
      stock: v.stock ?? "",
      gst: v.gst ?? 0,
      gstType: v.gstType ?? "exclusive",
      sku: v.sku ?? "",
      barcode: v.barcode ?? "",
      selected: true,
    })),

    furniture: {
      material: item.furniture?.material ?? "",
      dimensions: item.furniture?.dimensions ?? "",
      weightCapacity: item.furniture?.weightCapacity ?? "",
      color: item.furniture?.color ?? "",
      qty: item.furniture?.qty ?? 1,
      price: item.furniture?.price ?? "",
      offerPrice: item.furniture?.offerPrice ?? "",
      discount: item.furniture?.discount ?? 0,
      stock: item.furniture?.stock ?? 0,
    },
  });

  const fetchItem = async (shopId, slug, signal) => {
    const res = await axios.get(
      `${backendUrl}/api/item/slug/${slug}/${shopId}`,
      { withCredentials: true, signal }
    );
    return res.data.item;
  };
  useEffect(() => {
    if (
      !SingleItemSlug ||
      SingleItemSlug === "null" ||
      SingleItemSlug === "undefined" ||
      !shop?.[0]?._id
    ) {
      return;
    }

    const controller = new AbortController();

    (async () => {
      try {
        setLoading(true);

        const item = await fetchItem(
          shop[0]._id,
          SingleItemSlug,
          controller.signal
        );

        setId(item._id);
      
        setInitialValues(mapItemToFormValues(item));
      } catch (err) {
        if (!axios.isCancel(err)) {
          toast.error(err.response?.data?.message || err.message);
        }
      } finally {
        setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [SingleItemSlug, shop]);
  const { slug } = useParams();

  useEffect(() => {
    if (slug && slug !== "null") {
      setSingleItemSlug(slug);
    }
  }, [slug]);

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

  // Create / Update Item Formik

  const validationSchema = Yup.object().shape({
    itemName: Yup.string().required("Item name is required!"),
    description: Yup.string().required("Description is required!"),
    parentCategory: Yup.string()
      .required("Please select a product category!")
      .notOneOf([""], "Please select a valid product category!"),

    productType: Yup.string().required("Product type is required!"),
    // 🆕 Grocery Variants
    variants: Yup.array().when("productType", {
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
              // 🔥 IMAGE TYPE
              ImageType: Yup.string()
                .oneOf(["Upload_Image", "Paste_Image_Address"])
                .required("Please select an image type!"),

              // 🔥 UPLOAD IMAGE MODE
              images: Yup.array().when("ImageType", {
                is: "Upload_Image",
                then: (schema) =>
                  schema
                    .of(
                      Yup.object().shape({
                        url: Yup.string()
                          .required("Image URL missing")
                          .url("Invalid image URL"),
                        public_id: Yup.string().nullable(),
                      })
                    )
                    .min(1, "At least one image is required!")
                    .required(),
                otherwise: (schema) =>
                  schema
                    .strip() // 🚨 THIS IS THE FIX
                    .default([]),
              }),

              // 🔥 PASTE IMAGE MODE
              ImageAddress: Yup.array().when("ImageType", {
                is: "Paste_Image_Address",
                then: (schema) =>
                  schema
                    .of(
                      Yup.string().test(
                        "image-url-or-base64",
                        "Invalid image format",
                        (value) =>
                          typeof value === "string" &&
                          (value.startsWith("http://") ||
                            value.startsWith("https://") ||
                            value.startsWith("data:image/"))
                      )
                    )
                    .min(1, "At least one image is required!"),
                otherwise: (schema) => schema.strip(),
              }),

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

    // ✅ Clothing validation
    sizes: Yup.array().when("productType", {
      is: "Clothing",
      then: (schema) =>
        schema
          .of(
            Yup.object().shape({
              size: Yup.string().nullable().notRequired(), // ✅ not required per item; only global test enforces at least one valid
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
          .required("At least one valid size is required"), // ✅ ensures empty array fails but not partial entries
      otherwise: (schema) => schema.notRequired(),
    }),
     footwearVariants: Yup.array().when("productType", {
    is: "Footwear",
    then: (schema) =>
      schema
        .of(
          Yup.object().shape({
            size: Yup.string()
              .required("Size is required"),
  
            colors: Yup.array()
              .of(
                Yup.object().shape({
                  colorName: Yup.string()
                    .required("Color name is required"),
  
                  colorCode: Yup.string().nullable(),
  
                  price: Yup.number()
                    .typeError("Price must be a number")
                    .positive("Price must be greater than 0")
                    .required("Price is required"),
  
                  offerPrice: Yup.number()
                    .nullable()
                    .max(
                      Yup.ref("price"),
                      "Offer price cannot exceed price"
                    ),
  
                  stock: Yup.number()
                    .typeError("Stock must be a number")
                    .min(0, "Stock cannot be negative")
                    .required("Stock is required"),
  
                  gst: Yup.number()
                    .min(0)
                    .max(100),
  
                  gstType: Yup.string()
                    .oneOf(["exclusive", "inclusive"])
                    .required(),
  
                  sku: Yup.string()
                    .required("SKU is required"),
  
                  images: Yup.array()
                    .of(
                      Yup.object().shape({
                        url: Yup.string().url().required(),
                        public_id: Yup.string().required(),
                      })
                    )
                    .min(1, "At least one image is required"),
                })
              )
              .min(1, "At least one color is required"),
          })
        )
        .min(1, "At least one size variant is required"),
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
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues:
      initialValues ||
      {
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
      console.log(values)

      // ----- Product Type Specific -----
      switch (values.productType) {
        case "Clothing":
          payload.clothing = {
            sizes: values.sizes
              .filter((s) => s.price)
              .map((s) => ({
                size: s.size,
                brand: s.brand,
                price: Number(s.price),
                offerPrice: s.offerPrice ? Number(s.offerPrice) : null,
                discount: s.discount ? Number(s.discount) : 0,
                gst: s.gst || 0,
                gstType: s.gstType || "exclusive",
                stock: s.stock ? Number(s.stock) : 0,
                finalPrice: s.offerPrice
                  ? Number(s.offerPrice)
                  : Number(s.price) -
                    (Number(s.price) * (s.discount || 0)) / 100,
                sku: s.sku || null,
                barcode: s.barcode || null,
                productLabel: s.productLabel || "none",

                // 🔹 Image handling (CRITICAL)
                ImageType: s.ImageType || "Upload_Image",

                // ✅ multiple pasted image URLs
                ImageAddress: Array.isArray(s.ImageAddress)
                  ? s.ImageAddress.filter(Boolean)
                  : undefined,

                // ✅ multiple uploaded images
                
                  images: Array.isArray(s.images)
  ? s.images.map((img) => ({
      url: img.url,
      public_id: img.public_id,
    }))
  : undefined, // 👈 DO NOT FORCE EMPTY ARRAY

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
              productLabel: v.productLabel || "none",

              // 🔹 Image handling (CRITICAL)
              ImageType: v.ImageType || "Upload_Image",

              // ✅ multiple pasted image URLs
              ImageAddress: Array.isArray(v.ImageAddress)
                ? v.ImageAddress.filter(Boolean)
                : [],

              // ✅ multiple uploaded images
              images: Array.isArray(v.images)
                ? v.images.map((img) => ({
                    url: img.url,
                    public_id: img.public_id,
                  }))
                : [],
            })),
            brand: values.brand || "",
            organic: values.organic || false,
            expiryDate: values.expiryDate || null,
            manufactureDate: values.manufactureDate || null,
            outOfStock: (values.variants || []).every(
              (v) => Number(v.stock) <= 0
            ),
          };
          break;
 case "Footwear":
  payload.footwear = {
    variants: values.footwearVariants.map((sizeBlock) => ({
      _id: sizeBlock._id || undefined, // 🔥 REQUIRED

      size: sizeBlock.size,
      skuBase: sizeBlock.skuBase || undefined,

      colors: sizeBlock.colors.map((c) => ({
        _id: c._id || undefined, // 🔥 REQUIRED

        colorName: c.colorName,
        colorCode: c.colorCode || "",

        price: Number(c.price),
        offerPrice: c.offerPrice ? Number(c.offerPrice) : null,

     discount:
  c.offerPrice && c.price
    ? Math.round(((c.price - c.offerPrice) / c.price) * 100)
    : 0,


        stock: Number(c.stock) || 0,
        gst: Number(c.gst) || 0,
        gstType: c.gstType || "exclusive",

        sku: c.sku || null,
        barcode: c.barcode || null,
        productLabel: c.productLabel || "none",

        ImageType: c.ImageType || "Upload_Image",

        ImageAddress: Array.isArray(c.ImageAddress)
          ? c.ImageAddress.filter(Boolean)
          : undefined, // ⚠️ DO NOT FORCE EMPTY ARRAY


images: Array.isArray(c.images)
  ? c.images.map(img => ({
      url: img.url,
      public_id: img.public_id,
    }))
  : undefined


      })),
    })),
  };
  break;

          case "Electronics":
          payload.electronics = {
            variants: values.electronicsVariants
              .filter((v) => v.brand && v.model && v.price)
              .map((v) => ({
                brand: v.brand,
                model: v.model,
                warranty: v.warranty || "",
                color: v.color || "",

                // ✅ CORRECT FEATURES HANDLING
                features: Array.isArray(v.features)
                  ? v.features
                      .filter((f) => f.title)
                      .map((f) => ({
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
            weightCapacity: values.weightCapacity,
            color: values.furnitureColor,
            qty: Number(values.qtyFurniture) || 1,
            price: Number(values.priceFurniture) || 0,
            offerPrice: values.offerPriceFurniture
              ? Number(values.offerPriceFurniture)
              : null,
            discount: Number(values.discountFurniture) || 0,
            stock: Number(values.stockFurniture) || 0,
            finalPrice: values.offerPriceFurniture
              ? Number(values.offerPriceFurniture)
              : Number(values.priceFurniture) -
                (Number(values.priceFurniture) *
                  (values.discountFurniture || 0)) /
                  100,
            gst: Number(values.gst) || 0,
            gstType: values.gstType || "exclusive",
          };
          break;

        default:
          payload.price = Number(values.price) || 0;
          payload.offerPrice = values.offerPrice
            ? Number(values.offerPrice)
            : null;
          payload.discount = Number(values.discount || 0);
          break;
      }

      // ----- API Call -----
      const toastId = toast.loading("Updating...");
      try {
        const res = await axios.put(
          `${backendUrl}/api/item/update/${Id}`,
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
  return (
    <>
      <div className="relative itemform_container z-[1000]">
        <div
          className="close_form z-[1000]"
          onClick={() => {
            setItemEditFormToggle(false), setItemFormToggle(false);
          }}
        >
          <IoMdClose />
        </div>
        <form
          onSubmit={handleFormSubmit}
          className="p-1 space-y-3 Item_form_container max-w-9xl "
        >
          <h2 className="text-lg font-semibold">Update Product</h2>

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

          {/* Clothing Product Fields */}

          {formik.values.productType === "Clothing" && (
            <ClothingVariantUpdate
              formik={formik}
              allSizes={["XS", "S", "M", "L", "XL", "2XL", "3XL"]}
               Id={Id}
            />
          )}
          {/* Grocery Section */}

          {formik.values.productType === "Grocery" && (
            <GroceryVariantsUpdate formik={formik} units={units} Id={Id} />
          )}
          {formik.values.productType === "Footwear" && (
            <FootwearFieldsUpdate formik={formik} Id={Id} />
          )}

          {/* Electronics */}
          {formik.values.productType === "Electronics" && (
            <ElectronicsVariants formik={formik} />
          )}

          {/* ===== Product Codes & SEO Details ===== */}
          <div className="mt-8 bg-white rounded-xl border border-gray-200 shadow-sm p-0 space-y-6">
            {/* ===== Section Title ===== */}
            <div className="border-b border-gray-300 pb-3">
              <h3 className="text-lg font-semibold text-gray-800">
                Product Codes & SEO Details
              </h3>
              <p className="text-sm text-gray-500">
                Identification codes and search engine optimization information
              </p>
            </div>

            {/* ===== Product Codes ===== */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Product Identification
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* SKU */}
                <div className="form_group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    SKU{" "}
                    <span className="text-xs text-gray-400">
                      (Auto if empty)
                    </span>
                  </label>
                  <input
                    type="text"
                    name="sku"
                    placeholder="Auto-generated"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
                     focus:ring-2 focus:ring-green-300 focus:border-green-400"
                    {...formik.getFieldProps("sku")}
                  />
                  {formik.touched.sku && formik.errors.sku && (
                    <p className="text-xs text-red-500 mt-1">
                      {formik.errors.sku}
                    </p>
                  )}
                </div>

                {/* Barcode */}
                <div className="form_group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Barcode
                  </label>
                  <input
                    type="text"
                    name="barcode"
                    placeholder="Optional"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
                     focus:ring-2 focus:ring-green-300 focus:border-green-400"
                    {...formik.getFieldProps("barcode")}
                  />
                  {formik.touched.barcode && formik.errors.barcode && (
                    <p className="text-xs text-red-500 mt-1">
                      {formik.errors.barcode}
                    </p>
                  )}
                </div>

                {/* HSN Code */}
                <div className="form_group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    HSN Code
                  </label>
                  <input
                    type="text"
                    name="hsnCode"
                    placeholder="Tax classification"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
                     focus:ring-2 focus:ring-green-300 focus:border-green-400"
                    {...formik.getFieldProps("hsnCode")}
                  />
                  {formik.touched.hsnCode && formik.errors.hsnCode && (
                    <p className="text-xs text-red-500 mt-1">
                      {formik.errors.hsnCode}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* ===== SEO Metadata ===== */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                SEO Metadata
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Meta Title */}
                <div className="form_group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    name="metaTitle"
                    placeholder="Auto from product name"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
                     focus:ring-2 focus:ring-green-300 focus:border-green-400"
                    {...formik.getFieldProps("metaTitle")}
                  />
                  {formik.touched.metaTitle && formik.errors.metaTitle && (
                    <p className="text-xs text-red-500 mt-1">
                      {formik.errors.metaTitle}
                    </p>
                  )}
                </div>

                {/* Meta Keywords */}
                <div className="form_group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Meta Keywords{" "}
                    <span className="text-xs text-gray-400">
                      (comma separated)
                    </span>
                  </label>
                  <input
                    type="text"
                    name="metaKeywords"
                    placeholder="keyword1, keyword2"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
                     focus:ring-2 focus:ring-green-300 focus:border-green-400"
                    {...formik.getFieldProps("metaKeywords")}
                  />
                  {formik.touched.metaKeywords &&
                    formik.errors.metaKeywords && (
                      <p className="text-xs text-red-500 mt-1">
                        {formik.errors.metaKeywords}
                      </p>
                    )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Meta Description */}
                <div className="form_group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Meta Description
                  </label>
                  <textarea
                    rows={3}
                    name="metaDescription"
                    placeholder="Short SEO-friendly description"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none
                     focus:ring-1 focus:ring-green-300 focus:border-green-400"
                    {...formik.getFieldProps("metaDescription")}
                  />
                  {formik.touched.metaDescription &&
                    formik.errors.metaDescription && (
                      <p className="text-xs text-red-500 mt-1">
                        {formik.errors.metaDescription}
                      </p>
                    )}
                </div>

                {/* Tags */}
                <div className="form_group">
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Tags{" "}
                    <span className="text-xs text-gray-400">
                      (comma separated)
                    </span>
                  </label>
                  <input
                    type="text"
                    name="tags"
                    placeholder="tag1, tag2"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
                     focus:ring-2 focus:ring-green-300 focus:border-green-400"
                    {...formik.getFieldProps("tags")}
                  />
                  {formik.touched.tags && formik.errors.tags && (
                    <p className="text-xs text-red-500 mt-1">
                      {formik.errors.tags}
                    </p>
                  )}
                </div>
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
              onClick={() => setItemEditFormToggle(false)}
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
              Update
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default UpdateItemForm;
