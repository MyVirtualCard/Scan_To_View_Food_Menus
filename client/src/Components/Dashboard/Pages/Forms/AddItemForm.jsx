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
      // image: Yup.object({
      //   url: Yup.string().url().required("Image is required"),
      //   public_id: Yup.string().required("Image public_id is required"),
      // }),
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
  const units = ["Kg", "g", "ml", "Ltr", "Piece", "Pack"];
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
  const formik = useFormik({
    initialValues: {
      categoryName: selectedCategory?.categoryName || "",
      shopUsername: selectedCategory?.shopUsername || "",
      parentCategory: "",
      subCategory: "",
      productType: "Grocery", // default
      activeSize: null,
      sizes: [
        { size: "S", selected: false, price: "", discount: "" },
        { size: "M", selected: false, price: "", discount: "" },
        { size: "L", selected: false, price: "", discount: "" },
        { size: "XL", selected: false, price: "", discount: "" },
        { size: "2XL", selected: false, price: "", discount: "" },
        { size: "3XL", selected: false, price: "", discount: "" },
      ],
      itemName: "",
      productImageName: "",
      description: "",
      price: "",
      offerPrice: "",
      qty: "",
      unit: "Kg", // Grocery default
      packOf: 1,
      showItem: true,
      outOfStock: false,
      ImageType: "Upload_Image",
      ImageAddress: "",
      IconLink: "",
      image: {
        url: "",
        public_id: "",
      },
    },

    validationSchema: Yup.object().shape({
      itemName: Yup.string().required("Item name is required!"),
      description: Yup.string().required("Description is required!"),
      parentCategory: Yup.string()
        .required("Please select a product category!")
        .notOneOf([""], "Please select a valid product category!"),
      price: Yup.number()
        .typeError("Price must be a number")
        .required("Price is required!"),
      qty: Yup.number()
        .typeError("Quantity must be a number")
        .required("Quantity is required!"),

      // 🟢 Conditional validation based on productType
      productType: Yup.string().required("Product type is required!"),

      sizes: Yup.array().when("productType", {
        is: "Clothing",
        then: (schema) =>
          schema.of(
            Yup.object().shape({
              size: Yup.string(),
              selected: Yup.boolean(),
              price: Yup.number()
                .typeError("Price must be a number")
                .when("selected", {
                  is: true,
                  then: (s) => s.required("Price required for selected size"),
                }),
              discount: Yup.number()
                .typeError("Discount must be a number")
                .nullable(),
            })
          ),
      }),

      unit: Yup.string().when("productType", {
        is: "Grocery",
        then: (schema) =>
          schema.required("Unit type is required (Kg, Gram, Litre, Pack)"),
      }),

      packOf: Yup.number().when("productType", {
        is: "Grocery",
        then: (schema) =>
          schema
            .min(1, "Pack Of must be at least 1")
            .required("Pack Of is required"),
      }),

      // Example for Electronics (you can expand)
      warranty: Yup.string().when("productType", {
        is: "Electronics",
        then: (schema) => schema.required("Warranty info is required"),
      }),
    }),

    onSubmit: async (values, { resetForm }) => {
      const toastId = toast.loading("Creating...");
      try {
        const res = await axios.post(`${backendUrl}/api/item`, values, {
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
        setTimeout(() => {
          setItemFormToggle(false);
        }, 500);

        onSuccess && onSuccess(); // Optional callback
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(error?.response?.data?.message || "Error creating item");
      }
    },
  });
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
                    />
                    {type}
                  </label>
                ))}
              </div>
            </div>

            {/* Clothing Product Fields */}
            {formik.values.productType === "Clothing" && (
              <div className="form_group mt-3">
                <label className="text-gray-600 font-medium">
                  Available Sizes
                </label>

                {/* Size Buttons */}
                <div className="flex gap-2 flex-wrap mt-2">
                  {formik.values.sizes.map((item, index) => (
                    <button
                      key={item.size}
                      type="button"
                      className={`px-4 py-1 rounded border transition ${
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
                  ))}
                </div>

                {/* Active Size Input Fields */}
                {/* Active Size Input Fields */}
                {formik.values.activeSize !== null &&
                  formik.values.sizes[formik.values.activeSize] && (
                    <div className="mt-4 border p-3 rounded-lg grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-gray-500">Size</label>
                        <input
                          type="text"
                          value={
                            formik.values.sizes[formik.values.activeSize].size
                          }
                          readOnly
                          className="w-full border rounded-md p-2 bg-gray-100"
                        />
                      </div>
                      <div>
                        <label className="text-gray-500">Price (MRP)</label>
                        <input
                          type="number"
                          className="w-full border rounded-md p-2"
                          value={
                            formik.values.sizes[formik.values.activeSize]
                              .price || ""
                          }
                          onChange={(e) => {
                            const updated = [...formik.values.sizes];
                            updated[formik.values.activeSize].price = Number(
                              e.target.value
                            );
                            // Auto-update discount if offerPrice exists
                            if (updated[formik.values.activeSize].offerPrice) {
                              updated[formik.values.activeSize].discount =
                                Math.round(
                                  ((updated[formik.values.activeSize].price -
                                    updated[formik.values.activeSize]
                                      .offerPrice) /
                                    updated[formik.values.activeSize].price) *
                                    100
                                );
                            }
                            formik.setFieldValue("sizes", updated);
                          }}
                        />
                      </div>
                      <div>
                        <label className="text-gray-500">Offer Price</label>
                        <input
                          type="number"
                          className="w-full border rounded-md p-2"
                          value={
                            formik.values.sizes[formik.values.activeSize]
                              .offerPrice || ""
                          }
                          onChange={(e) => {
                            const updated = [...formik.values.sizes];
                            updated[formik.values.activeSize].offerPrice =
                              Number(e.target.value);
                            // Auto-calc discount %
                            if (updated[formik.values.activeSize].price) {
                              updated[formik.values.activeSize].discount =
                                Math.round(
                                  ((updated[formik.values.activeSize].price -
                                    updated[formik.values.activeSize]
                                      .offerPrice) /
                                    updated[formik.values.activeSize].price) *
                                    100
                                );
                            }
                            formik.setFieldValue("sizes", updated);
                          }}
                        />
                      </div>
                    </div>
                  )}

                {/* Preview List of Saved Values */}
                {formik.values.sizes.some((s) => s.selected) && (
                  <div className="mt-6">
                    <h3 className="text-gray-700 font-semibold mb-2">
                      Saved Size Details
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {formik.values.sizes
                        .filter((s) => s.selected)
                        .map((s) => (
                          <div
                            key={s.size}
                            className="flex items-center gap-2 border p-2 rounded-md text-sm bg-gray-50"
                          >
                            <span className="font-medium">({s.size})</span>
                            <span>|</span>
                            {s.offerPrice ? (
                              <>
                                <span className="line-through text-gray-500">
                                  ₹{s.price || "—"}
                                </span>
                                <span className="text-green-700 font-semibold">
                                  ₹{s.offerPrice}
                                </span>
                                {s.discount > 0 && (
                                  <span className="text-red-600">
                                    {s.discount}% off
                                  </span>
                                )}
                              </>
                            ) : (
                              <span>₹{s.price || "—"}</span>
                            )}
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}

{formik.values.productType === "Grocery" && (
  <div className="form_group mt-4 space-y-4">

    {/* Product Name */}
    <div className="flex items-center justify-between gap-4">
      <small className="text-gray-500 flex-1">
        <span className="font-medium">Product Name:</span> {formik.values.itemName || "Unnamed Product"}
      </small>
      <div className="relative group text-green-500 text-lg cursor-pointer">
        📝
        <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 w-max px-2 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
          Product Name
        </span>
      </div>
    </div>

    {/* Pricing */}
    <div className="flex items-center gap-4">
      <label className="w-28 text-gray-600 font-medium">Pricing</label>

      <div className="relative flex-1 group">
        <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">💲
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
                ? Math.round(((price - formik.values.offerPrice) / price) * 100)
                : 0;
              formik.setFieldValue("discount", discount);
            }
          }}
          className="w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
        />
      </div>

      <div className="relative flex-1 group">
        <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">🏷️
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
            formik.setFieldValue("offerPrice", offerPrice > 0 ? offerPrice : "");
            if (formik.values.price) {
              const discount = formik.values.price
                ? Math.round(((formik.values.price - offerPrice) / formik.values.price) * 100)
                : 0;
              formik.setFieldValue("discount", discount);
            }
          }}
          className="w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
        />
      </div>
    </div>

    {/* Quantity + Unit */}
    <div className="flex items-center gap-4">
      <label className="w-28 text-gray-600 font-medium">Package</label>

      <div className="relative flex-1 group">
        <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">🔢
          <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 w-max px-2 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
            Quantity
          </span>
        </span>
        <input
          type="number"
          name="qty"
          placeholder="Qty"
          value={formik.values.qty || ""}
          onChange={formik.handleChange}
          className="w-full border rounded-lg p-2 pl-8 focus:ring-1 focus:ring-green-300 focus:outline-none transition"
        />
      </div>

      <div className="relative flex-1 group">
        <span className="absolute left-2 top-2 text-gray-400 cursor-pointer">📦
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
          <option value="Kg">Kg</option>
          <option value="Gram">Gram</option>
          <option value="Litre">Litre</option>
          <option value="Pack">Pack</option>
        </select>
      </div>
    </div>

    {/* Compact Preview */}
    {(formik.values.price || formik.values.offerPrice) && (
      <div className="mt-4 p-3 rounded-lg border bg-gray-50 shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-green-500 text-lg">🛒</span>
          <p className="text-gray-700 font-medium">{formik.values.itemName || "Unnamed Product"}</p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <span className="font-medium text-gray-700">{formik.values.qty || 1}</span>
            <span className="text-gray-500">{formik.values.unit}</span>
          </div>
          {formik.values.offerPrice ? (
            <div className="flex items-center gap-1">
              <span className="line-through text-gray-400 text-base">₹{formik.values.price || "—"}</span>
              <span className="text-green-700 font-bold text-lg">₹{formik.values.offerPrice}</span>
              {formik.values.discount > 0 && (
                <span className="ml-1 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium">
                  {formik.values.discount}% off
                </span>
              )}
            </div>
          ) : (
            <span className="text-gray-700 font-semibold text-lg">₹{formik.values.price || "—"}</span>
          )}
        </div>
      </div>
    )}
  </div>
)}



            {formik.values.productType === "Electronics" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                <div className="form_group">
                  <label className="text-gray-600">Brand</label>
                  <input
                    type="text"
                    name="brand"
                    value={formik.values.brand}
                    onChange={formik.handleChange}
                    className="w-full border rounded-md p-2"
                  />
                </div>
                <div className="form_group">
                  <label className="text-gray-600">Model Number</label>
                  <input
                    type="text"
                    name="model"
                    value={formik.values.model}
                    onChange={formik.handleChange}
                    className="w-full border rounded-md p-2"
                  />
                </div>
                <div className="form_group">
                  <label className="text-gray-600">Warranty</label>
                  <input
                    type="text"
                    name="warranty"
                    placeholder="e.g. 1 Year"
                    value={formik.values.warranty}
                    onChange={formik.handleChange}
                    className="w-full border rounded-md p-2"
                  />
                </div>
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
