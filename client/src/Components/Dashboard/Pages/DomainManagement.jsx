import React, { useContext, useEffect, useState, useCallback } from "react";
import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import axios from "axios";
import toast from "react-hot-toast";
import { AppContext } from "../../../../Context/Global_Context";
import DomainSSLStatus from "./SSL_Status";
import {
  FiExternalLink,
  FiTrash2,
  FiRefreshCw,
  FiCheckCircle,
  FiAlertCircle,
  FiClock,
} from "react-icons/fi";
import { IoSend } from "react-icons/io5";
import { Globe } from "lucide-react";
export default function CustomDomainMappingSettings() {
  const { shop, backendUrl, plan } = useContext(AppContext);

  const [domainInput, setDomainInput] = useState("");
  const [validationMsg, setValidationMsg] = useState({ type: "", text: "" });
  const [isOpen, setIsOpen] = useState(false);
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  // We expect at most one custom domain per shop, but keep an array for easy table rendering.
  const [domains, setDomains] = useState([]);
  const [selectedDomainId, setSelectedDomainId] = useState(null);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [loading, setLoading] = useState({
    fetch: false,
    add: false,
    approve: null, // domainId
    delete: null, // domainId
  });

  // const validateDomain = (value) => {
  //   const domainRegex = /^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/; // simple, robust
  //   return domainRegex.test(value.trim());
  // };

  // const handleDomainChange = (value) => {
  //   setDomainInput(value);

  //   if (!value.trim()) {
  //     setValidationMsg({ type: "", text: "" });
  //     return;
  //   }

  //   if (validateDomain(value)) {
  //     setValidationMsg({
  //       type: "success",
  //       text: "✅ Domain format looks good!",
  //     });
  //   } else {
  //     setValidationMsg({
  //       type: "error",
  //       text: "❌ Invalid domain format (e.g., example.com)",
  //     });
  //   }
  // };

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

  // const addDomain = async (e) => {
  //   e.preventDefault();

  //   if (!domainInput) {
  //     toast.error("Please enter a domain name");
  //     return;
  //   }
  //   if (!validateDomain(domainInput)) {
  //     toast.error("Please enter a valid domain name (e.g., example.com)");
  //     return;
  //   }

  //   setLoading((p) => ({ ...p, add: true }));
  //   try {
  //     const res = await axios.post(
  //       `${backendUrl}/api/custom-domain/add`,
  //       {
  //         shopId: shop[0]._id,
  //         customDomain: domainInput.trim().toLowerCase(),
  //         shopUsername: shop[0].shopUsername,
  //       },
  //       { withCredentials: true }
  //     );

  //     // backend returns created doc in res.data.data
  //     const created = res?.data?.data || res?.data;
  //     if (created?.customDomain) {
  //       setDomains([created]);
  //     } else {
  //       // fallback: re-fetch if shape unknown
  //       await fetchDomainData();
  //     }

  //     setDomainInput("");
  //     setValidationMsg({ type: "", text: "" });
  //     toast.success("Domain request submitted. Awaiting admin approval.");
  //   } catch (err) {
  //     console.error(err);
  //     toast.error(err.response?.data?.message || "Failed to add domain");
  //   } finally {
  //     setLoading((p) => ({ ...p, add: false }));
  //   }
  // };

  const approveCustomDomain = async (domainId) => {
    setLoading((p) => ({ ...p, approve: domainId }));
    try {
      await axios.post(`${backendUrl}/api/custom-domain/verify/${domainId}`, {
        withCredentials: true,
      });
      toast.success("Verification/approval initiated!");
      await fetchDomainData();
    } catch (err) {
      console.error("Approval error:", err);
      toast.error(err.response?.data?.message || "Approval failed");
    } finally {
      setLoading((p) => ({ ...p, approve: null }));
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
        <span className="capitalize">{status}</span>
      </span>
    );
  };

  const openDomainLink = (domain) => {
    if (!domain) return;
    window.open(`https://${domain}`, "_blank", "noopener,noreferrer");
  };

  const openDeleteModal = (domainId) => {
    setSelectedDomainId(domainId);
    openModal();
  };

  const handleDelete = async () => {
    setLoadingDelete(true);
    try {
      await axios.delete(
        `${backendUrl}/api/custom-domain/delete/${selectedDomainId}`,
        {
          withCredentials: true,
        }
      );
      toast.success("Domain removed successfully!");
      await fetchDomainData();
      closeModal();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to delete domain");
    } finally {
      setLoadingDelete(false);
    }
  };
  //.......................................................................................................
  // inside your component
  const planName = plan?.subscription.planName || "Welcome Plan"; // fallback if not provided

  // ✅ Validation functions
  const validateDomain = (value) => {
    const domainRegex = /^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/; // example.com
    return domainRegex.test(value.trim());
  };

  const validateSubDomain = (value) => {
    // shop.example.com → must contain at least 3 parts
    const subDomainRegex = /^(?!:\/\/)([a-zA-Z0-9-]+\.){2,}[a-zA-Z]{2,}$/;
    return subDomainRegex.test(value.trim());
  };

  const handleDomainChange = (value) => {
    setDomainInput(value);

    if (!value.trim()) {
      setValidationMsg({ type: "", text: "" });
      return;
    }

    if (planName === "Welcome Plan" || planName === "Starter Plan") {
      // ✅ Only allow subdomains ending with ".onlineshop4u.in"
      const subDomainRegex = /^([a-zA-Z0-9-]+)\.onlineshop4u\.in$/;

      if (subDomainRegex.test(value.trim())) {
        setValidationMsg({
          type: "success",
          text: "✅ Subdomain format looks good!",
        });
      } else {
        setValidationMsg({
          type: "error",
          text: "❌ Subdomains only! \nUse a subdomain ending with .onlineshop4u.in \nExample: shop.onlineshop4u.in",
        });
      }
    } else {
      // ✅ Allow full custom domains (example.com, shop.com, etc.)
      const domainRegex = /^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

      if (domainRegex.test(value.trim())) {
        setValidationMsg({
          type: "success",
          text: "✅ Domain format looks good!",
        });
      } else {
        setValidationMsg({
          type: "error",
          text: "❌ Invalid domain format (e.g., example.com)",
        });
      }
    }
  };

  const addDomain = async (e) => {
    e.preventDefault();

    if (!domainInput) {
      toast.error("Please enter a domain name");
      return;
    }

    if (
      planName === "Welcome Plan" ||
      (planName === "Starter Plan" && !validateSubDomain(domainInput))
    ) {
      toast.error(
        "Only subdomains are allowed in Welcome Plan (e.g., shop.onlineshop4u.in)"
      );
      return;
    }

    if (
      planName !== "Welcome Plan" &&
      planName === "Starter Plan" &&
      !validateDomain(domainInput)
    ) {
      toast.error(
        "Please enter a valid Custom domain name (e.g., example.com)"
      );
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

      const created = res?.data?.data || res?.data;
      if (created?.customDomain) {
        setDomains([created]);
      } else {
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

const StatusBadge = ({ status }) => {
 const safe =
    typeof status === "string" && status.trim() !== ""
      ? status
      : "pending";
  const colorMap = {
    active: "bg-emerald-100 text-emerald-700",
    pending: "bg-amber-100 text-amber-700",
    pending_verification: "bg-amber-100 text-amber-700",
    failed: "bg-red-100 text-red-700",
    unknown: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
        colorMap[safe] || colorMap.unknown
      }`}
    >
      {safe.replace(/_/g, " ")}
    </span>
  );
};

const normalizedDomains = domains.map(d => ({
  ...d,
  status: d.status || "pending",
  sslStatus: d.sslStatus || "pending",
}));
  return (
    <>
      <div className="max-w-[100%] mx-auto p-0">
        <Transition appear show={isOpen} as={Fragment}>
          <Dialog as="div" className="relative z-100" onClose={closeModal}>
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed top-0 left-0 inset-0 bg-black bg-opacity-25" />
            </Transition.Child>

            <div className="fixed  inset-0 overflow-y-auto">
              <div className="flex min-h-full items-center justify-center p-4 text-center">
                <Transition.Child
                  as={Fragment}
                  enter="ease-out duration-300"
                  enterFrom="opacity-0 scale-95"
                  enterTo="opacity-100 scale-100"
                  leave="ease-in duration-200"
                  leaveFrom="opacity-100 scale-100"
                  leaveTo="opacity-0 scale-95"
                >
                  <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                    <Dialog.Title
                      as="h3"
                      className="text-lg font-medium leading-6 text-gray-900"
                    >
                      Confirm Delete
                    </Dialog.Title>
                    <div className="mt-2">
                      <p className="text-sm text-gray-500">
                        Are you sure you want to delete this domain? This action
                        cannot be undone.
                      </p>
                    </div>

                    <div className="mt-4 flex justify-end gap-2">
                      <button
                        type="button"
                        className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                        onClick={closeModal}
                        disabled={loadingDelete}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                        onClick={handleDelete}
                        disabled={loadingDelete}
                      >
                        {loadingDelete ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </Dialog.Panel>
                </Transition.Child>
              </div>
            </div>
          </Dialog>
        </Transition>
        {/* Info / Help Card */}

        {plan?.subscription?.planName === "Business Plan" ||
          plan?.subscription?.planName == "Premium Plan" ||  plan?.subscription?.planName == "Free Plan"  ? (
            <>
            {domains.length<=0 &&       <div className="bg-white shadow rounded-xl p-6 space-y-4">
                <h1 className="text-2xl font-bold text-gray-800">
                  Read Before Sending Custom Domain Request
                </h1>
                <p className="text-gray-600">
                  Before we can set up your custom domain, add our nameservers
                  at your registrar so your domain can point to our platform.
                </p>
                <div className="bg-gray-50 rounded-lg p-4">
                  <h2 className="font-semibold text-gray-800 mb-2">
                    Nameservers to add:
                  </h2>
                  <ul className="list-disc pl-6 text-blue-600 space-y-1">
                    <li>
                      <a
                        href="https://ns1.onlineshop4u.in"
                        target="_blank"
                        rel="noreferrer"
                      >
                        ns1.onlineshop4u.in
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://ns2.onlineshop4u.in"
                        target="_blank"
                        rel="noreferrer"
                      >
                        ns2.onlineshop4u.in
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="space-y-1">
                  <a
                    href="https://www.namecheap.com/support/knowledgebase/article.aspx/767/10/how-can-i-change-the-nameservers-for-my-domain"
                    target="_blank"
                    className="text-blue-500 hover:underline"
                  >
                    How to change nameservers in Namecheap
                  </a>
                  <br />
                  <a
                    href="https://in.godaddy.com/help/change-nameservers-for-my-domains-664"
                    target="_blank"
                    className="text-blue-500 hover:underline"
                  >
                    How to change nameservers in GoDaddy
                  </a>
                </div>

                <div className="mt-6 p-5 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl text-center shadow-sm">
                  <p className="text-gray-700 text-sm mb-4">
                    Don’t have your own domain yet?
                  </p>
                  <a
                    href="https://secure.hojohost.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-md shadow-lg transition duration-200 font-medium"
                  >
                    <Globe size={20} className="text-white" />
                    Buy a Domain from HojoHost
                  </a>
                </div>
                <p className="text-gray-600">
                  Once you’ve added these nameservers, send a request below.
                  We’ll verify and approve it.
                </p>
              </div>}
        
            </>
          ):''}

        {/* Add Domain Form (only when no domain yet) */}
        {domains.length <= 0 && (
          <div className="mt-1 bg-white shadow rounded-xl p-6">
            {plan?.subscription?.planName === "Business Plan" ||
            plan?.subscription?.planName == "Premium Plan" ||  plan?.subscription?.planName == "Free Plan"  ? (
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Request Custom Domain
              </h2>
            ) : (
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Request For Sub-Domain
              </h2>
            )}

            <form
              onSubmit={addDomain}
              className="flex flex-col sm:flex-row gap-3 justify-between"
            >
              <div className=" relative flex-1">
                <input
                  type="text"
                  placeholder={`${
                    plan?.subscription?.planName === "Business Plan" ||
                    plan?.subscription?.planName == "Premium Plan" ||  plan?.subscription?.planName == "Free Plan" 
                      ? "customdomain.com"
                      : "store.onlineshop4u.in"
                  }`}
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
                    className={`text-sm pt-3 ${
                      validationMsg.type === "error"
                        ? "text-red-500"
                        : "text-green-600"
                    }`}
                  >
                    {validationMsg.text.split("\n").map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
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
                <IoSend />
                {loading.add ? "Submitting..." : "Send Request"}
              </button>
            </form>
            <p className="text-sm text-gray-500 mt-8">
              After submitting, our team will verify your domain settings and
              approve it.
            </p>
          </div>
        )}

        {/* Domain Table */}
        {/* <div className="mt-1 bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Your Domain
          </h3>

          {loading.fetch ? (
            <div className="flex items-center text-gray-500">
              <FiRefreshCw className="animate-spin mr-2" /> Loading…
            </div>
          ) : domains.length > 0 ? (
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
                    const domainId = d._id || d.shopId; // support either field name
                    const status = d.status || "pending_verification";
                    const sslStatus = d.sslStatus || "pending";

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
                          <StatusPill status={d.status} />
                        </td>
                        <td className="px-6 py-4">
                          <StatusPill status={d.sslStatus} />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-4">
                            {d.status === "active" ? (
                              ""
                            ) : (
                              <>
                                {d.status === "pending_verification" && (
                                  <button
                                    onClick={() =>
                                      approveCustomDomain(domainId)
                                    }
                                    disabled={loading.approve === domainId}
                                    className="text-blue-600 hover:underline flex items-center gap-1 disabled:opacity-60"
                                  >
                                    {loading.approve === domainId ? (
                                      <>
                                        <FiRefreshCw className="animate-spin" />{" "}
                                        Verifying…
                                      </>
                                    ) : (
                                      <>
                                        <FiCheckCircle /> Verify
                                      </>
                                    )}
                                  </button>
                                )}
                              </>
                            )}

                            <button
                              onClick={() => openDeleteModal(domainId)}
                              // onClick={() => deleteDomain(domainId)}
                              disabled={loading.delete === domainId}
                              className="text-red-600 hover:underline flex items-center gap-1 disabled:opacity-60"
                            >
                              {loading.delete === domainId ? (
                                <>
                                  <FiRefreshCw className="animate-spin" />{" "}
                                  Removing…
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
              <h4 className="mt-2 text-sm font-medium text-gray-900">
                No domains added
              </h4>
              <p className="mt-1 text-sm text-gray-500">
                Add your first domain to get started.
              </p>
            </div>
          )}
        </div> */}
<div className=" bg-white w-[99%] mx-auto shadow-sm border border-gray-200 my-4">
  <div className="px-6 py-4 border-b border-gray-300">
    <h3 className="text-lg font-semibold text-gray-800">Your Custom Domain</h3>
    <p className="text-sm text-gray-500">
      Manage domain verification and SSL status
    </p>
  </div>

  {loading.fetch ? (
    <div className="p-6 flex items-center gap-2 text-gray-500">
      <FiRefreshCw className="animate-spin" />
      Fetching domains…
    </div>
  ) : domains.length > 0 ? (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 text-gray-500">
          <tr>
            <th className="px-6 py-3 text-left">Domain</th>
            <th className="px-6 py-3 text-left">Verification</th>
            <th className="px-6 py-3 text-left">SSL</th>
            <th className="px-6 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {Array.isArray(domains) && domains.map((d,i) => {
            const id = d._id || d.shopId;

  const statusColor =
    d.sslStatus === "active"
      ? "emerald"
      : d.sslRetry?.inProgress
      ? "amber"
      : "red";
            return (
              <tr
               key={d._id || i}
                className="hover:bg-gray-50 transition"
              >
                {/* DOMAIN */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openDomainLink(d.customDomain)}
                      className="font-medium text-gray-900 hover:text-blue-600 flex items-center gap-1"
                    >
                      {d.customDomain}
                      <FiExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>

                {/* DOMAIN STATUS */}
<td>
{normalizedDomains.map(d => (
  <StatusBadge status={d.status} />
))}

</td>


                {/* SSL */}
   <td>
{normalizedDomains.map(d => (
  <StatusBadge status={d.sslStatus} />
))}
   </td>



                {/* ACTIONS */}
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-3">
                    {d.status === "pending_verification" && (
                      <button
                        onClick={() => approveCustomDomain(id)}
                        disabled={loading.approve === id}
                        className="p-2 rounded-md border hover:bg-blue-50 text-blue-600 disabled:opacity-60"
                        title="Verify domain"
                      >
                        {loading.approve === id ? (
                          <FiRefreshCw className="animate-spin" />
                        ) : (
                          <FiCheckCircle />
                        )}
                      </button>
                    )}

                    <button
                      onClick={() => openDeleteModal(id)}
                      disabled={loading.delete === id}
                      className="p-2 rounded-md border hover:bg-red-50 text-red-600 disabled:opacity-60"
                      title="Remove domain"
                    >
                      {loading.delete === id ? (
                        <FiRefreshCw className="animate-spin" />
                      ) : (
                        <FiTrash2 />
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
    <div className="p-8 text-center text-gray-500">
      <p className="font-medium">No custom domains yet</p>
      <p className="text-sm">Add one to start using your own domain.</p>
    </div>
  )}
</div>

      </div>
      {/* {domains.length > 0 ? (
        <>
          <DomainSSLStatus domains={domains} />
        </>
      ) : (
        ""
      )} */}
    </>
  );
}
