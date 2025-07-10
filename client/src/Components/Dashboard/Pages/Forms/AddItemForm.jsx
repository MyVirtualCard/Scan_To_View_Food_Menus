import React, { useContext, useState } from "react";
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
const AddItemForm = ({
  onSuccess,
  setItemFormToggle,
  selectedCategory,
  setSelectedItem,
  setSelectedCategory
}) => {
  let { backendUrl, setReload, setItems } = useContext(AppContext);
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine"); // update this
    formData.append("folder", "items"); // optional: organize uploads

    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (data.secure_url) {
        setUploadedUrl(data.secure_url); // ✅ preview
        formik.setFieldValue("image", data.secure_url); // ✅ store in Formik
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

  const formik = useFormik({
    initialValues: {
      categoryName: selectedCategory?.categoryName,
      shopUsername: selectedCategory?.shopUsername,
      itemName: "",
      description: "",
      price: "",
      offerPrice: "",
      showItem: true,
      outOfStock: false,
      image: null,
    },
    validationSchema: Yup.object({
      itemName: Yup.string().required("ItemName is required!"),
      description: Yup.string().required("Description is required!"),
      price: Yup.string().required("Price is required!"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        const res = await axios.post(`${backendUrl}/api/item`, values, {
          withCredentials: true,
        });
        toast.success(res.data.message);
        resetForm();
        setReload((prev) => !prev); // toggle to re-fetch

      setSelectedCategory(res.data?.category)

  // setSelectedCategory()
        // setSelectedItem(res.data.data)

        setTimeout(() => {
          setItemFormToggle(false);
        }, [1000]);

        onSuccess && onSuccess(); // Optional callback
      } catch (error) {
        toast.error(
          error?.response?.data?.message || "Error creating category"
        );
      }
    },
  });

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="p-4 space-y-4 form_container"
    >
      <h2 className="text-lg font-semibold">Add New Item</h2>
      <div className="close_form" onClick={() => setItemFormToggle(false)}>
        <IoMdClose />
      </div>

      <div className="form_group">
        <label>Item Name*</label>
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
        <textarea
          name="description"
          placeholder="Write your description!"
          value={formik.values.description}
          onChange={formik.handleChange}
          className="w-full border rounded p-2.5 border-gray-400 outline-0"
          rows={5}
        />
        {formik.touched.description && formik.errors.description && (
          <p className="text-red-500 text-sm mt-1 error">
            {formik.errors.description}
          </p>
        )}
      </div>

      <div className="flex time_group">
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
          />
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
            Show Item to Customers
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
      <div className="my-4 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md">
        {uploading ? (
          <div className="text-blue-500 font-medium">Uploading Image...</div>
        ) : uploadedUrl ? (
          <img
            src={uploadedUrl}
            alt="Uploaded"
            className="w-32 h-32 object-cover rounded shadow"
          />
        ) : (
          <label className="cursor-pointer text-center text-gray-500 hover:text-gray-700">
            <div className="text-4xl mb-2">📷</div>
            <span className="block text-sm font-medium">
              Click to upload item image
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        )}
      </div>

      <button
        type="submit"
        disabled={uploading}
        className={`mt-4 px-6 py-2 rounded bg-green-600 text-white ${
          uploading ? "opacity-50 cursor-not-allowed" : "hover:bg-green-700"
        }`}
      >
        {uploading ? "Uploading..." : "Save"}
      </button>
    </form>
  );
};

export default AddItemForm;
