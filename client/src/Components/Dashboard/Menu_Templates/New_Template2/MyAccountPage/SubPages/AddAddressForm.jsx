import React, { useState, useMemo, useEffect, useContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useOutletContext } from "react-router-dom";
import { User, Phone, Home, MapPin, Building, Hash, Save } from "lucide-react";
import { State, City } from "country-state-city";
import CreatableSelect from "react-select/creatable";
import Select from "react-select";
import { useFormik } from "formik";

import { MdEmail, MdUpdate } from "react-icons/md";
import { AppContext } from "../../../../../../../Context/Global_Context";
const AddAddressForm = ({ onSuccess, editingAddress }) => {
  let { backendUrl, setClient } = useContext(AppContext);
  const { client, fetchClient } = useOutletContext();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: editingAddress?.fullName || client?.fullName || "",
    phone: editingAddress?.phone || client?.phone || "",
    line1: editingAddress?.line1 || "",
    line2: editingAddress?.line2 || "",
    state: editingAddress?.state || "",
    city: editingAddress?.city || "",
    pincode: editingAddress?.pincode || "",
    label: editingAddress?.label || "Home",
     email: editingAddress?.email || client?.email ,
    isDefault: editingAddress?.isDefault || false,
  });
  useEffect(() => {
    if (editingAddress) {
      setFormData({
        fullName: editingAddress.fullName || "",
        phone: editingAddress.phone || "",
        line1: editingAddress.line1 || "",
        line2: editingAddress.line2 || "",
        state: editingAddress.state || "",
        city: editingAddress.city || "",
        pincode: editingAddress.pincode || "",
        label: editingAddress.label || "Home",
        email: editingAddress?.email || client?.email ,
        isDefault: editingAddress.isDefault || false,
      });
    }
  }, [editingAddress]);
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "state" && { city: "", pincode: "" }),
    }));
  };
  const handleStateChange = (option) => {
    setFormData((prev) => ({
      ...prev,
      state: option?.label || "",
      city: "",
      pincode: "",
    }));
  };

  const handleCityChange = (option) => {
    setFormData((prev) => ({
      ...prev,
      city: option?.value || "",
      pincode: "",
    }));
  };

  const handlePincodeChange = (option) => {
    setFormData((prev) => ({
      ...prev,
      pincode: option?.value || "",
    }));
  };
  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (formData.fullName.trim().length < 3) {
  //     toast.error("Enter valid full name");
  //     return;
  //   }

  //   if (!/^[6-9]\d{9}$/.test(formData.phone)) {
  //     toast.error("Enter valid 10 digit mobile number");
  //     return;
  //   }

  //   if (!/^\d{6}$/.test(formData.pincode)) {
  //     toast.error("Enter valid 6 digit pincode");
  //     return;
  //   }

  //   try {
  //     setLoading(true);

  //     const res = await axios.post(
  //       `${backendUrl}/api/clientAuth/client/addresses`,
  //       formData,
  //       {
  //         withCredentials: true,
  //       },
  //     );

  //     if (res.data.success) {
  //       toast.success("Address added successfully");
  //       await fetchClient();
  //       onSuccess();
  //     }
  //   } catch (err) {
  //     console.log(err);
  //     if (err.response) {
  //       toast.error(err.response.data?.message || "Server error");
  //     } else if (err.request) {
  //       toast.error("Network error. Check connection.");
  //     } else {
  //       toast.error("Unexpected error occurred.");
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.fullName.trim().length < 3) {
      toast.error("Enter valid full name");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      toast.error("Enter valid 10 digit mobile number");
      return;
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      toast.error("Enter valid 6 digit pincode");
      return;
    }

    try {
      setLoading(true);

      const isEditMode = !!editingAddress;

      const url = isEditMode
        ? `${backendUrl}/api/clientAuth/client/addresses/${editingAddress._id}`
        : `${backendUrl}/api/clientAuth/client/addresses`;

      const method = isEditMode ? "put" : "post";

      const res = await axios({
        method,
        url,
        data: formData,
        withCredentials: true,
      });

   
      if (res.data.success) {
        toast.success(
          isEditMode
            ? "Address updated successfully"
            : "Address added successfully",
        );

        setClient((prev) => ({
          ...prev,
          addresses: res.data.updatedAddresses,
        }));
        onSuccess();
      }
    } catch (err) {
      console.log(err);

      if (err.response) {
        toast.error(err.response.data?.message || "Server error");
      } else if (err.request) {
        toast.error("Network error. Check connection.");
      } else {
        toast.error("Unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };
  const [pincodeOptions, setPincodeOptions] = useState([]);
  const [loadingPincode, setLoadingPincode] = useState(false);
  // Fetch pincodes when city changes
  useEffect(() => {
    const fetchPincodes = async () => {
      if (formData.city) {
        try {
          setLoadingPincode(true);
          const res = await axios.get(
            `https://api.postalpincode.in/postoffice/${formData.city}`,
          );

          const data = res.data?.[0]?.PostOffice || [];
          const options = data.map((po) => ({
            value: po.Pincode,
            label: `${po.Pincode} (${po.Name})`,
          }));

          setPincodeOptions(options);
        } catch (err) {
          console.error("Error fetching pincodes", err);
          setPincodeOptions([]);
        } finally {
          setLoadingPincode(false);
        }
      } else {
        setPincodeOptions([]);
      }
    };

    fetchPincodes();
  }, [formData.city]);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* SECTION: CONTACT */}
      <div className="w-full">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">
          Contact Information
        </h3>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="relative flex flex-col gap-2">
            <label className="form-label text-sm text-gray-600">
              Full Name *
            </label>

            <div className="relative">
              <User
                size={18}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="form-input-icon px-8 border border-gray-300 p-2 outline-none focus:border-blue-400 text-gray-800 w-full"
              />
            </div>
          </div>

          <div className="relative flex flex-col gap-2">
            <label className="form-label text-sm text-gray-600">
              Mobile Number *
            </label>

            <div className="relative">
              <Phone
                size={18}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="form-input-icon px-8 border border-gray-300 p-2 outline-none focus:border-blue-400 text-gray-800 w-full"
              />
            </div>
          </div>
           <div className="relative flex flex-col gap-2">
            <label className="form-label text-sm text-gray-600">
              Email *
            </label>

            <div className="relative">
              <MdEmail
                size={18}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input-icon px-8 border border-gray-300 p-2 outline-none focus:border-blue-400 text-gray-800 w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION: ADDRESS */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-4">
          Address Details
        </h3>

        <div className="space-y-4">
          <div className="grid md:grid-cols-2  gap-4">
            <div className="relative flex flex-col gap-2 flex-1">
              <label className="form-label text-sm text-gray-600">
                Flat / House No *
              </label>
              <div className="relative">
                <Home
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  name="line1"
                  value={formData.line1}
                  onChange={handleChange}
                  className="form-input-icon px-8 border border-gray-300 p-2 outline-none focus:border-blue-400 text-gray-800 w-full"
                />
              </div>
            </div>

            <div className="relative flex flex-col gap-2 flex-1">
              <label className="form-label text-sm text-gray-600">
                Street / Area
              </label>

              <div className="relative">
                <Building
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  name="line2"
                  value={formData.line2}
                  onChange={handleChange}
                  className="form-input-icon px-8 border border-gray-300 p-2 outline-none focus:border-blue-400 text-gray-800 w-full"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative flex flex-col gap-2 flex-1">
              <label className="form-label text-sm text-gray-600">
                State *
              </label>

              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Select
                  options={State.getStatesOfCountry("IN").map((s) => ({
                    value: s.isoCode,
                    label: s.name,
                  }))}
                  name="state"
                  value={
                    State.getStatesOfCountry("IN")
                      .map((s) => ({ value: s.isoCode, label: s.name }))
                      .find((opt) => opt.label === formData.state) || null
                  }
                  onChange={handleStateChange}
                  placeholder="Select State"
                  className="w-full z-[999]"
                  styles={{
                    control: (base, state) => ({
                      ...base,
                      borderRadius: "0.2rem",
                      padding: "0.1rem",
                      // paddingLeft: "1.5rem",

                      boxShadow: state.isFocused
                        ? "0 0 0 1px rgba(147, 51, 234, 0.3)"
                        : "none",
                    }),
                  }}
                />
              </div>
            </div>

            <div className="relative flex flex-col gap-2 flex-1">
              <label className="form-label text-sm text-gray-600">City *</label>

              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Select
                  options={
                    formData.state
                      ? City.getCitiesOfState(
                          "IN",
                          State.getStatesOfCountry("IN").find(
                            (s) => s.name === formData.state,
                          )?.isoCode,
                        ).map((c) => ({ value: c.name, label: c.name }))
                      : []
                  }
                  name="city"
                  value={
                    formData.city
                      ? {
                          value: formData.city,
                          label: formData.city,
                        }
                      : null
                  }
                  onChange={handleCityChange}
                  placeholder="Select City"
                  className="w-full z-[999] bg-white"
                  styles={{
                    control: (base, state) => ({
                      ...base,
                      borderRadius: "0.2rem",
                      padding: "0.1rem",
                      paddingLeft: "1.5rem",
                      zIndex: "5",

                      boxShadow: state.isFocused
                        ? "0 0 0 1px rgba(147, 51, 234, 0.3)"
                        : "none",
                    }),
                  }}
                />
              </div>
            </div>
            <div className="relative flex flex-col gap-2 flex-1">
              <label className="form-label text-sm text-gray-600">
                Pincode *
              </label>

              <div className="relative">
                <Hash
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                {pincodeOptions.length > 0 ? (
                  // ✅ Dropdown + manual entry allowed
                  <CreatableSelect
                    options={pincodeOptions}
                    name="pincode"
                    isLoading={loadingPincode}
                    value={
                      formData.pincode
                        ? {
                            value: formData.pincode,
                            label: formData.pincode,
                          }
                        : null
                    }
                    onChange={handlePincodeChange}
                    placeholder="Select or enter Pincode"
                    isDisabled={!formData.city}
                    className="z-[999]"
                    styles={{
                      control: (base, state) => ({
                        ...base,
                        borderRadius: "0.2rem",
                        padding: "0.1rem",

                        zIndex: "5",

                        boxShadow: state.isFocused
                          ? "0 0 0 1px rgba(147, 51, 234, 0.3)"
                          : "none",
                      }),
                    }}
                  />
                ) : (
                  // ✅ Regular text input if no options from API
                  <input
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    className="form-input-icon px-8 border border-gray-300 p-2 outline-none focus:border-blue-400 text-gray-800 w-full"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION: TYPE */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          Address Type
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {["Home", "Work", "Other"].map((type) => {
            const isActive = formData.label === type;

            return (
              <label
                key={type}
                className={`
          relative flex items-center gap-3 px-5 py-2.5
      cursor-pointer
          transition-all duration-200
          ${isActive ? " text-blue-700 " : " hover:text-blue-800"}
        `}
              >
                {/* Hidden Input */}
                <input
                  type="radio"
                  name="label"
                  value={type}
                  checked={isActive}
                  onChange={handleChange}
                  className="hidden"
                />

                {/* Custom Radio Circle */}
                <span
                  className={`
            w-4 h-4 rounded-full border flex items-center justify-center
            transition-all duration-200
            ${isActive ? "border-blue-600" : "border-gray-400"}
          `}
                >
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                  )}
                </span>

                {/* Label Text */}
                <span className="text-sm ">{type}</span>
              </label>
            );
          })}
        </div>

        <div className="mt-4">
          <label className="flex items-center gap-2 cursor-pointer text-gray-700">
            <input
              type="checkbox"
              name="isDefault"
              checked={formData.isDefault}
              onChange={handleChange}
            />
            Make this my default address
          </label>
        </div>
      </div>

      {/* ACTION BAR */}
      <div className="sticky bottom-0 bg-white border-t border-gray-300 mt-4  flex justify-end gap-4 z-999 py-3">
        <button
          type="button"
          onClick={onSuccess}
          className="px-6 py-2 border border-gray-300 rounded-sm text-gray-800"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="px-8 flex place-items-center justify-center gap-1 py-2 bg-blue-600 text-white rounded-sm shadow hover:bg-blue-700 disabled:opacity-50 "
        >
          {editingAddress ? (
            <>
              {" "}
              <MdUpdate size={16} />{" "}
              {loading ? "Updating..." : "Update Address"}{" "}
            </>
          ) : (
            <>
              {" "}
              <Save size={16} /> {loading ? "Saving..." : "Save Address"}
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default AddAddressForm;
