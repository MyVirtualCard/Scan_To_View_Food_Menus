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
import { FaRegHandPointRight } from "react-icons/fa6";
import { AppContext } from "../../../Context/Global_Context";
import { useNavigate } from "react-router-dom";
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
  let { user } = useContext(AppContext);
  const navigate = useNavigate();

  const handleDashboard = () => {
    if (user?.role === "user") {
      navigate("/admin/My-Shop");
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
      yearly: 4999,
      color: "from-amber-50 to-orange-100",
      features: [
        "Sub Domain",
        "1 Online Store",
        "30 Products",
        "5 Categories",
        "Email / WhatsApp Enquiry",
        "Full Product Management",
        "Fixed Templates",
      ],
    },
    {
      name: "Starter Plan",
      monthly: 1999,
      yearly: 7999,
      color: "from-violet-50 to-purple-100",
      features: [
        "Sub Domain",
        "1 Online Store",
        "75 Products",
        "10 Categories",
        "Email / WhatsApp Enquiry",
        "Full Product Management",
        "Fixed Templates",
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
        "Full Product Management",
        "WhatsApp Integration",
        "Advanced Custom Template",
        "Payment Gateway (T&C)",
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
        "Full Product Management",
        "WhatsApp Integration",
        "Advanced Custom Template",
        "Payment Gateway (T&C)",
      ],
    },
  ];

  return (
    <div className="min-h-screen min-w-screen w-full bg-white text-gray-800 selection:bg-purple-200">
      {/* ✅ NAVBAR */}
      <header
        className={`fixed top-0 border border-b-gray-300 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur bg-white/90 shadow-lg border-b border-gray-200"
            : "backdrop-blur bg-white/70 border-b border-black/5"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <div
            className="flex items-center gap-2 font-bold text-xl cursor-pointer"
            onClick={() => handleScrollTo(refs.home)}
          >
            <img src={logo} alt="logo" className="w-50  object-contain" />
            {/* <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">EcomStore</span> */}
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              onClick={() => handleScrollTo(refs.home)}
              className="flex items-center gap-1 hover:text-purple-600"
            >
              <Home size={16} /> Home
            </button>
            <button
              onClick={() => handleScrollTo(refs.features)}
              className="flex items-center gap-1 hover:text-purple-600"
            >
              <Layers size={16} /> Features
            </button>
            <button
              onClick={() => handleScrollTo(refs.pricing)}
              className="flex items-center gap-1 hover:text-purple-600"
            >
              <DollarSign size={16} /> Pricing
            </button>
            <button
              onClick={() => handleScrollTo(refs.templates)}
              className="flex items-center gap-1 hover:text-purple-600"
            >
              <Layout size={16} /> Templates
            </button>
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {!user ? (
              <>
                <Link
                  to={"/login"}
                  className="flex items-center gap-1 px-4 py-2 rounded-sm border border-purple-300 text-purple-700 hover:bg-purple-50 text-sm"
                >
                  <LogIn size={16} /> Login
                </Link>
                <Link
                  to={"/register"}
                  className="flex items-center gap-1 px-4 py-2 rounded-sm bg-purple-600 text-white hover:bg-purple-700 text-sm"
                >
                  <UserPlus size={16} /> Register
                </Link>
              </>
            ) : (
              <button
                onClick={handleDashboard}
                className="flex items-center gap-2    text-purple-600  text-md w-full justify-center hover:text-blue-700"
              >
                {/* Avatar with first letter of firstname */}
                <span className=" flex items-center justify-center  text-purple-600 font-bold">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJGQTC6AGknVk_Yz0QXT37fMLKEqP1zCSlHA&s"
                    alt=""
                    className="w-8 h-8 "
                  />
                </span>
                <FaRegHandPointRight className="text-gray-500" />
                {user.firstname}
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-purple-50"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {open && (
          <div className="md:hidden bg-white/95 border-t border-gray-100 px-4 py-4 space-y-4 shadow-lg">
            <button
              onClick={() => handleScrollTo(refs.home)}
              className="flex items-center gap-2 text-gray-700 hover:text-purple-600 w-full text-left"
            >
              <Home size={18} /> Home
            </button>
            <button
              onClick={() => handleScrollTo(refs.features)}
              className="flex items-center gap-2 text-gray-700 hover:text-purple-600 w-full text-left"
            >
              <Layers size={18} /> Features
            </button>
            <button
              onClick={() => handleScrollTo(refs.pricing)}
              className="flex items-center gap-2 text-gray-700 hover:text-purple-600 w-full text-left"
            >
              <DollarSign size={18} /> Pricing
            </button>
            <button
              onClick={() => handleScrollTo(refs.templates)}
              className="flex items-center gap-2 text-gray-700 hover:text-purple-600 w-full text-left"
            >
              <Layout size={18} /> Templates
            </button>

            <div className="pt-4 border-t border-gray-200 flex flex-col gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-purple-300 text-purple-700 hover:bg-purple-50 text-sm w-full justify-center">
                <LogIn size={18} /> Login
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-white hover:bg-purple-700 text-sm w-full justify-center">
                <UserPlus size={18} /> Register
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section
        className="pt-28 md:pt-32 relative overflow-hidden"
        ref={homeRef}
      >
        {/* 🔹 Background Animation */}
        <div className="absolute inset-0 -z-1">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-20"
          >
            <source src="/bg-store.mp4" type="video/mp4" />
          </video>
        </div>

        {/* 🔹 Grid Layout */}
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              Your Ecom Store
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                All in One Platform
              </span>
            </h1>
            <p className="mt-4 text-gray-600 md:text-lg">
              Sell your products online in a single click. Accept payments,
              manage products and receive direct WhatsApp orders.
            </p>
            {window.innerWidth < 756 && (
              <>
                <Lottie
                  animationData={mobileanimations[mobileindex]}
                  background="transparent"
                  speed="1"
                  style={
                    window.innerWidth > 776
                      ? { width: "100%" }
                      : { width: "90%", height: "350px" }
                  }
                  loop
                  autoplay
                ></Lottie>
              </>
            )}
            <div className="mt-6 flex items-center gap-3 justify-center md:justify-start">
              {!user ? (
                <Link
                  to={"/register"}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#pricing"
                  className="px-6 py-3 rounded-md bg-purple-600 text-white shadow-lg"
                >
                  Get Started
                </Link>
              ) : (
                <button
                  onClick={() => handleScrollTo(refs.pricing)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#pricing"
                  className="px-6 py-3 rounded-md bg-purple-600 text-white shadow-lg"
                >
                  Explore Plans
                </button>
              )}

              <Link
                onClick={() => handleScrollTo(refs.features)}
                className="px-6 py-3 rounded-2xl border border-gray-200 hover:bg-gray-50"
              >
                Explore Features
              </Link>
            </div>

            {/* Features Row */}
            <div className="mt-6 flex items-center gap-4 text-xs text-gray-500 justify-center md:justify-start">
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> Secure Checkout
              </div>
              <div className="flex items-center gap-1">
                <Globe className="w-4 h-4" /> Custom Domain
              </div>
              <div className="flex items-center gap-1">
                <CreditCard className="w-4 h-4" /> Multiple Payments
              </div>
            </div>
          </motion.div>

          {/* Right Side Image with Store Animations */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative flex justify-center place-items-center m-auto"
          >
            {/* Background Card */}
            <div className="aspect-square w-full  rounded-3xl bg-gradient-to-br from-purple-100 to-blue-100 shadow-2xl relative overflow-hidden">
              {window.innerWidth > 756 ? (
                <Lottie
                  animationData={animations[index]}
                  background="transparent"
                  speed="1"
                  style={
                    window.innerWidth > 776
                      ? { width: "100%" }
                      : { width: "auto" }
                  }
                  loop
                  autoplay
                ></Lottie>
              ) : (
                ""
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="features" className="py-8 md:py-24" ref={featuresRef}>
        <div className="max-w-7xl mx-auto px-4">
          <Reveal>
            <p className="text-sm font-semibold text-emerald-400">
              Why Choose Us
            </p>
            <h2 className="text-2xl md:text-4xl font-bold mt-2">
              Professional, User‑Friendly and{" "}
              <span className="text-purple-600">Affordable</span>
            </h2>
          </Reveal>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                  className="p-6 rounded-2xl bg-white shadow-sm ring-1 ring-gray-100"
                >
                  <f.icon className="w-9 h-9 text-purple-600" />
                  <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tools That Work Smarter */}
      <section className="py-8 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-3 gap-10 items-center">
          <Reveal>
            <div className="lg:col-span-1 flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 md:w-72 md:h-72 rounded-[2.5rem] bg-white shadow-xl ring-1 ring-gray-100 overflow-hidden flex items-center justify-center">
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
                  className="absolute -right-6 -bottom-6 rounded-xl bg-white shadow-md p-3 text-xs"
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
                <div className="p-5 rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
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
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Reveal>
            <p className="text-xs uppercase tracking-wider text-emerald-400">
              Create Your WhatsApp Store in Seconds
            </p>
            <h2 className="mt-1 text-2xl md:text-4xl font-bold">
              Start Selling Online in{" "}
              <span className="text-pink-600">Just 3 Steps</span>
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
                  className="p-6 rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 text-left"
                >
                  <s.icon className="w-8 h-8 text-purple-600" />
                  <div className="mt-3 font-semibold">{s.title}</div>
                  <div className="mt-1 text-sm text-gray-600">{s.desc}</div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Templates Slider */}
      <section ref={templatesRef} className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <Reveal>
            <h2 className="text-2xl md:text-4xl font-bold text-center">
              Our Premium <span className="text-purple-600">Templates</span>
            </h2>
          </Reveal>

          <div className="mt-10 mx-auto">
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={24}
              slidesPerView={window.innerWidth > 756 ? 5 : 2}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 5 },
              }}
            >
              {[
                template1,
                template2,
                template3,
                template4,
                template5,
                template6,
                template7,
                template8,
                template9,
              ].map((img, idx) => (
                <SwiperSlide key={idx}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-3 bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 flex justify-center"
                  >
                    <img
                      src={img}
                      alt={`Template ${idx + 1}`}
                      className="rounded-xl w-full max-w-[150px] h-auto object-cover"
                    />
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* Built for all types */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div className="p-6 rounded-[2rem] bg-white shadow-sm ring-1 ring-gray-100">
              <img className="rounded-2xl" src={session1_right} alt="seller" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <p className="text-sm font-semibold text-emerald-400">
                Perfect for Sellers
              </p>
              <h2 className="text-2xl md:text-4xl font-bold">
                Built for All Types of{" "}
                <span className="text-purple-600">Businesses</span>
              </h2>
              <p className="mt-3 text-gray-600">
                The easiest way to bring your business online. Ready to launch
                your store in seconds?
              </p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
                <ul className="space-y-2">
                  {[
                    "Grocery Store",
                    "Food Vendors",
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
                className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-2xl bg-purple-600 text-white shadow-lg"
              >
                Get started for free
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-8 bg-gray-50" ref={pricingRef}>
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Reveal>
            <h2 className="text-2xl md:text-4xl font-bold">
              Choose the Right Plan
            </h2>
            <div className="mt-5 flex items-center justify-center gap-3">
              <span className={!yearly ? "font-semibold text-purple-600" : ""}>
                Monthly
              </span>
              <button
                onClick={() => setYearly(!yearly)}
                className="relative w-14 h-7 rounded-full bg-gray-300"
              >
                <span
                  className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white transition-transform ${
                    yearly ? "translate-x-7" : ""
                  }`}
                />
              </button>
              <span className={yearly ? "font-semibold text-purple-600" : ""}>
                Annually
              </span>
              <span className="ml-2 text-xs text-emerald-600">
                Save more with annual billing!
              </span>
            </div>
          </Reveal>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {plans.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className={`relative flex flex-col p-6 rounded-2xl bg-gradient-to-br ${p.color} border border-gray-300 ring-1 ring-gray-100 text-left h-full `}
                >
                  {p.tag && (
                    <span className="absolute -top-3 right-4 text-xs font-semibold bg-purple-600 text-white px-3 py-1 rounded-full shadow">
                      {p.tag}
                    </span>
                  )}

                  {/* Title & Price */}
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <div className="mt-2 text-3xl font-bold">
                    ₹{yearly ? p.yearly : p.monthly}
                  </div>
                  <p className="text-xs text-gray-600">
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
                    className=" flex justify-center place-items-center mt-6 w-full py-2 rounded-sm bg-purple-600 text-white hover:bg-purple-700"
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
      <footer className="bg-violet-500 text-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
          <div>
            <div className="text-2xl font-extrabold p-2 bg-white max-w-50 rounded-md">
              <img src={logo} alt="logo" className="w-50" />
            </div>
            <p className="mt-3 text-sm">
              Ecom-Store is a user‑friendly, feature‑rich eCommerce platform
              that lets you launch your online store in 10 minutes, manage
              sales, and receive direct WhatsApp orders easily.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex gap-2 place-items-center justify-start">
                <FaRegHandPointRight />
                <Link
                  onClick={() => handleScrollTo(refs.home)}
                  className="hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li className="flex gap-2 place-items-center justify-start">
                <FaRegHandPointRight />
                <Link
                  onClick={() => handleScrollTo(refs.features)}
                  className="hover:text-white"
                >
                  Features
                </Link>
              </li>
              <li className="flex gap-2 place-items-center justify-start">
                <FaRegHandPointRight />
                <Link
                  onClick={() => handleScrollTo(refs.pricing)}
                  className="hover:text-white"
                >
                  Pricing
                </Link>
              </li>
              <li className="flex gap-2 place-items-center justify-start">
                <FaRegHandPointRight />
                <Link
                  onClick={() => handleScrollTo(refs.templates)}
                  className="hover:text-white"
                >
                  Templates
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white">Contact Us</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> +91 9344482370
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> Support@onlineshop4u.in
              </li>
              <li>T. Nagar, Chennai - 600017</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-6 text-xs flex flex-wrap items-center justify-between gap-4">
            <div>© 2025 OnlineShop4U. All rights reserved.</div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white">
                Terms & Conditions
              </a>
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white">
                Shipping Policy
              </a>
              <a href="#" className="hover:text-white">
                Return/Refund Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
