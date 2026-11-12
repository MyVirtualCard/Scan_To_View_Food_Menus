// import React, { useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useLocation, useNavigate } from "react-router-dom";
// import { BiLeftArrow, BiRightArrow } from "react-icons/bi";

// const MobileQuickNav = ({ menuItems, paths, visible, setVisible }) => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const lastY = useRef(window.scrollY); // ✅ keep scroll position stable across renders
//   const [activeIndex, setActiveIndex] = React.useState(0);

//   // 🔹 Sync menuIndex when URL changes
//   useEffect(() => {
//     const currentPath = location.pathname.toLowerCase();
//     const foundIndex = paths.findIndex((p) => currentPath.includes(p.toLowerCase()));
//     if (foundIndex !== -1) setActiveIndex(foundIndex);
//   }, [location.pathname]);

//   // 🔹 Scroll hide/show logic (with stable ref)
//   useEffect(() => {
//     const handleScroll = () => {
//       const currentY = window.scrollY;

//       // Hide when scrolling down past threshold
//       if (currentY > lastY.current && currentY > 100) {
//         if (visible) setVisible(false);
//       }
//       // Show when scrolling up
//       else if (currentY < lastY.current - 10) {
//         if (!visible) setVisible(true);
//       }

//       // Hide at bottom
//       if (window.innerHeight + currentY >= document.body.scrollHeight - 5) {
//         if (visible) setVisible(false);
//       }

//       lastY.current = currentY;
//     };

//     // ✅ Use passive listener for better scroll performance
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [visible, setVisible]);

//   // 🔹 Navigation logic
//   const handleMenuChange = (direction) => {
//     setActiveIndex((prev) => {
//       const newIndex =
//         direction === "next"
//           ? Math.min(prev + 1, menuItems.length - 1)
//           : Math.max(prev - 1, 0);
//       navigate(`/client/${paths[newIndex]}`);
//       return newIndex;
//     });
//   };

//   return (
//     <AnimatePresence>
//       {visible && (
//         <motion.div
//           key="mobile-nav"
//           initial={{ y: 80, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           exit={{ y: 80, opacity: 0 }}
//           transition={{ type: "spring", stiffness: 200, damping: 25 }}
//           className="fixed bottom-0 left-0 z-[30]  right-0 sm:hidden max-w-[100%] mx-auto"
//         >
//           <div className="flex items-center justify-between   bg-gradient-to-r from-[#adf8c4] to-[#9de2ad]  text-black px-3 py-3 shadow-xl rounded-t-[2rem] backdrop-blur-md border-t border-white/10">
//             {/* Left Arrow */}
//             <motion.button
//               whileTap={{ scale: 0.9 }}
//               disabled={activeIndex === 0}
//               onClick={() => handleMenuChange("prev")}
//               className={`p-2 rounded-full bg-white/20 ${
//                 activeIndex === 0
//                   ? "opacity-40 cursor-not-allowed"
//                   : "hover:bg-white/30"
//               } transition`}
//             >
//               <motion.span
//                 initial={{ x: -4, opacity: 0 }}
//                 animate={{ x: 0, opacity: 1 }}
//                 transition={{ duration: 0.3 }}
//                 className="text-lg font-bold"
//               >
//                 <BiLeftArrow/>
//               </motion.span>
//             </motion.button>

//             {/* Middle Label */}
//             <motion.div
//               key={menuItems[activeIndex]}
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 10 }}
//               transition={{ duration: 0.3 }}
//               className="text-md font-semibold uppercase tracking-wide text-center"
//             >
//               <motion.span
//                 animate={{ backgroundPositionX: "100%" }}
//                 transition={{
//                   duration: 2,
//                   repeat: Infinity,
//                   ease: "linear",
//                 }}
//                 className="bg-gradient-to-r from-black via-gray-600 to-black bg-[length:200%_200%] bg-clip-text text-transparent font-semibold"
//               >
//                 {menuItems[activeIndex]}
//               </motion.span>
//             </motion.div>

