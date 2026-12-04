import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Truck,
  Percent,
  Headphones,
  PackageSearch,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../FootwearTheme"; // Adjust import path

const TopBar = ({ Shop = {}, DynamicStyling, themeColors }) => {
  const navigate = useNavigate();
  const theme = useTheme();

  // -----------------------------------------
  // CENTRALIZED THEME
  // -----------------------------------------

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    themeColors?.primary ||
    theme.primary ||
    "#5B0A8B";

  const backgroundColor =
    themeColors?.topBarBg || theme.surfaceSoft || "#F5F0FC";

  const textColor = themeColors?.topBarText || theme.textMuted || "#756B80";

  const borderColor = themeColors?.borderColor || theme.border || "#E7DDF0";

  const accentColor = theme.primarySoft || "#F0E7FA";

  const hoverBackground = theme.activeBackground || "#F0E7FA";

  // -----------------------------------------
  // SHOP ROUTING
  // -----------------------------------------

  const username = Shop?.shopUsername || Shop?.username || "";

  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname.replace(/^www\./, "").toLowerCase()
      : "";

  const isPlatformDomain = [
    "localhost",
    "127.0.0.1",
    "onlineshop4u.in",
  ].includes(hostname);

  const buildPath = (path) => {
    if (isPlatformDomain && username) {
      return `/${username}${path}`;
    }

    return path || "/";
  };

  // -----------------------------------------
  // DELIVERY
  // -----------------------------------------

  const deliveryThreshold =
    Shop?.freeDeliveryThreshold ??
    Shop?.freeDelivery?.minimumOrder ??
    (typeof Shop?.freeDelivery === "number" ? Shop.freeDelivery : 499);

  const freeDeliveryEnabled = Shop?.freeDeliveryEnabled !== false;

  const formatPrice = (value) =>
    Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 0,
    });

  // -----------------------------------------
  // PROMOTIONAL MESSAGES
  // -----------------------------------------

  const messages = useMemo(() => {
    const customMessages = Shop?.topBarMessages || [];

    const defaults = [
      {
        icon: Truck,
        text: freeDeliveryEnabled
          ? `Free shipping above ₹${formatPrice(deliveryThreshold)}`
          : "Fast delivery at your doorstep",
      },
      {
        icon: Sparkles,
        text: customMessages[1] || "Discover your latest styles",
      },
      {
        icon: Percent,
        text: customMessages[2] || "New arrivals & exclusive offers",
      },
    ];

    return defaults.filter((item) => item.text);
  }, [Shop?.topBarMessages, deliveryThreshold, freeDeliveryEnabled]);

  // -----------------------------------------
  // QUICK LINKS
  // -----------------------------------------

  const navigationLinks = [
    {
      label: "Track Order",
      icon: PackageSearch,
      path: "/my-account/orders",
    },
    {
      label: "Help & Support",
      icon: Headphones,
      path: "/contact",
    },
  ];

  // -----------------------------------------
  // RENDER
  // -----------------------------------------

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="
        fixed inset-x-0 top-0 z-[100]
        w-full border-b
        shadow-[0_2px_12px_rgba(75,25,110,0.05)]
      "
      style={{
        backgroundColor,
        borderColor,
        color: textColor,
      }}
    >
      {/* BRAND ACCENT */}

      <div
        className="h-[2px] w-full"
        style={{
          background: `linear-gradient(
            90deg,
            ${primaryColor},
            ${accentColor},
            ${theme.surface || "#FFFFFF"},
            ${primaryColor}
          )`,
        }}
      />

      <div
        className="
          mx-auto flex min-h-[38px] max-w-[1600px]
          items-center justify-between gap-3
          px-3 sm:min-h-[42px] sm:px-5 lg:px-8
        "
      >
        {/* LEFT: PROMOTIONAL MESSAGES */}

        <div
          className="
            flex min-w-0 flex-1 items-center gap-3
            overflow-x-auto py-1 sm:gap-4 lg:gap-6
          "
          style={{ scrollbarWidth: "none" }}
        >
          {messages.map((message, index) => {
            const Icon = message.icon;

            return (
              <React.Fragment key={`${message.text}-${index}`}>
                {index > 0 && (
                  <span
                    className="hidden h-4 w-px shrink-0 sm:block"
                    style={{ backgroundColor: borderColor }}
                  />
                )}

                <motion.div
                  whileHover={{ y: -1 }}
                  className="
                    flex shrink-0 items-center gap-2
                    whitespace-nowrap text-[10px]
                    font-semibold sm:text-[11px]
                  "
                >
                  <span
                    className="
                      flex h-6 w-6 shrink-0
                      items-center justify-center rounded-full
                    "
                    style={{ backgroundColor: accentColor }}
                  >
                    <Icon
                      size={13}
                      strokeWidth={2}
                      style={{ color: primaryColor }}
                    />
                  </span>

                  <span>{message.text}</span>
                </motion.div>
              </React.Fragment>
            );
          })}
        </div>

        {/* RIGHT: QUICK LINKS */}

        <div
          className="
            flex shrink-0 items-center gap-1
            border-l pl-2 sm:gap-2 sm:pl-4 lg:gap-4
          "
          style={{ borderColor }}
        >
          {navigationLinks.map((link, index) => {
            const Icon = link.icon;

            return (
              <React.Fragment key={link.label}>
                {index > 0 && (
                  <span
                    className="hidden h-4 w-px sm:block"
                    style={{ backgroundColor: borderColor }}
                  />
                )}

                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => navigate(buildPath(link.path))}
                  aria-label={link.label}
                  className="
                    group inline-flex shrink-0
                    items-center gap-1.5 rounded-full
                    px-2 py-1.5 text-[10px] font-bold
                    transition-colors sm:px-2.5 sm:text-[11px]
                  "
                  style={{ color: textColor }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.backgroundColor = hoverBackground;
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <Icon
                    size={14}
                    strokeWidth={2}
                    style={{ color: primaryColor }}
                  />

                  <span className="hidden md:inline">{link.label}</span>

                  <ChevronRight
                    size={11}
                    className="
                      hidden transition-transform
                      group-hover:translate-x-0.5 md:block
                    "
                  />
                </motion.button>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default TopBar;
