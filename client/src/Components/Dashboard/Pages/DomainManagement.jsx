// // components/CustomDomainSettings.js
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useContext } from "react";
// import { AppContext } from "../../../../Context/Global_Context";
// import {
//   FiExternalLink,
//   FiTrash2,
//   FiRefreshCw,
//   FiCheckCircle,
//   FiAlertCircle,
//   FiClock,
// } from "react-icons/fi";

// const CustomDomainMappingSettings = () => {
//   const { shop, backendUrl } = useContext(AppContext);
//   const [domain, setDomain] = useState("");
//   const [customDomains, setCustomDomains] = useState([]);
//   const [loading, setLoading] = useState({
//     add: false,
//     verify: null,
//     delete: null,
//   });
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   //  const fetchCustomDomains = async () => {
//   //   try {
//   //     const res = await axios.get(`${backendUrl}/api/custom-domain/${shop[0]?._id}`);
//   //     if (res.data) {
//   //       setCustomDomains(res.data);
//   //     } else {
//   //       setCustomDomains([]); // Set empty array if no data
//   //       setError('No domains found for this shop');
//   //       setTimeout(() => setError(''), 5000);
//   //     }
//   //   } catch (err) {
//   //     console.error('Fetch domains error:', err);
//   //     setError(err.response?.data?.message || 'Failed to fetch domains');
//   //     setTimeout(() => setError(''), 5000);
//   //   }
//   // };
//   //   useEffect(() => {
//   //     fetchCustomDomains();
//   //   }, [shop[0]?._id]);
//   // const addDomain = async (e) => {
//   //   e.preventDefault();
//   //   if (!domain) return;

//   //   setLoading({ ...loading, add: true });
//   //   setError('');
//   //   setSuccess('');

//   //   try {
//   //     const data = {
//   //       shopId: shop[0]?._id,
//   //       shopUsername: shop[0]?.shopUsername,
//   //       customDomain: domain
//   //     };

//   //     const res = await axios.post(`${backendUrl}/api/custom-domain`, data);
//   //     setCustomDomains([...customDomains, res.data]);
//   //     setDomain('');
//   //     setSuccess('Domain added successfully!');
//   //     setTimeout(() => setSuccess(''), 5000);
//   //   } catch (err) {
//   //     setError(err.response?.data?.message || 'Failed to add domain');
//   //     setTimeout(() => setError(''), 5000);
//   //   } finally {
//   //     setLoading({ ...loading, add: false });
//   //   }
//   // };

//   // const verifyDomain = async (domainId) => {
//   //   try {
//   //     setLoading({ ...loading, verify: domainId });
//   //     setError('');

//   //     await axios.post(`${backendUrl}/api/custom-domain/${domainId}/verify`);
//   //     await fetchCustomDomains();

//   //     setSuccess('DNS verification initiated! This may take a few minutes.');
//   //     setTimeout(() => setSuccess(''), 5000);
//   //   } catch (err) {
//   //     setError(err.response?.data?.error || 'Verification failed');
//   //     setTimeout(() => setError(''), 5000);
//   //   } finally {
//   //     setLoading({ ...loading, verify: null });
//   //   }
//   // };

//   // const deleteDomain = async (domainId) => {
//   //   try {
//   //     setLoading({ ...loading, delete: domainId });
//   //     setError('');

//   //     await axios.delete(`${backendUrl}/api/custom-domain/${domainId}`);
//   //     setCustomDomains(customDomains.filter(d => d._id !== domainId));

//   //     setSuccess('Domain removed successfully!');
//   //     setTimeout(() => setSuccess(''), 5000);
//   //   } catch (err) {
//   //     setError(err.response?.data?.error || 'Failed to delete domain');
//   //     setTimeout(() => setError(''), 5000);
//   //   } finally {
//   //     setLoading({ ...loading, delete: null });
//   //   }
//   // };
//   // Fetch domains with error handling
//   const fetchCustomDomains = async () => {
//     setLoading((prev) => ({ ...prev, refresh: true }));
//     try {
//       const res = await axios.get(
//         `${backendUrl}/api/custom-domain/${shop[0]._id}`,
//         {
//           withCredentials: true, // Needed for cookie-based auth
//         }
//       );

//       setCustomDomains(res.data.data || []);
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Failed to fetch domains");
//     } finally {
//       setLoading((prev) => ({ ...prev, refresh: false }));
//     }
//   };
//   useEffect(() => {
//     if (shop[0]?._id) {
//       fetchCustomDomains();
//     }
//   }, [shop[0]?._id]);

//   // Add new domain
//   const addDomain = async (e) => {
//     e.preventDefault();
//     if (!domain) return;

//     setLoading({ ...loading, add: true });

//     try {
//       const res = await axios.post(
//         `${backendUrl}/api/custom-domain/add`,
//         {
//           shopId: shop[0]._id,
//           customDomain: domain,
//           shopUsername: shop[0].shopUsername,
//         },
//         {
//           withCredentials: true, // Needed for cookie-based auth
//         }
//       );

//       console.log(res.data.data);

//       setCustomDomains(res.data.data);
//       setDomain("");
//       toast.success("Domain added successfully!");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Failed to add domain");
//       console.log(err);
//     } finally {
//       setLoading({ ...loading, add: false });
//     }
//   };

//   // Verify domain DNS records
//   const verifyDomain = async (shopId) => {
//     setLoading({ ...loading, verify: shopId });

//     try {
//       await axios.post(
//         `${backendUrl}/api/domains/domain/${shopId}/activate`,
//         {},
//         {
//           withCredentials: true, // 🔥 Must send cookies!
//         }
//       );
//       await fetchCustomDomains();
//       toast.success("Verification initiated! This may take a few minutes.");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Verification failed");
//       console.log(err);
//       console.log(err);
//     } finally {
//       setLoading({ ...loading, verify: null });
//     }
//   };
//   // Delete domain
//   const deleteDomain = async (domainId) => {
//     if (!window.confirm("Are you sure you want to delete this domain?")) return;

//     setLoading({ ...loading, delete: domainId });

//     try {
//       await axios.delete(`${backendUrl}/api/custom-domain/${domainId}`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//           "Content-Type": "application/json",
//         },
//         withCredentials: true, // Needed for cookie-based auth
//       });
//       setCustomDomains(customDomains.filter((d) => d._id !== domainId));
//       toast.success("Domain removed successfully!");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Failed to delete domain");
//     } finally {
//       setLoading({ ...loading, delete: null });
//     }
//   };

