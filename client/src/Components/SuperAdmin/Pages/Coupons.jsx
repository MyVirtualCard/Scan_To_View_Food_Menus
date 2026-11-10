// // Coupons.js
// import React, { useContext, useEffect, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { AppContext } from "../../../../Context/Global_Context";
// import CouponForm from "./Forms/CouponForm";

// const Coupons = () => {
//   let { backendUrl } = useContext(AppContext);

//   const [coupons, setCoupons] = useState([]);
//   const [filteredCoupons, setFilteredCoupons] = useState([]);
//   const [filter, setFilter] = useState("all");

//   const [openCoupon, setOpenCoupon] = useState(false);
//   const [editCoupon, setEditCoupon] = useState(null);

//   const [deleteModal, setDeleteModal] = useState({
//     open: false,
//     couponId: null,
//   });

//   const fetchCoupons = async () => {
//     try {
//       const res = await axios.get(`${backendUrl}/api/coupons`);
//       setCoupons(res.data.coupons || []);
//     } catch (err) {
//       console.error("Error fetching coupons:", err);
//     }
//   };

//   useEffect(() => {
//     fetchCoupons();
//   }, []);

//   // ✅ Filtering coupons
//   useEffect(() => {
//     if (filter === "all") {
//       setFilteredCoupons(coupons);
//     } else if (filter === "public") {
//       setFilteredCoupons(coupons.filter((c) => c.isPublic));
//     } else if (filter === "specific") {
//       setFilteredCoupons(coupons.filter((c) => !c.isPublic));
//     }
//   }, [coupons, filter]);

//   // ✅ Delete coupon
//   const handleDeleteCoupon = async () => {
//     try {
//       await axios.delete(`${backendUrl}/api/coupons/${deleteModal.couponId}`);
//       toast.success("Coupon deleted");
//       setDeleteModal({ open: false, couponId: null });
//       fetchCoupons();
//     } catch (err) {
//       toast.error("Error deleting coupon");
//     }
//   };

//   return (
//     <>
//       {/* Coupons Section */}
//       <div className={`mt-10 p-4 ${openCoupon ? "opacity-50 blur-sm" : ""}`}>
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-lg font-semibold">All Coupons</h2>
//           <button
//             onClick={() => {
//               setEditCoupon(null);
//               setOpenCoupon(true);
//             }}
//             className="bg-violet-600 text-white px-4 py-2 rounded-sm shadow hover:bg-violet-700"
//           >
//             + Add Coupon
//           </button>
//         </div>

//         {/* ✅ Filter Tabs */}
//         <div className="flex gap-3 mb-4">
//           {["all", "public", "specific"].map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setFilter(tab)}
//               className={`px-4 py-2 rounded-md text-sm font-medium ${
//                 filter === tab
//                   ? "bg-violet-600 text-white"
//                   : "bg-gray-200 hover:bg-gray-300"
//               }`}
//             >
//               {tab === "all"
//                 ? "All Coupons"
//                 : tab === "public"
//                 ? "Public Coupons"
//                 : "Specific User Coupons"}
//             </button>
//           ))}
//         </div>

