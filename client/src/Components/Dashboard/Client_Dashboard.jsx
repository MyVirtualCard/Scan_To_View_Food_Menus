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
import { motion, AnimatePresence } from "framer-motion";
import { Socket } from "socket.io-client";
import ChatWidget from "../ChatWidget/ChatWidget";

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
  // const [sideMenuclose, setsideMenuclose] = useState(false); // true = closed on mobile
  const [sideMenuclose, setsideMenuclose] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setsideMenuclose(false); // always expanded on large
      } else {
        setsideMenuclose(true); // collapsed on mobile
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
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
              `${backendUrl}/api/enquiry/allEnquiryShop/${shopData?.shopUsername}`,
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
            err.response?.data?.message || err.message,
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

      <div className="dashboard_container relative min-h-screen flex bg-gray-50">
        {/* 🔹 SIDEBAR */}
        <aside
          className={`left_sidenav ${
            sideMenuclose ? "close" : "open"
          } transition-all duration-300 ease-in-out`}
        >
          <SideNav
            user={user}
            sideMenuclose={sideMenuclose}
            setsideMenuclose={setsideMenuclose}
          />
        </aside>

        {/* 🔹 MOBILE OVERLAY */}
        {!sideMenuclose && (
          <div
            onClick={() => setsideMenuclose(true)}
            className="fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-300"
          />
        )}

        {/* 🔹 MAIN CONTENT */}
        <main
          className={`right_content ${
            sideMenuclose ? "expandContent" : ""
          } transition-all duration-300 flex-1`}
        >
          {user && <ChatWidget shopId={shop[0]?._id} client={user} />}
          <Content
            user={user}
            sideMenuclose={sideMenuclose}
            setsideMenuclose={setsideMenuclose}
            setOpen={setOpen}
            open={open}
          />
        </main>

        {/* ===========================
     💬 Live Chat Widget
=========================== */}
        <div className="fixed top-0 right-0 z-[9999]">
          {/* 🟢 Chat Window (kept mounted) */}
          <div
            className={`absolute top-[10vh] right-0 w-screen h-screen sm:w-[380px] sm:h-screen bg-white shadow-2xl sm:rounded-sm overflow-hidden border border-emerald-100 transition-all duration-300 ease-out
      ${
        open
          ? "opacity-100 translate-y-0 visible"
          : "opacity-0 translate-y-6 invisible pointer-events-none"
      }`}
          >
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-1 right-1 text-white hover:text-red-500 z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Client Support - stays rendered */}
            <ClientSupport user={user} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
