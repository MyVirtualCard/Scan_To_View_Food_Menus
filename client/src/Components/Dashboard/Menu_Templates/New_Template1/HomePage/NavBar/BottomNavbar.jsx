import React, { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { Home, Grid2x2, BadgePercent } from "lucide-react";

const BottomNavbar = ({
  shopUsername,
  customDomain,
  isCustomDomainEnabled,
  mobileNavbarStyle,
  themeColors,
  coreTheme,
}) => {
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
      label: "Categories",
      to: `${cleanBasePath}/categories`,
      icon: Grid2x2,
    },
    {
      label: "Top picks",
      to: `${cleanBasePath}/top-picks`,
      icon: BadgePercent,
    },
  ];

  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show when at top
      if (currentScrollY <= 10) {
        setShowNavbar(true);
      }
      // Hide when scrolling down
      else if (currentScrollY > lastScrollY.current) {
        setShowNavbar(false);
      }
      // Show when scrolling up
      else {
        setShowNavbar(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
const hexToRGBA = (hex, alpha = 0.5) => {
  if (!hex) return `rgba(0,0,0,${alpha})`;

  const clean = hex.replace("#", "");
  const bigint = parseInt(clean, 16);

  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};
  return (
    <div
      className={`fixed bottom-0 left-1/2 z-50 w-[92%] max-w-[360px] min-w-screen -translate-x-1/2 transition-all duration-300 ${
        showNavbar
          ? "translate-y-0 opacity-100"
          : "translate-y-24 opacity-0 pointer-events-none"
      }`}
    >
      <div className="rounded-none bg-white/95 backdrop-blur-md border border-[#e8e8e8] shadow-[0_10px_30px_rgba(0,0,0,0.14)] px-2 py-2">
        <div className="grid grid-cols-3 items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center rounded-sm py-1 transition-all duration-200 ${
                    isActive ? "shadow-sm" : "hover:bg-[#f5f7f6]"
                  }`
                }
                style={({ isActive }) =>
                  isActive
                    ? {
              backgroundColor: hexToRGBA(themeColors?.background, 0.2) || "#d3ffea",
                        color: themeColors?.background || "#13814c",
                      }
                    : {
                        color: themeColors?.text || "#2f3b35",
                      }
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={18}
                      strokeWidth={2.1}
                      className={isActive ? `${themeColors?.background}` : "text-[#23312b]"}
                    />
                    <span
                      className={`mt-1 text-[11px] leading-none font-medium ${
                        isActive ?  `${themeColors?.background}` : "text-[#4b5563]"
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
