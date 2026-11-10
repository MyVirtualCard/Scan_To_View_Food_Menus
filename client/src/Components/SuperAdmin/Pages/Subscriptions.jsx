// import { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import { AppContext } from "../../../../Context/Global_Context";
// import defaultAvatar from "../../../assets/default-avatar.png";
// import ManualUsersForm from "./Forms/ManualUsersForm";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import { IoMdAdd } from "react-icons/io";
// import CouponForm from "./Forms/CouponForm";

// export default function Subscriptions() {
//   let navigate = useNavigate();
//   let { backendUrl } = useContext(AppContext);

//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState("");
//   const [roleFilter, setRoleFilter] = useState("all"); // 👈 NEW
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [open, setOpen] = useState(false);

//   const fetchUsers = async () => {
//     let toastId = toast.loading("Fetching...");
//     try {
//       const res = await axios.get(`${backendUrl}/api/subscription/alluser`);
//       toast.dismiss(toastId);
//       setUsers(res.data.users || []);
//       setTotalPages(res.data.totalPages || 1);
//     } catch (err) {
//       toast.dismiss(toastId);
//       console.error("Error fetching users:", err);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, [page]);

//   // 🔎 Filtering logic
//   const filteredUsers = users
//     .filter(
//       (u) =>
//         u.username.toLowerCase().includes(search.toLowerCase()) ||
//         u.planName?.toLowerCase().includes(search.toLowerCase()) ||
//         u.paymentMethod?.toLowerCase().includes(search.toLowerCase())
//     )
//     .filter((u) => {
//       if (roleFilter === "all") return true;
//       if (roleFilter === "Monthly") return u.duration === "1M";
//       if (roleFilter === "Yearly") return u.duration === "1Y";
//       return true;
//     });

//   // handleEdit
//   const handleEdit = (user) => {
//     localStorage.setItem("impersonateUser", JSON.stringify(user));
//     navigate(`/super-admin/manage/${user?.username}`);
//   };

//       useEffect(() => {
//         fetchUsers()
//       }, [page]);
//   return (
//     <div className="p-6">
//       <div className="flex justify-between items-center mb-4">
//         <div>
//           <h1 className="text-xl font-semibold">All Subscriptions</h1>
//         </div>
//         <div>
//           {/* <button
//             onClick={() => setOpen(true)}
//             className="bg-violet-600 text-white px-4 py-2 rounded-sm shadow hover:bg-violet-700 flex justify-center place-items-center gap-1"
//           >
//             <IoMdAdd className="text-white text-2xl" /> Add New User
//           </button> */}

//           <ManualUsersForm
//             isOpen={open}
//             onClose={() => setOpen(false)}
//             fetchUsers={fetchUsers}
//           />
//         </div>
//       </div>

//       {/* 🔍 Search */}
//       <div className="mb-4">
//         <input
//           type="text"
//           placeholder="🔍 Search users..."
//           className="w-full px-4 py-2 rounded-lg bg-gray-100 focus:outline-none"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       {/* ✅ Role Filter Buttons */}
//       <div className="flex gap-3 mb-4">
//         <button
//           onClick={() => setRoleFilter("all")}
//           className={`px-4 py-2 rounded-md text-sm font-medium ${
//             roleFilter === "all"
//               ? "bg-gray-600 text-white"
//               : "bg-gray-200 text-gray-700"
//           }`}
//         >
//           All
//         </button>
//         <button
//           onClick={() => setRoleFilter("Monthly")}
//           className={`px-4 py-2 rounded-lg text-sm font-medium ${
//             roleFilter === "Monthly"
//               ? "bg-gray-600 text-white"
//               : "bg-gray-200 text-gray-700"
//           }`}
//         >
//           Monthly User
//         </button>
//         <button
//           onClick={() => setRoleFilter("Yearly")}
//           className={`px-4 py-2 rounded-lg text-sm font-medium ${
//             roleFilter === "Yearly"
//               ? "bg-gray-600 text-white"
//               : "bg-gray-200 text-gray-700"
//           }`}
//         >
//           Yearly User
//         </button>
//       </div>

