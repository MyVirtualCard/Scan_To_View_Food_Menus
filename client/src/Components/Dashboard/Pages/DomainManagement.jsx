// import React, { useContext, useEffect, useState, useCallback } from "react";
// import { Fragment } from "react";
// import { Dialog, Transition } from "@headlessui/react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { AppContext } from "../../../../Context/Global_Context";
// import DomainSSLStatus from "./SSL_Status";
// import {
//   FiExternalLink,
//   FiTrash2,
//   FiRefreshCw,
//   FiCheckCircle,
//   FiAlertCircle,
//   FiClock,
// } from "react-icons/fi";
// import { IoSend } from "react-icons/io5";
// import { Globe } from "lucide-react";
// export default function CustomDomainMappingSettings() {
//   const { shop, backendUrl, plan } = useContext(AppContext);

//   const [domainInput, setDomainInput] = useState("");
//   const [validationMsg, setValidationMsg] = useState({ type: "", text: "" });
//   const [isOpen, setIsOpen] = useState(false);
//   const openModal = () => setIsOpen(true);
//   const closeModal = () => setIsOpen(false);

//   // We expect at most one custom domain per shop, but keep an array for easy table rendering.
//   const [domains, setDomains] = useState([]);
//   const [selectedDomainId, setSelectedDomainId] = useState(null);
//   const [loadingDelete, setLoadingDelete] = useState(false);
//   const [loading, setLoading] = useState({
//     fetch: false,
//     add: false,
//     approve: null, // domainId
//     delete: null, // domainId
//   });

//   const normalizeToArray = (payload) => {
//     // payload can be: null | domainDoc | {data: domainDoc}
//     if (!payload) return [];
//     const doc = payload?.data ?? payload;
//     if (!doc || !doc.customDomain) return [];
//     return [doc];
//   };

//   const fetchDomainData = useCallback(async () => {
//     if (!shop?.[0]?._id) return;
//     setLoading((p) => ({ ...p, fetch: true }));
//     try {
//       const res = await axios.get(
//         `${backendUrl}/api/custom-domain/${shop[0]?._id}`,
//         { withCredentials: true },
//       );
//       console.log(res);
//       setDomains(normalizeToArray(res.data));
//     } catch (err) {
//       console.error("Failed to fetch domain:", err);
//       toast.error(err.response?.data?.message || "Failed to fetch domain");
//       setDomains([]);
//     } finally {
//       setLoading((p) => ({ ...p, fetch: false }));
//     }
//   }, [backendUrl, shop]);

//   useEffect(() => {
//     fetchDomainData();
//   }, [fetchDomainData]);

//   const approveCustomDomain = async (domainId) => {
//     setLoading((p) => ({ ...p, approve: domainId }));
//     try {
//       await axios.post(`${backendUrl}/api/custom-domain/verify/${domainId}`, {
//         withCredentials: true,
//       });
//       toast.success("Verification/approval initiated!");
//       await fetchDomainData();
//     } catch (err) {
//       console.error("Approval error:", err);
//       toast.error(err.response?.data?.message || "Approval failed");
//     } finally {
//       setLoading((p) => ({ ...p, approve: null }));
//     }
//   };

//   const StatusPill = ({ status }) => {
//     const cls =
//       status === "active"
//         ? "text-green-600"
//         : status === "failed" || status === "error"
//           ? "text-red-500"
//           : "text-yellow-500";

//     const Icon =
//       status === "active"
//         ? FiCheckCircle
//         : status === "failed" || status === "error"
//           ? FiAlertCircle
//           : FiClock;

//     return (
//       <span className={`inline-flex items-center gap-1 ${cls}`}>
//         <Icon className="w-4 h-4" />
//         <span className="capitalize">{status}</span>
//       </span>
//     );
//   };

//   const openDomainLink = (domain) => {
//     if (!domain) return;
//     window.open(`https://${domain}`, "_blank", "noopener,noreferrer");
//   };

//   const openDeleteModal = (domainId) => {
//     setSelectedDomainId(domainId);
//     openModal();
//   };

//   const handleDelete = async () => {
//     setLoadingDelete(true);
//     try {
//       await axios.delete(
//         `${backendUrl}/api/custom-domain/delete/${selectedDomainId}`,
//         {
//           withCredentials: true,
//         },
//       );
//       toast.success("Domain removed successfully!");
//       await fetchDomainData();
//       closeModal();
//     } catch (err) {
//       console.error(err);
//       toast.error(err.response?.data?.message || "Failed to delete domain");
//     } finally {
//       setLoadingDelete(false);
//     }
//   };
//   //.......................................................................................................
//   // inside your component
//   const planName = plan?.subscription.planName || "Welcome Plan"; // fallback if not provided

//   // ✅ Validation functions
//   const validateDomain = (value) => {
//     const domainRegex = /^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/; // example.com
//     return domainRegex.test(value.trim());
//   };

//   const validateSubDomain = (value) => {
//     // shop.example.com → must contain at least 3 parts
//     const subDomainRegex = /^(?!:\/\/)([a-zA-Z0-9-]+\.){2,}[a-zA-Z]{2,}$/;
//     return subDomainRegex.test(value.trim());
//   };

//   const handleDomainChange = (value) => {
//     setDomainInput(value);

//     if (!value.trim()) {
//       setValidationMsg({ type: "", text: "" });
//       return;
//     }

