import { useState, useRef, useEffect, useContext } from "react";
import { motion, useInView } from "framer-motion";
import {
  CheckCircle,
  Rocket,
  Zap,
  Smartphone,
  ShoppingCart,
  ShieldCheck,
  Globe,
  CreditCard,
  MessageSquare,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import session1_right from "../../assets/Landingpage/session1_right.webp";
import logo from "../../assets/logo/Shop4u.png";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Menu,
  X,
  Home,
  Layers,
  DollarSign,
  Layout,
  LogIn,
  UserPlus,
} from "lucide-react";
import { Link } from "react-router-dom";
import Lottie from "lottie-react";
import ShoopingAnime from "../../assets/Lottie_Animation/Online Shopping.json";
import mobileAnime from "../../assets/Lottie_Animation/Online shopping  Black Friday.json";
import mapAnime from "../../assets/Lottie_Animation/ORDER CONFIRMATION.json";
import deliveryAnime from "../../assets/Lottie_Animation/Delivery guy.json";
import deliveredAnime from "../../assets/Lottie_Animation/Order Delivery.json";
import anime from "../../assets/Lottie_Animation/Shopping.json";
import template1 from "../../assets/Template_Image/4.png";
import template9 from "../../assets/Template_Image/5.png";
import template2 from "../../assets/Template_Image/6.png";
import template3 from "../../assets/Template_Image/7.png";
import template4 from "../../assets/Template_Image/8.png";
import template5 from "../../assets/Template_Image/9.png";
import template6 from "../../assets/Template_Image/10.png";
import template7 from "../../assets/Template_Image/11.png";
import template8 from "../../assets/Template_Image/12.png";
import new_template1 from "../../assets/Template_Image/new1.png";
import new_template2 from "../../assets/Template_Image/new2.png";
import new_template3 from "../../assets/Template_Image/new3.png";
import new_template4 from "../../assets/Template_Image/new4.png";
import new_template5 from "../../assets/Template_Image/new5.png";
import new_template6 from "../../assets/Template_Image/new6.png";

import { FaRegHandPointRight } from "react-icons/fa6";
import { AppContext } from "../../../Context/Global_Context";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer/Footer";
import HomeSection from "./Sections/HomeSession";
import { MdOutlineDashboard } from "react-icons/md";
import Navbar from "./Navbar/Navbar";
import axios from "axios";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet-async";
import WelcomeLottie from "../../assets/Lottie_Animation/Welcome.json"; // 👈 your animation
import WelcomeLottie2 from "../../assets/Lottie_Animation/Welcome plants.json"; // 👈 your animation
import { LogOut, LayoutDashboard } from "lucide-react";
import FloatingSupport from "./FloatingSupport";
import { FaAndroid } from "react-icons/fa";

const templates = [
  {
    image: new_template1,
    title: "National Super Market",
    category: "Grocery Store",
    description: "Perfect for supermarkets and daily essentials",
    link: "/national-super-market",
    color: "#8EB27A",
  },
  {
    image: new_template2,
    title: "Happy Feet Hub",
    category: "Footwear Store",
    description: "Ideal for shoe and fashion retailers",
    link: "/happy-feet-hub",
    color: "#1E3A8A",
  },
  {
    image: new_template3,
    title: "National Super Market",
    category: "General Store",
    description: "Multi-purpose online store design",
    link: "/national-fashion",
    color: "#4e4e4e",
  },
  {
    image: new_template4,
    title: "Glamora",
    category: "Fashion Store",
    description: "Women's clothing and boutique stores",
    link: "/glamora",
    color: "#C084FC",
  },
  {
    image: new_template5,
    title: "Lingam Men's Wear",
    category: "Men's Fashion",
    description: "Men's clothing and apparel stores",
    link: "/lingam-mens-wear",
    color: "#1E3A8A",
  },
];

