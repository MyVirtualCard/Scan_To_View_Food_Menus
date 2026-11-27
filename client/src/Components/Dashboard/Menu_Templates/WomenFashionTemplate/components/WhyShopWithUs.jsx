import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Heart,
  ShieldCheck,
  PackageCheck,
  Sparkles,
  Headset,
  Gem,
  ArrowUpRight,
} from "lucide-react";

import { useFashionTheme } from "../FashionTheme";

const benefits = [
  {
    number: "01",
    icon: Gem,
    title: "Curated With Care",
    description:
      "Discover thoughtfully selected pieces that bring elegance to your everyday wardrobe.",
  },
  {
    number: "02",
    icon: Heart,
    title: "Made for Your Style",
    description:
      "Find styles that feel like you, from everyday essentials to statement looks.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "A Secure Checkout",
    description:
      "Shop with confidence through the secure payment options available at checkout.",
  },
  {
    number: "04",
    icon: PackageCheck,
    title: "Delivery Updates",
    description:
      "Follow your order journey and stay informed as your fashion finds make their way to you.",
  },
  {
    number: "05",
    icon: Sparkles,
    title: "Details That Matter",
    description:
      "Explore pieces selected with attention to style, finish and everyday wearability.",
  },
  {
    number: "06",
    icon: Headset,
    title: "Here to Help",
    description:
      "Need assistance with your order? Our customer support is here to help.",
  },
];

const WhyShopWithUs = ({ DynamicStyling }) => {
  const reduceMotion = useReducedMotion();
  const fashionTheme = useFashionTheme();

  const theme = fashionTheme?.product || fashionTheme || {};

  const primaryColor =
    theme.primary ||
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    "#B84C68";

  const primaryHover = theme.primaryHover || "#963B55";

  const background = theme.pageBackground || "#FFF7F9";

  const textColor = theme.text || "#29232A";

  const mutedColor = theme.muted || "#8A7480";

  const borderColor = theme.border || "#F0DDE4";

  const surfaceColor = theme.surface || "#FFFFFF";

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      aria-labelledby="why-shop-heading"
      className="relative w-full overflow-hidden py-2 sm:py-4 lg:py-5"
      style={{
        backgroundColor: background,
        color: textColor,
      }}
    >
      {/* Editorial background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full blur-[100px]"
        style={{
          backgroundColor: primaryColor,
          opacity: 0.08,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full blur-[100px]"
        style={{
          backgroundColor: "#EACBD5",
          opacity: 0.35,
        }}
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.35,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
          }}
          className="mb-9 grid gap-5 sm:mb-12 lg:grid-cols-[1fr_auto] lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span
                className="h-px w-8"
                style={{ backgroundColor: primaryColor }}
              />

              <span
                className="text-[9px] font-bold uppercase tracking-[0.24em] sm:text-[10px]"
                style={{ color: primaryColor }}
              >
                The art of finding your style
              </span>
            </div>

            <h2
              id="why-shop-heading"
              className="text-3xl font-medium leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-5xl"
              style={{
                color: textColor,
                fontFamily: "Georgia, 'Times New Roman', serif",
              }}
            >
              A little more than
              <span className="block italic" style={{ color: primaryColor }}>
                just fashion.
              </span>
            </h2>

            <p
              className="mt-4 max-w-xl text-xs leading-6 sm:text-sm sm:leading-7"
              style={{ color: mutedColor }}
            >
              Discover a shopping experience designed around your style, your
              comfort and the little details that make every purchase feel
              special.
            </p>
          </div>

          {/* Editorial side label */}
          <div
            className="hidden border-l pl-5 lg:block"
            style={{ borderColor }}
          >
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: mutedColor }}
            >
              Your wardrobe
            </p>

            <p
              className="mt-1 text-sm"
              style={{
                color: textColor,
                fontFamily: "Georgia, 'Times New Roman', serif",
              }}
            >
              Your expression.
            </p>
          </div>
        </motion.div>

        {/* Benefits grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.12,
          }}
          className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <motion.article
                key={benefit.number}
                variants={itemVariants}
                whileHover={
                  reduceMotion
                    ? undefined
                    : {
                        y: -5,
                        transition: { duration: 0.25 },
                      }
                }
                className="group relative flex min-w-0 flex-col overflow-hidden border p-5 transition-all duration-300 sm:p-6 lg:p-7"
                style={{
                  backgroundColor: surfaceColor,
                  borderColor,
                  borderRadius: theme.radius || 16,
                  boxShadow: "0 4px 24px rgba(80, 35, 50, 0.025)",
                }}
              >
                {/* Subtle hover wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(135deg, ${primaryColor}08, transparent 65%)`,
                  }}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: `${primaryColor}12`,
                      color: primaryColor,
                    }}
                  >
                    <Icon size={20} strokeWidth={1.6} />
                  </div>

                  <span
                    className="text-[10px] font-medium tracking-[0.14em]"
                    style={{ color: mutedColor }}
                  >
                    {benefit.number}
                  </span>
                </div>

                <div className="relative mt-5">
                  <h3
                    className="text-lg font-medium tracking-[-0.02em] sm:text-xl"
                    style={{
                      color: textColor,
                      fontFamily: "Georgia, 'Times New Roman', serif",
                    }}
                  >
                    {benefit.title}
                  </h3>

                  <p
                    className="mt-2 text-xs leading-6 sm:text-[13px] sm:leading-7"
                    style={{ color: mutedColor }}
                  >
                    {benefit.description}
                  </p>
                </div>

                <div
                  className="relative mt-5 h-px w-full"
                  style={{ backgroundColor: borderColor }}
                >
                  <div
                    className="absolute left-0 top-0 h-px w-8 transition-all duration-500 group-hover:w-16"
                    style={{ backgroundColor: primaryColor }}
                  />
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Closing brand statement */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 12,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            delay: 0.15,
          }}
          className="mt-8 flex flex-col items-center justify-center gap-3 text-center sm:mt-12"
        >
          <div
            className="flex items-center gap-2"
            style={{ color: primaryColor }}
          >
            <span
              className="h-px w-7"
              style={{ backgroundColor: borderColor }}
            />
            <Heart size={14} strokeWidth={1.7} />
            <span
              className="h-px w-7"
              style={{ backgroundColor: borderColor }}
            />
          </div>

          <p
            className="text-sm italic sm:text-base"
            style={{
              color: textColor,
              fontFamily: "Georgia, 'Times New Roman', serif",
            }}
          >
            Wear what makes you feel wonderful.
          </p>

          <p
            className="text-[9px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: mutedColor }}
          >
            Your style · Your story
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyShopWithUs;