//     if (planName === "Welcome Plan" || planName === "Starter Plan") {
//       // ✅ Only allow subdomains ending with ".onlineshop4u.in"
//       const subDomainRegex = /^([a-zA-Z0-9-]+)\.onlineshop4u\.in$/;

//       if (subDomainRegex.test(value.trim())) {
//         setValidationMsg({
//           type: "success",
//           text: "✅ Subdomain format looks good!",
//         });
//       } else {
//         setValidationMsg({
//           type: "error",
//           text: "❌ Subdomains only! \nUse a subdomain ending with .onlineshop4u.in \nExample: shop.onlineshop4u.in",
//         });
//       }
//     } else {
//       // ✅ Allow full custom domains (example.com, shop.com, etc.)
//       const domainRegex = /^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

//       if (domainRegex.test(value.trim())) {
//         setValidationMsg({
//           type: "success",
//           text: "✅ Domain format looks good!",
//         });
//       } else {
//         setValidationMsg({
//           type: "error",
//           text: "❌ Invalid domain format (e.g., example.com)",
//         });
//       }
//     }
//   };

//   const addDomain = async (e) => {
//     e.preventDefault();

//     if (!domainInput) {
//       toast.error("Please enter a domain name");
//       return;
//     }

//     if (
//       planName === "Welcome Plan" ||
//       (planName === "Starter Plan" && !validateSubDomain(domainInput))
//     ) {
//       toast.error(
//         "Only subdomains are allowed in Welcome (e.g., shop.onlineshop4u.in)",
//       );
//       return;
//     }

//     if (
//       planName !== "Welcome Plan" &&
//       planName === "Starter Plan" &&
//       !validateDomain(domainInput)
//     ) {
//       toast.error(
//         "Please enter a valid Custom domain name (e.g., example.com)",
//       );
//       return;
//     }

//     setLoading((p) => ({ ...p, add: true }));
//     try {
//       const res = await axios.post(
//         `${backendUrl}/api/custom-domain/add`,
//         {
//           shopId: shop[0]._id,
//           customDomain: domainInput.trim().toLowerCase(),
//           shopUsername: shop[0].shopUsername,
//         },
//         { withCredentials: true },
//       );

//       const created = res?.data?.data || res?.data;
//       if (created?.customDomain) {
//         setDomains([created]);
//       } else {
//         await fetchDomainData();
//       }

//       setDomainInput("");
//       setValidationMsg({ type: "", text: "" });
//       toast.success("Domain request submitted. Awaiting admin approval.");
//     } catch (err) {
//       console.error(err);
//       toast.error(err.response?.data?.message || "Failed to add domain");
//     } finally {
//       setLoading((p) => ({ ...p, add: false }));
//     }
//   };

//   const StatusBadge = ({ status }) => {
//     const safe =
//       typeof status === "string" && status.trim() !== "" ? status : "pending";
//     const colorMap = {
//       active: "bg-emerald-100 text-emerald-700",
//       pending: "bg-amber-100 text-amber-700",
//       pending_verification: "bg-amber-100 text-amber-700",
//       failed: "bg-red-100 text-red-700",
//       unknown: "bg-gray-100 text-gray-600",
//     };

//     return (
//       <span
//         className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
//           colorMap[safe] || colorMap.unknown
//         }`}
//       >
//         {safe.replace(/_/g, " ")}
//       </span>
//     );
//   };

//   const normalizedDomains = domains.map((d) => ({
//     ...d,
//     status: d.status || "pending",
//     sslStatus: d.sslStatus || "pending",
//   }));
//   return (
//     <>
//       <div className="max-w-[100%] mx-auto p-0">
//         <Transition appear show={isOpen} as={Fragment}>
//           <Dialog as="div" className="relative z-100" onClose={closeModal}>
//             <Transition.Child
//               as={Fragment}
//               enter="ease-out duration-300"
//               enterFrom="opacity-0"
//               enterTo="opacity-100"
//               leave="ease-in duration-200"
//               leaveFrom="opacity-100"
//               leaveTo="opacity-0"
//             >
//               <div className="fixed top-0 left-0 inset-0 bg-black bg-opacity-25" />
//             </Transition.Child>

//             <div className="fixed  inset-0 overflow-y-auto">
//               <div className="flex min-h-full items-center justify-center p-4 text-center">
//                 <Transition.Child
//                   as={Fragment}
//                   enter="ease-out duration-300"
//                   enterFrom="opacity-0 scale-95"
//                   enterTo="opacity-100 scale-100"
//                   leave="ease-in duration-200"
//                   leaveFrom="opacity-100 scale-100"
//                   leaveTo="opacity-0 scale-95"
//                 >
//                   <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
//                     <Dialog.Title
//                       as="h3"
//                       className="text-lg font-medium leading-6 text-gray-900"
//                     >
//                       Confirm Delete
//                     </Dialog.Title>
//                     <div className="mt-2">
//                       <p className="text-sm text-gray-500">
//                         Are you sure you want to delete this domain? This action
//                         cannot be undone.
//                       </p>
//                     </div>

//                     <div className="mt-4 flex justify-end gap-2">
//                       <button
//                         type="button"
//                         className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
//                         onClick={closeModal}
//                         disabled={loadingDelete}
//                       >
//                         Cancel
//                       </button>
//                       <button
//                         type="button"
//                         className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
//                         onClick={handleDelete}
//                         disabled={loadingDelete}
//                       >
//                         {loadingDelete ? "Deleting..." : "Delete"}
//                       </button>
//                     </div>
//                   </Dialog.Panel>
//                 </Transition.Child>
//               </div>
//             </div>
//           </Dialog>
//         </Transition>
//         {/* Info / Help Card */}

