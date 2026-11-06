// import React, { useState, useMemo, useEffect, useContext } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useOutletContext } from "react-router-dom";
// import { User, Phone, Home, MapPin, Building, Hash, Save } from "lucide-react";
// import { State, City } from "country-state-city";
// import CreatableSelect from "react-select/creatable";
// import Select from "react-select";
// import { useFormik } from "formik";

// import { MdEmail, MdUpdate } from "react-icons/md";
// import { AppContext } from "../../../../../../../../Context/Global_Context";
// const AddAddressForm = ({ onSuccess, editingAddress }) => {
//   let { backendUrl, setClient } = useContext(AppContext);
//   const { client, fetchClient } = useOutletContext();
//   const [loading, setLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     fullName: editingAddress?.fullName || client?.fullName || "",
//     phone: editingAddress?.phone || client?.phone || "",
//     line1: editingAddress?.line1 || "",
//     line2: editingAddress?.line2 || "",
//     state: editingAddress?.state || "",
//     city: editingAddress?.city || "",
//     pincode: editingAddress?.pincode || "",
//     label: editingAddress?.label || "Home",
//     email: editingAddress?.email || client?.email,
//     isDefault: editingAddress?.isDefault || false,
//   });
//   useEffect(() => {
//     if (editingAddress) {
//       setFormData({
//         fullName: editingAddress.fullName || "",
//         phone: editingAddress.phone || "",
//         line1: editingAddress.line1 || "",
//         line2: editingAddress.line2 || "",
//         state: editingAddress.state || "",
//         city: editingAddress.city || "",
//         pincode: editingAddress.pincode || "",
//         label: editingAddress.label || "Home",
//         email: editingAddress?.email || client?.email,
//         isDefault: editingAddress.isDefault || false,
//       });
//     }
//   }, [editingAddress]);
//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//       ...(name === "state" && { city: "", pincode: "" }),
//     }));
//   };
//   const handleStateChange = (option) => {
//     setFormData((prev) => ({
//       ...prev,
//       state: option?.label || "",
//       city: "",
//       pincode: "",
//     }));
//   };

//   const handleCityChange = (option) => {
//     setFormData((prev) => ({
//       ...prev,
//       city: option?.value || "",
//       pincode: "",
//     }));
//   };

//   const handlePincodeChange = (option) => {
//     setFormData((prev) => ({
//       ...prev,
//       pincode: option?.value || "",
//     }));
//   };
//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();

//   //   if (formData.fullName.trim().length < 3) {
//   //     toast.error("Enter valid full name");
//   //     return;
//   //   }

//   //   if (!/^[6-9]\d{9}$/.test(formData.phone)) {
//   //     toast.error("Enter valid 10 digit mobile number");
//   //     return;
//   //   }

//   //   if (!/^\d{6}$/.test(formData.pincode)) {
//   //     toast.error("Enter valid 6 digit pincode");
//   //     return;
//   //   }

//   //   try {
//   //     setLoading(true);

//   //     const res = await axios.post(
//   //       `${backendUrl}/api/clientAuth/client/addresses`,
//   //       formData,
//   //       {
//   //         withCredentials: true,
//   //       },
//   //     );

