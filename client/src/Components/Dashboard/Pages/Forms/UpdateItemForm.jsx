import React, { useContext, useEffect, useState, useRef, useMemo } from "react";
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
import {
  Eye,
  EyeOff,
  PackageX,
  PackageCheck,
  FolderTree,
  Check,
  ChevronRight,
} from "lucide-react";
import baby from "../../../../assets/ItemForm/baby.jpg";
import kids from "../../../../assets/ItemForm/kids.jpg";
import men from "../../../../assets/ItemForm/men.png";
import women from "../../../../assets/ItemForm/women.jpg";
import Unisex from "../../../../assets/ItemForm/unisex.png";
import ElectronicsFieldsUpdate from "./ElectronicsFieldsUpdate";
import { FaProductHunt, FaSpinner } from "react-icons/fa";
import { RxUpdate } from "react-icons/rx";
import {
  ShoppingBasket,
  Cpu,
  Shirt,
  Package,
  FootprintsIcon,
} from "lucide-react";
const UpdateItemForm = ({
  onSuccess,
  setItemFormToggle,
  setItemEditFormToggle,
  setSingleItemSlug,
  SingleItemSlug,
  fetchItems,
}) => {
  let { backendUrl, setReload, setItems, shop } = useContext(AppContext);
  const [uploading, setUploading] = useState(false);
  const [initialValues, setInitialValues] = useState(null);
  const [confirm, setConfirm] = useState({
    open: false,
    index: null,
    variantId: null,
  });

  const mapItemToFormValues = (item) => ({
    shopUsername: item.shopUsername ?? "",
    parentCategory: item.parentCategoryName ?? "",
    subCategory: item.subCategoryName ?? "",
    productType: item.productType ?? "Grocery",
    productLabel: item.productLabel ?? "none",

    itemName: item.itemName ?? "",
    description: item.description ?? "",

    ImageType: item.ImageType ?? "Upload_Image",
    ImageAddress: Array.isArray(item.ImageAddress) ? item.ImageAddress : [],
    IconLink: item.IconLink ?? "",
    image: item.image ?? { url: "", public_id: "" },
    slug: item.slug ?? "",
    gender: item.gender,
    sku: item.sku ?? "",
    barcode: item.barcode ?? "",
    hsnCode: item.hsnCode ?? "",
    showItem: item.showItem,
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
      outOfStock: s.outOfStock ?? false,
      // 🚚 DELIVERY (NEW FEATURE)
      deliveryType: s.deliveryType,
      deliveryCharge: s.deliveryCharge,
      deliveryNote: s.deliveryNote,
      newImages: [],
      deletedImages: [],
      _tempImageUrl: "",
      _id: s._id,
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

      outOfStock: v.outOfStock,

      // 🚚 DELIVERY (NEW FEATURE)
      deliveryType: v.deliveryType,
      deliveryCharge: v.deliveryCharge,
      deliveryNote: v.deliveryNote,
      // 🔥 UX HELPERS (IMPORTANT – don’t skip)
      _lastStock: "", // restore stock when toggling
      _tempImageUrl: "", // for paste image input
      newImages: [],
      deletedImages: [],
      _id: v._id,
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
              _id: img._id, // ✅ optional but recommended
              url: img.url,
              public_id: img.public_id,
            }))
          : [],

        outOfStock: color.outOfStock ?? false,
        // 🚚 DELIVERY (NEW FEATURE)
        deliveryType: color.deliveryType,
        deliveryCharge: color.deliveryCharge,
        deliveryNote: color.deliveryNote,
        _tempImageUrl: "",
      })),
    })),

    electronicsVariants: (item.electronicsVariants ?? []).map((v) => ({
      brand: v.brand ?? "",
      colorName: v.colorName,
      colorCode: v.colorCode,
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
      features: v.features,
      productLabel: v.productLabel ?? "none",
      ImageType: v.ImageType ?? "Upload_Image",
      images: Array.isArray(v.images) ? v.images : [],
      ImageAddress: Array.isArray(v.ImageAddress) ? v.ImageAddress : [],

      outOfStock: v.outOfStock,
      // 🚚 DELIVERY (NEW FEATURE)
      deliveryType: v.deliveryType,
      deliveryCharge: v.deliveryCharge,
      deliveryNote: v.deliveryNote,
      newImages: [],
      deletedImages: [],
      _tempImageUrl: "",
      _id: v._id,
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
      { withCredentials: true, signal },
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
          controller.signal,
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
    "Bunch ",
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
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  let [Id, setId] = useState(null);
  // const HandleFetchCategoryNames = async () => {
  //   const toastId = toast.loading("Fetching...");
  //   try {
  //     const res = await axios.get(
  //       `${backendUrl}/api/category/AllCategoryNames/${shop[0]?.shopUsername}`,
  //       { withCredentials: true },
  //     );

  //     toast.dismiss(toastId);

  //     if (res.data?.success) {
  //       setCategories(res.data.allCategories || []);
  //     } else {
  //       setCategories([]);
  //     }
  //   } catch (error) {
  //     toast.dismiss(toastId);
  //     toast.error(error.message || "Error fetching categories");
  //     console.error(error);
  //   }
  // };

  // useEffect(() => {
  //   if (shop[0]?.shopUsername) {
  //     HandleFetchCategoryNames();
  //   }
  // }, [shop]);

  // useEffect(() => {
  //   const fetchCategories = async () => {
  //     try {
  //       const { data } = await axios.get(
  //         `${backendUrl}/api/category/AllCategoryNames/${shop[0]?.shopUsername}`,
  //         { withCredentials: true },
  //       );
  //       if (data.success) {
  //         setCategories(data.categoryTree);
  //       }
  //     } catch (error) {
  //       console.error("Error fetching categories:", error);
  //     }
  //   };
  //   fetchCategories();
  // }, [shop[0]?.shopUsername]);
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
                  String(originalValue).trim() === "" ? null : value,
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
                      }),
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
                            value.startsWith("data:image/")),
                      ),
                    )
                    .min(1, "At least one image is required!"),
                otherwise: (schema) => schema.strip(),
              }),

              discount: Yup.number()
                .nullable()
                .transform((value, originalValue) =>
                  String(originalValue).trim() === "" ? null : value,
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
            }),
          )
          .min(1, "At least one grocery variant is required!"),
    }),

    // ✅ Clothing validation
    sizes: Yup.array().when(["productType", "isEdit"], {
      is: (type, isEdit) => type === "Clothing",
      then: (schema) =>
        schema
          .of(
            Yup.object().shape({
              size: Yup.string().required(),

              price: Yup.number()
                .transform((v, o) => (o === "" ? null : v))
                .nullable()
                .when("$validateStrict", {
                  is: true,
                  then: (s) =>
                    s
                      .typeError("Price must be a number")
                      .required("Price is required")
                      .moreThan(0, "Price must be greater than 0"),
                }),

              offerPrice: Yup.number()
                .transform((v, o) => (o === "" ? null : v))
                .nullable(),

              stock: Yup.number()
                .transform((v, o) => (o === "" ? null : v))
                .nullable()
                .typeError("Stock must be a number")
                .min(0, "Stock cannot be negative"),

              discount: Yup.number().nullable(),
            }),
          )
          .test(
            "at-least-one-size",
            "Add price for at least one size",
            function (sizes) {
              if (!Array.isArray(sizes) || sizes.length === 0) return false;

              // ✅ UPDATE MODE: allow existing sizes
              if (this.options.context?.isEdit) {
                return true;
              }

              // ✅ CREATE MODE: enforce rule
              return sizes.some((s) => Number(s?.price) > 0);
            },
          ),
      otherwise: (schema) => schema.notRequired(),
    }),

    footwearVariants: Yup.array().when("productType", {
      is: "Footwear",
      then: (schema) =>
        schema
          .of(
            Yup.object().shape({
              size: Yup.string().required("Size is required"),

              colors: Yup.array()
                .of(
                  Yup.object().shape({
                    colorName: Yup.string().required("Color name is required"),

                    colorCode: Yup.string().nullable(),

                    price: Yup.number()
                      .typeError("Price must be a number")
                      .positive("Price must be greater than 0")
                      .required("Price is required"),

                    offerPrice: Yup.number()
                      .nullable()
                      .max(Yup.ref("price"), "Offer price cannot exceed price"),

                    stock: Yup.number()
                      .typeError("Stock must be a number")
                      .min(0, "Stock cannot be negative")
                      .required("Stock is required"),

                    gst: Yup.number().min(0).max(100),

                    gstType: Yup.string()
                      .oneOf(["exclusive", "inclusive"])
                      .required(),

                    sku: Yup.string().required("SKU is required"),

                    // 🔥 IMAGE VALIDATION (PER VARIANT)
                    ImageType: Yup.string()
                      .oneOf(["Upload_Image", "Paste_Image_Address"])
                      .required("Please select an image type!"),

                    images: Yup.array().when("ImageType", {
                      is: "Upload_Image",
                      then: (schema) =>
                        schema
                          .of(
                            Yup.object().shape({
                              url: Yup.string()
                                .url("Invalid image URL")
                                .required(),
                              public_id: Yup.string().nullable(),
                            }),
                          )
                          .min(1, "At least one image is required!"),
                      otherwise: (schema) => schema.notRequired(),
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
                                  value.startsWith("data:image/")),
                            ),
                          )
                          .min(1, "At least one image is required!"),
                      otherwise: (schema) => schema.strip(),
                    }),
                  }),
                )
                .min(1, "At least one color is required"),
            }),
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
            }),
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
        gender: values.gender,
        slug: values.slug,
        sku: values.sku || undefined,
        showItem: values.showItem,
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

                outOfStock: s.outOfStock ?? false,
                deliveryType: s.deliveryType,
                deliveryCharge: s.deliveryCharge,
                deliveryNote: s.deliveryNote,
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

              outOfStock: Boolean(v.outOfStock),
              deliveryType: v.deliveryType,
              deliveryCharge: v.deliveryCharge,
              deliveryNote: v.deliveryNote,
            })),

            brand: values.brand || "",
            organic: values.organic || false,
            expiryDate: values.expiryDate || null,
            manufactureDate: values.manufactureDate || null,
            outOfStock: (values.variants || []).every(
              (v) => Number(v.stock) <= 0,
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
                  ? c.images.map((img) => ({
                      url: img.url,
                      public_id: img.public_id,
                    }))
                  : undefined,

                outOfStock: c.outOfStock ?? false,
                deliveryType: c.deliveryType,
                deliveryCharge: c.deliveryCharge,
                deliveryNote: c.deliveryNote,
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
                colorName: v.colorName || "",
                colorCode: v.colorCode,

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

                outOfStock: Boolean(v.outOfStock),
                deliveryType: v.deliveryType,
                deliveryCharge: v.deliveryCharge,
                deliveryNote: v.deliveryNote,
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
          },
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

  // 🧩 Helper function to get first nested error key
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    try {
      // ✅ Validate only active fields
      const errors = await formik.validateForm();

      if (Object.keys(errors).length > 0) {
        // Try to scroll only if error field is visible
        const firstErrorKey = findFirstErrorKey(errors);

        if (firstErrorKey) {
          const escaped = firstErrorKey
            .replace(/\./g, "\\.")
            .replace(/\[/g, "\\[")
            .replace(/\]/g, "\\]");

          const el = document.querySelector(`[name="${escaped}"]`);

          if (el && el.offsetParent !== null) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            el.focus({ preventScroll: true });
            el.classList.add("ring-1", "ring-red-400");
            setTimeout(() => {
              el.classList.remove("ring-1", "ring-red-400");
            }, 600);
            return;
          }
        }

        // Fallback — generic but accurate
        toast.error("Please complete required fields in the active section");
        return;
      }

      // ✅ Submit if clean
      await formik.submitForm();
    } catch (err) {
      console.error("Submit error:", err);
      toast.error("Form validation failed");
    }
  };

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
  const CLOTHING_GENDERS = [
    {
      value: "Kids",
      label: "Kids",
      img: baby,
    },
    {
      value: "Men",
      label: "Men",
      img: men,
    },
    {
      value: "Women",
      label: "Women",
      img: women,
    },
    {
      value: "Unisex",
      label: "Unisex",
      img: Unisex,
    },
  ];
  const FOOTWEAR_GENDERS = [
    {
      value: "Kids",
      label: "Kids",
      img: kids,
    },
    {
      value: "Men",
      label: "Men",
      img: men,
    },
    {
      value: "Women",
      label: "Women",
      img: women,
    },
    {
      value: "Unisex",
      label: "Unisex",
      img: Unisex,
    },
  ];
  const GENDERS = [
    {
      value: "Kids",
      label: "Kids",
      img: kids,
      sizeGroup: "KIDS",
    },
    {
      value: "Men",
      label: "Men",
      img: men,
      sizeGroup: "MEN",
    },
    {
      value: "Women",
      label: "Women",
      img: women,
      sizeGroup: "WOMEN",
    },
    {
      value: "Unisex",
      label: "Unisex",
      img: Unisex,
      sizeGroup: "MEN_WOMEN",
    },
  ];
  const handleRemoveElectronicsVariant = async (index, variantId) => {
    // 🛑 UI SAFETY: prevent deleting last variant
    if (formik.values.electronicsVariants.length <= 1) {
      toast.error("At least one electronics variant is required");
      return;
    }

    const toastId = toast.loading("Deleting variant...");

    try {
      await axios.delete(`${backendUrl}/api/item/electronics/${Id}/variant`, {
        data: { variantId },
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });

      const updated = [...formik.values.electronicsVariants];
      updated.splice(index, 1);

      formik.setFieldValue("electronicsVariants", updated);

      toast.dismiss(toastId);
      toast.success("Variant deleted successfully");
    } catch (err) {
      console.error("Delete electronics variant error:", err);
      toast.dismiss(toastId);
      toast.error("Failed to delete variant");
    }
  };
  const InlineConfirmAlert = ({
    open,
    title,
    message,
    onCancel,
    onConfirm,
  }) => {
    if (!open) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center h-full">
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/20" onClick={onCancel} />

        {/* Alert Box */}
        <div className="relative z-10 w-[90%] max-w-sm rounded-md bg-white p-5 shadow-xl border border-gray-300">
          <p className="text-sm font-semibold text-gray-800">{title}</p>

          <p className="mt-2 text-xs text-gray-600 leading-relaxed">
            {message}
          </p>

          <div className="mt-5 flex justify-end gap-2">
            <button
              onClick={onCancel}
              className="px-3 py-1.5 text-sm rounded-sm bg-gray-100 hover:bg-gray-200"
            >
              Cancel
            </button>

            <button
              onClick={onConfirm}
              className="px-3 py-1.5 text-sm rounded-sm bg-red-600 text-white hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  };
  const variantLabel =
    confirm.open &&
    typeof confirm.index === "number" &&
    formik.values.electronicsVariants?.[confirm.index]
      ? formik.values.electronicsVariants[confirm.index].colorName || "this"
      : "this";
  const variantName =
    confirm.open &&
    typeof confirm.index === "number" &&
    formik.values.electronicsVariants?.[confirm.index]
      ? formik.values.electronicsVariants[confirm.index].brand || "this"
      : "this";

  const PRODUCT_TYPE_META = {
    Grocery: {
      icon: ShoppingBasket,
      label: "Grocery",
      className: "bg-green-100 text-green-700 border-green-200",
      hint: "Quantity, expiry, and stock based",
    },
    Electronics: {
      icon: Cpu,
      label: "Electronics",
      className: "bg-purple-100 text-purple-700 border-purple-200",
      hint: "Brand, model, warranty based",
    },
    Clothing: {
      icon: Shirt,
      label: "Clothing",
      className: "bg-pink-100 text-pink-700 border-pink-200",
      hint: "Size and color variants",
    },
    Footwear: {
      icon: FootprintsIcon,
      label: "FootWear",
      className: "bg-violet-100 text-violet-700 border-violet-200",
      hint: "Size and color variants",
    },
  };

  const type = initialValues?.productType;
  console.log(PRODUCT_TYPE_META);
  const meta = PRODUCT_TYPE_META[type] || {
    icon: Package,
    label: type || "Product",
    className: "bg-gray-100 text-gray-700 border-gray-200",
    hint: "Product configuration depends on this type",
  };

  const Icon = meta.icon;
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [productTypeAvailability, setProductTypeAvailability] = useState({});
  const fetchCategories = async (categoryType = null) => {
    if (!shop?.[0]?.shopUsername) return;

    setLoadingCategories(true);

    try {
      const url = `${backendUrl}/api/category/AllCategoryNames/${shop[0].shopUsername}${
        categoryType ? `?categoryType=${categoryType}` : ""
      }`;

      const { data } = await axios.get(url, {
        withCredentials: true,
      });

      if (data?.success) {
        setCategories(data.categoryTree || []);

        // ✅ ONLY set availability on first load
        if (!categoryType) {
          setProductTypeAvailability(data.productTypeAvailability || {});
        }
      } else {
        setCategories([]);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      setCategories([]);
    } finally {
      setLoadingCategories(false);
    }
  };
  const isInitialLoad = useRef(true);

  useEffect(() => {
    if (!shop?.[0]?.shopUsername) return;

    if (isInitialLoad.current) {
      fetchCategories(); // full data
      isInitialLoad.current = false;
    } else if (formik.values.productType) {
      fetchCategories(formik.values.productType); // filtered
    }
  }, [shop?.[0]?.shopUsername, formik.values.productType]);

  // const CategoryTree = ({ categories = [], formik }) => {

  //   // ✅ SINGLE SOURCE OF TRUTH
  //   const activeParentId = formik.values.parentCategoryId;

  //   const activeCategory = categories.find(
  //     (c) => c._id === activeParentId
  //   );

  //   const hasChildren = activeCategory?.children?.length > 0;
  // console.log(hasChildren)
  //   // ✅ initialize ONLY if empty
  //   useEffect(() => {
  //     if (!formik.values.parentCategoryId && categories.length > 0) {
  //       const first = categories[0];

  //       formik.setFieldValue("parentCategory", first.name);
  //       formik.setFieldValue("parentCategoryId", first._id);
  //     }
  //   }, [categories]);

  //   return (
  //     <div className="border border-gray-300 rounded-md overflow-hidden bg-white w-full relative">

  //       <div
  //         className={`flex flex-col md:flex-row ${
  //           hasChildren ? "h-[320px]" : "h-auto"
  //         }`}
  //       >

  //         {/* LEFT → Parent */}
  //         <div
  //           className={`${
  //             hasChildren ? "md:w-1/3" : "w-full"
  //           } border-r border-gray-300 overflow-y-auto custom-scroll p-2`}
  //         >
  //           <div className="title my-2 flex justify-between place-items-center">
  //             <h4 className="font-semibold">
  //               Parent Category <sup className="text-red-600">*</sup>
  //               </h4>
  //               <div className="count w-5 h-5 bg-green-700 text-white flex justify-center place-items-center rounded-full text-xs">
  //                 {categories?.length}
  //               </div>
  //           </div>
  //           {categories.map((cat) => {
  //             const isActive =
  //               formik.values.parentCategoryId === cat._id;

  //             return (
  //               <div
  //                 key={cat._id}
  //                 onClick={() => {
  //                   formik.setFieldValue("parentCategory", cat.name);
  //                   formik.setFieldValue("parentCategoryId", cat._id);

  //                   formik.setFieldValue("subCategory", "");
  //                   formik.setFieldValue("subCategoryId", "");
  //                 }}
  //                 className={`flex items-center gap-3 px-3 py-2.5  rounded-lg cursor-pointer transition-all ${
  //                   isActive
  //                     ? "bg-green-50 border-l-4 border-green-500 mb-2 border "
  //                     : "hover:bg-gray-50 border border-gray-300 mb-2"
  //                 }`}
  //               >
  //                 <img
  //                   src={cat.image || "/placeholder.png"}
  //                   className="w-9 h-9 rounded-md object-cover border border-gray-200"
  //                 />

  //                 <span
  //                   className={`text-sm font-medium ${
  //                     isActive ? "text-green-700" : "text-gray-700"
  //                   }`}
  //                 >
  //                   {cat.name}
  //                 </span>
  //               </div>
  //             );
  //           })}
  //         </div>

  //         {/* RIGHT → Sub */}
  //         {hasChildren && (
  //           <div className="md:w-2/3 w-full p-3 overflow-y-auto custom-scroll bg-gray-50/40">

  //              <div className="title my-2 flex justify-between place-items-center">
  //              <h4 className="font-semibold">
  //               Sub-Category of {formik.values.parentCategory}
  //               </h4>
  //               <div className="count w-5 h-5 bg-green-700 text-white flex justify-center place-items-center rounded-full text-xs">
  //                 {activeCategory?.children?.length}
  //               </div>
  //           </div>
  //             <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
  //               {activeCategory.children.map((sub) => {
  //                 const isSelected =
  //                   formik.values.subCategory === sub.name;
  //                   console.log(sub.name)

  //                 return (
  //                   <div
  //                     key={sub._id}
  //                     onClick={() => {
  //                       formik.setFieldValue("subCategory", sub.name);
  //                       formik.setFieldValue("subCategoryId", sub._id);
  //                     }}
  //                     className={`flex items-center gap-2 p-2.5 border rounded-lg cursor-pointer transition-all ${
  //                   isSelected
  //                     ? "bg-green-50 border-l-4 border-green-500 mb-2 border "
  //                     : "hover:bg-gray-50 border border-gray-300 mb-2"
  //                 }`}
  //                   >
  //                     <img
  //                       src={sub.image || "/placeholder.png"}
  //                       className="w-10 h-10 rounded-md object-cover border border-gray-200"
  //                     />

  //                     <span className="text-sm text-gray-700 truncate">
  //                       {sub.name}
  //                     </span>
  //                   </div>
  //                 );
  //               })}
  //             </div>
  //           </div>
  //         )}
  //       </div>

  //       {/* Selected Path */}
  //       <div className="px-3 py-2 border-t border-gray-300 text-xs text-gray-500 bg-gray-50 flex justify-start w-full place-items-center">
  //         Selected:{" "}
  //         <span className="font-medium text-gray-700">
  //           {formik.values.parentCategory || "—"}
  //         </span>{" "}
  //         →
  //         <span className="font-medium text-gray-700">
  //           {formik.values.subCategory || "—"}
  //         </span>
  //       </div>
  //     </div>
  //   );
  // };

  const getImageUrl = (item) => {
    if (typeof item?.image === "string") return item.image;
    return item?.image?.url || item?.ImageAddress || "";
  };

  const CategoryImage = ({ item, size = "large" }) => {
    const imageUrl = getImageUrl(item);

    return (
      <div
        className={`shrink-0 overflow-hidden rounded-xl border border-[#F0DFE9] bg-[#FFF9FC] ${
          size === "small" ? "h-11 w-11" : "h-14 w-14"
        }`}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={item?.name || "Category"}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <ImageOff size={19} className="text-[#B9A4C2]" />
          </div>
        )}
      </div>
    );
  };

  const CategoryTree = ({ categories = [], formik, isEdit = false }) => {
    const { parentCategoryId, parentCategory, subCategoryId, subCategory } =
      formik.values;

    const activeCategory = useMemo(
      () =>
        categories.find(
          (cat) =>
            String(cat._id) === String(parentCategoryId) ||
            (!parentCategoryId && cat.name === parentCategory),
        ),
      [categories, parentCategoryId, parentCategory],
    );

    const children = activeCategory?.children || [];

    // Preserve edit values. Default first category only on create.
    useEffect(() => {
      if (!categories.length) return;

      if (isEdit) return;

      if (parentCategoryId || parentCategory) return;

      const first = categories[0];

      formik.setFieldValue("parentCategory", first.name, false);
      formik.setFieldValue("parentCategoryId", first._id, false);
    }, [
      categories,
      isEdit,
      parentCategoryId,
      parentCategory,
      formik.setFieldValue,
    ]);

    // Resolve existing category name to ID when editing old data.
    useEffect(() => {
      if (!isEdit || !categories.length) return;

      if (!parentCategoryId && activeCategory) {
        formik.setFieldValue("parentCategoryId", activeCategory._id, false);
      }

      if (activeCategory && !subCategoryId && subCategory) {
        const matchedSub = activeCategory.children?.find(
          (sub) => sub.name === subCategory,
        );

        if (matchedSub) {
          formik.setFieldValue("subCategoryId", matchedSub._id, false);
        }
      }
    }, [
      categories,
      isEdit,
      activeCategory,
      parentCategoryId,
      subCategoryId,
      subCategory,
      formik.setFieldValue,
    ]);

    const selectParent = (cat) => {
      if (String(parentCategoryId) === String(cat._id)) return;

      formik.setValues(
        {
          ...formik.values,
          parentCategory: cat.name,
          parentCategoryId: cat._id,
          subCategory: "",
          subCategoryId: "",
        },
        true,
      );
    };

    const selectSubcategory = (sub) => {
      formik.setValues(
        {
          ...formik.values,
          subCategory: sub.name,
          subCategoryId: sub._id,
        },
        true,
      );
    };

    return (
      <div className="w-full overflow-hidden rounded-2xl border border-[#F0DFE9] bg-white shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#F0DFE9] bg-gradient-to-r from-[#FFF6FA] to-[#F8F1FC] px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#913BA5] shadow-sm">
              <FolderTree size={18} />
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[#382B46]">
                Product Category
                <span className="ml-1 text-rose-500">*</span>
              </h3>
              <p className="text-[11px] text-[#85758D]">
                Choose a category and subcategory
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full border border-[#EAD7F2] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#813A9E]">
            {categories.length} Categories
          </span>
        </div>

        {/* Parent categories */}
        <div className="p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-xs font-bold text-[#55465F]">
              Select Parent Category
            </h4>
            <span className="text-[10px] text-[#96869D] sm:hidden">
              Swipe to explore
            </span>
          </div>

          <div
            className="
            flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2
            sm:grid sm:grid-cols-3 sm:overflow-visible
            md:grid-cols-5 lg:grid-cols-7
            scrollbar-hide
          "
          >
            {categories.map((cat) => {
              const isActive = String(activeCategory?._id) === String(cat._id);

              return (
                <motion.button
                  key={cat._id}
                  type="button"
                  onClick={() => selectParent(cat)}
                  whileTap={{ scale: 0.96 }}
                  aria-pressed={isActive}
                  className={`
                  relative flex min-h-[112px] w-[105px]
                  shrink-0 snap-start flex-col items-center
                  justify-center gap-2 rounded-xl border
                  px-2 py-3 text-center transition-colors
                  sm:w-full
                  ${
                    isActive
                      ? "border-[#913BA5] bg-[#F9F0FC] shadow-[0_4px_14px_rgba(145,59,165,0.12)]"
                      : "border-[#d3d2d3] bg-white hover:border-[#D9B5E6] hover:bg-[#FFFAFD]"
                  }
                `}
                >
                  {isActive && (
                    <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#913BA5] text-white">
                      <Check size={10} strokeWidth={3} />
                    </span>
                  )}

                  <CategoryImage item={cat} />

                  <span
                    className={`line-clamp-2 w-full text-[11px] font-semibold leading-4 ${
                      isActive ? "text-[#813A9E]" : "text-[#55465F]"
                    }`}
                  >
                    {cat.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Subcategories */}
          <AnimatePresence mode="wait">
            {children.length > 0 && (
              <motion.div
                key={activeCategory?._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-4 border-t border-[#F0DFE9] pt-4"
              >
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F4E8F9] text-[#913BA5]">
                    <ChevronRight size={15} />
                  </span>

                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-[#55465F]">
                      Select Subcategory
                    </h4>
                    <p className="truncate text-[11px] text-[#96869D]">
                      Under {activeCategory?.name}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                  {children.map((sub) => {
                    const isSelected =
                      String(subCategoryId) === String(sub._id) ||
                      (!subCategoryId && subCategory === sub.name);

                    return (
                      <motion.button
                        key={sub._id}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => selectSubcategory(sub)}
                        aria-pressed={isSelected}
                        className={`
                        flex min-w-0 items-center gap-2.5
                        rounded-xl border p-2 text-left
                        transition-colors
                        ${
                          isSelected
                            ? "border-[#913BA5] bg-[#F9F0FC]"
                            : "border-[#F0DFE9] bg-white hover:border-[#D9B5E6]"
                        }
                      `}
                      >
                        <CategoryImage item={sub} size="small" />

                        <span
                          className={`min-w-0 flex-1 break-words text-[11px] font-semibold ${
                            isSelected ? "text-[#813A9E]" : "text-[#55465F]"
                          }`}
                        >
                          {sub.name}
                        </span>

                        {isSelected && (
                          <Check
                            size={14}
                            className="shrink-0 text-[#913BA5]"
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {activeCategory && children.length === 0 && (
            <p className="mt-3 text-xs text-[#96869D]">
              No subcategories available for this category.
            </p>
          )}
        </div>

        {/* Selected path */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-[#F0DFE9] bg-[#FFFAFD] px-4 py-3 text-xs">
          <span className="mr-1 text-[#96869D]">Selected:</span>

          <span className="rounded-md bg-[#F2E5F8] px-2 py-1 font-semibold text-[#813A9E]">
            {activeCategory?.name || parentCategory || "Not selected"}
          </span>

          {subCategory && (
            <>
              <ChevronRight size={13} className="text-[#B49BBE]" />
              <span className="rounded-md bg-[#FCE8F2] px-2 py-1 font-semibold text-[#C83E86]">
                {subCategory}
              </span>
            </>
          )}
        </div>

        {formik.touched.parentCategoryId && formik.errors.parentCategoryId && (
          <p className="px-4 pb-3 text-xs text-rose-500">
            {formik.errors.parentCategoryId}
          </p>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="relative itemform_container z-[1000]">
        {/* INLINE ALERT */}
        <InlineConfirmAlert
          open={confirm.open}
          title={`Delete ${variantName}-${variantLabel} variant?`}
          message="All images, stock, SKU, and pricing data will be permanently deleted."
          onCancel={() =>
            setConfirm({ open: false, index: null, variantId: null })
          }
          onConfirm={() => {
            handleRemoveElectronicsVariant(confirm.index, confirm.variantId);
            setConfirm({ open: false, index: null, variantId: null });
          }}
        />

        <div
          className="close_form z-[1000]"
          onClick={() => {
            (setItemEditFormToggle(false), setItemFormToggle(false));
          }}
        >
          <IoMdClose />
        </div>
        <form
          onSubmit={handleFormSubmit}
          className="p-1 space-y-3 Item_form_container max-w-9xl "
        >
          {/* Title */}
          <div className="flex items-start gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
              <RxUpdate className="text-indigo-600" size={22} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Update Your{" "}
                <span className="text-green-700 border-b border-dashed">
                  {initialValues?.itemName?.charAt(0).toUpperCase() +
                    initialValues?.itemName?.slice(1, 50)}
                </span>{" "}
                Product
              </h2>
              <p className="text-sm text-gray-500">
                Modify product data, variants, and availability. Review changes
                before saving to avoid mistakes.
              </p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {/* PRODUCT TYPE BADGE */}
            <span
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
    text-xs font-semibold border shadow-sm ${meta.className}`}
              title="Product type cannot be changed"
            >
              <Icon size={14} className="opacity-80" />
              {meta.label}
            </span>

            {/* EXPLANATION */}
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <span className="w-1 h-1 rounded-full bg-gray-400" />
              <span>{meta.hint}</span>
            </div>
          </div>

          {/* category */}
          <div className="category flex time_group justify-between w-full mx:flex-col">
            <CategoryTree categories={categories} formik={formik} />
          </div>

          {formik.values.productType === "Clothing" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-8"
            >
              {/* TITLE */}
              <label className="block text-sm font-semibold text-gray-800 mb-1">
                Who is this product for? <span className="text-red-500">*</span>
              </label>

              {/* NOTE */}
              <p className="text-xs text-gray-500 mb-4">
                This helps customers find the right size faster.
              </p>

              {/* OPTIONS */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {GENDERS.map((g) => {
                  const isActive = formik.values.gender === g.value;

                  return (
                    <button
                      key={g.value}
                      type="button"
                      onClick={() => formik.setFieldValue("gender", g.value)}
                      className={`flex flex-col items-center justify-center gap-2
                        rounded-lg border px-3 py-4 text-sm font-medium relative
                        transition-all
                        ${
                          isActive
                            ? "border-green-600 bg-green-50 text-green-700"
                            : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                        }
                      `}
                    >
                      <img
                        src={g.img}
                        alt={g.label}
                        className="w-14 h-14 object-contain"
                        draggable={false}
                      />
                      {g.label}
                      {/* ACTIVE CHECK */}
                      <AnimatePresence>
                        {isActive && (
                          <motion.span
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                            }}
                            className="absolute top-2 right-2
                                       w-6 h-6 rounded-full
                                       bg-green-600 text-white
                                       flex items-center justify-center
                                       text-xs font-bold z-20"
                          >
                            ✓
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>

              {/* ERROR */}
              {formik.touched.gender && formik.errors.gender && (
                <p className="text-red-500 text-xs mt-2">
                  {formik.errors.gender}
                </p>
              )}
            </motion.div>
          )}

          {formik.values.productType === "Footwear" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-6"
            >
              {/* TITLE */}
              <label className="block text-sm font-semibold text-gray-800 mb-1">
                Who will wear these footwear?{" "}
                <span className="text-red-500">*</span>
              </label>

              {/* NOTE */}
              <p className="text-xs text-gray-500 mb-4">
                Used to show correct footwear sizes to customers.
              </p>

              {/* OPTIONS */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {GENDERS.map((g) => {
                  const isActive = formik.values.gender === g.value;

                  return (
                    <button
                      key={g.value}
                      type="button"
                      onClick={() => formik.setFieldValue("gender", g.value)}
                      className={`flex flex-col items-center justify-center gap-2
                        rounded-lg border px-3 py-4 text-sm font-medium relative
                        transition
                        ${
                          isActive
                            ? "border-green-600 bg-green-50 text-green-700"
                            : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                        }
                      `}
                    >
                      <img
                        src={g.img}
                        alt={g.label}
                        className="w-14 h-14 object-contain"
                        draggable={false}
                      />
                      {g.label}
                      {/* ACTIVE CHECK */}
                      <AnimatePresence>
                        {isActive && (
                          <motion.span
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                            }}
                            className="absolute top-2 right-2
                                       w-6 h-6 rounded-full
                                       bg-green-600 text-white
                                       flex items-center justify-center
                                       text-xs font-bold z-20"
                          >
                            ✓
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>

              {/* ERROR */}
              {formik.touched.gender && formik.errors.gender && (
                <p className="text-red-500 text-xs mt-2">
                  {formik.errors.gender}
                </p>
              )}
            </motion.div>
          )}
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
                    .join("/"),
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
              shop={shop}
            />
          )}
          {/* Grocery Section */}

          {formik.values.productType === "Grocery" && (
            <GroceryVariantsUpdate
              formik={formik}
              units={units}
              Id={Id}
              shop={shop}
            />
          )}
          {formik.values.productType === "Footwear" && (
            <FootwearFieldsUpdate formik={formik} Id={Id} shop={shop} />
          )}

          {/* Electronics */}
          {formik.values.productType === "Electronics" && (
            <ElectronicsFieldsUpdate
              formik={formik}
              Id={Id}
              confirm={confirm}
              setConfirm={setConfirm}
              shop={shop}
            />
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

          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                Product Visibility
              </h3>
              <p className="text-xs text-gray-500">
                Control whether customers can see and buy this product
              </p>
            </div>
          </div>
          {/* PRODUCT VISIBILITY TOGGLE */}
          <motion.div
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              formik.setFieldValue("showItem", !formik.values.showItem);
            }}
            className={`relative flex items-center justify-between px-4 py-3 rounded-sm border transition
    ${
      formik.values.showItem
        ? "bg-blue-50 border-blue-200 text-blue-700"
        : "bg-gray-50 border-gray-300 text-gray-500"
    } cursor-pointer`}
          >
            <div className="flex items-center gap-3">
              {formik.values.showItem ? (
                <Eye className="w-5 h-5" />
              ) : (
                <EyeOff className="w-5 h-5" />
              )}

              <div>
                <p className="font-semibold text-sm">
                  {formik.values.showItem
                    ? "Visible to Customers"
                    : "Hidden from Customers"}
                </p>
                <p className="text-xs opacity-70">
                  Seller controls visibility manually
                </p>
              </div>
            </div>

            <motion.div
              layout
              className={`w-12 h-6 rounded-full p-1 flex ${
                formik.values.showItem
                  ? "bg-blue-500 justify-end"
                  : "bg-gray-300"
              }`}
            >
              <motion.div className="w-4 h-4 bg-white rounded-full shadow" />
            </motion.div>
          </motion.div>
          <div className="actions flex justify-end place-items-center gap-4 w-full pb-15">
            {/* Save Button */}
            <button
              type="button"
              className={`mt-0 px-6 py-2  justify-end rounded bg-gray-600 text-white ${
                uploading
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-gray-700"
              }`}
              onClick={() => setItemEditFormToggle(false)}
            >
              Cancel
            </button>

            <button
              disabled={uploading}
              type="submit"
              className={`flex justify-center items-center gap-3 px-4 py-1 h-10 rounded-sm shadow-lg text-white transition 
                    ${
                      uploading
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-purple-700 hover:to-indigo-800"
                    }`}
            >
              {uploading ? (
                <>
                  <FaSpinner className="animate-spin text-white" />
                  Uploading...
                </>
              ) : (
                <>
                  Update <RxUpdate />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default UpdateItemForm;