//         <div className="bg-white shadow-sm rounded-lg overflow-hidden">
//           <table className="w-full text-left">
//             <thead className="bg-gray-700 text-sm font-medium text-white">
//               <tr>
//                 <th className="py-3 px-4 text-center">Code</th>
//                 <th className="py-3 px-4 text-center">Discount</th>
//                 <th className="py-3 px-4 text-center">Expiry</th>
//                 <th className="py-3 px-4 text-center">Usage Limit</th>
//                 <th className="py-3 px-4 text-center">Type</th>
//                 <th className="py-3 px-4 text-center">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="text-sm text-gray-700">
//               {filteredCoupons?.length === 0 && (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="py-6 text-center text-gray-400 italic"
//                   >
//                     No coupons found
//                   </td>
//                 </tr>
//               )}
//               {filteredCoupons?.map((coupon) => (
//                 <tr
//                   key={coupon._id}
//                   className="hover:bg-gray-100 transition-colors"
//                 >
//                   <td className="py-3 px-4 font-semibold text-center">{coupon.code}</td>
//                   <td className="py-3 px-4 text-center">
//                     {coupon.discountType === "percent"
//                       ? `${coupon.discountValue}%`
//                       : `₹${coupon.discountValue}`}
//                   </td>
//                   <td className="py-3 px-4 text-center">
//                     {new Date(coupon.expiryDate).toLocaleDateString()}
//                   </td>
//                   <td className="py-3 px-4 text-center">{coupon.usageLimit || "-"}</td>
//                   <td className="py-3 px-4 text-center">
//                     {coupon.isPublic ? (
//                       <span className="py-1 px-4 bg-green-700 text-white rounded-sm">Public</span>
//                     ) : (
//                       <span className="py-1 px-4 bg-violet-700 text-white rounded-sm">Specific</span>
//                     )}
//                   </td>
//                   <td className="py-3 px-4 flex gap-3 text-center justify-center">
//                     <button
//                       onClick={() => {
//                         setEditCoupon(coupon);
//                         setOpenCoupon(true);
//                       }}
//                       className="text-blue-600 hover:underline"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() =>
//                         setDeleteModal({ open: true, couponId: coupon._id })
//                       }
//                       className="text-red-600 hover:underline"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Coupon Modal */}
//       <CouponForm
//         isOpen={openCoupon}
//         onClose={() => setOpenCoupon(false)}
//         fetchCoupons={fetchCoupons}
//         editCoupon={editCoupon}
//       />

//       {/* ✅ Delete Confirmation Modal */}
//       {deleteModal.open && (
//         <div className="fixed inset-0 flex items-center justify-center  bg-opacity-40 z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-96 border border-gray-400">
//             <h3 className="text-lg font-semibold mb-3">Confirm Delete</h3>
//             <p className="text-sm text-gray-600 mb-5">
//               Are you sure you want to delete this coupon? This action cannot be
//               undone.
//             </p>
//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setDeleteModal({ open: false, couponId: null })}
//                 className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleDeleteCoupon}
//                 className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Coupons;

import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { AppContext } from "../../../../Context/Global_Context";
import CouponForm from "./Forms/CouponForm";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  RefreshCw,
  TicketPercent,
  Globe,
  Users,
  CalendarDays,
  Pencil,
  Trash2,
  X,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Copy,
  Percent,
  IndianRupee,
  Tag,
  Filter,
  CalendarClock,
} from "lucide-react";

const BRAND = "#63854a";

const formatDate = (date) => {
  if (!date) return "No expiry";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Invalid date";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getDiscount = (coupon) => {
  const value = Number(coupon?.discountValue) || 0;

  return coupon?.discountType === "percent"
    ? `${value}%`
    : `₹${value.toLocaleString("en-IN")}`;
};

const getExpiryStatus = (expiryDate, now) => {
  if (!expiryDate) {
    return { label: "No expiry", type: "neutral" };
  }

  const expiry = new Date(expiryDate);

  if (Number.isNaN(expiry.getTime())) {
    return { label: "Invalid date", type: "neutral" };
  }

  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  const expiryDay = new Date(expiry);
  expiryDay.setHours(0, 0, 0, 0);

  if (expiryDay < today) {
    return { label: "Expired", type: "expired" };
  }

  const daysLeft = Math.ceil(
    (expiryDay.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (daysLeft <= 7) {
    return {
      label: daysLeft === 0 ? "Expires today" : `${daysLeft} days left`,
      type: "warning",
    };
  }

  return { label: "Active", type: "active" };
};

function ExpiryBadge({ expiryDate, now }) {
  const status = getExpiryStatus(expiryDate, now);

  const styles = {
    active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    expired: "bg-red-50 text-red-600 border-red-200",
    neutral: "bg-gray-100 text-gray-500 border-gray-200",
  };

  const Icon =
    status.type === "active"
      ? CheckCircle2
      : status.type === "warning"
        ? Clock
        : status.type === "expired"
          ? AlertTriangle
          : CalendarDays;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold ${styles[status.type]}`}
    >
      <Icon size={12} />
      {status.label}
    </span>
  );
}

function CouponTypeBadge({ isPublic }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
        isPublic
          ? "border-[#63854a]/20 bg-[#63854a]/10 text-[#63854a]"
          : "border-blue-200 bg-blue-50 text-blue-700"
      }`}
    >
      {isPublic ? <Globe size={13} /> : <Users size={13} />}
      {isPublic ? "Public" : "Specific"}
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="rounded-md border border-gray-300 bg-white p-2 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md sm:p-3"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-gray-800 sm:text-sm">
            {title}
          </p>
          <h3 className="mt-2 text-2xl font-bold text-gray-800">{value}</h3>
          <p className="mt-1 text-[11px] text-gray-600">{description}</p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#63854a]/10 text-[#63854a]">
          <Icon size={21} />
        </div>
      </div>
    </motion.div>
  );
}

