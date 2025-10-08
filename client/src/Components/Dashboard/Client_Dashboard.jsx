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
import Lottie from "lottie-react";
import chatBotAnime from "../../assets/Lottie_Animation/chatbot.json";
import { Helmet } from "react-helmet-async";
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
         <Helmet>
  {/* Basic Meta */}
  <title>
    {shop?.[0]?.shopName
      ? `${shop[0].shopName} — Powered by OnlineShop4U`
      : "OnlineShop4U — Create Your Store in Minutes"}
  </title>

  <meta
    name="description"
    content={
      shop?.[0]?.description ||
      "Easily create your eCommerce store with OnlineShop4U. Manage products, accept payments, and grow your business — no coding required!"
    }
  />
  <meta
    name="keywords"
    content="ecommerce, online shop builder, custom domain, shop, online store, business website"
  />
  <meta name="author" content={shop?.[0]?.shopName || "OnlineShop4U"} />

  {/* Open Graph */}
  <meta
    property="og:title"
    content={
      shop?.[0]?.shopName
        ? `${shop[0].shopName} | OnlineShop4U`
        : "Create Your Online Store in Minutes | OnlineShop4U"
    }
  />
  <meta
    property="og:description"
    content={
      shop?.[0]?.description ||
      "Launch your online store easily with OnlineShop4U. Custom domain, smart dashboard, and secure checkout!"
    }
  />
  <meta
    property="og:image"
    content={
      shop?.[0]?.logo?.url
        ? shop[0].logo.url
        : "https://onlineshop4u.in/og-image.png"
    }
  />
  <meta
    property="og:url"
    content={`https://onlineshop4u.in/${shop?.[0]?.alias || ""}`}
  />
  <meta property="og:type" content="website" />

  {/* Twitter Meta */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta
    name="twitter:title"
    content={
      shop?.[0]?.shopName
        ? `${shop[0].shopName} — OnlineShop4U`
        : "OnlineShop4U — Launch Your Store Fast"
    }
  />
  <meta
    name="twitter:description"
    content={
      shop?.[0]?.description ||
      "Create and manage your online store easily. Start selling today!"
    }
  />
  <meta
    name="twitter:image"
    content={
      shop?.[0]?.logo?.url
        ? shop[0].logo.url
        : "https://onlineshop4u.in/og-image.png"
    }
  />

  {/* ✅ Favicon — use shop logo if available */}
  <link
    rel="icon"
    type="image/png"
    href={shop?.[0]?.logo?.url || "/shop4ufav.png"}
    sizes="32x32"
  />
  <link
    rel="apple-touch-icon"
    href={shop?.[0]?.logo?.url || "/shop4ufav.png"}
  />
</Helmet>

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
        >
          <Content
            user={user}
            sideMenuclose={sideMenuclose}
            setsideMenuclose={setsideMenuclose}
            setOpen={setOpen}
            open={open}
          />
        </div>

        {/* 🔹 Floating Support Chat */}
        <div className="sm:fixed bottom-0 sm:bottom-0 right-0 sm:right-1 z-10">
          {open ? (
            <div className="relative min-w-screen  sm:min-w-[350px]  sm:w-[400px] h-[100%] sm:h-[100%] bg-white shadow-2xl sm:rounded-2xl overflow-hidden ">
              <button
                onClick={() => setOpen(false)}
                className="absolute top-2 right-2 text-white hover:text-red-400 z-10"
              >
                <X className="w-5 h-5" />
              </button>
              <ClientSupport user={user} />
            </div>
          ) : (
            <button
              onClick={() => setOpen(true)}
              className="relative bottom-1 right-2 group w-12 h-12  hidden items-center justify-center transition-transform duration-300 hover:scale-105 focus:outline-none sm:flex"
            >
              {/* Pulsing background */}
              <span className="absolute left-5 bottom-10 h-full w-full rounded-full animate-ping"></span>

              {/* Main Icon */}
              <span className="relative flex items-center justify-center">
                <Lottie
                  animationData={chatBotAnime}
                  loop
                  autoplay
                  className="w-15 sm:w-15 md:w-15"
                />
              </span>

              {/* Tooltip */}
              <span className="absolute right-16 bottom-1 bg-gray-900 text-white text-sm px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transform -translate-x-2 transition-all duration-300 flex items-center gap-1 shadow-lg whitespace-nowrap">
                Chat with Support <MdOutlineSupportAgent className="w-4 h-4" />
              </span>
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
