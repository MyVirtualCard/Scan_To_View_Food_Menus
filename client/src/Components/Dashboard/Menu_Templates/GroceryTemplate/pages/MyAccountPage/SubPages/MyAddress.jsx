// import React, { useContext, useState } from "react";
// import { useOutletContext } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
// import Lottie from "lottie-react";
// import emptyAddress from "../../../../../../../assets/Lottie_Animation/empty_wishlist.json";
// import emptyProfileImage from "../../../../../../../assets/Lottie_Animation/empty_wishlist.json";
// import { FaPlus } from "react-icons/fa";
// import { AppContext } from "../../../../../../../../Context/Global_Context";
// import { FiLogIn, FiUserPlus } from "react-icons/fi";
// import { Delete, Edit, Menu, Plus } from "lucide-react";

// const EmptyProfile = ({ Shop }) => {
//   const navigate = useNavigate();
//   const { client, fetchClient, setSidebarOpen, lastSegment } =
//     useOutletContext();
//   let { backendUrl, signUpToggle, setSignUpToggle } = useContext(AppContext);
//   const buildPath = (path) => {
//     const hostname = window.location.hostname
//       .replace(/^www\./, "")
//       .toLowerCase();

//     const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

//     return isMain ? `/${Shop?.shopUsername}${path}` : path;
//   };

//   return (
//     <div className="w-full min-h-[75vh] flex items-center justify-center px-2 sm:px-4 bg-gray-50 relative">
//       <button
//         onClick={() => setSidebarOpen(true)}
//         className="bg-white border text-gray-700 border-gray-200 fixed top-20 left-2
//    p-2 rounded-sm
//       hover:bg-gray-100 active:scale-95 transition flex place-items-center justify-start gap-2"
//       >
//         <Menu size={20} /> <span>My {lastSegment}</span>
//       </button>
//       <div className="sm:max-w-xl w-full  border border-gray-100 p-2  sm:p-8 text-center flex flex-col items-center ">
//         {/* Animation */}
//         <div className="w-56 sm:w-72 mb-6">
//           <Lottie animationData={emptyProfileImage} loop autoplay />
//         </div>

//         {/* Heading */}
//         <h2 className="text-2xl font-semibold text-gray-800 mb-3">
//           You’re Not Signed In
//         </h2>

//         {/* Description */}
//         <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-8 max-w-md">
//           Create an account to manage orders, save addresses, track deliveries,
//           and enjoy a faster checkout experience.
//         </p>

//         {/* CTA Section */}
//         <div className="flex flex-row gap-4 w-full justify-center">
//           {/* Primary Signup */}
//           <button
//             onClick={() => setSignUpToggle(true)}
//             className="group flex items-center justify-center gap-2
//               bg-gradient-to-r from-[#80AB5E] to-[#63854a]
//               hover:from-[#6f964f] hover:to-[#55753e]
//               text-white px-4 sm:px-8 py-3 rounded-sm text-sm font-semibold
//               shadow-md transition-all duration-300 active:scale-[0.98]"
//           >
//             <FiUserPlus size={16} />
//             Create Account
//           </button>

//           {/* Secondary Login */}
//           <button
//             onClick={() => setSignUpToggle(true)}
//             className="flex items-center justify-center gap-2
//               px-8 py-3 rounded-sm text-sm font-medium
//               border border-gray-300 text-gray-700
//               hover:bg-gray-100 transition"
//           >
//             <FiLogIn size={16} />
//             Login
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };
// const EmptyAddress = ({ Shop, setAddressModalOpen }) => {
//   const navigate = useNavigate();
//   const { setSidebarOpen, lastSegment } = useOutletContext();

//   const buildPath = (path) => {
//     const hostname = window.location.hostname
//       .replace(/^www\./, "")
//       .toLowerCase();

//     const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

//     return isMain ? `/${Shop?.shopUsername}${path}` : path;
//   };

