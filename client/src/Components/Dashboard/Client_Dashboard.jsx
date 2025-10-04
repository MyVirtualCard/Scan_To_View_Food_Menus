import React, { useEffect, useState, useContext } from "react";
import "./Client_Dashboard.scss";
import SideNav from "./Sidenav/SideNav";
import Content from "./Content/Content";
import { useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "../../../Context/Global_Context";
import toast from "react-hot-toast";
import axios from "axios";
import ClientSupport from "../ClientSupport";
import { X, Bot, Menu, MenuIcon } from "lucide-react";
import { MdOutlineSupportAgent } from "react-icons/md";

const Dashboard = () => {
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

  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const [sideMenuclose, setsideMenuclose] = useState(true); // true = closed on mobile

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        const shopRes = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true,
          signal: controller.signal,
        });
        const shopData = shopRes?.data?.data?.[0];
        if (!shopData) throw new Error("Shop data not found");
        if (isMounted) setShop(shopRes.data.data);

        const safeFetch = async (url) => {
          try {
            const res = await axios.get(url, {
              withCredentials: true,
              signal: controller.signal,
            });
            return res.data;
          } catch (err) {
            if (err.response?.status === 404) return {};
            if (!axios.isCancel(err))
              console.error("Error fetching:", url, err.message);
            return {};
          }
        };

        const [categoryRes, itemRes, orderRes, enquiryRes, planRes] =
          await Promise.all([
            safeFetch(`${backendUrl}/api/category/${shopData.shopUsername}`),
            safeFetch(`${backendUrl}/api/item/shop/${shopData.shopUsername}`),
            safeFetch(`${backendUrl}/api/orders/${shopData._id}`),
            safeFetch(
              `${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`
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
        if (!axios.isCancel(err))
          console.error(err.response?.data?.message || err.message);
      }
    };

    if (!loading && user?.role === "user") fetchData();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [user, loading, location.pathname, reload]);

  return (
    <>
      <div className="dashboard_container relative">
      

        {/* 🔹 Sidebar */}
        <div
          className={`left_sidenav ${
            sideMenuclose ? "close" : "open"
          } transition-all duration-300 ease-in-out`}
        >
          <SideNav
            user={user}
            sideMenuclose={sideMenuclose}
            setsideMenuclose={setsideMenuclose}
          />
        </div>

        {/* 🔹 Overlay (Mobile) */}
        {!sideMenuclose && (
          <div
            onClick={() => setsideMenuclose(true)}
            className="fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-300"
          ></div>
        )}

        {/* 🔹 Main Content */}
        <div
          className={`right_content ${
            sideMenuclose ? "expandContent" : ""
          } transition-all duration-300`}
          onClick={() => setOpen(false)}
        >
          <Content
            user={user}
            sideMenuclose={sideMenuclose}
            setsideMenuclose={setsideMenuclose}
          />
        </div>

        {/* 🔹 Floating Support Chat */}
        <div className="fixed bottom-4 right-4 z-50">
          {open ? (
            <div className="relative w-[320px] h-[480px] bg-white shadow-2xl rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(false)}
                className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 z-10"
              >
                <X className="w-5 h-5" />
              </button>
              <ClientSupport user={user} />
            </div>
          ) : (
            <button
              onClick={() => setOpen(true)}
              className="group bg-green-600 hover:bg-green-700 text-white rounded-full p-3 shadow-lg flex items-center justify-center transition-transform duration-300 hover:scale-110 relative"
            >
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>
              <span className="relative flex items-center justify-center">
                <Bot className="w-5 h-5 animate-bounce" />
              </span>
              <span className="absolute right-14 bottom-0 bg-gray-800 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                Chat with Support <MdOutlineSupportAgent />
              </span>
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