//         {plan?.subscription?.planName === "Business Plan" ||
//         plan?.subscription?.planName == "Premium Plan" ||
//         plan?.subscription?.planName == "Free Plan" ? (
//           <>
//             {domains.length <= 0 && (
//               <div className="bg-white shadow rounded-xl p-6 space-y-4">
//                 <h1 className="text-2xl font-bold text-gray-800">
//                   Read Before Sending Custom Domain Request
//                 </h1>
//                 <p className="text-gray-600">
//                   Before we can set up your custom domain, add our nameservers
//                   at your registrar so your domain can point to our platform.
//                 </p>
//                 <div className="bg-gray-50 rounded-lg p-4">
//                   <h2 className="font-semibold text-gray-800 mb-2">
//                     Nameservers to add:
//                   </h2>
//                   <ul className="list-disc pl-6 text-blue-600 space-y-1">
//                     <li>
//                       <a
//                         href="https://ns1.onlineshop4u.in"
//                         target="_blank"
//                         rel="noreferrer"
//                       >
//                         ns1.onlineshop4u.in
//                       </a>
//                     </li>
//                     <li>
//                       <a
//                         href="https://ns2.onlineshop4u.in"
//                         target="_blank"
//                         rel="noreferrer"
//                       >
//                         ns2.onlineshop4u.in
//                       </a>
//                     </li>
//                   </ul>
//                 </div>
//                 <div className="space-y-1">
//                   <a
//                     href="https://www.namecheap.com/support/knowledgebase/article.aspx/767/10/how-can-i-change-the-nameservers-for-my-domain"
//                     target="_blank"
//                     className="text-blue-500 hover:underline"
//                   >
//                     How to change nameservers in Namecheap
//                   </a>
//                   <br />
//                   <a
//                     href="https://in.godaddy.com/help/change-nameservers-for-my-domains-664"
//                     target="_blank"
//                     className="text-blue-500 hover:underline"
//                   >
//                     How to change nameservers in GoDaddy
//                   </a>
//                 </div>

//                 <div className="mt-6 p-5 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl text-center shadow-sm">
//                   <p className="text-gray-700 text-sm mb-4">
//                     Don’t have your own domain yet?
//                   </p>
//                   <a
//                     href="https://secure.hojohost.com/"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-flex items-center gap-2 px-6 py-3 text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-md shadow-lg transition duration-200 font-medium"
//                   >
//                     <Globe size={20} className="text-white" />
//                     Buy a Domain from HojoHost
//                   </a>
//                 </div>
//                 <p className="text-gray-600">
//                   Once you’ve added these nameservers, send a request below.
//                   We’ll verify and approve it.
//                 </p>
//               </div>
//             )}
//           </>
//         ) : (
//           ""
//         )}

//         {/* Add Domain Form (only when no domain yet) */}
//         {domains.length <= 0 && (
//           <div className="mt-1 bg-white shadow rounded-xl p-6">
//             {plan?.subscription?.planName === "Business Plan" ||
//             plan?.subscription?.planName == "Premium Plan" ||
//             plan?.subscription?.planName == "Free Plan" ? (
//               <h2 className="text-xl font-bold text-gray-800 mb-4">
//                 Request Custom Domain
//               </h2>
//             ) : (
//               <h2 className="text-xl font-bold text-gray-800 mb-4">
//                 Request For Sub-Domain
//               </h2>
//             )}

//             <form
//               onSubmit={addDomain}
//               className="flex flex-col sm:flex-row gap-3 justify-between"
//             >
//               <div className=" relative flex-1">
//                 <input
//                   type="text"
//                   placeholder={`${
//                     plan?.subscription?.planName === "Business Plan" ||
//                     plan?.subscription?.planName == "Premium Plan" ||
//                     plan?.subscription?.planName == "Free Plan"
//                       ? "customdomain.com"
//                       : "store.onlineshop4u.in"
//                   }`}
//                   value={domainInput}
//                   onChange={(e) => handleDomainChange(e.target.value)}
//                   className={`w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-1 ${
//                     validationMsg.type === "error"
//                       ? "border-red-500 focus:ring-red-300"
//                       : validationMsg.type === "success"
//                         ? "border-green-500 focus:ring-green-300"
//                         : "border-gray-300 focus:ring-blue-500"
//                   }`}
//                   disabled={loading.add}
//                 />
//                 {validationMsg.text && (
//                   <p
//                     className={`text-sm pt-3 ${
//                       validationMsg.type === "error"
//                         ? "text-red-500"
//                         : "text-green-600"
//                     }`}
//                   >
//                     {validationMsg.text.split("\n").map((line, i) => (
//                       <span key={i} className="block">
//                         {line}
//                       </span>
//                     ))}
//                   </p>
//                 )}
//               </div>
//               <button
//                 type="submit"
//                 disabled={loading.add}
//                 className={`${
//                   loading.add ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
//                 } text-white px-4 py-2 rounded-md transition flex place-content-start gap-2 place-items-center my-auto`}
//               >
//                 <IoSend />
//                 {loading.add ? "Submitting..." : "Send Request"}
//               </button>
//             </form>
//             <p className="text-sm text-gray-500 mt-8">
//               After submitting, our team will verify your domain settings and
//               approve it.
//             </p>
//           </div>
//         )}

