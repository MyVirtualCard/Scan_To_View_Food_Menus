import React, { useContext, useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  Grid2x2,
  BadgePercent,
  User,
  CarTaxiFrontIcon,
  ShoppingBag,
  Store,
  Search,
} from "lucide-react";
import { MdAccountTree } from "react-icons/md";
import { AppContext } from "../../../../../../../Context/Global_Context";
import {
  BiCategory,
  BiCategoryAlt,
  BiSolidCategory,
  BiSolidCategoryAlt,
} from "react-icons/bi";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { motion } from "framer-motion";
import FloatingSearch from "../../FloatingSearch";
const BottomNavbar = ({
  shopUsername,
  customDomain,
  isCustomDomainEnabled,
  mobileNavbarStyle,
  themeColors,
  coreTheme,
}) => {
  let navigate = useNavigate();
  let { totalItems,setPageLoading } = useContext(AppContext);
  const isCustomDomainActive = Boolean(customDomain) && isCustomDomainEnabled;

  const basePath = isCustomDomainActive ? "/" : `/${shopUsername}`;
  const cleanBasePath = isCustomDomainActive ? "" : `/${shopUsername}`;
  const [cartBounce, setCartBounce] = useState(false);
  const prevCount = useRef(totalItems);

  useEffect(() => {
    if (totalItems > prevCount.current) {
      setCartBounce(true);

      const timer = setTimeout(() => {
        setCartBounce(false);
      }, 500);

      prevCount.current = totalItems;

      return () => clearTimeout(timer);
    }

    prevCount.current = totalItems;
  }, [totalItems]);
  const navItems = [
    {
      label: "Home",
      to: cleanBasePath || "/",
      icon: Home,
      end: true,
    },
    {
      label: "Shop",
      to: `${cleanBasePath}/products`,
      icon: Store,
    },
    {
      label: "Search",
      to: `${cleanBasePath}/search`,
      icon: Search,
    },
    {
      label: "Categories",
      to: `${cleanBasePath}/categories`,
      icon: BiCategoryAlt,
    },
    {
      label: "Cart",
      to: `${cleanBasePath}/view-cart`,
      icon: ShoppingBag,
    },
  ];

  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollY = useRef(0);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const currentScrollY = window.scrollY;

  //     // Always show when at top
  //     if (currentScrollY <= 10) {
  //       setShowNavbar(true);
  //     }
  //     // Hide when scrolling down
  //     else if (currentScrollY > lastScrollY.current) {
  //       setShowNavbar(false);
  //     }
  //     // Show when scrolling up
  //     else {
  //       setShowNavbar(true);
  //     }

  //     lastScrollY.current = currentScrollY;
  //   };

  //   window.addEventListener("scroll", handleScroll, { passive: true });

  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);
  const hexToRGBA = (hex, alpha = 0.5) => {
    if (!hex) return `rgba(0,0,0,${alpha})`;

    const clean = hex.replace("#", "");
    const bigint = parseInt(clean, 16);

    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;

    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };
  const ticking = useRef(false);

  // useEffect(() => {
  //   let lastY = window.scrollY;

  //   const onScroll = () => {
  //     const currentY = window.scrollY;

  //     if (currentY < 50) {
  //       setShowNavbar(true);
  //       lastY = currentY;
  //       return;
  //     }

  //     if (currentY > lastY + 20) {
  //       setShowNavbar(false);
  //     }

  //     if (currentY < lastY - 20) {
  //       setShowNavbar(true);
  //     }

  //     lastY = currentY;
  //   };

  //   window.addEventListener("scroll", onScroll, { passive: true });

  //   return () => {
  //     window.removeEventListener("scroll", onScroll);
  //   };
  // }, []);
  const prevCartCount = useRef(totalItems);

  useEffect(() => {
    if (totalItems > prevCartCount.current) {
      // Show navbar immediately
      setShowNavbar(true);

      // Optional: keep visible for 3 seconds
      const timer = setTimeout(() => {
        // do nothing here
        // scroll behavior will take over again
      }, 3000);

      prevCartCount.current = totalItems;

      return () => clearTimeout(timer);
    }

    prevCartCount.current = totalItems;
  }, [totalItems]);
  const [forceShowNavbar, setForceShowNavbar] = useState(false);

  useEffect(() => {
    if (totalItems > prevCartCount.current) {
      setShowNavbar(true);
      setForceShowNavbar(true);

      const timer = setTimeout(() => {
        setForceShowNavbar(false);
      }, 3000);

      prevCartCount.current = totalItems;

      return () => clearTimeout(timer);
    }

    prevCartCount.current = totalItems;
  }, [totalItems]);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      if (forceShowNavbar) return;

      const currentY = window.scrollY;

      if (currentY < 50) {
        setShowNavbar(true);
        lastY = currentY;
        return;
      }

      if (currentY > lastY + 20) {
        setShowNavbar(false);
      }

      if (currentY < lastY - 20) {
        setShowNavbar(true);
      }

      lastY = currentY;
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [forceShowNavbar]);
  return (
    <div
      className={`
    fixed bottom-0 left-0 right-0
    z-[899]
    transform-gpu
    will-change-transform
    transition-transform duration-300 ease-out
    ${showNavbar ? "translate-y-0" : "translate-y-full"}
  `}
    >
      <div
        className="rounded-t-4xl bg-white/95 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.14)] px-2 z-[899]  py-2"
        style={{
          background: `${mobileNavbarStyle?.backgroundColor || "#ffffff"}`,
        }}
      >
        <div className="grid grid-cols-5 items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => {
                  NProgress.start();
                  setPageLoading(true)
                }}
                className="