//             {/* Right Arrow */}
//             <motion.button
//               whileTap={{ scale: 0.9 }}
//               disabled={activeIndex === menuItems.length - 1}
//               onClick={() => handleMenuChange("next")}
//               className={`p-2 rounded-full bg-white/20 ${
//                 activeIndex === menuItems.length - 1
//                   ? "opacity-40 cursor-not-allowed"
//                   : "hover:bg-white/30"
//               } transition`}
//             >
//               <motion.span
//                 initial={{ x: 4, opacity: 0 }}
//                 animate={{ x: 0, opacity: 1 }}
//                 transition={{ duration: 0.3 }}
//                 className="text-lg font-bold"
//               >      <BiRightArrow/>
//               </motion.span>
//             </motion.button>
//           </div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default MobileQuickNav;

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  UserRound,
  Settings,
  ChartNoAxesCombined,
  Globe,
  CreditCard,
  MessageCircle,
  Store,
  Tag,
  Truck,
  FileText,
  FolderKanban,
  Bell,
  CircleHelp,
  Menu,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const iconMap = {
  home: Home,
  dashboard: LayoutDashboard,
  overview: ChartNoAxesCombined,
  products: Package,
  product: Package,
  orders: ShoppingBag,
  order: ShoppingBag,
  customers: Users,
  customer: Users,
  users: Users,
  profile: UserRound,
  settings: Settings,
  analytics: ChartNoAxesCombined,
  reports: FileText,
  domains: Globe,
  domain: Globe,
  subscription: CreditCard,
  payments: CreditCard,
  messages: MessageCircle,
  chat: MessageCircle,
  store: Store,
  shops: Store,
  categories: FolderKanban,
  category: FolderKanban,
  offers: Tag,
  coupons: Tag,
  delivery: Truck,
  notifications: Bell,
  help: CircleHelp,
  menu: Menu,
};

const getIcon = (label, path) => {
  const key = `${label || ""} ${path || ""}`.toLowerCase();

  const match = Object.keys(iconMap).find((item) => key.includes(item));

  return match ? iconMap[match] : Store;
};

