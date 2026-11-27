// import React, { useContext, useEffect, useMemo, useRef, useState } from "react";

// import { NavLink, useLocation } from "react-router-dom";

// import {
//   Home,
//   Store,
//   Search,
//   Grid2X2,
//   BadgePercent,
//   Heart,
//   UserRound,
//   ShoppingBag,
//   ChevronRight,
// } from "lucide-react";

// import { BiCategoryAlt } from "react-icons/bi";
// import { motion } from "framer-motion";

// import NProgress from "nprogress";
// import "nprogress/nprogress.css";

// import { AppContext } from "../../../../../../../Context/Global_Context";

// const BottomNavbar = ({
//   shopUsername,
//   customDomain,
//   isCustomDomainEnabled,
//   mobileNavbarStyle,
//   themeColors,
//   coreTheme,
// }) => {
//   const { totalItems = 0, count = 0, setPageLoading } = useContext(AppContext);

//   const location = useLocation();

//   const navScrollRef = useRef(null);
//   const itemRefs = useRef({});
//   const lastScrollY = useRef(0);
//   const cartCountRef = useRef(totalItems);

//   const [showNavbar, setShowNavbar] = useState(true);
//   const [forceShowNavbar, setForceShowNavbar] = useState(false);
//   const [cartBounce, setCartBounce] = useState(false);

//   const isCustomDomainActive = Boolean(customDomain) && isCustomDomainEnabled;

//   const cleanBasePath = isCustomDomainActive
//     ? ""
//     : shopUsername
//       ? `/${shopUsername}`
//       : "";

//   const buildPath = (path) => {
//     if (!path) return cleanBasePath || "/";
//     return `${cleanBasePath}${path}`;
//   };

//   // ------------------------------------------------
//   // Theme
//   // ------------------------------------------------

//   const backgroundColor =
//     mobileNavbarStyle?.backgroundColor || themeColors?.navbarBg || "#ffffff";

//   const activeColor =
//     mobileNavbarStyle?.iconColor ||
//     themeColors?.primary ||
//     coreTheme?.primary ||
//     "#63854a";

//   const normalColor =
//     mobileNavbarStyle?.color || themeColors?.text || "#1B3325";

//   const borderColor = themeColors?.borderColor || "#e5e7eb";

//   // ------------------------------------------------
//   // Navigation Items
//   // ------------------------------------------------

//   const navItems = useMemo(
//     () => [
//       {
//         label: "Home",
//         to: buildPath(""),
//         icon: Home,
//         end: true,
//       },
//       {
//         label: "Shop",
//         to: buildPath("/products"),
//         icon: Store,
//       },
//       {
//         label: "Categories",
//         to: buildPath("/categories"),
//         icon: Grid2X2,
//       },
//       {
//         label: "Offers",
//         to: buildPath("/top-picks"),
//         icon: BadgePercent,
//         highlight: true,
//       },
//       {
//         label: "Search",
//         to: buildPath("/search"),
//         icon: Search,
//       },
//       {
//         label: "Wishlist",
//         to: buildPath("/view-wishlist"),
//         icon: Heart,
//         badge: count,
//       },
//       // {
//       //   label: "Account",
//       //   to: buildPath("/my-account/profile"),
//       //   icon: UserRound,
//       // },
//       {
//         label: "Cart",
//         to: buildPath("/view-cart"),
//         icon: ShoppingBag,
//         badge: totalItems,
//         cart: true,
//       },
//     ],
//     [cleanBasePath, count, totalItems],
//   );

//   // ------------------------------------------------
//   // Active navigation item
//   // ------------------------------------------------

//   const isItemActive = (item) => {
//     if (item.end) {
//       return (
//         location.pathname === item.to || location.pathname === `${item.to}/`
//       );
//     }

//     return (
//       location.pathname === item.to ||
//       location.pathname.startsWith(`${item.to}/`)
//     );
//   };

//   // ------------------------------------------------
//   // Automatically scroll active item into view
//   // ------------------------------------------------

//   useEffect(() => {
//     const activeItem = navItems.find(isItemActive);

//     if (!activeItem) return;

