import React, { useContext, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  UserRound,
  Package,
  Coins,
  MapPin,
  Heart,
  Gift,
  Headphones,
  LogOut,
  ChevronRight,
  X,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../../Context/Global_Context";
import axios from "axios";
import toast from "react-hot-toast";

const AccountSidebar = ({
  Shop,
  sidebarOpen = false,
  setSidebarOpen = () => {},
  menuItems = [],
  mode = "responsive",
}) => {
  const navigate = useNavigate();
  const { backendUrl, client, setClient } = useContext(AppContext);

  const [loggingOut, setLoggingOut] = useState(false);

  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  const isMobileMode = mode === "mobile";
  const isDesktopMode = mode === "desktop";

  const displayName =
    client?.name || client?.fullName || client?.username || "Welcome";

  const email = client?.email || "Manage your account";

  const initials = useMemo(() => {
    const words = displayName.trim().split(/\s+/).filter(Boolean);

    return words.length > 1
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : displayName.slice(0, 2).toUpperCase();
  }, [displayName]);

  const handleLogout = async () => {
    if (!client || loggingOut) return;

    setLoggingOut(true);
    const toastId = toast.loading("Logging out...");

    try {
      await axios.get(`${backendUrl}/api/clientAuth/logout`, {
        withCredentials: true,
      });

      setClient(null);
      setSidebarOpen(false);

      toast.success("Logged out successfully", { id: toastId });

      const isMainDomain =
        hostname === "onlineshop4u.in" || hostname === "localhost";

      navigate(isMainDomain ? `/${Shop?.shopUsername || ""}` : "/", {
        replace: true,
      });
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Unable to logout. Try again.",
        { id: toastId },
      );
    } finally {
      setLoggingOut(false);
    }
  };

  const closeSidebar = () => setSidebarOpen(false);

  const sidebarContent = (
    <div className="flex h-full min-h-0 flex-col bg-white">
      {/* Brand / Header */}
      <div className="flex items-center justify-between border-b border-gray-100 px-2 py-2">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf3e8] text-[#63854a]">
            <ShoppingBag size={20} />
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-base font-extrabold tracking-tight text-gray-900">
              My Account
            </h2>
            <p className="text-[11px] font-medium text-gray-400">
              Account dashboard
            </p>
          </div>
        </div>

        {/* Mobile close */}
        <button
          type="button"
          onClick={closeSidebar}
          aria-label="Close account menu"
          className="flex h-9 w-9 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-100 md:hidden"
        >
          <X size={19} />
        </button>
      </div>

      {/* Navigation */}
      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-2">
        <div className="mb-3 flex items-center justify-between px-3">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-gray-400">
            Account menu
          </p>
          <span className="text-[10px] font-medium text-gray-300">
            {menuItems.length} sections
          </span>
        </div>

        <nav className="space-y-1.5">
          {menuItems.map((item, index) => (
            <NavLink
              key={item.path || index}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 overflow-hidden rounded-xl px-3.5 py-3 transition-all duration-200 ${
                  isActive
                    ? "bg-[#edf3e8] text-[#54783d]"
                    : "text-gray-600 hover:bg-gray-50 hover:text-[#63854a]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Active indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="account-active-indicator"
                      className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#63854a]"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                      isActive
                        ? "bg-white text-[#63854a] shadow-sm"
                        : "bg-gray-100/80 text-gray-500 group-hover:bg-[#edf3e8] group-hover:text-[#63854a]"
                    }`}
                  >
                    {React.isValidElement(item.icon) ? (
                      React.cloneElement(item.icon, {
                        size: 18,
                        strokeWidth: isActive ? 2.3 : 1.9,
                      })
                    ) : (
                      <UserRound size={18} />
                    )}
                  </span>

                  <span className="min-w-0 flex-1 truncate text-[13px] font-semibold">
                    {item.name}
                  </span>

                  {item.badge != null && (
                    <span className="rounded-full bg-[#63854a] px-2 py-0.5 text-[10px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}

                  <ChevronRight
                    size={15}
                    className={`shrink-0 transition-transform ${
                      isActive
                        ? "translate-x-0 text-[#63854a]"
                        : "-translate-x-1 text-gray-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Profile Card */}
      <div className="px-2 pb-2 pt-2">
        <div className="relative overflow-hidden rounded-md bg-gradient-to-br from-[#243a28] via-[#365438] to-[#63854a] p-4 text-white shadow-lg shadow-[#63854a]/10">
          <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full border-[18px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-12 -right-3 h-32 w-32 rounded-full bg-white/5" />

          <div className="relative flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-base font-extrabold text-white shadow-inner">
              {initials}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-white">
                {displayName}
              </p>
              <p className="mt-1 truncate text-[11px] text-white/70">{email}</p>
            </div>

            <ShieldCheck size={19} className="shrink-0 text-[#c8e5a9]" />
          </div>

          <div className="relative mt-4 flex items-center justify-between border-t border-white/15 pt-3">
            <span className="text-[11px] font-medium text-white/70">
              Your personal space
            </span>
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold text-white">
              ACTIVE
            </span>
          </div>
        </div>
      </div>
      {/* Bottom Actions */}
      <div className="shrink-0 border-t border-gray-100 bg-gray-50/70 p-2">
        {client ? (
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="group flex w-full items-center gap-3 rounded-xl border border-transparent px-3.5 py-3 text-left text-sm font-semibold text-red-600 transition hover:border-red-100 hover:bg-red-50 hover:text-red-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-red-500 shadow-sm transition group-hover:bg-red-100 group-hover:text-red-600">
              <LogOut size={17} className={loggingOut ? "animate-pulse" : ""} />
            </span>

            <span className="flex-1">
              {loggingOut ? "Logging out..." : "Logout"}
            </span>

            {!loggingOut && <ChevronRight size={16} />}
          </button>
        ) : (
          <div className="rounded-xl bg-[#edf3e8] px-3 py-3 text-xs font-medium text-[#54783d]">
            Sign in to manage your account.
          </div>
        )}

        <p className="mt-3 text-center text-[10px] font-medium text-gray-400">
          Powered by {Shop?.shopName || "OnlineShop4U"}
        </p>
      </div>
    </div>
  );

  // Desktop sidebar
  if (isDesktopMode) {
    return (
      <aside className="flex h-full min-h-0 w-full flex-col overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
        {sidebarContent}
      </aside>
    );
  }

  // Mobile drawer
  if (isMobileMode) {
    return (
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close account menu"
              onClick={closeSidebar}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] bg-black/45 backdrop-blur-[2px] z-999"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 32,
              }}
              className="fixed inset-y-0 left-0 z-999 w-[min(86vw,330px)] overflow-hidden bg-white shadow-2xl"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    );
  }

  // Responsive sidebar fallback
  return (
    <>
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close account menu"
              onClick={closeSidebar}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] bg-black/45 backdrop-blur-[2px] md:hidden"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 z-[90] w-[min(86vw,330px)] overflow-hidden bg-white shadow-2xl md:hidden"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <aside className="hidden w-full overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm md:block">
        {sidebarContent}
      </aside>
    </>
  );
};

export default AccountSidebar;
