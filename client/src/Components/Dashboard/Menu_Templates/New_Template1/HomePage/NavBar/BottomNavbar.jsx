import React, { useContext, useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { Home, Grid2x2, BadgePercent, User, CarTaxiFrontIcon, ShoppingBag, Store, } from "lucide-react";
import { MdAccountTree } from "react-icons/md";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { BiCategory, BiCategoryAlt, BiSolidCategory, BiSolidCategoryAlt } from "react-icons/bi";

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
    label: "Categories",
    to: `${cleanBasePath}/categories`,
    icon:BiCategoryAlt,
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
   <div className="relative">
  <Icon
    size={24}
    strokeWidth={2.1}
    className={
      isActive
        ? `${mobileNavbarStyle?.iconColor}`
        : `${mobileNavbarStyle?.color}`
    }
  />

  {item.label === "Cart" && totalItems > 0 && (
    <span
      key={totalItems}
      className={`
        absolute
        -top-2.5
        -right-3
        w-[20px]
        h-[20px]
      
        flex
        items-center
        justify-center
        rounded-full
        text-[10px]
        font-bold
        text-white
        border-2
        border-white
        shadow-lg
        bg-gradient-to-r
        from-orange-500
        to-red-500
        ${cartBounce ? "cart-pop" : ""}
      `}
    >
      {totalItems > 99 ? "99+" : totalItems}
    </span>
  )}
</div>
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