//     const element = itemRefs.current[activeItem.label];

//     if (element) {
//       element.scrollIntoView({
//         behavior: "smooth",
//         block: "nearest",
//         inline: "center",
//       });
//     }
//   }, [location.pathname, navItems]);

//   // ------------------------------------------------
//   // Cart animation + temporarily show navbar
//   // ------------------------------------------------

//   useEffect(() => {
//     if (totalItems > cartCountRef.current) {
//       setCartBounce(true);
//       setShowNavbar(true);
//       setForceShowNavbar(true);

//       const timer = setTimeout(() => {
//         setCartBounce(false);
//       }, 600);

//       const visibilityTimer = setTimeout(() => {
//         setForceShowNavbar(false);
//       }, 3000);

//       cartCountRef.current = totalItems;

//       return () => {
//         clearTimeout(timer);
//         clearTimeout(visibilityTimer);
//       };
//     }

//     cartCountRef.current = totalItems;
//   }, [totalItems]);

//   // ------------------------------------------------
//   // Hide on scroll down / show on scroll up
//   // ------------------------------------------------

//   useEffect(() => {
//     let previousY = window.scrollY;
//     let ticking = false;

//     const handleScroll = () => {
//       if (ticking) return;

//       ticking = true;

//       window.requestAnimationFrame(() => {
//         const currentY = window.scrollY;
//         const difference = currentY - previousY;

//         if (!forceShowNavbar) {
//           if (currentY < 60) {
//             setShowNavbar(true);
//           } else if (difference > 12) {
//             setShowNavbar(false);
//           } else if (difference < -10) {
//             setShowNavbar(true);
//           }
//         } else {
//           setShowNavbar(true);
//         }

//         previousY = currentY;
//         ticking = false;
//       });
//     };

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, [forceShowNavbar]);

//   // ------------------------------------------------
//   // Navigation click
//   // ------------------------------------------------

//   const handleNavigation = (item) => {
//     if (location.pathname !== item.to) {
//       NProgress.start();
//       setPageLoading?.(true);
//     }
//   };

//   // ------------------------------------------------
//   // UI
//   // ------------------------------------------------

//   return (
//     <motion.div
//       initial={{ y: 100, opacity: 0 }}
//       animate={{
//         y: showNavbar ? 0 : 110,
//         opacity: showNavbar ? 1 : 0,
//       }}
//       transition={{
//         type: "spring",
//         stiffness: 320,
//         damping: 32,
//         mass: 0.8,
//       }}
//       className="fixed bottom-0 left-0 right-0 z-[899] w-full"
//       style={{
//         pointerEvents: showNavbar ? "auto" : "none",
//       }}
//     >
//       <div
//         className="mx-auto w-full border-t backdrop-blur-2xl"
//         style={{
//           backgroundColor,
//           borderColor,
//           boxShadow: "0 -8px 30px rgba(0,0,0,0.09)",
//         }}
//       >
//         {/* Navigation Scroll Area */}
//         <div
//           ref={navScrollRef}
//           className="hide-scrollbar flex w-full items-center gap-1 overflow-x-auto overscroll-x-contain px-2 pt-2 pb-1.5"
//           style={{
//             scrollbarWidth: "none",
//             WebkitOverflowScrolling: "touch",
//             scrollSnapType: "x mandatory",
//             touchAction: "pan-x",
//           }}
//         >
//           {navItems.map((item) => {
//             const Icon = item.icon;

//             return (
//               <NavLink
//                 key={item.label}
//                 to={item.to}
//                 end={item.end}
//                 ref={(element) => {
//                   itemRefs.current[item.label] = element;
//                 }}
//                 onClick={() => handleNavigation(item)}
//                 aria-label={item.label}
//                 className="relative flex min-w-[72px] shrink-0 flex-col items-center justify-center rounded-2xl px-2 py-2 outline-none transition-colors duration-200 sm:min-w-[82px]"
//                 style={{
//                   scrollSnapAlign: "center",
//                   WebkitTapHighlightColor: "transparent",
//                 }}
//               >
//                 {({ isActive }) => (
//                   <>
//                     {/* Active background */}
//                     {isActive && (
//                       <motion.div
//                         layoutId="mobile-nav-active-bg"
//                         transition={{
//                           type: "spring",
//                           stiffness: 380,
//                           damping: 30,
//                         }}
//                         className="absolute inset-0 rounded-2xl"
//                         style={{
//                           backgroundColor: `${activeColor}16`,
//                         }}
//                       />
//                     )}

