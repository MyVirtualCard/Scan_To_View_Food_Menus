import React, { useContext, useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { Home, Grid2x2, BadgePercent, User, CarTaxiFrontIcon, ShoppingBag, Store, } from "lucide-react";
import { MdAccountTree } from "react-icons/md";
import { AppContext } from "../../../../../../../Context/Global_Context";

const BottomNavbar = ({
  shopUsername,
  customDomain,
  isCustomDomainEnabled,
  mobileNavbarStyle,
  themeColors,
  coreTheme,
}) => {
  let{totalItems}=useContext(AppContext)
  const isCustomDomainActive = Boolean(customDomain) && isCustomDomainEnabled;

  const basePath = isCustomDomainActive ? "/" : `/${shopUsername}`;
  const cleanBasePath = basePath === "/" ? "" : basePath;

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
      label: "My Account",
      to: `${cleanBasePath}/my-account/profile`,
      icon: User,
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
//   const updateNavbar = () => {
//     const currentY = window.scrollY;

//     // Always show near top
//     if (currentY < 20) {
//       setShowNavbar(true);
//     } else {
//       const diff = currentY - lastScrollY.current;

//       // Ignore tiny scroll movements
//       if (Math.abs(diff) > 12) {
//         if (diff > 0) {
//           setShowNavbar(false);
//         } else {
//           setShowNavbar(true);
//         }

//         lastScrollY.current = currentY;
//       }
//     }

//     ticking.current = false;
//   };

//   const handleScroll = () => {
//     if (!ticking.current) {
//       window.requestAnimationFrame(updateNavbar);
//       ticking.current = true;
//     }
//   };

//   window.addEventListener("scroll", handleScroll, {
//     passive: true,
//   });

//   return () => {
//     window.removeEventListener("scroll", handleScroll);
//   };
// }, []);


useEffect(() => {
  let lastY = window.scrollY;

  const onScroll = () => {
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

  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    window.removeEventListener("scroll", onScroll);
  };
}, []);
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
      <div className="rounded-none bg-white/95 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.14)] px-2 z-[899]  py-2"   style={{
    background: `${mobileNavbarStyle?.backgroundColor || "#ffffff"}`,
    // color:`${mobileNavbarStyle?.color || '#000'}`
  }}>
        <div className="grid grid-cols-4 items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center rounded-sm relative py-1 transition-all duration-200 ${
                    isActive ? "shadow-sm" : ""
                  }`
                }
                style={({ isActive }) =>
                  isActive
                    ? {
              backgroundColor: hexToRGBA(themeColors?.background, 0.2) || "#d3ffea",
                        color: mobileNavbarStyle?.iconColor || "#13814c",
                      }
                    : {
                        color: mobileNavbarStyle?.color || "#2f3b35",
                      }
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={24}
                      strokeWidth={2.1}
                      className={  isActive ?  `${mobileNavbarStyle?.iconColor}` : `${ mobileNavbarStyle?.color} || "text-[#4b5563]"`}
                    />
                    <span
                      className={`mt-1 text-[12px] leading-none  ${
                        isActive ?  `${mobileNavbarStyle?.iconColor}` : `${ mobileNavbarStyle?.color} || "text-[#4b5563]"`
                      }`}
                    >
                      {item.label}
                    </span>
            
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BottomNavbar;
