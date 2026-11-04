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

import React from "react";
import { motion } from "framer-motion";
import {
  Truck,
  Leaf,
  Percent,
  Headphones,
  PackageSearch,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const TopBar = ({ Shop = {}, DynamicStyling, themeColors }) => {
  const navigate = useNavigate();

  // Theme
  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    themeColors?.primary ||
    "#087443";

  const backgroundColor = themeColors?.topBarBg || "#f8faf8";

  const textColor = themeColors?.topBarText || "#64748b";

  const borderColor = themeColors?.borderColor || "#e5e7eb";

  // Shop information
  const username = Shop?.shopUsername || Shop?.username || "";

  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  const isMainDomain =
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "onlineshop4u.in";

  const buildPath = (path) => {
    if (isMainDomain && username) {
      return `/${username}${path}`;
    }

    return path || "/";
  };

  // Delivery configuration
  const deliveryThreshold =
    Shop?.freeDeliveryThreshold ??
    Shop?.freeDelivery?.minimumOrder ??
    Shop?.freeDelivery ??
    499;

  const freeDeliveryEnabled = Shop?.freeDeliveryEnabled !== false;

  // Custom messages
  const messages = [
    {
      icon: Truck,
      text: freeDeliveryEnabled
        ? `Free delivery on orders above ₹${deliveryThreshold}`
        : "Reliable delivery to your doorstep",
    },
    {
      icon: Leaf,
      text: Shop?.topBarMessages?.[1] || "Quality products, every day",
    },
    {
      icon: Percent,
      text: Shop?.topBarMessages?.[2] || "Best offers & discounts",
    },
  ];

  const navigationLinks = [
    {
      label: "Track Order",
      icon: PackageSearch,
      path: "/my-account/orders",
    },
    {
      label: "Help",
      icon: Headphones,
      path: "/contact",
    },
  ];

  return (
    <div
      className="hidden w-full border-b md:block"
      style={{
        backgroundColor,
        borderColor,
      }}
    >
      <div className="mx-auto flex min-h-[4vh] max-w-7xl items-center justify-between gap-4 px-2 lg:px-2">
        {/* LEFT PROMOTIONAL MESSAGES */}

        <div className="flex min-w-0 items-center gap-4 lg:gap-5">
          {messages.map((message, index) => {
            const Icon = message.icon;

            return (
              <React.Fragment key={index}>
                {index !== 0 && (
                  <span
                    className="h-3.5 w-px shrink-0"
                    style={{
                      backgroundColor: borderColor,
                    }}
                  />
                )}

                <motion.div
                  whileHover={{ y: -1 }}
                  className="flex shrink-0 items-center gap-1.5 text-[10px] font-medium lg:text-[11px]"
                  style={{ color: textColor }}
                >
                  <Icon
                    size={14}
                    strokeWidth={1.9}
                    style={{ color: primaryColor }}
                  />

                  <span>{message.text}</span>
                </motion.div>
              </React.Fragment>
            );
          })}
        </div>

        {/* RIGHT NAVIGATION */}

        <div className="flex shrink-0 items-center gap-3 text-[10px] font-semibold lg:gap-4 lg:text-[11px]">
          {navigationLinks.map((link, index) => {
            const Icon = link.icon;

            return (
              <React.Fragment key={link.label}>
                {index !== 0 && (
                  <span
                    className="h-3 w-px"
                    style={{ backgroundColor: borderColor }}
                  />
                )}

                <button
                  type="button"
                  onClick={() => navigate(buildPath(link.path))}
                  className="group flex items-center gap-1.5 transition-colors hover:opacity-75"
                  style={{ color: textColor }}
                >
                  <Icon size={13} style={{ color: primaryColor }} />

                  {link.label}

                  <ChevronRight
                    size={11}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TopBar;