//   //     if (res.data.success) {
//   //       toast.success("Address added successfully");
//   //       await fetchClient();
//   //       onSuccess();
//   //     }
//   //   } catch (err) {
//   //     console.log(err);
//   //     if (err.response) {
//   //       toast.error(err.response.data?.message || "Server error");
//   //     } else if (err.request) {
//   //       toast.error("Network error. Check connection.");
//   //     } else {
//   //       toast.error("Unexpected error occurred.");
//   //     }
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (formData.fullName.trim().length < 3) {
//       toast.error("Enter valid full name");
//       return;
//     }

//     if (!/^[6-9]\d{9}$/.test(formData.phone)) {
//       toast.error("Enter valid 10 digit mobile number");
//       return;
//     }

//     if (!/^\d{6}$/.test(formData.pincode)) {
//       toast.error("Enter valid 6 digit pincode");
//       return;
//     }

//     try {
//       setLoading(true);

//       const isEditMode = !!editingAddress;

//       const url = isEditMode
//         ? `${backendUrl}/api/clientAuth/client/addresses/${editingAddress._id}`
//         : `${backendUrl}/api/clientAuth/client/addresses`;

//       const method = isEditMode ? "put" : "post";

//       const res = await axios({
//         method,
//         url,
//         data: formData,
//         withCredentials: true,
//       });

//       if (res.data.success) {
//         toast.success(
//           isEditMode
//             ? "Address updated successfully"
//             : "Address added successfully",
//         );

//         setClient((prev) => ({
//           ...prev,
//           addresses: res.data.updatedAddresses,
//         }));
//         onSuccess();
//       }
//     } catch (err) {
//       console.log(err);

//       if (err.response) {
//         toast.error(err.response.data?.message || "Server error");
//       } else if (err.request) {
//         toast.error("Network error. Check connection.");
//       } else {
//         toast.error("Unexpected error occurred.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };
//   const [pincodeOptions, setPincodeOptions] = useState([]);
//   const [loadingPincode, setLoadingPincode] = useState(false);
//   // Fetch pincodes when city changes
//   useEffect(() => {
//     const fetchPincodes = async () => {
//       if (formData.city) {
//         try {
//           setLoadingPincode(true);
//           const res = await axios.get(
//             `https://api.postalpincode.in/postoffice/${formData.city}`,
//           );

//           const data = res.data?.[0]?.PostOffice || [];
//           const options = data.map((po) => ({
//             value: po.Pincode,
//             label: `${po.Pincode} (${po.Name})`,
//           }));

//           setPincodeOptions(options);
//         } catch (err) {
//           console.error("Error fetching pincodes", err);
//           setPincodeOptions([]);
//         } finally {
//           setLoadingPincode(false);
//         }
//       } else {
//         setPincodeOptions([]);
//       }
//     };

//     fetchPincodes();
//   }, [formData.city]);

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       {/* SECTION: CONTACT */}
//       <div className="w-full">
//         <h3 className="text-sm font-semibold text-gray-700 mb-4">
//           Contact Information
//         </h3>

//         <div className="grid md:grid-cols-3 gap-4">
//           <div className="relative flex flex-col gap-2">
//             <label className="form-label text-sm text-gray-600">
//               Full Name *
//             </label>

//             <div className="relative">
//               <User
//                 size={18}
//                 className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
//               />
//               <input
//                 name="fullName"
//                 value={formData.fullName}
//                 onChange={handleChange}
//                 className="form-input-icon px-8 border border-gray-300 p-2 outline-none focus:border-blue-400 text-gray-800 w-full"
//               />
//             </div>
//           </div>

//           <div className="relative flex flex-col gap-2">
//             <label className="form-label text-sm text-gray-600">
//               Mobile Number *
//             </label>

//             <div className="relative">
//               <Phone
//                 size={18}
//                 className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
//               />
//               <input
//                 name="phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 className="form-input-icon px-8 border border-gray-300 p-2 outline-none focus:border-blue-400 text-gray-800 w-full"
//               />
//             </div>
//           </div>
//           <div className="relative flex flex-col gap-2">
//             <label className="form-label text-sm text-gray-600">Email *</label>

//             <div className="relative">
//               <MdEmail
//                 size={18}
//                 className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
//               />
//               <input
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="form-input-icon px-8 border border-gray-300 p-2 outline-none focus:border-blue-400 text-gray-800 w-full"
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* SECTION: ADDRESS */}
//       <div>
//         <h3 className="text-sm font-semibold text-gray-700 mb-4">
//           Address Details
//         </h3>

//         <div className="space-y-4">
//           <div className="grid md:grid-cols-2  gap-4">
//             <div className="relative flex flex-col gap-2 flex-1">
//               <label className="form-label text-sm text-gray-600">
//                 Flat / House No *
//               </label>
//               <div className="relative">
//                 <Home
//                   size={18}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                 />
//                 <input
//                   name="line1"
//                   value={formData.line1}
//                   onChange={handleChange}
//                   className="form-input-icon px-8 border border-gray-300 p-2 outline-none focus:border-blue-400 text-gray-800 w-full"
//                 />
//               </div>
//             </div>

//             <div className="relative flex flex-col gap-2 flex-1">
//               <label className="form-label text-sm text-gray-600">
//                 Street / Area
//               </label>

