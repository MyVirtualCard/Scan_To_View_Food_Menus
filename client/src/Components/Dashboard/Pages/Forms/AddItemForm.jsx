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
import baby from "../../../../assets/ItemForm/baby.jpg";
import kids from "../../../../assets/ItemForm/kids.jpg";
import men from "../../../../assets/ItemForm/men.png";
import women from "../../../../assets/ItemForm/women.jpg";
import Unisex from "../../../../assets/ItemForm/unisex.png";
import {
  Shirt,
  Smartphone,
  Apple,
  Package,
  Footprints,
  Sparkles,
  Sparkle,
} from "lucide-react";
import { Eye, EyeOff, PackageX, PackageCheck } from "lucide-react";
import ElectricalVariants from "./ElectricalVariants";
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
  const isEditMode = location.pathname.includes("/edit");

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
      if (error.response?.status === 404) {
        toast.error("Item no longer exists");
        setSingleItemId(null);
        setSingleItemSlug(null);
        setItemEditFormToggle(false);
        return;
      }
    }
  };

  useEffect(() => {
    if (!isEditMode) return;
    HandleFetchItem();
  }, [isEditMode]);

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
  const [categories, setCategories] = useState([]);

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
  const imageValidation = {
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
                        url: Yup.string().url("Invalid image URL").required(),
                        public_id: Yup.string().nullable(),
                      })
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
                            value.startsWith("data:image/"))
                      )
                    )
                    .min(1, "At least one image is required!"),
                otherwise: (schema) => schema.strip(),
              }),
    productLabel: Yup.string()
      .oneOf([
        "none",
        "limited-time",
        "limited-stock",
        "new-arrival",
        "best-seller",
      ])
      .default("none"),
  };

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
              // 🔹 Basic fields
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
                .min(0, "Discount cannot be negative"),

              gst: Yup.number()
                .typeError("GST must be a number")
                .min(0, "GST cannot be negative")
                .max(100, "GST cannot exceed 100%")
                .required("GST is required!"),

              gstType: Yup.string()
                .oneOf(["exclusive", "inclusive"])
                .required("GST type is required!"),

              stock: Yup.number()
                .typeError("Stock must be a number")
                .min(0, "Stock cannot be negative")
                .required("Stock is required!"),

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
                        url: Yup.string().url("Invalid image URL").required(),
                        public_id: Yup.string().nullable(),
                      })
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
                            value.startsWith("data:image/"))
                      )
                    )
                    .min(1, "At least one image is required!"),
                otherwise: (schema) => schema.strip(),
              }),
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
              size: Yup.string().required("Size is required!"),

              colors: Yup.array()
                .of(
                  Yup.object().shape({
                    colorName: Yup.string().required("Color name is required!"),

                    colorCode: Yup.string().nullable(),

                    price: Yup.number()
                      .typeError("Price must be a number")
                      .positive("Price must be greater than 0")
                      .required("Price is required!"),

                    offerPrice: Yup.number()
                      .nullable()
                      .max(Yup.ref("price"), "Offer price cannot exceed price"),

                    stock: Yup.number()
                      .typeError("Stock must be a number")
                      .min(0, "Stock cannot be negative")
                      .required("Stock is required!"),

                    gst: Yup.number().min(0).max(100),

                    gstType: Yup.string()
                      .oneOf(["exclusive", "inclusive"])
                      .required(),

                    sku: Yup.string().required("SKU is required!"),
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
                        url: Yup.string().url("Invalid image URL").required(),
                        public_id: Yup.string().nullable(),
                      })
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
                            value.startsWith("data:image/"))
                      )
                    )
                    .min(1, "At least one image is required!"),
                otherwise: (schema) => schema.strip(),
              }),
                  })
                )
                .min(1, "At least one color is required!"),
            })
          )
          .min(1, "At least one size variant is required!"),
    }),

    sizes: Yup.array().when("productType", {
      is: "Clothing",
      then: (schema) =>
        schema
          .of(
            Yup.object().shape({
              size: Yup.string().required("Size is required"),

              price: Yup.number()
                .typeError("Price must be a number")
                .positive("Price must be greater than 0")
                .required("Price is required"),

              offerPrice: Yup.number()
                .nullable()
                .max(Yup.ref("price"), "Offer price cannot exceed price"),

              stock: Yup.number()
                .transform((val, orig) => (orig === "" ? 0 : val))
                .typeError("Stock must be a number")
                .min(1, "Stock cannot be zero or negative!")
                .required("Stock is required"),

              sku: Yup.string().required("SKU is required"),

              discount: Yup.number().nullable(),

              ...imageValidation,
            })
          )
          .min(1, "At least one size is required"),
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
  });

  // Create
  const formik = useFormik({
    initialValues: {
      categoryName: selectedCategory?.categoryName || "",
      shopUsername: shop[0]?.shopUsername || "",
      parentCategory: "",
      subCategory: "",
      productType: "", // default
      // Common
      itemName: "",
      description: "",
      // 🔹 Product Codes
      sku: "",
      barcode: "",
      hsnCode: "",
      // 🔹 SEO / Meta
      metaTitle: "",
      metaDescription: "",
      metaKeywords: "",
      tags: "",
      showItem: true,

      gender: "",

      // Clothing
      sizes: [
        {
          size: "S",
          brand: "",
          selected: false,
          price: 0,
          offerPrice: 0,
          discount: 0,
          stock: 0,
          gst: 0,
          gstType: "exclusive",
          // 🔹 Codes
          sku: "",
          barcode: "",
          productLabel: "none",

          // 🔹 Image handling (NEW)
          ImageType: "Upload_Image", // Upload_Image | Paste_Link | Both

          // ✅ Multiple pasted URLs
          ImageAddress: [
            // "https://example.com/front.jpg"
          ],

          // ✅ Multiple uploaded images
          images: [
            // { url: "", public_id: "" }
          ],

          outOfStock: false,
        },
      ],
      groceryVariants: [
        {
          // 🔹 Variant identity
          label: "1Kg",
          qty: "",
          unit: "Kg",

          // 🔹 Pricing
          price: "",
          offerPrice: "",
          discount: 0,
          gst: 0,
          gstType: "exclusive",
          stock: "",

          // 🔹 Codes
          sku: "",
          skuMode: "auto",
          barcode: "",
          productLabel: "",

          // 🔹 Image handling (NEW)
          ImageType: "Upload_Image", // Upload_Image | Paste_Link | Both

          // ✅ Multiple pasted URLs
          ImageAddress: [
            // "https://example.com/front.jpg"
          ],

          // ✅ Multiple uploaded images
          images: [
            // { url: "", public_id: "" }
          ],

          outOfStock: false,
        },
      ],

      footwearVariants: [
        {
          size: "",
          colors: [
            {
              colorName: "",
              colorCode: "",
              price: "",
              offerPrice: "",
              discount: 0,
              stock: "",
              gst: 0,
              gstType: "exclusive",

              sku: "",
              barcode: "",
              productLabel: "none",
              // 🔹 Image handling (NEW)
              ImageType: "Upload_Image", // Upload_Image | Paste_Link | Both

              // ✅ Multiple pasted URLs
              ImageAddress: [
                // "https://example.com/front.jpg"
              ],
              images: [], // uploaded images only

              outOfStock: false,
            },
          ],
        },
      ],

electronicsVariants: [
  {
    brand: "",
    model: "",
        colorName: "",
    colorCode: "#000000",
    warranty: "No Warranty",

    features: [],

    price: "",
    offerPrice: "",
    discount: 0,

    gst: 0,
    gstType: "exclusive",

    stock: 0,
    outOfStock: false,

    sku: "",
    barcode: "",
    showItem: true,

    ImageType: "Upload_Image",
    ImageAddress: [],
    images: [],
    _tempImageUrl: "",
      // UI
  productLabel: "none",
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
    enableReinitialize: true,
    validationSchema: validationSchema,

    onSubmit: async (values, { resetForm }) => {
      const skus = formik.values.groceryVariants.map((v) => v.sku);
      const duplicates = skus.filter((sku, i) => skus.indexOf(sku) !== i);

      if (duplicates.length) {
        toast.error("Duplicate SKUs detected. Each variant must be unique.");
        return;
      }
      let payload = {
        itemName: values.itemName,
        gender: values.gender,
        description: values.description,
        productType: values.productType,
        shopUsername: shop[0]?.shopUsername,
        parentCategory: values.parentCategory,
        subCategory: values.subCategory,
        // 🔹 New fields
        hsnCode: values.hsnCode,
        metaTitle: values.metaTitle,
        metaDescription: values.metaDescription,
        metaKeywords: values.metaKeywords
          ? values.metaKeywords.split(",").map((kw) => kw.trim())
          : [],
        tags: values.tags ? values.tags.split(",").map((t) => t.trim()) : [],
        showItem: values.showItem,
      };
      if (
        values.productType === "Electronics" &&
        values.electronicsVariants.filter((v) => v.brand && v.model && v.price)
          .length === 0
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
                // 🔹 Codes
                sku: s.sku || null,
                barcode: s.barcode || null,
                productLabel: s.productLabel || "none",

                // 🔹 Image handling (CRITICAL)
                ImageType: s.ImageType || "Upload_Image",

                // ✅ multiple pasted image URLs
                ImageAddress: Array.isArray(s.ImageAddress)
                  ? s.ImageAddress.filter(Boolean)
                  : [],

                // ✅ multiple uploaded images
                images: Array.isArray(s.images)
                  ? s.images.map((img) => ({
                      url: img.url,
                      public_id: img.public_id,
                    }))
                  : [],

                outOfStock: s.outOfStock,
              })),
          };

          break;
        case "Grocery":
          payload.grocery = {
            variants: values.groceryVariants.map((v) => ({
              // 🔹 Identity
              label: v.label?.trim(),
              qty: Number(v.qty),
              unit: v.unit,

              // 🔹 Pricing
              price: Number(v.price),
              offerPrice: v.offerPrice ? Number(v.offerPrice) : null,
              discount:
                v.price &&
                v.offerPrice &&
                Number(v.offerPrice) < Number(v.price)
                  ? Math.round(
                      ((Number(v.price) - Number(v.offerPrice)) /
                        Number(v.price)) *
                        100
                    )
                  : Number(v.discount) || 0,

              gst: v.gst ? Number(v.gst) : 0,
              gstType: v.gstType || "exclusive",
              stock: v.stock ? Number(v.stock) : 0,

              // 🔹 Codes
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

              outOfStock: v.outOfStock,
            })),
          };
          break;

        case "Footwear":
          payload.footwear = {
            variants: values.footwearVariants.map((sizeBlock) => ({
              size: sizeBlock.size,
              colors: sizeBlock.colors.filter((c) => ({
                colorName: c.colorName,
                colorCode: c.colorCode || "",
                price: Number(c.price),
                offerPrice: c.offerPrice ? Number(c.offerPrice) : null,
                discount:
                  c.offerPrice && c.price
                    ? Math.round(((c.price - c.offerPrice) / c.price) * 100)
                    : 0,
                stock: Number(c.stock),
                gst: Number(c.gst) || 0,
                gstType: c.gstType,
                sku: c.sku,
                barcode: c.barcode || null,
                productLabel: c.productLabel || "none",
                // 🔹 Image handling (CRITICAL)
                ImageType: c.ImageType || "Upload_Image",

                // ✅ multiple pasted image URLs
                ImageAddress: Array.isArray(c.ImageAddress)
                  ? c.ImageAddress.filter(Boolean)
                  : [],
                images: c.images.map((img) => ({
                  url: img.url,
                  public_id: img.public_id,
                })),

                outOfStock: c.outOfStock,
              })),
            })),
          };
          break;

        // ---- PAYLOAD BUILD ----
        case "Electronics":
          payload.electronics = {
            variants: values.electronicsVariants
              .filter((v) => v.brand && v.model && v.price)
              .map((v) => ({
                brand: v.brand,
                model: v.model,
                warranty: v.warranty || "",
                colorName: v.colorName || "",
                colorCode:v.colorCode,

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

                
                
              // 🔹 Codes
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

              outOfStock: v.outOfStock,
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
        setTimeout(() => setItemFormToggle(false), 300);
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
  const generateSku = (itemName) => {
    const base = (itemName || "ITEM")
      .slice(0, 3)
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");

    const shortId = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `${base}-${shortId}`;
  };

  const buildMeta = ({ itemName, category, shopName }) => ({
    metaTitle: `${itemName} | ${category} | ${shopName}`,
    metaDescription: `Buy ${itemName} from our ${category} collection at ${shopName}. Best prices and quality guaranteed.`,
    metaKeywords: [itemName, category, shopName]
      .filter(Boolean)
      .map((v) => v.toLowerCase())
      .join(", "),
    tags: [itemName, category].filter(Boolean).join(", "),
  });

  useEffect(() => {
    const itemName = formik.values.itemName || "";
    const category = formik.values.productType || "Other";
    const shopName = shop[0]?.shopName || "";

    const updates = {};

    // 🔹 SKU (only once unless manually edited)
    if (!manualEdit.sku && !formik.values.sku) {
      updates.sku = generateSku(itemName);
    }

    // 🔹 Meta & SEO
    if (
      !manualEdit.metaTitle ||
      !manualEdit.metaDescription ||
      !manualEdit.metaKeywords ||
      !manualEdit.tags
    ) {
      const meta = buildMeta({ itemName, category, shopName });

      if (!manualEdit.metaTitle) updates.metaTitle = meta.metaTitle;
      if (!manualEdit.metaDescription)
        updates.metaDescription = meta.metaDescription;
      if (!manualEdit.metaKeywords) updates.metaKeywords = meta.metaKeywords;
      if (!manualEdit.tags) updates.tags = meta.tags;
    }

    // 🔹 Apply once
    if (Object.keys(updates).length > 0) {
      formik.setValues({
        ...formik.values,
        ...updates,
      });
    }
  }, [formik.values.itemName, formik.values.productType, shop]);
  useEffect(() => {
    if (formik.values.sku && !manualEdit.sku) {
      setManualEdit((prev) => ({ ...prev, sku: true }));
    }
  }, []);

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
  const productTypeConfig = {
    Clothing: {
      icon: Shirt,
      title: "Fashion Product Setup",
      subtitle: "Style it, size it, sell it 👕",
      gradient: "from-pink-50 to-rose-100",
      iconBg: "bg-rose-600",
    },
    Footwear: {
      icon: Footprints,
      title: "Footwear Product Setup",
      subtitle: "Sizes, colors & comfort that sell 👟",
      gradient: "from-amber-50 to-orange-100",
      iconBg: "bg-orange-600",
    },
    Electronics: {
      icon: Smartphone,
      title: "Electronics Product Setup",
      subtitle: "Specs, warranty & power packed ⚡",
      gradient: "from-blue-50 to-indigo-100",
      iconBg: "bg-indigo-600",
    },
    Grocery: {
      icon: Apple,
      title: "Grocery Product Setup",
      subtitle: "Fresh items with smart pricing 🥗",
      gradient: "from-green-50 to-emerald-100",
      iconBg: "bg-emerald-600",
    },
    default: {
      icon: Package,
      title: "Product Configuration",
      subtitle: "Add the right details to boost sales 🚀",
      gradient: "from-gray-50 to-slate-100",
      iconBg: "bg-gray-600",
    },
  };
  const PRODUCT_FORM_TITLE = {
    Clothing: "Create Fashion Product",
    Electronics: "Create Electronics Product",
    Grocery: "Create Fresh Grocery Product",
    Footwear: "Create  Footwear Product 👟",
    default: "Create New Product",
  };
  const PRODUCT_FORM_SUBTITLE = {
    Clothing: "Design styles, sizes & materials customers love",
    Footwear: "Define sizes, comfort & sole details for perfect fit",
    Electronics: "Add specs, warranty & performance details",
    Grocery: "Fresh items with smart pricing & stock control",
    default: "Fill in accurate details to create a high-converting product",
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
              className="p-1 space-y-3 Item_form_container max-w-9xl "
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={formik.values.productType || "default"}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.25 }}
                  className="mb-4"
                >
                  <h2 className="text-xl md:text-2xl font-semibold bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent flex items-center gap-2">
                    {PRODUCT_FORM_TITLE[formik.values.productType] ||
                      PRODUCT_FORM_TITLE.default}
                    <Sparkles size={18} className="text-violet-500" />
                  </h2>

                  {/* Sub-line (optional but recommended) */}
                  <p className="text-xs md:text-sm text-gray-500 mt-1">
                    {PRODUCT_FORM_SUBTITLE[formik.values.productType] ||
                      PRODUCT_FORM_SUBTITLE.default}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Product Type */}
              <ProductTypeSelector formik={formik} />

              {formik.values.productType && (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={formik.values.productType}
                      initial={{ opacity: 0, y: -24, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 24, scale: 0.98 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className={`
      mb-1 py-5 rounded-xl border border-gray-200
      bg-gradient-to-r
      ${
        (
          productTypeConfig[formik.values.productType] ||
          productTypeConfig.default
        ).gradient
      }
      shadow-sm backdrop-blur-md
    `}
                    >
                      {(() => {
                        const config =
                          productTypeConfig[formik.values.productType] ||
                          productTypeConfig.default;

                        const Icon = config.icon;

                        return (
                          <div className="flex items-center gap-4">
                            {/* Icon */}
                            <motion.div
                              initial={{ rotate: -10, scale: 0.8 }}
                              animate={{ rotate: 0, scale: 1 }}
                              transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 12,
                              }}
                              className={`
              p-3 rounded-full text-white shadow-lg
              ${config.iconBg}
            `}
                            >
                              <Icon size={26} />
                            </motion.div>

                            {/* Text */}
                            <div className="flex flex-col">
                              <h3 className="text-xl font-bold text-gray-900 leading-tight">
                                {config.title}
                              </h3>
                              <p className="text-sm text-gray-700 mt-0.5">
                                {config.subtitle}
                              </p>
                            </div>
                          </div>
                        );
                      })()}
                    </motion.div>
                  </AnimatePresence>

                  {/* ================= CATEGORY SELECTION ================= */}
                  
                  <div className="mt-0   p-0 space-y-1">
                    {/* Section Header */}
                    <div className=" pb-1">
                      <h3 className="text-md font-semibold text-gray-500">
                        Product Category
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Choose where this product should appear in your store
                      </p>
                    </div>

                    {/* Category Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* ===== Parent Category ===== */}
                      {categories?.length > 0 && (
                        <div className="form_group">
                          <label
                            htmlFor="parentCategory"
                            className="block text-sm font-medium text-gray-700 mb-1"
                          >
                            Main Category{" "}
                            <span className="text-red-500">*</span>
                          </label>

                          <select
                            name="parentCategory"
                            id="parentCategory"
                            value={formik.values.parentCategory}
                            onChange={(e) => {
                              formik.handleChange(e);
                              // reset sub-category when parent changes
                              formik.setFieldValue("subCategory", "");
                            }}
                            className={`w-full rounded-md border px-3 py-2 text-sm outline-none transition
            ${
              formik.touched.parentCategory && formik.errors.parentCategory
                ? "border-red-400 focus:ring-2 focus:ring-red-200"
                : "border-gray-300 focus:ring-2 focus:ring-blue-200"
            }`}
                          >
                            <option value="">Select a product category</option>
                            {categories.map((cat, index) => (
                              <option key={index} value={cat.parentCategory}>
                                {cat.parentCategory}
                              </option>
                            ))}
                          </select>

                          <p className="text-xs text-gray-500 mt-1 flex gap-1">
                            Example:{" "}
                            {categories.slice(0, 5).map((cat, index) => (
                              <option key={index} value={cat.parentCategory}>
                                {cat.parentCategory} ,
                              </option>
                            ))}
                          </p>

                          {formik.touched.parentCategory &&
                            formik.errors.parentCategory && (
                              <p className="text-xs text-red-500 mt-1">
                                {formik.errors.parentCategory}
                              </p>
                            )}
                        </div>
                      )}

                      {/* ===== Sub Category ===== */}
                      {formik.values.parentCategory &&
                        categories?.find(
                          (cat) =>
                            cat.parentCategory === formik.values.parentCategory
                        )?.children?.length > 0 && (
                          <div className="form_group animate-fadeIn">
                            <label
                              htmlFor="subCategory"
                              className="block text-sm font-medium text-gray-700 mb-1"
                            >
                              Sub-Category{" "}
                              <span className="text-gray-400">(Optional)</span>
                            </label>

                            <select
                              name="subCategory"
                              id="subCategory"
                              value={formik.values.subCategory}
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              className={`w-full rounded-md border px-3 py-2 text-sm outline-none transition
              ${
                formik.touched.subCategory && formik.errors.subCategory
                  ? "border-red-400 focus:ring-2 focus:ring-red-200"
                  : "border-gray-300 focus:ring-2 focus:ring-blue-200"
              }`}
                            >
                              <option value="">Select a sub-category</option>
                              {categories
                                .find(
                                  (cat) =>
                                    cat.parentCategory ===
                                    formik.values.parentCategory
                                )
                                ?.children.map((sub, index) => (
                                  <option key={index} value={sub}>
                                    {sub}
                                  </option>
                                ))}
                            </select>

                            <p className="text-xs text-gray-500 mt-1">
                              Helps customers find your product faster
                            </p>

                            {formik.touched.subCategory &&
                              formik.errors.subCategory && (
                                <p className="text-xs text-red-500 mt-1">
                                  {formik.errors.subCategory}
                                </p>
                              )}
                          </div>
                        )}
                    </div>
                  </div>
                  {formik.values.productType === "Clothing" && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="mt-8"
                    >
                      {/* LABEL */}
                      <label className="block text-gray-800 font-semibold mb-2 text-sm sm:text-base">
                        Clothing Category{" "}
                        <span className="text-red-600">*</span>
                      </label>

                      {/* NOTE */}
                      <p className="text-xs sm:text-sm text-gray-500 mb-5 leading-snug">
                        Choose who this product is designed for. This affects
                        size suggestions and product discovery.
                      </p>

                      {/* GRID */}
                      <motion.div
                        layout
                        className="grid grid-cols-2 sm:grid-cols-4 gap-4"
                      >
                        {CLOTHING_GENDERS.map((g, i) => {
                          const isActive = formik.values.gender === g.value;

                          return (
                            <motion.button
                              key={g.value}
                              layout
                              type="button"
                              whileTap={{ scale: 0.96 }}
                              whileHover={{ scale: 1.03 }}
                              onClick={() =>
                                formik.setFieldValue("gender", g.value)
                              }
                              className={`
              relative overflow-hidden
              rounded-xl border bg-white
              px-3 py-4
              flex flex-col items-center justify-center gap-3
              transition-all duration-200
              ${
                isActive
                  ? "border-green-600 shadow-lg"
                  : "border-gray-300 hover:border-indigo-300"
              }
            `}
                            >
                              {/* ACTIVE GLOW BORDER */}
                              {isActive && (
                                <motion.div
                                  layoutId="activeGenderGlow"
                                  className="absolute inset-0 rounded-xl ring-2 ring-green-400"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  transition={{ duration: 0.25 }}
                                />
                              )}

                              {/* IMAGE */}
                              <img
                                src={g.img}
                                alt={g.label}
                                className="w-16 sm:w-20 h-16 sm:h-20 object-contain z-10"
                                draggable={false}
                              />

                              {/* LABEL */}
                              <span
                                className={`z-10 text-sm sm:text-base font-semibold transition-colors
                ${isActive ? "text-green-700" : "text-gray-800"}
              `}
                              >
                                {g.label}
                              </span>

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
                            </motion.button>
                          );
                        })}
                      </motion.div>

                      {/* ERROR */}
                      {formik.touched?.gender && formik.errors?.gender && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-sm mt-3"
                        >
                          {formik.errors.gender}
                        </motion.p>
                      )}

                      {/* MOBILE TIP */}
                      <div className="mt-4 rounded-md bg-green-50 border border-green-200 p-3 text-xs sm:text-sm text-green-800">
                        👆 Tap once to select. The selected category stays
                        highlighted.
                      </div>
                    </motion.div>
                  )}
                  {formik.values.productType === "Footwear" && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="mt-2"
                    >
                      {/* LABEL */}
                      <label className="block text-gray-800 font-semibold mb-2 text-sm sm:text-base">
                        Footwear Audience{" "}
                        <span className="text-red-600">*</span>
                      </label>

                      {/* NOTE */}
                      <p className="text-xs sm:text-sm text-gray-500 mb-5 leading-snug">
                        Select the target audience for this footwear. This
                        determines available size ranges and helps customers
                        filter correctly.
                      </p>

                      {/* GRID */}
                      <motion.div
                        layout
                        className="grid grid-cols-2 sm:grid-cols-4 gap-4"
                      >
                        {FOOTWEAR_GENDERS.map((g, i) => {
                          const isActive = formik.values.gender === g.value;

                          return (
                            <motion.button
                              key={g.value}
                              layout
                              type="button"
                              whileTap={{ scale: 0.96 }}
                              whileHover={{ scale: 1.03 }}
                              onClick={() =>
                                formik.setFieldValue("gender", g.value)
                              }
                              className={`
              relative overflow-hidden
              rounded-xl border bg-white
              px-3 py-4
              flex flex-col items-center justify-center gap-3
              transition-all duration-200
              ${
                isActive
                  ? "border-green-600 shadow-lg"
                  : "border-gray-300 hover:border-indigo-300"
              }
            `}
                            >
                              {/* ACTIVE GLOW BORDER */}
                              {isActive && (
                                <motion.div
                                  layoutId="activeGenderGlow"
                                  className="absolute inset-0 rounded-xl ring-2 ring-green-400"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  transition={{ duration: 0.25 }}
                                />
                              )}

                              {/* IMAGE */}
                              <img
                                src={g.img}
                                alt={g.label}
                                className="w-16 sm:w-20 h-16 sm:h-20 object-contain z-10"
                                draggable={false}
                              />

                              {/* LABEL */}
                              <span
                                className={`z-10 text-sm sm:text-base font-semibold transition-colors
                ${isActive ? "text-green-700" : "text-gray-800"}
              `}
                              >
                                {g.label}
                              </span>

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
                            </motion.button>
                          );
                        })}
                      </motion.div>

                      {/* ERROR */}
                      {formik.touched?.gender && formik.errors?.gender && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-sm mt-3"
                        >
                          {formik.errors.gender}
                        </motion.p>
                      )}

                      {/* MOBILE TIP */}
                      <div className="mt-4 rounded-md bg-green-50 border border-green-200 p-3 text-xs sm:text-sm text-green-800">
                        👟 Tap to select the audience. This cannot be mixed per
                        product.
                      </div>
                    </motion.div>
                  )}

                  {/* productName */}
                  <div className="form_group relative mb-4">
                    <label className="text-gray-500 text-1xl font-medium">
                      Product Name{" "}
                      <small className="text-red-700 text-md">*</small>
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
                        <span className="text-gray-700 font-semibold">
                          Slug :{" "}
                        </span>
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
                    <ElectronicsVariants formik={formik} />
                  )}

                  {formik.values.productType === "Footwear" && (
                    <FootwearFields formik={formik} />
                  )}

                  {/* ===== Product Codes & SEO Details ===== */}
                  <div className="mt-0 bg-white rounded-xl border border-gray-200 shadow-sm p-0 space-y-8">
                    {/* ===== Section Header ===== */}
                    <div className="border-b border-gray-200 pb-0">
                      <h3 className="text-lg font-semibold text-gray-800">
                        Product Codes & SEO Details
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Identification codes and search engine optimization
                        information
                      </p>
                    </div>

                    {/* ===== Product Identification ===== */}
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
          focus:ring-1 focus:ring-green-300 focus:border-green-400 outline-none"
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
                            Barcode{" "}
                            <span className="text-xs text-gray-400">
                              (Optional)
                            </span>
                          </label>
                          <input
                            type="text"
                            name="barcode"
                            placeholder="Optional"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
          focus:ring-1 focus:ring-green-300 focus:border-green-400 outline-none"
                            {...formik.getFieldProps("barcode")}
                          />
                          {formik.touched.barcode && formik.errors.barcode && (
                            <p className="text-xs text-red-500 mt-1">
                              {formik.errors.barcode}
                            </p>
                          )}
                        </div>

                        {/* HSN */}
                        <div className="form_group">
                          <label className="block text-sm font-medium text-gray-600 mb-1">
                            HSN Code{" "}
                            <span className="text-xs text-gray-400">
                              (Tax classification)
                            </span>
                          </label>
                          <input
                            type="text"
                            name="hsnCode"
                            placeholder="e.g. 6404"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
          focus:ring-1 focus:ring-green-300 focus:border-green-400 outline-none"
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
          focus:ring-1 focus:ring-green-300 focus:border-green-400 outline-none"
                            {...formik.getFieldProps("metaTitle")}
                          />
                          {formik.touched.metaTitle &&
                            formik.errors.metaTitle && (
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
                            placeholder="shoe, sneakers, sports"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
          focus:ring-1 focus:ring-green-300 focus:border-green-400 outline-none"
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
                            placeholder="SEO friendly description (150–160 chars)"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
          focus:ring-1 focus:ring-green-300 focus:border-green-400 outline-none"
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
                            placeholder="men, sports, casual"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
          focus:ring-1 focus:ring-green-300 focus:border-green-400 outline-none"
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
                </>
              )}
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
