import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Truck,
  PackageCheck,
  BadgeCheck,
  Tags,
  Headphones,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Safe & Secure Payments",
    description:
      "Shop with confidence using secure and protected payment options.",
    color: "#16845b",
    bg: "#e8f6ee",
  },
  {
    icon: Truck,
    title: "Fast & Reliable Delivery",
    description:
      "Get your favourite products delivered safely right to your doorstep.",
    color: "#2878c7",
    bg: "#eaf2fc",
  },
  {
    icon: PackageCheck,
    title: "Real-Time Order Updates",
    description:
      "Stay informed with updates on every step of your order journey.",
    color: "#8b65d6",
    bg: "#f1edfc",
  },
  {
    icon: BadgeCheck,
    title: "Quality Assured",
    description:
      "Every product is carefully selected to deliver a better experience.",
    color: "#159b85",
    bg: "#e7f7f3",
  },
  {
    icon: Tags,
    title: "Exclusive Best Deals",
    description: "Enjoy exciting offers, great prices and special discounts.",
    color: "#d18a29",
    bg: "#fff4df",
  },
  {
    icon: Headphones,
    title: "Dedicated Customer Care",
    description:
      "Our support team is here whenever you need help or assistance.",
    color: "#4975d4",
    bg: "#edf2ff",
  },
];

const WhyShopWithUs = ({ DynamicStyling }) => {
  const reduceMotion = useReducedMotion();

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    "#087443";

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      className="relative isolate w-full overflow-hidden bg-[#f8faf7] px-2 py-5 sm:px-5 sm:py-5 lg:px-8 lg:py-5"
      aria-labelledby="why-shop-heading"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -left-32 top-0 h-72 w-72 rounded-full opacity-30 blur-[100px]"
          style={{ backgroundColor: primaryColor }}
        />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#d6ead5] opacity-60 blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "radial-gradient(#315d43 0.8px, transparent 0.8px)",
            backgroundSize: "22px 22px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-9 max-w-2xl text-center sm:mb-12"
        >
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] sm:text-xs"
            style={{
              color: primaryColor,
              backgroundColor: `${primaryColor}0D`,
              borderColor: `${primaryColor}20`,
            }}
          >
            <Sparkles size={14} />
            The shopping experience
          </div>

          <h2
            id="why-shop-heading"
            className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl md:text-4xl lg:text-[42px]"
          >
            Why Shop <span style={{ color: primaryColor }}>With Us?</span>
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-xs leading-6 text-slate-500 sm:text-sm sm:leading-7">
            More than shopping. Experience quality, convenience and care in
            every order you place.
          </p>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 65 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-5 h-1 rounded-full"
            style={{ backgroundColor: primaryColor }}
          />
        </motion.div>

        {/* Benefits grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-6 lg:gap-4"
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                variants={cardVariants}
                whileHover={
                  reduceMotion
                    ? undefined
                    : {
                        y: -8,
                        transition: { duration: 0.25 },
                      }
                }
                className="group relative flex min-w-0 flex-col items-center overflow-hidden rounded-2xl border border-white bg-white/85 px-3 py-6 text-center shadow-[0_5px_25px_rgba(15,23,42,0.045)] backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_16px_35px_rgba(15,23,42,0.09)] sm:px-4 sm:py-7"
              >
                {/* Hover background */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(180deg, ${benefit.bg}80, transparent 80%)`,
                  }}
                />

                {/* Top accent */}
                <div
                  className="absolute left-1/2 top-0 h-[3px] w-0 -translate-x-1/2 rounded-full transition-all duration-500 group-hover:w-1/2"
                  style={{ backgroundColor: benefit.color }}
                />

                {/* Icon */}
                <motion.div
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { rotate: [0, -8, 8, 0], scale: 1.08 }
                  }
                  transition={{ duration: 0.45 }}
                  className="relative mb-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 sm:h-16 sm:w-16"
                  style={{ backgroundColor: benefit.bg }}
                >
                  <Icon
                    size={27}
                    strokeWidth={1.8}
                    style={{ color: benefit.color }}
                  />
                </motion.div>

                {/* Content */}
                <div className="relative flex flex-1 flex-col items-center">
                  <h3 className="text-xs font-extrabold leading-5 text-slate-900 sm:text-sm">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-[10px] leading-[1.7] text-slate-500 sm:text-xs sm:leading-6">
                    {benefit.description}
                  </p>
                </div>

                {/* Bottom indicator */}
                <div className="relative mt-4 flex items-center justify-center">
                  <div
                    className="h-1 w-7 rounded-full transition-all duration-300 group-hover:w-12"
                    style={{ backgroundColor: benefit.color }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom trust message */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-center sm:mt-10"
        >
          <ShieldCheck size={17} style={{ color: primaryColor }} />
          <p className="text-[10px] font-semibold text-slate-600 sm:text-xs">
            Your satisfaction is our priority. Every order, every time.
          </p>
          <ArrowUpRight size={14} style={{ color: primaryColor }} />
        </motion.div>
      </div>
    </section>
  );
};

export default WhyShopWithUs;