//   return (
//     <div className="w-full min-h-[70vh] flex items-center justify-center p-2 sm:px-4 bg-gray-50 relative">
//       <button
//         onClick={() => setSidebarOpen(true)}
//         className="bg-white border text-gray-700 border-gray-200 fixed top-20 left-2
//             p-2 rounded-sm
//                hover:bg-gray-100 active:scale-95 transition flex place-items-center justify-start gap-2"
//       >
//         <Menu size={20} /> <span>My {lastSegment}</span>
//       </button>
//       <div className="max-w-lg w-full bg-white rounded-sm my-2 border border-gray-100 p-2 sm:p-10 text-center flex flex-col items-center">
//         {/* Illustration */}
//         <div className="w-52 sm:w-72 mb-6">
//           <Lottie animationData={emptyAddress} loop autoplay />
//         </div>

//         {/* Heading */}
//         <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3">
//           No Address Added Yet!
//         </h2>

//         {/* Description */}
//         <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-8 max-w-sm">
//           Looks like you haven’t added any delivery address. Add one now to
//           enjoy a smooth checkout experience.
//         </p>

//         {/* CTA Button */}
//         <button
//           onClick={() => setAddressModalOpen(true)}
//           className="flex items-center justify-center gap-2
//     bg-gradient-to-r from-blue-600 to-blue-700
//     hover:from-blue-700 hover:to-blue-800
//     text-white px-7 py-2.5 rounded-md text-sm font-semibold
//     shadow-md transition-all duration-300 active:scale-[0.98]"
//         >
//           <FaPlus size={14} />
//           Add New Address
//         </button>
//       </div>
//     </div>
//   );
// };

// import { X } from "lucide-react";
// import { useEffect } from "react";
// import AddAddressForm from "./AddAddressForm";
// import axios from "axios";
// import toast from "react-hot-toast";
// const AddressModal = ({ open, onClose, title, children }) => {
//   useEffect(() => {
//     document.body.style.overflow = open ? "hidden" : "auto";
//     return () => (document.body.style.overflow = "auto");
//   }, [open]);

//   if (!open) return null;

//   return (
//     <div className="fixed min-h-screen inset-0 z-[999] flex items-center justify-center">
//       {/* Overlay */}
//       <div
//         onClick={onClose}
//         className="absolute inset-0 bg-black/40 backdrop-blur-sm"
//       />

//       {/* Modal */}
//       <div className="relative w-full max-w-4xl bg-white rounded-sm shadow-2xl h-screen md:h-auto md:max-h-[90vh] overflow-y-auto animate-fadeIn">
//         {/* Header */}
//         <div className="sticky top-0 bg-white border-b border-gray-300 px-3 sm:px-6 py-2 sm:py-4 z-999 flex justify-between items-center">
//           <h2 className="text-lg font-semibold">{title}</h2>
//           <button
//             onClick={onClose}
//             className="p-2 rounded-full text-red-700 hover:bg-gray-100"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Body */}
//         <div className="p-3 sm:p-6">{children}</div>
//       </div>
//     </div>
//   );
// };

// const MyAddress = () => {
//   let { backendUrl } = useContext(AppContext);
//   const { client, fetchClient, Shop } = useOutletContext();
//   const [addressModalOpen, setAddressModalOpen] = useState(false);
//   const [editingAddress, setEditingAddress] = useState(null);

//   // const hasAddresses = client.addresses && client.addresses.length > 0;
//   const activeAddresses = client?.addresses?.filter((addr) => !addr.isDeleted);

//   const deletedAddresses = client?.addresses?.filter((addr) => addr.isDeleted);

//   const hasAddresses = activeAddresses?.length > 0;
//   const handleSetDefault = async (addressId) => {
//     let loading = toast.loading("Adding to Primary Address...");
//     try {
//       await axios.patch(
//         `${backendUrl}/api/clientAuth/client/addresses/${addressId}/default`,
//         {},
//         { withCredentials: true },
//       );

//       toast.success("Primary address Selected!");
//       fetchClient();
//     } catch (err) {
//       toast.error("Failed to update default address");
//     } finally {
//       toast.dismiss(loading);
//     }
//   };

