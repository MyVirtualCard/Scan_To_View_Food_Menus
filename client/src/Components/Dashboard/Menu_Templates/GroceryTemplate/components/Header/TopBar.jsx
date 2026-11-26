// import React, { useMemo } from "react";
// import { motion } from "framer-motion";
// import {
//   Truck,
//   Leaf,
//   Percent,
//   Headphones,
//   PackageSearch,
//   ChevronRight,
//   Sparkles,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const TopBar = ({ Shop = {}, DynamicStyling, themeColors }) => {
//   const navigate = useNavigate();

//   // -----------------------------------------
//   // THEME CONFIGURATION
//   // -----------------------------------------

//   const primaryColor =
//     DynamicStyling?.topNavbar?.navbarStyle?.primary ||
//     DynamicStyling?.primary ||
//     themeColors?.primary ||
//     "#63854a";

//   const backgroundColor = themeColors?.topBarBg || "#f7faf5";

//   const textColor = themeColors?.topBarText || "#64748b";

//   const borderColor = themeColors?.borderColor || "#e5e7eb";

//   // -----------------------------------------
//   // SHOP ROUTING
//   // -----------------------------------------

//   const username = Shop?.shopUsername || Shop?.username || "";

//   const hostname =
//     typeof window !== "undefined"
//       ? window.location.hostname.replace(/^www\./, "").toLowerCase()
//       : "";

//   const isPlatformDomain = [
//     "localhost",
//     "127.0.0.1",
//     "onlineshop4u.in",
//   ].includes(hostname);

//   const buildPath = (path) => {
//     if (isPlatformDomain && username) {
//       return `/${username}${path}`;
//     }

//     return path || "/";
//   };

//   // -----------------------------------------
//   // DELIVERY CONFIGURATION
//   // -----------------------------------------

//   const deliveryThreshold =
//     Shop?.freeDeliveryThreshold ??
//     Shop?.freeDelivery?.minimumOrder ??
//     (typeof Shop?.freeDelivery === "number" ? Shop.freeDelivery : 499);

//   const freeDeliveryEnabled = Shop?.freeDeliveryEnabled !== false;

//   const formatPrice = (value) =>
//     Number(value || 0).toLocaleString("en-IN", {
//       maximumFractionDigits: 0,
//     });

//   // -----------------------------------------
//   // PROMOTIONAL MESSAGES
//   // -----------------------------------------

//   const messages = useMemo(() => {
//     const defaults = [
//       {
//         icon: Truck,
//         text: freeDeliveryEnabled
//           ? `Free delivery on orders above ₹${formatPrice(deliveryThreshold)}`
//           : "Reliable delivery to your doorstep",
//       },
//       {
//         icon: Leaf,
//         text: Shop?.topBarMessages?.[1] || "Quality products, every day",
//       },
//       {
//         icon: Percent,
//         text: Shop?.topBarMessages?.[2] || "Best offers & exclusive discounts",
//       },
//     ];

//     return defaults.filter((message) => message.text);
//   }, [Shop?.topBarMessages, deliveryThreshold, freeDeliveryEnabled]);

//   // -----------------------------------------
//   // NAVIGATION LINKS
//   // -----------------------------------------

//   const navigationLinks = [
//     {
//       label: "Track Order",
//       icon: PackageSearch,
//       path: "/my-account/orders",
//     },
//     {
//       label: "Help & Support",
//       icon: Headphones,
//       path: "/contact",
//     },
//   ];

//   // -----------------------------------------
//   // RENDER
//   // -----------------------------------------

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -8 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.35, ease: "easeOut" }}
//       className=" z-[100] fixed top-0 w-full border-b"
//       style={{
//         backgroundColor,
//         borderColor,
//         color: textColor,
//       }}
//     >
//       <div className="mx-auto flex min-h-[34px] max-w-[1600px] items-center justify-between gap-3 px-3 sm:min-h-[38px] sm:px-5 lg:px-8">
//         {/* --------------------------------
//             LEFT: PROMOTIONAL MESSAGES
//         -------------------------------- */}

//         <div
//           className="flex min-w-0 flex-1 items-center gap-3 overflow-x-auto scrollbar-none sm:gap-4 lg:gap-6"
//           style={{ scrollbarWidth: "none" }}
//         >
//           {messages.map((message, index) => {
//             const Icon = message.icon;

//             return (
//               <React.Fragment key={`${message.text}-${index}`}>
//                 {index > 0 && (
//                   <span
//                     className="hidden h-3 w-px shrink-0 sm:block"
//                     style={{ backgroundColor: borderColor }}
//                   />
//                 )}

//                 <motion.div
//                   whileHover={{ y: -1 }}
//                   className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[10px] font-medium sm:text-[11px]"
//                 >
//                   <Icon
//                     size={13}
//                     strokeWidth={2}
//                     style={{ color: primaryColor }}
//                     className="shrink-0"
//                   />

//                   <span>{message.text}</span>
//                 </motion.div>
//               </React.Fragment>
//             );
//           })}
//         </div>

//         {/* --------------------------------
//             RIGHT: QUICK NAVIGATION
//         -------------------------------- */}

//         <div
//           className="flex shrink-0 items-center gap-2 border-l pl-2 sm:gap-3 sm:pl-4 lg:gap-5"
//           style={{ borderColor }}
//         >
//           {navigationLinks.map((link, index) => {
//             const Icon = link.icon;