const MobileQuickNav = ({
  menuItems = [],
  paths = [],
  visible,
  setVisible,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollRef = useRef(null);
  const itemRefs = useRef([]);
  const lastY = useRef(typeof window !== "undefined" ? window.scrollY : 0);

  const [activeIndex, setActiveIndex] = useState(0);

  // Normalize navigation paths
  const getNavigationPath = useCallback((path) => {
    if (!path) return "/client";

    return path.startsWith("/") ? path : `/client/${path}`;
  }, []);

  // Find active menu based on current URL
  useEffect(() => {
    if (!paths.length) return;

    const currentPath = location.pathname.toLowerCase();

    let foundIndex = paths.findIndex((path) => {
      const normalizedPath = getNavigationPath(path).toLowerCase();

      return (
        currentPath === normalizedPath ||
        currentPath.startsWith(`${normalizedPath}/`)
      );
    });

    // Fallback for nested route matching
    if (foundIndex === -1) {
      foundIndex = paths.findIndex((path) => {
        const cleanPath = path
          .toLowerCase()
          .replace(/^\/client\/?/, "")
          .replace(/^\/+|\/+$/g, "");

        return cleanPath && currentPath.includes(cleanPath);
      });
    }

    if (foundIndex !== -1) {
      setActiveIndex(foundIndex);
    }
  }, [location.pathname, paths, getNavigationPath]);

  // Keep selected item centered in horizontal navigation
  useEffect(() => {
    const activeItem = itemRefs.current[activeIndex];

    if (activeItem) {
      activeItem.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeIndex]);

  // Hide on scroll down and show on scroll up
  useEffect(() => {
    if (!visible) {
      lastY.current = window.scrollY;
    }

    const handleScroll = () => {
      const currentY = window.scrollY;
      const scrollingDown = currentY > lastY.current + 5;
      const scrollingUp = currentY < lastY.current - 8;

      const documentHeight = document.documentElement.scrollHeight;
      const atBottom = window.innerHeight + currentY >= documentHeight - 10;

      if (atBottom) {
        setVisible(false);
      } else if (currentY < 50 || scrollingUp) {
        setVisible(true);
      } else if (scrollingDown && currentY > 100) {
        setVisible(false);
      }

      lastY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [setVisible]);

  // Navigate to selected menu
  const handleNavigate = (index) => {
    if (index < 0 || index >= menuItems.length || index >= paths.length) {
      return;
    }

    setActiveIndex(index);

    const destination = getNavigationPath(paths[index]);

    if (location.pathname !== destination) {
      navigate(destination);
    }
  };

  // Scroll navigation horizontally
  const scrollNavigation = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction * 180,
      behavior: "smooth",
    });
  };

  if (!menuItems.length || !paths.length) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          key="mobile-quick-nav"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 280,
            damping: 28,
          }}
          aria-label="Mobile quick navigation"
          className="fixed bottom-0 left-0 right-0 z-[30] sm:hidden"
        >
          {/* Navigation container */}
          <div className="relative border-t border-slate-200/80 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(15,23,42,0.09)] backdrop-blur-xl">
            {/* Top accent line */}
            <div className="absolute left-1/2 top-0 h-[2px] w-16 -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-600" />

            <div className="flex items-center gap-1 px-1.5 pt-2.5">
              {/* Previous scroll */}
              <button
                type="button"
                onClick={() => scrollNavigation(-1)}
                className="flex h-8 w-6 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 active:scale-90"
                aria-label="Scroll navigation left"
              >
                <ChevronLeft size={17} />
              </button>

              {/* Horizontal menu */}
              <div
                ref={scrollRef}
                className="mobile-quick-nav-scroll flex min-w-0 flex-1 items-center gap-1 overflow-x-auto scroll-smooth"
              >
                {menuItems.map((item, index) => {
                  const label =
                    typeof item === "string"
                      ? item
                      : item?.label || item?.name || `Menu ${index + 1}`;

                  const Icon = getIcon(label, paths[index]);
                  const isActive = activeIndex === index;

                  return (
                    <motion.button
                      key={`${paths[index]}-${index}`}
                      ref={(element) => {
                        itemRefs.current[index] = element;
                      }}
                      type="button"
                      onClick={() => handleNavigate(index)}
                      whileTap={{ scale: 0.94 }}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative flex min-w-[68px] shrink-0 flex-col items-center justify-center gap-1 rounded-xl px-2.5 py-2 transition-colors duration-200 ${
                        isActive
                          ? "text-emerald-800"
                          : "text-slate-400 hover:text-slate-700"
                      }`}
                    >
                      {/* Active animated background */}
                      {isActive && (
                        <motion.div
                          layoutId="mobile-nav-active"
                          className="absolute inset-0 rounded-xl border border-emerald-100 bg-emerald-50"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                        />
                      )}

                      {/* Icon */}
                      <motion.span
                        className="relative z-10 flex h-5 items-center justify-center"
                        animate={{
                          scale: isActive ? 1.12 : 1,
                          y: isActive ? -1 : 0,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 20,
                        }}
                      >
                        <Icon size={19} strokeWidth={isActive ? 2.6 : 1.8} />
                      </motion.span>

                      {/* Label */}
                      <span
                        className={`relative z-10 max-w-[76px] truncate text-[9px] leading-3 transition-all ${
                          isActive
                            ? "font-extrabold text-emerald-800"
                            : "font-semibold text-slate-500"
                        }`}
                      >
                        {label}
                      </span>

                      {/* Active indicator */}
                      {isActive && (
                        <motion.span
                          layoutId="mobile-nav-dot"
                          className="absolute bottom-0.5 z-10 h-0.5 w-4 rounded-full bg-emerald-600"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Next scroll */}
              <button
                type="button"
                onClick={() => scrollNavigation(1)}
                className="flex h-8 w-6 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 active:scale-90"
                aria-label="Scroll navigation right"
              >
                <ChevronRight size={17} />
              </button>
            </div>

            {/* Bottom safe spacing */}
            <div className="h-1" />
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default MobileQuickNav;
