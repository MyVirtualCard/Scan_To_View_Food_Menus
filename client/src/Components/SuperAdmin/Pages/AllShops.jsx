import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import toast from "react-hot-toast";
import { AnimatePresence, motion } from "framer-motion";

import {
  Store,
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  CalendarDays,
  Copy,
  Check,
  ExternalLink,
  Truck,
  IndianRupee,
  Package,
  Users,
  X,
  ShieldCheck,
  Building2,
  LogIn,
  MoreVertical,
  Eye,
} from "lucide-react";

const PAGE_SIZE = 10;
const MAIN_DOMAIN = import.meta.env.VITE_APP_FRONTEND_API_URL;

// --------------------------------------------------
// Helpers
// --------------------------------------------------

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

const formatNumber = (value) => Number(value || 0).toLocaleString("en-IN");

const formatCurrency = (amount, currency = "INR (₹)") => {
  const symbol = currency?.includes("₹")
    ? "₹"
    : currency?.replace("INR (", "").replace(")", "") || "₹";

  return `${symbol}${formatNumber(amount)}`;
};

const getOwnerName = (owner) => {
  if (!owner || typeof owner !== "object") {
    return "Owner details unavailable";
  }

  return (
    owner.name ||
    owner.firstname ||
    owner.fullname ||
    owner.username ||
    owner.email ||
    "Shop Owner"
  );
};

const getAddress = (shop) =>
  [
    shop?.addressLine1,
    shop?.addressLine2,
    shop?.city,
    shop?.state,
    shop?.pincode,
    shop?.country,
  ]
    .filter(Boolean)
    .join(", ");

const getLocation = (shop) =>
  [shop?.city, shop?.state, shop?.pincode].filter(Boolean).join(", ") ||
  "Location unavailable";

/**
 * Storefronts use shopUsername as their tenant identifier.
 * Custom domains are intentionally not used in this component.
 */
const getShopUrl = (shop) => {
  const username = shop?.shopUsername?.trim();

  if (!username) return null;

  return `${MAIN_DOMAIN}/${encodeURIComponent(username)}`;
};

// --------------------------------------------------
// Shop Logo
// --------------------------------------------------

const ShopLogo = ({ shop, size = "large" }) => {
  const [imageError, setImageError] = useState(false);

  const logoUrl = typeof shop?.logo === "string" ? shop.logo : shop?.logo?.url;

  const dimensions =
    size === "small" ? "h-14 w-14 rounded-full" : "h-14 w-14 rounded-full";

  return (
    <div
      className={`${dimensions} flex shrink-0 items-center justify-center overflow-hidden border border-gray-300 bg-gradient-to-br from-green-50 to-emerald-100`}
    >
      {logoUrl && !imageError ? (
        <img
          src={logoUrl}
          alt={shop?.shopName || "Shop logo"}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <Store size={size === "small" ? 20 : 24} className="text-[#63854a]" />
      )}
    </div>
  );
};

// --------------------------------------------------
// Status Badge
// --------------------------------------------------

const StatusBadge = ({ enabled, label }) => (
  <span
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ${
      enabled ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-500"
    }`}
  >
    {enabled ? <Check size={11} /> : <X size={11} />}
    {label || (enabled ? "Enabled" : "Disabled")}
  </span>
);

// --------------------------------------------------
// Overview Card
// --------------------------------------------------

const OverviewCard = ({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
  iconBackground,
  delay = 0,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay }}
    whileHover={{ y: -3 }}
    className="relative min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
  >
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="text-xs font-semibold text-gray-500">{title}</p>

        <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-gray-800 sm:text-3xl">
          {formatNumber(value)}
        </h3>

        <p className="mt-1 text-[10px] text-gray-400">{description}</p>
      </div>

      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBackground} ${iconClass}`}
      >
        <Icon size={21} />
      </div>
    </div>

    <div className="absolute bottom-0 left-0 h-1 w-full bg-gray-100">
      <div className="h-full w-1/3 rounded-r-full bg-[#63854a]" />
    </div>
  </motion.div>
);

// --------------------------------------------------
// Loading Skeleton
// --------------------------------------------------

