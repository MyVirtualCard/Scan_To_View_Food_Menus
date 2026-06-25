


import React, { useContext, useMemo, useState } from "react";
import { Outlet, useLocation, useOutletContext, useNavigate } from "react-router-dom";
import AccountSidebar from "./AccountSidebar";
import { AppContext } from "../../../../../../Context/Global_Context";
import {
  UserRound,
  Package,
  MapPin,
  Heart,
  Headphones,
} from "lucide-react";

const MyAccountPage = () => {
  const { client, fetchClient } = useContext(AppContext);
  const { Shop } = useOutletContext();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  
    const buildPath = (path) => {
      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();

      const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

      return isMain ? `/${Shop?.shopUsername}${path}` : path;
    };
  // ✅ Stable menuItems
  const menuItems = useMemo(() => {
    const base = `/${Shop.shopUsername}/my-account`;

    return [
      {
        name: "My Profile",
        icon: <UserRound size={18} />,
        path: `${base}/profile`,
      },
      {
        name: "My Orders",
        icon: <Package size={18} />,
        path: `${base}/orders`,
      },
      {
        name: "My Address",
        icon: <MapPin size={18} />,
        path: `${base}/address`,
      },
      {
        name: "My Wishlist",
        icon: <Heart size={18} />,
        path: `${base}/wishlist`,
      },
      {
        name: "Contact Us",
        icon: <Headphones size={18} />,
        path: `/${Shop.shopUsername}/support`,
      },
    ];
  }, [Shop.shopUsername]);

  // ✅ Mobile order stable
  const mobileMenuOrder = useMemo(() => {
    return menuItems.slice(0, 4).map((item) => item.path);
  }, [menuItems]);

  const currentIndex = mobileMenuOrder.findIndex(
    (path) => location.pathname === path
  );

  const safeIndex = currentIndex >= 0 ? currentIndex : 0;

  const goPrev = () => {
    if (safeIndex > 0) {
      navigate(mobileMenuOrder[safeIndex - 1]);
    }
  };

  const goNext = () => {
    if (safeIndex < mobileMenuOrder.length - 1) {
      navigate(mobileMenuOrder[safeIndex + 1]);
    }
  };

  const lastSegment = location.pathname.split("/").filter(Boolean).pop() || "";
// 🚨 Guard until Shop is ready
  if (!Shop?.shopUsername) {
    return null; // or loading skeleton
  }
  return (
    <div className="max-w-8xl max-h-[90vh] relative pt-[10vh]">
      <div className="flex max-h-[90vh] gap-4 relative ">

<div className="sticky top-10 left-0 z-900">
        {/* Sidebar */}
        <AccountSidebar
          Shop={Shop}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          menuItems={menuItems}
        />
</div>


        {/* Content */}
        <div className="flex-1 max-h-[90vh] pb-16 md:pb-0 overflow-y-scroll ">
          <Outlet
            context={{
              client,
              fetchClient,
              Shop,
              setSidebarOpen,
              lastSegment,
            }}
          />
        </div>

        {/* Mobile Page Switcher */}
        {mobileMenuOrder.length >= 0 && (
          <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-md z-50">
            <div className="flex items-center justify-between px-6 py-3">

              <button
                onClick={goPrev}
                disabled={safeIndex === 0}
                className="p-2 rounded-full border border-gray-300 
                  disabled:opacity-40 disabled:cursor-not-allowed
                  active:scale-95 transition"
              >
                ◀
              </button>

              <span className="text-sm font-medium text-gray-700">
                {menuItems[safeIndex]?.name}
              </span>

              <button
                onClick={goNext}
                disabled={safeIndex === mobileMenuOrder.length - 1}
                className="p-2 rounded-full border border-gray-300
                  disabled:opacity-40 disabled:cursor-not-allowed
                  active:scale-95 transition"
              >
                ▶
              </button>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyAccountPage;