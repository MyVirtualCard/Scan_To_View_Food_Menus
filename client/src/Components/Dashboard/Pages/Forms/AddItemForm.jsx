import React, { useContext, useEffect, useState,useRef } from "react";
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
import  {AutoImage, UpdateAutoImage } from "./AutoImage";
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

  //Create Item:
  const formik = useFormik({
    initialValues: {
      categoryName: selectedCategory?.categoryName,
      shopUsername: selectedCategory?.shopUsername,
      itemName: "",
      productImageName:"",
      description: "",
      price: "",
      offerPrice: "",
      showItem: true,
      outOfStock: false,
      ImageType: "Upload_Image",
      ImageAddress: "",
      IconLink: "",
      image: {
        url: "",
        public_id: "",
      },
      qty: "",
      unit: "kg",
      packOf: 1,
    },
    validationSchema: Yup.object({
      itemName: Yup.string().required("ItemName is required!"),
      description: Yup.string().required("Description is required!"),
      price: Yup.string().required("Price is required!"),
      qty: Yup.string().required("Quantity is required!"),
      // image: Yup.object({
      //   url: Yup.string().url().required("Image is required"),
      //   public_id: Yup.string().required("Image public_id is required"),
      // }),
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
        // fetchItemsByCategory();
        setReload((prev) => !prev); // toggle to re-fetch

        setSelectedCategory(res.data?.category);
        setTimeout(() => {
          setItemFormToggle(false);
        }, [500]);

        onSuccess && onSuccess(); // Optional callback
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(
          error?.response?.data?.message || "Error creating category"
        );
      }
    },
  });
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
      productImageName:data?.productImageName || '',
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
  
    const loaderRef = useRef(null);
    // const [uploading, setUploading] = useState(false);
    // const [bannerUploading, setBannerUploading] = useState(false);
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

            <div className="form_group">
              <label>Product Name*</label>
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
            <div className="form_group desc">
              <label
                htmlFor="description"
                className="text-gray-500 text-1xl font-medium"
              >
                Description*
              </label>
              {/* <textarea
                name="description"
                placeholder="Write your description!"
                value={formik.values.description}
                onChange={formik.handleChange}
                className="w-full border rounded p-2.5 border-gray-400 outline-0"
                rows={5}
              /> */}
              <div className="relative w-full">
                <textarea
                  name="description"
                  placeholder="Write your description!"
                  value={formik.values.description}
                  onChange={formik.handleChange}
                  className="w-full border rounded p-2.5 border-gray-400 outline-0"
                  rows={5}
                ></textarea>

                {/* Absolute Generate button inside textarea */}
                <div className="absolute top-2 right-4">
                  <ItemGenerate backendUrl={backendUrl} formik={formik} />
                </div>
              </div>
              {formik.touched.description && formik.errors.description && (
                <p className="text-red-500 text-sm mt-1 error">
                  {formik.errors.description}
                </p>
              )}
            </div>

            <div className="flex time_group justify-between w-full mx:flex-col">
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

              {shop[0]?.type == "Pure Veg Hotels" ||
              shop[0].type == "Non-Veg Specials" ||
              shop[0].type == "Both" ? (
                ""
              ) : (
                <>
                  {/* Qty */}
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
                        <span className="font-medium">"Apple transparent"</span>
                        , or{" "}
                        <span className="font-medium">"Vegetable icon"</span>{" "}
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
                        formik.errors.ImageAddress &&
                        formik.touched.ImageAddress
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
                        <span className="font-medium">"Apple transparent"</span>
                        , or{" "}
                        <span className="font-medium">"Vegetable icon"</span>{" "}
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
                                    Updateformik.setFieldValue("ImageAddress", url);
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

                    <div className="error">{Updateformik.errors.ImageAddress}</div>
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