//       {/* Table */}
//       <div className="bg-white shadow-sm rounded-lg overflow-hidden">
//         <table className="w-full text-left">
//           <thead className="bg-violet-500 text-sm font-medium text-white">
//             <tr>
//               <th className="py-3 px-4 text-start">S.No</th>

//               <th className="py-3 px-4 text-start">UserName</th>
//               <th className="py-3 px-4 text-start">PlanName</th>
//               <th className="py-3 px-4 text-center">Amount</th>
//               <th className="py-3 px-4 text-center">Payment Mode</th>
//               <th className="py-3 px-4 text-center">Activation Date</th>
//               <th className="py-3 px-4 text-center">Expiring Date</th>
//             </tr>
//           </thead>
//           <tbody className="text-sm text-gray-700">
//             {filteredUsers.length === 0 && (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="py-6 text-center text-gray-400 italic"
//                 >
//                   No users found
//                 </td>
//               </tr>
//             )}

//             {filteredUsers.map((user, idx) => (
//               <tr
//                 key={idx}
//                 className="hover:bg-gray-100 transition-colors cursor-pointer"
//               >
//                 <td className="py-3 px-4 text-gray-400">{idx + 1}</td>

//                 <td className="py-3 px-4 text-gray-600 font-semibold text-md">{user.username}</td>
//                 <td className="py-3 px-4 text-start">
//                   {user.planName == "Welcome Plan" && (
//                     <span className="bg-gray-500 py-1 px-2 text-white min-w-4 rounded-sm">
//                       {user.planName}-{user?.duration}
//                     </span>
//                   )}
//                   {user.planName == "Business Plan" && (
//                     <span className="bg-green-700 text-white py-1 px-2 rounded-sm">
//                       {user.planName}-{user?.duration}
//                     </span>
//                   )}
//                   {user.planName == "Premium Plan" && (
//                     <span className="bg-violet-500 text-white py-1 px-2 rounded-sm">
//                       {user.planName}-{user?.duration}
//                     </span>
//                   )}
//                   {user.planName == "Starter Plan" && (
//                     <span className="bg-blue-500 text-white py-1 px-2 rounded-sm">
//                       {user.planName}-{user?.duration}
//                     </span>
//                   )}
//                      {user.planName == "Free Plan" && (
//                     <span className="bg-teal-500 text-white py-1 px-2 rounded-sm">
//                       {user.planName}-({user?.duration})
//                     </span>
//                   )}
//                 </td>
//                 <td className="py-3 px-4 text-center">₹ {user?.amount}</td>
//                 <td className="py-3 px-4 text-center">

//                     {user?.paymentMethod === 'offline' &&   <span className="inline-block px-4 py-1 text-xs font-semibold rounded-full bg-blue-800 text-white ml-2">

//                     {user?.paymentMethod}
//                   </span>}
//                     {user?.paymentMethod === 'online' &&   <span className="inline-block px-4 py-1 text-xs font-semibold rounded-full bg-green-800 text-white ml-2">

//                     {user?.paymentMethod}
//                   </span>}
//                   {user?.paymentMethod === 'free' &&   <span className="inline-block px-4 py-1 text-xs font-semibold rounded-full bg-teal-500 text-white ml-2">

//                     {user?.paymentMethod}
//                   </span>}
//                 </td>
//                 <td className="py-3 px-4 text-center">
//                   {user?.status === "active" ? (
//                     <div className="">
//                       <div className="text-xs text-gray-500">
//                         {new Date(user.startDate).toLocaleDateString()}{" "}
//                       </div>
//                     </div>
//                   ) : (
//                     <span className="inline-block px-4 py-2 text-xs font-semibold rounded-md bg-red-400 text-white">
//                       No Subscription
//                     </span>
//                   )}
//                 </td>
//                 <td className="p-3 flex justify-center gap-3">
//                   {user?.status === "active" ? (
//                     <div className="">
//                       {user?.paymentMethod === 'free' ? 'UNLIMITED':  <div className="text-xs text-gray-500">
//                         {new Date(user.endDate).toLocaleDateString()}{" "}
//                       </div>}

//                     </div>
//                   ) : (
//                     <span className="inline-block px-4 py-2 text-xs font-semibold rounded-md bg-red-400 text-white">
//                       No Subscription
//                     </span>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex justify-end mt-6 space-x-2">
//         <button
//           onClick={() => setPage((p) => Math.max(p - 1, 1))}
//           disabled={page === 1}
//           className="px-3 py-1 text-sm rounded bg-gray-100 disabled:opacity-50"
//         >
//           Previous
//         </button>
//         <span className="px-3 py-1 text-sm font-semibold bg-purple-600 text-white rounded">
//           {page}
//         </span>
//         <button
//           onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
//           disabled={page === totalPages}
//           className="px-3 py-1 text-sm rounded bg-gray-100 disabled:opacity-50"
//         >
//           Next
//         </button>
//       </div>

//     </div>
//   );
// }

import { useEffect, useState, useContext, useMemo, useCallback } from "react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  Search,
  RefreshCw,
  Users,
  CreditCard,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Clock,
  Crown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  UserRound,
  Filter,
  IndianRupee,
  CalendarCheck,
  ShieldCheck,
  Wallet,
} from "lucide-react";

const BRAND = "#63854a";

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatAmount = (amount) => {
  const value = Number(amount);

  if (!Number.isFinite(value)) return "₹ 0";

  return `₹ ${value.toLocaleString("en-IN")}`;
};

const getPlanStyle = (planName = "") => {
  const plan = planName.toLowerCase();

  if (plan.includes("premium")) {
    return "bg-amber-50 text-amber-700 border-amber-200";
  }

  if (plan.includes("business")) {
    return "bg-[#63854a]/10 text-[#63854a] border-[#63854a]/20";
  }

  if (plan.includes("starter")) {
    return "bg-sky-50 text-sky-700 border-sky-200";
  }

  if (plan.includes("welcome")) {
    return "bg-gray-100 text-gray-700 border-gray-200";
  }

  if (plan.includes("free")) {
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  }

  return "bg-gray-100 text-gray-700 border-gray-200";
};

const getPaymentStyle = (method = "") => {
  switch (method.toLowerCase()) {
    case "online":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "offline":
      return "bg-blue-50 text-blue-700 border-blue-200";
    case "free":
      return "bg-[#63854a]/10 text-[#63854a] border-[#63854a]/20";
    default:
      return "bg-gray-100 text-gray-600 border-gray-200";
  }
};

function StatusBadge({ status }) {
  const active = status === "active";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
        active
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-red-200 bg-red-50 text-red-600"
      }`}
    >
      {active ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
      {active ? "Active" : "No Subscription"}
    </span>
  );
}

function PlanBadge({ planName, duration }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${getPlanStyle(
        planName,
      )}`}
    >
      <Crown size={13} />
      {planName || "No Plan"}
      {duration && <span className="opacity-70">· {duration}</span>}
    </span>
  );
}