//         <div className=" bg-white w-[99%] mx-auto shadow-sm border border-gray-200 my-4">
//           <div className="px-6 py-4 border-b border-gray-300">
//             <h3 className="text-lg font-semibold text-gray-800">
//               Your Custom Domain
//             </h3>
//             <p className="text-sm text-gray-500">
//               Manage domain verification and SSL status
//             </p>
//           </div>

//           {loading.fetch ? (
//             <div className="p-6 flex items-center gap-2 text-gray-500">
//               <FiRefreshCw className="animate-spin" />
//               Fetching domains…
//             </div>
//           ) : domains.length > 0 ? (
//             <div className="overflow-x-auto">
//               <table className="min-w-full text-sm">
//                 <thead className="bg-gray-50 text-gray-500">
//                   <tr>
//                     <th className="px-6 py-3 text-left">Domain</th>
//                     <th className="px-6 py-3 text-left">Verification</th>
//                     <th className="px-6 py-3 text-left">SSL</th>
//                     <th className="px-6 py-3 text-right">Actions</th>
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y">
//                   {Array.isArray(domains) &&
//                     domains.map((d, i) => {
//                       const id = d._id || d.shopId;

//                       const statusColor =
//                         d.sslStatus === "active"
//                           ? "emerald"
//                           : d.sslRetry?.inProgress
//                             ? "amber"
//                             : "red";
//                       return (
//                         <tr
//                           key={d._id || i}
//                           className="hover:bg-gray-50 transition"
//                         >
//                           {/* DOMAIN */}
//                           <td className="px-6 py-4">
//                             <div className="flex items-center gap-2">
//                               <button
//                                 onClick={() => openDomainLink(d.customDomain)}
//                                 className="font-medium text-gray-900 hover:text-blue-600 flex items-center gap-1"
//                               >
//                                 {d.customDomain}
//                                 <FiExternalLink className="w-3.5 h-3.5" />
//                               </button>
//                             </div>
//                           </td>

//                           {/* DOMAIN STATUS */}
//                           <td>
//                             {normalizedDomains.map((d) => (
//                               <StatusBadge status={d.status} />
//                             ))}
//                           </td>

//                           {/* SSL */}
//                           <td>
//                             {normalizedDomains.map((d) => (
//                               <StatusBadge status={d.sslStatus} />
//                             ))}
//                           </td>

//                           {/* ACTIONS */}
//                           <td className="px-6 py-4">
//                             <div className="flex justify-end gap-3">
//                               {d.status === "pending_verification" && (
//                                 <button
//                                   onClick={() => approveCustomDomain(id)}
//                                   disabled={loading.approve === id}
//                                   className="p-2 rounded-md border hover:bg-blue-50 text-blue-600 disabled:opacity-60"
//                                   title="Verify domain"
//                                 >
//                                   {loading.approve === id ? (
//                                     <FiRefreshCw className="animate-spin" />
//                                   ) : (
//                                     <FiCheckCircle />
//                                   )}
//                                 </button>
//                               )}

//                               <button
//                                 onClick={() => openDeleteModal(id)}
//                                 disabled={loading.delete === id}
//                                 className="p-2 rounded-md border hover:bg-red-50 text-red-600 disabled:opacity-60"
//                                 title="Remove domain"
//                               >
//                                 {loading.delete === id ? (
//                                   <FiRefreshCw className="animate-spin" />
//                                 ) : (
//                                   <FiTrash2 />
//                                 )}
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       );
//                     })}
//                 </tbody>
//               </table>
//             </div>
//           ) : (
//             <div className="p-8 text-center text-gray-500">
//               <p className="font-medium">No custom domains yet</p>
//               <p className="text-sm">Add one to start using your own domain.</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }

import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Globe,
  ShieldCheck,
  ShieldAlert,
  Clock3,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Trash2,
  ExternalLink,
  Plus,
  Copy,
  Server,
  ArrowUpRight,
  Loader2,
  X,
  Info,
  Check,
  Link2,
  Settings2,
} from "lucide-react";

import { AppContext } from "../../../../Context/Global_Context";

const CUSTOM_DOMAIN_PLANS = ["FREE PLAN", "BUSINESS PLAN", "PREMIUM PLAN"];

const NAMESERVERS = ["ns1.onlineshop4u.in", "ns2.onlineshop4u.in"];

const STATUS_STYLES = {
  active: {
    label: "Active",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
    icon: CheckCircle2,
  },
  pending: {
    label: "Pending",
    className: "border-amber-200 bg-amber-50 text-amber-700",
    icon: Clock3,
  },
  pending_verification: {
    label: "Verification pending",
    className: "border-amber-200 bg-amber-50 text-amber-700",
    icon: Clock3,
  },
  failed: {
    label: "Failed",
    className: "border-red-200 bg-red-50 text-red-700",
    icon: AlertCircle,
  },
  error: {
    label: "Error",
    className: "border-red-200 bg-red-50 text-red-700",
    icon: AlertCircle,
  },
};

const normalizeStatus = (status) =>
  String(status || "pending")
    .toLowerCase()
    .trim();

const getStatusConfig = (status) => {
  const normalized = normalizeStatus(status);

  return (
    STATUS_STYLES[normalized] || {
      label: normalized.replaceAll("_", " "),
      className: "border-slate-200 bg-slate-50 text-slate-600",
      icon: Info,
    }
  );
};