//             return (
//               <React.Fragment key={link.label}>
//                 <motion.button
//                   type="button"
//                   whileHover={{ y: -1 }}
//                   whileTap={{ scale: 0.96 }}
//                   onClick={() => navigate(buildPath(link.path))}
//                   aria-label={link.label}
//                   className="group flex shrink-0 items-center gap-1.5 rounded-md py-1 text-[10px] font-semibold transition-colors sm:text-[11px]"
//                   style={{ color: textColor }}
//                 >
//                   <Icon
//                     size={14}
//                     strokeWidth={1.9}
//                     style={{ color: primaryColor }}
//                   />

//                   <span className="hidden md:inline">{link.label}</span>

//                   <ChevronRight
//                     size={11}
//                     className="hidden transition-transform group-hover:translate-x-0.5 md:block"
//                   />
//                 </motion.button>

//                 {index === 0 && (
//                   <span
//                     className="h-3 w-px"
//                     style={{ backgroundColor: borderColor }}
//                   />
//                 )}
//               </React.Fragment>
//             );
//           })}
//         </div>
//       </div>
//     </motion.div>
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
  // THEME
  // -----------------------------------------

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    themeColors?.primary ||
    "#63854a";

  const backgroundColor = themeColors?.topBarBg || "#f4f8ee";

  const textColor = themeColors?.topBarText || "#52634d";

  const borderColor = themeColors?.borderColor || "#cccc";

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
  // PROMOTIONS
  // -----------------------------------------

  const messages = useMemo(() => {
    const customMessages = Shop?.topBarMessages || [];

    const defaults = [
      {
        icon: Truck,
        text: freeDeliveryEnabled
          ? `Free delivery above ₹${formatPrice(deliveryThreshold)}`
          : "Reliable delivery to your doorstep",
      },
      {
        icon: Leaf,
        text: customMessages[1] || "Quality products, every day",
      },
      {
        icon: Percent,
        text: customMessages[2] || "Best offers & exclusive discounts",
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
        fixed
        inset-x-0
        top-0
        z-[100]
        w-full
        border-b
        shadow-[0_2px_12px_rgba(30,60,20,0.04)]
      "
      style={{
        backgroundColor,
        borderColor,
        color: textColor,
      }}
    >
      {/* Thin brand accent */}
      <div
        className="h-[2px] w-full"
        style={{
          background: `linear-gradient(90deg, ${primaryColor}, #b4d77c, ${primaryColor})`,
        }}
      />

      <div
        className="
          mx-auto
          flex
          min-h-[38px]
          max-w-[1600px]
          items-center
          justify-between
          gap-3
          px-3
          sm:min-h-[42px]
          sm:px-5
          lg:px-8
        "
      >
        {/* LEFT: PROMOTIONAL MESSAGES */}
        <div
          className="
            flex
            min-w-0
            flex-1
            items-center
            gap-3
            overflow-x-auto
            py-1
            sm:gap-4
            lg:gap-6
          "
          style={{
            scrollbarWidth: "none",
          }}
        >
          {messages.map((message, index) => {
            const Icon = message.icon;

            return (
              <React.Fragment key={`${message.text}-${index}`}>
                {index > 0 && (
                  <span
                    className="
                      hidden
                      h-4
                      w-px
                      shrink-0
                      sm:block
                    "
                    style={{
                      backgroundColor: borderColor,
                    }}
                  />
                )}

                <motion.div
                  whileHover={{ y: -1 }}
                  className="
                    flex
                    shrink-0
                    items-center
                    gap-2
                    whitespace-nowrap
                    text-[10px]
                    font-semibold
                    sm:text-[11px]
                  "
                >
                  <span
                    className="
                      flex
                      h-6
                      w-6
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                    "
                    style={{
                      backgroundColor: `${primaryColor}15`,
                    }}
                  >
                    <Icon
                      size={13}
                      strokeWidth={2}
                      style={{
                        color: primaryColor,
                      }}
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
            flex
            shrink-0
            items-center
            gap-1
            border-l
            pl-2
            sm:gap-2
            sm:pl-4
            lg:gap-4
          "
          style={{
            borderColor,
          }}
        >
          {navigationLinks.map((link, index) => {
            const Icon = link.icon;

            return (
              <React.Fragment key={link.label}>
                {index > 0 && (
                  <span
                    className="
                      hidden
                      h-4
                      w-px
                      sm:block
                    "
                    style={{
                      backgroundColor: borderColor,
                    }}
                  />
                )}

                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => navigate(buildPath(link.path))}
                  aria-label={link.label}
                  className="
                    group
                    inline-flex
                    shrink-0
                    items-center
                    gap-1.5
                    rounded-full
                    px-2
                    py-1.5
                    text-[10px]
                    font-bold
                    transition-colors
                    sm:px-2.5
                    sm:text-[11px]
                  "
                  style={{
                    color: textColor,
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.backgroundColor = `${primaryColor}12`;
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <Icon
                    size={14}
                    strokeWidth={2}
                    style={{
                      color: primaryColor,
                    }}
                  />

                  <span className="hidden md:inline">{link.label}</span>

                  <ChevronRight
                    size={11}
                    className="
                      hidden
                      transition-transform
                      group-hover:translate-x-0.5
                      md:block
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
