import React, { useContext } from "react";
import TimePicker from "react-time-picker";
import { useFormik } from "formik";
import * as Yup from "yup";
import "react-time-picker/dist/TimePicker.css";
import "react-clock/dist/Clock.css";
import axios from "axios";
import "./AddCategoryForm.scss";
const availableDaysList = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
import { IoMdClose } from "react-icons/io";
import { AppContext } from "../../../../../Context/Global_Context";
import toast from "react-hot-toast";
const AddCategoryForm = ({
  onSuccess,
  setCategoryFormToggle,
  SelectedShop,
}) => {
  let { backendUrl, setReload } = useContext(AppContext);

  function convertTo24HourFormat(hour, minute, period) {
    hour = parseInt(hour);
    if (period === "PM" && hour !== 12) hour += 12;
    if (period === "AM" && hour === 12) hour = 0;

    const hh = hour.toString().padStart(2, "0");
    const mm = minute.toString().padStart(2, "0");
    return `${hh}:${mm}`;
  }

  const formik = useFormik({
    initialValues: {
      shopUsername: SelectedShop?.shopUsername,
      categoryName: "",
      availableDays: [],
      startHour: "06",
      startMinute: "00",
      startPeriod: "AM",
      endHour: "11",
      endMinute: "59",
      endPeriod: "AM",
      startTime: "6:00 AM",
      endTime: "11:59 PM",
      showCategory: true,
    },
    validationSchema: Yup.object({
      categoryName: Yup.string().required("Category name is required"),
      availableDays: Yup.array()
        .of(Yup.string())
        .min(1, "Select at least one day"),
      startTime: Yup.string().required("Start time is required"),
      endTime: Yup.string().required("End time is required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      const startTime =`
        ${values.startHour} :
        ${values.startMinute}
        ${values.startPeriod}`


      const endTime =`
        ${values.endHour}:
        ${values.endMinute} 
        ${values.endPeriod}
`

      const dataToSend = {
        ...values,
        startTime,
        endTime,
      };
      try {
        const res = await axios.post(`${backendUrl}/api/category`, dataToSend, {
          withCredentials: true,
        });
        toast.success(res.data.message);
        resetForm();
        setReload((prev) => !prev); // toggle to re-fetch
        setTimeout(() => {
          setCategoryFormToggle(false);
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
      <h2 className="text-lg font-semibold">Add New Category</h2>
      <div className="close_form" onClick={() => setCategoryFormToggle(false)}>
        <IoMdClose />
      </div>

      <div className="form_group">
        <label>Category Name</label>
        <input
          type="text"
          name="categoryName"
          className="w-full border p-2"
          {...formik.getFieldProps("categoryName")}
        />
        {formik.touched.categoryName && formik.errors.categoryName && (
          <div className="text-red-500 text-sm">
            {formik.errors.categoryName}
          </div>
        )}
      </div>

      <div className="form_group">
        <label>Available Days</label>
        <div className="flex gap-3 flex-wrap">
          {availableDaysList.map((day) => (
            <label key={day} className="flex gap-1">
              <input
                type="checkbox"
                name="availableDays"
                value={day}
                checked={formik.values.availableDays.includes(day)}
                onChange={formik.handleChange}
              />
              {day}
            </label>
          ))}
        </div>
        {formik.touched.availableDays && formik.errors.availableDays && (
          <div className="text-red-500 text-sm ">
            {formik.errors.availableDays}
          </div>
        )}
      </div>

      <div className="flex time_group">
        {/* <div className="form_group">
          <label>Start Time</label>
          <input
            type="time"
            name="startTime"
            className="w-full border p-2"
            {...formik.getFieldProps("startTime")}
          />
        </div>
        <div className="form_group">
          <label>End Time</label>
          <input
            type="time"
            name="endTime"
            className="w-full border p-2"
            {...formik.getFieldProps("endTime")}
          />
        </div> */}
        {/* <div className="form_group time ">
          <label>Start Time</label>
          <TimePicker
            name="startTime"
            onChange={(value) => formik.setFieldValue("startTime", value)}
            value={formik.values.startTime}
            format="hh:mm a"
            disableClock={true}
            clearIcon={null}
          />
          {formik.errors.startTime && (
            <p className="text-red-500 text-sm">{formik.errors.startTime}</p>
          )}
        </div> */}
 <div className="flex gap-1">
    <select
      name="startHour"
      value={formik.values.startHour}
      onChange={formik.handleChange}
    >
      {Array.from({ length: 12 }, (_, i) => {
        const hour = (i + 1).toString().padStart(2, '0');
        return <option key={hour} value={hour}>{hour}</option>;
      })}
    </select>

    <select
      name="startMinute"
      value={formik.values.startMinute}
      onChange={formik.handleChange}
    >
      {["00", "15", "30", "45"].map((min) => (
        <option key={min} value={min}>{min}</option>
      ))}
    </select>

    <select
      name="startPeriod"
      value={formik.values.startPeriod}
      onChange={formik.handleChange}
    >
      <option value="AM">AM</option>
      <option value="PM">PM</option>
    </select>
  </div>
        {/* <div className="form_group time">
          <label>End Time</label>
          <TimePicker
            name="endTime"
            onChange={(value) => formik.setFieldValue("endTime", value)}
            value={formik.values.endTime}
            format="hh:mm a"
            disableClock={true}
            clearIcon={null}
            className="time"
          />
          {formik.errors.endTime && (
            <p className="text-red-500 text-sm">{formik.errors.endTime}</p>
          )}
        </div> */}
         {/* End Time */}
  <div className="flex gap-1">
    <select
      name="endHour"
      value={formik.values.endHour}
      onChange={formik.handleChange}
    >
      {Array.from({ length: 12 }, (_, i) => {
        const hour = (i + 1).toString().padStart(2, '0');
        return <option key={hour} value={hour}>{hour}</option>;
      })}
    </select>

    <select
      name="endMinute"
      value={formik.values.endMinute}
      onChange={formik.handleChange}
    >
      {["00", "15", "30", "45"].map((min) => (
        <option key={min} value={min}>{min}</option>
      ))}
    </select>

    <select
      name="endPeriod"
      value={formik.values.endPeriod}
      onChange={formik.handleChange}
    >
      <option value="AM">AM</option>
      <option value="PM">PM</option>
    </select>
  </div>
      </div>

      <div className="form_group ">
        <label className="flex gap-1.5">
          <input
            type="checkbox"
            name="showCategory"
            checked={formik.values.showCategory}
            onChange={formik.handleChange}
          />
          Show Category to Customers
        </label>
      </div>

      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Save
      </button>
    </form>
  );
};

export default AddCategoryForm;
