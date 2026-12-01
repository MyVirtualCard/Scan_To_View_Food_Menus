import { useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowRightFromLine,
  ArrowUpRight,
  Boxes,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  CreditCard,
  Footprints,
  Home,
  Layers3,
  LayoutDashboard,
  LayoutGrid,
  Mail,
  Menu,
  MonitorSmartphone,
  Package,
  Palette,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  UserRound,
  X,
  Zap,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet-async";
import { AppContext } from "../../../Context/Global_Context";
import logo from "../../assets/Landingpage/Pink_Shopping_Bag.png";
import grocery from "../../assets/Template_Image/Grocery.png";
import footwear from "../../assets/Template_Image/Footwear.png";
import generalStore from "../../assets/Template_Image/General_Store.png";
import fashion from "../../assets/Template_Image/Fashion.png";
import MensWear from "../../assets/Template_Image/Mens_Wear.png";
import FloatingSupport from "./FloatingSupport";
import navbackImage from "../../assets/Landingpage/navbackImage.png";
import orderManagement from "../../assets/Landingpage/order-management.png";
import productsInventory from "../../assets/Landingpage/products-inventory1.png";
import orderDashboard from "../../assets/Landingpage/order-management.png";
import whatsappOrders from "../../assets/Landingpage/whatsapp-orders.png";
import onlinePayments from "../../assets/Landingpage/online-payments.png";
import HeroBackground from "./HeroBackground";
import StoreShowcase from "../../assets/Landingpage/Shopping_Storefront_Scene.png";
import ChatWidget from "../ChatWidget/ChatWidget";
import GuestChatWidget from "../ChatWidget/GuestChatWidget";
import PublicClientChatbot from "../ChatWidget/PublicClientChatbot";
import footerBackImage from "../../assets/Landingpage/navbackImage.png";
const templates = [
  {
    image: fashion,
    title: "Studio",
    category: "Fashion",
    description: "A refined storefront for clothing and boutiques.",
    link: "/glamora",
    tone: "rose",
  },
  {
    image: grocery,
    title: "FreshKart",
    category: "Grocery",
    description: "A fresh, simple shopping experience for essentials.",
    link: "/national-super-market",
    tone: "sage",
  },
  {
    image: footwear,
    title: "Happy Feet Hub",
    category: "Footwear",
    description: "A modern product-first layout for footwear brands.",
    link: "/happy-feet-hub",
    tone: "lavender",
  },
  {
    image: generalStore,
    title: "Everyday Store",
    category: "General",
    description: "A flexible design for a variety of products.",
    link: "/national-fashion",
    tone: "peach",
  },
  {
    image: MensWear,
    title: "Lingam Men's Wear",
    category: "Fashion",
    description: "A bold storefront for menswear and accessories.",
    link: "/lingam-mens-wear",
    tone: "blue",
  },
];

const featureCards = [
  {
    title: "Products & inventory",
    desc: "Easily manage your products, stock and categories.",
    image: productsInventory,
    alt: "Product catalog with clothing, accessories and inventory",
    tone: "yellow",
  },
  {
    title: "Online payments",
    desc: "Secure and flexible payment options for your customers.",
    image: onlinePayments,
    alt: "Online payment methods with secure payment confirmation",
    tone: "lavender",
  },
  {
    title: "Order management",
    desc: "Track and manage orders with ease.",
    image: orderManagement,
    alt: "Customer orders with preparing, shipped and delivered statuses",
    tone: "peach",
  },
  {
    title: "WhatsApp orders",
    desc: "Let customers order directly from WhatsApp.",
    image: whatsappOrders,
    alt: "Customer placing a product order through WhatsApp",
    tone: "green",
  },
];

// const plans = [
//   {
//     name: "Welcome",
//     monthly: 499,
//     yearly: 4999,
//     products: 30,
//     categories: 5,
//     domain: "Subdomain",
//     tone: "yellow",
//   },
//   {
//     name: "Starter",
//     monthly: 999,
//     yearly: 9999,
//     products: 75,
//     categories: 10,
//     domain: "Custom domain",
//     tone: "lavender",
//   },
//   {
//     name: "Business",
//     monthly: 1999,
//     yearly: 14999,
//     products: 150,
//     categories: 15,
//     domain: "Custom domain",
//     tone: "rose",
//     popular: true,
//   },
//   {
//     name: "Premium",
//     monthly: 2999,
//     yearly: 24999,
//     products: 300,
//     categories: 25,
//     domain: "Custom domain",
//     tone: "peach",
//   },
// ];

const plans = [
  {
    name: "Welcome",
    monthly: 499,
    yearly: 3999,
    emiMonthly: 667,
    emiMonths: 6,
    products: 30,
    categories: 5,
    domain: "Subdomain",
    tone: "yellow",
  },
  {
    name: "Starter",
    monthly: 999,
    yearly: 5999,
    emiMonthly: 1000,
    emiMonths: 6,
    products: 75,
    categories: 10,
    domain: "Custom domain",
    tone: "lavender",
  },
  {
    name: "Business",
    monthly: 1999,
    yearly: 9999,
    emiMonthly: 1667,
    emiMonths: 6,
    products: 150,
    categories: 15,
    domain: "Custom domain",
    tone: "rose",
    popular: true,
  },
  {
    name: "Premium",
    monthly: 2999,
    yearly: 14999,
    emiMonthly: 2500,
    emiMonths: 6,
    products: 300,
    categories: 25,
    domain: "Custom domain",
    tone: "peach",
  },
];

const cx = (...classes) => classes.filter(Boolean).join(" ");

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 26 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

function PlanCard({ plan, productType, yearly }) {
  const popular = Boolean(plan.popular);

  const selectedPrice = yearly ? plan.yearly : plan.monthly;

  const emiFinalInstallment =
    plan.yearly - plan.emiMonthly * (plan.emiMonths - 1);

  const cardThemes = {
    yellow: {
      icon: "bg-[#fff0cf] text-[#a66b15]",
      glow: "from-[#fff1cf]",
    },
    lavender: {
      icon: "bg-[#eee5ff] text-[#7953b3]",
      glow: "from-[#eee5ff]",
    },
    rose: {
      icon: "bg-[#fbe2ec] text-[#ad4776]",
      glow: "from-[#fbe2ec]",
    },
    peach: {
      icon: "bg-[#ffe7db] text-[#b35c35]",
      glow: "from-[#ffe7db]",
    },
  };

  const theme = cardThemes[plan.tone] || cardThemes.rose;

  const features = [
    `${plan.products} products`,
    `${plan.categories} categories`,
    plan.domain,
    "Mobile-responsive storefront",
    "Product management",
    "Order management",
    "Customer registration",
    "SEO-ready structure",
    ...(productType === "app"
      ? ["Android app integration", "App publishing support"]
      : []),
  ].filter(Boolean);

  return (
    <motion.article
      layout
      className={cx(
        "group relative flex h-full min-w-0 flex-col overflow-visible rounded-[24px] border bg-white p-4 shadow-[0_10px_35px_-25px_rgba(56,33,63,0.28)] transition-shadow duration-300 hover:shadow-xl sm:rounded-[30px] sm:p-6",
        popular
          ? "border-[#c99bb7] ring-1 ring-[#c99bb7]/40"
          : "border-[#dbcfcf]",
      )}
    >
      {/* Card background */}
      <div
        className={cx(
          "pointer-events-none absolute inset-x-0 top-0 h-36 rounded-t-[23px] bg-gradient-to-b to-white opacity-90 sm:rounded-t-[29px]",
          theme.glow,
        )}
      />

      {/* Popular badge */}
      {popular && (
        <div className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#a34e70] to-[#813c78] px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.13em] text-white shadow-md sm:text-[10px]">
            <Sparkles size={12} />
            Most popular
          </span>
        </div>
      )}

      <div className="relative flex flex-1 flex-col">
        {/* Heading */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="break-words text-lg font-black tracking-tight text-[#2a1d33] sm:text-xl">
              {plan.name}
            </h3>

            <p className="mt-1.5 text-xs leading-5 text-[#817487]">
              {popular
                ? "A balanced choice for growing businesses."
                : "The tools to support your next stage."}
            </p>
          </div>

          <span
            className={cx(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11 sm:rounded-2xl",
              theme.icon,
            )}
          >
            {productType === "app" ? (
              <Smartphone size={21} />
            ) : (
              <ShoppingBag size={21} />
            )}
          </span>
        </div>

        {/* Price */}
        {/* <div className="mt-5 sm:mt-7">
          <div className="flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-[2.2rem] font-black leading-none tracking-[-0.065em] text-[#25172e] sm:text-[2.65rem]">
              ₹{Number(plan.price).toLocaleString("en-IN")}
            </span>

            <span className="text-xs font-medium text-[#83758a]">
              / {yearly ? "year" : "month"}
            </span>
          </div>

          <p className="mt-2 text-[11px] text-[#8b7d8d]">
            {yearly ? "Billed annually" : "Billed monthly"}
          </p>
        </div> */}

        {/* Price */}
        <div className="mt-5 sm:mt-7">
          <div className="flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-[2.2rem] font-black leading-none tracking-[-0.065em] text-[#25172e] sm:text-[2.65rem]">
              ₹{Number(selectedPrice).toLocaleString("en-IN")}
            </span>

            <span className="text-xs font-medium text-[#83758a]">
              / {yearly ? "year" : "month"}
            </span>
          </div>

          {yearly ? (
            <div className="mt-3 rounded-xl border border-[#e9dce8] bg-white/80 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#49334b]">
                  6-month EMI
                </span>

                <span className="text-sm font-black text-[#a34e70]">
                  ₹{plan.emiMonthly.toLocaleString("en-IN")}/mo
                </span>
              </div>

              <p className="mt-1.5 text-[10px] leading-4 text-[#817487]">
                First 5 installments: ₹{plan.emiMonthly.toLocaleString("en-IN")}
              </p>

              <p className="text-[10px] leading-4 text-[#817487]">
                Final installment: ₹
                {emiFinalInstallment.toLocaleString("en-IN")}
              </p>
            </div>
          ) : (
            <p className="mt-2 text-[11px] text-[#8b7d8d]">Billed monthly</p>
          )}
        </div>

        {/* CTA */}
        <Link
          to="/login"
          className={cx(
            "mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold transition-all duration-300 hover:-translate-y-0.5 sm:mt-6 sm:min-h-12",
            popular
              ? "bg-[#a34e70] text-white shadow-lg shadow-[#a34e70]/20 hover:bg-[#8f3f60]"
              : "bg-[#49334b] text-white hover:bg-[#35233a]",
          )}
        >
          Choose this plan
          <ArrowUpRight size={16} />
        </Link>

        {/* Features */}
        <div className="my-5 h-px bg-[#eee5ec] sm:my-6" />

        <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#807186]">
          What's included
        </p>

        <ul className="space-y-2.5 sm:space-y-3.5">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex min-w-0 items-start gap-2.5 text-xs leading-5 text-[#594c61] sm:text-[13px]"
            >
              <span className="mt-0.5 flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-[#e5f6e9] text-[#23834c]">
                <Check size={11} strokeWidth={3} />
              </span>

              <span className="min-w-0 break-words">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Bottom note */}
        <div className="mt-auto pt-5 sm:pt-6">
          <div className="flex items-center gap-2 rounded-xl bg-[#faf6f9] px-3 py-2.5 sm:py-3">
            <ShieldCheck size={17} className="shrink-0 text-[#a34e70]" />

            <p className="text-[10px] leading-4 text-[#776a80]">
              Clear plan details. Choose the package that fits your needs.
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
function MobileStepsCarousel({ steps }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % steps.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, steps.length]);

  const step = steps[active];
  const StepIcon = step.icon;

  return (
    <div
      className="sm:hidden"
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Three steps to launch your online store"
    >
      <div className="relative overflow-hidden rounded-md border border-white/90 bg-white/75 p-4 shadow-[0_5px_20px_rgba(73,51,75,0.06)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step.n}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
            transition={{
              duration: reduceMotion ? 0 : 0.45,
              ease: "easeInOut",
            }}
            className="flex min-h-[76px] items-center gap-4"
          >
            <div
              className={cx(
                "relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl",
                step.tone,
              )}
            >
              <StepIcon
                size={25}
                strokeWidth={2.1}
                className={step.iconColor}
              />

              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-[#49334b] px-1 text-[9px] font-extrabold text-white">
                {step.n}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#b17c96]">
                Step {step.n} of 03
              </p>
              <h3 className="text-[15px] font-extrabold leading-snug text-[#49334b]">
                {step.title}
              </h3>
              <p className="mt-1 text-xs text-[#887987]">{step.subtitle}</p>
            </div>

            <ArrowRight size={19} className="shrink-0 text-[#a34e70]" />
          </motion.div>
        </AnimatePresence>

        {/* Progress indicators */}
        <div className="mt-4 flex items-center gap-1.5">
          {steps.map((item, index) => (
            <button
              key={item.n}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show ${item.title}`}
              aria-current={active === index ? "step" : undefined}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#eee3e9]"
            >
              <motion.span
                className="block h-full rounded-full bg-[#bd7293]"
                initial={false}
                animate={{
                  width: active === index ? "100%" : "0%",
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.3,
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
export default function LandingPage() {
  const {
    user,
    setUser,
    backendUrl,
    setLoading,
    loading,
    shop,
    category,
    items,
    orders,
    setOrders,
  } = useContext(AppContext);

  const navigate = useNavigate();
  const [yearly, setYearly] = useState(false);
  const [productType, setProductType] = useState("store");
  const [activeCategory, setActiveCategory] = useState("All templates");

  const [clients, setClients] = useState([]);
  const [revenue, setRevenue] = useState(0);

  const [scrolled, setScrolled] = useState(false);
  const homeRef = useRef(null);
  const templatesRef = useRef(null);
  const featuresRef = useRef(null);
  const pricingRef = useRef(null);

  const [activeFeatureSlide, setActiveFeatureSlide] = useState(0);

  const filteredTemplates = useMemo(() => {
    if (activeCategory === "All templates") return templates;
    return templates.filter((template) => template.category === activeCategory);
  }, [activeCategory]);

  const displayedPlans = useMemo(() => {
    const source =
      productType === "store"
        ? plans
        : plans.filter((p) => p.name !== "Welcome");
    return source.map((plan) => ({
      ...plan,
      name: productType === "app" ? `${plan.name} App` : plan.name,
      price:
        (yearly ? plan.yearly : plan.monthly) +
        (productType === "app" ? (yearly ? 5000 : 500) : 0),
    }));
  }, [productType, yearly]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let alive = true;
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setUser?.(null);
        setLoading?.(false);
        return;
      }
      try {
        const response = await axios.get(`${backendUrl}/api/protected`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (alive) setUser?.(response.data.user);
      } catch (error) {
        if (alive) setUser?.(null);
        console.error(
          "Authentication check failed:",
          error.response?.data?.message || error.message,
        );
      } finally {
        if (alive) setLoading?.(false);
      }
    };
    checkAuth();
    return () => {
      alive = false;
    };
  }, [backendUrl, setLoading, setUser]);

  useEffect(() => {
    if (!shop?.[0]?.shopUsername || !backendUrl) return;
    let alive = true;
    const fetchDashboardStats = async () => {
      try {
        const [usersResponse, ordersResponse] = await Promise.all([
          axios.get(
            `${backendUrl}/api/clientAuth/${shop[0].shopUsername}/clients`,
            { withCredentials: true },
          ),
          shop?.[0]?._id
            ? axios.get(`${backendUrl}/api/orders/shop/${shop[0]._id}`, {
                withCredentials: true,
              })
            : Promise.resolve(null),
        ]);
        if (!alive) return;
        setClients(
          usersResponse.data?.success ? usersResponse.data.clients : [],
        );
        if (ordersResponse?.data?.success) {
          const orderList = ordersResponse.data.orders || [];
          setOrders?.(orderList);
          setRevenue(
            orderList.reduce(
              (sum, order) => sum + Number(order.totalAmount || 0),
              0,
            ),
          );
        }
      } catch (error) {
        console.error(
          "Unable to fetch seller stats:",
          error.response?.data?.message || error.message,
        );
      }
    };
    fetchDashboardStats();
    return () => {
      alive = false;
    };
  }, [backendUrl, shop, setOrders]);

  const handleDashboard = () => {
    if (loading) {
      toast("Checking your account…");
      return;
    }

    if (!user) {
      navigate("/login");
      return;
    }

    const role = user?.role?.trim()?.toLowerCase();

    if (role === "super-admin") {
      navigate("/super-admin/users");
    } else {
      navigate("/client/My-Shop");
    }
  };
  console.log(user);
  const categories = [
    "All templates",
    "Fashion",
    "Grocery",
    "Footwear",
    "General",
  ];
  const activeOrders = orders?.length || 0;
  const templatesCarouselRef = useRef(null);

  const isAllTemplates = ["All", "All templates"].includes(activeCategory);

  const slideTemplates = (direction) => {
    const container = templatesCarouselRef.current;
    if (!container) return;

    const firstCard = container.querySelector("[data-template-card]");
    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = 20;

    const maxScroll = container.scrollWidth - container.clientWidth;
    const nextPosition = container.scrollLeft + direction * (cardWidth + gap);

    container.scrollTo({
      left:
        direction > 0 && container.scrollLeft >= maxScroll - 10
          ? 0
          : direction < 0 && container.scrollLeft <= 10
            ? maxScroll
            : nextPosition,
      behavior: "smooth",
    });
  };

  // Automatically advance the All Templates slideshow.
  useEffect(() => {
    if (!isAllTemplates || filteredTemplates.length <= 3) return;

    const timer = window.setInterval(() => {
      slideTemplates(1);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isAllTemplates, filteredTemplates.length]);

  const [activePlanIndex, setActivePlanIndex] = useState(0);
  const [isPlanPaused, setIsPlanPaused] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const changePlan = (direction) => {
    setActivePlanIndex((current) => {
      const total = displayedPlans.length;

      if (!total) return 0;

      return (current + direction + total) % total;
    });
  };

  // Reset when plans change
  useEffect(() => {
    setActivePlanIndex(0);
  }, [productType, yearly, displayedPlans.length]);

  // Automatic slideshow
  useEffect(() => {
    if (displayedPlans.length <= 1 || isPlanPaused) return;

    const timer = window.setInterval(() => {
      setActivePlanIndex((current) => (current + 1) % displayedPlans.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [displayedPlans.length, isPlanPaused]);

  //Navbar States
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollTo = (ref) => {
    const section = ref?.current;

    if (!section) {
      console.warn("Navigation section not found:", ref);
      return;
    }

    const navbarHeight = document.querySelector("header")?.offsetHeight || 76;

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: Math.max(0, sectionTop - navbarHeight - 12),
      behavior: "smooth",
    });
  };
  useEffect(() => {
    const sections = [
      { id: "home", ref: homeRef },
      { id: "templates", ref: templatesRef },
      { id: "features", ref: featuresRef },
      { id: "pricing", ref: pricingRef },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.2, 0.5, 1],
      },
    );

    sections.forEach(({ ref }) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Helmet>
        <title>OnlineShop4U — Create Your Own Online Store</title>
        <meta
          name="description"
          content="Create your ecommerce store with OnlineShop4U. Choose a ready-made template, manage products and orders, and grow your business online."
        />
        <meta
          name="keywords"
          content="ecommerce website builder, create online store, ecommerce templates, online shop India, OnlineShop4U"
        />
        <meta name="author" content="OnlineShop4U" />
        <meta
          property="og:title"
          content="Create Your Own Online Store | OnlineShop4U"
        />
        <meta
          property="og:description"
          content="Choose a package, pick a template, and launch your online store with OnlineShop4U."
        />
        <meta
          property="og:image"
          content="https://onlineshop4u.in/og-image.png"
        />
        <meta property="og:url" content="https://onlineshop4u.in" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://onlineshop4u.in/" />
        <link rel="icon" type="image/png" href="/shop4ufav.png" sizes="32x32" />
      </Helmet>

      <main className="min-h-screen overflow-x-clip bg-[#fffdf9] text-[#24172d] selection:bg-[#f8dce5] landingpage_container">
        {/* <ChatWidget shopId={shop[0]?._id} client={user || null} /> */}
        {!user ? (
          <PublicClientChatbot
            title="Platform Support"
            subtitle="How can we help you today?"
          />
        ) : (
          <ChatWidget shopId={shop[0]?._id} client={user} />
        )}
        {/* ================= PREMIUM RESPONSIVE NAVBAR ================= */}
        {/* <header
          style={{
            backgroundImage: `url(${navbackImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center 48%",
            backgroundRepeat: "no-repeat",
          }}
          className={cx(
            "sticky top-0 z-50 isolate relative w-full",
            "overflow-visible border-b border-[#eadce5]/70",
            "transition-shadow duration-300",
            scrolled
              ? "shadow-[0_5px_25px_rgba(73,51,75,0.10)]"
              : "shadow-[0_4px_20px_rgba(183,94,124,0.07)]",
          )}
        >
          <div
            aria-hidden="true"
            className={cx(
              "pointer-events-none absolute inset-0 z-0",
              "bg-white transition-opacity duration-500 ease-in-out",
              scrolled ? "opacity-60" : "opacity-10",
            )}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px
    bg-gradient-to-r from-transparent via-[#d99ab8] to-transparent"
          />

          <nav
            aria-label="Main navigation"
            className="relative z-10 mx-auto flex h-[68px] max-w-[1600px]
    items-center justify-between gap-4 px-4
    sm:h-[76px] sm:px-6 lg:px-10 xl:px-14"
          >
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="OnlineShop4U home"
              className="group flex shrink-0 items-center gap-2"
            >
              <span
                className="relative flex h-12 w-12 items-center justify-center
  overflow-hidden rounded-2xl
  border border-white/80
  bg-gradient-to-br from-white via-[#fff4f7] to-[#f5eaff]
  shadow-[0_4px_14px_rgba(185,92,133,0.13)]
  transition duration-300
  group-hover:-rotate-3 group-hover:scale-105
  sm:h-14 sm:w-14"
              >
                <img
                  src={logo}
                  alt="OnlineShop4U"
                  className="h-full w-full object-contain p-1"
                />
              </span>

              <span className="whitespace-nowrap text-2xl font-extrabold tracking-[-0.8px] text-[#35233A] sm:text-3xl">
                OnlineShop<span className="text-[#bd527d]">4U</span>
              </span>
            </Link>

            <div className="hidden items-center gap-1 md:flex">
              {[
                { label: "Home", id: "home", ref: homeRef },
                { label: "Templates", id: "templates", ref: templatesRef },
                { label: "Features", id: "features", ref: featuresRef },
                { label: "Pricing", id: "pricing", ref: pricingRef },
              ].map(({ label, id, ref }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollTo(ref)}
                  className={cx(
                    "relative rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-200 lg:px-5 lg:text-sm",
                    activeSection === id
                      ? "bg-[#f8edf2] text-[#a74777]"
                      : "text-[#655968] hover:bg-[#f8edf2] hover:text-[#a74777]",
                  )}
                >
                  {label}

                  {activeSection === id && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="absolute inset-x-4 -bottom-[2px] h-[2px] rounded-full bg-[#b75e7c]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="hidden items-center gap-3 md:flex">
              {!user && (
                <Link
                  to="/login"
                  className="group inline-flex min-h-11 items-center justify-center gap-2
      rounded-full border border-[#ead8e4]
      bg-white/80 px-5 py-2.5
      text-sm font-bold text-[#60445f]
      shadow-[0_3px_12px_rgba(73,51,75,0.05)]
      backdrop-blur-md
      transition-all duration-300
      hover:-translate-y-0.5
      hover:border-[#d8a9c0]
      hover:bg-gradient-to-r hover:from-[#fff0f5] hover:to-[#f5efff]
      hover:text-[#a74777]
      hover:shadow-[0_6px_16px_rgba(183,94,124,0.12)]
      active:scale-95
      focus-visible:outline-none focus-visible:ring-2
      focus-visible:ring-[#b75e7c] focus-visible:ring-offset-2"
                >
                  Log in
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              )}

              <Link
                to={user ? "/client/My-Shop" : "/register"}
                className="group inline-flex min-h-11 items-center justify-center gap-2
rounded-full
bg-gradient-to-r from-[#49334b] via-[#60405e] to-[#a74777]
px-5 py-2.5 text-sm font-bold text-white
shadow-[0_6px_18px_rgba(117,65,105,0.22)]
transition-all duration-300
hover:-translate-y-0.5
hover:shadow-[0_9px_25px_rgba(183,94,124,0.30)]
focus-visible:outline-none focus-visible:ring-2
focus-visible:ring-[#b75e7c] focus-visible:ring-offset-2"
              >
                {user ? "Open dashboard" : "Get started"}
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#eadfe4] bg-white text-[#49334b] shadow-sm transition-all duration-200 hover:border-[#d9b4c5] hover:bg-[#f9edf2] active:scale-95 md:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileMenuOpen ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: -70, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 70, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                >
                  {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </nav>

          <AnimatePresence initial={false}>
            {mobileMenuOpen && (
              <motion.div
                id="mobile-navigation"
                key="mobile-navigation"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{
                  height: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.2 },
                }}
                className="overflow-hidden border-t border-[#eadfe4]/70 bg-gradient-to-br from-[#fffaf0] via-[#fff4f7] to-[#f5f0ff] backdrop-blur-2xl md:hidden"
              >
                <motion.div
                  initial={{ y: -8 }}
                  animate={{ y: 0 }}
                  exit={{ y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mx-auto flex w-full max-w-7xl flex-col px-4 pb-5 pt-3 sm:px-6"
                >
                  {[
                    { label: "Home", id: "home", ref: homeRef, icon: Home },
                    {
                      label: "Templates",
                      id: "templates",
                      ref: templatesRef,
                      icon: LayoutDashboard,
                    },
                    {
                      label: "Features",
                      id: "features",
                      ref: featuresRef,
                      icon: Sparkles,
                    },
                    {
                      label: "Pricing",
                      id: "pricing",
                      ref: pricingRef,
                      icon: CreditCard,
                    },
                  ].map(({ label, id, ref, icon: Icon }, index) => {
                    const isActive = activeSection === id;

                    return (
                      <motion.button
                        key={id}
                        type="button"
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: index * 0.045,
                          duration: 0.22,
                        }}
                        onClick={() => {
                          setMobileMenuOpen(false);

                          requestAnimationFrame(() => {
                            scrollTo(ref);
                          });
                        }}
                        aria-current={isActive ? "location" : undefined}
                        className={cx(
                          "group relative flex min-h-12 w-full items-center justify-between rounded-xl px-4 text-sm font-semibold transition-all duration-200",
                          isActive
                            ? "bg-[#f8edf2] text-[#a74777]"
                            : "text-[#514657] hover:bg-[#f8edf2] hover:text-[#a74777]",
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <Icon
                            size={18}
                            strokeWidth={isActive ? 2.2 : 1.8}
                            className={cx(
                              "transition-colors",
                              isActive
                                ? "text-[#b64f7c]"
                                : "text-[#9b8995] group-hover:text-[#b64f7c]",
                            )}
                          />
                          {label}
                        </span>

                        <span className="flex items-center gap-2">
                          {isActive && (
                            <motion.span
                              layoutId="mobile-active-indicator"
                              className="h-1.5 w-1.5 rounded-full bg-[#b64f7c]"
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 28,
                              }}
                            />
                          )}
                          <ArrowUpRight
                            size={16}
                            className={cx(
                              "transition-all duration-200",
                              isActive
                                ? "translate-x-0 text-[#b64f7c]"
                                : "text-[#b5a5ae] group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                            )}
                          />
                        </span>
                      </motion.button>
                    );
                  })}

                  <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[#eadfe4] pt-4">
                    {!user && (
                      <Link
                        to="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex min-h-11 items-center justify-center rounded-full border border-[#e8dce3] bg-white px-3 text-sm font-semibold text-[#514657] transition hover:border-[#d9b4c5] hover:bg-[#f8edf2] active:scale-[0.98]"
                      >
                        Log in
                      </Link>
                    )}

                    <Link
                      to={user ? "/client/My-Shop" : "/register"}
                      onClick={() => setMobileMenuOpen(false)}
                      className="group flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[#49334b] px-3 text-sm font-bold text-white shadow-md shadow-[#49334b]/15 transition-all duration-300 hover:bg-[#35233a] active:scale-[0.98]"
                    >
                      {user ? "Open dashboard" : "Get started"}
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </header> */}
        {/* ================= ONLINE SHOP 4U PREMIUM NAVBAR =================  */}
        <header className="sticky top-0 z-50 w-full px-0 pt-0 sm:px-0 lg:px-0">
          {/* Ambient animated background */}
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 overflow-hidden">
            <motion.div
              animate={{ x: [0, 35, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-16 -top-16 h-48 w-64 rounded-full bg-[#ffd9a8]/40 blur-[65px]"
            />
            <motion.div
              animate={{ x: [0, -30, 0], y: [0, 12, 0] }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-[25%] -top-20 h-48 w-64 rounded-full bg-[#ffb9d8]/40 blur-[70px]"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-16 -top-16 h-48 w-64 rounded-full bg-[#d9c6ff]/40 blur-[70px]"
            />
          </div>

          {/* Floating navigation */}
          <motion.nav
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Main navigation"
            className={cx(
              "relative mx-auto flex max-w-[1500px] items-center justify-between",
              "min-h-[68px] gap-3 rounded-[0px] px-3 sm:min-h-[76px] sm:px-6 lg:px-7",
              "border border-white/80",
              "bg-white/80 backdrop-blur-2xl",
              "shadow-[0_8px_35px_rgba(73,51,75,0.09)]",
              "transition-all duration-300",
              scrolled && "shadow-[0_8px_35px_rgba(73,51,75,0.13)]",
            )}
          >
            {/* Animated gradient border */}
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-[0px] bg-gradient-to-r from-[#ffe2bb] via-[#f4c4e2] to-[#d9c7ff] opacity-70" />

            {/* BRAND */}
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="OnlineShop4U home"
              className="group relative flex shrink-0 items-center gap-2.5"
            >
              <motion.span
                whileHover={{ rotate: -7, scale: 1.07 }}
                transition={{ type: "spring", stiffness: 350, damping: 15 }}
                className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-[15px] border border-white bg-gradient-to-br from-[#fff0d5] via-[#ffe0ee] to-[#e9d9ff] shadow-[0_4px_15px_rgba(190,93,145,0.18)] sm:h-13 sm:w-13"
              >
                <img
                  src={logo}
                  alt="OnlineShop4U"
                  className="h-full w-full object-contain p-1"
                />
              </motion.span>

              <span className="whitespace-nowrap text-[21px] font-black tracking-[-1px] text-[#35233A] sm:text-2xl">
                OnlineShop
                <span className="bg-gradient-to-r from-[#e34c92] to-[#9239a8] bg-clip-text text-transparent">
                  4U
                </span>
              </span>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden items-center gap-1 lg:flex">
              {[
                { label: "Home", id: "home", ref: homeRef, icon: Home },
                {
                  label: "Templates",
                  id: "templates",
                  ref: templatesRef,
                  icon: Layers3,
                },
                {
                  label: "Features",
                  id: "features",
                  ref: featuresRef,
                  icon: Sparkles,
                },
                {
                  label: "Pricing",
                  id: "pricing",
                  ref: pricingRef,
                  icon: CreditCard,
                },
              ].map(({ label, id, ref, icon: Icon }) => {
                const isActive = activeSection === id;

                return (
                  <motion.button
                    key={id}
                    type="button"
                    onClick={() => scrollTo(ref)}
                    whileTap={{ scale: 0.96 }}
                    className={cx(
                      "relative flex items-center gap-2 rounded-full px-4 py-3",
                      "text-[13px] font-bold transition-colors duration-300 xl:px-5 xl:text-sm",
                      isActive
                        ? "text-white"
                        : "text-[#65566b] hover:bg-[#fbedf5] hover:text-[#b43f81]",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="premium-nav-active"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#e74d9a] to-[#923ca5] shadow-[0_5px_15px_rgba(190,65,143,0.25)]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}

                    <Icon size={16} strokeWidth={2} className="relative z-10" />
                    <span className="relative z-10">{label}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* DESKTOP ACCOUNT ACTIONS */}
            <div className="hidden shrink-0 items-center gap-2 lg:flex">
              {user ? (
                <Link
                  to={
                    !user
                      ? "/register"
                      : user.role?.trim()?.toLowerCase() === "super-admin"
                        ? "/super-admin/users"
                        : "/client/My-Shop"
                  }
                  className="group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#e64b98] via-[#bd3b9c] to-[#833c9f] px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(184,57,144,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_9px_25px_rgba(184,57,144,0.35)] active:scale-95"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                  <span className="relative z-10">
                    {user ? "Open dashboard" : "Get started"}
                  </span>

                  <ArrowUpRight
                    size={16}
                    className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="group flex items-center gap-2 rounded-full border border-[#e9d7e8] bg-white/80 px-4 py-2.5 text-sm font-bold text-[#51445d] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d9a6ce] hover:bg-[#fff1f8] hover:text-[#a43b85]"
                >
                  <UserRound size={16} />
                  Log in
                </Link>
              )}
            </div>

            {/* MOBILE MENU TOGGLE */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#ead9e9] bg-white/80 text-[#49334b] shadow-sm transition-all hover:border-[#d9a5cb] hover:bg-[#fff0f7] active:scale-95 lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileMenuOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -60, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 60, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                >
                  {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </motion.nav>

          {/* MOBILE MENU */}
          <AnimatePresence initial={false}>
            {mobileMenuOpen && (
              <motion.div
                id="mobile-navigation"
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto mt-2 max-w-[1500px] overflow-hidden rounded-[22px] border border-white/90 bg-white/90 shadow-[0_12px_35px_rgba(73,51,75,0.12)] backdrop-blur-2xl lg:hidden"
              >
                <div className="flex flex-col gap-1 p-3 sm:p-4">
                  {/* Mobile navigation links */}
                  {[
                    { label: "Home", id: "home", ref: homeRef, icon: Home },
                    {
                      label: "Templates",
                      id: "templates",
                      ref: templatesRef,
                      icon: Layers3,
                    },
                    {
                      label: "Features",
                      id: "features",
                      ref: featuresRef,
                      icon: Sparkles,
                    },
                    {
                      label: "Pricing",
                      id: "pricing",
                      ref: pricingRef,
                      icon: CreditCard,
                    },
                  ].map(({ label, id, ref, icon: Icon }, index) => {
                    const isActive = activeSection === id;

                    return (
                      <motion.button
                        key={id}
                        type="button"
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.055, duration: 0.25 }}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          requestAnimationFrame(() => scrollTo(ref));
                        }}
                        aria-current={isActive ? "location" : undefined}
                        className={cx(
                          "flex min-h-12 w-full items-center justify-between rounded-xl px-4",
                          "text-sm font-bold transition-all duration-200",
                          isActive
                            ? "bg-gradient-to-r from-[#fce5f2] to-[#f1e8fb] text-[#a83d83]"
                            : "text-[#62536b] hover:bg-[#fff1f7] hover:text-[#b33e85]",
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={18} />
                          {label}
                        </span>

                        <ChevronRight
                          size={17}
                          className={cx(
                            "transition-transform duration-200",
                            isActive
                              ? "translate-x-0 text-[#b43e89]"
                              : "text-[#b6a4b8]",
                          )}
                        />
                      </motion.button>
                    );
                  })}

                  {/* Mobile account actions */}
                  <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#f0e4ed] pt-4">
                    {user ? (
                      <Link
                        to={
                          !user
                            ? "/register"
                            : user.role?.trim()?.toLowerCase() === "super-admin"
                              ? "/super-admin/users"
                              : "/client/My-Shop"
                        }
                        className="group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#e64b98] via-[#bd3b9c] to-[#833c9f] px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(184,57,144,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_9px_25px_rgba(184,57,144,0.35)] active:scale-95"
                      >
                        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                        <span className="relative z-10">
                          {user ? "Open dashboard" : "Get started"}
                        </span>

                        <ArrowUpRight
                          size={16}
                          className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    ) : (
                      <Link
                        to="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#ead9e9] bg-white px-2 text-xs font-bold text-[#51445d] sm:text-sm"
                      >
                        <UserRound size={16} />
                        Log in
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
        {/* HERO SECTION */}
        <section
          id="home"
          ref={homeRef}
          className="relative isolate overflow-hidden bg-[#f8e9c9]"
        >
          {/* Animated background */}
          <HeroBackground />

          <div className="relative mx-auto grid max-h-[90vh] min-h-[600px] max-w-[1600px] items-center gap-8 px-2 py-4 sm:px-8 sm:py-16 sm:max-h-[90vh] lg:min-h-[560px] lg:grid-cols-[0.88fr_1.12fr] lg:gap-5 lg:px-12 lg:py-12 xl:px-16">
            {/* LEFT CONTENT */}
            <Reveal className="relative z-20 mx-auto w-full max-w-2xl lg:mx-0">
              <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#141414] sm:text-sm">
                Your store. Your brand.
              </p>
              <motion.h2
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.25,
                      delayChildren: 0.15,
                    },
                  },
                }}
                className="max-w-[620px] text-[clamp(2.65rem,5vw,5rem)] font-bold leading-[0.99] tracking-[-0.065em] text-[#24172c]"
              >
                <motion.span
                  className="block"
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 1.1,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                >
                  Create your own
                </motion.span>

                <motion.span
                  className="mt-0 block text-[#c24f6d]"
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 1.2,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                >
                  online store.
                </motion.span>
              </motion.h2>

              <p className="mt-4 max-w-screen sm:max-w-[440px] text-md leading-6 text-[#1a1a1a] sm:text-xl sm:leading-7">
                Choose a package. Pick a template.
                <br /> Start selling with your own ecommerce website.
              </p>

              <div className="mt-7 flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo(pricingRef)}
                  className="group inline-flex items-center justify-center gap-1 rounded-full bg-[#49334b] px-3 py-3  sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-[#49334b]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#35233a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49334b] focus-visible:ring-offset-2"
                >
                  Choose your package
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo(templatesRef)}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-3 sm:px-4 sm:py-3.5 text-xs sm:text-lg font-bold text-[#aa3f78] transition hover:bg-white/60"
                >
                  Explore templates
                  <ArrowRight size={16} />
                </button>
              </div>

              {/* Hero Trust Features */}
              <div
                className="
  mt-5 flex w-full flex-nowrap
  items-center justify-center
  gap-1 sm:mt-6 sm:justify-start sm:gap-3
"
              >
                {[
                  { icon: Code2, label: "No coding required" },
                  { icon: Smartphone, label: "Mobile-ready" },
                  { icon: TrendingUp, label: "Built to grow" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="
        inline-flex min-h-9 shrink-0
        items-center justify-center gap-1.5
        rounded-full border border-[#eadfe4]
        bg-white/80 px-2.5 py-2
        text-[10px] font-semibold
        text-[#6e5964]
        shadow-[0_2px_8px_rgba(73,51,75,0.04)]
        backdrop-blur-sm
        transition-all duration-200
        hover:border-[#d9a7bb]
        hover:bg-white
        sm:min-h-10 sm:gap-2
        sm:px-3.5 sm:text-xs
      "
                  >
                    <Icon
                      size={14}
                      strokeWidth={1.9}
                      className="shrink-0 text-[#c65d83] sm:h-4 sm:w-4"
                    />

                    <span className="whitespace-nowrap">{label}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* RIGHT STOREFRONT SHOWCASE */}
            <div className="relative mx-auto h-[390px] w-full max-w-[740px] sm:h-[480px] lg:h-[450px] xl:h-[490px]"></div>
          </div>
        </section>
        {/* Three Steps */}
        <section
          className="
  relative overflow-hidden
  border-y border-[#f0e4e9]
  bg-gradient-to-r
  from-[#fffaf0] via-white to-[#fff5f8]
"
        >
          <div
            className="
    mx-auto max-w-8xl
    px-3 py-3
    sm:px-6 sm:py-4
    lg:px-10
  "
          >
            {(() => {
              const steps = [
                {
                  n: "01",
                  title: "Choose a package",
                  subtitle: "Select the right plan",
                  icon: ShoppingBag,
                  tone: "bg-[#fff0c2]",
                  iconColor: "text-[#94630b]",
                  lineColor: "bg-[#f0d68c]",
                },
                {
                  n: "02",
                  title: "Pick a template",
                  subtitle: "Make your store unique",
                  icon: LayoutDashboard,
                  tone: "bg-[#f9e0eb]",
                  iconColor: "text-[#a34e70]",
                  lineColor: "bg-[#e9bfd1]",
                },
                {
                  n: "03",
                  title: "Activate your store",
                  subtitle: "Get ready to sell online",
                  icon: Zap,
                  tone: "bg-[#eae2ff]",
                  iconColor: "text-[#7250b5]",
                  lineColor: "bg-[#d0c0f5]",
                },
              ];

              return (
                <>
                  {/* Mobile carousel */}
                  <MobileStepsCarousel steps={steps} />

                  {/* Desktop and tablet */}
                  <div className="hidden grid-cols-3 items-center sm:grid">
                    {steps.map((step, i) => {
                      const StepIcon = step.icon;

                      return (
                        <Reveal key={step.n} delay={i * 0.1}>
                          <div className="relative flex items-center justify-center gap-3 px-3 py-2 lg:gap-4">
                            <div
                              className={cx(
                                "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl lg:h-14 lg:w-14 lg:rounded-2xl",
                                step.tone,
                              )}
                            >
                              <StepIcon
                                size={23}
                                strokeWidth={2.2}
                                className={step.iconColor}
                              />

                              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-[#49334b] px-1 text-[9px] font-extrabold text-white">
                                {step.n}
                              </span>
                            </div>

                            <div className="min-w-0">
                              <h3 className="text-sm font-extrabold text-[#49334b] lg:text-[15px]">
                                {step.title}
                              </h3>

                              <p className="mt-1 text-xs text-[#887987]">
                                {step.subtitle}
                              </p>
                            </div>

                            {i < 2 && (
                              <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 items-center lg:flex">
                                <span
                                  className={cx(
                                    "h-[2px] w-4 rounded-full",
                                    step.lineColor,
                                  )}
                                />
                                <ArrowRight
                                  size={17}
                                  className="text-[#a34e70]"
                                />
                              </div>
                            )}
                          </div>
                        </Reveal>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </div>
        </section>
        {/* TEMPLATES SECTION — REDESIGNED FROM SCRATCH */}
        <section
          ref={templatesRef}
          id="templates"
          className="relative isolate scroll-mt-24 overflow-hidden bg-[#fffaf8] px-2 py-2 sm:px-5 sm:py-4 lg:px-10 lg:py-6"
        >
          {/* Decorative background */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -right-40 -top-32 h-96 w-96 rounded-full bg-[#f8dce8]/50 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#fcebd2]/60 blur-3xl" />
          </div>

          <div className="mx-auto max-w-[1450px]">
            {/* Heading */}
            <Reveal>
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div className="max-w-4xl">
                  <p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#b04775] sm:text-xs">
                    <span className="h-[2px] w-7 rounded-full bg-[#b04775]" />
                    Ready-made store designs
                  </p>

                  <h2 className="text-3xl font-bold leading-[1.12] tracking-[-0.055em] text-[#17172f] sm:text-4xl md:text-5xl lg:text-[3.7rem]">
                    Find your store’s{" "}
                    <span className="text-[#ad3e76]">perfect look.</span>
                  </h2>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#766d80] sm:text-md sm:leading-7">
                    Professional, responsive templates designed to help your
                    business look its best from day one.
                  </p>
                </div>

                <Link
                  to="/register"
                  className="hidden sm:inline-flex group  w-fit shrink-0 items-center justify-center gap-3 rounded-full border border-[#c6a0b7] bg-white/70 px-5 py-3 text-xs font-bold text-[#503149] transition-all duration-300 hover:border-[#a74375] hover:bg-white hover:shadow-lg sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  View all templates
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </Reveal>

            {/* Responsive Category Filters */}
            <Reveal>
              <div className="relative mt-2 sm:mt-3">
                {/* Mobile horizontal scroll */}
                <div
                  className="
        flex items-center gap-2.5
        overflow-x-auto overflow-y-hidden
        overscroll-x-contain
        scroll-smooth
        py-3 pr-3
        [scrollbar-width:thin]
        [scrollbar-color:#d9bdcc_transparent]
        [&::-webkit-scrollbar]:h-1
        [&::-webkit-scrollbar-track]:bg-transparent
        [&::-webkit-scrollbar-thumb]:rounded-full
        [&::-webkit-scrollbar-thumb]:bg-[#d9bdcc]
        hover:[&::-webkit-scrollbar-thumb]:bg-[#bd91a9]
        sm:flex-wrap sm:overflow-visible
        sm:py-2
      "
                  role="group"
                  aria-label="Filter templates by category"
                >
                  {categories.map((categoryName) => {
                    const selected = activeCategory === categoryName;

                    const categoryIcons = {
                      "All templates": LayoutGrid,
                      All: LayoutGrid,
                      Fashion: Shirt,
                      Grocery: ShoppingCart,
                      Footwear: Footprints,
                      Electronics: Smartphone,
                      Beauty: Sparkles,
                    };

                    const CategoryIcon =
                      categoryIcons[categoryName] || LayoutGrid;

                    return (
                      <button
                        key={categoryName}
                        type="button"
                        onClick={() => setActiveCategory(categoryName)}
                        aria-pressed={selected}
                        className={cx(
                          `
                group inline-flex min-h-10 shrink-0
                items-center justify-center gap-2
                whitespace-nowrap rounded-full border
                px-3.5 py-2 text-xs font-semibold
                transition-all duration-200
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#a74777]
                focus-visible:ring-offset-2
                sm:min-h-11 sm:px-5 sm:text-sm
              `,
                          selected
                            ? `
                  border-[#a43f73]
                  bg-gradient-to-r
                  from-[#a74777] to-[#853b68]
                  text-white
                  shadow-sm shadow-[#a74777]/15
                `
                            : `
                  border-[#eee2e8]
                  bg-white/85
                  text-[#51465e]
                  hover:border-[#d9b1c6]
                  hover:bg-[#fff8fb]
                  active:scale-[0.98]
                `,
                        )}
                      >
                        <CategoryIcon
                          size={15}
                          strokeWidth={1.8}
                          className={cx(
                            "shrink-0 transition-colors",
                            selected ? "text-white" : "text-[#a56c89]",
                          )}
                        />

                        <span>{categoryName}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Subtle mobile scroll hint */}
                <div
                  className="
        pointer-events-none absolute right-0 top-0
        h-full w-5 bg-gradient-to-l
        from-[#fffafc] to-transparent
        sm:hidden
      "
                  aria-hidden="true"
                />
              </div>
            </Reveal>

            {/* Slideshow controls */}
            <div className="mb-4 flex items-center justify-between px-3">
              <p className="text-xs font-medium text-[#83758a] sm:text-sm">
                {isAllTemplates
                  ? `${filteredTemplates.length} store designs to explore`
                  : `${filteredTemplates.length} matching templates`}
              </p>

              {isAllTemplates && filteredTemplates.length > 3 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => slideTemplates(-1)}
                    aria-label="Previous templates"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e8dce5] bg-white text-[#49334b] transition hover:border-[#b04775] hover:bg-[#fff0f5]"
                  >
                    <ChevronLeft size={19} />
                  </button>

                  <button
                    type="button"
                    onClick={() => slideTemplates(1)}
                    aria-label="Next templates"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e8dce5] bg-white text-[#49334b] transition hover:border-[#b04775] hover:bg-[#fff0f5]"
                  >
                    <ChevronRight size={19} />
                  </button>
                </div>
              )}
            </div>

            {/* Responsive Template Gallery */}
            <div
              ref={templatesCarouselRef}
              className={cx(
                "mt-4 min-w-0",
                isAllTemplates
                  ? `
        flex snap-x snap-mandatory
        gap-3 overflow-x-auto overflow-y-hidden
        scroll-smooth px-1 pb-3
        [scrollbar-width:thin]
        [scrollbar-color:#e5cbd9_transparent]
        [&::-webkit-scrollbar]:h-1
        [&::-webkit-scrollbar-thumb]:rounded-full
        [&::-webkit-scrollbar-thumb]:bg-[#e5cbd9]
        sm:gap-5 sm:pb-4
      `
                  : `
        grid grid-cols-1 gap-4
        sm:grid-cols-2 sm:gap-5
        xl:grid-cols-3
      `,
              )}
            >
              {filteredTemplates.map((template, index) => {
                const themes = {
                  rose: {
                    shell: "border-[#f4dce6] bg-[#fff7fa]",
                    badge: "bg-[#fde2ed] text-[#a83d68]",
                    preview: "text-[#a83d68]",
                    glow: "from-[#ffdce8]/40",
                  },
                  sage: {
                    shell: "border-[#e2ebd4] bg-[#f7faf3]",
                    badge: "bg-[#e2f5d9] text-[#23733c]",
                    preview: "text-[#247c42]",
                    glow: "from-[#dff0d1]/50",
                  },
                  lavender: {
                    shell: "border-[#e5ddfb] bg-[#faf8ff]",
                    badge: "bg-[#e8dfff] text-[#6537d5]",
                    preview: "text-[#6735d1]",
                    glow: "from-[#e3d8ff]/50",
                  },
                  peach: {
                    shell: "border-[#f5dfd5] bg-[#fff8f4]",
                    badge: "bg-[#ffe1d2] text-[#a74b25]",
                    preview: "text-[#a74b25]",
                    glow: "from-[#ffdfca]/50",
                  },
                  blue: {
                    shell: "border-[#dce8f7] bg-[#f7faff]",
                    badge: "bg-[#dceafe] text-[#315fa9]",
                    preview: "text-[#315fa9]",
                    glow: "from-[#dceafe]/50",
                  },
                };

                const theme = themes[template.tone] || themes.rose;

                return (
                  <motion.article
                    layout="position"
                    key={template.title}
                    data-template-card
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(index * 0.045, 0.18),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -3 }}
                    className={cx(
                      `
            group relative min-w-0
            overflow-hidden rounded-md border
            p-2 shadow-sm
            transition-shadow duration-300
            hover:shadow-lg
            sm:rounded-2xl sm:p-3
          `,
                      theme.shell,
                      isAllTemplates
                        ? `
              w-[84%] max-w-[340px] shrink-0
              snap-center
              min-[420px]:w-[78%]
              sm:w-[calc(50%-10px)] sm:max-w-none
              sm:snap-start
              xl:w-[calc(33.333%-13.34px)]
            `
                        : "w-full",
                    )}
                  >
                    {/* Subtle pastel glow */}
                    <div
                      className={cx(
                        "pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br to-transparent blur-2xl sm:h-40 sm:w-40",
                        theme.glow,
                      )}
                    />

                    {/* Store preview */}
                    <div className="relative overflow-hidden rounded-xl border border-white/90 bg-white shadow-sm">
                      <img
                        src={template.image}
                        alt={`${template.title} ${template.category} ecommerce store preview`}
                        loading="lazy"
                        decoding="async"
                        className={cx(
                          `
                block w-full object-cover object-top
                transition-transform duration-500 ease-out
                sm:group-hover:scale-[1.02]
              `,
                          isAllTemplates
                            ? "aspect-[1/0.96] min-[420px]:aspect-[1/0.88] sm:aspect-[0.86]"
                            : "aspect-[1/0.95] sm:aspect-[0.86] xl:aspect-[0.9]",
                        )}
                      />

                      {/* Category badge */}
                      <span
                        className={cx(
                          `
                absolute left-0 -top-2
                rounded-full border border-white/80
                px-2.5 py-1 text-[10px]
                font-bold shadow-sm backdrop-blur-md
                sm:text-xs
              `,
                          theme.badge,
                        )}
                      >
                        {template.category}
                      </span>
                    </div>

                    {/* Compact template details */}
                    <div className="relative px-1 pb-1 pt-3 sm:px-1.5 sm:pt-4">
                      <div className="flex min-w-0 items-center justify-between gap-2">
                        <h3 className="min-w-0 flex-1 truncate text-base font-bold tracking-tight text-[#20172d] sm:text-xl">
                          {template.title}
                        </h3>

                        <a
                          href={`https://onlineshop4u.in${template.link}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cx(
                            `
                  inline-flex shrink-0 items-center gap-1
                  rounded-lg px-2 py-1.5
                  text-[11px] font-bold
                  transition-colors hover:bg-white/80
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#a74777]
                  sm:px-3 sm:text-sm
                `,
                            theme.preview,
                          )}
                        >
                          Preview
                          <ArrowUpRight size={14} />
                        </a>
                      </div>

                      <p className="mt-1 line-clamp-2 min-h-0 text-[11px] leading-4 text-[#766d85] sm:text-sm sm:leading-5">
                        {template.description}
                      </p>

                      {/* Compact footer */}
                      <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#eadfe8]/80 pt-2">
                        <span
                          className={cx(
                            `
                  inline-flex min-w-0 items-center gap-1.5
                  rounded-full px-2 py-1
                  text-[10px] font-bold sm:text-xs
                `,
                            theme.badge,
                          )}
                        >
                          <Sparkles size={12} className="shrink-0" />
                          <span className="truncate">{template.category}</span>
                        </span>

                        <span className="shrink-0 text-[9px] font-medium text-[#887b8b] sm:text-xs">
                          Mobile-ready
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}

              {filteredTemplates.length === 0 && (
                <p className="col-span-full w-full rounded-2xl border border-dashed border-[#e6d8e2] p-8 text-center text-sm text-[#786b7b]">
                  No templates in this category yet. Try another category.
                </p>
              )}
            </div>

            {/* Mobile call to action */}
            <div className="mt-4 sm:hidden">
              <Link
                to="/register"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#c6a0b7] bg-white px-5 py-3.5 text-sm font-bold text-[#503149] transition hover:bg-[#fff0f5]"
              >
                Explore all templates
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </section>
        {/* FEATURES SECTION */}
        <section
          ref={featuresRef}
          id="features"
          className="relative isolate scroll-mt-24 overflow-hidden bg-[#fff8f9] px-2 py-6 sm:px-6 sm:py-2 lg:px-10 lg:py-2"
        >
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#f9dce9]/50 blur-3xl" />
            <div className="absolute -bottom-40 -left-28 h-96 w-96 rounded-full bg-[#ffe9d9]/50 blur-3xl" />

            <svg
              className="absolute right-[7%] top-10 hidden h-24 w-40 text-[#e8a2c0]/70 lg:block"
              viewBox="0 0 160 90"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 65 C45 5 80 90 120 35 S150 25 155 10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="5 7"
              />
            </svg>
          </div>

          <div className="mx-auto max-w-[1450px]">
            <Reveal>
              <div className="mb-4 sm:mb-4 lg:mb-4">
                <p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#b04775] sm:text-xs">
                  <span className="h-[2px] w-7 rounded-full bg-[#b04775]" />
                  Everything in one place
                </p>

                <h2 className="max-w-5xl text-3xl font-bold leading-[1.12] tracking-[-0.055em] text-[#17172f] sm:text-3xl md:text-4xl lg:text-[3.3rem]">
                  Built for{" "}
                  <span className="bg-gradient-to-r from-[#df477f] to-[#a51760] bg-clip-text text-transparent">
                    everyday selling.
                  </span>
                </h2>

                <p className="mt-1 max-w-4xl text-sm leading-6 text-[#766d80] sm:text-base sm:leading-7 lg:text-lg">
                  The essential tools to run your online business without
                  juggling disconnected systems.
                </p>
              </div>
            </Reveal>

            {/* Compact Feature Cards */}
            <div className="grid grid-cols-2 gap-2 sm:gap-6 xl:grid-cols-4 xl:gap-6 px-2">
              {featureCards.map((feature, index) => {
                const tones = {
                  yellow: {
                    card: "border-[#f4e5a9] bg-[#fff4ca]",
                    accent: "text-[#94620b]",
                    glow: "bg-[#f9dc78]/25",
                  },
                  lavender: {
                    card: "border-[#e5dcfb] bg-[#f0eaff]",
                    accent: "text-[#6741a5]",
                    glow: "bg-[#cbb4ff]/25",
                  },
                  peach: {
                    card: "border-[#f9dfd0] bg-[#ffede3]",
                    accent: "text-[#a44922]",
                    glow: "bg-[#ffc7a6]/25",
                  },
                  green: {
                    card: "border-[#d9f1d8] bg-[#e9fbe7]",
                    accent: "text-[#16804b]",
                    glow: "bg-[#a5e8a7]/25",
                  },
                };

                const tone = tones[feature.tone] || tones.yellow;

                return (
                  <Reveal key={feature.title} delay={index * 0.06}>
                    <motion.article
                      whileHover={{ y: -3 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 24,
                      }}
                      className={cx(
                        "group relative flex h-full min-w-0 flex-col overflow-hidden rounded-sm border p-0 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-0 xl:rounded-sm",
                        tone.card,
                      )}
                    >
                      {/* Background glow */}
                      <div
                        aria-hidden="true"
                        className={cx(
                          "pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full blur-2xl",
                          tone.glow,
                        )}
                      />

                      {/* Compact landscape image */}
                      <div className="relative aspect-[1.45/1] w-full overflow-hidden rounded-sm bg-white/45 sm:aspect-[1.55/1] xl:aspect-[1.35/1]">
                        <motion.img
                          src={feature.image}
                          alt={feature.alt}
                          loading="lazy"
                          decoding="async"
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.4, delay: index * 0.04 }}
                          className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03] sm:p-1.5"
                        />
                      </div>

                      {/* Title and arrow */}
                      <div className="relative flex min-w-0 items-center justify-between gap-1.5 pt-0 px-2">
                        <h3 className="min-w-0 text-[12px] font-extrabold leading-snug tracking-tight text-[#32243a] sm:text-sm xl:text-[13px]">
                          {feature.title}
                        </h3>

                        <span
                          className={cx(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/75 transition-colors duration-300 group-hover:bg-white",
                            tone.accent,
                          )}
                          aria-hidden="true"
                        >
                          <ArrowRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                          />
                        </span>
                      </div>

                      {/* Short description */}
                      <p className="relative mt-1 text-[10px] leading-[1.5] text-[#756a79] sm:text-xs px-2">
                        {feature.desc}
                      </p>
                    </motion.article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
        {/* =========================================================
    ONLINE SHOP 4U — PLATFORM SHOWCASE SECTION
========================================================= */}
        <section
          id="platform"
          className="relative isolate overflow-hidden bg-[#fff9f7] py-6 sm:py-6 lg:py-6"
        >
          {/* Background atmosphere */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -left-40 top-10 h-[380px] w-[380px] rounded-full bg-[#f9dce8]/50 blur-[100px]" />
            <div className="absolute -right-40 top-40 h-[420px] w-[420px] rounded-full bg-[#fbe6d2]/60 blur-[110px]" />
            <div className="absolute bottom-0 left-[35%] h-72 w-72 rounded-full bg-[#eee5ff]/40 blur-[100px]" />
          </div>

          <div className="mx-auto max-w-[1350px] px-2 sm:px-2 lg:px-2">
            {/* ================= SECTION INTRO ================= */}
            <Reveal>
              <div className="mx-start mb-2 max-w-8xl text-start sm:mb-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#f0dce7] bg-white/80 px-4 py-2 shadow-sm">
                  <Sparkles size={15} className="text-[#c0527d]" />
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#a34e70] sm:text-xs">
                    Your business, made simpler
                  </span>
                </div>

                <h2 className="mt-2 text-2xl font-bold leading-[1.04] tracking-[-0.055em] text-[#302139] sm:text-4xl lg:text-5xl">
                  Everything your online store
                  <span className="block bg-gradient-to-r from-[#d34d7b] via-[#b34b83] to-[#8151a0] bg-clip-text text-transparent">
                    needs to grow.
                  </span>
                </h2>

                <p className="mx-start mt-2 max-w-2xl text-sm leading-5 text-[#817283] sm:text-lg sm:leading-6">
                  Create your storefront, showcase your products and manage your
                  business from one connected ecommerce platform.
                </p>
              </div>
            </Reveal>

            {/* ================= MAIN SHOWCASE ================= */}
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12 xl:gap-20">
              {/* LEFT: PRODUCT VISUAL */}
              <Reveal>
                <motion.div
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="relative mx-auto w-full max-w-[560px]"
                >
                  {/* Visual background */}
                  <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-[#f9d8e6]/70 via-[#ffe9d9]/70 to-[#eee3ff]/60 blur-[55px]" />

                  {/* Soft visual frame */}
                  <div className="relative overflow-hidden rounded-[30px] border border-white/80 bg-gradient-to-br from-[#fff0f1]/90 via-[#fff8f2]/90 to-[#f7ecff]/80 p-2 shadow-[0_25px_80px_rgba(73,51,75,0.10)] sm:rounded-[38px] sm:p-5">
                    {/* Top label */}
                    <div className="relative z-10 flex items-center justify-between gap-2 px-2 pt-2 sm:px-3">
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#b34e78]">
                          Your digital storefront
                        </p>
                        <p className="mt-1 text-xs font-bold text-[#49334b] sm:text-sm">
                          Made to impress customers
                        </p>
                      </div>

                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#a74777] shadow-sm">
                        <Store size={19} />
                      </span>
                    </div>

                    {/* Main transparent artwork */}
                    <motion.div
                      animate={{ y: [0, -7, 0] }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="relative z-[1] mx-auto -mt-1 w-full"
                    >
                      <img
                        src={StoreShowcase}
                        alt="OnlineShop4U mobile storefront with products, shopping cart and ecommerce features"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="mx-auto block h-auto max-h-[530px] w-full select-none object-contain drop-shadow-[0_20px_25px_rgba(196,83,125,0.12)]"
                      />
                    </motion.div>

                    {/* Bottom visual label */}
                    <div className="relative z-10 mx-2 mb-2 flex items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/75 p-3 shadow-sm backdrop-blur-xl sm:mx-3 sm:p-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f9e5ee] text-[#b34e78]">
                          <Smartphone size={18} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-[#49334b]">
                            Mobile-ready shopping
                          </p>
                          <p className="mt-0.5 text-[10px] text-[#928494]">
                            A smooth experience on every screen
                          </p>
                        </div>
                      </div>

                      <CheckCircle2
                        size={19}
                        className="shrink-0 text-[#37a477]"
                      />
                    </div>
                  </div>

                  {/* Floating feature badge */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute -right-1 -bottom-12 sm:top-[15%] z-20 flex items-center gap-2 rounded-2xl border border-white bg-white/95 px-3 py-2.5 shadow-[0_12px_35px_rgba(73,51,75,0.12)] sm:-right-5 sm:px-4 h-fit"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff0d9] text-[#bd7a24]">
                      <ShoppingBag size={18} />
                    </span>
                    <div>
                      <p className="text-[10px] font-extrabold text-[#49334b] sm:text-xs">
                        Your own store
                      </p>
                      <p className="text-[9px] text-[#948697] sm:text-[10px]">
                        Your brand, your way
                      </p>
                    </div>
                  </motion.div>

                  {/* Decorative glow bubble */}
                  <motion.div
                    animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.9, 0.5] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute -bottom-3 -left-3 h-16 w-16 rounded-full border border-[#edb5ca]/60 bg-[#f9dce8]/30 blur-[1px]"
                  />
                </motion.div>
              </Reveal>

              {/* RIGHT: FEATURE STORY */}
              <Reveal delay={0.12}>
                <div className="min-w-0">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#b34e78] sm:text-xs">
                    Everything works together
                  </span>

                  <h3 className="mt-3 max-w-xl text-2xl font-black leading-[1.12] tracking-[-0.045em] text-[#302139] sm:text-3xl lg:text-[38px]">
                    From your first product to your next big order.
                  </h3>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-[#817283] sm:text-base sm:leading-8">
                    Running an online store shouldn't mean managing disconnected
                    tools. Bring your storefront, products, orders and customer
                    experience together with OnlineShop4U.
                  </p>

                  {/* Feature rows */}
                  <div className="mt-7 space-y-3 sm:mt-9">
                    {[
                      {
                        icon: Palette,
                        title: "Make your store look like your brand",
                        description:
                          "Choose a design template and create a storefront that reflects your business.",
                        tone: "bg-[#f9e5ee] text-[#b34e78]",
                      },
                      {
                        icon: Package,
                        title: "Keep your products organized",
                        description:
                          "Manage product listings, images, categories and your store catalog.",
                        tone: "bg-[#fff0d9] text-[#b47720]",
                      },
                      {
                        icon: ShoppingCart,
                        title: "Manage orders with confidence",
                        description:
                          "Keep track of customer purchases and your order workflow.",
                        tone: "bg-[#eee7ff] text-[#7953b5]",
                      },
                      {
                        icon: CreditCard,
                        title: "Connect your payment options",
                        description:
                          "Integrate supported payment methods for your checkout experience.",
                        tone: "bg-[#e4f5e9] text-[#29875a]",
                      },
                    ].map((feature, index) => {
                      const FeatureIcon = feature.icon;

                      return (
                        <motion.div
                          key={feature.title}
                          initial={{ opacity: 0, x: 18 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.5,
                            delay: index * 0.09,
                            ease: "easeOut",
                          }}
                          whileHover={{ x: 4 }}
                          className="group flex min-w-0 items-start gap-3.5 rounded-2xl border border-[#f0e5eb] bg-white/80 p-3.5 transition-all duration-300 hover:border-[#e4bfd0] hover:bg-white hover:shadow-[0_10px_30px_rgba(73,51,75,0.06)] sm:gap-4 sm:p-4"
                        >
                          <span
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ${feature.tone}`}
                          >
                            <FeatureIcon size={20} strokeWidth={1.9} />
                          </span>

                          <div className="min-w-0 flex-1">
                            <h4 className="text-xs font-extrabold leading-5 text-[#49334b] sm:text-sm">
                              {feature.title}
                            </h4>
                            <p className="mt-1 text-[11px] leading-5 text-[#8b7e8d] sm:text-xs sm:leading-6">
                              {feature.description}
                            </p>
                          </div>

                          <ArrowUpRight
                            size={16}
                            className="mt-1 shrink-0 text-[#c18ba2] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                          />
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* CTA */}
                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <Link
                      to="/register"
                      className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#49334b] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#49334b]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#35233a] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a74777] focus-visible:ring-offset-2"
                    >
                      Build your online store
                      <ArrowUpRight
                        size={17}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>

                    <p className="flex items-center justify-center gap-2 text-[11px] font-medium text-[#8b7e8d] sm:justify-start">
                      <ShieldCheck
                        size={16}
                        className="shrink-0 text-[#b34e78]"
                      />
                      Simple setup. Built for everyday selling.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* ================= BOTTOM THREE PILLARS ================= */}
            <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[#eddee7] pt-4 sm:grid-cols-3 sm:gap-5 lg:mt-3">
              {[
                {
                  icon: MonitorSmartphone,
                  title: "Sell on every screen",
                  description:
                    "Give customers a responsive shopping experience.",
                  tone: "bg-[#f9e5ee] text-[#b34e78]",
                },
                {
                  icon: Boxes,
                  title: "Manage in one place",
                  description: "Keep your store essentials organized.",
                  tone: "bg-[#fff0d9] text-[#b47720]",
                },
                {
                  icon: TrendingUp,
                  title: "Grow your brand",
                  description: "Build a recognizable online presence.",
                  tone: "bg-[#eee7ff] text-[#7953b5]",
                },
              ].map((item, index) => {
                const PillarIcon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className="flex items-center gap-3 rounded-2xl border border-[#f0e5eb] bg-white/70 p-4 sm:border-transparent sm:bg-transparent sm:p-3"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.tone}`}
                    >
                      <PillarIcon size={20} />
                    </span>

                    <div className="min-w-0">
                      <h4 className="text-xs font-extrabold text-[#49334b] sm:text-sm">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[10px] leading-5 text-[#8b7e8d] sm:text-xs">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
        {/* PRICING SECTION */}
        <section
          ref={pricingRef}
          id="pricing"
          className="relative isolate scroll-mt-24 overflow-hidden bg-[#fffaf8] px-4 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-4"
        >
          {/* Background decoration */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            aria-hidden="true"
          >
            <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#ffe9d6]/60 blur-3xl" />
            <div className="absolute right-[-100px] top-40 h-96 w-96 rounded-full bg-[#f0defe]/50 blur-3xl" />
            <div className="absolute bottom-[-150px] left-[38%] h-80 w-80 rounded-full bg-[#f9dce8]/40 blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl">
            {/* Heading */}
            <Reveal>
              <div className=" max-w-7xl text-start sm:block hidden">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#eed9e5] bg-white/80 px-4 py-2 shadow-sm">
                  <Sparkles size={15} className="text-[#ad4776]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a34e70] sm:text-xs">
                    Simple, transparent pricing
                  </span>
                </div>

                <h2 className="mt-1 text-3xl font-bold leading-[1.12] tracking-[-0.055em] text-[#25172e] sm:text-4xl md:text-5xl lg:text-5xl">
                  Choose your{" "}
                  <span className="bg-gradient-to-r from-[#d84b80] to-[#9341a2] bg-clip-text text-transparent">
                    perfect plan.
                  </span>
                </h2>
              </div>
            </Reveal>
            <Reveal>
              <div className=" max-w-7xl text-start sm:hidden block">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#eed9e5] bg-white/80 px-4 py-2 shadow-sm">
                  <Sparkles size={15} className="text-[#ad4776]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a34e70] sm:text-xs">
                    Simple, transparent pricing
                  </span>
                </div>

                <h2 className="mt-1 text-3xl font-bold leading-[1.12] tracking-[-0.055em] text-[#25172e] sm:text-4xl md:text-5xl lg:text-5xl">
                  Choose your{" "}
                  <span className="bg-gradient-to-r from-[#d84b80] to-[#9341a2] bg-clip-text text-transparent">
                    perfect plan.
                  </span>
                </h2>
              </div>
            </Reveal>
            <div>
              <p className=" mt-2 max-w-2xl text-sm leading-7 text-[#776b80] sm:text-base sm:leading-6">
                Everything you need to launch and grow your online business.
                Start with the right package and scale when you are ready.
              </p>

              {/* Reassurance points */}
              <div className="mt-2 flex flex-wrap items-center justify-start gap-x-5 gap-y-2 text-xs font-semibold text-[#65566e]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  Responsive storefront
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  Flexible plans
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  Room to grow
                </span>
              </div>
            </div>
            {/* Pricing controls */}
            <Reveal delay={0.1}>
              <div className=" mt-2 max-w-7xl rounded-[10px] border border-[#eee2e9] bg-white/85 p-3 shadow-[0_12px_45px_-30px_rgba(70,42,75,0.25)] backdrop-blur sm:mt-2 sm:p-2">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  {/* Billing interval */}
                  <div className="min-w-0">
                    <p className="mb-2.5 px-1 text-xs font-extrabold text-[#3a2a41]">
                      Billing interval
                    </p>

                    <div
                      className="grid grid-cols-2 gap-4 rounded-sm bg-[#f6f0f4] p-1"
                      role="group"
                      aria-label="Billing interval"
                    >
                      <button
                        type="button"
                        onClick={() => setYearly(false)}
                        aria-pressed={!yearly}
                        className={cx(
                          "rounded-sm px-3 py-3 text-xs font-bold transition-all duration-300 sm:px-5 sm:text-sm",
                          !yearly
                            ? "bg-[#49334b] text-white shadow-md border border-[#49334b]"
                            : "text-[#817287] hover:text-[#49334b]  border border-gray-300",
                        )}
                      >
                        Monthly
                      </button>

                      <button
                        type="button"
                        onClick={() => setYearly(true)}
                        aria-pressed={yearly}
                        className={cx(
                          "rounded-sm px-3 py-3 text-xs font-bold transition-all duration-300 sm:px-5 sm:text-sm",
                          yearly
                            ? "bg-[#49334b] text-white shadow-md"
                            : "text-[#817287] hover:text-[#49334b]",
                        )}
                      >
                        Annually
                        <span
                          className={cx(
                            "ml-1.5 inline-block text-[9px] sm:text-[10px]",
                            yearly ? "text-[#f9d9e8]" : "text-emerald-700",
                          )}
                        >
                          Save more
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Product type */}
                  <div className="min-w-0 flex-1 lg:max-w-[530px]">
                    <p className="mb-2.5 px-1 text-xs font-extrabold text-[#3a2a41]">
                      Choose your solution
                    </p>

                    <div
                      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                      role="group"
                      aria-label="Product type"
                    >
                      <button
                        type="button"
                        onClick={() => setProductType("store")}
                        aria-pressed={productType === "store"}
                        className={cx(
                          "flex min-h-[54px] min-w-0 items-center gap-3 rounded-sm border px-3 py-3 text-left transition-all duration-300 sm:px-4",
                          productType === "store"
                            ? "border-[#d7b1c7] bg-[#fff0f6] shadow-sm"
                            : "border-[#eee5ec] bg-white hover:border-[#ddc6d5]",
                        )}
                      >
                        <span
                          className={cx(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                            productType === "store"
                              ? "bg-[#49334b] text-white"
                              : "bg-[#f5edf3] text-[#71566f]",
                          )}
                        >
                          <ShoppingBag size={18} />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-extrabold text-[#36263d] sm:text-sm">
                            Ecommerce store
                          </span>
                          <span className="mt-1 block text-[10px] text-[#897c8f]">
                            Build your online shop
                          </span>
                        </span>

                        {productType === "store" && (
                          <CheckCircle2
                            size={17}
                            className="shrink-0 text-[#a34e70]"
                          />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setProductType("app")}
                        aria-pressed={productType === "app"}
                        className={cx(
                          "flex min-h-[54px] min-w-0 items-center gap-3 rounded-sm border px-3 py-3 text-left transition-all duration-300 sm:px-4",
                          productType === "app"
                            ? "border-[#d5c5f0] bg-[#f4efff] shadow-sm"
                            : "border-[#eee5ec] bg-white hover:border-[#d8c9ed]",
                        )}
                      >
                        <span
                          className={cx(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                            productType === "app"
                              ? "bg-[#6b4a96] text-white"
                              : "bg-[#f0eafb] text-[#71579a]",
                          )}
                        >
                          <Smartphone size={18} />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-extrabold text-[#36263d] sm:text-sm">
                            Store + Android app
                          </span>
                          <span className="mt-1 block text-[10px] text-[#897c8f]">
                            Extend your mobile reach
                          </span>
                        </span>

                        {productType === "app" && (
                          <CheckCircle2
                            size={17}
                            className="shrink-0 text-[#7853a6]"
                          />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
            {/* Responsive Plan Cards */}
            <div className="mx-auto mt-5 max-w-7xl sm:mt-6">
              {/* MOBILE — Swipe + Auto Pricing Carousel */}
              <div
                className="sm:hidden"
                onMouseEnter={() => setIsPlanPaused(true)}
                onMouseLeave={() => setIsPlanPaused(false)}
              >
                {displayedPlans.length > 0 && (
                  <>
                    <div className="mx-auto max-w-[390px] overflow-hidden px-2 pt-3">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={`${displayedPlans[activePlanIndex].name}-${productType}`}
                          drag={displayedPlans.length > 1 ? "x" : false}
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={0.2}
                          dragDirectionLock
                          onDragStart={() => setIsPlanPaused(true)}
                          onDragEnd={(event, info) => {
                            const swipeDistance = info.offset.x;
                            const swipeVelocity = info.velocity.x;

                            if (swipeDistance < -45 || swipeVelocity < -400) {
                              changePlan(1);
                            } else if (
                              swipeDistance > 45 ||
                              swipeVelocity > 400
                            ) {
                              changePlan(-1);
                            }

                            setIsPlanPaused(false);
                          }}
                          initial={{
                            opacity: 0,
                            x: shouldReduceMotion ? 0 : 45,
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
                          }}
                          exit={{
                            opacity: 0,
                            x: shouldReduceMotion ? 0 : -45,
                          }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="w-full touch-pan-y cursor-grab active:cursor-grabbing"
                        >
                          <PlanCard
                            plan={displayedPlans[activePlanIndex]}
                            productType={productType}
                            yearly={yearly}
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Navigation */}
                    {displayedPlans.length > 1 && (
                      <div className="mt-4 flex items-center justify-center gap-4">
                        <button
                          type="button"
                          aria-label="Previous plan"
                          onClick={() => {
                            changePlan(-1);
                            setIsPlanPaused(true);
                          }}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#eadce6] bg-white text-[#a34e70] active:scale-95"
                        >
                          <ChevronLeft size={18} />
                        </button>

                        {/* Indicators */}
                        <div className="flex items-center gap-2">
                          {displayedPlans.map((plan, index) => (
                            <button
                              key={plan.name}
                              type="button"
                              aria-label={`View ${plan.name}`}
                              aria-current={
                                activePlanIndex === index ? "true" : undefined
                              }
                              onClick={() => {
                                setActivePlanIndex(index);
                                setIsPlanPaused(true);
                              }}
                              className={cx(
                                "h-1.5 rounded-full transition-all duration-300",
                                activePlanIndex === index
                                  ? "w-7 bg-[#a34e70]"
                                  : "w-1.5 bg-[#e6cedb]",
                              )}
                            />
                          ))}
                        </div>

                        <button
                          type="button"
                          aria-label="Next plan"
                          onClick={() => {
                            changePlan(1);
                            setIsPlanPaused(true);
                          }}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#eadce6] bg-white text-[#a34e70] active:scale-95"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </div>
                    )}

                    <p className="mt-2 text-center text-[10px] font-medium text-[#9a8997]">
                      {activePlanIndex + 1} of {displayedPlans.length} plans
                      <span className="mx-1.5">·</span>
                      Swipe to explore
                    </p>
                  </>
                )}
              </div>
              {/* TABLET + DESKTOP — Pricing Grid */}
              <div
                className={cx(
                  "hidden items-stretch gap-5 sm:grid xl:gap-6",
                  displayedPlans.length === 1
                    ? "mx-auto max-w-md grid-cols-1"
                    : displayedPlans.length === 2
                      ? "mx-auto max-w-4xl grid-cols-2"
                      : displayedPlans.length === 3
                        ? "grid-cols-2 xl:grid-cols-3"
                        : "grid-cols-2 xl:grid-cols-4",
                )}
              >
                {displayedPlans.map((plan) => (
                  <PlanCard
                    key={`${plan.name}-${productType}`}
                    plan={plan}
                    productType={productType}
                    yearly={yearly}
                  />
                ))}
              </div>

              {/* Empty state */}
              {displayedPlans.length === 0 && (
                <div className="rounded-3xl border border-dashed border-[#e7d8e3] bg-white/80 px-5 py-14 text-center">
                  <ShoppingBag size={30} className="mx-auto text-[#ad4776]" />

                  <h3 className="mt-4 text-lg font-extrabold text-[#2b1d33]">
                    No plans available
                  </h3>

                  <p className="mt-2 text-sm text-[#817487]">
                    Please check back later or contact our team.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
        {/* Final CTA */}
        <section className="relative isolate overflow-hidden bg-[#fff0c9] px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
          {/* Animated background shapes */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <motion.div
              animate={{
                x: [0, 25, 0],
                y: [0, -18, 0],
                scale: [1, 1.12, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-10 -top-24 h-56 w-56 rounded-full bg-[#f8d9e4] blur-[2px]"
            />

            <motion.div
              animate={{
                x: [0, -25, 0],
                y: [0, 20, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-32 -right-12 h-64 w-64 rounded-full bg-[#f8d9e4]"
            />

            <motion.div
              animate={{
                rotate: [0, 180, 360],
                y: [0, -8, 0],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute right-[30%] top-5 hidden h-10 w-10 rounded-xl border border-white/70 bg-white/20 sm:block"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 sm:flex-row sm:items-center"
          >
            <div>
              <motion.p
                animate={{ opacity: [0.75, 1, 0.75] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-xs font-bold uppercase tracking-[0.18em] text-[#8b5c76]"
              >
                Ready when you are
              </motion.p>

              <h2 className="mt-2 text-2xl font-black tracking-[-0.05em] text-[#26182e] sm:text-4xl ">
                Your next store{" "}
                <span className="relative inline-block">
                  <motion.span
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="bg-gradient-to-r from-[#a34e70] via-[#d15c8d] to-[#49334b] bg-[length:200%_auto] bg-clip-text text-transparent"
                  >
                    starts here.
                  </motion.span>
                </span>
              </h2>
            </div>

            {/* Animated CTA button */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto"
            >
              <Link
                to={
                  !user
                    ? "/register"
                    : user.role?.trim()?.toLowerCase() === "super-admin"
                      ? "/super-admin/users"
                      : "/client/My-Shop"
                }
                className="group relative mx-auto inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[#49334b] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#49334b]/20 transition-colors duration-300 hover:bg-[#35233a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a34e70] focus-visible:ring-offset-4 sm:w-auto"
              >
                {/* Continuous light sweep */}
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ["-150%", "250%"] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 1.2,
                  }}
                  className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                <span className="relative">
                  {user ? "Open dashboard" : "Get started"}
                </span>

                <motion.span
                  className="relative"
                  animate={{ x: [0, 3, 0], y: [0, -2, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <ArrowUpRight size={16} />
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* PREMIUM FOOTER — ONLINE SHOP4U */}
        <footer
          className="relative isolate overflow-hidden border-t border-[#eadce9] bg-gradient-to-br from-[#fff8f6] via-[#f8eff8] to-[#f2eafa]"
          style={{
            backgroundImage: `url(${footerBackImage})`,
          }}
        >
          {/* Decorative background artwork */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            aria-hidden="true"
          >
            {/* Main ambient glows */}
            <div className="absolute -right-32 -top-36 h-[420px] w-[420px] rounded-full bg-[#e64b98]/10 blur-[100px]" />

            <div className="absolute -left-32 top-1/3 h-[380px] w-[380px] rounded-full bg-[#833c9f]/10 blur-[100px]" />

            <div className="absolute bottom-[-180px] right-[25%] h-[360px] w-[360px] rounded-full bg-[#f2c7a5]/20 blur-[100px]" />

            {/* Subtle grid texture */}
            <div
              className="absolute inset-0 opacity-[0.16]"
              style={{
                backgroundImage:
                  "radial-gradient(#a47a9d 0.7px, transparent 0.7px)",
                backgroundSize: "22px 22px",
                maskImage: "linear-gradient(to bottom, black, transparent 90%)",
              }}
            />

            {/* Decorative curved shapes */}
            <div className="absolute -right-20 top-10 h-72 w-72 rounded-full border border-[#b879aa]/10" />
            <div className="absolute -right-10 top-20 h-52 w-52 rounded-full border border-[#b879aa]/10" />
            <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full border border-[#e64b98]/10" />
          </div>

          <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
            {/* Main footer content */}
            <div
              className="
      grid grid-cols-2 gap-x-5 gap-y-7
      py-7
      sm:grid-cols-3 sm:gap-x-8 sm:gap-y-8 sm:py-9
      lg:grid-cols-12 lg:gap-8 lg:py-10
    "
            >
              {/* Brand */}
              <div className="col-span-2 sm:col-span-3 lg:col-span-4">
                <Link
                  to="/"
                  aria-label="OnlineShop4U homepage"
                  className="inline-flex items-center gap-2"
                >
                  <img
                    src={logo}
                    alt="OnlineShop4U"
                    width="150"
                    height="40"
                    className="h-9 w-auto max-w-[150px] object-contain"
                  />

                  <span className="text-xl font-extrabold tracking-tight text-[#49334b]">
                    OnlineShop4U
                  </span>
                </Link>

                <p className="mt-2.5 max-w-sm text-xs leading-6 text-[#2f2e30] sm:text-sm">
                  Build your online store with ready-made designs and simple
                  tools to manage products, orders and customers — all in one
                  place.
                </p>

                {/* Compact support link */}
                <a
                  href="mailto:support@onlineshop4u.in"
                  className="
            group mt-3 inline-flex max-w-full
            items-center gap-2.5 rounded-xl
            border border-[#eee0e8] bg-white/75
            px-3 py-2
            transition-all duration-200
            hover:border-[#d8b4c9] hover:bg-white
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-[#a34e70]
          "
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f8e7ef] text-[#a34e70]">
                    <Mail size={15} />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-[#99899a]">
                      Need assistance?
                    </span>
                    <span className="block truncate text-xs font-bold text-[#49334b]">
                      support@onlineshop4u.in
                    </span>
                  </span>

                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-[#a34e70] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

              {/* Explore */}
              <div className="lg:col-span-2 lg:col-start-6">
                <h2 className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#49334b]">
                  Explore
                </h2>

                <nav
                  aria-label="Footer navigation"
                  className="mt-3 flex flex-col items-start gap-2.5"
                >
                  {[
                    { label: "Templates", ref: templatesRef },
                    { label: "Features", ref: featuresRef },
                    { label: "Pricing", ref: pricingRef },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => scrollTo(item.ref)}
                      className="text-xs text-[#39373b] transition-colors hover:text-[#a34e70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a34e70] sm:text-sm"
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Account */}
              <div className="lg:col-span-2">
                <h2 className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#49334b]">
                  Your account
                </h2>

                <nav
                  aria-label="Account navigation"
                  className="mt-3 flex flex-col items-start gap-2.5"
                >
                  <Link
                    to="/login"
                    className="text-xs text-[#242325] transition-colors hover:text-[#a34e70] sm:text-sm"
                  >
                    Log in
                  </Link>

                  <Link
                    to="/register"
                    className="text-xs text-[#363338] transition-colors hover:text-[#a34e70] sm:text-sm"
                  >
                    Create an account
                  </Link>
                  <Link
                    to={
                      !user
                        ? "/register"
                        : user.role?.trim()?.toLowerCase() === "super-admin"
                          ? "/super-admin/users"
                          : "/client/My-Shop"
                    }
                    className="
    mt-1 inline-flex items-center gap-1.5
    rounded-full bg-[#49334b]
    px-3 py-2 text-[11px] font-bold text-white
    transition-all duration-200 hover:bg-[#35233a]
    hover:shadow-md active:scale-95
    focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-[#a34e70]
  "
                  >
                    {user ? "Dashboard" : "Get started"}
                    <ArrowUpRight size={13} />
                  </Link>
                </nav>
              </div>

              {/* Legal */}
              <div className="lg:col-span-2">
                <h2 className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#49334b]">
                  Legal
                </h2>

                <nav
                  aria-label="Legal navigation"
                  className="mt-3 flex flex-col items-start gap-2.5"
                >
                  <Link
                    to="/privacy-policy"
                    className="text-xs text-[#786c80] transition-colors hover:text-[#a34e70] sm:text-sm"
                  >
                    Privacy policy
                  </Link>

                  <Link
                    to="/terms-and-conditions"
                    className="text-xs text-[#786c80] transition-colors hover:text-[#a34e70] sm:text-sm"
                  >
                    Terms & conditions
                  </Link>
                </nav>
              </div>
            </div>

            {/* Bottom copyright bar */}
            <div
              className="
      flex flex-col items-center justify-between
      gap-2 border-t border-[#eadfe7]
      py-3 text-center
      sm:flex-row sm:gap-3 sm:text-left
    "
            >
              <p className="text-[10px] leading-5 text-[#8b7e8e] sm:text-[11px]">
                © {new Date().getFullYear()} OnlineShop4U. All rights reserved.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[10px] text-[#8b7e8e] sm:text-[11px]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Your business, your brand
                </span>

                <a
                  href="mailto:support@onlineshop4u.in"
                  className="transition-colors hover:text-[#a34e70]"
                >
                  Contact support
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