relative
flex
flex-col
items-center
justify-center

py-1.5

rounded-xl

transition-all
duration-300
"
              >
                {({ isActive }) => (
                  <>
                    {/* ACTIVE BACKGROUND */}

                    {isActive && (
                      <motion.div
                        layoutId="active-tab"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                        style={{
                          backgroundColor: hexToRGBA(
                            themeColors?.background,
                            0.18,
                          ),
                        }}
                        className="
absolute
inset-0

rounded-xl
"
                      />
                    )}

                    {/* ICON */}

                    <motion.div
                      animate={
                        isActive
                          ? {
                              y: -5,
                              scale: 1.12,
                            }
                          : {
                              y: 0,
                              scale: 1,
                            }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 300,
                      }}
                      className="
relative
z-10
"
                    >
                      <Icon
                        size={24}
                        strokeWidth={isActive ? 2.8 : 2}
                        style={{
                          color: isActive
                            ? mobileNavbarStyle?.iconColor || "#35A853"
                            : mobileNavbarStyle?.color || "#555",
                        }}
                      />

                      {/* CART BADGE */}

                      {item.label === "Cart" && totalItems > 0 && (
                        <motion.span
                          key={totalItems}
                          initial={{
                            scale: 0,
                          }}
                          animate={{
                            scale: 1,
                          }}
                          className="
absolute

-top-3
-right-3


min-w-[20px]
h-[20px]


px-1


rounded-full


bg-gradient-to-r
from-orange-500
to-red-500


text-white

text-[10px]

font-bold


flex
items-center
justify-center


border-2
border-white

shadow-lg
"
                        >
                          {totalItems > 99 ? "99+" : totalItems}
                        </motion.span>
                      )}
                    </motion.div>

                    {/* LABEL */}

                    <motion.span
                      animate={
                        isActive
                          ? {
                              opacity: 1,
                              y: 0,
                            }
                          : {
                              opacity: 0.75,
                              y: 2,
                            }
                      }
                      className="
relative

z-10

mt-1

text-[11px]

font-semibold
"
                      style={{
                        color: isActive
                          ? mobileNavbarStyle?.iconColor || "#35A853"
                          : mobileNavbarStyle?.color || "#555",
                      }}
                    >
                      {item.label}
                    </motion.span>

                    {/* ACTIVE DOT */}

                    {isActive && (
                      <motion.div
                        layoutId="active-dot"
                        className="
absolute

-bottom-1


w-1.5
h-1.5


rounded-full
"
                        style={{
                          backgroundColor:
                            mobileNavbarStyle?.iconColor || "#35A853",
                        }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* <div className="">
                <FloatingSearch
                  mobileNavbarStyle={mobileNavbarStyle}
                  onClick={() => navigate(`/${shopUsername}/search`)}
                />
              </div> */}
    </div>
  );
};

export default BottomNavbar;
