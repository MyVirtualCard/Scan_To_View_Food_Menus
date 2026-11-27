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
} from "lucide-react";
import { useFashionTheme } from "../FashionTheme";

const Footer = ({ Shop = {}, DynamicStyling = {}, Categories = [] }) => {
  const [showTop, setShowTop] = useState(false);
  const reduceMotion = useReducedMotion();
  const theme = useFashionTheme();

  const username = Shop?.shopUsername || Shop?.username || "";
  const shopName = Shop?.shopName || "Our Store";
  const description =
    Shop?.description ||
    "Discover thoughtfully selected pieces and enjoy a beautiful shopping experience.";

  const phone = Shop?.phone || Shop?.mobile || Shop?.contactNumber || "";

  const address =
    Shop?.address?.fullAddress ||
    (typeof Shop?.address === "string" ? Shop.address : "") ||
    Shop?.location?.address ||
    "";

  const city = Shop?.city || Shop?.address?.city || Shop?.location?.city || "";

  const logo =
    typeof Shop?.logo === "string" ? Shop.logo : Shop?.logo?.url || "";

  const primaryColor =
    theme?.primary ||
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    "#B84C68";

  const primaryHover = theme?.primaryHover || "#963B55";
  const pageBackground = theme?.pageBackground || "#FFF5F7";
  const surfaceSoft = theme?.surfaceSoft || "#FCE7EC";
  const borderColor = theme?.border || "#F2DCE3";
  const textColor = theme?.text || "#272126";
  const mutedColor = theme?.muted || "#8A6D78";

  const currentYear = new Date().getFullYear();
  const phoneDigits = String(phone).replace(/\D/g, "");
  const whatsappNumber = phoneDigits.startsWith("0")
    ? phoneDigits.slice(1)
    : phoneDigits;

  const shopUrl = username ? `/${username}` : "/";

  const exploreLinks = [
    { name: "Home", href: shopUrl, icon: Home },
    { name: "Categories", href: `${shopUrl}/categories`, icon: Grid3X3 },
    { name: "Shop All", href: `${shopUrl}/products`, icon: TrendingUp },
  ];

  const trustFeatures = [
    {
      icon: ShieldCheck,
      label: "Secure checkout",
    },
    {
      icon: BadgeCheck,
      label: Shop?.isVerified ? "Verified store" : "Thoughtfully curated",
    },
    {
      icon: Truck,
      label: Shop?.freeDelivery
        ? `Free delivery on orders above ₹${Shop.freeDelivery}`
        : "Delivery updates on your order",
    },
    {
      icon: Headphones,
      label: "Customer support",
    },
  ];

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 280);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.45, ease: "easeOut" },
    },
  };

  return (
    <footer
      className="relative isolate w-full overflow-hidden"
      style={{
        backgroundColor: pageBackground,
        color: textColor,
      }}
    >
      {/* Soft editorial backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
          style={{ backgroundColor: surfaceSoft, opacity: 0.8 }}
        />
        <div
          className="absolute -bottom-28 left-[28%] h-64 w-64 rounded-full blur-3xl"
          style={{ backgroundColor: "#F8E2E8", opacity: 0.55 }}
        />
      </div>

      <div className="mx-auto max-w-[1440px] px-4 pb-5 pt-8 sm:px-6 sm:pb-6 sm:pt-12 lg:px-10">
        {/* Main footer panel */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-8 rounded-[26px] border bg-white/85 p-5 shadow-[0_16px_50px_rgba(184,76,104,0.06)] backdrop-blur-sm sm:grid-cols-2 sm:gap-x-10 sm:gap-y-9 sm:p-8 lg:grid-cols-[1.35fr_0.75fr_1fr_1fr] lg:gap-10 lg:p-10"
          style={{ borderColor }}
        >
          {/* Store identity */}
          <motion.div variants={itemVariants} className="min-w-0">
            <a
              href={shopUrl}
              className="group mb-5 inline-flex max-w-full items-center gap-3"
              aria-label={`${shopName} home`}
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border"
                style={{
                  backgroundColor: surfaceSoft,
                  borderColor,
                  color: primaryColor,
                }}
              >
                {logo ? (
                  <img
                    src={logo}
                    alt={`${shopName} logo`}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <Store size={22} strokeWidth={1.6} />
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h3
                    className="truncate text-base font-semibold tracking-tight sm:text-lg"
                    style={{
                      fontFamily: "Georgia, 'Times New Roman', serif",
                    }}
                  >
                    {shopName}
                  </h3>
                  {Shop?.isVerified && (
                    <BadgeCheck
                      size={16}
                      className="shrink-0"
                      style={{ color: primaryColor }}
                      aria-label="Verified store"
                    />
                  )}
                </div>
                <p
                  className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: mutedColor }}
                >
                  Your style, your story
                </p>
              </div>
            </a>

            <p
              className="max-w-sm text-sm leading-6"
              style={{ color: mutedColor }}
            >
              {description}
            </p>

            {(Shop?.businessType || city) && (
              <p
                className="mt-4 flex items-start gap-2 text-xs"
                style={{ color: mutedColor }}
              >
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>
                  {[Shop?.businessType, city].filter(Boolean).join(" · ")}
                </span>
              </p>
            )}

            {Shop?.isOpen !== undefined && (
              <div
                className="mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold"
                style={{
                  backgroundColor: Shop?.isOpen ? "#F0F7F1" : "#F8F1F3",
                  borderColor: Shop?.isOpen ? "#DCEBDD" : borderColor,
                  color: Shop?.isOpen ? "#477A50" : mutedColor,
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: Shop?.isOpen ? "#5B9865" : mutedColor,
                  }}
                />
                {Shop?.isOpen ? "Currently open" : "Currently closed"}
              </div>
            )}
          </motion.div>

          {/* Explore */}
          <motion.div variants={itemVariants} className="min-w-0">
            <h4
              className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em]"
              style={{ color: primaryColor }}
            >
              Explore
            </h4>

            <ul className="space-y-3.5">
              {exploreLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2.5 text-sm transition-colors"
                      style={{ color: mutedColor }}
                      onMouseEnter={(event) => {
                        event.currentTarget.style.color = primaryColor;
                      }}
                      onMouseLeave={(event) => {
                        event.currentTarget.style.color = mutedColor;
                      }}
                    >
                      <Icon
                        size={15}
                        strokeWidth={1.7}
                        className="shrink-0 transition-transform group-hover:translate-x-0.5"
                      />
                      <span>{link.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants} className="min-w-0">
            <h4
              className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em]"
              style={{ color: primaryColor }}
            >
              Get in touch
            </h4>

            <div className="space-y-4">
              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="group flex min-w-0 items-start gap-2.5 text-sm transition-colors"
                  style={{ color: mutedColor }}
                >
                  <Phone size={15} className="mt-0.5 shrink-0" />
                  <span className="break-words">{phone}</span>
                  <ArrowUpRight
                    size={13}
                    className="mt-0.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              )}

              {address && (
                <div
                  className="flex min-w-0 items-start gap-2.5 text-sm leading-6"
                  style={{ color: mutedColor }}
                >
                  <MapPin size={15} className="mt-1 shrink-0" />
                  <span className="break-words">{address}</span>
                </div>
              )}

              {!phone && !address && (
                <p className="text-sm leading-6" style={{ color: mutedColor }}>
                  Contact details will be available soon.
                </p>
              )}
            </div>
          </motion.div>

          {/* Connect and store assurances */}
          <motion.div variants={itemVariants} className="min-w-0">
            <h4
              className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em]"
              style={{ color: primaryColor }}
            >
              Stay connected
            </h4>

            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="mb-5 inline-flex h-10 items-center gap-2.5 rounded-full border px-4 text-xs font-semibold transition-all hover:-translate-y-0.5"
                style={{
                  borderColor,
                  backgroundColor: surfaceSoft,
                  color: primaryColor,
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.backgroundColor = "#F8DDE5";
                  event.currentTarget.style.borderColor = primaryColor;
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.backgroundColor = surfaceSoft;
                  event.currentTarget.style.borderColor = borderColor;
                }}
              >
                <MessageCircle size={15} />
                Chat on WhatsApp
                <ArrowUpRight size={13} />
              </a>
            )}

            <ul className="space-y-3">
              {trustFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <li
                    key={feature.label}
                    className="flex items-start gap-2.5 text-xs leading-5"
                    style={{ color: mutedColor }}
                  >
                    <Icon
                      size={15}
                      className="mt-0.5 shrink-0"
                      style={{ color: primaryColor }}
                      strokeWidth={1.7}
                    />
                    <span>{feature.label}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="mt-5 border-t pt-5 sm:mt-7" style={{ borderColor }}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px]" style={{ color: mutedColor }}>
              © {currentYear} {shopName}. All rights reserved.
            </p>

            <div
              className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px]"
              style={{ color: mutedColor }}
            >
              <a
                href={`${shopUrl}/privacy-policy`}
                className="transition-colors hover:underline"
                onMouseEnter={(event) => {
                  event.currentTarget.style.color = primaryColor;
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.color = mutedColor;
                }}
              >
                Privacy Policy
              </a>

              <span
                className="h-3 w-px"
                style={{ backgroundColor: borderColor }}
              />

              <a
                href={`${shopUrl}/terms`}
                className="transition-colors hover:underline"
                onMouseEnter={(event) => {
                  event.currentTarget.style.color = primaryColor;
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.color = mutedColor;
                }}
              >
                Terms &amp; Conditions
              </a>

              <span
                className="h-3 w-px"
                style={{ backgroundColor: borderColor }}
              />

              <span>
                Powered by{" "}
                <a
                  href="https://onlineshop4u.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold transition-colors hover:underline"
                  style={{ color: primaryColor }}
                >
                  OnlineShop4U
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to top */}
      <motion.button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Back to top"
        initial={false}
        animate={{
          opacity: showTop ? 1 : 0,
          y: showTop ? 0 : 12,
          scale: showTop ? 1 : 0.85,
        }}
        transition={{ duration: reduceMotion ? 0 : 0.22 }}
        style={{
          backgroundColor: primaryColor,
          pointerEvents: showTop ? "auto" : "none",
        }}
        className="fixed bottom-4 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-white shadow-[0_8px_24px_rgba(184,76,104,0.25)] transition-colors hover:brightness-95 sm:bottom-6 sm:right-6"
      >
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, -2, 0] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronUp size={21} />
        </motion.span>
      </motion.button>
    </footer>
  );
};

export default Footer;