//                     {/* Icon */}
//                     <motion.div
//                       animate={
//                         isActive
//                           ? {
//                               y: -2,
//                               scale: 1.08,
//                             }
//                           : {
//                               y: 0,
//                               scale: 1,
//                             }
//                       }
//                       transition={{
//                         type: "spring",
//                         stiffness: 350,
//                         damping: 22,
//                       }}
//                       className="relative z-10 flex h-7 items-center justify-center"
//                     >
//                       <Icon
//                         size={21}
//                         strokeWidth={isActive ? 2.6 : 1.9}
//                         style={{
//                           color: isActive ? activeColor : normalColor,
//                         }}
//                         className="transition-colors duration-200"
//                       />

//                       {/* Wishlist / Cart badge */}
//                       {item.badge > 0 && (
//                         <motion.span
//                           key={item.badge}
//                           initial={{
//                             scale: 0.5,
//                             opacity: 0,
//                           }}
//                           animate={{
//                             scale: item.cart && cartBounce ? [1, 1.25, 1] : 1,
//                             opacity: 1,
//                           }}
//                           transition={{
//                             duration: 0.35,
//                           }}
//                           className="absolute -right-3 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full border-2 border-white bg-gradient-to-r from-orange-500 to-red-500 px-1 text-[9px] font-extrabold text-white shadow-sm"
//                         >
//                           {item.badge > 99 ? "99+" : item.badge}
//                         </motion.span>
//                       )}

//                       {/* Offer indicator */}
//                       {item.highlight && (
//                         <span className="absolute -right-2.5 -top-1 h-2 w-2 rounded-full bg-orange-500 ring-2 ring-white" />
//                       )}
//                     </motion.div>

//                     {/* Label */}
//                     <motion.span
//                       animate={{
//                         opacity: isActive ? 1 : 0.75,
//                         y: isActive ? 0 : 1,
//                       }}
//                       className="relative z-10 mt-1 whitespace-nowrap text-[10px] font-semibold sm:text-[11px]"
//                       style={{
//                         color: isActive ? activeColor : normalColor,
//                       }}
//                     >
//                       {item.label}
//                     </motion.span>

//                     {/* Active indicator */}
//                     {isActive && (
//                       <motion.span
//                         layoutId="mobile-nav-indicator"
//                         className="absolute bottom-0 h-[3px] w-5 rounded-full"
//                         style={{
//                           backgroundColor: activeColor,
//                         }}
//                       />
//                     )}
//                   </>
//                 )}
//               </NavLink>
//             );
//           })}
//         </div>

//         {/* Bottom safe area */}
//         <div
//           className="w-full"
//           style={{
//             height: "env(safe-area-inset-bottom, 0px)",
//           }}
//         />
//       </div>
//     </motion.div>
//   );
// };

// export default BottomNavbar;

import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Home,
  Store,
  Search,
  Grid2X2,
  BadgePercent,
  Heart,
  ShoppingBag,
} from "lucide-react";
import { motion } from "framer-motion";
import NProgress from "nprogress";
import "nprogress/nprogress.css";

import { AppContext } from "../../../../../../../Context/Global_Context";
import { useFashionTheme } from "../../FashionTheme";

/**
 * Women's fashion bottom navigation.
 * Existing route paths and AppContext cart/wishlist data are preserved.
 * Theme colors are controlled centrally in FashionTheme.jsx.
 */