//               <div className="relative">
//                 <Building
//                   size={18}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                 />
//                 <input
//                   name="line2"
//                   value={formData.line2}
//                   onChange={handleChange}
//                   className="form-input-icon px-8 border border-gray-300 p-2 outline-none focus:border-blue-400 text-gray-800 w-full"
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="grid md:grid-cols-3 gap-4">
//             <div className="relative flex flex-col gap-2 flex-1">
//               <label className="form-label text-sm text-gray-600">
//                 State *
//               </label>

//               <div className="relative">
//                 <MapPin
//                   size={18}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                 />

//                 <Select
//                   options={State.getStatesOfCountry("IN").map((s) => ({
//                     value: s.isoCode,
//                     label: s.name,
//                   }))}
//                   name="state"
//                   value={
//                     State.getStatesOfCountry("IN")
//                       .map((s) => ({ value: s.isoCode, label: s.name }))
//                       .find((opt) => opt.label === formData.state) || null
//                   }
//                   onChange={handleStateChange}
//                   placeholder="Select State"
//                   className="w-full z-[999]"
//                   styles={{
//                     control: (base, state) => ({
//                       ...base,
//                       borderRadius: "0.2rem",
//                       padding: "0.1rem",
//                       // paddingLeft: "1.5rem",

//                       boxShadow: state.isFocused
//                         ? "0 0 0 1px rgba(147, 51, 234, 0.3)"
//                         : "none",
//                     }),
//                   }}
//                 />
//               </div>
//             </div>

//             <div className="relative flex flex-col gap-2 flex-1">
//               <label className="form-label text-sm text-gray-600">City *</label>

//               <div className="relative">
//                 <MapPin
//                   size={18}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                 />

//                 <Select
//                   options={
//                     formData.state
//                       ? City.getCitiesOfState(
//                           "IN",
//                           State.getStatesOfCountry("IN").find(
//                             (s) => s.name === formData.state,
//                           )?.isoCode,
//                         ).map((c) => ({ value: c.name, label: c.name }))
//                       : []
//                   }
//                   name="city"
//                   value={
//                     formData.city
//                       ? {
//                           value: formData.city,
//                           label: formData.city,
//                         }
//                       : null
//                   }
//                   onChange={handleCityChange}
//                   placeholder="Select City"
//                   className="w-full z-[999] bg-white"
//                   styles={{
//                     control: (base, state) => ({
//                       ...base,
//                       borderRadius: "0.2rem",
//                       padding: "0.1rem",
//                       paddingLeft: "1.5rem",
//                       zIndex: "5",

//                       boxShadow: state.isFocused
//                         ? "0 0 0 1px rgba(147, 51, 234, 0.3)"
//                         : "none",
//                     }),
//                   }}
//                 />
//               </div>
//             </div>
//             <div className="relative flex flex-col gap-2 flex-1">
//               <label className="form-label text-sm text-gray-600">
//                 Pincode *
//               </label>

//               <div className="relative">
//                 <Hash
//                   size={18}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                 />
//                 {pincodeOptions.length > 0 ? (
//                   // ✅ Dropdown + manual entry allowed
//                   <CreatableSelect
//                     options={pincodeOptions}
//                     name="pincode"
//                     isLoading={loadingPincode}
//                     value={
//                       formData.pincode
//                         ? {
//                             value: formData.pincode,
//                             label: formData.pincode,
//                           }
//                         : null
//                     }
//                     onChange={handlePincodeChange}
//                     placeholder="Select or enter Pincode"
//                     isDisabled={!formData.city}
//                     className="z-[999]"
//                     styles={{
//                       control: (base, state) => ({
//                         ...base,
//                         borderRadius: "0.2rem",
//                         padding: "0.1rem",

//                         zIndex: "5",

//                         boxShadow: state.isFocused
//                           ? "0 0 0 1px rgba(147, 51, 234, 0.3)"
//                           : "none",
//                       }),
//                     }}
//                   />
//                 ) : (
//                   // ✅ Regular text input if no options from API
//                   <input
//                     name="pincode"
//                     value={formData.pincode}
//                     onChange={handleChange}
//                     className="form-input-icon px-8 border border-gray-300 p-2 outline-none focus:border-blue-400 text-gray-800 w-full"
//                   />
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* SECTION: TYPE */}
//       <div>
//         <h3 className="text-sm font-semibold text-gray-700 mb-3">
//           Address Type
//         </h3>
//         <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
//           {["Home", "Work", "Other"].map((type) => {
//             const isActive = formData.label === type;