function CouponCard({ coupon, index, now, onEdit, onDelete, onCopy }) {
  const expiry = getExpiryStatus(coupon?.expiryDate, now);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.22, delay: index * 0.035 }}
      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#63854a]/10 text-[#63854a]">
            <TicketPercent size={21} />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="break-all text-sm font-bold tracking-wide text-gray-800">
                {coupon?.code || "Unnamed Coupon"}
              </h3>

              <button
                type="button"
                onClick={() => onCopy(coupon?.code)}
                title="Copy coupon code"
                className="rounded-md p-1 text-gray-400 transition hover:bg-gray-100 hover:text-[#63854a]"
              >
                <Copy size={14} />
              </button>
            </div>

            <p className="mt-1 text-xs text-gray-400">Coupon #{index + 1}</p>
          </div>
        </div>

        <ExpiryBadge expiryDate={coupon?.expiryDate} now={now} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-md bg-[#63854a]/5 p-3">
          <p className="text-[11px] font-medium text-gray-400">Discount</p>
          <p className="mt-1 text-xl font-bold text-[#63854a]">
            {getDiscount(coupon)}
          </p>
          <p className="mt-1 text-[10px] text-gray-400">
            {coupon?.discountType === "percent"
              ? "Percentage discount"
              : "Fixed amount discount"}
          </p>
        </div>

        <div className="rounded-md bg-gray-50 p-3">
          <p className="text-[11px] font-medium text-gray-400">Usage Limit</p>
          <p className="mt-1 text-xl font-bold text-gray-800">
            {coupon?.usageLimit ?? "—"}
          </p>
          <p className="mt-1 text-[10px] text-gray-400">Maximum allowed uses</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <CouponTypeBadge isPublic={coupon?.isPublic} />
          <p className="flex items-center gap-1.5 text-xs text-gray-500">
            <CalendarDays size={13} />
            {formatDate(coupon?.expiryDate)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(coupon)}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#63854a]/20 bg-[#63854a]/5 px-3 text-xs font-semibold text-[#63854a] transition hover:bg-[#63854a] hover:text-white"
          >
            <Pencil size={13} />
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(coupon)}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-red-100 bg-red-50 px-3 text-xs font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
          >
            <Trash2 size={13} />
            Delete
          </button>
        </div>
      </div>

      {expiry.type === "expired" && (
        <div className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-[11px] text-red-600">
          This coupon has passed its expiry date.
        </div>
      )}
    </motion.div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div
          key={item}
          className="h-52 animate-pulse rounded-2xl bg-gray-100"
        />
      ))}
    </div>
  );
}