const Skeleton = () => (
  <div className="space-y-4 p-5">
    {Array.from({ length: 5 }).map((_, index) => (
      <div key={index} className="flex animate-pulse items-center gap-4">
        <div className="h-12 w-12 rounded-xl bg-gray-200" />

        <div className="flex-1 space-y-2">
          <div className="h-3 w-36 rounded bg-gray-200" />
          <div className="h-2 w-52 max-w-full rounded bg-gray-100" />
        </div>

        <div className="hidden h-8 w-24 rounded-lg bg-gray-100 sm:block" />
      </div>
    ))}
  </div>
);

// --------------------------------------------------
// Empty State
// --------------------------------------------------

const EmptyState = ({ search, clearFilters }) => (
  <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-[#63854a]">
      <Store size={30} />
    </div>

    <h3 className="mt-4 text-base font-extrabold text-gray-800">
      No shops found
    </h3>

    <p className="mt-2 max-w-xs text-xs leading-5 text-gray-400">
      {search
        ? "No shops match your search. Try another shop name, username, owner or location."
        : "There are no registered shops available yet."}
    </p>

    {search && (
      <button
        type="button"
        onClick={clearFilters}
        className="mt-4 rounded-xl bg-[#63854a] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#4a6637]"
      >
        Clear Search
      </button>
    )}
  </div>
);

// --------------------------------------------------
// Shop Information
// --------------------------------------------------

const ShopInformation = ({ shop }) => (
  <div className="space-y-2.5">
    <div className="flex items-start gap-2 text-xs text-gray-500">
      <MapPin size={14} className="mt-0.5 shrink-0 text-gray-400" />
      <span className="line-clamp-2">
        {getAddress(shop) || "Address not available"}
      </span>
    </div>

    <div className="flex items-center gap-2 text-xs text-gray-500">
      <Phone size={14} className="shrink-0 text-gray-400" />
      <span>{shop?.phone || "Phone not available"}</span>
    </div>

    <div className="flex items-center gap-2 text-xs text-gray-500">
      <CalendarDays size={14} className="shrink-0 text-gray-400" />
      <span>Created: {formatDate(shop?.createdAt)}</span>
    </div>
  </div>
);

// --------------------------------------------------
// Visit Site Button
// --------------------------------------------------

const VisitSiteButton = ({ shop, fullWidth = false }) => {
  const shopUrl = getShopUrl(shop);

  if (!shopUrl) {
    return (
      <span
        className={`inline-flex items-center justify-center gap-2 rounded-sm bg-gray-100 px-3 py-2.5 text-[11px] font-bold text-gray-400 ${
          fullWidth ? "w-full" : ""
        }`}
        title="Shop username is not available"
      >
        <ExternalLink size={14} />
        Site Unavailable
      </span>
    );
  }

  return (
    <a
      href={shopUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-sm bg-[#63854a] px-3 py-2.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#4a6637] hover:shadow-md ${
        fullWidth ? "w-full" : ""
      }`}
    >
      <ExternalLink size={14} />
      Visit Site
    </a>
  );
};

// --------------------------------------------------
// Mobile Shop Card
// --------------------------------------------------

const MobileShopCard = ({ shop, index, onCopy }) => {
  const owner = shop?.userId;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className="min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 p-4">
        <div className="flex min-w-0 items-center gap-3">
          <ShopLogo shop={shop} />

          <div className="min-w-0">
            <h3 className="truncate text-sm font-extrabold text-gray-800">
              {shop?.shopName || "Unnamed Shop"}
            </h3>

            <button
              type="button"
              onClick={() => onCopy(shop?.shopUsername)}
              className="mt-1 flex max-w-full items-center gap-1 text-xs font-semibold text-[#63854a] hover:text-[#405d30]"
            >
              <span className="truncate">
                @{shop?.shopUsername || "no-username"}
              </span>
              <Copy size={11} className="shrink-0" />
            </button>

            <span className="mt-2 inline-flex items-center gap-1 rounded-lg bg-violet-50 px-2.5 py-1 text-[10px] font-bold text-violet-700">
              <Package size={11} />
              {shop?.type || "Other"}
            </span>
          </div>
        </div>

        <span className="shrink-0 rounded-lg bg-gray-50 px-2 py-1 text-[10px] font-bold text-gray-400">
          #{index}
        </span>
      </div>

      {/* Owner */}
      <div className="mx-4 rounded-xl border border-gray-100 bg-gray-50 p-3">
        <div className="flex items-center gap-2">
          <Users size={14} className="text-gray-400" />
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
            Shop Owner
          </p>
        </div>

        <p className="mt-1 truncate text-xs font-bold text-gray-700">
          {getOwnerName(owner)}
        </p>

        {owner?.email && (
          <p className="mt-1 truncate text-[11px] text-gray-500">
            {owner.email}
          </p>
        )}
      </div>

      {/* Shop Details */}
      <div className="space-y-4 p-4">
        <ShopInformation shop={shop} />

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-gray-50 p-3">
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
              <Truck size={12} />
              Delivery Price
            </div>

            <p className="mt-1 text-sm font-extrabold text-gray-800">
              {formatCurrency(shop?.deliveryPrice, shop?.currency)}
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-3">
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
              <IndianRupee size={12} />
              Free Delivery Above
            </div>

            <p className="mt-1 text-sm font-extrabold text-gray-800">
              {formatCurrency(shop?.freeDeliveryLimit, shop?.currency)}
            </p>
          </div>
        </div>

        {/* Shop Status */}
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge
            enabled={Boolean(shop?.acceptHomeDelivery)}
            label="Home Delivery"
          />

          <StatusBadge enabled={Boolean(shop?.gst)} label="GST Registered" />
        </div>

        {/* Footer */}
        <div className="space-y-3 border-t border-gray-100 pt-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] text-gray-400">
              Updated {formatDate(shop?.updatedAt)}
            </span>

            <button
              type="button"
              onClick={() => onCopy(shop?._id)}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1.5 text-[10px] font-semibold text-gray-500 transition hover:border-green-200 hover:bg-green-50 hover:text-[#63854a]"
            >
              <Copy size={11} />
              Copy ID
            </button>
          </div>

          <VisitSiteButton shop={shop} fullWidth />
        </div>
      </div>
    </motion.article>
  );
};

// ==================================================
// MAIN COMPONENT
// ==================================================
const ShopActionsMenu = ({ shop, onLogin, loginLoading, isClient }) => {
  const [open, setOpen] = useState(false);

  const isLoading = loginLoading === shop?._id;
  const storeUrl = getShopUrl(shop);

  const openStore = () => {
    if (!storeUrl) {
      toast.error("Store URL is unavailable.");
      return;
    }

    window.open(storeUrl, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  const handleLogin = () => {
    if (!isClient || loginLoading !== null) return;
    console.log("Logging in as user with ID:", shop?.userId);
    setOpen(false);
    onLogin(shop?.userId?._id || shop?.userId);
  };

  return (
    <div className="relative flex justify-center">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all ${
          open
            ? "border-[#63854a] bg-green-50 text-[#63854a]"
            : "border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:bg-gray-50"
        }`}
        title="Shop actions"
        aria-label="Open shop actions"
        aria-expanded={open}
      >
        <MoreVertical size={19} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Outside click layer */}
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-30 cursor-default"
            />

            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 -top-5 z-999 w-56 overflow-hidden rounded-2xl border border-gray-300 bg-white p-1.5 shadow-xl shadow-gray-200/70"
            >
              <div className="border-b border-gray-100 px-3 py-2.5">
                <p className="truncate text-xs font-bold text-gray-800">
                  {shop?.shopName || "Shop"}
                </p>
                <p className="mt-0.5 truncate text-[10px] text-gray-400">
                  @{shop?.shopUsername || "no-username"}
                </p>
              </div>

              {/* Visit Store */}
              <button
                type="button"
                onClick={openStore}
                disabled={!storeUrl}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-1.5 text-left text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700 disabled:opacity-40"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                  <ExternalLink size={15} />
                </span>

                <span className="flex-1">
                  <span className="block">Visit Store</span>
                  <span className="mt-0.5 block text-[10px] font-normal text-gray-400">
                    Open live website
                  </span>
                </span>
              </button>

              <div className="my-1 border-t border-gray-100" />

              {/* Login as User */}
              <button
                type="button"
                title="Login as user"
                disabled={!isClient || loginLoading !== null}
                onClick={handleLogin}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-emerald-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                  {isLoading ? (
                    <RefreshCw size={15} className="animate-spin" />
                  ) : (
                    <LogIn size={15} />
                  )}
                </span>

                <span className="flex-1">
                  <span className="block">
                    {isLoading ? "Logging in..." : "Login as User"}
                  </span>
                  <span className="mt-0.5 block text-[10px] font-normal text-gray-400">
                    Access owner dashboard
                  </span>
                </span>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
export default function AllShops() {
  const { backendUrl } = useContext(AppContext);
  const [loginLoading, setLoginLoading] = useState(null);
  const [shops, setShops] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);

  const [pagination, setPagination] = useState({
    totalShops: 0,
    totalPages: 1,
    currentPage: 1,
    limit: PAGE_SIZE,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // ------------------------------------------------
  // Debounced Search
  // ------------------------------------------------

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Reset pagination when the search changes.
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  // ------------------------------------------------
  // Fetch Shops
  // ------------------------------------------------

  useEffect(() => {
    if (!backendUrl) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchShops = async () => {
      setLoading(true);

      try {
        const params = {
          page,
          limit: PAGE_SIZE,
        };

        if (debouncedSearch) {
          params.search = debouncedSearch;
        }

        const response = await axios.get(`${backendUrl}/api/shop/all-data`, {
          params,
          signal: controller.signal,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          },
        });

        const result = response.data;

        if (!result?.success || !Array.isArray(result?.data)) {
          throw new Error(result?.message || "Invalid shops response.");
        }

        setShops(result.data);

        setPagination({
          totalShops: result.pagination?.totalShops ?? result.data.length,
          totalPages: result.pagination?.totalPages ?? 1,
          currentPage: result.pagination?.currentPage ?? page,
          limit: result.pagination?.limit ?? PAGE_SIZE,
        });
      } catch (error) {
        if (error.name === "CanceledError" || error.code === "ERR_CANCELED") {
          return;
        }

        console.error("Fetch all shops error:", error);

        toast.error(
          error.response?.data?.message ||
            error.message ||
            "Unable to fetch shops.",
        );

        setShops([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    };

    fetchShops();

    return () => controller.abort();
  }, [backendUrl, page, debouncedSearch, refreshKey]);

  // ------------------------------------------------
  // Refresh
  // ------------------------------------------------

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setRefreshKey((current) => current + 1);
  }, []);

  // ------------------------------------------------
  // Copy
  // ------------------------------------------------

  const handleCopy = useCallback(async (value) => {
    if (!value) {
      toast.error("Nothing to copy.");
      return;
    }

    try {
      await navigator.clipboard.writeText(String(value));
      toast.success("Copied successfully!");
    } catch (error) {
      console.error("Copy error:", error);
      toast.error("Unable to copy.");
    }
  }, []);

  // ------------------------------------------------
  // Statistics
  // ------------------------------------------------

  const stats = useMemo(() => {
    const homeDeliveryCount = shops.filter((shop) =>
      Boolean(shop?.acceptHomeDelivery),
    ).length;

    const gstCount = shops.filter((shop) => Boolean(shop?.gst)).length;

    return {
      total: pagination.totalShops,
      currentPage: shops.length,
      homeDelivery: homeDeliveryCount,
      gstRegistered: gstCount,
    };
  }, [shops, pagination.totalShops]);

  // ------------------------------------------------
  // Clear Search
  // ------------------------------------------------

  const clearSearch = () => {
    setSearch("");
    setDebouncedSearch("");
    setPage(1);
  };

  // ------------------------------------------------
  // Pagination
  // ------------------------------------------------

  const totalPages = Math.max(1, pagination.totalPages);

  const startItem =
    pagination.totalShops === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;

  const endItem = Math.min(page * PAGE_SIZE, pagination.totalShops);

  // Login as user
  const handleImpersonate = async (userId) => {
    if (!userId || loginLoading) return;

    setLoginLoading(userId);
    console.log("Attempting to impersonate user with ID:", userId?._id);
    try {
      const response = await axios.post(
        `${backendUrl}/api/auth/super-admin/login-as/${userId?._id || userId}`,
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
  // ------------------------------------------------
  // Render
  // ------------------------------------------------

  return (
    <div className="min-h-full w-full min-w-0 space-y-5 bg-gray-50/70 p-3 sm:p-5 lg:p-6">
      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#63854a] to-[#4a6637] text-white shadow-lg shadow-green-100">
            <Store size={24} />
          </div>

          <div className="min-w-0">
            <h1 className="text-xl font-extrabold tracking-tight text-gray-800 sm:text-2xl">
              Shop Management
            </h1>

            <p className="mt-1 text-xs text-gray-500">
              Manage registered shops, shop owners and storefronts.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading || refreshing}
          className="flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-gray-200 bg-white px-4 text-xs font-bold text-gray-600 shadow-sm transition hover:border-green-200 hover:bg-green-50 hover:text-[#63854a] disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
        >
          <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* ==========================================
          OVERVIEW CARDS
      ========================================== */}

      {/* <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4">
        <OverviewCard
          title="Total Shops"
          value={stats.total}
          description="All registered shops"
          icon={Store}
          iconClass="text-violet-600"
          iconBackground="bg-violet-100"
          delay={0}
        />

        <OverviewCard
          title="Shops on This Page"
          value={stats.currentPage}
          description={`Maximum ${PAGE_SIZE} shops per page`}
          icon={Building2}
          iconClass="text-blue-600"
          iconBackground="bg-blue-100"
          delay={0.05}
        />

        <OverviewCard
          title="Home Delivery"
          value={stats.homeDelivery}
          description="Enabled on this page"
          icon={Truck}
          iconClass="text-amber-600"
          iconBackground="bg-amber-100"
          delay={0.1}
        />

        <OverviewCard
          title="GST Registered"
          value={stats.gstRegistered}
          description="Registered on this page"
          icon={ShieldCheck}
          iconClass="text-emerald-600"
          iconBackground="bg-emerald-100"
          delay={0.15}
        />
      </div> */}

      {/* ==========================================
          SHOP DIRECTORY
      ========================================== */}

      <section className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        {/* Search */}
        <div className="border-b border-gray-100 p-1 sm:p-1">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-lg">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search shop name, username, owner or city..."
                className="h-11 w-full rounded-sm border border-gray-400 bg-gray-50/70 pl-10 pr-10 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#8ba873] focus:bg-white focus:ring-4 focus:ring-green-50"
              />

              {search && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-[11px] font-medium text-gray-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Shop Directory
            </div>
          </div>
        </div>

        {/* Section Heading */}
        <div className="flex flex-col gap-2 px-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-2">
          <div>
            <h2 className="text-sm font-extrabold text-gray-800">
              Registered Shops
            </h2>

            <p className="mt-1 text-[11px] text-gray-400">
              {loading
                ? "Loading shop information..."
                : `${formatNumber(pagination.totalShops)} shops found`}
            </p>
          </div>

          {debouncedSearch && (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-green-50 px-2.5 py-1.5 text-[10px] font-semibold text-[#63854a]">
              <Search size={11} />
              Search: {debouncedSearch}
            </span>
          )}
        </div>

        {/* ==========================================
            DESKTOP TABLE
        ========================================== */}

        <div className="hidden overflow-x-auto lg:block">
          {loading ? (
            <Skeleton />
          ) : shops.length > 0 ? (
            <table className="w-full min-w-[1050px] border-collapse text-left border border-slate-300">
              <thead>
                <tr className="bg-[#272727]">
                  {[
                    "SHOP DETAILS",
                    "OWNER",
                    "BUSINESS TYPE",
                    "LOCATION",
                    "CONTACT",
                    "CREATED",
                    "VISIT SITE",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-2 py-4 text-[10px] font-bold tracking-wider text-white"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y !divide-gray-300">
                <AnimatePresence mode="popLayout">
                  {shops.map((shop, index) => {
                    const owner = shop?.userId;

                    return (
                      <motion.tr
                        key={shop?._id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`border-b border-gray-100 transition-colors hover:bg-green-50/40 ${
                          index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                        }`}
                      >
                        {/* Shop Details */}
                        <td className="px-2 py-4">
                          <div className="flex min-w-[205px] items-center gap-3">
                            <ShopLogo shop={shop} size="small" />

                            <div className="min-w-0">
                              <a
                                href={getShopUrl(shop)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="truncate text-sm font-bold text-blue-600 underline transition hover:text-blue-700"
                              >
                                {shop?.shopName || "Unnamed Shop"}
                              </a>

                              <button
                                type="button"
                                onClick={() => handleCopy(shop?.shopUsername)}
                                className="mt-1 flex max-w-full items-center gap-1 text-[11px] font-semibold text-[#5b9134] transition hover:text-[#405d30]"
                              >
                                <span className="truncate">
                                  @{shop?.shopUsername || "—"}
                                </span>
                                <Copy size={10} className="shrink-0" />
                              </button>
                            </div>
                          </div>
                        </td>

                        {/* Owner */}
                        <td className="px-2 py-4">
                          <div className="min-w-[115px]">
                            <p className="text-xs font-bold text-gray-900">
                              {getOwnerName(owner)}
                            </p>

                            <p className="mt-1 text-[10px] text-gray-700">
                              {owner?.email || "Owner not populated"}
                            </p>
                          </div>
                        </td>

                        {/* Business Type */}
                        <td className="px-2 py-4">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-violet-50 px-2.5 py-1.5 text-[11px] font-bold text-violet-700">
                            <Package size={12} />
                            {shop?.type || "Other"}
                          </span>
                        </td>

                        {/* Location */}
                        <td className="px-2 py-4">
                          <div className="flex max-w-[190px] items-start gap-1.5 text-xs text-gray-700">
                            <MapPin
                              size={13}
                              className="mt-0.5 shrink-0 text-gray-800"
                            />
                            <span className="line-clamp-2">
                              {getLocation(shop)}
                            </span>
                          </div>
                        </td>

                        {/* Contact */}
                        <td className="px-2 py-4">
                          <div className="min-w-[115px]">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-800">
                              <Phone size={12} className="text-gray-800" />
                              {shop?.phone || "—"}
                            </div>
                          </div>
                        </td>

                        {/* Created */}
                        <td className="whitespace-nowrap px-2 py-4">
                          <span className="text-xs font-medium text-gray-900">
                            {formatDate(shop?.createdAt)}
                          </span>
                        </td>

                        {/* Visit Site */}

                        {/* Actions */}
                        <td className="px-2 py-4">
                          <ShopActionsMenu
                            shop={shop}
                            onLogin={handleImpersonate}
                            loginLoading={loginLoading}
                            isClient={Boolean(owner?._id)}
                          />
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          ) : (
            <EmptyState search={search} clearFilters={clearSearch} />
          )}
        </div>

        {/* ==========================================
            MOBILE / TABLET CARDS
        ========================================== */}

        <div className="p-3 sm:p-4 lg:hidden">
          {loading ? (
            <Skeleton />
          ) : shops.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {shops.map((shop, index) => (
                  <MobileShopCard
                    key={shop?._id}
                    shop={shop}
                    index={startItem + index}
                    onCopy={handleCopy}
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <EmptyState search={search} clearFilters={clearSearch} />
          )}
        </div>

        {/* ==========================================
            PAGINATION
        ========================================== */}

        {!loading && pagination.totalShops > 0 && (
          <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-4 py-4 sm:flex-row sm:px-5">
            <p className="text-[11px] text-gray-400">
              Showing <strong className="text-gray-700">{startItem}</strong>
              {" – "}
              <strong className="text-gray-700">{endItem}</strong>
              {" of "}
              <strong className="text-gray-700">
                {formatNumber(pagination.totalShops)}
              </strong>{" "}
              shops
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="flex h-9 items-center gap-1 rounded-xl border border-gray-200 px-3 text-xs font-semibold text-gray-600 transition hover:border-green-200 hover:bg-green-50 hover:text-[#63854a] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={15} />
                Previous
              </button>

              <span className="flex h-9 min-w-10 items-center justify-center rounded-xl bg-[#63854a] px-3 text-xs font-bold text-white">
                {page} / {totalPages}
              </span>

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() =>
                  setPage((current) => Math.min(totalPages, current + 1))
                }
                className="flex h-9 items-center gap-1 rounded-xl border border-gray-200 px-3 text-xs font-semibold text-gray-600 transition hover:border-green-200 hover:bg-green-50 hover:text-[#63854a] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