//             return (
//               <label
//                 key={type}
//                 className={`
//           relative flex items-center gap-3 px-5 py-2.5
//       cursor-pointer
//           transition-all duration-200
//           ${isActive ? " text-blue-700 " : " hover:text-blue-800"}
//         `}
//               >
//                 {/* Hidden Input */}
//                 <input
//                   type="radio"
//                   name="label"
//                   value={type}
//                   checked={isActive}
//                   onChange={handleChange}
//                   className="hidden"
//                 />

//                 {/* Custom Radio Circle */}
//                 <span
//                   className={`
//             w-4 h-4 rounded-full border flex items-center justify-center
//             transition-all duration-200
//             ${isActive ? "border-blue-600" : "border-gray-400"}
//           `}
//                 >
//                   {isActive && (
//                     <span className="w-2 h-2 rounded-full bg-blue-600" />
//                   )}
//                 </span>

//                 {/* Label Text */}
//                 <span className="text-sm ">{type}</span>
//               </label>
//             );
//           })}
//         </div>

//         <div className="mt-4">
//           <label className="flex items-center gap-2 cursor-pointer text-gray-700">
//             <input
//               type="checkbox"
//               name="isDefault"
//               checked={formData.isDefault}
//               onChange={handleChange}
//             />
//             Make this my default address
//           </label>
//         </div>
//       </div>

//       {/* ACTION BAR */}
//       <div className="sticky bottom-0 bg-white border-t border-gray-300 mt-4  flex justify-end gap-4 z-999 py-3">
//         <button
//           type="button"
//           onClick={onSuccess}
//           className="px-6 py-2 border border-gray-300 rounded-sm text-gray-800"
//         >
//           Cancel
//         </button>

//         <button
//           type="submit"
//           disabled={loading}
//           className="px-8 flex place-items-center justify-center gap-1 py-2 bg-blue-600 text-white rounded-sm shadow hover:bg-blue-700 disabled:opacity-50 "
//         >
//           {editingAddress ? (
//             <>
//               {" "}
//               <MdUpdate size={16} />{" "}
//               {loading ? "Updating..." : "Update Address"}{" "}
//             </>
//           ) : (
//             <>
//               {" "}
//               <Save size={16} /> {loading ? "Saving..." : "Save Address"}
//             </>
//           )}
//         </button>
//       </div>
//     </form>
//   );
// };

// export default AddAddressForm;

import React, { useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useOutletContext } from "react-router-dom";
import { State, City } from "country-state-city";
import CreatableSelect from "react-select/creatable";
import Select from "react-select";
import { motion } from "framer-motion";
import {
  UserRound,
  Phone,
  Mail,
  House,
  MapPin,
  Building2,
  MapPinned,
  Hash,
  BriefcaseBusiness,
  Star,
  ShieldCheck,
  Check,
  LoaderCircle,
  ArrowRight,
  Save,
  Navigation,
  Plus,
} from "lucide-react";
import { AppContext } from "../../../../../../../../Context/Global_Context";

// -----------------------------------------------------------------------------
// Styles
// -----------------------------------------------------------------------------

const inputClass =
  "w-full h-11 rounded-md border border-slate-400 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10";

const labelClass =
  "mb-1  text-[11px] font-bold uppercase tracking-wide text-slate-600";

const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: "44px",
    borderRadius: "6px",
    borderColor: state.isFocused ? "#059669" : "#62748E",
    boxShadow: state.isFocused ? "0 0 0 3px rgba(5,150,105,0.10)" : "none",
    "&:hover": {
      borderColor: "#059669",
    },
    fontSize: "13px",
    cursor: "pointer",
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "2px 12px",
  }),
  placeholder: (base) => ({
    ...base,
    color: "#94a3b8",
  }),
  menu: (base) => ({
    ...base,
    zIndex: 1005,
    borderRadius: "12px",
    overflow: "hidden",
    fontSize: "13px",
  }),
  menuPortal: (base) => ({
    ...base,
    zIndex: 1005,
  }),
  option: (base, state) => ({
    ...base,
    cursor: "pointer",
    backgroundColor: state.isSelected
      ? "#047857"
      : state.isFocused
        ? "#ecfdf5"
        : "white",
    color: state.isSelected ? "white" : "#334155",
    padding: "10px 14px",
  }),
};