export default function Coupons() {
  const { backendUrl } = useContext(AppContext);

  const [coupons, setCoupons] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [openCoupon, setOpenCoupon] = useState(false);
  const [editCoupon, setEditCoupon] = useState(null);

  const [deleteModal, setDeleteModal] = useState({
    open: false,
    coupon: null,
  });

  const [now, setNow] = useState(Date.now());

  // Update expiry status every minute while the page is open.
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // Fetch coupons
  const fetchCoupons = useCallback(
    async (showLoader = true) => {
      if (showLoader) setLoading(true);
      else setRefreshing(true);

      try {
        const res = await axios.get(`${backendUrl}/api/coupons`);

        setCoupons(Array.isArray(res.data.coupons) ? res.data.coupons : []);
      } catch (err) {
        console.error("Error fetching coupons:", err);
        toast.error(err.response?.data?.message || "Unable to fetch coupons");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [backendUrl],
  );

  useEffect(() => {
    fetchCoupons();
  }, [fetchCoupons]);

  // Filter and search
  const filteredCoupons = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return coupons.filter((coupon) => {
      const matchesSearch =
        !searchValue ||
        coupon?.code?.toLowerCase().includes(searchValue) ||
        coupon?.discountType?.toLowerCase().includes(searchValue);

      const matchesFilter =
        filter === "all" ||
        (filter === "public" && coupon?.isPublic) ||
        (filter === "specific" && !coupon?.isPublic);

      return matchesSearch && matchesFilter;
    });
  }, [coupons, filter, search]);

  // Dashboard statistics
  const stats = useMemo(() => {
    const currentTime = now;

    return {
      total: coupons.length,
      public: coupons.filter((coupon) => coupon?.isPublic).length,
      specific: coupons.filter((coupon) => !coupon?.isPublic).length,
      active: coupons.filter(
        (coupon) =>
          getExpiryStatus(coupon?.expiryDate, currentTime).type === "active",
      ).length,
      expired: coupons.filter(
        (coupon) =>
          getExpiryStatus(coupon?.expiryDate, currentTime).type === "expired",
      ).length,
    };
  }, [coupons, now]);

  const handleAddCoupon = () => {
    setEditCoupon(null);
    setOpenCoupon(true);
  };

  const handleEditCoupon = (coupon) => {
    setEditCoupon(coupon);
    setOpenCoupon(true);
  };

  const handleDeleteRequest = (coupon) => {
    setDeleteModal({
      open: true,
      coupon,
    });
  };

  const closeDeleteModal = () => {
    if (deleting) return;

    setDeleteModal({
      open: false,
      coupon: null,
    });
  };

  const handleDeleteCoupon = async () => {
    const couponId = deleteModal.coupon?._id;

    if (!couponId || deleting) return;

    setDeleting(true);

    try {
      await axios.delete(`${backendUrl}/api/coupons/${couponId}`);

      toast.success("Coupon deleted successfully");

      setCoupons((prev) => prev.filter((coupon) => coupon._id !== couponId));

      setDeleteModal({
        open: false,
        coupon: null,
      });
    } catch (err) {
      console.error("Error deleting coupon:", err);
      toast.error(err.response?.data?.message || "Error deleting coupon");
    } finally {
      setDeleting(false);
    }
  };

  const handleCopyCode = async (code) => {
    if (!code) return;

    try {
      await navigator.clipboard.writeText(code);
      toast.success("Coupon code copied");
    } catch {
      toast.error("Unable to copy coupon code");
    }
  };

  const filters = [
    { label: "All Coupons", value: "all", count: stats.total },
    { label: "Public", value: "public", count: stats.public },
    { label: "Specific Users", value: "specific", count: stats.specific },
  ];

  return (
    <div className="min-h-screen bg-[#f7f8f6] px-3 py-5 sm:px-5 sm:py-7 lg:px-8">
      <div className="mx-auto max-w-[1500px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
        >
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#63854a]" />
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#63854a]">
                Admin Dashboard
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Coupon Management
            </h1>

            <p className="mt-1.5 text-sm text-gray-500">
              Create, manage, and monitor your promotional discount codes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fetchCoupons(false)}
              disabled={loading || refreshing}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-600 shadow-sm transition hover:border-[#63854a]/40 hover:text-[#63854a] disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={handleAddCoupon}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#63854a] px-5 text-sm font-semibold text-white shadow-sm shadow-[#63854a]/20 transition hover:bg-[#52723d] hover:shadow-md"
            >
              <Plus size={18} />
              Add Coupon
            </button>
          </div>
        </motion.div>

        {/* Statistics */}
        <div className="mb-2 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard
            title="Total Coupons"
            value={stats.total}
            description="All created coupons"
            icon={TicketPercent}
            index={0}
          />
          <StatCard
            title="Public Coupons"
            value={stats.public}
            description="Available to everyone"
            icon={Globe}
            index={1}
          />
          <StatCard
            title="Specific Coupons"
            value={stats.specific}
            description="Restricted coupons"
            icon={Users}
            index={2}
          />
          <StatCard
            title="Expired Coupons"
            value={stats.expired}
            description="Past expiry date"
            icon={CalendarClock}
            index={3}
          />
        </div>

        {/* Coupon content */}
        <div className="overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
          {/* Search and filters */}
          <div className="border-b border-gray-300 p-4 sm:p-5">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="relative w-full xl:max-w-md">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search coupon code or discount type..."
                  className="h-11 w-full rounded-md border border-gray-300 bg-gray-50 pl-11 pr-4 text-sm text-gray-700 outline-none transition focus:border-[#63854a] focus:bg-white focus:ring-4 focus:ring-[#63854a]/10"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400 hover:text-gray-700"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                  <Filter size={14} />
                  Filter:
                </span>

                {filters.map((tab) => (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setFilter(tab.value)}
                    className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2.5 text-xs font-semibold transition ${
                      filter === tab.value
                        ? "bg-[#63854a] text-white shadow-sm"
                        : "bg-gray-300 text-gray-800 hover:bg-[#63854a]/10 hover:text-[#63854a]"
                    }`}
                  >
                    {tab.label}
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                        filter === tab.value
                          ? "bg-white/20 text-white"
                          : "bg-white text-gray-500"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section heading */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4 sm:px-5">
            <div>
              <h2 className="text-sm font-bold text-gray-800">All Coupons</h2>
              <p className="mt-1 text-xs text-gray-400">
                {filteredCoupons.length} matching coupon
                {filteredCoupons.length === 1 ? "" : "s"}
              </p>
            </div>

            <span className="rounded-lg bg-[#63854a]/10 px-3 py-1.5 text-xs font-semibold text-[#63854a]">
              {stats.active} Active
            </span>
          </div>

          {/* Loading */}
          {loading ? (
            <LoadingSkeleton />
          ) : filteredCoupons.length === 0 ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center px-5 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#63854a]/10 text-[#63854a]">
                <TicketPercent size={28} />
              </div>

              <h3 className="text-base font-bold text-gray-800">
                No coupons found
              </h3>

              <p className="mt-1 max-w-sm text-sm text-gray-400">
                {search
                  ? "Try another coupon code or clear your search."
                  : "Create your first coupon to start offering discounts."}
              </p>

              {search || filter !== "all" ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setFilter("all");
                  }}
                  className="mt-4 rounded-md bg-[#63854a] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#52723d]"
                >
                  Clear Filters
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleAddCoupon}
                  className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#63854a] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#52723d]"
                >
                  <Plus size={15} />
                  Create Coupon
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full min-w-[950px] text-left">
                  <thead className="bg-[#63854a] text-xs font-semibold uppercase tracking-wide text-white">
                    <tr>
                      <th className="px-5 py-4">Coupon Code</th>
                      <th className="px-5 py-4 text-center">Discount</th>
                      <th className="px-5 py-4 text-center">Expiry Date</th>
                      <th className="px-5 py-4 text-center">Usage Limit</th>
                      <th className="px-5 py-4 text-center">Coupon Type</th>
                      <th className="px-5 py-4 text-center">Status</th>
                      <th className="px-5 py-4 text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="text-sm text-gray-700">
                    <AnimatePresence mode="popLayout">
                      {filteredCoupons.map((coupon, index) => (
                        <motion.tr
                          layout
                          key={coupon?._id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className={`border-b border-gray-300 transition-colors hover:bg-[#63854a]/10 ${
                            index % 2 === 0 ? "bg-white" : "bg-[#f8faf7]"
                          }`}
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#63854a]/10 text-[#63854a]">
                                <Tag size={16} />
                              </div>

                              <div className="min-w-0">
                                <p className="break-all font-bold tracking-wide text-gray-800">
                                  {coupon?.code || "—"}
                                </p>
                                <p className="mt-0.5 text-[10px] text-gray-400">
                                  Discount coupon
                                </p>
                              </div>

                              <button
                                type="button"
                                title="Copy code"
                                onClick={() => handleCopyCode(coupon?.code)}
                                className="rounded-md p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-[#63854a]"
                              >
                                <Copy size={14} />
                              </button>
                            </div>
                          </td>

                          <td className="px-5 py-4 text-center">
                            <span className="inline-flex items-center gap-1 rounded-lg bg-[#63854a]/10 px-3 py-1.5 font-bold text-[#63854a]">
                              {coupon?.discountType === "percent" ? (
                                <Percent size={13} />
                              ) : (
                                <IndianRupee size={13} />
                              )}
                              {getDiscount(coupon)}
                            </span>
                          </td>

                          <td className="px-5 py-4 text-center">
                            <p className="text-xs font-semibold text-gray-700">
                              {formatDate(coupon?.expiryDate)}
                            </p>
                          </td>

                          <td className="px-5 py-4 text-center font-semibold text-gray-700">
                            {coupon?.usageLimit ?? "—"}
                          </td>

                          <td className="px-5 py-4 text-center">
                            <CouponTypeBadge isPublic={coupon?.isPublic} />
                          </td>

                          <td className="px-5 py-4 text-center">
                            <ExpiryBadge
                              expiryDate={coupon?.expiryDate}
                              now={now}
                            />
                          </td>

                          <td className="px-5 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleEditCoupon(coupon)}
                                title="Edit coupon"
                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#63854a]/20 bg-white text-[#63854a] transition hover:bg-[#63854a] hover:text-white"
                              >
                                <Pencil size={15} />
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteRequest(coupon)}
                                title="Delete coupon"
                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {/* Mobile and tablet cards */}
              <div className="grid grid-cols-1 gap-3 bg-gray-50/70 p-3 sm:grid-cols-2 sm:p-4 lg:hidden">
                <AnimatePresence mode="popLayout">
                  {filteredCoupons.map((coupon, index) => (
                    <CouponCard
                      key={coupon?._id}
                      coupon={coupon}
                      index={index}
                      now={now}
                      onEdit={handleEditCoupon}
                      onDelete={handleDeleteRequest}
                      onCopy={handleCopyCode}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2 px-1 text-[11px] text-gray-400">
          <CalendarClock size={13} />
          <span>
            Coupon expiry indicators refresh automatically while this page
            remains open.
          </span>
        </div>
      </div>

      {/* Add / Edit Coupon Form */}
      <CouponForm
        isOpen={openCoupon}
        onClose={() => {
          setOpenCoupon(false);
          setEditCoupon(null);
        }}
        fetchCoupons={fetchCoupons}
        editCoupon={editCoupon}
      />

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteModal.open && (
          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-gray-950/55 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeDeleteModal();
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex items-start justify-between border-b border-gray-100 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-red-50 text-red-600">
                    <AlertTriangle size={22} />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-gray-800">
                      Delete Coupon?
                    </h3>
                    <p className="mt-1 text-xs text-gray-400">
                      Confirm this action before continuing.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeDeleteModal}
                  disabled={deleting}
                  className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-sm leading-6 text-gray-500">
                  Are you sure you want to permanently delete this coupon? This
                  action cannot be undone.
                </p>

                {deleteModal.coupon?.code && (
                  <div className="mt-4 rounded-md border border-red-100 bg-red-50 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-red-400">
                      Coupon Code
                    </p>
                    <p className="mt-1 break-all text-sm font-bold tracking-wide text-red-700">
                      {deleteModal.coupon.code}
                    </p>
                  </div>
                )}

                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={closeDeleteModal}
                    disabled={deleting}
                    className="h-11 rounded-md border border-gray-200 px-5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleDeleteCoupon}
                    disabled={deleting}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-red-600 px-5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {deleting ? (
                      <>
                        <RefreshCw size={15} className="animate-spin" />
                        Deleting...
                      </>
                    ) : (
                      <>
                        <Trash2 size={15} />
                        Delete Coupon
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