//   // Status icon component
//   const StatusIcon = ({ status, text }) => {
//     const getIcon = () => {
//       switch (status) {
//         case "active":
//           return <FiCheckCircle className="text-green-500" />;
//         case "failed":
//           return <FiAlertCircle className="text-red-500" />;
//         default:
//           return <FiClock className="text-yellow-500" />;
//       }
//     };

//     return (
//       <div className="flex items-center">
//         {getIcon()}
//         <span className="ml-2 text-sm capitalize">{text || status}</span>
//       </div>
//     );
//   };
//   const getStatusIcon = (status) => {
//     switch (status) {
//       case "active":
//         return <FiCheckCircle className="text-green-500" />;
//       case "failed":
//         return <FiAlertCircle className="text-red-500" />;
//       default:
//         return <FiClock className="text-yellow-500" />;
//     }
//   };

//   const openDomainLink = (domain) => {
//     window.open(`https://${domain}`, "_blank");
//   };

//   return (
//     <div className="max-w-4xl mx-auto p-4 sm:p-6">
//       <div className="bg-white rounded-lg shadow-md overflow-hidden">
//         {/* Header */}
//         <div className="px-6 py-4 border-b border-gray-200">
//           <h2 className="text-xl font-semibold text-gray-800">
//             Custom Domain Setup
//           </h2>
//           <p className="text-sm text-gray-600 mt-1">
//             Connect your own domain to your shop:{" "}
//             <span className="font-medium">{shop[0]?.shopUsername}</span>
//           </p>
//         </div>

//         {/* Add Domain Form */}
//         <div className="px-6 py-4 border-b border-gray-200">
//           <form onSubmit={addDomain} className="space-y-4">
//             <div>
//               <label
//                 htmlFor="domain"
//                 className="block text-sm font-medium text-gray-700 mb-1"
//               >
//                 Request Your Custom domain
//               </label>
//               <div className="flex gap-2">
//                 <input
//                   type="text"
//                   id="domain"
//                   value={domain}
//                   onChange={(e) => setDomain(e.target.value)}
//                   placeholder="mystore.com"
//                   className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   required
//                 />
//                 <button
//                   type="submit"
//                   disabled={loading.add}
//                   className={`px-4 py-2 rounded-md text-white ${
//                     loading.add
//                       ? "bg-blue-400"
//                       : "bg-blue-600 hover:bg-blue-700"
//                   } transition-colors flex items-center`}
//                 >
//                   {loading.add ? (
//                     <>
//                       <FiRefreshCw className="animate-spin mr-2" />
//                       Requesting...
//                     </>
//                   ) : (
//                     "Send Request"
//                   )}
//                 </button>
//               </div>
//             </div>
//           </form>
//         </div>

//         {/* Status Messages */}
//         <div className="px-6 py-2">
//           {error && (
//             <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
//               <div className="flex items-center">
//                 <FiAlertCircle className="text-red-500 mr-2" />
//                 <p className="text-sm text-red-700">{error}</p>
//               </div>
//             </div>
//           )}
//           {success && (
//             <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
//               <div className="flex items-center">
//                 <FiCheckCircle className="text-green-500 mr-2" />
//                 <p className="text-sm text-green-700">{success}</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Domain List */}
//         <div className="px-6 py-4">
//           <h3 className="text-lg font-medium text-gray-800 mb-4">
//             Your Domains
//           </h3>

