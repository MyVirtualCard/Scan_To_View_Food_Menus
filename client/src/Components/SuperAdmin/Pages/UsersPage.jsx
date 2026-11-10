// import { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import { AppContext } from "../../../../Context/Global_Context";
// import defaultAvatar from "../../../assets/default-avatar.png";
// import ManualUsersForm from "./Forms/ManualUsersForm";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import { IoMdAdd } from "react-icons/io";
// import { MdOutlineLogin } from "react-icons/md";
// export default function UsersPage() {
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
//       const res = await axios.get(`${backendUrl}/api/auth/alluser`);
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
//         u.email.toLowerCase().includes(search.toLowerCase()) ||
//         u.firstname?.toLowerCase().includes(search.toLowerCase()) ||
//         u.subscription?.planName?.toLowerCase().includes(search.toLowerCase()),
//     )
//     .filter((u) => {
//       if (roleFilter === "all") return true;
//       if (roleFilter === "clients") return u.role === "user";
//       if (roleFilter === "super-admin") return u.role === "super-admin";
//       return true;
//     });

//   // handleEdit
//   const handleEdit = (user) => {
//     localStorage.setItem("impersonateUser", JSON.stringify(user));
//     navigate(`/super-admin/manage/${user?.username}`);
//   };
//   const handleImpersonate = async (userId) => {
//     try {
//       const res = await axios.post(
//         `${backendUrl}/api/auth/super-admin/login-as/${userId}`,
//         {}, // empty body
//         { withCredentials: true }, // <-- must be in config, not body
//       );

//       if (res.data.success) {
//         // backend sends `token`, but your code expects `AccessToken`
//         localStorage.setItem("token", res.data.token);
//         window.location.href = "/client/My-Shop";
//       }
//     } catch (error) {
//       console.error("Impersonation failed:", error);
//     }
//   };

//   return (
//     <div className="p-6">
//       <div className="flex justify-between items-center mb-4">
//         <div>
//           <h1 className="text-xl font-semibold">All Users</h1>
//           <p className="text-gray-500 text-sm">
//             Manage all registered users in the system
//           </p>
//         </div>
//         <div>
//           <button
//             onClick={() => setOpen(true)}
//             className="bg-violet-600 text-white px-4 py-2 rounded-sm shadow hover:bg-violet-700 flex justify-center place-items-center gap-1"
//           >
//             <IoMdAdd className="text-white text-2xl" /> Add New User
//           </button>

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
//           onClick={() => setRoleFilter("clients")}
//           className={`px-4 py-2 rounded-lg text-sm font-medium ${
//             roleFilter === "clients"
//               ? "bg-gray-600 text-white"
//               : "bg-gray-200 text-gray-700"
//           }`}
//         >
//           Clients
//         </button>
//         <button
//           onClick={() => setRoleFilter("super-admin")}
//           className={`px-4 py-2 rounded-lg text-sm font-medium ${
//             roleFilter === "super-admin"
//               ? "bg-gray-600 text-white"
//               : "bg-gray-200 text-gray-700"
//           }`}
//         >
//           Super Admin
//         </button>
//       </div>

//       {/* Table */}
//       <div className="bg-white shadow-sm rounded-lg overflow-hidden">
//         <div className="w-full overflow-x-auto rounded-lg shadow">
//           <table className="min-w-full table-auto border-collapse text-sm">
//             {/* Table Head */}
//             <thead className="bg-violet-600 text-white">
//               <tr className="text-left">
//                 <th className="py-3 px-4">#</th>
//                 <th className="py-3 px-4">Full Name</th>
//                 <th className="py-3 px-4">Username</th>
//                 <th className="py-3 px-4">Email</th>
//                 <th className="py-3 px-4">Verified</th>
//                 <th className="py-3 px-4">Subscription</th>
//                 <th className="py-3 px-4 text-center">Actions</th>
//               </tr>
//             </thead>

//             {/* Table Body */}
//             <tbody className="divide-y divide-gray-200">
//               {filteredUsers.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="py-6 text-center text-gray-400 italic"
//                   >
//                     No users found
//                   </td>
//                 </tr>
//               ) : (
//                 filteredUsers.map((user, idx) => (
//                   <tr
//                     key={idx}
//                     className="bg-white hover:bg-gray-50 transition-colors align-middle"
//                   >
//                     {/* Serial Number */}
//                     <td className="py-3 px-4 text-gray-500">{idx + 1}</td>