//   const handleDeleteAddress = async (addressId) => {
//     let loading = toast.loading("Removing Address...");
//     try {
//       await axios.delete(
//         `${backendUrl}/api/clientAuth/client/addresses/${addressId}`,
//         {
//           withCredentials: true,
//         },
//       );

//       toast.success("Address removed");
//       fetchClient();
//     } catch (err) {
//       console.log(err);
//       toast.error(err.response?.data.message || "Failed to remove address");
//     } finally {
//       toast.dismiss(loading);
//     }
//   };
//   const handleEditAddress = (address) => {
//     setEditingAddress(address);
//     setAddressModalOpen(true);
//   };
//   const handleRestoreAddress = async (addressId) => {
//     let loading = toast.loading("Restoring Address...");
//     try {
//       await axios.patch(
//         `${backendUrl}/api/clientAuth/client/addresses/${addressId}/restore`,
//         {},
//         { withCredentials: true },
//       );

//       toast.success("Address restored");
//       fetchClient();
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Failed to restore address");
//     } finally {
//       toast.dismiss(loading);
//     }
//   };
//   useEffect(() => {
//     fetchClient();
//   }, [handleRestoreAddress]);
//   // 🔥 If not logged in
//   if (!client) {
//     return <EmptyProfile Shop={Shop} />;
//   }

//   return (
//     <div className="relative min-h-screen sm:min-h-[70vh] bg-gray-50 p-2 sm:p-2">
//       {/* If No Address */}
//       {!hasAddresses && (
//         <EmptyAddress Shop={Shop} setAddressModalOpen={setAddressModalOpen} />
//       )}

//       {/* If Addresses Exist */}
//       {hasAddresses && (
//         <>
//           <div className="mb-6">
//             <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
//               Delivery Address
//             </h2>
//             <p className="text-sm text-gray-500 mt-1">
//               Manage your saved delivery locations for faster and smoother
//               checkout.
//             </p>
//           </div>
//           <div className="max-w-7xl mx-auto space-y-4">
//             {activeAddresses.map((addr) => {
//               const isDefault = addr.isDefault;

//               return (
//                 <div
//                   key={addr._id}
//                   className={`relative bg-white border rounded-md p-2 sm:p-5 transition-all duration-200
//         ${
//           isDefault
//             ? "border-blue-600 shadow-md"
//             : "border-gray-300 hover:border-gray-400"
//         }`}
//                 >
//                   <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
//                     {/* LEFT SIDE */}
//                     <div className="flex gap-3">
//                       {/* Custom Radio */}
//                       <button
//                         onClick={() => handleSetDefault(addr._id)}
//                         className="mt-1"
//                       >
//                         <span
//                           className={`w-5 h-5 rounded-full border flex items-center justify-center
//                 ${isDefault ? "border-blue-600" : "border-gray-400"}`}
//                         >
//                           {isDefault && (
//                             <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
//                           )}
//                         </span>
//                       </button>

//                       {/* Address Info */}
//                       <div>
//                         <div className="flex items-center gap-2">
//                           <h3 className="font-semibold text-gray-800 text-sm">
//                             {addr.fullName}
//                           </h3>

//                           <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
//                             {addr.label}
//                           </span>

//                           {isDefault && (
//                             <span className="text-xs px-2 py-0.5 bg-green-100 text-green-500 rounded">
//                               Primary
//                             </span>
//                           )}
//                         </div>

//                         <p className="text-sm text-gray-600 mt-1 leading-relaxed">
//                           {addr.line1}
//                           {addr.line2 && `, ${addr.line2}`}, {addr.city},{" "}
//                           {addr.state} - {addr.pincode}
//                         </p>

//                         <p className="text-sm text-gray-600 mt-1">
//                           📞 {addr.phone}
//                         </p>
//                         <p className="text-sm text-gray-600 mt-1">
//                           📧 {addr.email}
//                         </p>
//                       </div>
//                     </div>

//                     {/* RIGHT SIDE ACTIONS */}
//                     <div className="flex justify-end w-full gap-3 sm:w-auto sm:justify-baseline sm: place-items-center text-sm">
//                       <button
//                         onClick={() => handleEditAddress(addr)}
//                         className="text-blue-600 hover:underline flex place-items-center justify-center gap-2"
//                       >
//                         <Edit size={16} /> Edit
//                       </button>

