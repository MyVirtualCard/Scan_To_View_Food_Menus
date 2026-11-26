import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Store,
  BadgeCheck,
  Phone,
  MapPin,
  Home,
  Grid3X3,
  TrendingUp,
  MessageCircle,
  ShieldCheck,
  Truck,
  Headphones,
  ChevronUp,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

const Footer = ({ Shop = {}, DynamicStyling = {}, Categories = [] }) => {
  const [showTop, setShowTop] = useState(false);
  const reduceMotion = useReducedMotion();

  const username = Shop?.shopUsername || Shop?.username || "";

  const shopName = Shop?.shopName || "Our Store";
  const description =
    Shop?.description ||
    "Discover quality products, great deals and a better shopping experience.";

  const phone = Shop?.phone || Shop?.mobile || Shop?.contactNumber || "";

  const address =
    Shop?.address?.fullAddress ||
    Shop?.address ||
    Shop?.location?.address ||
    "";

  const city = Shop?.city || Shop?.address?.city || Shop?.location?.city || "";

  const logo = Shop?.logo?.url || Shop?.logo || "";

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    "#087443";

  const currentYear = new Date().getFullYear();

  const phoneDigits = String(phone).replace(/\D/g, "");

  const whatsappNumber = phoneDigits.startsWith("0")
    ? phoneDigits.slice(1)
    : phoneDigits;

  const shopUrl = username ? `/${username}` : "/";

  const exploreLinks = [
    { name: "Home", href: shopUrl, icon: Home },
    { name: "Categories", href: `${shopUrl}/categories`, icon: Grid3X3 },
    { name: "Top Picks", href: `${shopUrl}/products`, icon: TrendingUp },
  ];

  const socialLinks = [
    {
      name: "WhatsApp",
      href: whatsappNumber ? `https://wa.me/${whatsappNumber}` : null,
    },
  ];

  const trustFeatures = [
    {
      icon: ShieldCheck,
      label: "Safe & Secure Payments",
    },
    {
      icon: BadgeCheck,
      label: "Verified Trusted Store",
    },
    {
      icon: Truck,
      label: Shop?.freeDelivery
        ? `Free delivery on orders above ₹${Shop.freeDelivery}`
        : "Reliable Product Delivery",
    },
    {
      icon: Headphones,
      label: "Customer Support Available",
    },
  ];

  // Show scroll-to-top after scrolling
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 250);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <footer
      className="relative w-full overflow-hidden text-white"
      style={{
        background: `linear-gradient(115deg, ${primaryColor}, #91ad7c)`,
      }}
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-28 h-64 w-64 rounded-full bg-white/[0.06] blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-black/[0.04] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 pb-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        {/* Main footer */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8 lg:grid-cols-[1.25fr_0.9fr_1.05fr_1.1fr] lg:gap-10"
        >
          {/* Store Information */}
          <motion.div variants={itemVariants} className="min-w-0">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-white/15">
                {logo ? (
                  <img
                    src={logo}
                    alt={`${shopName} logo`}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <Store size={21} />
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h3 className="truncate text-sm font-extrabold sm:text-base">
                    {shopName}
                  </h3>
                  {Shop?.isVerified && (
                    <BadgeCheck
                      size={15}
                      className="shrink-0 text-blue-200"
                      fill="#2563eb"
                    />
                  )}
                </div>

                <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  {Shop?.isOpen === false ? "CLOSED" : "OPEN"}
                </div>
              </div>
            </div>

            <p className="max-w-sm text-xs leading-[1.8] text-white/90">
              {description}
            </p>

            {(Shop?.businessType || city) && (
              <p className="mt-3 flex items-center gap-1.5 text-[10px] font-medium text-white/75">
                <MapPin size={12} />
                {[Shop?.businessType, city].filter(Boolean).join(" · ")}
              </p>
            )}
          </motion.div>

          {/* Explore */}
          <motion.div variants={itemVariants} className="min-w-0">
            <h4 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-white">
              Explore
            </h4>

            <ul className="space-y-3">
              {exploreLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-xs text-white transition-colors hover:text-yellow-300"
                    >
                      <Icon
                        size={14}
                        className="opacity-100 transition-transform group-hover:translate-x-1 group-hover:opacity-100"
                      />
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants} className="min-w-0">
            <h4 className="mb-4 text-xs font-extrabold uppercase tracking-wider">
              Contact Us
            </h4>

            <div className="space-y-3">
              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="group flex items-center gap-2.5 text-xs text-white/80 transition hover:text-white"
                >
                  <Phone size={14} className="shrink-0" />
                  <span>{phone}</span>
                  <ArrowUpRight
                    size={12}
                    className="opacity-0 transition group-hover:opacity-100"
                  />
                </a>
              )}

              {address && (
                <div className="flex items-start gap-2.5 text-xs leading-6 text-white/80">
                  <MapPin size={14} className="mt-1 shrink-0" />
                  <span>{address}</span>
                </div>
              )}

              {!phone && !address && (
                <p className="text-xs text-white/70">
                  Contact information coming soon.
                </p>
              )}
            </div>
          </motion.div>

          {/* Stay Connected */}
          <motion.div variants={itemVariants} className="min-w-0">
            <h4 className="mb-4 text-xs font-extrabold uppercase tracking-wider">
              Stay Connected
            </h4>

            <div className="mb-5 flex items-center gap-2">
              {socialLinks.map(
                (social) =>
                  social.href && (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-emerald-800"
                    >
                      <MessageCircle size={17} />
                    </a>
                  ),
              )}
            </div>

            <div className="space-y-2.5">
              {trustFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.label}
                    className="flex items-center gap-2 text-[10px] text-white/85 sm:text-xs"
                  >
                    <Icon size={14} className="shrink-0 text-white" />
                    <span>{feature.label}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom footer */}
        <div className="mt-7 border-t border-white/30 pt-4 sm:mt-9">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-[10px] text-white/80 sm:text-xs">
              © {currentYear} {shopName}. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-white/80 sm:text-xs">
              <a
                href={`${shopUrl}/privacy-policy`}
                className="transition hover:text-white"
              >
                Privacy Policy
              </a>

              <span className="h-3 w-px bg-white/40" />

              <a
                href={`${shopUrl}/terms`}
                className="transition hover:text-white"
              >
                Terms & Conditions
              </a>

              <span className="h-3 w-px bg-white/40" />

              <span>
                Powered by{" "}
                <a
                  href="https://onlineshop4u.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-extrabold text-white transition hover:underline"
                >
                  OnlineShop4U
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating scroll to top */}
      <motion.button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Back to top"
        initial={false}
        animate={{
          opacity: showTop ? 1 : 0,
          y: showTop ? 0 : 15,
          scale: showTop ? 1 : 0.8,
        }}
        transition={{ duration: reduceMotion ? 0 : 0.25 }}
        style={{
          backgroundColor: primaryColor,
          pointerEvents: showTop ? "auto" : "none",
        }}
        className="fixed bottom-5 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white shadow-lg transition-colors hover:brightness-110 sm:bottom-6 sm:right-6"
      >
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronUp size={22} />
        </motion.span>
      </motion.button>
    </footer>
  );
};

export default Footer;
