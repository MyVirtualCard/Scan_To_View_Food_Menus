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
}) => {
  let { backendUrl, setReload, setItems, shop } = useContext(AppContext);
  let [data, setData] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");

  let HandleFetchItem = async () => {
    const toastId = toast.loading("Fetching...");
    try {
      await axios
        .get(
          `${backendUrl}/api/item/singleItem/${selectedCategory?.categoryName}/${SingleItemId}`,
          { withCredentials: true }
        )
        .then((res) => {
          toast.dismiss(toastId); // ✅ remove loading

          // setSelectedItem(res?.data?.data);
          setData(res.data.data);
          // setUploadedUrl(res.data.data[0].image);
        })
        .catch((error) => {
          toast.dismiss(toastId); // ✅ remove loading
          // toast.error(error.message);
        });
    } catch (error) {
      toast.dismiss(toastId); // ✅ remove loading
      toast.error(error.message);
    }
  };

  useEffect(() => {
    HandleFetchItem();
  }, []);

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

  const Updateformik = useFormik({
    initialValues: {
      itemName: data?.itemName || "",
      productImageName: data?.productImageName || "",
      description: data?.description || "",
      price: data?.price || "",
      offerPrice: data?.offerPrice || "",
      qty: data?.qty || "",
      unit: data?.unit || "",
      packOf: data?.packOf || "",
      showItem: data?.showItem || false,
      outOfStock: data?.outOfStock || false,
      ImageType: data?.ImageType || "",
      image: {
        url: data?.image?.url,
        public_id: data?.image?.public_id,
      },
      ImageAddress: data?.ImageAddress || "",
      IconLink: data?.IconLink || "",
    },
    enableReinitialize: true, // <- This is mandatory for edit mode

    validationSchema: Yup.object({
      itemName: Yup.string().required("Item Name is required"),
      description: Yup.string().required("Description is required"),
      price: Yup.number().required("Price is required").positive(),
      offerPrice: Yup.number().nullable(),
      qty: Yup.string().required("Quantity is required!"),
   sizes: Yup.array()
  .of(
    Yup.object().shape({
      size: Yup.string().required("Size is required"),
      price: Yup.number().min(0, "Price must be positive"),
      offerPrice: Yup.number().min(0, "Offer Price must be positive"),
      stock: Yup.number().min(0, "Stock must be positive"),
      selected: Yup.boolean(),
    })
  )
  .test(
    "at-least-one-selected",
    "At least one clothing size must be selected!",
    function (sizes) {
      const { activeSize } = this.parent;
      return (
        activeSize !== null ||
        sizes?.some((s) => s.selected === true)
      );
    }
  ),

    }),

    onSubmit: async (values, { resetForm }) => {
      const toastId = toast.loading("Updating...");
      try {
        const payload = {
          ...values,
          // image: uploadedUrl || values.image, // fallback to original if no new image uploaded
        };

        const res = await axios.put(
          `${backendUrl}/api/item/update-singleItem/${selectedCategory?.categoryName}/${SingleItemId}`,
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
        fetchItems();
        toast.success(res.data.message || "Item updated successfully!");
        setSelectedCategory(res.data?.data);
        resetForm();
        setReload((prev) => !prev); // refresh list
        // setSelectedCategory(res.data?.category);

        setTimeout(() => {
          setItemEditFormToggle(false); // close the edit form
        }, 1000);

        onSuccess && onSuccess(); // callback (optional)
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(error?.response?.data?.message || "Error updating item");
      }
    },
  });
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
          console.log(data);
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

  const [activeSize, setActiveSize] = useState(null); // which size form is visible

  const toggleSize = (index) => {
    const updated = [...sizes];
    updated[index].selected = true; // keep it selected once clicked
    setSizes(updated);

    setActiveSize(index); // only one open at a time
  };

  const updateField = (index, field, value) => {
    const updated = [...sizes];
    updated[index][field] = value;
    setSizes(updated);
  };
  //Create Item:
  // const formik = useFormik({
  //   initialValues: {
  //     categoryName: selectedCategory?.categoryName || "",
  //     shopUsername: selectedCategory?.shopUsername || "",
  //     parentCategory: "",
  //     subCategory: "",
  //     productType: "Grocery", // default
  //     activeSize: null,
  //     sizes: [
  //       { size: "S", selected: false, price: "", discount: "" },
  //       { size: "M", selected: false, price: "", discount: "" },
  //       { size: "L", selected: false, price: "", discount: "" },
  //       { size: "XL", selected: false, price: "", discount: "" },
  //       { size: "2XL", selected: false, price: "", discount: "" },
  //       { size: "3XL", selected: false, price: "", discount: "" },
  //     ],
  //     itemName: "",
  //     productImageName: "",
  //     description: "",
  //     price: "",
  //     offerPrice: "",
  //     qty: "",
  //     unit: "Kg", // Grocery default
  //     packOf: 1,
  //     showItem: true,
  //     outOfStock: false,
  //     ImageType: "Upload_Image",
  //     ImageAddress: "",
  //     IconLink: "",
  //     image: {
  //       url: "",
  //       public_id: "",
  //     },
  //   },

  //   validationSchema: Yup.object().shape({
  //     itemName: Yup.string().required("Item name is required!"),
  //     description: Yup.string().required("Description is required!"),
  //     parentCategory: Yup.string()
  //       .required("Please select a product category!")
  //       .notOneOf([""], "Please select a valid product category!"),
  //     price: Yup.number()
  //       .typeError("Price must be a number")
  //       .required("Price is required!"),
  //     qty: Yup.number()
  //       .typeError("Quantity must be a number")
  //       .required("Quantity is required!"),

  //     // 🟢 Conditional validation based on productType
  //     productType: Yup.string().required("Product type is required!"),

  //     sizes: Yup.array().when("productType", {
  //       is: "Clothing",
  //       then: (schema) =>
  //         schema.of(
  //           Yup.object().shape({
  //             size: Yup.string(),
  //             selected: Yup.boolean(),
  //             price: Yup.number()
  //               .typeError("Price must be a number")
  //               .when("selected", {
  //                 is: true,
  //                 then: (s) => s.required("Price required for selected size"),
  //               }),
  //             discount: Yup.number()
  //               .typeError("Discount must be a number")
  //               .nullable(),
  //           })
  //         ),
  //     }),

  //     unit: Yup.string().when("productType", {
  //       is: "Grocery",
  //       then: (schema) =>
  //         schema.required("Unit type is required (Kg, Gram, Litre, Pack)"),
  //     }),

  //     packOf: Yup.number().when("productType", {
  //       is: "Grocery",
  //       then: (schema) =>
  //         schema
  //           .min(1, "Pack Of must be at least 1")
  //           .required("Pack Of is required"),
  //     }),

  //     // Example for Electronics (you can expand)
  //     warranty: Yup.string().when("productType", {
  //       is: "Electronics",
  //       then: (schema) => schema.required("Warranty info is required"),
  //     }),
  //   }),

  //   onSubmit: async (values, { resetForm }) => {
  //     const toastId = toast.loading("Creating...");
  //     try {
  //       const res = await axios.post(`${backendUrl}/api/item`, values, {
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
  //       setTimeout(() => {
  //         setItemFormToggle(false);
  //       }, 500);

  //       onSuccess && onSuccess(); // Optional callback
  //     } catch (error) {
  //       toast.dismiss(toastId);
  //       toast.error(error?.response?.data?.message || "Error creating item");
  //     }
  //   },
  // });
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

    stock: Yup.number().when("productType", {
      is: "Grocery",
      then: (schema) =>
        schema
          .typeError("Stock must be a number")
          .min(0, "Stock cannot be negative")
          .required("Stock is required"),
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
  });
  // Create / Update Item Formik
  // Create / Update Item Formik
const formik = useFormik({
  initialValues: {
    categoryName: selectedCategory?.categoryName || "",
    shopUsername: shop[0]?.shopUsername || "",
    parentCategory: "",
    subCategory: "",
    productType: "Grocery", // default

    // Common
    itemName: "",
    description: "",
    showItem: true,
    outOfStock: false,

    ImageType: "Upload_Image",
    ImageAddress: "",
    IconLink: "",
    image: { url: "", public_id: "" },

    // Clothing
    sizes: [
      { size: "S", selected: false, price: "", offerPrice: "", discount: 0, stock: 0 },
      { size: "M", selected: false, price: "", offerPrice: "", discount: 0, stock: 0 },
      { size: "L", selected: false, price: "", offerPrice: "", discount: 0, stock: 0 },
      { size: "XL", selected: false, price: "", offerPrice: "", discount: 0, stock: 0 },
      { size: "2XL", selected: false, price: "", offerPrice: "", discount: 0, stock: 0 },
      { size: "3XL", selected: false, price: "", offerPrice: "", discount: 0, stock: 0 },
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
  shopUsername: values.shopUsername,
  parentCategory: values.parentCategory,
  subCategory: values.subCategory,
  showItem: values.showItem,
  image: values.image,
  ImageType: values.ImageType,
  ImageAddress: values.ImageAddress,
  IconLink: values.IconLink,
};

// ✅ Build type-specific data
switch (values.productType) {
  case "Clothing":
    payload.clothing = {
      sizes: values.sizes
        .filter((s) => s.selected && s.price) // only valid sizes
        .map((s) => ({
          size: s.size,
          price: Number(s.price),
          offerPrice: s.offerPrice ? Number(s.offerPrice) : null,
          discount: s.discount ? Number(s.discount) : 0,
          stock: s.stock ? Number(s.stock) : 0,
          finalPrice: s.offerPrice
            ? Number(s.offerPrice)
            : Number(s.price) - (Number(s.price) * (Number(s.discount) || 0)) / 100,
        })),
    };
    break;

  case "Grocery":
    payload.grocery = {
      unit: values.unit, // e.g. "kg", "litre"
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
        ? Number(values.price) - (Number(values.price) * (values.discount || 0)) / 100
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
      price: values.priceElectronics ? Number(values.priceElectronics) : 0,
      offerPrice: values.offerPriceElectronics ? Number(values.offerPriceElectronics) : null,
      discount: values.discountElectronics ? Number(values.discountElectronics) : 0,
      stock: values.stockElectronics ? Number(values.stockElectronics) : 0,
      finalPrice: values.offerPriceElectronics
        ? Number(values.offerPriceElectronics)
        : values.priceElectronics
        ? Number(values.priceElectronics) - (Number(values.priceElectronics) * (values.discountElectronics || 0)) / 100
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
      offerPrice: values.offerPriceFurniture ? Number(values.offerPriceFurniture) : null,
      discount: values.discountFurniture ? Number(values.discountFurniture) : 0,
      stock: values.stockFurniture ? Number(values.stockFurniture) : 0,
      finalPrice: values.offerPriceFurniture
        ? Number(values.offerPriceFurniture)
        : values.priceFurniture
        ? Number(values.priceFurniture) - (Number(values.priceFurniture) * (values.discountFurniture || 0)) / 100
        : 0,
    };
    break;

  default:
    // "Other"
    payload.price = values.price ? Number(values.price) : 0;
    payload.offerPrice = values.offerPrice ? Number(values.offerPrice) : null;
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
      setTimeout(() => setItemFormToggle(false), 500);
      onSuccess && onSuccess();
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error?.response?.data?.message || "Error creating item");
    }
  },
});


  console.log(formik.errors);
  console.log(formik.values);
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
            <div className="form_group">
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
  updated[index].selected = true; // ✅ always mark selected
  formik.setFieldValue("sizes", updated);
  formik.setFieldValue("activeSize", index);
}}

          >
            {item.size}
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
            <span className="absolute left-2 top-2 text-gray-400">📏</span>
            <input
              type="text"
              value={formik.values.sizes?.[formik.values.activeSize]?.size || ""}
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
              value={formik.values.sizes?.[formik.values.activeSize]?.price || ""}
              onChange={(e) => {
                const updated = [...formik.values.sizes];
                const val = Number(e.target.value);
                updated[formik.values.activeSize].price = val > 0 ? val : 0;

                const { offerPrice } = updated[formik.values.activeSize];
                if (val && offerPrice) {
                  updated[formik.values.activeSize].discount = Math.round(
                    ((val - offerPrice) / val) * 100
                  );
                } else {
                  updated[formik.values.activeSize].discount = 0;
                }

                formik.setFieldValue("sizes", updated);
              }}
              placeholder="MRP"
              className={`w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition ${
                formik.touched.sizes?.[formik.values.activeSize]?.price &&
                formik.errors.sizes?.[formik.values.activeSize]?.price
                  ? "border-red-500"
                  : ""
              }`}
            />
            {formik.touched.sizes?.[formik.values.activeSize]?.price &&
              formik.errors.sizes?.[formik.values.activeSize]?.price && (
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
                formik.values.sizes?.[formik.values.activeSize]?.offerPrice || ""
              }
              onChange={(e) => {
                const updated = [...formik.values.sizes];
                const val = Number(e.target.value);
                updated[formik.values.activeSize].offerPrice = val > 0 ? val : 0;

                const { price } = updated[formik.values.activeSize];
                if (price && val) {
                  updated[formik.values.activeSize].discount = Math.round(
                    ((price - val) / price) * 100
                  );
                } else {
                  updated[formik.values.activeSize].discount = 0;
                }

                formik.setFieldValue("sizes", updated);
              }}
              placeholder="Offer Price"
              className={`w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition ${
                formik.touched.sizes?.[formik.values.activeSize]?.offerPrice &&
                formik.errors.sizes?.[formik.values.activeSize]?.offerPrice
                  ? "border-red-500"
                  : ""
              }`}
            />
            {formik.touched.sizes?.[formik.values.activeSize]?.offerPrice &&
              formik.errors.sizes?.[formik.values.activeSize]?.offerPrice && (
                <div className="text-red-500 text-sm mt-1">
                  {formik.errors.sizes[formik.values.activeSize].offerPrice}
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
              value={formik.values.sizes?.[formik.values.activeSize]?.stock || ""}
              onChange={(e) => {
                const updated = [...formik.values.sizes];
                const stock = Number(e.target.value);
                updated[formik.values.activeSize].stock =
                  stock > 0 ? stock : 0;
                updated[formik.values.activeSize].outOfStock = stock <= 0;
                formik.setFieldValue("sizes", updated);
              }}
              placeholder="Stock"
              className={`w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition ${
                formik.touched.sizes?.[formik.values.activeSize]?.stock &&
                formik.errors.sizes?.[formik.values.activeSize]?.stock
                  ? "border-red-500"
                  : ""
              }`}
            />
            {formik.touched.sizes?.[formik.values.activeSize]?.stock &&
              formik.errors.sizes?.[formik.values.activeSize]?.stock && (
                <div className="text-red-500 text-sm mt-1">
                  {formik.errors.sizes[formik.values.activeSize].stock}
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
            {formik.values.sizes?.[formik.values.activeSize]?.size || "—"} -{" "}
            <small>size</small>)
          </span>
          <p>|</p>
          <div className="flex items-center gap-2">
            {formik.values.sizes?.[formik.values.activeSize]?.outOfStock ? (
              <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-sm text-xs font-medium">
                Out of Stock
              </span>
            ) : formik.values.sizes?.[formik.values.activeSize]?.offerPrice ? (
              <>
                <span className="line-through text-gray-400">
                  ₹
                  {formik.values.sizes?.[formik.values.activeSize]?.price || "—"}
                </span>
                <span className="text-green-700 font-bold">
                  ₹
                  {formik.values.sizes?.[formik.values.activeSize]?.offerPrice}
                </span>
                {formik.values.sizes?.[formik.values.activeSize]?.discount >
                  0 && (
                  <span className="ml-2 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                    {formik.values.sizes?.[formik.values.activeSize]?.discount}%
                    Off
                  </span>
                )}
              </>
            ) : (
              <span>
                ₹
                {formik.values.sizes?.[formik.values.activeSize]?.price || "—"}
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

                {/* Stock Quantity */}
                <div className="flex items-center gap-4 min-w-[200px]">
                  <label className="w-28 text-gray-600 font-medium">
                    Stock
                  </label>
                  <div className="relative flex-1 group min-w-[200px]">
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
        <span className="absolute left-2 top-2 text-gray-400 text-lg">🏷️</span>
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
        <span className="absolute left-2 top-2 text-gray-400 text-lg">📝</span>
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
        <span className="absolute left-2 top-2 text-gray-400 text-lg">⏱️</span>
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
        <span className="absolute left-2 top-2 text-gray-400 text-lg">🔑</span>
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
        <span className="absolute left-2 top-2 text-gray-400 text-lg">🎨</span>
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
        <span className="absolute left-2 top-2 text-gray-400 text-lg">✨</span>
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
        <span className="absolute left-2 top-2 text-gray-400 text-lg">💲</span>
        <input
          type="number"
          name="priceElectronics"
          value={formik.values.priceElectronics || ""}
          placeholder="MRP e.g. 10000"
          onChange={(e) => {
            const price = Number(e.target.value);
            formik.setFieldValue("priceElectronics", price > 0 ? price : "");
            const offer = Number(formik.values.offerPriceElectronics) || 0;
            const discount = price && offer ? Math.round(((price - offer) / price) * 100) : 0;
            formik.setFieldValue("discountElectronics", discount);
          }}
          className="w-full border border-gray-500 rounded-sm p-2 pl-9 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
        />
      </div>

      {/* Offer Price */}
      <div className="relative flex-1 group">
        <span className="absolute left-2 top-2 text-gray-400 text-lg">🏷️</span>
        <input
          type="number"
          name="offerPriceElectronics"
          value={formik.values.offerPriceElectronics || ""}
          placeholder="Offer Price e.g. 9000"
          onChange={(e) => {
            const offer = Number(e.target.value);
            formik.setFieldValue("offerPriceElectronics", offer > 0 ? offer : "");
            const price = Number(formik.values.priceElectronics) || 0;
            const discount = price && offer ? Math.round(((price - offer) / price) * 100) : 0;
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
        <span className="absolute left-2 top-2 text-gray-400 text-lg">📦</span>
        <input
          type="number"
          name="stockElectronics"
          value={formik.values.stockElectronics || ""}
          placeholder="Stock Quantity"
          onChange={(e) => {
            const stock = Number(e.target.value);
            formik.setFieldValue("stockElectronics", stock > 0 ? stock : 0);
            formik.setFieldValue("outOfStock", stock <= 0);
          }}
          className="w-full border border-gray-500 rounded-sm p-2 pl-9 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
        />
      </div>
    </div>

    {/* Live Preview */}
    {(formik.values.priceElectronics || formik.values.offerPriceElectronics) && (
      <div className="mt-4 p-3 rounded-lg border bg-gray-50 flex items-center justify-between gap-4">
        <div>
          <p className="font-medium text-gray-700">
            {formik.values.brand} {formik.values.model}
          </p>
          <p className="text-sm text-gray-500">{formik.values.features}</p>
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


            {/* <div className="flex time_group justify-between w-full mx:flex-col">
              <div className=" gap-1 flex-col form_group">
                <label>Price*</label>
                <input
                  type="number"
                  name="price"
                  className="w-full border p-2"
                  {...formik.getFieldProps("price")}
                />
                {formik.touched.price && formik.errors.price && (
                  <p className="text-red-500 text-sm mt-1 error">
                    {formik.errors.price}
                  </p>
                )}
              </div>

              <div className=" gap-1 flex-col form_group place-content-start place-items-start">
                <label>Offer Price(optional)</label>
                <input
                  type="number"
                  name="offerPrice"
                  className="w-full border p-2"
                  {...formik.getFieldProps("offerPrice")}
                  min="0"
                  step="0.01"
                />
              </div>

           
              <div className=" gap-1 flex-col form_group place-content-start place-items-start">
                <label className="quantity-unit-row">
                  Quantity & Units <sup>*</sup> ({" "}
                  <small>
                    Eg : {formik.values.packOf} x{" "}
                    {formik.values.qty === "" ? 0 : formik.values.qty}{" "}
                    {formik.values.unit}{" "}
                  </small>{" "}
                  )
                  <div className="quantity-unit-container flex gap-1 ">
                    <div className="no_of_product">
                      <select
                        name="packOf"
                        value={formik.values.packOf}
                        {...formik.getFieldProps("packOf")}
                        className="border border-gray-400 rounded-md rounded-tl-md rounded-bl-md outline-none p-2 "
                      >
                        {number.map((unit) => (
                          <option key={unit} value={unit}>
                            {unit}
                          </option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="number"
                      name="qty"
                      className="w-full border p-2 pl-14 relative"
                      value={formik.values.qty}
                      {...formik.getFieldProps("qty")}
                      min="1"
                    />

                    {formik.touched.qty && formik.errors.qty && (
                      <div className="text-red-500 text-sm  uniterror ">
                        {formik.errors.qty}
                      </div>
                    )}
                    <select
                      name="unit"
                      value={formik.values.unit}
                      {...formik.getFieldProps("unit")}
                      className="border border-gray-400 rounded-md outline-none"
                    >
                      {units.map((unit) => (
                        <option key={unit} value={unit}>
                          {unit}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>
              </div>
            </div> */}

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

            {formik.values.ImageType == "Upload_Image" ? (
              <div className="my-4 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md">
                {uploading ? (
                  <div className="text-blue-500 font-medium">
                    Uploading Image...
                  </div>
                ) : (
                  <div className="flex w-full items-center justify-between">
                    <label className="cursor-pointer text-center w-50 text-gray-500 hover:text-gray-700 border-r-green-600 justify-center flex-col">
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

                    <div className="flex flex-col justify-center items-center gap-1">
                      <img
                        src={
                          formik.values?.image?.url ||
                          "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
                        }
                        alt="image"
                        className="w-auto h-25 object-cover rounded shadow"
                      />
                      <p className="text-xs text-gray-500">
                        <sup className="text-red-500">*</sup>Only files up to{" "}
                        <strong>2MB</strong> are allowed.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              ""
            )}
            {/* //ImageAddress Upload */}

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
                  <div className="error">{formik.errors.IconLink}</div>
                </div>
              </>
            ) : (
              ""
            )}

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
        <>
          <form
            onSubmit={Updateformik.handleSubmit}
            className="p-4 space-y-4 Item_form_container"
          >
            <h2 className="text-lg font-semibold">Edit Current Item</h2>
            <div
              className="close_form"
              onClick={() => setItemEditFormToggle(false)}
            >
              <IoMdClose />
            </div>

            {/* Item Name */}
            <div className="form_group">
              <label>Product Name*</label>
              <input
                type="text"
                name="itemName"
                className="w-full border p-2"
                {...Updateformik.getFieldProps("itemName")}
              />
              {Updateformik.touched.itemName &&
                Updateformik.errors.itemName && (
                  <div className="text-red-500 text-sm  error">
                    {Updateformik.errors.itemName}
                  </div>
                )}
            </div>

            {/* Description */}
            <div className="form_group desc">
              <label>Description*</label>
              {/* <textarea
                name="description"
                placeholder="Write your description!"
                className="w-full border rounded p-2.5 border-gray-400 outline-0"
                rows={5}
                {...Updateformik.getFieldProps("description")}
              /> */}
              <div className="relative w-full">
                <textarea
                  name="description"
                  placeholder="Write your description!"
                  className="w-full border rounded p-2.5 border-gray-400 outline-0"
                  rows={5}
                  {...Updateformik.getFieldProps("description")}
                ></textarea>

                {/* Absolute Generate button inside textarea */}
                <div className="absolute top-2 right-4">
                  <UpdateItemGenerate
                    backendUrl={backendUrl}
                    Updateformik={Updateformik}
                  />
                </div>
              </div>
              {Updateformik.touched.description &&
                Updateformik.errors.description && (
                  <p className="text-red-500 text-sm mt-1 error">
                    {Updateformik.errors.description}
                  </p>
                )}
            </div>

            {/* Price & Offer Price */}
            <div className="flex time_group">
              <div className="gap-1 flex-col form_group">
                <label>Price*</label>
                <input
                  type="number"
                  name="price"
                  className="w-full border p-2"
                  {...Updateformik.getFieldProps("price")}
                />
                {Updateformik.touched.price && Updateformik.errors.price && (
                  <p className="text-red-500 text-sm mt-1 error">
                    {Updateformik.errors.price}
                  </p>
                )}
              </div>
              <div className="gap-1 flex-col form_group place-content-start place-items-start">
                <label>Offer Price (optional)</label>
                <input
                  type="number"
                  name="offerPrice"
                  className="w-full border p-2"
                  {...Updateformik.getFieldProps("offerPrice")}
                />
              </div>
              {shop[0]?.type == "Pure Veg Hotels" ||
              shop[0].type == "Non-Veg Specials" ||
              shop[0].type == "Both" ? (
                ""
              ) : (
                <>
                  {/* Qty */}
                  <div className=" gap-1 flex-col form_group place-content-start place-items-start">
                    <label className="quantity-unit-row">
                      Quantity & Units <sup>*</sup>
                      <div className="quantity-unit-container flex gap-3 ">
                        <div className="no_of_product">
                          <select
                            name="packOf"
                            value={Updateformik.values.packOf}
                            {...Updateformik.getFieldProps("packOf")}
                            className="border border-gray-400 rounded-md rounded-tl-md rounded-bl-md outline-none p-2 "
                          >
                            {number.map((unit) => (
                              <option key={unit} value={unit}>
                                {unit}
                              </option>
                            ))}
                          </select>
                        </div>
                        <input
                          type="number"
                          name="qty"
                          className="w-full border p-2"
                          value={Updateformik.values.qty}
                          {...Updateformik.getFieldProps("qty")}
                          min="1"
                        />
                        {Updateformik.touched.qty &&
                          Updateformik.errors.qty && (
                            <div className="text-red-500 text-sm  uniterror ">
                              {Updateformik.errors.qty}
                            </div>
                          )}
                        <select
                          name="unit"
                          value={Updateformik.values.unit}
                          {...Updateformik.getFieldProps("unit")}
                          className="border border-gray-400 rounded-md outline-none"
                        >
                          {units.map((unit) => (
                            <option key={unit} value={unit}>
                              {unit}
                            </option>
                          ))}
                        </select>
                      </div>
                    </label>
                  </div>
                </>
              )}
            </div>

            <label htmlFor="image" className="text-gray-600">
              Product Image
            </label>
            <div className="image_type">
              <div className="banner_type">
                <label htmlFor="ImageType">Image Type</label>
                <select
                  name="ImageType"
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
                        <sup className="text-red-500">*</sup>Only files up to{" "}
                        <strong>2MB</strong> are allowed.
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
                    <label htmlFor="productImageName">
                      Enter Image Name to Search
                    </label>
                    <input
                      type="text"
                      placeholder="Eg : Apple image png"
                      name="productImageName"
                      id="productImageName"
                      onBlur={Updateformik.handleBlur}
                      onChange={Updateformik.handleChange}
                      value={Updateformik.values.productImageName}
                      className={`
                        ${
                          Updateformik.errors.productImageName &&
                          Updateformik.touched.productImageName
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

                    <div className="absolute right-5 top-7">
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
                  <label htmlFor="ImageAddress">Paste Image Address</label>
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
                  <div className="error">{Updateformik.errors.IconLink}</div>
                </div>
              </>
            ) : (
              ""
            )}
            {/* Show Item & Out of Stock */}
            <div className="flex justify-between w-full">
              <div className="form_group">
                <label className="flex gap-1.5">
                  <input
                    type="checkbox"
                    name="showItem"
                    checked={Updateformik.values.showItem}
                    onChange={() =>
                      Updateformik.setFieldValue(
                        "showItem",
                        !Updateformik.values.showItem
                      )
                    }
                  />
                  Show Item to Customers
                </label>
              </div>
              <div className="form_group flex align-middle justify-end w-full m-auto">
                <label className="flex gap-1.5 align-middle justify-end w-full m-auto">
                  <input
                    type="checkbox"
                    name="outOfStock"
                    checked={Updateformik.values.outOfStock}
                    onChange={() =>
                      Updateformik.setFieldValue(
                        "outOfStock",
                        !Updateformik.values.outOfStock
                      )
                    }
                  />
                  Out Of Stock
                </label>
              </div>
            </div>
            <div className="actions flex justify-end gap-4 w-full">
              {/* Update Button */}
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
                {uploading ? "Uploading..." : "Update"}
              </button>
            </div>
          </form>
        </>
      )}
    </>
  );
};

export default AddItemForm;