const isValidCustomDomain = (value) => {
  const domain = value.trim().toLowerCase();

  if (
    domain.length > 253 ||
    domain.includes("://") ||
    domain.includes("/") ||
    domain.includes(" ") ||
    domain.includes(":")
  ) {
    return false;
  }

  const labels = domain.split(".");

  if (labels.length < 2) return false;

  return (
    labels.every(
      (label) =>
        label.length > 0 &&
        label.length <= 63 &&
        /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(label),
    ) && /^[a-z]{2,}$/.test(labels[labels.length - 1])
  );
};

const isValidPlatformSubdomain = (value) => {
  const domain = value.trim().toLowerCase();

  // One shop label followed by the platform domain.
  return /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.onlineshop4u\.in$/.test(domain);
};

const formatDate = (date) => {
  if (!date) return "Not available";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Not available";

  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const StatusBadge = ({ status, label }) => {
  const config = getStatusConfig(status);
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${config.className}`}
    >
      <Icon size={14} />
      {label || config.label}
    </span>
  );
};

const SectionHeading = ({ icon: Icon, title, description, action }) => (
  <div className="flex flex-col gap-3 border-b border-[#F0DFE9] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
    <div className="flex min-w-0 items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCEAF3] text-[#C83D88]">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <h2 className="text-sm font-bold text-[#382B46] sm:text-base">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-xs leading-5 text-[#74677D] sm:text-sm">
            {description}
          </p>
        )}
      </div>
    </div>

    {action}
  </div>
);

const CopyButton = ({ value }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success("Copied to clipboard");

      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Unable to copy");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Copy"
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F0DFE9] bg-white text-[#74677D] transition hover:border-[#E7489B] hover:text-[#C83D88]"
    >
      {copied ? <Check size={15} /> : <Copy size={15} />}
    </button>
  );
};

const InfoRow = ({ label, value, copyable = false }) => (
  <div className="flex min-w-0 items-center justify-between gap-3 py-2.5">
    <span className="shrink-0 text-xs font-medium text-[#74677D]">{label}</span>

    <div className="flex min-w-0 items-center gap-2">
      <span className="break-all text-right text-xs font-semibold text-[#382B46] sm:text-sm">
        {value || "—"}
      </span>
      {copyable && value && <CopyButton value={value} />}
    </div>
  </div>
);

const EmptyDomain = ({ isCustomDomain, onFocus }) => (
  <div className="px-5 py-10 text-center sm:py-14">
    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FCEAF3] text-[#C83D88]">
      <Globe size={30} />
    </div>

    <h3 className="mt-4 text-base font-bold text-[#382B46]">
      No {isCustomDomain ? "custom domain" : "subdomain"} connected
    </h3>

    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#74677D]">
      {isCustomDomain
        ? "Connect your own domain to give your store a professional identity."
        : "Create your store address using your Onlineshop4U subdomain."}
    </p>

    <button
      type="button"
      onClick={onFocus}
      className="mt-5 inline-flex items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#E7489B] to-[#913BA5] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:opacity-90"
    >
      <Plus size={17} />
      Connect domain
    </button>
  </div>
);

export default function CustomDomainMappingSettings() {
  const { shop, backendUrl, plan } = useContext(AppContext);

  const shopData = Array.isArray(shop) ? shop[0] : shop;
  const shopId = shopData?._id;

  const planName = String(
    plan?.subscription?.planName || "Welcome Plan",
  ).toUpperCase();

  const isCustomDomain = CUSTOM_DOMAIN_PLANS.includes(planName);

  const [domainInput, setDomainInput] = useState("");
  const [domains, setDomains] = useState([]);
  const [validation, setValidation] = useState({
    type: "",
    message: "",
  });

  const [loading, setLoading] = useState({
    fetch: false,
    add: false,
    verify: false,
    delete: false,
  });

  const [showDelete, setShowDelete] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const domain = domains[0] || null;
  const domainId = domain?._id || domain?.shopId;

  const fetchDomainData = useCallback(
    async (showLoader = true) => {
      if (!shopId) return;

      if (showLoader) {
        setLoading((prev) => ({ ...prev, fetch: true }));
      }

      try {
        const response = await axios.get(
          `${backendUrl}/api/custom-domain/${shopId}`,
          { withCredentials: true },
        );

        const payload = response?.data?.data ?? response?.data;
        const records = Array.isArray(payload)
          ? payload
          : payload?.customDomain
            ? [payload]
            : [];

        setDomains(records);
      } catch (error) {
        console.error("Fetch domain error:", error);
        toast.error(
          error.response?.data?.message || "Unable to fetch domain details",
        );
        setDomains([]);
      } finally {
        setLoading((prev) => ({ ...prev, fetch: false }));
        setRefreshing(false);
      }
    },
    [backendUrl, shopId],
  );

  useEffect(() => {
    fetchDomainData();
  }, [fetchDomainData]);

  const validateInput = (value) => {
    const cleaned = value.trim().toLowerCase();

    if (!cleaned) {
      setValidation({ type: "", message: "" });
      return false;
    }

    const valid = isCustomDomain
      ? isValidCustomDomain(cleaned)
      : isValidPlatformSubdomain(cleaned);

    setValidation(
      valid
        ? {
            type: "success",
            message: isCustomDomain
              ? "Valid custom domain format."
              : "Valid Onlineshop4U subdomain format.",
          }
        : {
            type: "error",
            message: isCustomDomain
              ? "Enter a valid domain, such as example.com."
              : "Use a subdomain like mystore.onlineshop4u.in.",
          },
    );

    return valid;
  };

  const handleAddDomain = async (event) => {
    event.preventDefault();

    const cleaned = domainInput.trim().toLowerCase();

    if (!shopId) {
      toast.error("Shop information is not available");
      return;
    }

    if (!validateInput(cleaned)) {
      toast.error("Please enter a valid domain");
      return;
    }

    setLoading((prev) => ({ ...prev, add: true }));

    try {
      const response = await axios.post(
        `${backendUrl}/api/custom-domain/add`,
        {
          shopId,
          customDomain: cleaned,
          shopUsername: shopData?.shopUsername,
        },
        { withCredentials: true },
      );

      const created = response?.data?.data ?? response?.data;

      if (created?.customDomain) {
        setDomains([created]);
      } else {
        await fetchDomainData(false);
      }

      setDomainInput("");
      setValidation({ type: "", message: "" });

      toast.success("Domain request submitted successfully");
    } catch (error) {
      console.error("Add domain error:", error);
      toast.error(
        error.response?.data?.message || "Unable to submit domain request",
      );
    } finally {
      setLoading((prev) => ({ ...prev, add: false }));
    }
  };

  const handleVerify = async () => {
    if (!domainId) {
      toast.error("Domain record not found");
      return;
    }

    setLoading((prev) => ({ ...prev, verify: true }));

    try {
      // Axios config belongs in the third argument, not the request body.
      await axios.post(
        `${backendUrl}/api/custom-domain/verify/${domainId}`,
        {},
        { withCredentials: true },
      );

      toast.success("Domain verification initiated");
      await fetchDomainData(false);
    } catch (error) {
      console.error("Verify domain error:", error);
      toast.error(
        error.response?.data?.message || "Domain verification failed",
      );
    } finally {
      setLoading((prev) => ({ ...prev, verify: false }));
    }
  };

  const handleDelete = async () => {
    if (!domainId) return;

    setLoading((prev) => ({ ...prev, delete: true }));

    try {
      await axios.delete(`${backendUrl}/api/custom-domain/delete/${domainId}`, {
        withCredentials: true,
      });

      setDomains([]);
      setShowDelete(false);
      toast.success("Domain removed successfully");
    } catch (error) {
      console.error("Delete domain error:", error);
      toast.error(error.response?.data?.message || "Unable to remove domain");
    } finally {
      setLoading((prev) => ({ ...prev, delete: false }));
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchDomainData(false);
  };

  const domainStatus = normalizeStatus(domain?.status);
  const sslStatus = normalizeStatus(domain?.sslStatus);

  const canVerify =
    domain &&
    ["pending", "pending_verification", "failed", "error"].includes(
      domainStatus,
    );

  const verificationActive = domainStatus === "active";
  const sslActive = sslStatus === "active";

  const inputClass = useMemo(() => {
    if (validation.type === "success") {
      return "border-emerald-300 focus:border-emerald-500 focus:ring-emerald-100";
    }

    if (validation.type === "error") {
      return "border-red-300 focus:border-red-500 focus:ring-red-100";
    }

    return "border-[#EADBE5] focus:border-[#E7489B] focus:ring-[#FCEAF3]";
  }, [validation.type]);

  const handleOpenDomain = () => {
    if (!domain?.customDomain) return;

    const url = `https://${domain.customDomain}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full min-w-0 space-y-5 pb-6">
      {/* Page heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FCEAF3] text-[#C83D88]">
              <Globe size={21} />
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-[#382B46] sm:text-xl">
                Domain Management
              </h1>
              <p className="mt-0.5 text-xs text-[#74677D] sm:text-sm">
                Connect, verify and manage your store address.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading.fetch || refreshing}
          className="inline-flex w-fit items-center justify-center gap-2 rounded-md border border-[#eec8de] bg-white px-4 py-2.5 text-xs font-semibold text-[#564e5c] shadow-sm transition hover:border-[#E7489B] hover:text-[#C83D88] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            size={15}
            className={loading.fetch || refreshing ? "animate-spin" : ""}
          />
          Refresh status
        </button>
      </div>

      {/* Plan information */}
      <div className="flex flex-col gap-3 rounded-md border border-[#e4e4e4] bg-gradient-to-r from-[#FFF7FB] to-[#F8F3FF] p-2 sm:flex-row sm:items-center sm:justify-between sm:p-2">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#C83D88] shadow-sm">
            <Settings2 size={19} />
          </div>

          <div>
            <p className="text-sm font-bold text-[#382B46]">
              {isCustomDomain
                ? "Custom domain access"
                : "Platform subdomain access"}
            </p>
            <p className="mt-1 text-xs leading-5 text-[#74677D]">
              {isCustomDomain
                ? "Your plan supports connecting your own registered domain."
                : "Your current plan uses an Onlineshop4U subdomain for your store."}
            </p>
          </div>
        </div>

        <span className="w-fit rounded-full border border-white bg-white/80 px-3 py-1.5 text-xs font-bold text-[#913BA5]">
          {plan?.subscription?.planName || "Welcome Plan"}
        </span>
      </div>

      {/* Domain form */}
      {!domain && (
        <section
          id="connect-domain"
          className="overflow-hidden rounded-md border border-[#d6d6d6] bg-white shadow-sm"
        >
          <SectionHeading
            icon={Plus}
            title={
              isCustomDomain
                ? "Connect your custom domain"
                : "Create your store subdomain"
            }
            description={
              isCustomDomain
                ? "Enter the domain you own and want to connect to your store."
                : "Choose a subdomain under onlineshop4u.in."
            }
          />

          <form onSubmit={handleAddDomain} className="space-y-4 p-4 sm:p-5">
            <div>
              <label
                htmlFor="domainInput"
                className="mb-2 block text-xs font-bold text-[#382B46]"
              >
                {isCustomDomain ? "Your domain name" : "Your store subdomain"}
              </label>

              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="min-w-0 flex-1">
                  <input
                    id="domainInput"
                    type="text"
                    value={domainInput}
                    onChange={(event) => {
                      setDomainInput(event.target.value);
                      validateInput(event.target.value);
                    }}
                    placeholder={
                      isCustomDomain ? "example.com" : "mystore.onlineshop4u.in"
                    }
                    autoComplete="off"
                    spellCheck="false"
                    disabled={loading.add}
                    className={`h-12 w-full rounded-md border border-gray-300 bg-white px-4 text-sm font-medium text-[#382B46] outline-none transition placeholder:text-[#B3A6B8] focus:ring-4 disabled:bg-slate-50 ${inputClass}`}
                  />

                  {validation.message && (
                    <p
                      className={`mt-2 flex items-start gap-1.5 text-xs ${
                        validation.type === "success"
                          ? "text-emerald-600"
                          : "text-red-500"
                      }`}
                    >
                      {validation.type === "success" ? (
                        <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
                      ) : (
                        <AlertCircle size={14} className="mt-0.5 shrink-0" />
                      )}
                      {validation.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading.add || !domainInput.trim()}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#E7489B] to-[#913BA5] px-5 text-sm font-bold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading.add ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <Plus size={17} />
                  )}
                  {loading.add ? "Submitting..." : "Connect domain"}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-[#F0DFE9] bg-[#FFFAF5] p-3">
              <Info size={16} className="mt-0.5 shrink-0 text-[#C83D88]" />
              <p className="text-xs leading-5 text-[#74677D]">
                {isCustomDomain
                  ? "Make sure you own this domain and can access its DNS or nameserver settings. Your domain request will be checked before activation."
                  : "Use only a subdomain ending with .onlineshop4u.in. For example: mystore.onlineshop4u.in."}
              </p>
            </div>
          </form>
        </section>
      )}

      {/* DNS setup guide */}
      {isCustomDomain && !domain && (
        <section className="overflow-hidden rounded-2xl border border-[#F0DFE9] bg-white shadow-sm">
          <SectionHeading
            icon={Server}
            title="DNS setup instructions"
            description="Configure these nameservers with your domain registrar before requesting verification."
          />

          <div className="space-y-4 p-4 sm:p-5">
            <div className="grid gap-3 sm:grid-cols-2">
              {NAMESERVERS.map((server, index) => (
                <div
                  key={server}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#F0DFE9] bg-[#FFFAF5] p-3"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#A18FA7]">
                      Nameserver {index + 1}
                    </p>
                    <p className="mt-1 break-all text-sm font-bold text-[#382B46]">
                      {server}
                    </p>
                  </div>
                  <CopyButton value={server} />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <a
                href="https://www.namecheap.com/support/knowledgebase/article.aspx/767/10/how-can-i-change-the-nameservers-for-my-domain"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#C83D88] hover:underline"
              >
                Namecheap guide <ArrowUpRight size={13} />
              </a>

              <a
                href="https://in.godaddy.com/help/change-nameservers-for-my-domains-664"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#C83D88] hover:underline"
              >
                GoDaddy guide <ArrowUpRight size={13} />
              </a>

              <a
                href="https://secure.hojohost.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#C83D88] hover:underline"
              >
                Buy a domain <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Domain loading */}
      {loading.fetch && !domain && (
        <div className="rounded-2xl border border-[#F0DFE9] bg-white p-10 text-center">
          <Loader2 size={25} className="mx-auto animate-spin text-[#C83D88]" />
          <p className="mt-3 text-sm font-medium text-[#74677D]">
            Loading domain information...
          </p>
        </div>
      )}

      {/* Empty state */}
      {!loading.fetch && !domain && (
        <section className="overflow-hidden rounded-2xl border border-[#F0DFE9] bg-white shadow-sm">
          <EmptyDomain
            isCustomDomain={isCustomDomain}
            onFocus={() =>
              document
                .getElementById("domainInput")
                ?.scrollIntoView({ behavior: "smooth", block: "center" })
            }
          />
        </section>
      )}

      {/* Connected domain */}
      {domain && (
        <section className="overflow-hidden rounded-2xl border border-[#F0DFE9] bg-white shadow-sm">
          <SectionHeading
            icon={Globe}
            title="Connected domain"
            description="Monitor your domain verification and SSL certificate."
            action={
              <button
                type="button"
                onClick={handleOpenDomain}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#F0DFE9] px-3 py-2 text-xs font-bold text-[#C83D88] transition hover:bg-[#FFF7FB]"
              >
                Visit site <ExternalLink size={14} />
              </button>
            }
          />

          <div className="space-y-5 p-4 sm:p-5">
            {/* Main domain card */}
            <div className="rounded-2xl border border-[#F0DFE9] bg-gradient-to-br from-[#FFFAF5] to-[#FFF7FB] p-4 sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#C83D88] shadow-sm">
                    <Globe size={24} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#A18FA7]">
                      Store address
                    </p>
                    <h3 className="mt-1 break-all text-base font-extrabold text-[#382B46] sm:text-xl">
                      {domain.customDomain}
                    </h3>
                    <p className="mt-1 text-xs text-[#74677D]">
                      Added {formatDate(domain.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={domain.status} />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#F0DFE9] pt-4">
                <button
                  type="button"
                  onClick={handleOpenDomain}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#382B46] px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-[#51405F]"
                >
                  <ExternalLink size={14} />
                  Open website
                </button>

                {canVerify && (
                  <button
                    type="button"
                    onClick={handleVerify}
                    disabled={loading.verify}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E7489B] to-[#913BA5] px-3.5 py-2.5 text-xs font-bold text-white transition hover:opacity-90 disabled:opacity-50"
                  >
                    {loading.verify ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <ShieldCheck size={14} />
                    )}
                    {loading.verify ? "Checking..." : "Verify domain"}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowDelete(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-3.5 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>
            </div>

            {/* Status cards */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#F0DFE9] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[#74677D]">
                    <ShieldCheck size={17} />
                    <span className="text-xs font-bold">
                      Domain verification
                    </span>
                  </div>
                  <StatusBadge status={domain.status} />
                </div>

                <p className="mt-3 text-xs leading-5 text-[#74677D]">
                  {verificationActive
                    ? "Your domain verification is active."
                    : "Your domain is not fully verified yet. Check your DNS configuration and run verification again."}
                </p>
              </div>

              <div className="rounded-xl border border-[#F0DFE9] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[#74677D]">
                    {sslActive ? (
                      <ShieldCheck size={17} />
                    ) : (
                      <ShieldAlert size={17} />
                    )}
                    <span className="text-xs font-bold">SSL certificate</span>
                  </div>
                  <StatusBadge status={domain.sslStatus} />
                </div>

                <p className="mt-3 text-xs leading-5 text-[#74677D]">
                  {sslActive
                    ? "SSL is active. Your website can use a secure HTTPS connection."
                    : "SSL is not active yet. It may need additional time after DNS verification."}
                </p>
              </div>
            </div>

            {/* Domain information */}
            <div className="rounded-xl border border-[#F0DFE9] p-4">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-[#382B46]">
                <Info size={16} className="text-[#C83D88]" />
                Domain information
              </h3>

              <div className="divide-y divide-[#F0DFE9]">
                <InfoRow label="Domain" value={domain.customDomain} copyable />
                <InfoRow
                  label="Verification status"
                  value={String(domain.status || "pending").replaceAll(
                    "_",
                    " ",
                  )}
                />
                <InfoRow
                  label="SSL status"
                  value={String(domain.sslStatus || "pending").replaceAll(
                    "_",
                    " ",
                  )}
                />
                <InfoRow
                  label="Last updated"
                  value={formatDate(domain.updatedAt)}
                />
              </div>
            </div>

            {/* DNS instructions for custom domains */}
            {isCustomDomain && (
              <div className="rounded-xl border border-[#F0DFE9] bg-[#FFFAF5] p-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#382B46]">
                  <Server size={16} className="text-[#C83D88]" />
                  Required nameservers
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#74677D]">
                  Confirm these nameservers are configured at your registrar.
                </p>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {NAMESERVERS.map((server, index) => (
                    <div
                      key={server}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#F0DFE9] bg-white px-3 py-2.5"
                    >
                      <span className="min-w-0 break-all text-xs font-semibold text-[#382B46]">
                        NS {index + 1}: {server}
                      </span>
                      <CopyButton value={server} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!verificationActive && (
              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3">
                <AlertCircle
                  size={16}
                  className="mt-0.5 shrink-0 text-amber-600"
                />
                <p className="text-xs leading-5 text-amber-800">
                  Your domain is not active yet. Confirm your DNS settings
                  before requesting another verification. DNS changes can take
                  time to propagate.
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Delete confirmation */}
      {showDelete && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !loading.delete) {
              setShowDelete(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-domain-title"
            className="w-full max-w-md rounded-2xl border border-[#F0DFE9] bg-white p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Trash2 size={20} />
                </div>

                <div>
                  <h3
                    id="delete-domain-title"
                    className="text-base font-extrabold text-[#382B46]"
                  >
                    Remove domain?
                  </h3>
                  <p className="mt-1 text-xs text-[#74677D]">
                    This action cannot be undone.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowDelete(false)}
                disabled={loading.delete}
                className="rounded-lg p-1.5 text-[#74677D] hover:bg-slate-100 disabled:opacity-50"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-red-100 bg-red-50 p-3">
              <p className="break-all text-sm font-bold text-red-700">
                {domain?.customDomain}
              </p>
              <p className="mt-1 text-xs leading-5 text-red-600">
                Your store will no longer be connected to this domain after
                removal.
              </p>
            </div>

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowDelete(false)}
                disabled={loading.delete}
                className="rounded-xl border border-[#F0DFE9] px-4 py-2.5 text-sm font-bold text-[#74677D] transition hover:bg-slate-50 disabled:opacity-50"
              >
                Keep domain
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={loading.delete}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
              >
                {loading.delete && (
                  <Loader2 size={15} className="animate-spin" />
                )}
                {loading.delete ? "Removing..." : "Remove domain"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