const BottomNavbar = ({
  shopUsername,
  customDomain,
  isCustomDomainEnabled,
  mobileNavbarStyle,
  themeColors,
  coreTheme,
}) => {
  const { totalItems = 0, count = 0, setPageLoading } = useContext(AppContext);
  const location = useLocation();
  const theme = useFashionTheme();

  const itemRefs = useRef({});
  const cartCountRef = useRef(totalItems);
  const rafRef = useRef(null);
  const cartTimerRef = useRef(null);
  const visibilityTimerRef = useRef(null);

  const [showNavbar, setShowNavbar] = useState(true);
  const [forceShowNavbar, setForceShowNavbar] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);

  const isCustomDomainActive =
    Boolean(customDomain) && Boolean(isCustomDomainEnabled);
  const cleanBasePath = isCustomDomainActive
    ? ""
    : shopUsername
      ? `/${shopUsername}`
      : "";

  const buildPath = (path = "") => {
    if (!path) return cleanBasePath || "/";
    return `${cleanBasePath}${path.startsWith("/") ? path : `/${path}`}`;
  };

  // Global fashion theme is the source of truth.
  // Legacy props remain as fallbacks for stores not wrapped in FashionThemeProvider.
  const primaryColor =
    theme?.primary ||
    mobileNavbarStyle?.iconColor ||
    themeColors?.primary ||
    coreTheme?.primary ||
    "#B84C68";

  const backgroundColor =
    theme?.surface ||
    mobileNavbarStyle?.backgroundColor ||
    themeColors?.navbarBg ||
    "#FFFFFF";

  const normalColor =
    theme?.textMuted ||
    mobileNavbarStyle?.color ||
    themeColors?.text ||
    "#8A6D78";

  const borderColor = theme?.border || themeColors?.borderColor || "#F2DCE3";
  const activeBackground = theme?.activeBackground || "#FCE7EC";
  const badgeColor = theme?.badge || "#C93652";
  const badgeTextColor = theme?.badgeText || "#FFFFFF";
  const navbarShadow = theme?.navbarShadow || "0 -8px 30px rgba(91,36,55,.12)";

  const navItems = useMemo(
    () => [
      { label: "Home", to: buildPath(""), icon: Home, end: true },
      { label: "Shop", to: buildPath("/products"), icon: Store },
      { label: "Categories", to: buildPath("/categories"), icon: Grid2X2 },
      {
        label: "New In",
        to: buildPath("/top-picks"),
        icon: BadgePercent,
        highlight: true,
      },
      { label: "Search", to: buildPath("/search"), icon: Search },
      {
        label: "Wishlist",
        to: buildPath("/view-wishlist"),
        icon: Heart,
        badge: count,
      },
      {
        label: "Cart",
        to: buildPath("/view-cart"),
        icon: ShoppingBag,
        badge: totalItems,
        cart: true,
      },
    ],
    [cleanBasePath, count, totalItems],
  );

  const isItemActive = (item) => {
    if (item.end) {
      return (
        location.pathname === item.to || location.pathname === `${item.to}/`
      );
    }

    return (
      location.pathname === item.to ||
      location.pathname.startsWith(`${item.to}/`)
    );
  };

  // Keep the active item visible in the horizontally scrollable bar.
  useEffect(() => {
    const activeItem = navItems.find(isItemActive);
    const element = activeItem && itemRefs.current[activeItem.label];

    element?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [location.pathname, navItems]);

  // Animate cart additions and briefly keep the navbar visible.
  useEffect(() => {
    if (totalItems > cartCountRef.current) {
      setCartBounce(true);
      setShowNavbar(true);
      setForceShowNavbar(true);

      window.clearTimeout(cartTimerRef.current);
      window.clearTimeout(visibilityTimerRef.current);

      cartTimerRef.current = window.setTimeout(() => {
        setCartBounce(false);
      }, 650);

      visibilityTimerRef.current = window.setTimeout(() => {
        setForceShowNavbar(false);
      }, 2800);
    }

    cartCountRef.current = totalItems;

    return () => {
      window.clearTimeout(cartTimerRef.current);
      window.clearTimeout(visibilityTimerRef.current);
    };
  }, [totalItems]);

  // Hide while scrolling down; reveal while scrolling up.
  useEffect(() => {
    let previousY = window.scrollY;

    const handleScroll = () => {
      if (rafRef.current !== null) return;

      rafRef.current = window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - previousY;

        if (forceShowNavbar) {
          setShowNavbar(true);
        } else if (currentY < 60 || delta < -10) {
          setShowNavbar(true);
        } else if (delta > 12) {
          setShowNavbar(false);
        }

        previousY = currentY;
        rafRef.current = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [forceShowNavbar]);

  const handleNavigation = (item) => {
    if (location.pathname !== item.to) {
      NProgress.start();
      setPageLoading?.(true);
    }
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{
        y: showNavbar ? 0 : 115,
        opacity: showNavbar ? 1 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 320,
        damping: 32,
        mass: 0.8,
      }}
      className="fixed inset-x-0 bottom-0 z-[899] w-full"
      style={{ pointerEvents: showNavbar ? "auto" : "none" }}
    >
      <div
        className="mx-auto w-full border-t backdrop-blur-2xl"
        style={{
          backgroundColor,
          borderColor,
          boxShadow: navbarShadow,
          backdropFilter: theme?.navbarBlur || "blur(18px)",
        }}
      >
        <nav
          aria-label="Mobile storefront navigation"
          className="hide-scrollbar flex w-full items-center gap-1 overflow-x-auto overscroll-x-contain px-2 pt-2 pb-1.5"
          style={{
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch",
            scrollSnapType: "x mandatory",
            touchAction: "pan-x",
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                ref={(element) => {
                  itemRefs.current[item.label] = element;
                }}
                onClick={() => handleNavigation(item)}
                aria-label={item.label}
                className="
                  relative flex min-w-[68px] shrink-0 flex-col
                  items-center justify-center rounded-2xl
                  px-2 py-2 outline-none
                  transition-colors duration-200
                  focus-visible:ring-2 focus-visible:ring-offset-2
                  sm:min-w-[78px]
                "
                style={{
                  scrollSnapAlign: "center",
                  WebkitTapHighlightColor: "transparent",
                  "--tw-ring-color": primaryColor,
                }}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="women-fashion-bottom-nav-active"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-2xl"
                        style={{ backgroundColor: activeBackground }}
                      />
                    )}

                    <motion.span
                      animate={
                        isActive ? { y: -2, scale: 1.08 } : { y: 0, scale: 1 }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 22,
                      }}
                      className="relative z-10 flex h-7 items-center justify-center"
                    >
                      <Icon
                        size={21}
                        strokeWidth={isActive ? 2.5 : 1.85}
                        style={{ color: isActive ? primaryColor : normalColor }}
                      />

                      {Number(item.badge) > 0 && (
                        <motion.span
                          key={item.badge}
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{
                            scale: item.cart && cartBounce ? [1, 1.25, 1] : 1,
                            opacity: 1,
                          }}
                          transition={{ duration: 0.35 }}
                          className="absolute -right-3 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full border-2 px-1 text-[9px] font-extrabold shadow-sm"
                          style={{
                            backgroundColor: badgeColor,
                            borderColor: backgroundColor,
                            color: badgeTextColor,
                          }}
                        >
                          {item.badge > 99 ? "99+" : item.badge}
                        </motion.span>
                      )}

                      {item.highlight && (
                        <span
                          className="absolute -right-2.5 -top-1 h-2 w-2 rounded-full ring-2"
                          style={{
                            backgroundColor: primaryColor,
                            "--tw-ring-color": backgroundColor,
                          }}
                        />
                      )}
                    </motion.span>

                    <motion.span
                      animate={{
                        opacity: isActive ? 1 : 0.78,
                        y: isActive ? 0 : 1,
                      }}
                      className="relative z-10 mt-1 whitespace-nowrap text-[10px] font-semibold sm:text-[11px]"
                      style={{ color: isActive ? primaryColor : normalColor }}
                    >
                      {item.label}
                    </motion.span>

                    {isActive && (
                      <motion.span
                        layoutId="women-fashion-bottom-nav-indicator"
                        className="absolute bottom-0 h-[3px] w-5 rounded-full"
                        style={{
                          backgroundColor:
                            theme?.activeIndicator || primaryColor,
                        }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div
          className="w-full"
          style={{ height: "env(safe-area-inset-bottom, 0px)" }}
        />
      </div>
    </motion.div>
  );
};

export default BottomNavbar;
