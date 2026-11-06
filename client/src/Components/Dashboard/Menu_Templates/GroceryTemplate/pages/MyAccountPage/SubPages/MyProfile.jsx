// import React, { useContext, useEffect, useState } from "react";
// import {
//   useLocation,
//   useNavigate,
//   useOutletContext,
//   useParams,
// } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { AppContext } from "../../../../../../../../Context/Global_Context";
// import Lottie from "lottie-react";
// import emptyProfile from "../../../../../../../assets/Lottie_Animation/empty_wishlist.json";
// import { FiUserPlus, FiLogIn } from "react-icons/fi";
// import { Delete, Menu, Save } from "lucide-react";

// const MyProfile = () => {
//   const { Shop, client, fetchClient, setSidebarOpen, lastSegment } =
//     useOutletContext();
//   let { backendUrl, signUpToggle, setSignUpToggle } = useContext(AppContext);

//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     gender: "male",
//   });

//   const [loading, setLoading] = useState(false);

//   /* ------------ SYNC WHEN CLIENT LOADS ------------ */
//   useEffect(() => {
//     if (client) {
//       setFormData({
//         fullName: client.fullName || "",
//         email: client.email || "",
//         phone: client.phone || "",
//         gender: client.gender || "male",
//       });
//     }
//   }, [client]);

//   /* ------------ INPUT CHANGE ------------ */
//   const handleChange = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   /* ------------ SAVE PROFILE ------------ */
//   const handleSave = async () => {
//     try {
//       if (!formData.fullName || formData.fullName.length < 3) {
//         return toast.error("Name must be at least 3 characters");
//       }

//       const phoneRegex = /^[6-9]\d{9}$/;
//       if (!phoneRegex.test(formData.phone)) {
//         return toast.error("Enter valid 10-digit mobile number");
//       }

//       setLoading(true);
//       const toastId = toast.loading("Updating profile...");

//       const hostname = window.location.hostname
//         .replace(/^www\./, "")
//         .toLowerCase();

//       const pathParts = window.location.pathname.split("/").filter(Boolean);

//       const shopUsername = pathParts[0] || "";

//       const res = await axios.put(
//         `${backendUrl}/api/clientAuth/client/update-profile`,
//         {
//           fullName: formData.fullName.trim(),
//           phone: formData.phone,
//           gender: formData.gender,
//         },
//         {
//           withCredentials: true,
//           headers: {
//             "x-tenant-host": hostname,
//             "x-tenant-path": shopUsername,
//           },
//         },
//       );

//       toast.dismiss(toastId);

//       if (!res.data.success) {
//         return toast.error(res.data.message);
//       }

//       toast.success("Profile updated successfully");
//       await fetchClient();
//     } catch (err) {
//       toast.error(err?.response?.data?.message || "Update failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const EmptyProfile = ({ Shop }) => {
//     const navigate = useNavigate();

//     const buildPath = (path) => {
//       const hostname = window.location.hostname
//         .replace(/^www\./, "")
//         .toLowerCase();

//       const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

//       return isMain ? `/${Shop?.shopUsername}${path}` : path;
//     };

//     return (
//       <div className="w-full min-h-[75vh] flex items-center justify-center sm:px-4 bg-gray-50 relative">
//         <button
//           onClick={() => setSidebarOpen(true)}
//           className="bg-white border text-gray-700 border-gray-200 fixed top-20 left-2
//  p-2 rounded-sm
//     hover:bg-gray-100 active:scale-95 transition flex place-items-center justify-start gap-2"
//         >
//           <Menu size={20} /> <span>My {lastSegment}</span>
//         </button>
//         <div className="sm:max-w-xl w-full bg-white border border-gray-100  p-2 sm:p-10 text-center flex flex-col items-center rounded-md">
//           {/* Animation */}
//           <div className="w-56 sm:w-72 mb-6">
//             <Lottie animationData={emptyProfile} loop autoplay />
//           </div>

//           {/* Heading */}
//           <h2 className="text-2xl font-semibold text-gray-800 mb-3">
//             You’re Not Signed In
//           </h2>

//           {/* Description */}
//           <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-8 max-w-md">
//             Create an account to manage orders, save addresses, track
//             deliveries, and enjoy a faster checkout experience.
//           </p>

//           {/* CTA Section */}
//           <div className="flex flex-row sm:flex-row gap-4 w-full justify-center">
//             {/* Primary Signup */}
//             <button
//               onClick={() => setSignUpToggle(true)}
//               className="group flex items-center justify-center gap-2
//               bg-gradient-to-r from-[#80AB5E] to-[#63854a]
//               hover:from-[#6f964f] hover:to-[#55753e]
//               text-white px-8 py-3 rounded-sm text-sm font-semibold
//               shadow-md transition-all duration-300 active:scale-[0.98]"
//             >
//               <FiUserPlus size={16} />
//               Create Account
//             </button>

