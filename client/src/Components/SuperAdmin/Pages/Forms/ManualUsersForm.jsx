// import { useState, useContext, useRef, useEffect } from "react";
// import axios from "axios";
// import { AppContext } from "../../../../../Context/Global_Context";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast } from "react-hot-toast";

// export default function ManualUsersForm({
//   isOpen,
//   onClose,
//   onUserAdded,
//   fetchUsers,
// }) {
//   let { backendUrl } = useContext(AppContext);
//   const modalRef = useRef(null);

//   const [formData, setFormData] = useState({
//     firstname: "",
//     username: "",
//     email: "",
//     mobilenumber: "",
//     password: "",
//       role: "user",   // default
//     isVerified: false,
//   });

//   const [loading, setLoading] = useState(false);

//   // ✅ Close on outside click
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (modalRef.current && !modalRef.current.contains(e.target)) {
//         onClose();
//       }
//     };

//     if (isOpen) {
//       document.addEventListener("mousedown", handleClickOutside);
//     } else {
//       document.removeEventListener("mousedown", handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [isOpen, onClose]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleToggle = () => {
//     setFormData({ ...formData, isVerified: !formData.isVerified });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
// try {
//   const res = await axios.post(
//     `${backendUrl}/api/auth/client/register`,
//     formData
//   );

//   if (res.data.success) {
//     fetchUsers();
//     if (typeof onUserAdded === "function") {
//       onUserAdded(res.data.data);
//     }

//     toast.success("✅ User created successfully!");
//     onClose();
//   }
// } catch (err) {
//   console.error("Error adding user:", err);
//   toast.error(err.response?.data?.message || "❌ Error adding user");
// } finally {
//   setLoading(false);
// }

//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <motion.div
//           className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//         >
//           <motion.div
//             ref={modalRef}
//             initial={{ y: 50, opacity: 0, scale: 0.95 }}
//             animate={{ y: 0, opacity: 1, scale: 1 }}
//             exit={{ y: 50, opacity: 0, scale: 0.95 }}
//             transition={{ duration: 0.3, ease: "easeOut" }}
//             className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6"
//           >
//             {/* Header */}
//             <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
//               Add New User
//             </h2>
//             <p className="text-sm text-gray-500 mb-4">
//               Fill the details below to manually add a new user.
//             </p>

//             {/* Form */}
//             <form onSubmit={handleSubmit} className="space-y-4">
//               {/* First + Last Name */}
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     UserName
//                   </label>
//                   <input
//                     type="text"
//                     name="username"
//                     placeholder=""
//                     value={formData.username}
//                     onChange={handleChange}
//                     required
//                     className="w-full mt-1 px-3 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
//                   />
//                 </div>
//                 <div>
//                   <label className="text-sm font-medium text-gray-600">
//                     FullName
//                   </label>
//                   <input
//                     type="text"
//                     name="firstname"
//                     placeholder=""
//                     value={formData.firstname}
//                     onChange={handleChange}
//                     required
//                     className="w-full mt-1 px-3 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
//                   />
//                 </div>
//               </div>

//               {/* Email */}
//               <div>
//                 <label className="text-sm font-medium text-gray-600">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   placeholder="user@example.com"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full mt-1 px-3 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:outline-none placeholder:text-gray-400"
//                 />
//               </div>

//               {/* Mobile */}
//               <div>
//                 <label className="text-sm font-medium text-gray-600">
//                   Mobile Number
//                 </label>
//                 <input
//                   type="text"
//                   name="mobilenumber"
//                   placeholder="+91 **********"
//                   value={formData.mobilenumber}
//                   onChange={handleChange}
//                   required
//                   className="w-full mt-1 px-3 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
//                 />
//               </div>

//               {/* Password */}
//               <div>
//                 <label className="text-sm font-medium text-gray-600">
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   name="password"
//                   placeholder="********"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                   className="w-full mt-1 px-3 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
//                 />
//               </div>

//               {/* Role */}
//               <div>
//                 <label className="text-sm font-medium text-gray-600">
//                   Role
//                 </label>
//                 <select
//                   name="role"
//                   value={formData.role} // default user
//                   onChange={handleChange}
//                   className="w-full mt-1 text-gray-600 px-3 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
//                 >
//                   <option value="user">User</option>
//                   <option value="super-admin">Super Admin</option>
//                 </select>
//               </div>

//               {/* Toggle */}
//               <div className="flex items-center justify-between  rounded-lg p-3">
//                 <span className="text-sm font-medium text-gray-600">
//                   Mark as Verified
//                 </span>
//                 <button
//                   type="button"
//                   onClick={handleToggle}
//                   className={`w-12 h-6 flex items-center rounded-full transition ${
//                     formData.isVerified ? "bg-green-500" : "bg-gray-300"
//                   }`}
//                 >
//                   <span
//                     className={`w-5 h-5 bg-white rounded-full shadow transform transition ${
//                       formData.isVerified ? "translate-x-6" : "translate-x-1"
//                     }`}
//                   ></span>
//                 </button>
//               </div>

//               {/* Footer Buttons */}
//               <div className="flex justify-end gap-3 pt-4">
//                 <button
//                   type="button"
//                   onClick={onClose}
//                   className="px-4 py-2 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
//                 >
//                   {loading ? "Adding..." : "➕ Add User"}
//                 </button>
//               </div>
//             </form>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }

import { useState, useContext, useRef, useEffect } from "react";
import axios from "axios";
import { AppContext } from "../../../../../Context/Global_Context";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  UserPlus,
  User,
  AtSign,
  Mail,
  Phone,
  Lock,
  ShieldCheck,
  X,
  Check,
  Loader2,
  Users,
} from "lucide-react";