//                     {/* Full Name */}
//                     <td className="py-3 px-4 flex items-center space-x-3">
//                       <img
//                         src={user.image || defaultAvatar}
//                         alt="avatar"
//                         className="w-10 h-10 rounded-full object-cover border border-gray-400"
//                       />
//                       <span className="font-medium text-gray-800">
//                         {user.firstname || "—"}
//                       </span>
//                     </td>

//                     {/* Username */}
//                     <td className="py-3 px-4 text-gray-600">{user.username}</td>

//                     {/* Email */}
//                     <td className="py-3 px-4">{user.email}</td>

//                     {/* Verified Status */}
//                     <td className="py-3 px-4">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-medium ${
//                           user.isVerified
//                             ? "bg-green-100 text-green-700"
//                             : "bg-red-100 text-red-700"
//                         }`}
//                       >
//                         {user.isVerified ? "Verified" : "Unverified"}
//                       </span>
//                     </td>

//                     {/* Subscription */}
//                     <td className="py-3 px-4">
//                       {user?.role === "user" ? (
//                         user.subscription?.status === "active" ? (
//                           <div>
//                             <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">
//                               Active
//                             </span>
//                             <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-600 ml-2">
//                               {user.subscription?.paymentMethod}
//                             </span>
//                             <div className="mt-1 text-sm font-medium text-gray-700">
//                               {user.subscription?.planName}
//                             </div>
//                             <div className="text-xs text-gray-500">
//                               {new Date(
//                                 user.subscription.startDate,
//                               ).toLocaleDateString()}{" "}
//                               →{" "}
//                               {user.subscription?.planName === "Free Plan"
//                                 ? "UNLIMITED"
//                                 : new Date(
//                                     user.subscription.endDate,
//                                   ).toLocaleDateString()}
//                             </div>
//                           </div>
//                         ) : (
//                           <span className="inline-block px-4 py-2 text-xs font-semibold rounded-md bg-red-400 text-white">
//                             No Subscription
//                           </span>
//                         )
//                       ) : (
//                         <span className="inline-block px-4 py-2 text-xs font-semibold rounded-md bg-green-700 text-white">
//                           Super Admin
//                         </span>
//                       )}
//                     </td>

//                     {/* Actions */}
//                     <td className="py-3 px-4 text-center">
//                       <div className="flex items-center justify-center gap-4">
//                         {/* Impersonate/Login */}
//                         {user?.role === "user" ? (
//                           <button
//                             onClick={() => handleImpersonate(user._id)}
//                             className="flex items-center gap-1 text-blue-600 hover:underline"
//                           >
//                             <MdOutlineLogin />
//                             Login
//                           </button>
//                         ) : (
//                           <button
//                             disabled
//                             className="flex items-center gap-1 text-blue-600 opacity-50 cursor-not-allowed"
//                           >
//                             <MdOutlineLogin />
//                             Login
//                           </button>
//                         )}

//                         {/* Edit */}
//                         {user?.role === "user" ? (
//                           <button
//                             onClick={() => handleEdit(user)}
//                             className="text-gray-600 hover:text-gray-800"
//                           >
//                             <FaEdit size={18} />
//                           </button>
//                         ) : (
//                           <button
//                             disabled
//                             className="text-gray-400 opacity-50 cursor-not-allowed"
//                           >
//                             <FaEdit size={18} />
//                           </button>
//                         )}

//                         {/* Delete */}
//                         <button className="text-red-500 hover:text-red-600">
//                           <FaTrash size={18} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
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

import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import ManualUsersForm from "./Forms/ManualUsersForm";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { AnimatePresence, motion } from "framer-motion";

import {
  Users,
  UserRound,
  ShieldCheck,
  Search,
  Plus,
  Mail,
  CreditCard,
  LogIn,
  Pencil,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Crown,
  UserSearch,
  AlertCircle,
  CalendarDays,
} from "lucide-react";

const PAGE_SIZE = 10;

