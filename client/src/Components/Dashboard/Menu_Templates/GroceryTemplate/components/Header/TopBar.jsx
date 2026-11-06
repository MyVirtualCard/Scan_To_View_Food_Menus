// import React from "react";
// import { Truck, Leaf, Percent } from "lucide-react";

// const TopBar = () => {
//   return (
//     <div className="w-full  border-b border-gray-100 py-2 hidden md:block h-[4vh] bg-gray-50">
//       <div className="max-w-7xl mx-auto h-full  px-4 flex justify-between place-items-center items-center text-xs text-gray-600">
//         <div className="flex space-x-6 items-center">
//           <span className="flex items-center gap-1">
//             <Truck size={14} className="text-green-600" /> Free delivery on
//             orders above ₹499
//           </span>
//           <span className="text-gray-300">|</span>
//           <span className="flex items-center gap-1">
//             <Leaf size={14} className="text-green-600" /> Fresh products
//             everyday
//           </span>
//           <span className="text-gray-300">|</span>
//           <span className="flex items-center gap-1">
//             <Percent size={14} className="text-green-600" /> Best offers &
//             discounts
//           </span>
//         </div>
//         <div className="flex space-x-4 items-center">
//           <a href="#" className="hover:text-green-600">
//             Track Order
//           </a>
//           <span className="text-gray-300">|</span>
//           <a href="#" className="hover:text-green-600">
//             Help
//           </a>
//           <span className="text-gray-300">|</span>
//           <select className="bg-transparent border-none outline-none cursor-pointer">
//             <option>INR</option>
//             <option>USD</option>
//           </select>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TopBar;

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Truck,
  Leaf,
  Percent,
  Headphones,
  PackageSearch,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const TopBar = ({ Shop = {}, DynamicStyling, themeColors }) => {
  const navigate = useNavigate();

  // -----------------------------------------
  // THEME CONFIGURATION
  // -----------------------------------------

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    themeColors?.primary ||
    "#63854a";

  const backgroundColor = themeColors?.topBarBg || "#f7faf5";

  const textColor = themeColors?.topBarText || "#64748b";

  const borderColor = themeColors?.borderColor || "#e5e7eb";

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
  // DELIVERY CONFIGURATION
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
    const defaults = [
      {
        icon: Truck,
        text: freeDeliveryEnabled
          ? `Free delivery on orders above ₹${formatPrice(deliveryThreshold)}`
          : "Reliable delivery to your doorstep",
      },
      {
        icon: Leaf,
        text: Shop?.topBarMessages?.[1] || "Quality products, every day",
      },
      {
        icon: Percent,
        text: Shop?.topBarMessages?.[2] || "Best offers & exclusive discounts",
      },
    ];

    return defaults.filter((message) => message.text);
  }, [Shop?.topBarMessages, deliveryThreshold, freeDeliveryEnabled]);

  // -----------------------------------------
  // NAVIGATION LINKS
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
      className=" z-[100] fixed top-0 w-full border-b"
      style={{
        backgroundColor,
        borderColor,
        color: textColor,
      }}
    >
      <div className="mx-auto flex min-h-[34px] max-w-[1600px] items-center justify-between gap-3 px-3 sm:min-h-[38px] sm:px-5 lg:px-8">
        {/* --------------------------------
            LEFT: PROMOTIONAL MESSAGES
        -------------------------------- */}

        <div
          className="flex min-w-0 flex-1 items-center gap-3 overflow-x-auto scrollbar-none sm:gap-4 lg:gap-6"
          style={{ scrollbarWidth: "none" }}
        >
          {messages.map((message, index) => {
            const Icon = message.icon;

            return (
              <React.Fragment key={`${message.text}-${index}`}>
                {index > 0 && (
                  <span
                    className="hidden h-3 w-px shrink-0 sm:block"
                    style={{ backgroundColor: borderColor }}
                  />
                )}

                <motion.div
                  whileHover={{ y: -1 }}
                  className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[10px] font-medium sm:text-[11px]"
                >
                  <Icon
                    size={13}
                    strokeWidth={2}
                    style={{ color: primaryColor }}
                    className="shrink-0"
                  />

                  <span>{message.text}</span>
                </motion.div>
              </React.Fragment>
            );
          })}
        </div>

        {/* --------------------------------
            RIGHT: QUICK NAVIGATION
        -------------------------------- */}

        <div
          className="flex shrink-0 items-center gap-2 border-l pl-2 sm:gap-3 sm:pl-4 lg:gap-5"
          style={{ borderColor }}
        >
          {navigationLinks.map((link, index) => {
            const Icon = link.icon;

            return (
              <React.Fragment key={link.label}>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => navigate(buildPath(link.path))}
                  aria-label={link.label}
                  className="group flex shrink-0 items-center gap-1.5 rounded-md py-1 text-[10px] font-semibold transition-colors sm:text-[11px]"
                  style={{ color: textColor }}
                >
                  <Icon
                    size={14}
                    strokeWidth={1.9}
                    style={{ color: primaryColor }}
                  />

                  <span className="hidden md:inline">{link.label}</span>

                  <ChevronRight
                    size={11}
                    className="hidden transition-transform group-hover:translate-x-0.5 md:block"
                  />
                </motion.button>

                {index === 0 && (
                  <span
                    className="h-3 w-px"
                    style={{ backgroundColor: borderColor }}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default TopBar;