// Small helper to reveal sections on scroll
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function LandingPage() {
  let {
    user,
    setUser,
    backendUrl,
    setLoading,
    loading,
    shop,
    category,
    items,
    plan,
    orders,
    setOrders,
    SelectedTemplate,
  } = useContext(AppContext);

  const swiperRef = useRef(null);
  let [clients, setClients] = useState([]);
  let [revenue, setRevenue] = useState(0);
  const [productType, setProductType] = useState("store");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Run both requests at the same time
        const [usersRes, ordersRes] = await Promise.all([
          axios.get(
            `${backendUrl}/api/clientAuth/${shop[0]?.shopUsername}/clients`,
            {
              withCredentials: true,
            },
          ),
          shop?.[0]?._id
            ? axios.get(`${backendUrl}/api/orders/shop/${shop[0]._id}`, {
                withCredentials: true,
              })
            : Promise.resolve(null), // if shop is not ready, skip orders
        ]);

        // Handle users response
        if (usersRes.data.success) {
          setClients(usersRes.data.clients);
        } else {
          setClients([]);
        }

        // Handle orders response (only if shop exists)
        if (ordersRes && ordersRes.data.success) {
          setOrders(ordersRes.data.orders);
          // Calculate total revenue from orders array
          const totalRevenue = ordersRes.data.orders.reduce(
            (sum, order) => sum + (order.totalAmount || 0),
            0,
          );

          setRevenue(totalRevenue); // <-- create a revenue state
        }
      } catch (error) {
        console.error("Error fetching data:", error.response?.data?.message);
      }
    };

    fetchData();
  }, [shop]); // re-run when shop changes

  const TotalShop = shop?.length || 0;
  const TotalCategory = category?.length || 0;
  const TotalItems = items?.length || 0;
  const TotalClients = clients?.length || 0;
  const TotalOrders = orders.length || 0;

  const navigate = useNavigate();
  const checkAuth = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      const res = await axios.get(`${backendUrl}/api/protected`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUser(res.data.user);
    } catch (err) {
      setUser(null);
      console.error(err.response?.data?.message || err.message);
    }
  };
  useEffect(() => {
    checkAuth();
  }, [location.pathname]);

  const handleDashboard = () => {
    if (!user) {
      toast.info("Please wait, checking your account...");
      return;
    }

    if (user.role === "user") {
      navigate("/client/My-Shop");
    } else {
      navigate("/super-admin/users");
    }
  };

  const [yearly, setYearly] = useState(true);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const animations = [
    ShoopingAnime,
    mobileAnime,
    mapAnime,
    deliveryAnime,
    deliveredAnime,
  ];
  const mobileanimations = [ShoopingAnime, deliveryAnime];
  const [index, setIndex] = useState(0);
  const [mobileindex, setMobileIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % animations.length);
    }, 5000); // ⏳ 5 seconds per animation

    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    const mbileinterval = setInterval(() => {
      setMobileIndex((prev) => (prev + 1) % mobileanimations.length);
    }, 10000); // ⏳ 5 seconds per animation
    return () => clearInterval(mbileinterval);
  }, []);
  // ✅ Section refs
  const homeRef = useRef(null);
  const featuresRef = useRef(null);
  const pricingRef = useRef(null);
  const templatesRef = useRef(null);

  const refs = {
    home: homeRef,
    features: featuresRef,
    pricing: pricingRef,
    templates: templatesRef,
  };

  // ✅ Scroll detection for shadow nav
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Smooth scroll helper
  const handleScrollTo = (ref) => {
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };
  const plans = [
    {
      name: "Welcome Plan",
      monthly: 999,
      yearly: 6999,
      color: "from-amber-50 to-orange-100",
      features: [
        "Sub Domain",
        "1 Online Store",
        "30 Products",
        "5 Categories",
        "Email / WhatsApp Enquiry",
        "Product Management",
        "Categories & Filters",
        "Shopping Cart",
        "Customer Registration & Login",
        "Wishlist",
        "SEO Features",
        "Analytics & Reports",
        "Mobile Responsive Design",
        "Pre-built templates",
        "Seller panel",
        "WhatsApp chat integration",
      ],
    },
    {
      name: "Starter Plan",
      monthly: 1999,
      yearly: 9999,
      color: "from-violet-50 to-purple-100",
      features: [
        "Custom Domain",
        "1 Online Store",
        "75 Products",
        "10 Categories",
        "Product Management",
        "Categories & Filters",
        "Shopping Cart",
        "Customer Registration & Login",
        "Wishlist",
        "Coupon Management",
        "Payment Gateway Integration",
        "Order Management & Tracking",
        "SEO Features",
        "Analytics & Reports",
        "Mobile Responsive Design",
        "Pre-built templates",
        "With Android app",
        "Seller panel",
        "WhatsApp chat integration",
        "App publishing support",
        "Dynamic Theme setup",
        "Custom Domain & Sub-Domain Management",
        "Easy to handle Orders",
        "Secure deliver With OTP for Out Of Delivery",
        "Razorpay Payment Gateway",
        "Android App Integration",
      ],
    },
    {
      name: "Business Plan",
      monthly: 3999,
      yearly: 14999,
      tag: "POPULAR",
      color: "from-emerald-50 to-green-100",
      features: [
        "Custom Domain",
        "1 Online Store",
        "150 Products",
        "15 Categories",
        "Product Management",
        "Categories & Filters",
        "Shopping Cart",
        "Customer Registration & Login",
        "Wishlist",
        "Coupon Management",
        "Payment Gateway Integration",
        "Order Management & Tracking",
        "SEO Features",
        "Analytics & Reports",
        "Mobile Responsive Design",
        "Pre-built templates",
        "With Android app",
        "Seller panel",
        "WhatsApp chat integration",
        "App publishing support",
        "Dynamic Theme setup",
        "Custom Domain & Sub-Domain Management",
        "Easy to handle Orders",
        "Secure deliver With OTP for Out Of Delivery",
        "Razorpay Payment Gateway",
        "Android App Integration",
      ],
    },
    {
      name: "Premium Plan",
      monthly: 4999,
      yearly: 24999,
      tag: "LIMITED",
      color: "from-sky-50 to-cyan-100",
      features: [
        "Custom Domain",
        "1 Online Store",
        "300 Products",
        "25 Categories",
        "Product Management",
        "Categories & Filters",
        "Shopping Cart",
        "Customer Registration & Login",
        "Wishlist",
        "Coupon Management",
        "Payment Gateway Integration",
        "Order Management & Tracking",
        "SEO Features",
        "Analytics & Reports",
        "Mobile Responsive Design",
        "Pre-built templates",
        "With Android app",
        "Seller panel",
        "WhatsApp chat integration",
        "App publishing support",
        "Dynamic Theme setup",
        "Custom Domain & Sub-Domain Management",
        "Easy to handle Orders",
        "Secure deliver With OTP for Out Of Delivery",
        "Razorpay Payment Gateway",
        "Android App Integration",
      ],
    },
  ];
  const storePlans = plans.map((plan) => ({
    ...plan,
    features: plan.features.filter(
      (f) =>
        ![
          "With Android app",
          "Android App Integration",
          "App publishing support",
        ].includes(f),
    ),
  }));

  // const appPlans = plans
  //   .filter((plan) => plan.name !== "Welcome Plan")
  //   .map((plan) => ({
  //     ...plan,
  //     name: plan.name.replace("Plan", "App Plan"),
  //     yearly: plan.yearly + 5000,
  //     monthly: plan.monthly + 500,
  //   }));
  const appPlans = plans
    .filter((plan) => plan.name !== "Welcome Plan")
    .map((plan) => ({
      ...plan,
      name: plan.name.replace("Plan", "App Plan"),
      yearly: plan.yearly + 5000,
      monthly: plan.monthly + 500,

      actualYearly: plan.actualYearly + 5000,
      actualMonthly: plan.actualMonthly + 500,
    }));
  const displayedPlans =
    productType === "store"
      ? storePlans
      : appPlans.filter((plan) => plan.name !== "Welcome App Plan");
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 800); // open after 0.8s

    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    if (showPopup) {
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollbarWidth}px`; // prevents layout shift
    } else {
      document.body.style.overflow = "auto";
      document.body.style.paddingRight = "0px";
    }

    return () => {
      document.body.style.overflow = "auto";
      document.body.style.paddingRight = "0px";
    };
  }, [showPopup]);

  useEffect(() => {
    if (showPopup) {
      const timer = setTimeout(
        () => {
          setShowPopup(false);
        },
        user ? 5000 : 8000,
      );

      return () => clearTimeout(timer);
    }
  }, [showPopup, user]);
  const actualPrices = [9999, 14999, 19999, 34999];
  return (
    <>
      <Helmet>
        {/* Basic Meta */}
        <title>OnlineShop4U — Create Your Store in Minutes</title>
        <meta
          name="description"
          content="Easily create your eCommerce store with OnlineShop4U. Manage products, accept payments, and grow your business — no coding required!"
        />
        <meta
          name="keywords"
          content="ecommerce, online shop builder, custom domain, shop, online store, business website"
        />
        <meta name="author" content="OnlineShop4U" />

        {/* Open Graph (for WhatsApp, Facebook, etc.) */}
        <meta
          property="og:title"
          content="Create Your Online Store in Minutes | OnlineShop4U"
        />
        <meta
          property="og:description"
          content="Launch your online store easily with OnlineShop4U. Custom domain, smart dashboard, and secure checkout!"
        />
        <meta
          property="og:image"
          content="https://onlineshop4u.in/og-image.png"
        />
        <meta property="og:url" content="https://onlineshop4u.in" />
        <meta property="og:type" content="website" />

        {/* Twitter Meta */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="OnlineShop4U — Launch Your Store Fast"
        />
        <meta
          name="twitter:description"
          content="Create and manage your online store easily. Start selling today!"
        />
        <meta
          name="twitter:image"
          content="https://onlineshop4u.in/og-image.png"
        />

        {/* ✅ Favicon from public folder */}
        <link rel="icon" type="image/png" href="/shop4ufav.png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/shop4ufav.png" />
      </Helmet>
      <div
        className={`min-h-screen relative w-full scrollbar-thin bg-white text-gray-800 selection:bg-purple-200 overflow-x-hidden relative ${
          showPopup ? "overflow-hidden" : "overflow-y-scroll scrollbar-thin"
        }`}
      >
        {/* ✅ NAVBAR */}
        <Navbar
          user={user}
          refs={refs}
          handleScrollTo={handleScrollTo}
          handleDashboard={handleDashboard}
          loading={loading}
        />

        {/* 🌟 Animated Welcome Popup */}
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{
                duration: user ? 5 : 8,
                ease: "linear",
              }}
              className="
    absolute
    top-0
    left-0
    h-1
    bg-gradient-to-r
    from-yellow-300
    via-green-600
    to-white
  "
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 12 }}
              className="relative bg-white rounded-xl shadow-2xl max-w-md w-[95%] p-6 text-center overflow-hidden"
            >
              {/* 🎞️ Animation */}
              <div className="w-52 mx-auto">
                {user == null ? (
                  <Lottie
                    animationData={WelcomeLottie}
                    loop
                    autoplay
                    background="transparent"
                    speed="1"
                    style={{ width: "100%" }}
                  />
                ) : (
                  <Lottie
                    animationData={WelcomeLottie2}
                    loop
                    autoplay
                    background="transparent"
                    speed="1"
                    style={{ width: "100%" }}
                  />
                )}
              </div>

              {/* ✨ Conditional Quote */}
              {user == null ? (
                <>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Launch Your Online Store in Minutes 🚀
                  </h2>

                  <p className="mt-3 text-gray-600 leading-relaxed">
                    Create your professional online store, manage products,
                    accept online payments, and grow your business without any
                    coding knowledge.
                  </p>

                  {/* FEATURES */}
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                      ✓ Free Setup
                    </span>

                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                      ✓ UPI Payments
                    </span>

                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">
                      ✓ Unlimited Products
                    </span>

                    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-medium">
                      ✓ Custom Domain
                    </span>
                  </div>
                  <div className="mt-6 flex justify-center">
                    <div className="px-4 py-2 rounded-full bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-100">
                      <span className="text-sm font-medium text-violet-700">
                        🎉 Start selling online today
                      </span>
                    </div>
                  </div>
                  {/* CTA BUTTONS */}
                  <div className="mt-8 flex flex-row sm:flex-row gap-3 justify-center w-full">
                    <Link
                      to="/register"
                      onClick={() => setShowPopup(false)}
                      className="
      group
      flex
      items-center
      justify-center
      gap-2
      px-4
      sm:px-6
      py-3
      rounded-sm
      bg-gradient-to-r
      from-[#559e83]
      to-[#386655]
      text-white
      font-semibold
      shadow-lg
      hover:shadow-xl
      hover:scale-105
      transition-all
      duration-300
      "
                    >
                      <UserPlus
                        size={20}
                        className="group-hover:rotate-12 transition-transform"
                      />
                      Create Store Free
                    </Link>

                    <Link
                      to="/login"
                      onClick={() => setShowPopup(false)}
                      className="
      group
      flex
      items-center
      justify-center
      gap-2
      px-4
      sm:px-6
      py-3
      rounded-sm
      border
      border-gray-300
      bg-white
      text-gray-700
      font-semibold
      hover:bg-gray-50
      hover:border-[#559e83]
      hover:text-[#366b58]
      transition-all
      duration-300
      "
                    >
                      <LogIn
                        size={20}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                      Login
                    </Link>
                  </div>

                  {/* TRUST TEXT */}
                  <div className="mt-5 text-center">
                    <p className="text-xs text-gray-500">
                      Trusted by sellers to create stores, manage orders, and
                      grow online businesses.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  {/* USER INFO */}
                  <div className="flex flex-col items-center text-center">
                    <div
                      className="
      w-16 h-16
      rounded-full
      bg-gradient-to-r
      from-[#559e83]
      to-[#3b6d5b]
      flex items-center justify-center
      text-white
      text-2xl
      font-bold
      shadow-lg
      "
                    >
                      {user?.firstname?.charAt(0)?.toUpperCase()}
                    </div>

                    <div className="flex justify-center place-items-center gap-2">
                      <h2 className="text-xl sm:text-xl font-bold text-gray-900">
                        Welcome Back
                      </h2>

                      <p className="text-lg font-semibold text-[#559e83] mt-1">
                        {user?.firstname} 👋
                      </p>
                    </div>

                    <p className="mt-2 text-gray-500 text-sm max-w-sm">
                      Manage your products, categories, orders and revenue from
                      your seller dashboard.
                    </p>
                  </div>

                  {/* STATS */}
                  <div className="grid grid-cols-2 gap-3 mt-6">
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                      <p className="text-xs text-blue-600 font-medium">
                        Categories
                      </p>
                      <h3 className="text-2xl font-bold text-blue-700 mt-1">
                        {TotalCategory || 0}
                      </h3>
                    </div>

                    <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                      <p className="text-xs text-green-600 font-medium">
                        Products
                      </p>
                      <h3 className="text-2xl font-bold text-green-700 mt-1">
                        {TotalItems || 0}
                      </h3>
                    </div>

                    <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
                      <p className="text-xs text-orange-600 font-medium">
                        Orders
                      </p>
                      <h3 className="text-2xl font-bold text-orange-700 mt-1">
                        {TotalOrders || 0}
                      </h3>
                    </div>

                    <div className="bg-purple-50 border border-purple-100 rounded-xl p-4">
                      <p className="text-xs text-purple-600 font-medium">
                        Revenue
                      </p>
                      <h3 className="text-2xl font-bold text-purple-700 mt-1">
                        ₹{revenue || 0}
                      </h3>
                    </div>
                  </div>

                  {/* STATUS */}
                  <div className="mt-4 flex justify-center">
                    <span
                      className="
      inline-flex
      items-center
      gap-2
      px-4
      py-2
      rounded-full
      bg-green-100
      text-green-700
      text-sm
      font-medium
      "
                    >
                      🟢 Store Active
                    </span>
                  </div>

                  {/* ACTION BUTTON */}
                  <div className="mt-6">
                    <button
                      onClick={() => {
                        handleDashboard();
                        setShowPopup(false);
                      }}
                      className="
      w-full
      flex
      items-center
      justify-center
      gap-2
      py-3
      rounded-sm
      bg-gradient-to-r
      from-[#559e83]
      to-[#58a589]
      text-white
      font-semibold
      shadow-lg
      hover:shadow-xl
      hover:scale-[1.02]
      transition-all
      duration-300
      "
                    >
                      <LayoutDashboard size={20} />
                      Open Seller Dashboard
                    </button>
                  </div>
                </>
              )}

              {/* ❌ Close Button */}
              <button
                onClick={() => setShowPopup(false)}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition"
              >
                <X size={20} />
              </button>

              {/* 🌈 Floating gradient background */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-10 -right-10 w-36 h-36 bg-gradient-to-tr from-purple-300 to-pink-300 rounded-full opacity-30 blur-xl"
              />
            </motion.div>
          </motion.div>
        )}

        {/* Hero */}
        <div className="h-auto md:max-h-[100vh] pt-0 relative top-[10vh] pb-10 md:min-h-[100vh] min-h-content ">
          <HomeSection
            user={user}
            refs={refs}
            handleScrollTo={handleScrollTo}
            homeRef={homeRef}
            mobileanimations={mobileanimations}
            mobileindex={mobileindex}
            ShoopingAnime={ShoopingAnime}
          />
        </div>

        {/* Why Choose Us */}
        <section
          id="features"
          className="relative pt-20 md:pt-5 md:pb-5"
          ref={featuresRef}
        >
          <div className="max-w-7xl mx-auto px-4 text-center">
            <Reveal>
              <p className="text-md font-semibold text-[#59b191]">
                Why Choose Us
              </p>
              <h2 className="text-2xl md:text-4xl font-bold mt-2">
                Professional, User‑Friendly and{" "}
                <span className="text-[#559e83]">Affordable</span>
              </h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-2 gap-y-5 sm:gap-5">
              {[
                {
                  icon: ShoppingCart,
                  title: "Easy Store Builder",
                  desc: "Set up your eCommerce store in just minutes. No coding skills required.",
                },
                {
                  icon: Globe,
                  title: "Custom Domain",
                  desc: "Make your brand identity with a professional custom address.",
                },
                {
                  icon: Smartphone,
                  title: "Manage Products",
                  desc: "Add as many products as you want: images, descriptions, prices.",
                },
                {
                  icon: Zap,
                  title: "Advanced Features",
                  desc: "Friendly and powerful feature‑rich eCommerce website.",
                },
              ].map((f, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="p-2 sm:p-6 rounded-md bg-white shadow-sm ring-1 ring-gray-100 border border-gray-300"
                  >
                    <div className="flex justify-center w-full place-items-center">
                      <f.icon className="w-9 h-9 text-[#559e83]" />
                    </div>
                    <div>
                      <h3 className="mt-4 text-sm sm:text-lg font-semibold">
                        {f.title}
                      </h3>
                    </div>
                    <div>
                      <p className="mt-2 text-sm text-gray-600 text-center">
                        {f.desc}
                      </p>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Tools That Work Smarter */}
        <section className="py-10 md:py-6 bg-gray-50">
          <div className="max-w-6xl mx-auto px-0 grid lg:grid-cols-3 gap-5 items-center">
            <Reveal>
              <div className="lg:col-span-1 flex justify-center md:justify-start">
                <div className="relative bg-amber-600">
                  <div className="w-64 h-64 md:w-77 md:h-77  bg-white ring-1 ring-gray-100 overflow-hidden flex items-start md:items-center justify-start">
                    <Lottie
                      animationData={anime}
                      background="transparent"
                      speed="1"
                      style={
                        window.innerWidth > 776
                          ? { width: "100%" }
                          : { width: "100%" }
                      }
                      loop
                      autoplay
                    ></Lottie>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="absolute -right-6 bottom-4 md:-bottom-2 rounded-xl bg-white shadow-md p-3 text-xs"
                  >
                    <div className="font-semibold">Smart Sales Dashboard</div>
                    <div className="text-gray-500">
                      Real‑time sales and insights
                    </div>
                  </motion.div>
                </div>
              </div>
            </Reveal>
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
              {[
                {
                  title: "Easy to Use",
                  desc: "Simple, intuitive interface makes it easy to build, manage, and run your store.",
                },
                {
                  title: "Smart Sales Dashboard",
                  desc: "Easily manage products, track orders, and view sales data with a friendly dashboard.",
                },
                {
                  title: "Flexible Payment Options",
                  desc: "UPI, cards, wallets, or cash — get smooth and secure checkout choices.",
                },
                {
                  title: "Direct WhatsApp Orders",
                  desc: "Customers can place orders directly via WhatsApp, making buying personal and fast.",
                },
              ].map((x, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="p-5 rounded-md bg-white shadow-sm ring-1 ring-gray-100 border border-gray-300">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Zap className="w-4 h-4 text-emerald-500" />
                      {x.title}
                    </h4>
                    <p className="mt-1 text-sm text-gray-600">{x.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3 Steps */}
        <section className="md:pt-15">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <Reveal>
              <p className="text-xs uppercase tracking-wider text-emerald-400">
                Create Your Ecommerce Store with in a Minute!
              </p>
              <h2 className="mt-1 text-xl md:text-4xl font-bold">
                Start Selling Online in{" "}
                <span className="text-green-600">Just 3 Steps</span>
              </h2>
            </Reveal>
            <div className="mt-10 grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Choose Your Custom Store",
                  desc: "Launch your eCommerce store in 10 minutes at affordable price.",
                  icon: Rocket,
                },
                {
                  title: "Add Your Products",
                  desc: "Unlimited products with images, price and variations.",
                  icon: ShoppingCart,
                },
                {
                  title: "Launch & Start Selling",
                  desc: "Secure checkout & multiple payment options.",
                  icon: CreditCard,
                },
              ].map((s, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="p-6 rounded-md bg-white shadow-sm ring-1 ring-gray-100 text-left border border-gray-300 min-h-[150px] max-h-[150px]"
                  >
                    <s.icon className="w-8 h-8 text-[#559e83]" />
                    <div className="mt-3 font-semibold">{s.title}</div>
                    <div className="mt-1 text-sm text-gray-600">{s.desc}</div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ✅ Demo Templates Slider */}
        <section ref={templatesRef} className="md:pt-8 bg-gray-50 relative">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#559e83]/10 text-[#559e83] font-semibold">
                ✨ Ready-Made Store Designs
              </span>

              <h2 className="mt-4 text-4xl md:text-5xl font-extrabold">
                Launch Faster with
                <span className="text-[#559e83]"> Professional Templates</span>
              </h2>

              <p className="max-w-2xl mx-auto mt-4 text-gray-600">
                Choose from industry-specific templates for grocery, fashion,
                electronics, footwear and more.
              </p>
            </div>

            <div className="my-10 mx-auto relative">
              <Swiper
                modules={[Autoplay, Navigation, Pagination]}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                spaceBetween={24}
                slidesPerView={window.innerWidth > 756 ? 5 : 2}
                navigation={{
                  prevEl: ".custom-prev",
                  nextEl: ".custom-next",
                }}
                pagination={{ clickable: true }}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                breakpoints={{
                  640: { slidesPerView: 2 },
                  1024: { slidesPerView: 5 },
                }}
              >
                {templates.map((template, idx) => (
                  <SwiperSlide key={idx}>
                    <motion.div
                      onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
                      onMouseLeave={() => swiperRef.current?.autoplay?.start()}
                      whileHover={{
                        // y: -10,
                        scale: 0.96,
                        transition: { duration: 0.3 },
                      }}
                      className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-500"
                    >
                      {/* Image */}
                      <div className="relative overflow-hidden">
                        <motion.img
                          src={template.image}
                          alt={template.title}
                          className="w-full"
                          whileHover={{ scale: 1.08 }}
                          transition={{ duration: 0.5 }}
                        />

                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />

                        {/* Demo Button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <a
                            href={`https://onlineshop4u.in${template.link}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
      opacity-0
      scale-75
      group-hover:opacity-100
      group-hover:scale-100
      transition-all
      duration-500
    "
                          >
                            <div className="relative flex items-center justify-center">
                              {/* Pulse Rings */}
                              <span className="absolute h-24 w-24 rounded-full bg-white/20 animate-ping"></span>
                              <span className="absolute h-20 w-20 rounded-full bg-white/30"></span>

                              {/* Main Button */}
                              <div
                                className="
          relative
          h-16 w-16
          rounded-full
          bg-white
          shadow-2xl
          flex items-center justify-center
          hover:scale-110
          transition-all
          duration-300
        "
                              >
                                <svg
                                  className="w-6 h-6 text-[#559e83] ml-1"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M6 4l10 6-10 6V4z" />
                                </svg>
                              </div>

                              {/* Label */}
                              <div className="absolute -bottom-14 whitespace-nowrap">
                                <span
                                  className="
            px-4 py-2
            rounded-full
            bg-white
            text-gray-900
            text-sm
            font-bold
            shadow-xl
          "
                                >
                                  View Live Demo
                                </span>
                              </div>
                            </div>
                          </a>
                        </div>
                        {/* Category Badge */}
                        {/* <div
        className="absolute top-4 left-15 px-3 py-1 rounded-full text-white text-xs font-semibold shadow-lg"
        style={{ background: template.color }}
      >
        {template.category}
      </div> */}
                      </div>

                      {/* Content */}
                      {/* <div className="p-5">
      <h3 className="font-bold text-lg text-gray-900">
        {template.title}
      </h3>

      <p className="text-sm text-gray-500 mt-2 line-clamp-2">
        {template.description}
      </p>
    </div> */}
                    </motion.div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              <div className="bg-white p-5 rounded-2xl text-center shadow">
                <h3 className="text-3xl font-bold text-[#559e83]">10+</h3>
                <p>Business Types</p>
              </div>

              <div className="bg-white p-5 rounded-2xl text-center shadow">
                <h3 className="text-3xl font-bold text-[#559e83]">100%</h3>
                <p>Mobile Friendly</p>
              </div>
              <div className="bg-white p-5 rounded-2xl text-center shadow flex flex-col place-items-center justify-center">
                <h3 className="text-3xl font-bold text-[#559e83] mx-auto">
                  <FaAndroid size={30} />
                </h3>
                <p>Android App</p>
              </div>
              <div className="bg-white p-5 rounded-2xl text-center shadow">
                <h3 className="text-3xl font-bold text-[#559e83]">24/7</h3>
                <p>Support</p>
              </div>
            </div>
          </div>
        </section>
        {/* Built for all types */}
        <section className="md:pt-1">
          <div className="max-w-7xl mx-start px-4 grid lg:grid-cols-2 gap-10 items-center">
            <Reveal>
              <div className="rounded-[2rem] bg-white shadow-sm ring-1 ring-gray-100">
                {/* 🔹 Mobile Animation */}

                <Lottie
                  animationData={ShoopingAnime}
                  background="transparent"
                  speed={1}
                  style={{ margin: "0 auto" }}
                  loop
                  autoplay
                />

                {/* <img className="rounded-2xl" src={session1_right} alt="seller" /> */}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <p className="text-sm font-semibold text-emerald-400">
                  Perfect for Sellers
                </p>
                <h2 className="text-2xl md:text-4xl font-bold">
                  Built for All Types of{" "}
                  <span className="text-[#559e83]">Businesses</span>
                </h2>
                <p className="mt-3 text-gray-600">
                  The easiest way to bring your business online. Ready to launch
                  your store in seconds?
                </p>
                <div className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
                  <ul className="space-y-2">
                    {[
                      "Grocery Store",

                      "Clothing & Boutique Shops",
                      "Fruit/Vegetable Vendors",
                    ].map((x) => (
                      <li key={x} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2">
                    {[
                      "Stationery & Shop",
                      "Mobile & Accessories",
                      "Gift & Toy Shops",
                      "Electronic Stores",
                    ].map((x) => (
                      <li key={x} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-md bg-[#559e83] text-white shadow-lg"
                >
                  Get started for free
                </a>
              </div>
            </Reveal>
          </div>
        </section>
        {/* Pricing */}
        <section
          id="pricing"
          className="py-6 md:py-0  bg-gray-50"
          ref={pricingRef}
        >
          <div className="max-w-7xl mx-auto px-4 text-center">
            <Reveal>
              <h2 className="text-2xl md:text-4xl font-bold">
                Choose the Right Plan
              </h2>
              <div className="mt-6 flex flex-col items-center">
                <div className="relative flex items-center gap-4">
                  <span
                    className={`font-medium transition ${
                      !yearly ? "text-emerald-600" : "text-gray-500"
                    }`}
                  >
                    Monthly
                  </span>

                  <button
                    onClick={() => setYearly(!yearly)}
                    className="relative w-16 h-8 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 shadow-lg"
                  >
                    <motion.span
                      layout
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 25,
                      }}
                      className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md ${
                        yearly ? "left-9" : "left-1"
                      }`}
                    />
                  </button>

                  <span
                    className={`font-medium transition ${
                      yearly ? "text-emerald-600" : "text-gray-500"
                    }`}
                  >
                    Annually
                  </span>

                  <span className="ml-2 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    Save 30%
                  </span>
                </div>

                <p className="mt-2 text-sm text-emerald-600">
                  🚀 Save more with annual billing
                </p>
              </div>
            </Reveal>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-8 flex justify-center"
            >
              <div className="relative flex gap-10 items-center p-1 rounded-xl bg-white/80 backdrop-blur-lg border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                {/* Sliding Background */}
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-sm 
      bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500
      shadow-[0_0_25px_rgba(16,185,129,0.45)]
      ${productType === "app" ? "translate-x-full" : "translate-x-0"}`}
                />

                <button
                  onClick={() => setProductType("store")}
                  className={`relative z-10 px-6 py-3 rounded-sm font-semibold transition-all duration-300 border border-gray-300 ${
                    productType === "store"
                      ? "text-white border-none"
                      : "text-slate-700 hover:text-emerald-600"
                  }`}
                >
                  🛒 Ecommerce Store
                </button>

                <button
                  onClick={() => setProductType("app")}
                  className={`relative z-10 px-6 py-3 rounded-sm font-semibold transition-all duration-300 border border-gray-300 ${
                    productType === "app"
                      ? "text-white border-none"
                      : "text-slate-700 hover:text-cyan-600"
                  }`}
                >
                  📱 Store + Android App
                </button>
              </div>
            </motion.div>

            <div
              className={`mt-10 grid gap-6 items-stretch ${
                productType === "app"
                  ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3 max-w-6xl mx-auto"
                  : "grid-cols-1 md:grid-cols-2 xl:grid-cols-4"
              }`}
            >
              {displayedPlans.map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className={`relative flex flex-col p-6 rounded-2xl bg-gradient-to-br ${p.color} border border-gray-300 ring-1 ring-gray-100 text-left h-full `}
                  >
                    {p.tag && (
                      <span className="absolute -top-3 right-4 text-xs font-semibold bg-[#559e83] text-white px-3 py-1 rounded-full shadow">
                        {p.tag}
                      </span>
                    )}

                    {/* Title & Price */}
                    <h3 className="text-2xl font-semibold">{p.name}</h3>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      {/* Discounted Price - Left */}
                      <div className="text-2xl font-extrabold text-ink">
                        <span className="block text-xs font-medium text-gray-600">
                          Offer Price
                        </span>
                        ₹
                        {Number(yearly ? p.yearly : p.monthly).toLocaleString(
                          "en-IN",
                        )}
                      </div>

                      {/* Actual Price - Right */}
                      {/* <div className="text-right">
                        <span className="block text-xs font-medium text-gray-600">
                          Actual Price
                        </span>

                        <span className="text-base font-semibold text-gray-600 line-through decoration-2">
                          ₹
                          {(yearly
                            ? [9999, 14999, 19999, 34999][i]
                            : [1499, 2999, 5999, 7999][i]
                          ).toLocaleString("en-IN")}
                        </span>
                      </div> */}

                      {/* Actual Price - Right */}
                      <div className="text-right">
                        <span className="block text-xs font-medium text-gray-600">
                          Actual Price
                        </span>

                        <span className="text-base font-semibold text-gray-600 line-through decoration-2">
                          ₹
                          {Number(
                            productType === "app"
                              ? yearly
                                ? [17999, 22999, 35999][i]
                                : [3499, 6499, 8499][i]
                              : yearly
                                ? [9999, 14999, 19999, 34999][i]
                                : [1499, 2999, 5999, 7999][i],
                          ).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>

                    <p className="mt-1 text-sm font-semibold text-gray-600">
                      {yearly ? "1 YEAR" : "1 Month (Billed Monthly)"}
                    </p>

                    {/* Features - auto grow */}
                    <ul className="mt-4 space-y-2 text-sm flex-1">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    {/* Button fixed bottom */}
                    <Link
                      to={"/login"}
                      className=" flex justify-center place-items-center mt-6 w-full py-2 rounded-sm bg-[#559e83] text-white hover:bg-[#386152]"
                    >
                      Get Started
                    </Link>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer handleScrollTo={handleScrollTo} refs={refs} />

        <FloatingSupport />
      </div>
    </>
  );
}