export default function ManualUsersForm({
  isOpen,
  onClose,
  onUserAdded,
  fetchUsers,
}) {
  const { backendUrl } = useContext(AppContext);
  const modalRef = useRef(null);

  const initialFormData = {
    firstname: "",
    username: "",
    email: "",
    mobilenumber: "",
    password: "",
    role: "user",
    isVerified: false,
  };

  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);

  // Close when clicking outside the modal
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        if (!loading) onClose();
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape" && !loading) onClose();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, loading]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleToggle = () => {
    setFormData((prev) => ({
      ...prev,
      isVerified: !prev.isVerified,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const res = await axios.post(
        `${backendUrl}/api/auth/client/register`,
        formData,
      );

      if (res.data.success) {
        if (typeof fetchUsers === "function") {
          await fetchUsers();
        }

        if (typeof onUserAdded === "function") {
          onUserAdded(res.data.data);
        }

        toast.success("User created successfully!");

        setFormData(initialFormData);
        onClose();
      } else {
        toast.error(res.data.message || "Unable to create user");
      }
    } catch (err) {
      console.error("Error adding user:", err);

      toast.error(
        err.response?.data?.message ||
          "Something went wrong while creating user",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full h-11 rounded-md border border-gray-300 bg-gray-50/70 pl-10 pr-3 text-sm text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-200 focus:border-[#63854a] focus:bg-white focus:ring-4 focus:ring-[#63854a]/10";

  const labelClass = "mb-1.5 block text-sm font-semibold text-gray-800";

  const fields = [
    {
      label: "Username",
      name: "username",
      type: "text",
      placeholder: "Enter username",
      icon: AtSign,
      autoComplete: "username",
    },
    {
      label: "Full Name",
      name: "firstname",
      type: "text",
      placeholder: "Enter full name",
      icon: User,
      autoComplete: "name",
    },
    {
      label: "Email Address",
      name: "email",
      type: "email",
      placeholder: "user@example.com",
      icon: Mail,
      autoComplete: "email",
    },
    {
      label: "Mobile Number",
      name: "mobilenumber",
      type: "tel",
      placeholder: "Enter mobile number",
      icon: Phone,
      autoComplete: "tel",
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/55 p-0 backdrop-blur-sm sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="manual-user-title"
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.97 }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 25,
            }}
            className="relative flex max-h-[100vh] sm:max-h-[94vh] w-full max-w-xl flex-col overflow-hidden rounded-md bg-white shadow-2xl sm:rounded-xl"
          >
            {/* Header */}
            <div className="relative shrink-0 overflow-hidden bg-[#63854a] px-5 py-5 text-white sm:px-7 sm:py-6">
              <div className="absolute -right-10 -top-16 h-44 w-44 rounded-full bg-white/10" />
              <div className="absolute -bottom-20 right-28 h-40 w-40 rounded-full bg-white/10" />

              <div className="relative flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15">
                    <UserPlus size={23} />
                  </div>

                  <div>
                    <h2
                      id="manual-user-title"
                      className="text-lg font-bold sm:text-xl"
                    >
                      Create New User
                    </h2>
                    <p className="mt-1 text-xs text-white/80 sm:text-sm">
                      Add a new account to your platform
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  disabled={loading}
                  aria-label="Close modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white/80 transition hover:bg-white/15 hover:text-white disabled:opacity-50"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="relative mt-5 flex items-center gap-2 text-xs text-white/85">
                <Users size={15} />
                <span>User Management</span>
                <span className="text-white/50">/</span>
                <span className="font-semibold text-white">Add User</span>
              </div>
            </div>

            {/* Form body */}
            <form
              onSubmit={handleSubmit}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
                <div className="mb-5">
                  <h3 className="text-sm font-bold text-gray-800">
                    Personal Information
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Enter the user's basic account details.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {fields.map((field, index) => {
                    const Icon = field.icon;

                    return (
                      <motion.div
                        key={field.name}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <label htmlFor={field.name} className={labelClass}>
                          {field.label}
                          <span className="ml-1 text-red-500">*</span>
                        </label>

                        <div className="relative">
                          <Icon
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                          />

                          <input
                            id={field.name}
                            type={field.type}
                            name={field.name}
                            placeholder={field.placeholder}
                            value={formData[field.name]}
                            onChange={handleChange}
                            autoComplete={field.autoComplete}
                            required
                            disabled={loading}
                            className={inputClass}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Password */}
                <div className="mt-5">
                  <label htmlFor="password" className={labelClass}>
                    Password
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="password"
                      type="password"
                      name="password"
                      placeholder="Create a secure password"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="new-password"
                      minLength={6}
                      required
                      disabled={loading}
                      className={inputClass}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-gray-400">
                    Use at least 6 characters.
                  </p>
                </div>

                {/* Account settings */}
                <div className="mb-4 mt-7">
                  <h3 className="text-sm font-bold text-gray-800">
                    Account Settings
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Configure the user's role and verification status.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Role */}
                  <div>
                    <label htmlFor="role" className={labelClass}>
                      Account Role
                    </label>

                    <div className="relative">
                      <ShieldCheck
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <select
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        disabled={loading}
                        className={`${inputClass} appearance-none cursor-pointer`}
                      >
                        <option value="user">User</option>
                        <option value="super-admin">Super Admin</option>
                      </select>

                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                        ▾
                      </span>
                    </div>
                  </div>

                  {/* Verification */}
                  <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3">
                    <div>
                      <p className="text-xs font-semibold text-gray-700">
                        Email Verification
                      </p>
                      <p className="mt-1 text-[11px] text-gray-400">
                        {formData.isVerified
                          ? "User marked as verified"
                          : "User not verified"}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={formData.isVerified}
                      aria-label="Mark user as verified"
                      onClick={handleToggle}
                      disabled={loading}
                      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
                        formData.isVerified ? "bg-[#63854a]" : "bg-gray-300"
                      } disabled:opacity-50`}
                    >
                      <motion.span
                        className="absolute left-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-sm"
                        animate={{
                          x: formData.isVerified ? 20 : 0,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      >
                        {formData.isVerified && (
                          <Check size={12} className="text-[#63854a]" />
                        )}
                      </motion.span>
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="mt-5 flex gap-3 rounded-xl border border-[#63854a]/15 bg-[#63854a]/5 p-3">
                  <ShieldCheck
                    size={18}
                    className="mt-0.5 shrink-0 text-[#63854a]"
                  />
                  <p className="text-xs leading-5 text-gray-600">
                    Please verify the account details before creating the user.
                    Account permissions will follow the selected role.
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex shrink-0 flex-row justify-between gap-2 border-t border-gray-100 bg-gray-50/80 px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={loading}
                  className="h-11 rounded-md border border-gray-200 bg-white px-5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#63854a] px-6 text-sm font-semibold text-white shadow-sm shadow-[#63854a]/20 transition hover:bg-[#52723d] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Creating User...
                    </>
                  ) : (
                    <>
                      <UserPlus size={17} />
                      Create User
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