//             {/* Secondary Login */}
//             <button
//               onClick={() => setSignUpToggle(true)}
//               className="flex items-center justify-center gap-2
//               px-8 py-3 rounded-sm text-sm font-medium
//               border border-gray-300 text-gray-700
//               hover:bg-gray-100 transition"
//             >
//               <FiLogIn size={16} />
//               Login
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   if (client == null) {
//     return <EmptyProfile Shop={Shop} />;
//   }

//   return (
//     <div className="max-w-6xl mx-auto bg-white p-2 md:p-2">
//       <div className="flex items-center gap-3 mb-6 md:hidden">
//         <button
//           onClick={() => setSidebarOpen(true)}
//           className="bg-white border border-gray-200
//     shadow-sm p-2 rounded-lg
//     hover:bg-gray-100 active:scale-95 transition"
//         >
//           <Menu size={20} />
//         </button>

//         <div>
//           <h2 className="text-lg font-semibold">My Profile</h2>
//           <p className="text-xs text-gray-500">
//             Manage your personal information
//           </p>
//         </div>
//       </div>

//       {/* FORM */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Name */}
//         <div>
//           <label className="text-sm font-medium text-gray-600">Name *</label>
//           <input
//             type="text"
//             name="fullName"
//             value={formData.fullName}
//             onChange={handleChange}
//             className="mt-2 w-full border border-gray-300 rounded-md px-4 py-2
//               focus:ring-1 focus:ring-blue-500 outline-none"
//           />
//         </div>

//         {/* Email */}
//         <div>
//           <label className="text-sm font-medium text-gray-600">Email</label>
//           <input
//             type="email"
//             value={formData.email}
//             disabled
//             className="mt-2 w-full border border-gray-300  rounded-md px-4 py-2 cursor-none bg-gray-100"
//           />
//         </div>

//         {/* Mobile */}
//         <div>
//           <label className="text-sm font-medium text-gray-600">
//             Mobile No *
//           </label>
//           <div className="flex mt-2">
//             <span className="px-4 py-2 bg-gray-100 border border-gray-300  border-r-0 rounded-l-md text-sm">
//               +91
//             </span>
//             <input
//               type="text"
//               name="phone"
//               value={formData.phone}
//               onChange={handleChange}
//               className="w-full border border-gray-300 rounded-r-md px-4 py-2
//                 focus:ring-1 focus:ring-blue-500 outline-none"
//             />
//           </div>
//         </div>

//         {/* Gender */}
//         <div>
//           <label className="text-sm font-medium text-gray-600">
//             Gender (optional)
//           </label>

//           <div className="flex gap-6 mt-3">
//             {["male", "female", "other"].map((g) => (
//               <label key={g} className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="radio"
//                   name="gender"
//                   value={g}
//                   checked={formData.gender === g}
//                   onChange={handleChange}
//                   className="accent-blue-600 w-4 h-4"
//                 />
//                 <span className="capitalize text-sm text-gray-700">{g}</span>
//               </label>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* ACTIONS */}
//       <div className="mt-10 flex flex-row md:flex-row justify-between gap-4">
//         <button
//           className="px-3 py-2 sm:px-6 sm:py-2 border border-red-500 text-red-600 rounded-sm
//           hover:bg-red-50 transition flex place-items-center justify-center gap-2 text-sm"
//         >
//           <Delete size={16} /> Delete Account
//         </button>

//         <button
//           onClick={handleSave}
//           disabled={loading}
//           className={`px-3 flex place-items-center justify-center gap-2 py-2 sm:px-8 sm:py-2 bg-blue-600 text-white rounded-sm shadow-md text-sm
//             transition ${
//               loading ? "opacity-70 cursor-not-allowed" : "hover:bg-blue-700"
//             }`}
//         >
//           <Save size={16} />
//           {loading ? "Saving..." : "Save Changes"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default MyProfile;

import React, { useContext, useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  Camera,
  Save,
  Menu,
  LockKeyhole,
  CheckCircle2,
  User,
  Venus,
  Mars,
  CircleUserRound,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { AppContext } from "../../../../../../../../Context/Global_Context";
import Lottie from "lottie-react";
import emptyProfile from "../../../../../../../assets/Lottie_Animation/empty_wishlist.json";

const GENDER_OPTIONS = [
  { value: "male", label: "Male", icon: Mars },
  { value: "female", label: "Female", icon: Venus },
  { value: "other", label: "Other", icon: CircleUserRound },
];

const getInitials = (name = "") => {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (!words.length) return "U";

  return words.length > 1
    ? `${words[0][0]}${words[1][0]}`.toUpperCase()
    : words[0].slice(0, 2).toUpperCase();
};

const MyProfile = () => {
  const { Shop, client, fetchClient, setSidebarOpen } = useOutletContext();

  const { backendUrl, setSignUpToggle } = useContext(AppContext);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "male",
  });

  const [loading, setLoading] = useState(false);

  // Sync profile data whenever client details are updated
  useEffect(() => {
    if (!client) return;

    setFormData({
      fullName: client.fullName || "",
      email: client.email || "",
      phone: client.phone || "",
      gender: client.gender || "male",
    });
  }, [client]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePhoneChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);

    setFormData((prev) => ({
      ...prev,
      phone: digits,
    }));
  };

  const validateForm = () => {
    const name = formData.fullName.trim();

    if (name.length < 3) {
      toast.error("Name must contain at least 3 characters");
      return false;
    }

    if (name.length > 80) {
      toast.error("Name cannot exceed 80 characters");
      return false;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      toast.error("Enter a valid 10-digit mobile number");
      return false;
    }

    if (!["male", "female", "other"].includes(formData.gender)) {
      toast.error("Please select a valid gender");
      return false;
    }

    return true;
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (loading || !validateForm()) return;

    setLoading(true);

    const toastId = toast.loading("Updating your profile...");

    try {
      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();

      const isMainDomain =
        hostname === "localhost" || hostname === "onlineshop4u.in";

      const pathParts = window.location.pathname.split("/").filter(Boolean);

      const tenantPath = isMainDomain
        ? pathParts[0] || Shop?.shopUsername || ""
        : Shop?.shopUsername || "";

      const res = await axios.put(
        `${backendUrl}/api/clientAuth/client/update-profile`,
        {
          fullName: formData.fullName.trim(),
          phone: formData.phone,
          gender: formData.gender,
        },
        {
          withCredentials: true,
          headers: {
            "x-tenant-host": hostname,
            "x-tenant-path": tenantPath,
          },
        },
      );

      if (!res.data?.success) {
        throw new Error(res.data?.message || "Profile update failed");
      }

      if (fetchClient) {
        await fetchClient();
      }

      toast.success("Profile updated successfully", {
        id: toastId,
      });
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to update profile",
        { id: toastId },
      );
    } finally {
      setLoading(false);
    }
  };

  // Empty profile / authentication state
  if (!client) {
    return (
      <div className="relative flex min-h-[65vh] w-full items-center justify-center overflow-hidden rounded-3xl border border-gray-100 bg-white px-4 py-10 sm:px-8">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#edf3e8] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#f2f6ed] blur-3xl" />

        <div className="relative z-10 mx-auto w-full max-w-lg text-center">
          <button
            type="button"
            onClick={() => setSidebarOpen?.(true)}
            className="absolute -top-6 left-0 inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-600 shadow-sm md:hidden"
          >
            <Menu size={16} />
            Account Menu
          </button>

          <div className="mx-auto mb-5 h-52 w-52 sm:h-64 sm:w-64">
            <Lottie animationData={emptyProfile} loop autoplay />
          </div>

          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#edf3e8] px-3 py-1.5 text-xs font-bold text-[#63854a]">
            <LockKeyhole size={13} />
            Account access required
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            Welcome back!
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
            Sign in or create your account to manage your personal details,
            track orders, save delivery addresses and enjoy a smoother shopping
            experience.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setSignUpToggle(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#63854a] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#63854a]/20 transition hover:bg-[#52713e] active:scale-[0.98]"
            >
              <UserRound size={17} />
              Sign In / Create Account
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const initials = getInitials(formData.fullName);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 pb-5">
      {/* Profile Hero */}
      <section className="relative block sm:hidden overflow-hidden rounded-sm bg-gradient-to-br from-[#1e3523] via-[#365538] to-[#63854a] p-5 text-white shadow-lg shadow-[#63854a]/10 sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/[0.05]" />
        <div className="pointer-events-none absolute -bottom-32 right-1/4 h-64 w-64 rounded-full bg-white/[0.04] blur-2xl" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div className="relative shrink-0">
              <div className="flex h-[76px] w-[76px] items-center justify-center rounded-3xl border border-white/20 bg-white/15 text-2xl font-extrabold shadow-inner backdrop-blur-sm sm:h-24 sm:w-24 sm:text-3xl">
                {initials}
              </div>

              <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-[#365538] bg-[#b7df8c] text-[#365538]">
                <CheckCircle2 size={14} />
              </span>
            </div>

            <div className="min-w-0">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/65">
                  Customer profile
                </span>
                <Sparkles size={14} className="text-[#d5e9a9]" />
              </div>

              <h1 className="truncate text-xl font-extrabold tracking-tight sm:text-2xl">
                {formData.fullName || "My Profile"}
              </h1>

              <p className="mt-1 truncate text-xs text-white/70 sm:text-sm">
                {formData.email || "Manage your personal information"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 backdrop-blur-sm sm:self-center">
            <ShieldCheck size={17} className="text-[#c7e7a5]" />
            <span className="text-xs font-bold text-white">
              Account Details
            </span>
          </div>
        </div>

        <div className="relative mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
              Account
            </p>
            <p className="mt-1 text-sm font-bold">Personal</p>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
              Mobile
            </p>
            <p className="mt-1 text-sm font-bold">
              {formData.phone ? "+91 " + formData.phone : "Not added"}
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
              Shop
            </p>
            <p className="mt-1 truncate text-sm font-bold">
              {Shop?.shopName || "My Store"}
            </p>
          </div>
        </div>
      </section>

      {/* Profile Form */}
      <form onSubmit={handleSave} className="space-y-2">
        {/* Personal Information */}
        <section className="overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
          {/* <div className="flex items-center gap-3 border-b border-gray-100 px-2 py-2 sm:px-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#edf3e8] text-[#63854a]">
              <UserRound size={21} />
            </div>

            <div>
              <h2 className="text-base font-extrabold text-gray-900">
                Personal Information
              </h2>
              <p className="mt-0.5 text-xs text-gray-400">
                Update your basic profile details
              </p>
            </div>
          </div> */}

          <div className="grid grid-cols-1 gap-x-6 gap-y-6 p-2 sm:p-2 md:grid-cols-2">
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-xs font-bold text-gray-700"
              >
                Full Name <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <User
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  maxLength={80}
                  required
                  className="h-12 w-full rounded-md border border-gray-300 bg-gray-50/70 pl-11 pr-4 text-sm font-medium text-gray-800 outline-none transition placeholder:font-normal placeholder:text-gray-400 hover:border-gray-300 focus:border-[#80ab5e] focus:bg-white focus:ring-4 focus:ring-[#80ab5e]/10"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-bold text-gray-700"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  disabled
                  className="h-12 w-full cursor-not-allowed rounded-md border border-gray-300 bg-gray-100 pl-11 pr-11 text-sm font-medium text-gray-500 outline-none"
                />

                <LockKeyhole
                  size={15}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
              </div>

              <p className="mt-2 text-[11px] text-gray-400">
                Email address cannot be changed here.
              </p>
            </div>

            {/* Mobile */}
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-xs font-bold text-gray-700"
              >
                Mobile Number <span className="text-red-500">*</span>
              </label>

              <div className="flex h-12 overflow-hidden rounded-md border border-gray-300 bg-gray-50/70 transition hover:border-gray-300 focus-within:border-[#80ab5e] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#80ab5e]/10">
                <span className="flex shrink-0 items-center gap-1.5 border-r border-gray-300 bg-gray-100 px-3 text-sm font-bold text-gray-600">
                  <Phone size={15} />
                  +91
                </span>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  required
                  className="min-w-0 flex-1 bg-transparent px-3 text-sm font-medium text-gray-800 outline-none placeholder:font-normal placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Gender */}
            <div>
              <label className="mb-2 block text-xs font-bold text-gray-700">
                Gender{" "}
                <span className="font-normal text-gray-400">(Optional)</span>
              </label>

              <div className="grid grid-cols-3 gap-2">
                {GENDER_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const selected = formData.gender === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          gender: option.value,
                        }))
                      }
                      aria-pressed={selected}
                      className={`flex h-12 items-center justify-center gap-2 rounded-md border px-2 text-xs font-bold transition-all ${
                        selected
                          ? "border-[#80ab5e] bg-[#edf3e8] text-[#54783d] shadow-sm"
                          : "border-gray-300 bg-gray-50/70 text-gray-500 hover:border-gray-300 hover:bg-white"
                      }`}
                    >
                      <Icon size={16} />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Account Security Info */}
        <section className="flex items-start gap-3 rounded-2xl border border-[#e5eddc] bg-[#f4f8ef] p-4 sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#63854a] shadow-sm">
            <ShieldCheck size={20} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-800">
              Your information is protected
            </h3>
            <p className="mt-1 text-xs leading-5 text-gray-500">
              Your personal details are used to manage your account and provide
              a better shopping experience.
            </p>
          </div>
        </section>

        {/* Save Actions */}
        <div className="flex flex-col-reverse gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-center text-[11px] text-gray-400 sm:text-left">
            Make sure your details are accurate before saving.
          </p>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#63854a] px-7 text-sm font-bold text-white shadow-lg shadow-[#63854a]/15 transition hover:bg-[#52713e] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Saving Changes...
              </>
            ) : (
              <>
                <Save size={17} />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MyProfile;
