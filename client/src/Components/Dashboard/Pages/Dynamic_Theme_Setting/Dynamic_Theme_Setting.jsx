import React, { useContext } from 'react'
import './Dynamic_Theme_Setting.scss';
import { Outlet } from 'react-router-dom';
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AppContext } from '../../../../../Context/Global_Context';
import axios from 'axios';

 function TopMenuList() {
  const menuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);

  const menuItems = [
    { label: "Navbar", path: "/client/dynamic_theme/navbar" },
    { label: "Banner", path: "/client/dynamic_theme/banner" },
    { label: "Footer", path: "/client/dynamic_theme/footer" },
    { label: "Product", path: "/client/dynamic_theme/product" },
    // { label: "About", path: "/client/dynamic_theme/about" },
  ];

  // 🧭 Handle scroll buttons visibility
  const checkScroll = () => {
    const el = menuRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 0);
    setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth);
  };

  useEffect(() => {
    checkScroll();
    const handleResize = () => checkScroll();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🌀 Scroll animation
  const scroll = (direction) => {
    const el = menuRef.current;
    if (!el) return;
    const scrollAmount = direction === "left" ? -200 : 200;
    el.scrollBy({ left: scrollAmount, behavior: "smooth" });
    setTimeout(checkScroll, 400);
  };

  return (
    <div className="relative flex items-center w-full bg-white shadow-sm border-b border-gray-200">
      {/* Left Arrow */}
      {showLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 z-10 bg-gradient-to-r from-white via-white/90 to-transparent px-2 h-full flex items-center"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600 hover:text-black transition" />
        </button>
      )}

      {/* Scrollable Menu */}
      <div
        ref={menuRef}
        onScroll={checkScroll}
        className="top_menu_list overflow-x-auto scrollbar-hide scroll-smooth flex gap-5 px-10 py-3 whitespace-nowrap"
      >
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`relative text-base font-medium transition-all duration-300 pb-1
                ${
                  isActive
                    ? "text-yellow-200 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-yellow-200"
                    : "text-white hover:text-yellow-200"
                }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Right Arrow */}
      {showRight && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 z-10 bg-gradient-to-l from-white via-white/90 to-transparent px-2 h-full flex items-center"
        >
          <ChevronRight className="w-6 h-6 text-gray-600 hover:text-black transition" />
        </button>
      )}
    </div>
  );
};


const Dynamic_Theme_Setting = () => {
     const {
    user,
    shop,
    setShop,
    backendUrl,
    loading,
    reload,
    setReload,
    category,
    setCategory,
    setItems,
    setOrders,
    setEnquiries,
    setPlan,
  } = useContext(AppContext);

    useEffect(() => {
    if (loading || user?.role !== "user") return;

    let isMounted = true;
    const controller = new AbortController();

    const safeFetch = async (url) => {
      try {
        const res = await axios.get(url, {
          withCredentials: true,
          signal: controller.signal,
        });
        return res.data;
      } catch (err) {
        if (axios.isCancel(err)) return {};
        if (err.response?.status === 404) return {};
        console.error("❌ Fetch error:", url, "-", err.message);
        return {};
      }
    };

    const fetchData = async () => {
      try {
        // 🏪 Fetch shop data first
        const { data: shopRes } = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true,
          signal: controller.signal,
        });

        const shopData = shopRes?.data?.[0];
        if (!shopData) throw new Error("Shop data not found");

        if (isMounted) setShop(shopRes.data);

        // 📦 Fetch related data in parallel
        const [categoryRes, itemRes, orderRes, enquiryRes, planRes] =
          await Promise.all([
            safeFetch(`${backendUrl}/api/category/${shopData?.shopUsername}`),
            safeFetch(`${backendUrl}/api/item/shop/${shopData?.shopUsername}`),
            safeFetch(`${backendUrl}/api/orders/shop/${shopData?._id}`),
            safeFetch(
              `${backendUrl}/api/enquiry/allEnquiryShop/${shopData?.shopUsername}`
            ),
            safeFetch(`${backendUrl}/api/subscription/check`),
          ]);

        if (isMounted) {
          setCategory(categoryRes?.data || []);
          setItems(itemRes?.data || []);
          setOrders(orderRes?.order || []);
          setEnquiries(enquiryRes?.data || []);
          setPlan(planRes || []);
        }
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error(
            "❌ FetchData Error:",
            err.response?.data?.message || err.message
          );
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [user, loading, location.pathname, reload]);
  return (
   <>
   <div className="dynamic_theme_setting_container">
    <div className="heading">
        <h4 className='text-lg font-semibold'>
        Enhance Your Ecom-Theme
        </h4>

    </div>

    <div className="theme_setting_box">
       <TopMenuList/>

        <div className="forms p-1 w-full h-full">
        <Outlet context={{ shop }}/>
        </div>
    </div>
   
   </div>
   </>
  )
}

export default Dynamic_Theme_Setting;