const FILTERS = [
  { id: "all", label: "All Users", icon: Users },
  { id: "clients", label: "Clients", icon: UserRound },
  { id: "super-admin", label: "Admins", icon: ShieldCheck },
];

const formatDate = (date) => {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "U";

const UserAvatar = ({ user }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="w-11 h-11 shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-violet-100 to-purple-200 text-violet-700 flex items-center justify-center font-bold text-sm border border-violet-100">
      {user?.image && !imageError ? (
        <img
          src={user.image}
          alt={user?.firstname || "User"}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={() => setImageError(true)}
        />
      ) : (
        getInitials(user?.firstname || user?.username)
      )}
    </div>
  );
};

const Skeleton = () => (
  <div className="space-y-4 p-4">
    {Array.from({ length: 5 }).map((_, i) => (
      <div key={i} className="flex items-center gap-4 animate-pulse">
        <div className="w-11 h-11 rounded-xl bg-gray-200" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-32 bg-gray-200 rounded" />
          <div className="h-2 w-48 max-w-full bg-gray-100 rounded" />
        </div>
      </div>
    ))}
  </div>
);

const OverviewCard = ({ title, value, icon: Icon, color, bg, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35, delay }}
    whileHover={{ y: -3 }}
    className="relative min-w-0 overflow-hidden rounded-md border border-gray-300 bg-white p-4 shadow-sm hover:shadow-md transition-shadow"
  >
    <div className="flex items-center gap-3">
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center ${bg} ${color}`}
      >
        <Icon size={21} />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-gray-900 font-semibold">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800 mt-1 tabular-nums">
          {value.toLocaleString()}
        </h3>
      </div>
    </div>

    <div className={`absolute bottom-0 left-0 w-full h-1 ${bg}`} />
  </motion.div>
);

const VerificationBadge = ({ verified }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap ${
      verified ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"
    }`}
  >
    {verified ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
    {verified ? "Verified" : "Unverified"}
  </span>
);

const SubscriptionBadge = ({ user }) => {
  if (user?.role === "super-admin") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 text-violet-700 px-2.5 py-1 text-[12px] font-semibold">
        <Crown size={12} />
        Super Admin
      </span>
    );
  }

  const sub = user?.subscription;

  if (sub?.status !== "active") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 text-gray-500 px-2.5 py-1 text-[10px] font-semibold">
        <AlertCircle size={12} />
        No Subscription
      </span>
    );
  }

  return (
    <div className="flex flex-col items-start gap-1.5">
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-1 text-[10px] font-semibold">
        <CheckCircle2 size={11} />
        Active
      </span>

      <strong className="text-xs text-gray-700">
        {sub?.planName || "Active Plan"}
      </strong>

      <span className="text-[10px] text-gray-400">
        {sub?.planName === "Free Plan"
          ? "UNLIMITED"
          : `${formatDate(sub?.startDate)} – ${formatDate(sub?.endDate)}`}
      </span>
    </div>
  );
};

const EmptyState = ({ search, clearFilters }) => (
  <div className="py-16 px-5 flex flex-col items-center text-center">
    <div className="w-16 h-16 rounded-2xl bg-violet-50 text-violet-500 flex items-center justify-center">
      <UserSearch size={30} />
    </div>

    <h3 className="text-base font-bold text-gray-800 mt-4">No users found</h3>

    <p className="text-xs text-gray-400 mt-2 max-w-xs">
      {search
        ? "Try another search term or clear your filters."
        : "There are no accounts available in this category."}
    </p>

    <button
      onClick={clearFilters}
      className="mt-4 px-4 py-2 rounded-lg bg-[#63854a] hover:bg-violet-700 text-white text-xs font-semibold transition-colors"
    >
      Clear Filters
    </button>
  </div>
);

