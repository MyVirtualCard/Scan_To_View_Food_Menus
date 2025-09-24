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
import { ItemGenerate, UpdateItemGenerate } from "./GenerateDescription";
import { AutoImage, UpdateAutoImage } from "./AutoImage";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import ProductDescriptionEditor from "./ProductDescriptionEditor";
import { motion, AnimatePresence } from "framer-motion";
import UpdateItemForm from "./UpdateItemForm";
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
}) => {
  let { backendUrl, setReload, setItems, shop } = useContext(AppContext);
  let [data, setData] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const HandleFetchItem = async () => {
    if (!SingleItemId) return;

    const toastId = toast.loading("Fetching...");
    try {
      const res = await axios.get(
        `${backendUrl}/api/item/slug/${SingleItemId}`,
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

  const units = ["Kg", "Gram", "Litre", "Ml", "Piece", "Pack"];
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
          console.log(res);
          if (res.data?.success) {
            setCategories(res.data?.allCategories);
            console.log(res.data);
          } else {
            setCategories([]);
          }
        })
        .catch((error) => {
          toast.dismiss(toastId);
          console.error(error);
        });
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error);
    }
  };
  useEffect(() => {
    // HandleFetchCategoryNames();
  }, []);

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

  const [sizes, setSizes] = useState([
    { size: "S", selected: false, price: "", discount: "" },
    { size: "M", selected: false, price: "", discount: "" },
    { size: "L", selected: false, price: "", discount: "" },
    { size: "XL", selected: false, price: "", discount: "" },
    { size: "2XL", selected: false, price: "", discount: "" },
    { size: "3XL", selected: false, price: "", discount: "" },
  ]);
  const validationSchema = Yup.object().shape({
    itemName: Yup.string().required("Item name is required!"),
    description: Yup.string().required("Description is required!"),
    parentCategory: Yup.string()
      .required("Please select a product category!")
      .notOneOf([""], "Please select a valid product category!"),

    productType: Yup.string().required("Product type is required!"),

    // Grocery
    // In your Yup validation schema
    unit: Yup.string().when("productType", {
      is: "Grocery",
      then: (schema) =>
        schema.required("Unit type is required (Kg, Gram, Litre, Pack, etc.)"),
    }),

    qty: Yup.number().when("productType", {
      is: "Grocery",
      then: (schema) =>
        schema
          .typeError("Quantity must be a number")
          .min(1, "Quantity must be at least 1")
          .required("Quantity per package is required"),
    }),

    stock: Yup.number()
      .transform((value, originalValue) =>
        String(originalValue).trim() === "" ? undefined : value
      )
      .when("productType", {
        is: "Grocery",
        then: (schema) =>
          schema
            .typeError("Stock must be a number")
            .min(0, "Stock cannot be negative")
            .required("Stock is required")
            .test(
              "not-empty",
              "Stock is required",
              (value) => value !== undefined && value !== null
            ),
        otherwise: (schema) => schema.notRequired(),
      }),

    price: Yup.number().when("productType", {
      is: "Grocery",
      then: (schema) =>
        schema
          .typeError("Price must be a number")
          .positive("Price must be greater than 0")
          .required("Price is required"),
    }),

    offerPrice: Yup.number()
      .nullable()
      .when(["productType", "price"], {
        is: (productType, price) => productType === "Grocery" && !!price,
        then: (schema) =>
          schema
            .typeError("Offer Price must be a number")
            .max(Yup.ref("price"), "Offer Price cannot exceed MRP"),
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

  // Create
  // const formik = useFormik({
  //   initialValues: {
  //     categoryName: selectedCategory?.categoryName || "",
  //     shopUsername: shop[0]?.shopUsername || "",
  //     parentCategory: "",
  //     subCategory: "",
  //     productType: "Grocery", // default
  //     productLabel: "",
  //     // Common
  //     itemName: "",
  //     description: "",
  //     showItem: true,
  //     outOfStock: false,

  //     ImageType: "Upload_Image",
  //     ImageAddress: "",
  //     IconLink: "",
  //     image: { url: "", public_id: "" },

  //     // Clothing
  //     sizes: [
  //       {
  //         size: "S",
  //         selected: false,
  //         price: "",
  //         offerPrice: "",
  //         discount: 0,
  //         stock: 0,
  //       },
  //       {
  //         size: "M",
  //         selected: false,
  //         price: "",
  //         offerPrice: "",
  //         discount: 0,
  //         stock: 0,
  //       },
  //       {
  //         size: "L",
  //         selected: false,
  //         price: "",
  //         offerPrice: "",
  //         discount: 0,
  //         stock: 0,
  //       },
  //       {
  //         size: "XL",
  //         selected: false,
  //         price: "",
  //         offerPrice: "",
  //         discount: 0,
  //         stock: 0,
  //       },
  //       {
  //         size: "2XL",
  //         selected: false,
  //         price: "",
  //         offerPrice: "",
  //         discount: 0,
  //         stock: 0,
  //       },
  //       {
  //         size: "3XL",
  //         selected: false,
  //         price: "",
  //         offerPrice: "",
  //         discount: 0,
  //         stock: 0,
  //       },
  //     ],

  //     // Grocery
  //     unit: "Kg",
  //     packOf: 1,
  //     qty: 1,
  //     price: "",
  //     offerPrice: "",
  //     discount: 0,
  //     stock: "",
  //     expiryDate: "",
  //     manufactureDate: "",
  //     organic: false,

  //     // Electronics
  //     brand: "",
  //     model: "",
  //     warranty: "",
  //     color: "",
  //     features: "",
  //     qtyElectronics: 1,
  //     priceElectronics: "",
  //     offerPriceElectronics: "",
  //     discountElectronics: 0,
  //     stockElectronics: "",

  //     // Furniture
  //     material: "",
  //     dimensions: "",
  //     weightCapacity: "",
  //     furnitureColor: "",
  //     qtyFurniture: 1,
  //     priceFurniture: "",
  //     offerPriceFurniture: "",
  //     discountFurniture: 0,
  //     stockFurniture: "",
  //   },

  //   validationSchema: validationSchema,

  //   onSubmit: async (values, { resetForm }) => {
  //     let payload = {
  //       itemName: values.itemName,
  //       description: values.description,
  //       productType: values.productType,
  //       shopUsername: shop[0]?.shopUsername,
  //       parentCategory: values.parentCategory,
  //       subCategory: values.subCategory,
  //       showItem: values.showItem,
  //       image: values.image,
  //       ImageType: values.ImageType,
  //       ImageAddress: values.ImageAddress,
  //       IconLink: values.IconLink,
  //       productLabel: values.productLabel,
  //     };

  //     // ✅ Build type-specific data
  //     switch (values.productType) {
  //       case "Clothing":
  //         payload.clothing = {
  //           sizes: values.sizes
  //             .filter((s) => s.selected && s.price) // only valid sizes
  //             .map((s) => ({
  //               size: s.size,
  //               price: Number(s.price),
  //               offerPrice: s.offerPrice ? Number(s.offerPrice) : null,
  //               discount: s.discount ? Number(s.discount) : 0,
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
  //           unit: values.unit, // e.g. "kg", "litre"
  //           packOf: values.packOf,
  //           qty: values.qty ? Number(values.qty) : 0,
  //           price: values.price ? Number(values.price) : 0,
  //           offerPrice: values.offerPrice ? Number(values.offerPrice) : null,
  //           discount: values.discount ? Number(values.discount) : 0,
  //           stock: values.stock ? Number(values.stock) : 0,
  //           expiryDate: values.expiryDate || null,
  //           manufactureDate: values.manufactureDate || null,
  //           organic: values.organic || false,
  //           finalPrice: values.offerPrice
  //             ? Number(values.offerPrice)
  //             : values.price
  //             ? Number(values.price) -
  //               (Number(values.price) * (values.discount || 0)) / 100
  //             : 0,
  //         };
  //         break;

  //       case "Electronics":
  //         payload.electronics = {
  //           brand: values.brand,
  //           model: values.model,
  //           warranty: values.warranty,
  //           color: values.color,
  //           features: values.features,
  //           qty: values.qtyElectronics ? Number(values.qtyElectronics) : 0,
  //           price: values.priceElectronics
  //             ? Number(values.priceElectronics)
  //             : 0,
  //           offerPrice: values.offerPriceElectronics
  //             ? Number(values.offerPriceElectronics)
  //             : null,
  //           discount: values.discountElectronics
  //             ? Number(values.discountElectronics)
  //             : 0,
  //           stock: values.stockElectronics
  //             ? Number(values.stockElectronics)
  //             : 0,
  //           finalPrice: values.offerPriceElectronics
  //             ? Number(values.offerPriceElectronics)
  //             : values.priceElectronics
  //             ? Number(values.priceElectronics) -
  //               (Number(values.priceElectronics) *
  //                 (values.discountElectronics || 0)) /
  //                 100
  //             : 0,
  //         };
  //         break;

  //       case "Furniture":
  //         payload.furniture = {
  //           material: values.material,
  //           dimensions: values.dimensions,
  //           weightCapacity: values.weightCapacity || "",
  //           color: values.furnitureColor,
  //           qty: values.qtyFurniture ? Number(values.qtyFurniture) : 0,
  //           price: values.priceFurniture ? Number(values.priceFurniture) : 0,
  //           offerPrice: values.offerPriceFurniture
  //             ? Number(values.offerPriceFurniture)
  //             : null,
  //           discount: values.discountFurniture
  //             ? Number(values.discountFurniture)
  //             : 0,
  //           stock: values.stockFurniture ? Number(values.stockFurniture) : 0,
  //           finalPrice: values.offerPriceFurniture
  //             ? Number(values.offerPriceFurniture)
  //             : values.priceFurniture
  //             ? Number(values.priceFurniture) -
  //               (Number(values.priceFurniture) *
  //                 (values.discountFurniture || 0)) /
  //                 100
  //             : 0,
  //         };
  //         break;

  //       default:
  //         // "Other"
  //         payload.price = values.price ? Number(values.price) : 0;
  //         payload.offerPrice = values.offerPrice
  //           ? Number(values.offerPrice)
  //           : null;
  //         payload.discount = values.discount ? Number(values.discount) : 0;
  //         break;
  //     }

  //     // API Call
  //     const toastId = toast.loading("Creating...");
  //     try {
  //       const res = await axios.post(`${backendUrl}/api/item`, payload, {
  //         headers: {
  //           Authorization: `Bearer ${localStorage.getItem("token")}`,
  //           "Content-Type": "application/json",
  //         },
  //         withCredentials: true,
  //       });

  //       toast.dismiss(toastId);
  //       toast.success(res.data.message);
  //       resetForm();
  //       fetchItems();
  //       setReload((prev) => !prev);
  //       setSelectedCategory(res.data?.category);
  //       setUsage((prev) => prev + 1);
  //       setTimeout(() => setItemFormToggle(false), 500);
  //       onSuccess && onSuccess();
  //     } catch (error) {
  //       toast.dismiss(toastId);
  //       toast.error(error?.response?.data?.message || "Error creating item");
  //     }
  //   },

  // });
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
          selected: false,
          price: "",
          offerPrice: "",
          discount: 0,
          stock: 0,
        },
        {
          size: "M",
          selected: false,
          price: "",
          offerPrice: "",
          discount: 0,
          stock: 0,
        },
        {
          size: "L",
          selected: false,
          price: "",
          offerPrice: "",
          discount: 0,
          stock: 0,
        },
        {
          size: "XL",
          selected: false,
          price: "",
          offerPrice: "",
          discount: 0,
          stock: 0,
        },
        {
          size: "2XL",
          selected: false,
          price: "",
          offerPrice: "",
          discount: 0,
          stock: 0,
        },
        {
          size: "3XL",
          selected: false,
          price: "",
          offerPrice: "",
          discount: 0,
          stock: 0,
        },
      ],

      // Grocery
      unit: "Kg",
      packOf: 1,
      qty: 1,
      price: "",
      offerPrice: "",
      discount: 0,
      stock: "",
      expiryDate: "",
      manufactureDate: "",
      organic: false,

      // Electronics
      brand: "",
      model: "",
      warranty: "",
      color: "",
      features: "",
      qtyElectronics: 1,
      priceElectronics: "",
      offerPriceElectronics: "",
      discountElectronics: 0,
      stockElectronics: "",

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

      // ✅ Type-specific
      switch (values.productType) {
        case "Clothing":
          payload.clothing = {
            sizes: values.sizes
              .filter((s) => s.selected && s.price)
              .map((s) => ({
                size: s.size,
                price: Number(s.price),
                offerPrice: s.offerPrice ? Number(s.offerPrice) : null,
                discount: s.discount ? Number(s.discount) : 0,
                stock: s.stock ? Number(s.stock) : 0,
                finalPrice: s.offerPrice
                  ? Number(s.offerPrice)
                  : Number(s.price) -
                    (Number(s.price) * (Number(s.discount) || 0)) / 100,
              })),
          };
          break;

        case "Grocery":
          payload.grocery = {
            unit: values.unit,
            packOf: values.packOf,
            qty: values.qty ? Number(values.qty) : 0,
            price: values.price ? Number(values.price) : 0,
            offerPrice: values.offerPrice ? Number(values.offerPrice) : null,
            discount: values.discount ? Number(values.discount) : 0,
            stock: values.stock ? Number(values.stock) : 0,
            expiryDate: values.expiryDate || null,
            manufactureDate: values.manufactureDate || null,
            organic: values.organic || false,
            finalPrice: values.offerPrice
              ? Number(values.offerPrice)
              : values.price
              ? Number(values.price) -
                (Number(values.price) * (values.discount || 0)) / 100
              : 0,
          };
          break;

        case "Electronics":
          payload.electronics = {
            brand: values.brand,
            model: values.model,
            warranty: values.warranty,
            color: values.color,
            features: values.features,
            qty: values.qtyElectronics ? Number(values.qtyElectronics) : 0,
            price: values.priceElectronics
              ? Number(values.priceElectronics)
              : 0,
            offerPrice: values.offerPriceElectronics
              ? Number(values.offerPriceElectronics)
              : null,
            discount: values.discountElectronics
              ? Number(values.discountElectronics)
              : 0,
            stock: values.stockElectronics
              ? Number(values.stockElectronics)
              : 0,
            finalPrice: values.offerPriceElectronics
              ? Number(values.offerPriceElectronics)
              : values.priceElectronics
              ? Number(values.priceElectronics) -
                (Number(values.priceElectronics) *
                  (values.discountElectronics || 0)) /
                  100
              : 0,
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
          payload.discount = values.discount ? Number(values.discount) : 0;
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

  return (
    <>
      {ItemFormToggle && (
        <>
          <form
            onSubmit={formik.handleSubmit}
            className="p-1 space-y-3 Item_form_container"
          >
            <h2 className="text-lg font-semibold">Add New Product</h2>
            <div
              className="close_form"
              onClick={() => setItemFormToggle(false)}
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
            <div className="form_group">
              <label className="text-gray-500 text-1xl font-medium">
                Product Type <small className="text-red-700 text-md">*</small>
              </label>
              <div className="flex gap-6 mt-1">
                {["Grocery", "Clothing", "Electronics"].map((type) => (
                  <label key={type} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="productType"
                      value={type}
                      checked={formik.values.productType === type}
                      onChange={formik.handleChange}
                      className="cursor-pointer"
                    />
                    <p className="cursor-pointer">{type}</p>
                  </label>
                ))}
              </div>
            </div>

            {/* Clothing Product Fields */}
            {formik.values.productType === "Clothing" && (
              <div className="form_group mt-4 space-y-4">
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
                          updated[index].selected = true;
                          formik.setFieldValue("sizes", updated);
                          formik.setFieldValue("activeSize", index);
                        }}
                      >
                        {item.size}
                      </button>

                      {/* Remove size button */}
                      <button
                        type="button"
                        className="absolute -top-1 -right-2 text-red-600 bg-white rounded-full w-5 h-5 flex items-center justify-center text-sm"
                        onClick={() => {
                          const updated = [...formik.values.sizes];
                          updated.splice(index, 1); // remove the clicked size
                          formik.setFieldValue("sizes", updated);

                          // Reset activeSize if needed
                          if (formik.values.activeSize === index) {
                            formik.setFieldValue("activeSize", null);
                          } else if (formik.values.activeSize > index) {
                            formik.setFieldValue(
                              "activeSize",
                              formik.values.activeSize - 1
                            );
                          }
                        }}
                      >
                        ×
                      </button>

                      {/* Discount Badge */}
                      {item.offerPrice && item.price && item.discount > 0 && (
                        <span className="absolute -bottom-2 -right-2 bg-red-500 text-white px-1.5 py-0.5 rounded-sm text-xs font-bold">
                          {item.discount}%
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
                            formik.values.sizes?.[formik.values.activeSize]
                              ?.size || ""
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
                            formik.errors.sizes?.[formik.values.activeSize]
                              ?.price
                              ? "border-red-500"
                              : ""
                          }`}
                        />
                        {formik.touched.sizes?.[formik.values.activeSize]
                          ?.price &&
                          formik.errors.sizes?.[formik.values.activeSize]
                            ?.price && (
                            <div className="text-red-500 text-sm mt-1">
                              {
                                formik.errors.sizes[formik.values.activeSize]
                                  .price
                              }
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
                            formik.errors.sizes?.[formik.values.activeSize]
                              ?.stock
                              ? "border-red-500"
                              : ""
                          }`}
                        />
                        {formik.touched.sizes?.[formik.values.activeSize]
                          ?.stock &&
                          formik.errors.sizes?.[formik.values.activeSize]
                            ?.stock && (
                            <div className="text-red-500 text-sm mt-1">
                              {
                                formik.errors.sizes[formik.values.activeSize]
                                  .stock
                              }
                            </div>
                          )}
                      </div>
                    </div>
                  )}

                {/* Live Preview */}
                {formik.values.activeSize !== null &&
                  formik.values.sizes?.[formik.values.activeSize] && (
                    <>
                      <small>Preview Data</small>
                      <div className="mt-0 p-3 rounded-lg border border-gray-400 bg-gray-50  flex items-center justify-between gap-4">
                        <span className="text-gray-700 font-medium">
                          {formik.values.itemName} (
                          {formik.values.sizes?.[formik.values.activeSize]
                            ?.size || "—"}{" "}
                          - <small>size</small>)
                        </span>
                        <p>|</p>
                        <div className="flex items-center gap-2">
                          {formik.values.sizes?.[formik.values.activeSize]
                            ?.outOfStock ? (
                            <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-sm text-xs font-medium">
                              Out of Stock
                            </span>
                          ) : formik.values.sizes?.[formik.values.activeSize]
                              ?.offerPrice ? (
                            <>
                              <span className="line-through text-gray-400">
                                ₹
                                {formik.values.sizes?.[formik.values.activeSize]
                                  ?.price || "—"}
                              </span>
                              <span className="text-green-700 font-bold">
                                ₹
                                {
                                  formik.values.sizes?.[
                                    formik.values.activeSize
                                  ]?.offerPrice
                                }
                              </span>
                              {formik.values.sizes?.[formik.values.activeSize]
                                ?.discount > 0 && (
                                <span className="ml-2 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                                  {
                                    formik.values.sizes?.[
                                      formik.values.activeSize
                                    ]?.discount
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
                      </div>
                    </>
                  )}
              </div>
            )}

            {/* Grocery */}
            {formik.values.productType === "Grocery" && (
              <div className="form_group mt-4 space-y-4">
                {/* Product Name */}
                <div className="flex items-center justify-between gap-4">
                  <small className="text-gray-500 flex-1">
                    <span className="font-medium">Product Name:</span>{" "}
                    {formik.values.itemName || "Unnamed Product"}
                  </small>
                  <div className="relative group text-green-500 text-lg cursor-pointer">
                    📝
                  </div>
                </div>

                {/* Quantity + Unit */}
                <div className="flex items-center gap-4 md:min-w-[600px]">
                  <label className="w-28 text-gray-600 font-medium">
                    Package
                  </label>

                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">
                      🔢
                      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 w-max px-2 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        Quantity
                      </span>
                    </span>
                    <input
                      type="number"
                      name="qty"
                      placeholder="Qty per package"
                      value={formik.values.qty || ""}
                      onChange={formik.handleChange}
                      className="w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                    {formik.touched.qty && formik.errors.qty && (
                      <p className="text-red-500 text-xs mt-1 absolute -bottom-4 right-1">
                        {formik.errors.qty}
                      </p>
                    )}
                  </div>

                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">
                      📦
                      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 w-max px-2 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        Unit
                      </span>
                    </span>
                    <select
                      name="unit"
                      value={formik.values.unit || "Kg"}
                      onChange={formik.handleChange}
                      className="w-full border rounded-lg p-2 pl-8 bg-white focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    >
                      {units.map((unit) => (
                        <option key={unit} value={unit}>
                          {unit}
                        </option>
                      ))}
                    </select>
                    {formik.touched.unit && formik.errors.unit && (
                      <p className="text-red-500 text-xs mt-1 absolute -bottom-4 right-1">
                        {formik.errors.unit}
                      </p>
                    )}
                  </div>
                </div>
                {/* Pricing */}
                <div className="flex items-center gap-4 relative">
                  <label className="w-28 text-gray-600 font-medium">
                    Pricing
                  </label>

                  {/* MRP */}
                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">
                      💲
                      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 w-max px-2 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        MRP Price
                      </span>
                    </span>
                    <input
                      type="number"
                      name="price"
                      placeholder="MRP e.g. 100"
                      value={formik.values.price || ""}
                      onChange={(e) => {
                        const price = Number(e.target.value);
                        formik.setFieldValue("price", price > 0 ? price : "");
                        if (formik.values.offerPrice) {
                          const discount = price
                            ? Math.round(
                                ((price - formik.values.offerPrice) / price) *
                                  100
                              )
                            : 0;
                          formik.setFieldValue("discount", discount);
                        }
                      }}
                      className="w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                    {formik.touched.price && formik.errors.price && (
                      <p className="text-red-500 text-xs mt-1 absolute -bottom-4 right-1">
                        {formik.errors.price}
                      </p>
                    )}
                  </div>

                  {/* Offer Price */}
                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">
                      🏷️
                      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 w-max px-2 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        Offer Price
                      </span>
                    </span>
                    <input
                      type="number"
                      name="offerPrice"
                      placeholder="Offer Price e.g. 80"
                      value={formik.values.offerPrice || ""}
                      onChange={(e) => {
                        const offerPrice = Number(e.target.value);
                        formik.setFieldValue(
                          "offerPrice",
                          offerPrice > 0 ? offerPrice : ""
                        );
                        if (formik.values.price) {
                          const discount = formik.values.price
                            ? Math.round(
                                ((formik.values.price - offerPrice) /
                                  formik.values.price) *
                                  100
                              )
                            : 0;
                          formik.setFieldValue("discount", discount);
                        }
                      }}
                      className="w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                    {formik.touched.offerPrice && formik.errors.offerPrice && (
                      <p className="text-red-500 text-xs mt-1">
                        {formik.errors.offerPrice}
                      </p>
                    )}

                    {/* Animated Discount Bubble */}
                    <AnimatePresence>
                      {formik.values.price &&
                        formik.values.offerPrice &&
                        formik.values.discount > 0 && (
                          <motion.div
                            key={formik.values.discount}
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="absolute right-2 top-2 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium"
                          >
                            {formik.values.discount}% Off
                          </motion.div>
                        )}
                    </AnimatePresence>
                  </div>
                </div>
                {/* Stock Quantity */}
                <div className="flex items-center gap-4 min-w-[200px]">
                  <label className="w-28 text-gray-600 font-medium">
                    Stock
                  </label>
                  {/* <div className="relative flex-1 group min-w-[200px]">
                    <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">
                      📦
                      <span className="absolute bottom-full mb-1 left-1/2 min-w-[100px] -translate-x-1/2  px-2 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        Stock Quantity
                      </span>
                    </span>
                    <input
                      type="number"
                      name="stock"
                      placeholder="Available stock"
                      value={formik.values.stock || ""}
                      onChange={(e) => {
                        const stock = Number(e.target.value);
                        formik.setFieldValue("stock", stock > 0 ? stock : 0);
                        // Auto Out of Stock toggle
                        formik.setFieldValue("outOfStock", stock <= 0);
                      }}
                      className="w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                    {formik.touched.stock && formik.errors.stock && (
                      <p className="text-red-500 text-xs mt-1  absolute -bottom-4 right-1">
                        {formik.errors.stock}
                      </p>
                    )}
                  </div> */}
                  <div className="relative flex-1 group min-w-[200px]">
                    <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">
                      📦
                      <span className="absolute bottom-full mb-1 left-1/2 min-w-[100px] -translate-x-1/2  px-2 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        Stock Quantity
                      </span>
                    </span>

                    {/* Stock Input */}
                    <input
                      type="number"
                      name="stock"
                      placeholder="Available stock"
                      value={formik.values.stock || ""}
                      onChange={(e) => {
                        const stock = Number(e.target.value);
                        formik.setFieldValue("stock", stock > 0 ? stock : 0);
                        // Auto Out of Stock toggle
                        formik.setFieldValue("outOfStock", stock <= 0);
                      }}
                      className="w-full border rounded-lg p-2 pl-8 pr-12 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />

                    {/* Right side unit (only for Grocery) */}
                    {formik.values.productType === "Grocery" && (
                      <span className="absolute right-3 top-2 text-gray-500 font-medium">
                        {formik.values.unit || "Unit"}
                      </span>
                    )}

                    {formik.touched.stock && formik.errors.stock && (
                      <p className="text-red-500 text-xs mt-1 absolute -bottom-4 right-1">
                        {formik.errors.stock}
                      </p>
                    )}
                  </div>
                </div>

                {/* Compact Preview */}
                {(formik.values.price || formik.values.offerPrice) && (
                  <div className="mt-4 p-3 rounded-lg border bg-gray-50 shadow-sm flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-green-500 text-lg">🛒</span>
                      <p className="text-gray-700 font-medium">
                        {formik.values.itemName || "Unnamed Product"}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <span className="font-medium text-gray-700">
                          {formik.values.qty || 1}
                        </span>
                        <span className="text-gray-500">
                          {formik.values.unit}
                        </span>
                      </div>
                      {formik.values.outOfStock ? (
                        <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                          Out of Stock
                        </span>
                      ) : formik.values.offerPrice ? (
                        <div className="flex items-center gap-1">
                          <span className="line-through text-gray-400 text-base">
                            ₹{formik.values.price || "—"}
                          </span>
                          <span className="text-green-700 font-bold text-lg">
                            ₹{formik.values.offerPrice}
                          </span>
                          {formik.values.discount > 0 && (
                            <span className="ml-1 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                              {formik.values.discount}% off
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-700 font-semibold text-lg">
                          ₹{formik.values.price || "—"}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {formik.values.productType === "Electronics" && (
              <div className="space-y-4 mt-3">
                {/* First Row: Brand, Model, Warranty */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Brand */}
                  <div className="relative group">
                    <span className="absolute left-2 top-2 text-gray-400 text-lg">
                      🏷️
                    </span>
                    <input
                      type="text"
                      name="brand"
                      value={formik.values.brand}
                      onChange={formik.handleChange}
                      placeholder="Brand"
                      className="w-full border border-gray-500 rounded-sm p-2 pl-9 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                    <span className="absolute top-0 right-0 text-green-500 cursor-pointer text-xs">
                      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 w-max px-2 py-1 text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        Brand of the product
                      </span>
                    </span>
                  </div>

                  {/* Model */}
                  <div className="relative group">
                    <span className="absolute left-2 top-2 text-gray-400 text-lg">
                      📝
                    </span>
                    <input
                      type="text"
                      name="model"
                      value={formik.values.model}
                      onChange={formik.handleChange}
                      placeholder="Model Number"
                      className="w-full border border-gray-500 rounded-sm p-2 pl-9 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                  </div>

                  {/* Warranty */}
                  <div className="relative group">
                    <span className="absolute left-2 top-2 text-gray-400 text-lg">
                      ⏱️
                    </span>
                    <input
                      type="text"
                      name="warranty"
                      value={formik.values.warranty}
                      onChange={formik.handleChange}
                      placeholder="Warranty e.g. 1 Year"
                      className="w-full border border-gray-500 rounded-sm p-2 pl-9 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Second Row: SKU, Color, Features */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="relative group">
                    <span className="absolute left-2 top-2 text-gray-400 text-lg">
                      🔑
                    </span>
                    <input
                      type="text"
                      name="sku"
                      value={formik.values.sku}
                      onChange={formik.handleChange}
                      placeholder="SKU / Product Code"
                      className="w-full border border-gray-500 rounded-sm p-2 pl-9 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                  </div>

                  <div className="relative group">
                    <span className="absolute left-2 top-2 text-gray-400 text-lg">
                      🎨
                    </span>
                    <input
                      type="text"
                      name="color"
                      value={formik.values.color}
                      onChange={formik.handleChange}
                      placeholder="Color"
                      className="w-full border border-gray-500 rounded-sm p-2 pl-9 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                  </div>

                  <div className="relative group">
                    <span className="absolute left-2 top-2 text-gray-400 text-lg">
                      ✨
                    </span>
                    <input
                      type="text"
                      name="features"
                      value={formik.values.features}
                      onChange={formik.handleChange}
                      placeholder="Features e.g. Bluetooth"
                      className="w-full border border-gray-500 rounded-sm p-2 pl-9 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Third Row: Price, Offer, Stock */}
                <div className="flex flex-wrap gap-4">
                  {/* Price */}
                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400 text-lg">
                      💲
                    </span>
                    <input
                      type="number"
                      name="priceElectronics"
                      value={formik.values.priceElectronics || ""}
                      placeholder="MRP e.g. 10000"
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
                      className="w-full border border-gray-500 rounded-sm p-2 pl-9 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                  </div>

                  {/* Offer Price */}
                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400 text-lg">
                      🏷️
                    </span>
                    <input
                      type="number"
                      name="offerPriceElectronics"
                      value={formik.values.offerPriceElectronics || ""}
                      placeholder="Offer Price e.g. 9000"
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
                      className="w-full border border-gray-500 rounded-sm p-2 pl-9 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                    {formik.values.priceElectronics &&
                      formik.values.offerPriceElectronics &&
                      formik.values.discountElectronics > 0 && (
                        <div className="absolute right-2 top-2 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                          {formik.values.discountElectronics}% Off
                        </div>
                      )}
                  </div>

                  {/* Stock */}
                  <div className="relative flex-1 group">
                    <span className="absolute left-2 top-2 text-gray-400 text-lg">
                      📦
                    </span>
                    <input
                      type="number"
                      name="stockElectronics"
                      value={formik.values.stockElectronics || ""}
                      placeholder="Stock Quantity"
                      onChange={(e) => {
                        const stock = Number(e.target.value);
                        formik.setFieldValue(
                          "stockElectronics",
                          stock > 0 ? stock : 0
                        );
                        formik.setFieldValue("outOfStock", stock <= 0);
                      }}
                      className="w-full border border-gray-500 rounded-sm p-2 pl-9 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Live Preview */}
                {(formik.values.priceElectronics ||
                  formik.values.offerPriceElectronics) && (
                  <div className="mt-4 p-3 rounded-lg border bg-gray-50 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-gray-700">
                        {formik.values.brand} {formik.values.model}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formik.values.features}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      {formik.values.outOfStock ? (
                        <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                          Out of Stock
                        </span>
                      ) : formik.values.offerPriceElectronics ? (
                        <>
                          <span className="line-through text-gray-400">
                            ₹{formik.values.priceElectronics || "—"}
                          </span>
                          <span className="text-green-700 font-bold">
                            ₹{formik.values.offerPriceElectronics}
                          </span>
                          {formik.values.discountElectronics > 0 && (
                            <span className="ml-2 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                              {formik.values.discountElectronics}% Off
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-gray-700 font-semibold">
                          ₹{formik.values.priceElectronics || "—"}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
            {/* Label */}
            <div className="mt-4">
              <label className="block text-gray-700 font-medium mb-2">
                Product Highlight
              </label>

              <div className="flex flex-wrap gap-4">
                {/* None */}
                <label className="relative flex items-center space-x-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="productLabel"
                    value=""
                    checked={formik.values.productLabel === ""}
                    onChange={formik.handleChange}
                    className="form-radio text-gray-600"
                  />
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded">
                    None
                  </span>
                  {/* Tooltip */}
                  <span className="absolute hidden group-hover:block bg-black text-white text-xs rounded-md px-2 py-1 -top-8 left-0 whitespace-nowrap">
                    No highlight badge will be shown
                  </span>
                </label>

                {/* Limited Time */}
                <label className="relative flex items-center space-x-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="productLabel"
                    value="limited-time"
                    checked={formik.values.productLabel === "limited-time"}
                    onChange={formik.handleChange}
                    className="form-radio text-blue-500"
                  />
                  <span className="px-2 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded">
                    ⏳ Limited Time
                  </span>
                  {/* Tooltip */}
                  <span className="absolute hidden group-hover:block bg-black text-white text-xs rounded-md px-2 py-1 -top-8 left-0 whitespace-nowrap">
                    Available only for a short period
                  </span>
                </label>

                {/* Limited Stock */}
                <label className="relative flex items-center space-x-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="productLabel"
                    value="limited-stock"
                    checked={formik.values.productLabel === "limited-stock"}
                    onChange={formik.handleChange}
                    className="form-radio text-red-500"
                  />
                  <span className="px-2 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded">
                    📦 Limited Stock
                  </span>
                  {/* Tooltip */}
                  <span className="absolute hidden group-hover:block bg-black text-white text-xs rounded-md px-2 py-1 -top-8 left-0 whitespace-nowrap">
                    Hurry! Only a few left in stock
                  </span>
                </label>

                {/* New Arrival */}
                <label className="relative flex items-center space-x-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="productLabel"
                    value="new-arrival"
                    checked={formik.values.productLabel === "new-arrival"}
                    onChange={formik.handleChange}
                    className="form-radio text-green-500"
                  />
                  <span className="px-2 py-1 bg-green-100 text-green-600 text-xs font-semibold rounded">
                    🆕 New Arrival
                  </span>
                  {/* Tooltip */}
                  <span className="absolute hidden group-hover:block bg-black text-white text-xs rounded-md px-2 py-1 -top-8 left-0 whitespace-nowrap">
                    Recently added to the store
                  </span>
                </label>

                {/* Best Seller */}
                <label className="relative flex items-center space-x-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="productLabel"
                    value="best-seller"
                    checked={formik.values.productLabel === "best-seller"}
                    onChange={formik.handleChange}
                    className="form-radio text-orange-500"
                  />
                  <span className="px-2 py-1 bg-orange-100 text-orange-600 text-xs font-semibold rounded">
                    🔥 Best Seller
                  </span>
                  {/* Tooltip */}
                  <span className="absolute hidden group-hover:block bg-black text-white text-xs rounded-md px-2 py-1 -top-8 left-0 whitespace-nowrap">
                    Customer favorite product
                  </span>
                </label>
              </div>

              <small className="block text-gray-500 mt-2 italic">
                Pick one highlight (optional). Customers will see this badge on
                the product card.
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
                        images.length > 0 ? "h-[300px]" : ""
                      } object-contain bg-gray-50 rounded-md`}
                    />

                    {/* <i className="bx bxs-edit-location"></i> */}
                  </label>

                  <div className="flex flex-col justify-center gap-1 w-1/1 relative">
                    <label htmlFor="productImageName">
                      Enter Image Name to Search
                    </label>
                    <input
                      type="text"
                      placeholder="Eg : Apple image png"
                      name="productImageName"
                      id="productImageName"
                      onBlur={formik.handleBlur}
                      onChange={formik.handleChange}
                      value={formik.values.productImageName}
                      className={`
                          formik.errors.productImageName &&
                          formik.touched.productImageName
                            ? "input_error"
                            : "input_success text-gray-600"
                        }
                     `}
                    />

                    {/* Helper note */}
                    <p className="text-xs text-gray-500 mt-1">
                      🔍 Try keywords like{" "}
                      <span className="font-medium">"Banana png"</span>,{" "}
                      <span className="font-medium">"Apple transparent"</span>,
                      or <span className="font-medium">"Vegetable icon"</span>{" "}
                      for better results.
                    </p>

                    <div className="absolute right-5 top-8">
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
                                  formik.setFieldValue("ImageAddress", url);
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
                  <label htmlFor="ImageAddress">Paste Image Address</label>
                  <input
                    type="text"
                    placeholder="Eg :https://img.asistostech.com/free-photo/"
                    name="ImageAddress"
                    id="ImageAddress"
                    onBlur={formik.handleBlur}
                    onChange={formik.handleChange}
                    value={formik.values.ImageAddress}
                    className={
                      formik.errors.ImageAddress && formik.touched.ImageAddress
                        ? "input_error"
                        : "input_success"
                    }
                  />

                  <div className="error">{formik.errors.ImageAddress}</div>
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
                    <small className="text-gray-500 text-sm">(optional)</small>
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
                    <small className="text-gray-500 text-sm">(optional)</small>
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
            <div className="actions flex justify-end gap-4 w-full">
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
        />
      )}
    </>
  );
};

export default AddItemForm;