//                       <button
//                         onClick={() => handleDeleteAddress(addr._id)}
//                         className="text-red-500 hover:underline flex place-items-center justify-center gap-2"
//                       >
//                         <Delete size={16} /> Remove
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//             {deletedAddresses.length > 0 && (
//               <div className="max-w-7xl mx-auto mt-10">
//                 <h3 className="text-sm font-semibold text-gray-600 mb-4">
//                   Recently Removed Address
//                 </h3>

//                 <div className="space-y-3">
//                   {deletedAddresses.map((addr) => (
//                     <div
//                       key={addr._id}
//                       className="bg-gray-50 border border-gray-200 rounded-md p-4 opacity-80"
//                     >
//                       <div className="flex items-start justify-between">
//                         <div>
//                           <p className="text-sm font-medium text-gray-700">
//                             {addr.fullName}
//                           </p>

//                           <p className="text-xs text-gray-500 mt-1">
//                             {addr.line1}
//                             {addr.line2 && `, ${addr.line2}`}, {addr.city},{" "}
//                             {addr.state} - {addr.pincode}
//                           </p>
//                         </div>

//                         <button
//                           onClick={() => handleRestoreAddress(addr._id)}
//                           className="text-xs text-blue-600 hover:underline"
//                         >
//                           Restore
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//             {/* Add New Address Button */}
//             <div className="pt-6 mx-auto w-full flex place-items-center justify-center">
//               <button
//                 onClick={() => setAddressModalOpen(true)}
//                 className="
//       w-full sm:w-auto
//       inline-flex items-center justify-center gap-2
//       px-6 py-3
//       rounded-none
//       bg-gradient-to-r from-blue-600 to-blue-700
//       hover:from-blue-700 hover:to-blue-800
//       text-white text-sm font-semibold
//       shadow-md hover:shadow-lg
//       transition-all duration-200
//       active:scale-[0.98]
//     "
//               >
//                 <span className="flex items-center justify-center w-5 h-5 bg-white/20 rounded-full">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="w-3.5 h-3.5"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                     strokeWidth={2}
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M12 4v16m8-8H4"
//                     />
//                   </svg>
//                 </span>
//                 Add New Address
//               </button>
//             </div>
//           </div>
//         </>
//       )}

//       {/* Address Modal */}
//       <AddressModal
//         open={addressModalOpen}
//         title={editingAddress ? "Edit Address" : "Add New Address"}
//         onClose={() => {
//           setAddressModalOpen(false);
//           setEditingAddress(null);
//         }}
//       >
//         <AddAddressForm
//           editingAddress={editingAddress}
//           onSuccess={() => {
//             setAddressModalOpen(false);
//             setEditingAddress(null);
//           }}
//         />
//       </AddressModal>
//     </div>
//   );
// };

// export default MyAddress;

import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useOutletContext } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  MapPinned,
  Home,
  BriefcaseBusiness,
  Building2,
  Plus,
  Star,
  Pencil,
  Trash2,
  RotateCcw,
  Phone,
  Mail,
  Check,
  X,
  Menu,
  ShieldCheck,
  ArrowUpRight,
  Navigation,
  PackageCheck,
} from "lucide-react";

import { AppContext } from "../../../../../../../../Context/Global_Context";
import AddAddressForm from "./AddAddressForm";

// -----------------------------------------------------------------------------
// Configuration
// -----------------------------------------------------------------------------

const ADDRESS_LABELS = {
  home: {
    icon: Home,
    title: "Home",
    color: "bg-emerald-50 text-emerald-700",
  },
  work: {
    icon: BriefcaseBusiness,
    title: "Work",
    color: "bg-blue-50 text-blue-700",
  },
  other: {
    icon: Building2,
    title: "Other",
    color: "bg-violet-50 text-violet-700",
  },
};

const getAddressLabel = (label) => {
  const key = String(label || "other").toLowerCase();
  return ADDRESS_LABELS[key] || ADDRESS_LABELS.other;
};