//           {customDomains.length > 0 ? (
//             <div className="overflow-hidden border border-gray-200 rounded-lg">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th
//                       scope="col"
//                       className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Domain
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Status
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       SSL
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {customDomains.map((d) => (
//                     <tr key={d._id}>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="flex items-center">
//                           <span className="text-sm font-medium text-gray-900">
//                             {d.customDomain}
//                           </span>
//                           <button
//                             onClick={() => openDomainLink(d.customDomain)}
//                             className="ml-2 text-gray-400 hover:text-blue-500"
//                             title="Visit domain"
//                           >
//                             <FiExternalLink size={14} />
//                           </button>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="flex items-center">
//                           {getStatusIcon(d.status)}
//                           <span className="ml-2 text-sm text-gray-500 capitalize">
//                             {d.status}
//                           </span>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="flex items-center">
//                           {getStatusIcon(d.sslStatus)}
//                           <span className="ml-2 text-sm text-gray-500 capitalize">
//                             {d.sslStatus}
//                           </span>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                         <div className="flex justify-end space-x-2">
//                           {d.status === "pending" && (
//                             <button
//                               onClick={() => verifyDomain(d._id)}
//                               disabled={loading.verify === d._id}
//                               className="text-blue-600 hover:text-blue-900 flex items-center"
//                             >
//                               {loading.verify === d._id ? (
//                                 <FiRefreshCw className="animate-spin mr-1" />
//                               ) : (
//                                 <FiCheckCircle className="mr-1" />
//                               )}
//                               Verify
//                             </button>
//                           )}
//                           <button
//                             onClick={() => deleteDomain(d._id)}
//                             disabled={loading.delete === d._id}
//                             className="text-red-600 hover:text-red-900 flex items-center"
//                           >
//                             {loading.delete === d._id ? (
//                               <FiRefreshCw className="animate-spin mr-1" />
//                             ) : (
//                               <FiTrash2 className="mr-1" />
//                             )}
//                             Remove
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           ) : (
//             <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
//               <svg
//                 className="mx-auto h-12 w-12 text-gray-400"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
//                 />
//               </svg>
//               <h3 className="mt-2 text-sm font-medium text-gray-900">
//                 No domains added
//               </h3>
//               <p className="mt-1 text-sm text-gray-500">
//                 Add your first domain to get started.
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Setup Instructions */}
//         <div className="bg-blue-50 px-6 py-4 border-t border-gray-200">
//           <h4 className="text-sm font-medium text-blue-800 mb-2">
//             Setup Instructions
//           </h4>
//           <ol className="list-decimal pl-5 space-y-1 text-sm text-blue-700">
//             <li>Add your domain above</li>
//             <li>
//               Create a CNAME record in your DNS settings pointing to
//               <code className="bg-blue-100 px-1.5 py-0.5 rounded mx-1 font-mono">{`${
//                 import.meta.env.VITE_APP_FRONTEND_API_URL
//               }/${shop[0]?.shopUsername}`}</code>
//             </li>
//             <li>Click "Verify" in your domain list</li>
//             <li>
//               Wait for SSL certificate to be generated (may take a few minutes)
//             </li>
//           </ol>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CustomDomainMappingSettings;

// import React, { useContext, useEffect, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { AppContext } from "../../../../Context/Global_Context";
// import {
//   FiExternalLink,
//   FiTrash2,
//   FiRefreshCw,
//   FiCheckCircle,
//   FiAlertCircle,
//   FiClock,
// } from "react-icons/fi";
// export default function CustomDomainMappingSettings() {
//   const { shop, backendUrl } = useContext(AppContext);
//   const [domain, setDomain] = useState("");
//   const [domains, setDomains] = useState([]);
//   const [newDomain, setNewDomain] = useState("");
//   const [domainValid, setDomainValid] = useState(null); // null, true, false
//   const [customDomains, setCustomDomains] = useState([]);
//   const [loading, setLoading] = useState({
//     add: false,
//     verify: null,
//     delete: null,
//   });
//   const [validationMsg, setValidationMsg] = useState({ type: "", text: "" });
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   useEffect(() => {
//     const fetchDomainData = async () => {
//       try {
//         const res = await axios.get(
//           `${backendUrl}/api/custom-domain/${shop[0]?._id}`
//         );

//         setDomains([res.data]);
//       } catch (err) {
//         console.error("Failed to fetch domain:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (shop[0]?._id) {
//       fetchDomainData();
//     }
//   }, [shop[0]?._id]);

//   const validateDomain = (value) => {
//     // Basic domain regex: allows subdomains and TLDs
//     const domainRegex = /^(?!:\/\/)([a-zA-Z0-9-_]+\.)+[a-zA-Z]{2,}$/;
//     return domainRegex.test(value.trim());
//   };
//   const handleDomainChange = (value) => {
//     setDomain(value);

//     if (!value.trim()) {
//       setValidationMsg({ type: "", text: "" });
//       return;
//     }

//     if (validateDomain(value)) {
//       setValidationMsg({
//         type: "success",
//         text: "✅ Domain format looks good!",
//       });
//     } else {
//       setValidationMsg({
//         type: "error",
//         text: "❌ Invalid domain format (e.g., example.com)",
//       });
//     }
//   };
//   const addDomain = async (e) => {
//     e.preventDefault();

//     if (!domain) {
//       toast.error("Please enter a domain name");
//       return;
//     }

//     if (!validateDomain(domain)) {
//       toast.error("Please enter a valid domain name (e.g., example.com)");
//       return;
//     }

//     setLoading((prev) => ({ ...prev, add: true }));

//     try {
//       const res = await axios.post(
//         `${backendUrl}/api/custom-domain/add`,
//         {
//           shopId: shop[0]._id,
//           customDomain: domain.trim(),
//           shopUsername: shop[0].shopUsername,
//         },
//         { withCredentials: true } // Needed for cookie-based auth
//       );

//       // Append new domain to the list instead of replacing
//       setCustomDomains((prev) => [...prev, res.data.data]);

//       setDomain("");
//       toast.success("Domain request submitted. Awaiting admin approval.");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Failed to add domain");
//       console.error(err);
//     } finally {
//       setLoading((prev) => ({ ...prev, add: false }));
//     }
//   };

//   // Verify domain DNS records

//   // const verifyDomain = async (shopId) => {
//   //   setLoading({ ...loading, verify: shopId });

//   //   try {
//   //     await axios.post(
//   //       `${backendUrl}/api/custom-domain/verify/${shopId}`,
//   //       {},
//   //       {
//   //         withCredentials: true, // 🔥 Must send cookies!
//   //       }
//   //     );
//   //     toast.success("Verification initiated! This may take a few minutes.");
//   //   } catch (err) {
//   //     toast.error(err.response?.data?.message || "Verification failed");
//   //     console.log(err);
//   //     console.log(err);
//   //   } finally {
//   //     setLoading({ ...loading, verify: null });
//   //   }
//   // };
//   const approveCustomDomain = async (shopId) => {
//     setLoading((prev) => ({ ...prev, approve: shopId }));

//     try {
//       await axios.post(
//         `${backendUrl}/api/custom-domain/approve/${shopId}`,
//         {},
//         {
//           withCredentials: true, // send cookies for authentication
//         }
//       );

//       toast.success("Domain approved successfully!");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Domain approval failed");
//       console.error("Approval error:", err);
//     } finally {
//       setLoading((prev) => ({ ...prev, approve: null }));
//     }
//   };

//   // Delete domain
//   const deleteDomain = async (domainId) => {
//     if (!window.confirm("Are you sure you want to delete this domain?")) return;

//     setLoading({ ...loading, delete: domainId });

//     try {
//       await axios.delete(`${backendUrl}/api/custom-domain/${domainId}`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//           "Content-Type": "application/json",
//         },
//         withCredentials: true, // Needed for cookie-based auth
//       });
//       setCustomDomains(customDomains.filter((d) => d._id !== domainId));
//       toast.success("Domain removed successfully!");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Failed to delete domain");
//     } finally {
//       setLoading({ ...loading, delete: null });
//     }
//   };

//   // Status icon component
//   const StatusIcon = ({ status, text }) => {
//     const getIcon = () => {
//       switch (status) {
//         case "active":
//           return <FiCheckCircle className="text-green-500" />;
//         case "failed":
//           return <FiAlertCircle className="text-red-500" />;
//         default:
//           return <FiClock className="text-yellow-500" />;
//       }
//     };

//     return (
//       <div className="flex items-center">
//         {getIcon()}
//         <span className="ml-2 text-sm capitalize">{text || status}</span>
//       </div>
//     );
//   };
//   const getStatusIcon = (status) => {
//     switch (status) {
//       case "active":
//         return <FiCheckCircle className="text-green-500" />;
//       case "failed":
//         return <FiAlertCircle className="text-red-500" />;
//       default:
//         return <FiClock className="text-yellow-500" />;
//     }
//   };

//   const openDomainLink = (domain) => {
//     window.open(`https://${domain}`, "_blank");
//   };

//   return (
//     <div className="max-w-[100%] mx-auto p-0 md:p-0 h-auto">
//       {/* Header */}
//       <div className="bg-white shadow rounded-xl p-6 space-y-4">
//         <h1 className="text-2xl font-bold text-gray-800">
//           Read Before Sending Custom Domain Request
//         </h1>
//         <p className="text-gray-600">
//           Before we can set up your custom domain, you'll need to add some
//           nameservers to your domain registrar account. This will allow your
//           custom domain to point to our website so we can display your site.
//         </p>

//         <p className="text-gray-600">
//           Different registrars like GoDaddy and Namecheap have different
//           interfaces for adding nameservers. If you’re having trouble, contact
//           their support for assistance.
//         </p>

//         {/* Nameserver list */}
//         <div className="bg-gray-50 rounded-lg p-4">
//           <h2 className="font-semibold text-gray-800 mb-2">
//             Nameservers to add:
//           </h2>
//           <ul className="list-disc pl-6 text-blue-600 space-y-1">
//             <li>
//               <a
//                 href="https://ns1.onlineshop4u.in"
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 ns1.onlineshop4u.in
//               </a>
//             </li>
//             <li>
//               <a
//                 href="https://ns2.onlineshop4u.in"
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 ns1.onlineshop4u.in
//               </a>
//             </li>
//           </ul>
//         </div>

//         {/* Help Links */}
//         <div className="space-y-2">
//           <a href="#" className="text-blue-500 hover:underline">
//             How to Change Nameservers in Namecheap
//           </a>
//           <br />
//           <a href="#" className="text-blue-500 hover:underline">
//             How to Change Nameservers in GoDaddy
//           </a>
//         </div>

//         <p className="text-gray-600">
//           Once you've added these nameservers, send the request so we can
//           proceed with setting up your custom domain.
//         </p>
//       </div>

//       {/* Domain request form */}
//       <div className="mt-6 bg-white shadow rounded-xl p-6">

//         {domains.length <=0 && <>
//                 <h2 className="text-xl font-bold text-gray-800 mb-4">
//           Request Custom Domain
//         </h2>
//         {/* Add Domain Form */}
//         <div className="px-0 py-4 border-b border-gray-200">
//           <form
//             onSubmit={addDomain}
//             className="flex flex-col sm:flex-row gap-3"
//           >
//             <div className="relative w-[50%]">
//               <input
//                 type="text"
//                 placeholder="yourdomain.com"
//                 value={domain}
//                 onChange={(e) => handleDomainChange(e.target.value)}
//                 className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 ${
//                   validationMsg.type === "error"
//                     ? "border-red-500 focus:ring-red-300"
//                     : validationMsg.type === "success"
//                     ? "border-green-500 focus:ring-green-300"
//                     : "border-gray-300 focus:ring-blue-500"
//                 }`}
//                 disabled={loading.add}
//               />
//               {validationMsg.text && (
//                 <p
//                   className={`text-sm mt-1 w-[100%] block absolute ${
//                     validationMsg.type === "error"
//                       ? "text-red-500"
//                       : "text-green-600"
//                   }`}
//                 >
//                   {validationMsg.text}
//                 </p>
//               )}
//             </div>

//             <button
//               type="submit"
//               disabled={loading.add}
//               className={`${
//                 loading.add ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
//               } text-white px-6 py-2 rounded-lg transition`}
//             >
//               {loading.add ? "Submitting..." : "Send Request"}
//             </button>
//           </form>
//           <p className="text-sm text-gray-500 mt-9">
//             After submitting, our team will verify your domain settings and
//             approve it for connection. Please make sure you have set the correct
//             nameservers before requesting.
//           </p>
//         </div>

//         {/* Status Messages */}
//         <div className="px-0 py-0">
//           {error && (
//             <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
//               <div className="flex items-center">
//                 <FiAlertCircle className="text-red-500 mr-2" />
//                 <p className="text-sm text-red-700">{error}</p>
//               </div>
//             </div>
//           )}
//           {success && (
//             <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
//               <div className="flex items-center">
//                 <FiCheckCircle className="text-green-500 mr-2" />
//                 <p className="text-sm text-green-700">{success}</p>
//               </div>
//             </div>
//           )}
//         </div>
        
//         </>}


//         {/* Domain List */}
//         <div className="px-6 py-4">
//           <h3 className="text-lg font-medium text-gray-800 mb-4">
//             Your Domain
//           </h3>

//           {domains.length > 0 ? (
//             <div className="overflow-hidden border border-gray-200 rounded-lg">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th
//                       scope="col"
//                       className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Domain
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Status
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       SSL
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {domains.map((d) => (
//                     <>
//                       <tr key={d._id}>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center">
//                             <span className="text-sm font-medium text-gray-900">
//                               {d.customDomain}
//                             </span>
//                             <button
//                               onClick={() => openDomainLink(d.customDomain)}
//                               className="ml-2 text-gray-400 hover:text-blue-500"
//                               title="Visit domain"
//                             >
//                               <FiExternalLink size={14} />
//                             </button>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center">
//                             {getStatusIcon(d.status)}
//                             <span className="ml-2 text-sm text-gray-500 capitalize">
//                               {d.status}
//                             </span>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center">
//                             {getStatusIcon(d.sslStatus)}
//                             <span className="ml-2 text-sm text-gray-500 capitalize">
//                               {d.sslStatus}
//                             </span>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                           <div className="flex justify-end space-x-2">
//                             {d.status == "pending_verification" && (
//                               <button
//                                 onClick={() => approveCustomDomain(d._id)}
//                                 disabled={loading.verify === d._id}
//                                 className="text-blue-600 hover:text-blue-900 flex items-center"
//                               >
//                                 {loading.verify === d._id ? (
//                                   <FiRefreshCw className="animate-spin mr-1" />
//                                 ) : (
//                                   <FiCheckCircle className="mr-1" />
//                                 )}
//                                 Verify
//                               </button>
//                             )}
//                             <button
//                               onClick={() => deleteDomain(d._id)}
//                               disabled={loading.delete === d._id}
//                               className="text-red-600 hover:text-red-900 flex items-center"
//                             >
//                               {loading.delete === d._id ? (
//                                 <FiRefreshCw className="animate-spin mr-1" />
//                               ) : (
//                                 <FiTrash2 className="mr-1" />
//                               )}
//                               Remove
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     </>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           ) : (
//             <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
//               <svg
//                 className="mx-auto h-12 w-12 text-gray-400"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
//                 />
//               </svg>
//               <h3 className="mt-2 text-sm font-medium text-gray-900">
//                 No domains added
//               </h3>
//               <p className="mt-1 text-sm text-gray-500">
//                 Add your first domain to get started.
//               </p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }




import React, { useContext, useEffect, useState, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { AppContext } from "../../../../Context/Global_Context";
import {
  FiExternalLink,
  FiTrash2,
  FiRefreshCw,
  FiCheckCircle,
  FiAlertCircle,
  FiClock,
} from "react-icons/fi";
import { IoSend } from "react-icons/io5";
export default function CustomDomainMappingSettings() {
  const { shop, backendUrl } = useContext(AppContext);

  const [domainInput, setDomainInput] = useState("");
  const [validationMsg, setValidationMsg] = useState({ type: "", text: "" });

  // We expect at most one custom domain per shop, but keep an array for easy table rendering.
  const [domains, setDomains] = useState([]);

  const [loading, setLoading] = useState({
    fetch: false,
    add: false,
    approve: null, // domainId
    delete: null,  // domainId
  });

  const validateDomain = (value) => {
    const domainRegex = /^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/; // simple, robust
    return domainRegex.test(value.trim());
  };

  const handleDomainChange = (value) => {
    setDomainInput(value);

    if (!value.trim()) {
      setValidationMsg({ type: "", text: "" });
      return;
    }

    if (validateDomain(value)) {
      setValidationMsg({ type: "success", text: "✅ Domain format looks good!" });
    } else {
      setValidationMsg({
        type: "error",
        text: "❌ Invalid domain format (e.g., example.com)",
      });
    }
  };

  const normalizeToArray = (payload) => {
    // payload can be: null | domainDoc | {data: domainDoc}
    if (!payload) return [];
    const doc = payload?.data ?? payload;
    if (!doc || !doc.customDomain) return [];
    return [doc];
  };

  const fetchDomainData = useCallback(async () => {
    if (!shop?.[0]?._id) return;
    setLoading((p) => ({ ...p, fetch: true }));
    try {
      const res = await axios.get(
        `${backendUrl}/api/custom-domain/${shop[0]?._id}`,
        { withCredentials: true }
      );
      setDomains(normalizeToArray(res.data));
    } catch (err) {
      console.error("Failed to fetch domain:", err);
      toast.error(err.response?.data?.message || "Failed to fetch domain");
      setDomains([]);
    } finally {
      setLoading((p) => ({ ...p, fetch: false }));
    }
  }, [backendUrl, shop]);

  useEffect(() => {
    fetchDomainData();
  }, [fetchDomainData]);

  const addDomain = async (e) => {
    e.preventDefault();

    if (!domainInput) {
      toast.error("Please enter a domain name");
      return;
    }
    if (!validateDomain(domainInput)) {
      toast.error("Please enter a valid domain name (e.g., example.com)");
      return;
    }

    setLoading((p) => ({ ...p, add: true }));
    try {
      const res = await axios.post(
        `${backendUrl}/api/custom-domain/add`,
        {
          shopId: shop[0]._id,
          customDomain: domainInput.trim().toLowerCase(),
          shopUsername: shop[0].shopUsername,
        },
        { withCredentials: true }
      );

      // backend returns created doc in res.data.data
      const created = res?.data?.data || res?.data;
      if (created?.customDomain) {
        setDomains([created]);
      } else {
        // fallback: re-fetch if shape unknown
        await fetchDomainData();
      }

      setDomainInput("");
      setValidationMsg({ type: "", text: "" });
      toast.success("Domain request submitted. Awaiting admin approval.");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to add domain");
    } finally {
      setLoading((p) => ({ ...p, add: false }));
    }
  };

  const approveCustomDomain = async (domainId) => {
    setLoading((p) => ({ ...p, approve: domainId }));
    try {
      await axios.post(
        `${backendUrl}/api/custom-domain/approve/${domainId}`,
        {},
        { withCredentials: true }
      );
      toast.success("Verification/approval initiated!");
      await fetchDomainData();
    } catch (err) {
      console.error("Approval error:", err);
      toast.error(err.response?.data?.message || "Approval failed");
    } finally {
      setLoading((p) => ({ ...p, approve: null }));
    }
  };

  const deleteDomain = async (domainId) => {
    if (!window.confirm("Are you sure you want to delete this domain?")) return;

    setLoading((p) => ({ ...p, delete: domainId }));
    try {
      await axios.delete(`${backendUrl}/api/custom-domain/${domainId}`, {
        withCredentials: true,
      });
      setDomains([]);
      toast.success("Domain removed successfully!");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to delete domain");
    } finally {
      setLoading((p) => ({ ...p, delete: null }));
    }
  };

  const StatusPill = ({ status }) => {
    const cls =
      status === "active"
        ? "text-green-600"
        : status === "failed" || status === "error"
        ? "text-red-500"
        : "text-yellow-500";

    const Icon =
      status === "active"
        ? FiCheckCircle
        : status === "failed" || status === "error"
        ? FiAlertCircle
        : FiClock;

    return (
      <span className={`inline-flex items-center gap-1 ${cls}`}>
        <Icon className="w-4 h-4" />
        <span className="capitalize">{status || "pending"}</span>
      </span>
    );
  };

  const openDomainLink = (domain) => {
    if (!domain) return;
    window.open(`https://${domain}`, "_blank", "noopener,noreferrer");
  };

  const hasDomain = domains.length > 0;
  const domainDoc = hasDomain ? domains[0] : null;

  return (
    <div className="max-w-[100%] mx-auto p-0">
      {/* Info / Help Card */}
      <div className="bg-white shadow rounded-xl p-6 space-y-4">
        <h1 className="text-2xl font-bold text-gray-800">
          Read Before Sending Custom Domain Request
        </h1>
        <p className="text-gray-600">
          Before we can set up your custom domain, add our nameservers at your
          registrar so your domain can point to our platform.
        </p>
        <div className="bg-gray-50 rounded-lg p-4">
          <h2 className="font-semibold text-gray-800 mb-2">Nameservers to add:</h2>
          <ul className="list-disc pl-6 text-blue-600 space-y-1">
            <li>
              <a href="https://ns1.onlineshop4u.in" target="_blank" rel="noreferrer">
                ns1.onlineshop4u.in
              </a>
            </li>
            <li>
              <a href="https://ns2.onlineshop4u.in" target="_blank" rel="noreferrer">
                ns2.onlineshop4u.in
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-1">
          <a href="#" className="text-blue-500 hover:underline">
            How to change nameservers in Namecheap
          </a>
          <br />
          <a href="#" className="text-blue-500 hover:underline">
            How to change nameservers in GoDaddy
          </a>
        </div>
        <p className="text-gray-600">
          Once you’ve added these nameservers, send a request below. We’ll verify
          and approve it.
        </p>
      </div>

      {/* Add Domain Form (only when no domain yet) */}
      {!hasDomain && (
        <div className="mt-1 bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Request Custom Domain</h2>
          <form onSubmit={addDomain} className="flex flex-col sm:flex-row gap-3">
            <div className=" relative">
              <input
                type="text"
                placeholder="yourdomain.com"
                value={domainInput}
                onChange={(e) => handleDomainChange(e.target.value)}
                className={`w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-1 ${
                  validationMsg.type === "error"
                    ? "border-red-500 focus:ring-red-300"
                    : validationMsg.type === "success"
                    ? "border-green-500 focus:ring-green-300"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
                disabled={loading.add}
              />
              {validationMsg.text && (
                <p
                  className={`text-sm absolute mt-1 ${
                    validationMsg.type === "error" ? "text-red-500" : "text-green-600"
                  }`}
                >
                  {validationMsg.text}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={loading.add}
              className={`${
                loading.add ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
              } text-white px-4 py-2 rounded-md transition flex place-content-start gap-2 place-items-center my-auto`}
            >
              <IoSend/>
              {loading.add ? "Submitting..." : "Send Request"}
            </button>
          </form>
          <p className="text-sm text-gray-500 mt-8">
            After submitting, our team will verify your domain settings and approve it.
          </p>
        </div>
      )}

      {/* Domain Table */}
      <div className="mt-1 bg-white shadow rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Domain</h3>

        {loading.fetch ? (
          <div className="flex items-center text-gray-500">
            <FiRefreshCw className="animate-spin mr-2" /> Loading…
          </div>
        ) : hasDomain ? (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-lg border border-gray-200">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-xs uppercase">
                  <th className="px-6 py-3 text-left">Domain</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">SSL</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {domains.map((d) => {
                  const domainId = d._id || d.domainId; // support either field name
                  const status = d.status || "pending_verification";
                  const sslStatus = d.sslStatus || "unknown";
                  return (
                    <tr key={domainId}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-900">
                            {d.customDomain}
                          </span>
                          {d.customDomain && (
                            <button
                              onClick={() => openDomainLink(d.customDomain)}
                              className="text-gray-400 hover:text-blue-500"
                              title="Open domain"
                            >
                              <FiExternalLink className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <StatusPill status={status} />
                      </td>
                      <td className="px-6 py-4">
                        <StatusPill status={sslStatus} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-4">
                          {status === "pending_verification" && (
                            <button
                              onClick={() => approveCustomDomain(domainId)}
                              disabled={loading.approve === domainId}
                              className="text-blue-600 hover:underline flex items-center gap-1 disabled:opacity-60"
                            >
                              {loading.approve === domainId ? (
                                <>
                                  <FiRefreshCw className="animate-spin" /> Verifying…
                                </>
                              ) : (
                                <>
                                  <FiCheckCircle /> Verify
                                </>
                              )}
                            </button>
                          )}

                          <button
                            onClick={() => deleteDomain(domainId)}
                            disabled={loading.delete === domainId}
                            className="text-red-600 hover:underline flex items-center gap-1 disabled:opacity-60"
                          >
                            {loading.delete === domainId ? (
                              <>
                                <FiRefreshCw className="animate-spin" /> Removing…
                              </>
                            ) : (
                              <>
                                <FiTrash2 /> Remove
                              </>
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
              />
            </svg>
            <h4 className="mt-2 text-sm font-medium text-gray-900">No domains added</h4>
            <p className="mt-1 text-sm text-gray-500">
              Add your first domain to get started.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}


// import React, { useState, useEffect, useContext } from "react";
// import axios from "axios";
// import { AppContext } from "../../../../Context/Global_Context";
// import {
//   FiExternalLink,
//   FiTrash2,
//   FiRefreshCw,
//   FiCheckCircle,
//   FiAlertCircle,
//   FiClock,
//   FiPlus,
//   FiInfo,
// } from "react-icons/fi";
// import { toast } from "react-hot-toast";
// const CustomDomainSettings = () => {
//   const { shop, backendUrl } = useContext(AppContext);
//   const [domain, setDomain] = useState("");
//   const [customDomains, setCustomDomains] = useState([]);
//   const [loading, setLoading] = useState({
//     add: false,
//     verify: null,
//     delete: null,
//     refresh: false,
//   });
//   const [dnsInstructions, setDnsInstructions] = useState(null);
//   const [activeTab, setActiveTab] = useState("domains");

//   // Fetch domains with error handling
//   const fetchCustomDomains = async () => {
//     setLoading((prev) => ({ ...prev, refresh: true }));
//     try {
//       const res = await axios.get(
//         `${backendUrl}/api/custom-domain/${shop[0]._id}`,
//         {
//           withCredentials: true, // Needed for cookie-based auth
//         }
//       );

//       setCustomDomains(res.data.data || []);
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Failed to fetch domains");
//     } finally {
//       setLoading((prev) => ({ ...prev, refresh: false }));
//     }
//   };
//   useEffect(() => {
//     if (shop[0]?._id) {
//       fetchCustomDomains();
//     }
//   }, [shop[0]?._id]);

//   // Add new domain
//   const addDomain = async (e) => {
//     e.preventDefault();
//     if (!domain) return;

//     setLoading({ ...loading, add: true });

//     try {
//       const res = await axios.post(
//         `${backendUrl}/api/custom-domain/add`,
//         {
//           shopId:shop[0]._id,
//           customDomain: domain,
//           shopUsername: shop[0].shopUsername,
//         },
//         {
//           withCredentials: true, // Needed for cookie-based auth
//         }
//       );

//       console.log(res.data.data);

//       setCustomDomains(res.data.data);
//       setDomain("");
//       toast.success("Domain added successfully!");

//     } catch (err) {
//       toast.error(err.response?.data?.message || "Failed to add domain");
//       console.log(err);
//     } finally {
//       setLoading({ ...loading, add: false });
//     }
//   };

//   // Verify domain DNS records
//   const verifyDomain = async (shopId) => {

//     setLoading({ ...loading, verify: shopId });

//     try {
//       await axios.post(`${backendUrl}/api/domains/domain/${shopId}/activate`, {},
//     {
//         withCredentials: true,  // 🔥 Must send cookies!
//       }
//     );
//       await fetchCustomDomains();
//       toast.success("Verification initiated! This may take a few minutes.");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Verification failed");
//       console.log(err)
//       console.log(err);
//     } finally {
//       setLoading({ ...loading, verify: null });
//     }
//   };
//     // Delete domain
//   const deleteDomain = async (domainId) => {
//     if (!window.confirm("Are you sure you want to delete this domain?")) return;

//     setLoading({ ...loading, delete: domainId });

//     try {
//       await axios.delete(`${backendUrl}/api/custom-domain/${domainId}`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//           "Content-Type": "application/json",
//         },
//         withCredentials: true, // Needed for cookie-based auth
//       });
//       setCustomDomains(customDomains.filter((d) => d._id !== domainId));
//       toast.success("Domain removed successfully!");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Failed to delete domain");
//     } finally {
//       setLoading({ ...loading, delete: null });
//     }
//   };

//   // Status icon component
//   const StatusIcon = ({ status, text }) => {
//     const getIcon = () => {
//       switch (status) {
//         case "active":
//           return <FiCheckCircle className="text-green-500" />;
//         case "failed":
//           return <FiAlertCircle className="text-red-500" />;
//         default:
//           return <FiClock className="text-yellow-500" />;
//       }
//     };

//     return (
//       <div className="flex items-center">
//         {getIcon()}
//         <span className="ml-2 text-sm capitalize">{text || status}</span>
//       </div>
//     );
//   };
// //   async function verifyAndActivate(domainId) {
// //   const res = await fetch(`/api/domains/${domainId}/activate`, {
// //     method: "POST"
// //   });
// //   const data = await res.json();
// //   alert(data.message);
// // }

//   // Open domain in new tab
//   const openDomainLink = (domain) => {
//     window.open(`https://${domain}`, "_blank");
//   };

//   return (
//     <div className="max-w-6xl mx-auto p-4 sm:p-6">
//       <div className="bg-white rounded-lg shadow-md overflow-hidden">
//         {/* Header */}
//         <div className="px-6 py-5 border-b border-gray-200">
//           <div className="flex items-center justify-between">
//             <div>
//               <h2 className="text-2xl font-semibold text-gray-800">
//                 Custom Domains
//               </h2>
//               <p className="text-sm text-gray-600 mt-1">
//                 Manage domains for your shop:{" "}
//                 <span className="font-medium">{shop[0]?.shopUsername}</span>
//               </p>
//             </div>
//             <button
//               onClick={fetchCustomDomains}
//               disabled={loading.refresh}
//               className="flex items-center px-3 py-1.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
//             >
//               <FiRefreshCw
//                 className={`mr-2 ${loading.refresh ? "animate-spin" : ""}`}
//               />
//               Refresh
//             </button>
//           </div>
//         </div>

//         {/* Tabs */}
//         <div className="border-b border-gray-200">
//           <nav className="flex -mb-px">
//             <button
//               onClick={() => setActiveTab("domains")}
//               className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
//                 activeTab === "domains"
//                   ? "border-blue-500 text-blue-600"
//                   : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//               }`}
//             >
//               Your Domains
//             </button>
//             <button
//               onClick={() => setActiveTab("add")}
//               className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
//                 activeTab === "add"
//                   ? "border-blue-500 text-blue-600"
//                   : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//               }`}
//             >
//               Add Domain
//             </button>
//             {dnsInstructions && (
//               <button
//                 onClick={() => setActiveTab("instructions")}
//                 className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
//                   activeTab === "instructions"
//                     ? "border-blue-500 text-blue-600"
//                     : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//                 }`}
//               >
//                 Setup Instructions
//               </button>
//             )}
//           </nav>
//         </div>

//         {/* Tab Content */}
//         <div className="p-6">
//           {/* Domains Tab */}
//           {activeTab === "domains" && (
//             <div className="space-y-6">
//               {customDomains.length > 0 ? (
//                 <div className="overflow-hidden border border-gray-200 rounded-lg">
//                   <table className="min-w-full divide-y divide-gray-200">
//                     <thead className="bg-gray-50">
//                       <tr>
//                         <th
//                           scope="col"
//                           className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                         >
//                           Domain
//                         </th>
//                         <th
//                           scope="col"
//                           className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                         >
//                           Status
//                         </th>
//                         <th
//                           scope="col"
//                           className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                         >
//                           SSL
//                         </th>
//                         {/* <th
//                           scope="col"
//                           className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                         >
//                           Primary
//                         </th> */}
//                         <th
//                           scope="col"
//                           className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
//                         >
//                           Actions
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody className="bg-white divide-y divide-gray-200">
//                       {customDomains.map((d) => (
//                         <tr key={d._id}>
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             <div className="flex items-center">
//                               <span className="text-sm font-medium text-gray-900">
//                                 {d.customDomain}
//                               </span>
//                               <button
//                                 onClick={() => openDomainLink(d.customDomain)}
//                                 className="ml-2 text-gray-400 hover:text-blue-500"
//                                 title="Visit domain"
//                               >
//                                 <FiExternalLink size={14} />
//                               </button>
//                             </div>
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             <StatusIcon status={d.status} />
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             <StatusIcon status={d.sslStatus} />
//                           </td>

//                           <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
//                             <div className="flex justify-center space-x-3">
//                               {d.status === "pending" && (
//                                 <button
//                                   onClick={() => verifyDomain(d.shopId)}
//                                   disabled={loading.verify === d.shopId}
//                                   className="text-blue-600 hover:text-blue-900 flex items-center"
//                                 >
//                                   {loading.verify === d.shopId ? (
//                                     <FiRefreshCw className="animate-spin mr-1" />
//                                   ) : (
//                                     <FiCheckCircle className="mr-1" />
//                                   )}
//                                   Verify
//                                 </button>
//                               )}
//                               {!d.isPrimary && (
//                                 <button
//                                   onClick={() => deleteDomain(d._id)}
//                                   disabled={loading.delete === d._id}
//                                   className="text-red-600 hover:text-red-900 flex items-center"
//                                 >
//                                   {loading.delete === d._id ? (
//                                     <FiRefreshCw className="animate-spin mr-1" />
//                                   ) : (
//                                     <FiTrash2 className="mr-1" />
//                                   )}
//                                   Remove
//                                 </button>
//                               )}
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               ) : (
//                 <div className="text-center py-12">
//                   <FiInfo className="mx-auto h-12 w-12 text-gray-400" />
//                   <h3 className="mt-2 text-lg font-medium text-gray-900">
//                     No domains added yet
//                   </h3>
//                   <p className="mt-1 text-sm text-gray-500">
//                     Get started by adding your first domain.
//                   </p>
//                   <div className="mt-6">
//                     <button
//                       onClick={() => setActiveTab("add")}
//                       className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//                     >
//                       <FiPlus className="-ml-1 mr-2 h-5 w-5" />
//                       Add Domain
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Add Domain Tab */}
//           {activeTab === "add" && (
//             <div className="max-w-md mx-auto">
//               <div className="bg-white py-6 px-4 sm:p-6">
//                 <h3 className="text-lg leading-6 font-medium text-gray-900">
//                   Add Custom Domain
//                 </h3>
//                 <p className="mt-1 text-sm text-gray-500">
//                   Connect your own domain to your shop.
//                 </p>

//                 <form onSubmit={addDomain} className="mt-6 space-y-6">
//                   <div>
//                     <label
//                       htmlFor="domain"
//                       className="block text-sm font-medium text-gray-700"
//                     >
//                       Domain Name
//                     </label>
//                     <div className="mt-1">
//                       <input
//                         type="text"
//                         id="domain"
//                         value={domain}
//                         onChange={(e) =>
//                           setDomain(e.target.value.toLowerCase())
//                         }
//                         placeholder="example.com"
//                         className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
//                         required
//                       />
//                     </div>
//                     <p className="mt-2 text-sm text-gray-500">
//                       Enter your full domain (e.g., shop.yourdomain.com)
//                     </p>
//                   </div>

//                   <div className="flex justify-end">
//                     <button
//                       type="submit"
//                       disabled={loading.add}
//                       className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//                     >
//                       {loading.add ? (
//                         <>
//                           <FiRefreshCw className="animate-spin mr-2" />
//                           Adding...
//                         </>
//                       ) : (
//                         <>
//                           <FiPlus className="-ml-1 mr-2 h-5 w-5" />
//                           Add Domain
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           )}

//           {/* DNS Instructions Tab */}
//           {activeTab === "instructions" && dnsInstructions && (
//             <div className="max-w-3xl mx-auto">
//               <div className="bg-white py-6 px-4 sm:p-6">
//                 <h3 className="text-lg leading-6 font-medium text-gray-900">
//                   DNS Setup Instructions for {dnsInstructions.domain}
//                 </h3>
//                 <p className="mt-1 text-sm text-gray-500">
//                   Follow these steps to verify your domain ownership and enable
//                   HTTPS.
//                 </p>

//                 <div className="mt-6 bg-blue-50 p-4 rounded-md">
//                   <h4 className="text-sm font-medium text-blue-800 mb-3">
//                     Required DNS Records
//                   </h4>
//                   <div className="overflow-x-auto">
//                     <table className="min-w-full divide-y divide-blue-200">
//                       <thead className="bg-blue-100">
//                         <tr>
//                           <th
//                             scope="col"
//                             className="px-4 py-2 text-left text-xs font-medium text-blue-800 uppercase tracking-wider"
//                           >
//                             Type
//                           </th>
//                           <th
//                             scope="col"
//                             className="px-4 py-2 text-left text-xs font-medium text-blue-800 uppercase tracking-wider"
//                           >
//                             Name/Host
//                           </th>
//                           <th
//                             scope="col"
//                             className="px-4 py-2 text-left text-xs font-medium text-blue-800 uppercase tracking-wider"
//                           >
//                             Value/Content
//                           </th>
//                         </tr>
//                       </thead>
//                       <tbody className="bg-blue-50 divide-y divide-blue-200">
//                         {dnsInstructions.records.map((record, idx) => (
//                           <tr key={idx}>
//                             <td className="px-4 py-2 whitespace-nowrap text-sm font-mono text-blue-900">
//                               {record.type}
//                             </td>
//                             <td className="px-4 py-2 whitespace-nowrap text-sm font-mono text-blue-900">
//                               {record.name || "@"}
//                             </td>
//                             <td className="px-4 py-2 text-sm font-mono text-blue-900 break-all">
//                               {record.value}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>

//                 <div className="mt-8 space-y-4">
//                   <div>
//                     <h4 className="text-sm font-medium text-gray-900">
//                       Step 1: Add DNS Records
//                     </h4>
//                     <p className="mt-1 text-sm text-gray-500">
//                       Log in to your domain registrar or DNS hosting provider
//                       and add the records shown above.
//                     </p>
//                   </div>

//                   <div>
//                     <h4 className="text-sm font-medium text-gray-900">
//                       Step 2: Verify Domain
//                     </h4>
//                     <p className="mt-1 text-sm text-gray-500">
//                       After adding the DNS records, return to the "Your Domains"
//                       tab and click "Verify".
//                     </p>
//                   </div>

//                   <div>
//                     <h4 className="text-sm font-medium text-gray-900">
//                       Step 3: Wait for SSL
//                     </h4>
//                     <p className="mt-1 text-sm text-gray-500">
//                       SSL certificates are automatically provisioned after
//                       verification (may take a few minutes).
//                     </p>
//                   </div>
//                 </div>

//                 <div className="mt-6 flex justify-end">
//                   <button
//                     onClick={() => setActiveTab("domains")}
//                     className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//                   >
//                     Back to Domains
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CustomDomainSettings;