export default function UsersPage() {
  const navigate = useNavigate();
  const { backendUrl } = useContext(AppContext);

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [open, setOpen] = useState(false);
  const [loginLoading, setLoginLoading] = useState(null);

  // Fetch users
  const fetchUsers = useCallback(
    async (isRefresh = false) => {
      if (!backendUrl) {
        setLoading(false);
        return;
      }

      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      try {
        const response = await axios.get(`${backendUrl}/api/auth/alluser`);

        const data = response.data;

        if (!Array.isArray(data?.users)) {
          throw new Error(data?.message || "Invalid users response.");
        }

        setUsers(data.users);
      } catch (error) {
        console.error("Fetch users error:", error);

        toast.error(
          error.response?.data?.message ||
            error.message ||
            "Unable to fetch users.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [backendUrl],
  );

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Statistics
  const stats = useMemo(
    () => ({
      all: users.length,
      clients: users.filter((u) => u?.role === "user").length,
      admins: users.filter((u) => u?.role === "super-admin").length,
      verified: users.filter((u) => u?.isVerified).length,
    }),
    [users],
  );

  // Search and filters
  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch = [
        user?.firstname,
        user?.username,
        user?.email,
        user?.subscription?.planName,
      ].some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(query),
      );

      const matchesRole =
        roleFilter === "all" ||
        (roleFilter === "clients" && user?.role === "user") ||
        (roleFilter === "super-admin" && user?.role === "super-admin");

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));

  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredUsers.slice(start, start + PAGE_SIZE);
  }, [filteredUsers, page]);

  useEffect(() => {
    setPage(1);
  }, [search, roleFilter]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  // Edit
  const handleEdit = (user) => {
    if (!user?._id || !user?.username) {
      toast.error("Invalid user details.");
      return;
    }

    try {
      localStorage.setItem("impersonateUser", JSON.stringify(user));
      navigate(`/super-admin/manage/${user.username}`);
    } catch (error) {
      console.error(error);
      toast.error("Unable to open user management.");
    }
  };

  // Login as user
  const handleImpersonate = async (userId) => {
    if (!userId || loginLoading) return;

    setLoginLoading(userId);

    try {
      const response = await axios.post(
        `${backendUrl}/api/auth/super-admin/login-as/${userId}`,
        {},
        { withCredentials: true },
      );

      if (!response.data?.success || !response.data?.token) {
        throw new Error(response.data?.message || "Login failed.");
      }

      localStorage.setItem("token", response.data.token);

      toast.success("Login successful!");

      window.location.href = "/client/My-Shop";
    } catch (error) {
      console.error("Impersonation error:", error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to login as user.",
      );

      setLoginLoading(null);
    }
  };

  // Actions
  const UserActions = ({ user }) => {
    const isClient = user?.role === "user";
    const isLoading = loginLoading === user?._id;

    return (
      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          title="Login as user"
          disabled={!isClient || loginLoading !== null}
          onClick={() => handleImpersonate(user?._id)}
          className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 disabled:opacity-40 disabled:cursor-not-allowed text-[14px] font-semibold transition-all active:scale-95"
        >
          {isLoading ? (
            <RefreshCw size={14} className="animate-spin" />
          ) : (
            <LogIn size={14} />
          )}
          <span>Login</span>
        </button>

        <button
          type="button"
          title="Edit user"
          disabled={!isClient}
          onClick={() => handleEdit(user)}
          className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-violet-50 text-[#63854a] hover:bg-violet-100 disabled:opacity-40 disabled:cursor-not-allowed text-[14px] font-semibold transition-all active:scale-95"
        >
          <Pencil size={14} />
          <span>Edit</span>
        </button>
      </div>
    );
  };

  // Mobile card
  const MobileUserCard = ({ user, index }) => (
    <motion.article
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      whileHover={{ y: -3 }}
      className="min-w-0 rounded-md border border-gray-300 bg-white p-1.5 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <UserAvatar user={user} />

          <div className="min-w-0">
            <h3 className="font-bold text-sm text-gray-800 truncate">
              {user?.firstname || "Unnamed User"}
            </h3>
            <p className="text-[10px] text-gray-400 truncate mt-1">
              @{user?.username || "no-username"}
            </p>
          </div>
        </div>

        <VerificationBadge verified={user?.isVerified} />
      </div>

      <div className="mt-4 flex items-center gap-2 p-2.5 rounded-xl bg-gray-50 min-w-0">
        <Mail size={16} className="text-gray-600 shrink-0" />
        <span className="text-[13px] text-gray-800 truncate">
          {user?.email || "No email available"}
        </span>
      </div>

      <div className="mt-3 p-3 rounded-xl bg-violet-50/60">
        <div className="flex items-center gap-1.5 mb-2 text-gray-500">
          <CreditCard size={16} />
          <span className="text-[13px] font-semibold uppercase tracking-wide">
            Subscription
          </span>
        </div>

        <SubscriptionBadge user={user} />
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
        <span className="text-[10px] text-gray-400">User #{index + 1}</span>
        <UserActions user={user} />
      </div>
    </motion.article>
  );

  return (
    <div className="w-full min-w-0 space-y-5 p-1 sm:p-5 lg:p-6 bg-gray-50/70">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#63854a] to-[#4a6637] text-white flex items-center justify-center shadow-lg shadow-violet-200">
            <Users size={24} />
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-800 tracking-tight">
              User Management
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Manage users, subscriptions and account access.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchUsers(true)}
            disabled={loading || refreshing}
            className="w-10 h-10 rounded-xl border border-gray-200 bg-white text-gray-500 hover:text-[#63854a] hover:bg-violet-50 flex items-center justify-center disabled:opacity-50 transition-all"
          >
            <RefreshCw size={17} className={refreshing ? "animate-spin" : ""} />
          </button>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="h-10 px-4 rounded-md  bg-gradient-to-br from-[#63854a] to-[#4a6637] hover:from-[#4a6637] hover:to-[#63854a] text-white flex items-center justify-center gap-2 text-xs font-bold shadow-lg shadow-violet-200 transition-all active:scale-95"
          >
            <Plus size={17} />
            Add New User
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <OverviewCard
          title="Total Users"
          value={stats.all}
          icon={Users}
          color="text-[#63854a]"
          bg="bg-violet-100"
          delay={0}
        />

        <OverviewCard
          title="Clients"
          value={stats.clients}
          icon={UserRound}
          color="text-blue-600"
          bg="bg-blue-100"
          delay={0.07}
        />

        <OverviewCard
          title="Super Admins"
          value={stats.admins}
          icon={ShieldCheck}
          color="text-amber-600"
          bg="bg-amber-100"
          delay={0.14}
        />

        <OverviewCard
          title="Verified"
          value={stats.verified}
          icon={CheckCircle2}
          color="text-emerald-600"
          bg="bg-emerald-100"
          delay={0.21}
        />
      </div>

      {/* Main Panel */}
      <section className="bg-white rounded-md border border-gray-100 shadow-sm overflow-hidden">
        {/* Search and Filters */}
        <div className="p-2 border-b border-gray-100 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="relative w-full lg:max-w-md">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, username, email or plan..."
                className="w-full h-11 pl-10 pr-4 rounded-md border border-gray-300 bg-gray-50/70 outline-none text-sm text-gray-700 placeholder:text-gray-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100 transition-all"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {FILTERS.map((filter) => {
                const Icon = filter.icon;
                const active = roleFilter === filter.id;

                const count =
                  filter.id === "all"
                    ? stats.all
                    : filter.id === "clients"
                      ? stats.clients
                      : stats.admins;

                return (
                  <button
                    type="button"
                    key={filter.id}
                    onClick={() => setRoleFilter(filter.id)}
                    className={`shrink-0 flex items-center gap-2 px-3 py-2.5 rounded-md text-xs font-semibold transition-all ${
                      active
                        ? "bg-[#63854a] text-white shadow-md shadow-violet-200"
                        : "bg-gray-50 text-gray-500 border border-gray-300 hover:bg-violet-50 hover:text-[#63854a]"
                    }`}
                  >
                    <Icon size={14} />
                    {filter.label}
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-gray-200/70 text-gray-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section Heading */}
        <div className="px-2 sm:px-5 py-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-gray-800">
              Registered Accounts
            </h2>
            <p className="text-[11px] text-gray-400 mt-1">
              {loading
                ? "Loading accounts..."
                : `${filteredUsers.length} accounts found`}
            </p>
          </div>

          <span className="hidden sm:flex items-center gap-2 text-[10px] font-medium text-gray-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            User Directory
          </span>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          {loading ? (
            <Skeleton />
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#272727] border-y border-gray-100">
                  {[
                    "USER",
                    "USERNAME",
                    "EMAIL ADDRESS",
                    "VERIFICATION",
                    "SUBSCRIPTION",
                    "ACTIONS",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-4 text-[11px] font-semibold tracking-wider text-white whitespace-nowrap"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              {/* <tbody>
                <AnimatePresence mode="popLayout">
                  {paginatedUsers.map((user, index) => (
                    <motion.tr
                      key={user?._id || user?.username || index}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-b border-gray-300 hover:bg-violet-50/30 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3 min-w-[180px]">
                          <UserAvatar user={user} />

                          <div className="min-w-0">
                            <p className="text-sm font-bold text-gray-800">
                              {user?.firstname || "Unnamed User"}
                            </p>
                            <p className="text-[10px] text-blue-800 mt-1">
                              {user?.role === "super-admin"
                                ? "Administrator"
                                : "Client Account"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm font-semibold text-[#63854a]">
                          {user?.username || "—"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm text-gray-700 whitespace-nowrap">
                          {user?.email || "—"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <VerificationBadge verified={user?.isVerified} />
                      </td>

                      <td className="px-5 py-4">
                        <SubscriptionBadge user={user} />
                      </td>

                      <td className="px-5 py-4">
                        <UserActions user={user} />
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody> */}
              <tbody>
                <AnimatePresence mode="popLayout">
                  {paginatedUsers.map((user, index) => (
                    <motion.tr
                      key={user?._id || user?.username || index}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`
          border-b border-gray-200
          transition-colors duration-200
          hover:bg-violet-100/60
          ${index % 2 === 0 ? "bg-[#f5e6d5]" : "bg-[#dbf1dc]"}
        `}
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3 min-w-[180px]">
                          <UserAvatar user={user} />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-gray-800">
                              {user?.firstname || "Unnamed User"}
                            </p>
                            <p className="text-[10px] text-blue-800 mt-1">
                              {user?.role === "super-admin"
                                ? "Administrator"
                                : "Client Account"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm font-semibold text-[#63854a]">
                          {user?.username || "—"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm text-gray-700 whitespace-nowrap">
                          {user?.email || "—"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <VerificationBadge verified={user?.isVerified} />
                      </td>

                      <td className="px-5 py-4">
                        <SubscriptionBadge user={user} />
                      </td>

                      <td className="px-5 py-4">
                        <UserActions user={user} />
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          )}
        </div>

        {/* Mobile and Tablet Grid */}
        <div className="lg:hidden p-3 sm:p-4">
          {loading ? (
            <Skeleton />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <AnimatePresence mode="popLayout">
                {paginatedUsers.map((user, index) => (
                  <MobileUserCard
                    key={user?._id || user?.username || index}
                    user={user}
                    index={(page - 1) * PAGE_SIZE + index + 1}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Empty State */}
        {!loading && filteredUsers.length === 0 && (
          <EmptyState
            search={search}
            clearFilters={() => {
              setSearch("");
              setRoleFilter("all");
              setPage(1);
            }}
          />
        )}

        {/* Pagination */}
        {!loading && filteredUsers.length > 0 && (
          <div className="px-4 sm:px-5 py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[11px] text-gray-400">
              Showing{" "}
              <strong className="text-gray-700">
                {(page - 1) * PAGE_SIZE + 1}
              </strong>
              {" – "}
              <strong className="text-gray-700">
                {Math.min(page * PAGE_SIZE, filteredUsers.length)}
              </strong>
              {" of "}
              <strong className="text-gray-700">
                {filteredUsers.length}
              </strong>{" "}
              users
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="h-9 px-3 flex items-center gap-1 rounded-lg border border-gray-200 text-gray-500 text-xs font-semibold hover:bg-violet-50 hover:text-[#63854a] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft size={15} />
                Previous
              </button>

              <span className="h-9 min-w-9 px-3 rounded-lg bg-[#63854a] text-white flex items-center justify-center text-xs font-bold">
                {page}
              </span>

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="h-9 px-3 flex items-center gap-1 rounded-lg border border-gray-200 text-gray-500 text-xs font-semibold hover:bg-violet-50 hover:text-[#63854a] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                Next
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Add User Modal */}
      <ManualUsersForm
        isOpen={open}
        onClose={() => setOpen(false)}
        fetchUsers={fetchUsers}
      />
    </div>
  );
}