const getFullAddress = (address) =>
  [address.line1, address.line2, address.city, address.state, address.pincode]
    .filter(Boolean)
    .join(", ");

// -----------------------------------------------------------------------------
// Modal
// -----------------------------------------------------------------------------

const AddressModal = ({ open, onClose, editingAddress, onSuccess }) => {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[999] flex items-end sm:items-center justify-center p-0 sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            aria-label="Close address modal"
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25 }}
            transition={{ duration: 0.22 }}
            className="relative w-full sm:max-w-3xl max-h-[94vh] sm:max-h-[88vh] overflow-y-auto bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-slate-100 bg-white">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                  Address book
                </p>

                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
                  {editingAddress ? "Edit your address" : "Add new address"}
                </h2>

                <p className="text-xs text-slate-500 mt-1">
                  Keep your delivery information up to date.
                </p>
              </div>

              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 hover:bg-red-50 hover:text-red-600 transition"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-4 sm:p-7">
              <AddAddressForm
                editingAddress={editingAddress}
                onSuccess={onSuccess}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// -----------------------------------------------------------------------------
// Address Card
// -----------------------------------------------------------------------------

const AddressCard = ({ address, onDefault, onEdit, onDelete, loading }) => {
  const isDefault = Boolean(address.isDefault);
  const label = getAddressLabel(address.label);
  const LabelIcon = label.icon;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className={`relative overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
        isDefault
          ? "border-emerald-300 shadow-[0_8px_30px_rgba(16,185,129,0.09)]"
          : "border-slate-200 hover:border-emerald-200 hover:shadow-lg"
      }`}
    >
      {isDefault && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-600" />
      )}

      <div className="p-4 sm:p-5 pl-5 sm:pl-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${label.color}`}
            >
              <LabelIcon size={20} />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  {address.fullName}
                </h3>

                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${label.color}`}
                >
                  {label.title}
                </span>
              </div>

              <p className="text-xs text-slate-500 mt-1">
                Saved delivery address
              </p>
            </div>
          </div>

          {isDefault && (
            <span className="flex shrink-0 items-center gap-1.5 bg-emerald-50 text-emerald-700 px-2.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wide">
              <Star size={12} fill="currentColor" />
              Primary
            </span>
          )}
        </div>

        <div className="mt-5 pl-0 sm:pl-14">
          <p className="text-sm text-slate-700 leading-6 break-words">
            {getFullAddress(address)}
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-xs text-slate-500">
            {address.phone && (
              <span className="inline-flex items-center gap-2">
                <Phone size={14} className="text-emerald-700" />
                {address.phone}
              </span>
            )}

            {address.email && (
              <span className="inline-flex items-center gap-2 break-all">
                <Mail size={14} className="text-emerald-700" />
                {address.email}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 mt-5 pt-4">
            <button
              disabled={isDefault || loading}
              onClick={() => onDefault(address._id)}
              className={`text-xs font-semibold inline-flex items-center gap-2 transition ${
                isDefault
                  ? "text-emerald-700 cursor-default"
                  : "text-slate-500 hover:text-emerald-700"
              }`}
            >
              {isDefault ? (
                <>
                  <ShieldCheck size={15} />
                  Default delivery address
                </>
              ) : (
                <>
                  <Star size={15} />
                  Set as primary
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onEdit(address)}
                disabled={loading}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-600 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 transition"
              >
                <Pencil size={14} />
                Edit
              </button>

              <button
                onClick={() => onDelete(address._id)}
                disabled={loading}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition"
              >
                <Trash2 size={14} />
                Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

// -----------------------------------------------------------------------------
// Empty Address
// -----------------------------------------------------------------------------

const EmptyAddress = ({ onAdd }) => (
  <div className="rounded-2xl border border-dashed border-emerald-200 bg-white px-5 py-12 sm:py-16 text-center">
    <div className="mx-auto w-20 h-20 rounded-3xl bg-emerald-50 flex items-center justify-center">
      <MapPinned size={38} className="text-emerald-700" />
    </div>

    <h3 className="mt-6 text-xl sm:text-2xl font-bold text-slate-900">
      Your address book is empty
    </h3>

    <p className="max-w-sm mx-auto mt-2 text-sm text-slate-500 leading-6">
      Add your delivery address to enjoy faster checkout and a smoother shopping
      experience.
    </p>

    <button
      onClick={onAdd}
      className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 text-sm font-bold shadow-lg shadow-emerald-900/10 transition active:scale-[0.98]"
    >
      <Plus size={18} />
      Add your first address
    </button>
  </div>
);

// -----------------------------------------------------------------------------
// Main Component
// -----------------------------------------------------------------------------

const MyAddress = () => {
  const { backendUrl, signUpToggle, setSignUpToggle } = useContext(AppContext);

  const { client, fetchClient, setSidebarOpen, lastSegment, Shop } =
    useOutletContext();

  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const initialFetchRef = useRef(false);

  // Fetch client once when the context function becomes available.
  useEffect(() => {
    if (!fetchClient || initialFetchRef.current) return;

    initialFetchRef.current = true;
    fetchClient();
  }, [fetchClient]);

  const activeAddresses = useMemo(
    () => (client?.addresses || []).filter((address) => !address.isDeleted),
    [client?.addresses],
  );

  const deletedAddresses = useMemo(
    () => (client?.addresses || []).filter((address) => address.isDeleted),
    [client?.addresses],
  );

  const defaultAddress = activeAddresses.find((address) => address.isDefault);

  const openAddModal = () => {
    setEditingAddress(null);
    setAddressModalOpen(true);
  };

  const openEditModal = (address) => {
    setEditingAddress(address);
    setAddressModalOpen(true);
  };

  const closeModal = () => {
    setAddressModalOpen(false);
    setEditingAddress(null);
  };

  const handleSuccess = async () => {
    closeModal();
    await fetchClient?.();
    toast.success("Address saved successfully");
  };

  const runAddressAction = useCallback(
    async (action, successMessage, errorMessage) => {
      if (actionLoading) return;

      setActionLoading(true);
      const toastId = toast.loading("Updating address...");

      try {
        await action();
        await fetchClient?.();
        toast.success(successMessage, { id: toastId });
      } catch (error) {
        console.error("[Address Action Error]", error);

        toast.error(error.response?.data?.message || errorMessage, {
          id: toastId,
        });
      } finally {
        setActionLoading(false);
      }
    },
    [actionLoading, fetchClient],
  );

  const handleSetDefault = (addressId) =>
    runAddressAction(
      () =>
        axios.patch(
          `${backendUrl}/api/clientAuth/client/addresses/${addressId}/default`,
          {},
          { withCredentials: true },
        ),
      "Primary address updated",
      "Unable to update primary address",
    );

  const handleDeleteAddress = (addressId) => {
    if (!window.confirm("Are you sure you want to remove this address?")) {
      return;
    }

    return runAddressAction(
      () =>
        axios.delete(
          `${backendUrl}/api/clientAuth/client/addresses/${addressId}`,
          { withCredentials: true },
        ),
      "Address removed successfully",
      "Unable to remove address",
    );
  };

  const handleRestoreAddress = (addressId) =>
    runAddressAction(
      () =>
        axios.patch(
          `${backendUrl}/api/clientAuth/client/addresses/${addressId}/restore`,
          {},
          { withCredentials: true },
        ),
      "Address restored successfully",
      "Unable to restore address",
    );

  // ---------------------------------------------------------------------------
  // Authentication state
  // ---------------------------------------------------------------------------

  if (!client) {
    return (
      <div className="min-h-[70vh] bg-slate-50 flex items-center justify-center p-5">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 flex items-center justify-center">
            <MapPin size={30} className="text-emerald-700" />
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            Sign in to manage addresses
          </h2>

          <p className="mt-2 text-sm text-slate-500 leading-6">
            Sign in to save delivery locations, manage your address book and
            speed up checkout.
          </p>

          <button
            onClick={() => setSignUpToggle?.(true)}
            className="mt-6 w-full rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white py-3 font-semibold text-sm transition"
          >
            Login / Create account
          </button>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Main UI
  // ---------------------------------------------------------------------------

  return (
    <div className="min-h-screen bg-[#f6f8f5] p-3 sm:p-5 lg:p-7">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div className="flex items-start gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs text-emerald-700 font-bold uppercase tracking-widest">
                <Navigation size={13} />
                Account management
              </div>

              <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                My Addresses
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Manage your delivery locations in one place.
              </p>
            </div>
          </div>

          <button
            onClick={openAddModal}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold shadow-lg shadow-emerald-900/10 transition active:scale-[0.98]"
          >
            <Plus size={18} />
            Add new address
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-2">
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                Saved addresses
              </span>
              <MapPin size={17} className="text-emerald-700" />
            </div>

            <p className="mt-2 text-2xl font-extrabold text-slate-900">
              {activeAddresses.length}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">Active locations</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                Primary address
              </span>
              <Star size={17} className="text-amber-500" />
            </div>

            <p className="mt-2 text-sm font-bold text-slate-900 truncate">
              {defaultAddress?.label || "Not selected"}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Default delivery location
            </p>
          </div>

          <div className="hidden sm:block bg-white border border-slate-200 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                Recently removed
              </span>
              <RotateCcw size={17} className="text-slate-400" />
            </div>

            <p className="mt-2 text-2xl font-extrabold text-slate-900">
              {deletedAddresses.length}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Recoverable addresses
            </p>
          </div>
        </div>

        {/* Address section */}
        <section>
          <div className="flex items-center justify-between gap-3 mb-2">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Saved delivery locations
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Select a primary address for faster checkout.
              </p>
            </div>

            <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 rounded-lg px-3 py-2">
              {activeAddresses.length} addresses
            </span>
          </div>

          {activeAddresses.length === 0 ? (
            <EmptyAddress onAdd={openAddModal} />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout">
                {activeAddresses.map((address) => (
                  <AddressCard
                    key={address._id}
                    address={address}
                    onDefault={handleSetDefault}
                    onEdit={openEditModal}
                    onDelete={handleDeleteAddress}
                    loading={actionLoading}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </section>

        {/* Deleted addresses */}
        {deletedAddresses.length > 0 && (
          <section className="mt-10">
            <div className="flex items-center gap-2 mb-4">
              <RotateCcw size={17} className="text-slate-500" />
              <h2 className="text-base font-bold text-slate-800">
                Recently removed
              </h2>
              <span className="text-xs bg-slate-200 text-slate-600 px-2 py-1 rounded-full">
                {deletedAddresses.length}
              </span>
            </div>

            <div className="space-y-3">
              {deletedAddresses.map((address) => (
                <div
                  key={address._id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/70 border border-slate-200 rounded-xl p-4"
                >
                  <div className="flex gap-3 min-w-0">
                    <div className="w-9 h-9 shrink-0 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                      <MapPin size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-700">
                        {address.fullName}
                      </p>

                      <p className="text-xs text-slate-500 mt-1 break-words">
                        {getFullAddress(address)}
                      </p>
                    </div>
                  </div>

                  <button
                    disabled={actionLoading}
                    onClick={() => handleRestoreAddress(address._id)}
                    className="inline-flex items-center justify-center gap-2 text-xs font-bold text-emerald-700 hover:bg-emerald-50 px-4 py-2.5 rounded-lg transition"
                  >
                    <RotateCcw size={14} />
                    Restore address
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bottom information */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
          <ShieldCheck size={20} className="shrink-0 text-emerald-700 mt-0.5" />

          <div>
            <p className="text-sm font-bold text-emerald-900">
              Your delivery information stays protected
            </p>
            <p className="text-xs text-emerald-800/80 mt-1 leading-5">
              Your saved addresses are used to make checkout and order delivery
              easier.
            </p>
          </div>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <AddressModal
        open={addressModalOpen}
        editingAddress={editingAddress}
        onClose={closeModal}
        onSuccess={handleSuccess}
      />
    </div>
  );
};

export default MyAddress;