function PaymentBadge({ method }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${getPaymentStyle(
        method || "",
      )}`}
    >
      <Wallet size={13} />
      {method || "—"}
    </span>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}
      className="rounded-md border border-gray-300 bg-white p-2 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md sm:p-3"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-gray-800 sm:text-sm">{title}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-gray-800">
            {value}
          </h3>
          <p className="mt-1 text-[11px] text-gray-600">{subtitle}</p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#63854a]/10 text-[#63854a] sm:h-12 sm:w-12">
          <Icon size={21} />
        </div>
      </div>
    </motion.div>
  );
}

function SubscriptionCard({ user, index, onEdit }) {
  const active = user?.status === "active";
  const unlimited = active && user?.paymentMethod === "free";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25, delay: index * 0.035 }}
      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#63854a]/10 text-[#63854a]">
            <UserRound size={20} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-gray-800">
              {user?.username || "Unknown User"}
            </h3>
            <p className="mt-1 text-xs text-gray-400">
              Subscription #{index + 1}
            </p>
          </div>
        </div>

        <StatusBadge status={user?.status} />
      </div>

      <div className="mt-4 border-t border-gray-100 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <PlanBadge planName={user?.planName} duration={user?.duration} />

          <PaymentBadge method={user?.paymentMethod} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-gray-50 p-3">
            <p className="flex items-center gap-1.5 text-[11px] text-gray-400">
              <IndianRupee size={13} />
              Amount
            </p>
            <p className="mt-1 text-sm font-bold text-gray-800">
              {formatAmount(user?.amount)}
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-3">
            <p className="flex items-center gap-1.5 text-[11px] text-gray-400">
              <CalendarCheck size={13} />
              Expiry
            </p>
            <p className="mt-1 text-sm font-bold text-gray-800">
              {unlimited
                ? "UNLIMITED"
                : active
                  ? formatDate(user?.endDate)
                  : "—"}
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] text-gray-400">Activation Date</p>
            <p className="mt-1 text-xs font-semibold text-gray-600">
              {active ? formatDate(user?.startDate) : "Not activated"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onEdit(user)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#63854a]/10 px-3 py-2 text-xs font-semibold text-[#63854a] transition hover:bg-[#63854a] hover:text-white"
          >
            Manage
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function TableSkeleton() {
  return (
    <div className="space-y-3 p-5">
      {[1, 2, 3, 4, 5].map((item) => (
        <div key={item} className="h-14 animate-pulse rounded-xl bg-gray-100" />
      ))}
    </div>
  );
}

export default function Subscriptions() {
  const navigate = useNavigate();
  const { backendUrl } = useContext(AppContext);

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchUsers = useCallback(
    async (showLoader = true) => {
      if (showLoader) setLoading(true);
      else setRefreshing(true);

      try {
        const res = await axios.get(`${backendUrl}/api/subscription/alluser`, {
          params: { page },
        });

        setUsers(Array.isArray(res.data.users) ? res.data.users : []);
        setTotalPages(Math.max(1, Number(res.data.totalPages) || 1));
      } catch (err) {
        console.error("Error fetching subscriptions:", err);
        toast.error(
          err.response?.data?.message || "Unable to load subscriptions",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [backendUrl, page],
  );

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredUsers = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        !searchValue ||
        user?.username?.toLowerCase().includes(searchValue) ||
        user?.planName?.toLowerCase().includes(searchValue) ||
        user?.paymentMethod?.toLowerCase().includes(searchValue);

      const matchesDuration =
        roleFilter === "all" ||
        (roleFilter === "Monthly" && user?.duration === "1M") ||
        (roleFilter === "Yearly" && user?.duration === "1Y");

      return matchesSearch && matchesDuration;
    });
  }, [users, search, roleFilter]);

  const stats = useMemo(() => {
    return {
      total: users.length,
      active: users.filter((user) => user?.status === "active").length,
      monthly: users.filter((user) => user?.duration === "1M").length,
      yearly: users.filter((user) => user?.duration === "1Y").length,
    };
  }, [users]);

  const handleEdit = (user) => {
    if (!user?.username) {
      toast.error("Username is not available");
      return;
    }

    localStorage.setItem("impersonateUser", JSON.stringify(user));
    navigate(`/super-admin/manage/${user.username}`);
  };

  const handleFilterChange = (filter) => {
    setRoleFilter(filter);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const filters = [
    { label: "All Plans", value: "all" },
    { label: "Monthly", value: "Monthly" },
    { label: "Yearly", value: "Yearly" },
  ];

  return (
    <div className="min-h-screen bg-[#f7f8f6] px-3 py-5 sm:px-5 sm:py-7 lg:px-8">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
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
              Subscription Management
            </h1>

            <p className="mt-1.5 text-sm text-gray-500">
              Monitor plans, payments, and customer subscription periods.
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchUsers(false)}
            disabled={refreshing || loading}
            className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-md border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-600 shadow-sm transition hover:border-[#63854a]/40 hover:text-[#63854a] disabled:cursor-not-allowed disabled:opacity-60 sm:self-auto"
          >
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>
        </motion.div>

        {/* Statistics */}
        <div className="mb-2 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard
            title="Loaded Users"
            value={stats.total}
            subtitle="Users on this page"
            icon={Users}
            index={0}
          />
          <StatCard
            title="Active Plans"
            value={stats.active}
            subtitle="Active on this page"
            icon={ShieldCheck}
            index={1}
          />
          <StatCard
            title="Monthly Plans"
            value={stats.monthly}
            subtitle="Monthly subscriptions"
            icon={CalendarDays}
            index={2}
          />
          <StatCard
            title="Yearly Plans"
            value={stats.yearly}
            subtitle="Yearly subscriptions"
            icon={CreditCard}
            index={3}
          />
        </div>

        {/* Main Content */}
        <div className="overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
          {/* Search and Filters */}
          <div className="border-b border-gray-100 p-2 sm:p-5">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="relative w-full xl:max-w-md">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={handleSearchChange}
                  placeholder="Search username, plan or payment..."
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

                {filters.map((filter) => (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => handleFilterChange(filter.value)}
                    className={`rounded-md px-4 py-2.5 text-xs font-semibold transition ${
                      roleFilter === filter.value
                        ? "bg-[#63854a] text-white shadow-sm shadow-[#63854a]/20"
                        : "bg-gray-300 text-gray-700 hover:bg-[#63854a]/10 hover:text-[#63854a]"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Heading */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-5">
            <div>
              <h2 className="text-sm font-bold text-gray-800">
                All Subscriptions
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                {loading
                  ? "Loading subscriptions..."
                  : `${filteredUsers.length} matching records on this page`}
              </p>
            </div>

            <span className="rounded-lg bg-[#63854a]/10 px-3 py-1.5 text-xs font-semibold text-[#63854a]">
              Page {page} of {totalPages}
            </span>
          </div>

          {/* Loading */}
          {loading ? (
            <TableSkeleton />
          ) : filteredUsers.length === 0 ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center px-5 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#63854a]/10 text-[#63854a]">
                <Search size={27} />
              </div>

              <h3 className="text-base font-bold text-gray-800">
                No subscriptions found
              </h3>

              <p className="mt-1 max-w-sm text-sm text-gray-400">
                Try changing your search keyword or selecting a different
                subscription filter.
              </p>

              {(search || roleFilter !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setRoleFilter("all");
                  }}
                  className="mt-4 rounded-xl bg-[#63854a] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#52723d]"
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full min-w-[1050px] text-left">
                  <thead className="bg-[#5d8343] text-xs font-semibold uppercase tracking-wide text-white">
                    <tr>
                      <th className="px-5 py-4">S.No</th>
                      <th className="px-5 py-4">User</th>
                      <th className="px-5 py-4">Subscription Plan</th>
                      <th className="px-5 py-4 text-center">Amount</th>
                      <th className="px-5 py-4 text-center">Payment</th>
                      <th className="px-5 py-4 text-center">Activation</th>
                      <th className="px-5 py-4 text-center">Expiry</th>
                      <th className="px-5 py-4 text-center">Status</th>
                      <th className="px-5 py-4 text-center">Action</th>
                    </tr>
                  </thead>

                  <tbody className="text-sm">
                    <AnimatePresence mode="popLayout">
                      {filteredUsers.map((user, index) => {
                        const active = user?.status === "active";
                        const unlimited =
                          active && user?.paymentMethod === "free";

                        return (
                          <motion.tr
                            layout
                            key={user?._id || user?.username || index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className={`border-b border-gray-300 py-3 transition-colors hover:bg-[#63854a]/10 ${
                              index % 2 === 0 ? "bg-white" : "bg-[#f8faf7]"
                            }`}
                          >
                            <td className="px-5 py-4 text-xs font-medium text-gray-400">
                              {(page - 1) * users.length + index + 1}
                            </td>

                            <td className="px-5 py-4">
                              <div className="flex min-w-[100px] items-center gap-1.5">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#63854a]/10 text-[#63854a]">
                                  <UserRound size={17} />
                                </div>
                                <span className="font-semibold text-gray-700">
                                  {user?.username || "Unknown User"}
                                </span>
                              </div>
                            </td>

                            <td className="px-5 py-4">
                              <PlanBadge
                                planName={user?.planName}
                                duration={user?.duration}
                              />
                            </td>

                            <td className="px-5 py-4 text-center font-bold text-gray-700">
                              {formatAmount(user?.amount)}
                            </td>

                            <td className="px-1 py-4 text-center">
                              <PaymentBadge method={user?.paymentMethod} />
                            </td>

                            <td className="px-5 py-4 text-center text-xs text-gray-500">
                              {active ? formatDate(user?.startDate) : "—"}
                            </td>

                            <td className="px-5 py-4 text-center">
                              {unlimited ? (
                                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-700">
                                  <CheckCircle2 size={13} />
                                  UNLIMITED
                                </span>
                              ) : (
                                <span className="text-xs text-gray-500">
                                  {active ? formatDate(user?.endDate) : "—"}
                                </span>
                              )}
                            </td>

                            <td className="px-5 py-4 text-center">
                              <StatusBadge status={user?.status} />
                            </td>

                            <td className="px-5 py-4 text-center">
                              <button
                                type="button"
                                onClick={() => handleEdit(user)}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[#63854a]/20 bg-white px-3 py-2 text-xs font-semibold text-[#63854a] transition hover:bg-[#63854a] hover:text-white"
                              >
                                Manage
                                <ArrowUpRight size={14} />
                              </button>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {/* Mobile and Tablet Cards */}
              <div className="grid grid-cols-1 gap-3 bg-gray-50/70 p-3 sm:grid-cols-2 sm:p-4 lg:hidden">
                <AnimatePresence mode="popLayout">
                  {filteredUsers.map((user, index) => (
                    <SubscriptionCard
                      key={user?._id || user?.username || index}
                      user={user}
                      index={index}
                      onEdit={handleEdit}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </>
          )}

          {/* Pagination */}
          {!loading && totalPages > 1 && (
            <div className="flex flex-col gap-3 border-t border-gray-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="text-xs text-gray-400">
                Page <span className="font-bold text-gray-700">{page}</span> of{" "}
                <span className="font-bold text-gray-700">{totalPages}</span>
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  disabled={page === 1}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 text-xs font-semibold text-gray-600 transition hover:border-[#63854a] hover:text-[#63854a] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={15} />
                  Previous
                </button>

                <span className="flex h-10 min-w-10 items-center justify-center rounded-xl bg-[#63854a] px-3 text-sm font-bold text-white">
                  {page}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  disabled={page === totalPages}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 text-xs font-semibold text-gray-600 transition hover:border-[#63854a] hover:text-[#63854a] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer note */}
        <div className="mt-4 flex items-center gap-2 px-1 text-[11px] text-gray-400">
          <Clock size={13} />
          <span>
            Subscription information is displayed using the latest data returned
            by your server.
          </span>
        </div>
      </div>
    </div>
  );
}