// -----------------------------------------------------------------------------
// Reusable field
// -----------------------------------------------------------------------------

const FormField = ({
  label,
  icon: Icon,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  maxLength,
  error,
  inputMode,
}) => (
  <div className="min-w-0">
    <label htmlFor={name} className={labelClass}>
      {label} {required && <span className="text-red-500">*</span>}
    </label>

    <div className="relative">
      {Icon && (
        <Icon
          size={17}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
        />
      )}

      <input
        id={name}
        name={name}
        type={type}
        value={value ?? ""}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        inputMode={inputMode}
        className={`${inputClass} ${Icon ? "pl-10" : ""} ${
          error
            ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
            : ""
        }`}
      />
    </div>

    {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
  </div>
);

// -----------------------------------------------------------------------------
// Section header
// -----------------------------------------------------------------------------

const SectionHeading = ({ number, title, description, icon: Icon }) => (
  <div className="flex items-start gap-1 mb-5">
    <div className="w-10 h-10 shrink-0 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
      <Icon size={19} />
    </div>

    <div className="min-w-0">
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold tracking-widest text-emerald-700">
          STEP {number}
        </span>
        <span className="w-5 h-px bg-emerald-200" />
      </div>

      <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
        {title}
      </h3>

      <p className="text-xs text-slate-500 mt-1">{description}</p>
    </div>
  </div>
);

// -----------------------------------------------------------------------------
// Main form
// -----------------------------------------------------------------------------

const AddAddressForm = ({ onSuccess, editingAddress }) => {
  const { backendUrl, setClient } = useContext(AppContext);
  const { client } = useOutletContext();

  const [loading, setLoading] = useState(false);
  const [loadingPincode, setLoadingPincode] = useState(false);
  const [pincodeOptions, setPincodeOptions] = useState([]);
  const [formErrors, setFormErrors] = useState({});

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    line1: "",
    line2: "",
    state: "",
    city: "",
    pincode: "",
    label: "Home",
    isDefault: false,
  });

  // ---------------------------------------------------------------------------
  // Initialize form for add/edit
  // ---------------------------------------------------------------------------

  useEffect(() => {
    setFormData({
      fullName: editingAddress?.fullName || client?.fullName || "",
      phone: editingAddress?.phone || client?.phone || "",
      email: editingAddress?.email || client?.email || "",
      line1: editingAddress?.line1 || "",
      line2: editingAddress?.line2 || "",
      state: editingAddress?.state || "",
      city: editingAddress?.city || "",
      pincode: editingAddress?.pincode || "",
      label: editingAddress?.label || "Home",
      isDefault: Boolean(editingAddress?.isDefault),
    });

    setFormErrors({});
  }, [editingAddress, client]);

  // ---------------------------------------------------------------------------
  // Location data
  // ---------------------------------------------------------------------------

  const states = useMemo(
    () =>
      State.getStatesOfCountry("IN").map((state) => ({
        value: state.isoCode,
        label: state.name,
      })),
    [],
  );

  const selectedState = useMemo(
    () => states.find((state) => state.label === formData.state) || null,
    [states, formData.state],
  );

  const cities = useMemo(() => {
    if (!selectedState) return [];

    return City.getCitiesOfState("IN", selectedState.value).map((city) => ({
      value: city.name,
      label: city.name,
    }));
  }, [selectedState]);

  const selectedCity = useMemo(
    () => cities.find((city) => city.value === formData.city) || null,
    [cities, formData.city],
  );

  // ---------------------------------------------------------------------------
  // Pincode lookup
  // ---------------------------------------------------------------------------

  useEffect(() => {
    if (!formData.city) {
      setPincodeOptions([]);
      return;
    }

    const controller = new AbortController();

    const fetchPincodes = async () => {
      try {
        setLoadingPincode(true);

        const response = await axios.get(
          `https://api.postalpincode.in/postoffice/${encodeURIComponent(formData.city)}`,
          { signal: controller.signal },
        );

        const postOffices = response.data?.[0]?.PostOffice || [];

        const uniquePincodes = [
          ...new Set(postOffices.map((office) => office.Pincode)),
        ];

        setPincodeOptions(
          uniquePincodes.map((pincode) => ({
            value: pincode,
            label: pincode,
          })),
        );
      } catch (error) {
        if (error.name !== "CanceledError") {
          console.error("[Pincode Lookup Error]", error);
          setPincodeOptions([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingPincode(false);
        }
      }
    };

    fetchPincodes();

    return () => controller.abort();
  }, [formData.city]);

  // ---------------------------------------------------------------------------
  // Change handlers
  // ---------------------------------------------------------------------------

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setFormErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const handleStateChange = (option) => {
    setFormData((previous) => ({
      ...previous,
      state: option?.label || "",
      city: "",
      pincode: "",
    }));

    setFormErrors((previous) => ({
      ...previous,
      state: "",
      city: "",
      pincode: "",
    }));
  };

  const handleCityChange = (option) => {
    setFormData((previous) => ({
      ...previous,
      city: option?.value || "",
      pincode: "",
    }));

    setFormErrors((previous) => ({
      ...previous,
      city: "",
      pincode: "",
    }));
  };

  const handlePincodeChange = (option) => {
    setFormData((previous) => ({
      ...previous,
      pincode: option?.value || "",
    }));

    setFormErrors((previous) => ({
      ...previous,
      pincode: "",
    }));
  };

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  const validateForm = () => {
    const errors = {};

    if (formData.fullName.trim().length < 3) {
      errors.fullName = "Enter a valid full name";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      errors.phone = "Enter a valid 10-digit mobile number";
    }

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      errors.email = "Enter a valid email address";
    }

    if (!formData.line1.trim()) {
      errors.line1 = "House / flat number is required";
    }

    if (!formData.state) {
      errors.state = "Select a state";
    }

    if (!formData.city) {
      errors.city = "Select a city";
    }

    if (!/^\d{6}$/.test(formData.pincode.trim())) {
      errors.pincode = "Enter a valid 6-digit pincode";
    }

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  };

  // ---------------------------------------------------------------------------
  // Submit
  // ---------------------------------------------------------------------------

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading || !validateForm()) return;

    try {
      setLoading(true);

      const isEditMode = Boolean(editingAddress);

      const url = isEditMode
        ? `${backendUrl}/api/clientAuth/client/addresses/${editingAddress._id}`
        : `${backendUrl}/api/clientAuth/client/addresses`;

      const response = await axios({
        method: isEditMode ? "put" : "post",
        url,
        data: {
          ...formData,
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          line1: formData.line1.trim(),
          line2: formData.line2.trim(),
          pincode: formData.pincode.trim(),
        },
        withCredentials: true,
      });

      if (!response.data?.success) {
        throw new Error(response.data?.message || "Unable to save address");
      }

      if (response.data.updatedAddresses) {
        setClient?.((previous) => ({
          ...previous,
          addresses: response.data.updatedAddresses,
        }));
      }

      toast.success(
        isEditMode
          ? "Address updated successfully"
          : "Address added successfully",
      );

      onSuccess?.();
    } catch (error) {
      console.error("[Save Address Error]", error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to save address",
      );
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------------------------------------------------
  // Address types
  // ---------------------------------------------------------------------------

  const addressTypes = [
    {
      value: "Home",
      icon: House,
      description: "Personal residence",
    },
    {
      value: "Work",
      icon: BriefcaseBusiness,
      description: "Office address",
    },
    {
      value: "Other",
      icon: Building2,
      description: "Other location",
    },
  ];

  // ---------------------------------------------------------------------------
  // UI
  // ---------------------------------------------------------------------------

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Top introduction */}
      <div className="relative overflow-hidden rounded-md bg-gradient-to-br from-[#173c2d] via-[#176044] to-[#16805c] p-2 sm:p-2 text-white">
        <div className="absolute -right-10 -top-16 w-48 h-48 rounded-full border-[25px] border-white/5" />
        <div className="absolute right-16 -bottom-16 w-36 h-36 rounded-full bg-white/5" />

        <div className="relative flex items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-emerald-100 text-[10px] font-bold uppercase tracking-[0.18em]">
              <MapPinned size={14} />
              Delivery information
            </div>

            <h2 className="mt-3 text-xl sm:text-2xl font-extrabold tracking-tight">
              {editingAddress
                ? "Update your location"
                : "Where should we deliver?"}
            </h2>

            <p className="mt-2 max-w-md text-xs sm:text-sm text-emerald-50/80 leading-5">
              {editingAddress
                ? "Keep your delivery details accurate and up to date."
                : "Add your details once and enjoy a quicker checkout every time."}
            </p>
          </div>

          <div className="hidden sm:flex w-16 h-16 rounded-2xl bg-white/10 border border-white/10 items-center justify-center shrink-0">
            <Navigation size={29} className="text-emerald-100" />
          </div>
        </div>

        <div className="relative mt-5 flex flex-wrap items-center gap-3 text-[10px] font-semibold text-emerald-50/80">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={13} />
            Secure information
          </span>
          <span className="w-1 h-1 rounded-full bg-emerald-200/60" />
          <span>Accurate delivery details</span>
        </div>
      </div>

      {/* Contact information */}
      <section className="rounded-md border border-slate-200 bg-white p-2 sm:p-2">
        <SectionHeading
          number="01"
          title="Contact information"
          description="Who should receive the order?"
          icon={UserRound}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Full name"
            icon={UserRound}
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter recipient name"
            required
            error={formErrors.fullName}
          />

          <FormField
            label="Mobile number"
            icon={Phone}
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            inputMode="numeric"
            maxLength={10}
            required
            error={formErrors.phone}
          />

          <div className="sm:col-span-2">
            <FormField
              label="Email address"
              icon={Mail}
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              error={formErrors.email}
            />
          </div>
        </div>
      </section>

      {/* Address information */}
      <section className="rounded-md border border-slate-200 bg-white p-2 sm:p-2">
        <SectionHeading
          number="02"
          title="Delivery location"
          description="Enter your complete delivery address."
          icon={MapPin}
        />

        <div className="space-y-4">
          <FormField
            label="Flat / House / Building"
            icon={House}
            name="line1"
            value={formData.line1}
            onChange={handleChange}
            placeholder="House number, apartment or building"
            required
            error={formErrors.line1}
          />

          <FormField
            label="Street / Area / Landmark"
            icon={Building2}
            name="line2"
            value={formData.line2}
            onChange={handleChange}
            placeholder="Street, area, landmark (optional)"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>
                State <span className="text-red-500">*</span>
              </label>

              <Select
                options={states}
                value={selectedState}
                onChange={handleStateChange}
                placeholder="Choose state"
                styles={selectStyles}
                menuPortalTarget={
                  typeof document !== "undefined" ? document.body : null
                }
                menuPosition="fixed"
                isClearable
              />

              {formErrors.state && (
                <p className="mt-1.5 text-xs text-red-500">
                  {formErrors.state}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>
                City / District <span className="text-red-500">*</span>
              </label>

              <Select
                options={cities}
                value={selectedCity}
                onChange={handleCityChange}
                placeholder={
                  formData.state ? "Choose city" : "Select state first"
                }
                isDisabled={!formData.state}
                styles={selectStyles}
                menuPortalTarget={
                  typeof document !== "undefined" ? document.body : null
                }
                menuPosition="fixed"
                isClearable
              />

              {formErrors.city && (
                <p className="mt-1.5 text-xs text-red-500">{formErrors.city}</p>
              )}
            </div>
          </div>

          <div>
            <label className={labelClass}>
              PIN code <span className="text-red-500">*</span>
            </label>

            <CreatableSelect
              options={pincodeOptions}
              value={
                formData.pincode
                  ? {
                      value: formData.pincode,
                      label: formData.pincode,
                    }
                  : null
              }
              onChange={handlePincodeChange}
              placeholder={
                formData.city
                  ? "Select or type 6-digit PIN code"
                  : "Select city first"
              }
              isDisabled={!formData.city}
              isLoading={loadingPincode}
              formatCreateLabel={(value) => `Use PIN code "${value}"`}
              styles={selectStyles}
              menuPortalTarget={
                typeof document !== "undefined" ? document.body : null
              }
              menuPosition="fixed"
              isClearable
              isValidNewOption={(value) => /^\d{6}$/.test(value)}
            />

            {formErrors.pincode && (
              <p className="mt-1.5 text-xs text-red-500">
                {formErrors.pincode}
              </p>
            )}

            <p className="mt-2 text-[11px] text-slate-400 flex items-center gap-1.5">
              <MapPin size={12} />
              {loadingPincode
                ? "Finding available PIN codes..."
                : "PIN codes are suggested based on your selected city. You can also enter one manually."}
            </p>
          </div>
        </div>
      </section>

      {/* Address type */}
      <section className="rounded-md border border-slate-200 bg-white p-2 sm:p-2">
        <SectionHeading
          number="03"
          title="Save address as"
          description="Choose a label to identify this location."
          icon={Building2}
        />

        <div className="grid grid-cols-3 gap-2.5">
          {addressTypes.map((type) => {
            const Icon = type.icon;
            const active = formData.label === type.value;

            return (
              <button
                type="button"
                key={type.value}
                onClick={() =>
                  setFormData((previous) => ({
                    ...previous,
                    label: type.value,
                  }))
                }
                className={`relative flex flex-col items-center text-center gap-2 rounded-xl border p-3 sm:p-4 transition-all ${
                  active
                    ? "border-emerald-600 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-600/10"
                    : "border-slate-200 bg-white text-slate-500 hover:border-emerald-300 hover:bg-emerald-50/40"
                }`}
              >
                {active && (
                  <span className="absolute right-2 top-2 w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center">
                    <Check size={12} />
                  </span>
                )}

                <Icon size={22} />

                <span className="text-xs sm:text-sm font-bold">
                  {type.value}
                </span>

                <span className="hidden sm:block text-[10px] opacity-70">
                  {type.description}
                </span>
              </button>
            );
          })}
        </div>

        {/* Default address */}
        <button
          type="button"
          onClick={() =>
            setFormData((previous) => ({
              ...previous,
              isDefault: !previous.isDefault,
            }))
          }
          className={`mt-5 w-full flex items-center justify-between gap-3 p-4 rounded-xl border text-left transition ${
            formData.isDefault
              ? "border-emerald-300 bg-emerald-50/70"
              : "border-slate-200 bg-slate-50 hover:bg-slate-100"
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                formData.isDefault
                  ? "bg-emerald-700 text-white"
                  : "bg-white text-slate-500 border border-slate-200"
              }`}
            >
              <Star
                size={17}
                fill={formData.isDefault ? "currentColor" : "none"}
              />
            </div>

            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-800">
                Make this my primary address
              </p>
              <p className="text-[10px] sm:text-xs text-slate-500 mt-1">
                Use this address by default during checkout.
              </p>
            </div>
          </div>

          <span
            className={`w-10 h-6 rounded-full p-1 shrink-0 transition ${
              formData.isDefault ? "bg-emerald-600" : "bg-slate-300"
            }`}
          >
            <span
              className={`block w-4 h-4 rounded-full bg-white shadow transition-transform ${
                formData.isDefault ? "translate-x-4" : ""
              }`}
            />
          </span>
        </button>
      </section>

      {/* Action footer */}
      <div className="sticky bottom-0 z-10 -mx-4 sm:-mx-6 px-4 sm:px-6 py-4 bg-white/95 backdrop-blur-xl border-t border-slate-200 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
        <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-400">
          <ShieldCheck size={15} className="text-emerald-700" />
          Your address information is protected
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto min-w-[190px] h-12 rounded-md bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white px-6 flex items-center justify-center gap-2 text-sm font-bold shadow-lg shadow-emerald-900/10 transition active:scale-[0.98]"
        >
          {loading ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              {editingAddress ? "Updating..." : "Saving..."}
            </>
          ) : (
            <>
              {editingAddress ? <Save size={17} /> : <Plus size={18} />}

              {editingAddress ? "Update address" : "Save address"}

              <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default AddAddressForm;
