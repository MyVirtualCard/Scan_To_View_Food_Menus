import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import toast from "react-hot-toast";
import { AnimatePresence, motion } from "framer-motion";

import {
  Globe,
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
  MoreVertical,
  LogIn,
  Eye,
  Users,
  X,
  ShieldCheck,
  Building2,
  Store,
  Link2,
  AlertCircle,
  Mail,
} from "lucide-react";

const PAGE_SIZE = 10;

// ==================================================
// HELPERS
// ==================================================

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

const getOwnerId = (owner) => {
  if (!owner) return null;

  if (typeof owner === "string") return owner;

  return owner?._id || owner?.id || null;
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

const getCustomDomain = (shop) => {
  const domain = shop?.customDomain;

  if (typeof domain !== "string" || !domain.trim()) {
    return null;
  }

  return domain.trim();
};

const getCustomDomainUrl = (shop) => {
  const domain = getCustomDomain(shop);

  if (!domain) return null;

  try {
    const normalized = /^https?:\/\//i.test(domain)
      ? domain
      : `https://${domain}`;

    const url = new URL(normalized);

    if (!["http:", "https:"].includes(url.protocol)) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
};

const getLocation = (shop) =>
  [shop?.city, shop?.state, shop?.pincode, shop?.country]
    .filter(Boolean)
    .join(", ") || "Location unavailable";

// Strict custom domain validation.
const isCustomDomainShop = (shop) => {
  return (
    shop?.isCustomDomainEnabled === true &&
    Boolean(getCustomDomain(shop)) &&
    Boolean(getCustomDomainUrl(shop))
  );
};

// ==================================================
// SHOP LOGO
// ==================================================

const ShopLogo = ({ shop, small = false }) => {
  const [imageError, setImageError] = useState(false);

  const logoUrl = typeof shop?.logo === "string" ? shop.logo : shop?.logo?.url;

  useEffect(() => {
    setImageError(false);
  }, [logoUrl]);

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-indigo-50 to-violet-100 ${
        small ? "h-11 w-11" : "h-14 w-14"
      }`}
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
        <Store size={small ? 19 : 23} className="text-indigo-500" />
      )}
    </div>
  );
};

// ==================================================
// DOMAIN STATUS
// ==================================================

const DomainStatus = ({ enabled }) => (
  <span
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ${
      enabled ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-500"
    }`}
  >
    {enabled ? <Check size={11} /> : <X size={11} />}
    {enabled ? "Enabled" : "Disabled"}
  </span>
);

// ==================================================
// DOMAIN LINK
// ==================================================

const DomainLink = ({ shop, onCopy }) => {
  const domain = getCustomDomain(shop);
  const url = getCustomDomainUrl(shop);

  if (!domain) {
    return <span className="text-xs text-gray-400">Domain unavailable</span>;
  }

  return (
    <div className="flex min-w-0 items-center gap-2">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="min-w-0 truncate text-xs font-bold text-indigo-600 transition hover:text-indigo-800 hover:underline"
        title={domain}
      >
        {domain}
      </a>

      <button
        type="button"
        onClick={() => onCopy(domain)}
        aria-label="Copy custom domain"
        className="shrink-0 rounded-md p-1 text-gray-400 transition hover:bg-indigo-50 hover:text-indigo-600"
      >
        <Copy size={12} />
      </button>
    </div>
  );
};

// ==================================================
// LOADING SKELETON
// ==================================================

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

// ==================================================
// EMPTY STATE
// ==================================================

const EmptyState = ({ search, onClear }) => (
  <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500">
      <Globe size={30} />
    </div>

    <h3 className="mt-4 text-base font-extrabold text-gray-800">
      No custom-domain shops found
    </h3>

    <p className="mt-2 max-w-sm text-xs leading-5 text-gray-400">
      {search
        ? "No custom-domain shops match your search. Try another shop name, domain or location."
        : "No shops with a valid enabled custom domain are available yet."}
    </p>

    {search && (
      <button
        type="button"
        onClick={onClear}
        className="mt-4 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700"
      >
        Clear Search
      </button>
    )}
  </div>
);

// ==================================================
// SHOP ACTION MENU
// ==================================================

const ShopActionsMenu = ({ shop, onLogin, loginLoading }) => {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(null);

  const ownerId = getOwnerId(shop?.userId);
  const domainUrl = getCustomDomainUrl(shop);

  const isLoading = loginLoading === ownerId;
  const loginInProgress = Boolean(loginLoading);

  const handleToggle = (event) => {
    if (open) {
      setOpen(false);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const menuHeight = 190;
    const spaceBelow = window.innerHeight - rect.bottom;

    const top =
      spaceBelow < menuHeight
        ? Math.max(12, rect.top - menuHeight - 8)
        : rect.bottom + 8;

    setPosition({
      top,
      right: Math.max(12, window.innerWidth - rect.right),
    });

    setOpen(true);
  };

  const handlePreview = () => {
    if (!domainUrl) {
      toast.error("Invalid custom domain.");
      return;
    }

    window.open(domainUrl, "_blank", "noopener,noreferrer");

    setOpen(false);
  };

  const handleLogin = () => {
    if (!ownerId || loginInProgress) return;

    setOpen(false);
    onLogin(ownerId);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleToggle}
        disabled={loginInProgress && !isLoading}
        aria-label="Shop actions"
        aria-expanded={open}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <MoreVertical size={19} />
      </button>

      <AnimatePresence>
        {open && position && (
          <>
            <button
              type="button"
              aria-label="Close actions menu"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[90] cursor-default bg-transparent"
            />

            <motion.div
              initial={{
                opacity: 0,
                y: 7,
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 7,
                scale: 0.97,
              }}
              transition={{ duration: 0.15 }}
              style={{
                position: "fixed",
                top: position.top,
                right: position.right,
              }}
              className="z-[100] w-64 overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-2xl shadow-gray-400/30"
            >
              <div className="flex items-center gap-3 border-b border-gray-100 px-2 pb-3 pt-1">
                <ShopLogo shop={shop} small />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-extrabold text-gray-800">
                    {shop?.shopName || "Unnamed Shop"}
                  </p>

                  <p className="mt-1 truncate text-[10px] text-indigo-500">
                    {getCustomDomain(shop)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handlePreview}
                disabled={!domainUrl}
                className="mt-2 flex w-full items-center gap-3 rounded-xl px-2.5 py-3 text-left transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                  <Eye size={17} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-gray-800">
                    Preview Store
                  </span>

                  <span className="mt-0.5 block text-[10px] text-gray-400">
                    Open the custom domain
                  </span>
                </span>

                <ExternalLink size={14} className="text-gray-400" />
              </button>

              <div className="my-1 border-t border-gray-100" />

              <button
                type="button"
                onClick={handleLogin}
                disabled={!ownerId || loginInProgress}
                className="flex w-full items-center gap-3 rounded-xl px-2.5 py-3 text-left transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  {isLoading ? (
                    <RefreshCw size={16} className="animate-spin" />
                  ) : (
                    <LogIn size={17} />
                  )}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-gray-800">
                    {isLoading ? "Logging in..." : "Login as User"}
                  </span>

                  <span className="mt-0.5 block text-[10px] text-gray-400">
                    Access owner's dashboard
                  </span>
                </span>

                <ShieldCheck size={14} className="text-gray-400" />
              </button>

              {!ownerId && (
                <p className="px-3 pb-2 text-[10px] text-red-500">
                  Owner ID is unavailable.
                </p>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

// ==================================================
// SHOP INFORMATION
// ==================================================

const ShopInformation = ({ shop }) => (
  <div className="space-y-2.5">
    <div className="flex items-start gap-2 text-xs text-gray-500">
      <MapPin size={14} className="mt-0.5 shrink-0 text-gray-400" />

      <span className="line-clamp-2">{getLocation(shop)}</span>
    </div>

    <div className="flex items-center gap-2 text-xs text-gray-500">
      <Phone size={14} className="shrink-0 text-gray-400" />

      <span>{shop?.phone || "Phone unavailable"}</span>
    </div>

    <div className="flex items-center gap-2 text-xs text-gray-500">
      <CalendarDays size={14} className="shrink-0 text-gray-400" />

      <span>Created: {formatDate(shop?.createdAt)}</span>
    </div>
  </div>
);

// ==================================================
// MOBILE SHOP CARD
// ==================================================

const MobileShopCard = ({ shop, index, onCopy, onLogin, loginLoading }) => {
  const owner = shop?.userId;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className="min-w-0 overflow-visible rounded-2xl border border-gray-200 bg-white shadow-sm"
    >
      {/* HEADER */}
      <div className="flex items-start justify-between gap-3 p-4">
        <div className="flex min-w-0 items-center gap-3">
          <ShopLogo shop={shop} />

          <div className="min-w-0">
            <h3 className="truncate text-sm font-extrabold text-gray-800">
              {shop?.shopName || "Unnamed Shop"}
            </h3>

            <p className="mt-1 truncate text-[11px] text-gray-400">
              @{shop?.shopUsername || "no-username"}
            </p>

            <span className="mt-2 inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-700">
              <Globe size={11} />
              Custom Domain
            </span>
          </div>
        </div>

        <span className="shrink-0 rounded-lg bg-gray-50 px-2 py-1 text-[10px] font-bold text-gray-400">
          #{index}
        </span>
      </div>

      {/* DOMAIN */}
      <div className="mx-4 rounded-xl border border-indigo-100 bg-indigo-50/60 p-3">
        <div className="mb-2 flex items-center gap-2">
          <Link2 size={13} className="text-indigo-500" />

          <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-500">
            Custom Domain
          </p>
        </div>

        <DomainLink shop={shop} onCopy={onCopy} />

        <div className="mt-2">
          <DomainStatus enabled={shop?.isCustomDomainEnabled} />
        </div>
      </div>

      {/* OWNER */}
      <div className="mx-4 mt-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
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
          <p className="mt-1 flex items-center gap-1 truncate text-[11px] text-gray-500">
            <Mail size={11} />
            {owner.email}
          </p>
        )}
      </div>

      {/* DETAILS */}
      <div className="space-y-4 p-4">
        <ShopInformation shop={shop} />

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-violet-50 px-2.5 py-1.5 text-[10px] font-bold text-violet-700">
            {shop?.type || "Other"}
          </span>

          <DomainStatus enabled={shop?.isCustomDomainEnabled} />
        </div>

        {/* FOOTER */}
        <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
          <button
            type="button"
            onClick={() => onCopy(shop?._id)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-[10px] font-semibold text-gray-500 transition hover:bg-indigo-50 hover:text-indigo-600"
          >
            <Copy size={11} />
            Copy Shop ID
          </button>

          <ShopActionsMenu
            shop={shop}
            onLogin={onLogin}
            loginLoading={loginLoading}
          />
        </div>
      </div>
    </motion.article>
  );
};

// ==================================================
// MAIN COMPONENT
// ==================================================

export default function CustomDomains() {
  const { backendUrl } = useContext(AppContext);

  const [shops, setShops] = useState([]);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);

  const [loginLoading, setLoginLoading] = useState(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [fetchError, setFetchError] = useState("");

  const [pagination, setPagination] = useState({
    totalShops: 0,
    totalPages: 1,
    currentPage: 1,
    limit: PAGE_SIZE,
  });

  // Prevent duplicate impersonation requests.
  const loginLockRef = useRef(false);

  // ==================================================
  // DEBOUNCED SEARCH
  // ==================================================

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  // ==================================================
  // FETCH CUSTOM DOMAIN SHOPS
  // ==================================================

  useEffect(() => {
    if (!backendUrl) {
      setLoading(false);
      setShops([]);
      setFetchError("Backend URL is unavailable.");
      return;
    }

    const controller = new AbortController();

    const fetchShops = async () => {
      setLoading(true);
      setFetchError("");

      try {
        const params = {
          page,
          limit: PAGE_SIZE,
          customDomainOnly: true,
        };

        if (debouncedSearch) {
          params.search = debouncedSearch;
        }
        const response = await axios.get(
          `${backendUrl}/api/shop/custom-domains`,
          {
            params: {
              page,
              limit: 10,
              search: debouncedSearch,
              domainStatus: "all",
            },
            headers: {
              Authorization: `Bearer ${localStorage.getItem("authToken")}`,
            },
            signal: controller.signal,
          },
        );
        const result = response.data;

        if (!result?.success || !Array.isArray(result?.data)) {
          throw new Error(
            result?.message || "Invalid custom-domain shops response.",
          );
        }

        // Frontend defensive filtering.
        // Backend must filter BEFORE pagination.
        const customDomainShops = result.data.filter(isCustomDomainShop);

        setShops(customDomainShops);

        const totalShops = Math.max(
          0,
          Number(result.pagination?.totalShops ?? customDomainShops.length),
        );

        const totalPages = Math.max(
          1,
          Number(
            result.pagination?.totalPages ?? Math.ceil(totalShops / PAGE_SIZE),
          ),
        );

        setPagination({
          totalShops,
          totalPages,
          currentPage: Number(result.pagination?.currentPage) || page,
          limit: Number(result.pagination?.limit) || PAGE_SIZE,
        });
      } catch (error) {
        if (error.name === "CanceledError" || error.code === "ERR_CANCELED") {
          return;
        }

        console.error("Fetch custom-domain shops error:", error);

        const message =
          error.response?.data?.message ||
          error.message ||
          "Unable to fetch custom-domain shops.";

        setFetchError(message);
        setShops([]);

        setPagination({
          totalShops: 0,
          totalPages: 1,
          currentPage: 1,
          limit: PAGE_SIZE,
        });

        toast.error(message);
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

  // ==================================================
  // REFRESH
  // ==================================================

  const handleRefresh = useCallback(() => {
    if (loading || refreshing) return;

    setRefreshing(true);
    setRefreshKey((current) => current + 1);
  }, [loading, refreshing]);

  // ==================================================
  // COPY
  // ==================================================

  const handleCopy = useCallback(async (value) => {
    if (!value) {
      toast.error("Nothing to copy.");
      return;
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(String(value));
      } else {
        const textarea = document.createElement("textarea");

        textarea.value = String(value);
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";

        document.body.appendChild(textarea);
        textarea.select();

        const copied = document.execCommand("copy");

        document.body.removeChild(textarea);

        if (!copied) {
          throw new Error("Clipboard copy failed.");
        }
      }

      toast.success("Copied successfully!");
    } catch (error) {
      console.error("Copy error:", error);
      toast.error("Unable to copy.");
    }
  }, []);

  // ==================================================
  // LOGIN AS USER
  // ==================================================

  const handleImpersonate = useCallback(
    async (userId) => {
      if (!userId || loginLockRef.current || !backendUrl) {
        return;
      }

      loginLockRef.current = true;
      setLoginLoading(userId);

      try {
        const response = await axios.post(
          `${backendUrl}/api/auth/super-admin/login-as/${userId}`,
          {},
          {
            withCredentials: true,
            headers: {
              Authorization: `Bearer ${localStorage.getItem("authToken")}`,
            },
          },
        );

        if (!response.data?.success || !response.data?.token) {
          throw new Error(response.data?.message || "Login failed.");
        }

        // Save impersonated user's token.
        localStorage.setItem("authToken", response.data.token);

        toast.success("Login successful!");

        window.location.assign("/client/My-Shop");
      } catch (error) {
        console.error("Login as user error:", error);

        toast.error(
          error.response?.data?.message ||
            error.message ||
            "Unable to login as user.",
        );

        loginLockRef.current = false;
        setLoginLoading(null);
      }
    },
    [backendUrl],
  );

  // ==================================================
  // STATISTICS
  // ==================================================

  const stats = useMemo(() => {
    const uniqueDomains = new Set(
      shops.map((shop) => getCustomDomain(shop)?.toLowerCase()).filter(Boolean),
    );

    return {
      total: pagination.totalShops,
      currentPage: shops.length,
      enabled: shops.filter((shop) => shop?.isCustomDomainEnabled === true)
        .length,
      uniqueDomains: uniqueDomains.size,
    };
  }, [shops, pagination.totalShops]);

  // ==================================================
  // CLEAR SEARCH
  // ==================================================

  const clearSearch = useCallback(() => {
    setSearch("");
    setDebouncedSearch("");
    setPage(1);
  }, []);

  // ==================================================
  // PAGINATION
  // ==================================================

  const totalPages = Math.max(1, pagination.totalPages);

  const startItem =
    pagination.totalShops === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;

  const endItem = Math.min(page * PAGE_SIZE, pagination.totalShops);

  // ==================================================
  // STAT CARD DATA
  // ==================================================

  const statCards = [
    {
      label: "Custom Domain Shops",
      value: stats.total,
      icon: Store,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "On This Page",
      value: stats.currentPage,
      icon: Building2,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Enabled Domains",
      value: stats.enabled,
      icon: ShieldCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Unique Domains",
      value: stats.uniqueDomains,
      icon: Link2,
      color: "text-violet-600",
      bg: "bg-violet-50",
    },
  ];

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <div className="min-h-full w-full min-w-0 space-y-5 bg-gray-50/70 p-3 sm:p-5 lg:p-6">
      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-lg shadow-indigo-100">
            <Globe size={24} />
          </div>

          <div className="min-w-0">
            <h1 className="text-xl font-extrabold tracking-tight text-gray-800 sm:text-2xl">
              Custom Domain Shops
            </h1>

            <p className="mt-1 text-xs text-gray-500">
              Manage shops connected to their own domains.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading || refreshing}
          className="flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-gray-200 bg-white px-4 text-xs font-bold text-gray-600 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
        >
          <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />

          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* ==========================================
          OVERVIEW
      ========================================== */}

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {statCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:p-4"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-gray-400 sm:text-xs">
                  {item.label}
                </p>

                <p className="mt-1 text-xl font-extrabold text-gray-800 sm:text-2xl">
                  {formatNumber(item.value)}
                </p>
              </div>

              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
              >
                <Icon size={19} />
              </div>
            </div>
          );
        })}
      </div>

      {/* ==========================================
          DIRECTORY
      ========================================== */}

      <section className="overflow-visible rounded-2xl border border-gray-200 bg-white shadow-sm">
        {/* SEARCH */}

        <div className="border-b border-gray-100 p-3 sm:p-4">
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
                placeholder="Search shop name, domain or location..."
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-10 pr-10 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-50"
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
              Custom Domain Directory
            </div>
          </div>
        </div>

        {/* SECTION HEADING */}

        <div className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-extrabold text-gray-800">
              Registered Custom Domains
            </h2>

            <p className="mt-1 text-[11px] text-gray-400">
              {loading
                ? "Loading custom-domain shops..."
                : `${formatNumber(pagination.totalShops)} custom-domain shops found`}
            </p>
          </div>

          {debouncedSearch && (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-[10px] font-semibold text-indigo-600">
              <Search size={11} />
              Search: {debouncedSearch}
            </span>
          )}
        </div>

        {/* ======================================
            DESKTOP TABLE
        ====================================== */}

        <div className="hidden overflow-x-auto lg:block">
          {loading ? (
            <Skeleton />
          ) : shops.length > 0 ? (
            <table className="w-full min-w-[1100px] border-collapse text-left">
              <thead>
                <tr className="bg-[#27243A]">
                  {[
                    "SHOP DETAILS",
                    "CUSTOM DOMAIN",
                    "OWNER",
                    "BUSINESS TYPE",
                    "LOCATION",
                    "CONTACT",
                    "CREATED",
                    "STATUS",
                    "ACTIONS",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-4 py-4 text-[10px] font-bold tracking-wider text-white"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {shops.map((shop, index) => {
                  const owner = shop?.userId;

                  return (
                    <motion.tr
                      key={shop?._id}
                      layout
                      initial={{
                        opacity: 0,
                        y: 8,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{ duration: 0.2 }}
                      className={`transition-colors hover:bg-indigo-50/40 ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                      }`}
                    >
                      {/* SHOP */}

                      <td className="px-4 py-4">
                        <div className="flex min-w-[190px] items-center gap-3">
                          <ShopLogo shop={shop} small />

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-gray-800">
                              {shop?.shopName || "Unnamed Shop"}
                            </p>

                            <button
                              type="button"
                              onClick={() => handleCopy(shop?.shopUsername)}
                              className="mt-1 flex max-w-full items-center gap-1 text-[11px] font-semibold text-indigo-500 hover:text-indigo-700"
                            >
                              <span className="truncate">
                                @{shop?.shopUsername || "—"}
                              </span>

                              <Copy size={10} className="shrink-0" />
                            </button>
                          </div>
                        </div>
                      </td>

                      {/* DOMAIN */}

                      <td className="px-4 py-4">
                        <div className="min-w-[170px]">
                          <DomainLink shop={shop} onCopy={handleCopy} />
                        </div>
                      </td>

                      {/* OWNER */}

                      <td className="px-4 py-4">
                        <div className="min-w-[135px]">
                          <p className="text-xs font-bold text-gray-800">
                            {getOwnerName(owner)}
                          </p>

                          <p className="mt-1 text-[10px] text-gray-500">
                            {owner?.email || "Email unavailable"}
                          </p>
                        </div>
                      </td>

                      {/* BUSINESS TYPE */}

                      <td className="px-4 py-4">
                        <span className="whitespace-nowrap rounded-lg bg-violet-50 px-2.5 py-1.5 text-[11px] font-bold text-violet-700">
                          {shop?.type || "Other"}
                        </span>
                      </td>

                      {/* LOCATION */}

                      <td className="px-4 py-4">
                        <div className="flex max-w-[180px] items-start gap-1.5 text-xs text-gray-600">
                          <MapPin
                            size={13}
                            className="mt-0.5 shrink-0 text-gray-400"
                          />

                          <span className="line-clamp-2">
                            {getLocation(shop)}
                          </span>
                        </div>
                      </td>

                      {/* CONTACT */}

                      <td className="px-4 py-4">
                        <div className="flex min-w-[110px] items-center gap-1.5 text-xs font-semibold text-gray-700">
                          <Phone size={12} className="text-gray-400" />

                          {shop?.phone || "—"}
                        </div>
                      </td>

                      {/* CREATED */}

                      <td className="whitespace-nowrap px-4 py-4">
                        <span className="text-xs font-medium text-gray-600">
                          {formatDate(shop?.createdAt)}
                        </span>
                      </td>

                      {/* STATUS */}

                      <td className="px-4 py-4">
                        <DomainStatus enabled={shop?.isCustomDomainEnabled} />
                      </td>

                      {/* ACTIONS */}

                      <td className="px-4 py-4">
                        <ShopActionsMenu
                          shop={shop}
                          onLogin={handleImpersonate}
                          loginLoading={loginLoading}
                        />
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <EmptyState search={debouncedSearch} onClear={clearSearch} />
          )}
        </div>

        {/* ======================================
            MOBILE / TABLET CARDS
        ====================================== */}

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
                    onLogin={handleImpersonate}
                    loginLoading={loginLoading}
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <EmptyState search={debouncedSearch} onClear={clearSearch} />
          )}
        </div>

        {/* ======================================
            PAGINATION
        ====================================== */}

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
              custom-domain shops
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="flex h-9 items-center gap-1 rounded-xl border border-gray-200 px-3 text-xs font-semibold text-gray-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={15} />
                Previous
              </button>

              <span className="flex h-9 min-w-10 items-center justify-center rounded-xl bg-indigo-600 px-3 text-xs font-bold text-white">
                {page} / {totalPages}
              </span>

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() =>
                  setPage((current) => Math.min(totalPages, current + 1))
                }
                className="flex h-9 items-center gap-1 rounded-xl border border-gray-200 px-3 text-xs font-semibold text-gray-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* ==========================================
          API ERROR
      ========================================== */}

      {!loading && fetchError && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-[11px] leading-5 text-red-700">
          <AlertCircle size={15} className="mt-0.5 shrink-0" />

          <div className="min-w-0 flex-1">
            <p className="font-bold">Unable to load custom domains</p>

            <p className="mt-1">{fetchError}</p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            className="shrink-0 rounded-lg bg-white px-3 py-1.5 font-bold text-red-600 shadow-sm hover:bg-red-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* ==========================================
          BACKEND FILTER WARNING
      ========================================== */}

      {!loading &&
        !fetchError &&
        shops.length === 0 &&
        pagination.totalShops > 0 && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] leading-5 text-amber-800">
            <AlertCircle size={15} className="mt-0.5 shrink-0" />

            <p>
              The API returned a total count, but the current page contains no
              valid enabled custom-domain shops. Verify that the backend applies
              the custom-domain filter before pagination and counting.
            </p>
          </div>
        )}
    </div>
  );
}
