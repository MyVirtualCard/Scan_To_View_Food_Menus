import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import { AnimatePresence, motion } from "framer-motion";
import {
  Users as UsersIcon,
  UserRound,
  Search,
  RefreshCw,
  Mail,
  Phone,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  ShoppingBag,
  X,
  Copy,
  Check,
} from "lucide-react";

const USERS_PER_PAGE = 8;
const REFRESH_INTERVAL = 30000;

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
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";

const avatarColors = [
  "bg-[#FCE7F3] text-[#C02676]",
  "bg-[#F3E8FF] text-[#813A9E]",
  "bg-[#E0F2FE] text-[#0369A1]",
  "bg-[#FEF3C7] text-[#B45309]",
  "bg-[#DCFCE7] text-[#15803D]",
];

const CustomerAvatar = ({ name, index = 0, size = "normal" }) => (
  <div
    className={`
      flex shrink-0 items-center justify-center rounded-xl font-bold
      ${avatarColors[index % avatarColors.length]}
      ${size === "large" ? "h-12 w-12 text-sm" : "h-10 w-10 text-xs"}
    `}
  >
    {getInitials(name)}
  </div>
);

const Users = () => {
  const { backendUrl, shop } = useContext(AppContext);

  const shopUsername = shop?.[0]?.shopUsername;

  const [allUsers, setAllUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [copiedValue, setCopiedValue] = useState("");

  // Fetch customers belonging to the selected store.
  const getAllUsers = useCallback(
    async (showLoader = false) => {
      if (!backendUrl || !shopUsername) return;

      if (showLoader) setLoading(true);
      else setRefreshing(true);

      try {
        const res = await axios.get(
          `${backendUrl}/api/clientAuth/${encodeURIComponent(
            shopUsername,
          )}/clients`,
          {
            withCredentials: true,
          },
        );

        if (res.data?.success) {
          setAllUsers(Array.isArray(res.data.clients) ? res.data.clients : []);
          setError("");
          setLastUpdated(new Date());
        } else {
          setAllUsers([]);
          setError(res.data?.message || "Unable to load customers.");
        }
      } catch (err) {
        console.error("Customer fetch error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to connect to the server. Please try again.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [backendUrl, shopUsername],
  );

  // Fetch again whenever the selected store changes.
  useEffect(() => {
    if (!shopUsername) {
      setAllUsers([]);
      setLoading(false);
      return;
    }

    setAllUsers([]);
    setCurrentPage(1);
    setSearchQuery("");
    getAllUsers(true);
  }, [shopUsername, getAllUsers]);

  // Automatic refresh every 30 seconds.
  useEffect(() => {
    if (!shopUsername) return;

    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        getAllUsers(false);
      }
    }, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [shopUsername, getAllUsers]);

  // Search
  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return allUsers;

    return allUsers.filter((user) => {
      const name = String(user.fullName || "").toLowerCase();
      const email = String(user.email || "").toLowerCase();
      const phone = String(user.phone || "").toLowerCase();

      return (
        name.includes(query) || email.includes(query) || phone.includes(query)
      );
    });
  }, [allUsers, searchQuery]);

  // Statistics
  const totalUsers = allUsers.length;
  const filteredCount = filteredUsers.length;

  const todayUsers = useMemo(() => {
    const today = new Date();

    return allUsers.filter((user) => {
      if (!user.createdAt) return false;

      const date = new Date(user.createdAt);

      return (
        !Number.isNaN(date.getTime()) &&
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      );
    }).length;
  }, [allUsers]);

  const thisMonthUsers = useMemo(() => {
    const today = new Date();

    return allUsers.filter((user) => {
      if (!user.createdAt) return false;

      const date = new Date(user.createdAt);

      return (
        !Number.isNaN(date.getTime()) &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      );
    }).length;
  }, [allUsers]);

  // Pagination
  const totalPages = Math.ceil(filteredCount / USERS_PER_PAGE);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * USERS_PER_PAGE;

    return filteredUsers.slice(start, start + USERS_PER_PAGE);
  }, [filteredUsers, currentPage]);

  useEffect(() => {
    if (currentPage > Math.max(totalPages, 1)) {
      setCurrentPage(Math.max(totalPages, 1));
    }
  }, [currentPage, totalPages]);

  const handleCopy = async (value) => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(String(value));
      setCopiedValue(String(value));

      setTimeout(() => setCopiedValue(""), 1500);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  const startIndex =
    filteredCount === 0 ? 0 : (currentPage - 1) * USERS_PER_PAGE + 1;

  const endIndex = Math.min(currentPage * USERS_PER_PAGE, filteredCount);

  if (!shopUsername) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-5">
        <div className="max-w-sm text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F8EFFB] text-[#913BA5]">
            <ShoppingBag size={28} />
          </div>

          <h2 className="text-lg font-bold text-[#382B46]">
            No store selected
          </h2>

          <p className="mt-2 text-sm text-[#85758D]">
            Select or create a store to view its registered customers.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFAF5] px-1 py-2 sm:px-2 lg:px-2">
      <div className="mx-auto max-w-[1450px] space-y-5">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className="h-5 w-1 rounded-full bg-gradient-to-b from-[#E7489B] to-[#913BA5]" />
              <h1 className="text-xl font-extrabold tracking-tight text-[#382B46] sm:text-2xl">
                Customer Management
              </h1>
            </div>

            <p className="pl-3 text-xs text-[#85758D] sm:text-sm">
              Manage customers registered in your online store.
            </p>

            <div className="mt-2 flex items-center gap-2 pl-3">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-[11px] font-semibold text-[#74677D]">
                Store: {shopUsername}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => getAllUsers(false)}
            disabled={refreshing || loading}
            className="
              inline-flex h-10 items-center justify-center gap-2
              rounded-md border border-[#e4c9f0] bg-white
              px-4 text-xs font-bold text-[#813A9E]
              shadow-sm transition hover:bg-[#F9F0FC]
              disabled:cursor-not-allowed disabled:opacity-50
            "
          >
            <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* Stats */}
        <div
          className="
    flex gap-3 overflow-x-auto pb-3
    snap-x snap-mandatory scrollbar-hide
    -mx-3 p-1
    sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0
    lg:grid-cols-3
  "
        >
          {[
            {
              label: "Total Customers",
              value: totalUsers,
              icon: UsersIcon,
              color: "bg-[#F8E9F5] text-[#C33E91]",
            },
            {
              label: "Joined Today",
              value: todayUsers,
              icon: UserRound,
              color: "bg-[#E8F5FE] text-[#2580B8]",
            },
            {
              label: "This Month",
              value: thisMonthUsers,
              icon: CalendarDays,
              color: "bg-[#F0E9FC] text-[#8150B4]",
            },
          ].map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                className="
                  rounded-md border border-[#b8aeb4]
                  bg-white p-2 shadow-sm
                "
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}
                  >
                    <Icon size={19} />
                  </div>

                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#A294AA]">
                    Customers
                  </span>
                </div>

                <p className="mt-1 text-2xl font-extrabold tabular-nums text-[#382B46]">
                  {stat.value}
                </p>

                <p className="mt-0.5 text-xs font-medium text-[#85758D]">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Customer list */}
        <div className="overflow-hidden rounded-md border border-[#F0DFE9] bg-white shadow-sm">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 border-b border-[#F0DFE9] bg-gradient-to-r from-[#FFF6FA] to-[#F8F1FC] p-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-sm font-extrabold text-[#382B46]">
                Registered Customers
              </h2>
              <p className="mt-0.5 text-[11px] text-[#85758D]">
                {filteredCount} customer{filteredCount !== 1 ? "s" : ""} found
              </p>
            </div>

            <div className="relative w-full sm:max-w-[340px]">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A294AA]"
              />

              <input
                type="text"
                placeholder="Search name, email or phone..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="
                  h-10 w-full rounded-md border border-[#bbbbbb]
                  bg-white pl-10 pr-10 text-xs text-[#382B46]
                  outline-none transition
                  placeholder:text-[#B1A4B8]
                  focus:border-[#913BA5]
                  focus:ring-2 focus:ring-[#913BA5]/10
                "
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A294AA] hover:text-[#813A9E]"
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="m-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3">
              <AlertCircle
                size={17}
                className="mt-0.5 shrink-0 text-rose-500"
              />

              <div className="flex-1">
                <p className="text-xs font-semibold text-rose-700">
                  Unable to refresh customers
                </p>
                <p className="mt-1 text-xs text-rose-600">{error}</p>
              </div>

              <button
                type="button"
                onClick={() => getAllUsers(true)}
                className="text-xs font-bold text-rose-700 underline"
              >
                Retry
              </button>
            </div>
          )}

          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[850px] text-left border border-slate-300 p-1 my-2">
              <thead>
                <tr className=" bg-[#F15A8C] text-[12px] font-extrabold uppercase tracking-wider text-[#ffffff]">
                  <th className="w-16 px-5 py-4 text-center">S.No</th>
                  <th className="px-4 py-4">Customer</th>
                  <th className="px-4 py-4">Email Address</th>
                  <th className="px-4 py-4">Phone Number</th>
                  <th className="px-4 py-4">Registered Date</th>
                  <th className="px-4 py-4 text-center">Details</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-300">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="border-b border-[#F5ECF2]">
                      {Array.from({ length: 6 }).map((_, j) => (
                        <td key={j} className="px-4 py-4">
                          <div className="h-8 animate-pulse rounded-lg bg-[#F7F1F7]" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : paginatedUsers.length > 0 ? (
                  <AnimatePresence>
                    {paginatedUsers.map((user, idx) => (
                      <motion.tr
                        key={user._id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className=" transition-colors hover:bg-[#FFFAFD]"
                      >
                        <td className="px-5 py-4 text-center text-xs font-semibold text-[#A294AA]">
                          {(currentPage - 1) * USERS_PER_PAGE + idx + 1}
                        </td>

                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <CustomerAvatar name={user.fullName} index={idx} />

                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-[#382B46]">
                                {user.fullName || "Unnamed Customer"}
                              </p>
                              <p className="mt-0.5 text-[10px] text-[#A294AA]">
                                Customer #{String(user._id).slice(-6)}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <span className="text-xs text-[#74677D]">
                            {user.email || "—"}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          <span className="text-xs text-[#74677D]">
                            {user.phone || "—"}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          <span className="text-xs font-medium text-[#74677D]">
                            {formatDate(user.createdAt)}
                          </span>
                        </td>

                        <td className="px-4 py-4 text-center">
                          <button
                            type="button"
                            onClick={() => setSelectedUser(user)}
                            className="
                              rounded-lg border border-[#EAD7F2]
                              bg-[#F9F0FC] px-3 py-1.5
                              text-[11px] font-bold text-[#813A9E]
                              transition hover:bg-[#913BA5]
                              hover:text-white
                            "
                          >
                            View Details
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                ) : (
                  <tr>
                    <td colSpan={6} className="px-4 py-14 text-center">
                      <UsersIcon
                        className="mx-auto mb-3 text-[#C6B6CE]"
                        size={34}
                      />
                      <p className="text-sm font-bold text-[#55465F]">
                        {searchQuery
                          ? "No matching customers"
                          : "No customers yet"}
                      </p>
                      <p className="mt-1 text-xs text-[#A294AA]">
                        {searchQuery
                          ? "Try another name, email or phone number."
                          : "Customers who register in this store will appear here."}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="space-y-3 p-1 my-2 md:hidden">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-md bg-[#F8F2F8]"
                />
              ))
            ) : paginatedUsers.length > 0 ? (
              paginatedUsers.map((user, idx) => (
                <motion.div
                  key={user._id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-md border border-[#bbbbbb] bg-white p-2"
                >
                  <div className="flex items-start gap-3">
                    <CustomerAvatar
                      name={user.fullName}
                      index={idx}
                      size="large"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-[#382B46]">
                        {user.fullName || "Unnamed Customer"}
                      </h3>

                      <p className="mt-1 text-[10px] text-[#A294AA]">
                        Customer #{String(user._id).slice(-6)}
                      </p>

                      <div className="mt-2 space-y-1.5">
                        <div className="flex min-w-0 items-center gap-2 text-xs text-[#74677D]">
                          <Mail size={13} className="shrink-0 text-[#B49BBE]" />
                          <span className="truncate">
                            {user.email || "No email"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-[#74677D]">
                          <Phone
                            size={13}
                            className="shrink-0 text-[#B49BBE]"
                          />
                          {user.phone || "No phone"}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#F5ECF2] pt-3">
                    <span className="text-[10px] text-[#96869D]">
                      Joined {formatDate(user.createdAt)}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedUser(user)}
                      className="rounded-lg bg-[#F8EFFB] px-3 py-1.5 text-[10px] font-bold text-[#813A9E]"
                    >
                      View Details
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="py-12 text-center">
                <UsersIcon className="mx-auto mb-3 text-[#C6B6CE]" size={34} />
                <p className="text-sm font-bold text-[#55465F]">
                  {searchQuery ? "No matching customers" : "No customers yet"}
                </p>
                <p className="mt-1 text-xs text-[#A294AA]">
                  {searchQuery
                    ? "Try another search."
                    : "Registered customers will appear here."}
                </p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {!loading && filteredCount > 0 && (
            <div className="flex flex-col gap-3 border-t border-[#F0DFE9] bg-[#FFFAFD] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] text-[#85758D]">
                Showing{" "}
                <span className="font-bold text-[#55465F]">
                  {startIndex}-{endIndex}
                </span>{" "}
                of{" "}
                <span className="font-bold text-[#55465F]">
                  {filteredCount}
                </span>{" "}
                customers
              </p>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#EAD7F2] bg-white text-[#813A9E] disabled:opacity-40"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter(
                      (page) =>
                        page === 1 ||
                        page === totalPages ||
                        Math.abs(page - currentPage) <= 1,
                    )
                    .map((page, index, pages) => (
                      <React.Fragment key={page}>
                        {index > 0 && page - pages[index - 1] > 1 && (
                          <span className="px-1 text-xs text-[#A294AA]">
                            ...
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => setCurrentPage(page)}
                          className={`h-8 min-w-8 rounded-lg px-2 text-xs font-bold transition ${
                            currentPage === page
                              ? "bg-[#913BA5] text-white shadow-sm"
                              : "border border-[#EAD7F2] bg-white text-[#74677D] hover:bg-[#F8EFFB]"
                          }`}
                        >
                          {page}
                        </button>
                      </React.Fragment>
                    ))}

                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#EAD7F2] bg-white text-[#813A9E] disabled:opacity-40"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Refresh status */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <p className="text-[10px] text-[#A294AA]">
            Automatic refresh every 30 seconds while this page is visible.
          </p>

          {lastUpdated && (
            <p className="text-[10px] text-[#A294AA]">
              Last updated: {lastUpdated.toLocaleTimeString("en-IN")}
            </p>
          )}
        </div>
      </div>

      {/* Customer details modal */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#24152F]/40 p-3 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedUser(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-2xl border border-[#F0DFE9] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between bg-gradient-to-r from-[#FFF1F7] to-[#F5EAFE] p-4">
                <div>
                  <h3 className="text-sm font-extrabold text-[#382B46]">
                    Customer Details
                  </h3>
                  <p className="mt-0.5 text-[11px] text-[#85758D]">
                    Registered store customer
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedUser(null)}
                  className="rounded-lg p-2 text-[#85758D] transition hover:bg-white hover:text-[#813A9E]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-5">
                <div className="mb-5 flex items-center gap-3">
                  <CustomerAvatar name={selectedUser.fullName} size="large" />

                  <div className="min-w-0">
                    <h4 className="text-base font-extrabold text-[#382B46]">
                      {selectedUser.fullName || "Unnamed Customer"}
                    </h4>
                    <p className="mt-1 text-[11px] text-[#96869D]">
                      ID: {selectedUser._id}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      label: "Email Address",
                      value: selectedUser.email,
                      icon: Mail,
                    },
                    {
                      label: "Phone Number",
                      value: selectedUser.phone,
                      icon: Phone,
                    },
                    {
                      label: "Registered On",
                      value: formatDate(selectedUser.createdAt),
                      icon: CalendarDays,
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 rounded-xl border border-[#F0DFE9] bg-[#FFFAFD] p-3"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F3E8FA] text-[#913BA5]">
                          <Icon size={16} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] text-[#96869D]">
                            {item.label}
                          </p>
                          <p className="break-all text-xs font-semibold text-[#55465F]">
                            {item.value || "—"}
                          </p>
                        </div>

                        {item.value && item.label !== "Registered On" && (
                          <button
                            type="button"
                            onClick={() => handleCopy(item.value)}
                            aria-label={`Copy ${item.label}`}
                            className="shrink-0 rounded-lg p-2 text-[#913BA5] hover:bg-[#F3E8FA]"
                          >
                            {copiedValue === String(item.value) ? (
                              <Check size={15} />
                            ) : (
                              <Copy size={15} />
                            )}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[#F0DFE9] bg-[#FFFAFD] p-3 text-right">
                <button
                  type="button"
                  onClick={() => setSelectedUser(null)}
                  className="rounded-lg bg-[#913BA5] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#813A9E]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Users;
