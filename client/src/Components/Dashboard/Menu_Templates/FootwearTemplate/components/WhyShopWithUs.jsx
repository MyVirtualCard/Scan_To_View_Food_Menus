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

import { useTheme } from "../FootwearTheme";

// -----------------------------------------
// FOOTWEAR BENEFITS
// -----------------------------------------

const benefits = [
  {
    number: "01",
    icon: Gem,
    title: "Premium Footwear",
    description:
      "Explore carefully selected footwear designed to bring together comfort, quality and everyday style.",
  },
  {
    number: "02",
    icon: Heart,
    title: "Made for Your Style",
    description:
      "Discover sneakers and footwear that complement your personality and keep your look fresh.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Secure Checkout",
    description:
      "Enjoy a smooth shopping experience with secure payment options available at checkout.",
  },
  {
    number: "04",
    icon: PackageCheck,
    title: "Reliable Delivery",
    description:
      "Stay updated on your order journey from checkout to delivery at your doorstep.",
  },
  {
    number: "05",
    icon: Sparkles,
    title: "Fresh Collections",
    description:
      "Discover new arrivals, trending sneakers and versatile footwear for every occasion.",
  },
  {
    number: "06",
    icon: Headset,
    title: "Customer Support",
    description:
      "Need help with sizing, orders or products? Our support team is here to assist you.",
  },
];

// -----------------------------------------
// COMPONENT
// -----------------------------------------

const WhyShopWithUs = ({ DynamicStyling }) => {
  const reduceMotion = useReducedMotion();
  const theme = useTheme();

  // -----------------------------------------
  // CENTRALIZED FOOTWEAR THEME
  // -----------------------------------------

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    theme.primary;

  const primaryHover = theme.primaryHover;

  const colors = {
    background: theme.pageBackground,
    surface: theme.surface,
    surfaceSoft: theme.surfaceSoft,
    surfaceMuted: theme.surfaceMuted,

    text: theme.text,
    muted: theme.textMuted,
    softText: theme.textSoft,

    border: theme.border,

    primary: primaryColor,
    primaryHover,

    accentSoft: theme.primarySoft,

    success: theme.success,
    warning: theme.warning,

    cardShadow: theme.shadow?.card,
    cardHoverShadow: theme.shadow?.cardHover,

    radius: theme.radius,
  };

  // -----------------------------------------
  // ANIMATIONS
  // -----------------------------------------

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

  // -----------------------------------------
  // RENDER
  // -----------------------------------------

  return (
    <section
      aria-labelledby="why-shop-heading"
      className="
        relative w-full overflow-hidden
        py-8 sm:py-12 lg:py-16
      "
      style={{
        backgroundColor: colors.background,
        color: colors.text,
      }}
    >
      {/* Background Decorations */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-28 -top-28
          h-80 w-80 rounded-full
          blur-[100px]
        "
        style={{
          backgroundColor: primaryColor,
          opacity: 0.08,
        }}
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-32 -left-24
          h-80 w-80 rounded-full
          blur-[100px]
        "
        style={{
          backgroundColor: theme.primarySoft,
          opacity: 0.55,
        }}
      />

      <div
        className="
          relative mx-auto w-full
          max-w-[1440px]
          px-4 sm:px-6 lg:px-10
        "
      >
        {/* =================================
            SECTION HEADING
        ================================== */}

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
          className="
            mb-9 grid gap-5
            sm:mb-12
            lg:grid-cols-[1fr_auto]
            lg:items-end
          "
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span
                className="h-px w-8"
                style={{
                  backgroundColor: primaryColor,
                }}
              />

              <span
                className="
                  text-[9px] font-bold
                  uppercase tracking-[0.24em]
                  sm:text-[10px]
                "
                style={{
                  color: primaryColor,
                }}
              >
                Step into your style
              </span>

              <Sparkles size={13} style={{ color: primaryColor }} />
            </div>

            <h2
              id="why-shop-heading"
              className="
                text-3xl font-medium
                leading-[1.12]
                tracking-[-0.045em]
                sm:text-4xl lg:text-5xl
              "
              style={{
                color: colors.text,
                fontFamily: "Georgia, 'Times New Roman', serif",
              }}
            >
              More than just
              <span className="block italic" style={{ color: primaryColor }}>
                footwear.
              </span>
            </h2>

            <p
              className="
                mt-4 max-w-xl
                text-xs leading-6
                sm:text-sm sm:leading-7
              "
              style={{
                color: colors.muted,
              }}
            >
              Discover a footwear experience designed around comfort, confidence
              and the details that make every step special.
            </p>
          </div>

          {/* Editorial Side Label */}

          <div
            className="
              hidden border-l pl-5
              lg:block
            "
            style={{
              borderColor: colors.border,
            }}
          >
            <p
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.18em]
              "
              style={{
                color: colors.muted,
              }}
            >
              Your journey
            </p>

            <p
              className="mt-1 text-sm"
              style={{
                color: colors.text,
                fontFamily: "Georgia, 'Times New Roman', serif",
              }}
            >
              Starts with every step.
            </p>
          </div>
        </motion.div>

        {/* =================================
            BENEFITS GRID
        ================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.12,
          }}
          className="
            grid grid-cols-1 gap-3
            min-[520px]:grid-cols-2
            sm:gap-4 lg:grid-cols-3
          "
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
                        boxShadow: colors.cardHoverShadow,
                        transition: { duration: 0.25 },
                      }
                }
                className="
                  group relative flex min-w-0
                  flex-col overflow-hidden
                  border p-5 transition-all
                  duration-300 sm:p-6 lg:p-7
                "
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderRadius: colors.radius?.lg || 18,
                  boxShadow: colors.cardShadow,
                }}
              >
                {/* Hover Background */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    inset-0 opacity-0
                    transition-opacity duration-300
                    group-hover:opacity-100
                  "
                  style={{
                    background: `linear-gradient(
                      135deg,
                      ${primaryColor}10,
                      transparent 65%
                    )`,
                  }}
                />

                {/* Card Header */}

                <div
                  className="
                    relative flex items-start
                    justify-between gap-4
                  "
                >
                  <div
                    className="
                      flex h-11 w-11 shrink-0
                      items-center justify-center
                      rounded-xl
                    "
                    style={{
                      backgroundColor: colors.accentSoft,
                      color: primaryColor,
                    }}
                  >
                    <Icon size={20} strokeWidth={1.7} />
                  </div>

                  <span
                    className="
                      text-[10px] font-semibold
                      tracking-[0.14em]
                    "
                    style={{
                      color: colors.softText,
                    }}
                  >
                    {benefit.number}
                  </span>
                </div>

                {/* Card Content */}

                <div className="relative mt-5">
                  <h3
                    className="
                      text-lg font-semibold
                      tracking-[-0.02em]
                      sm:text-xl
                    "
                    style={{
                      color: colors.text,
                    }}
                  >
                    {benefit.title}
                  </h3>

                  <p
                    className="
                      mt-2 text-xs leading-6
                      sm:text-[13px] sm:leading-7
                    "
                    style={{
                      color: colors.muted,
                    }}
                  >
                    {benefit.description}
                  </p>
                </div>

                {/* Bottom Accent */}

                <div
                  className="
                    relative mt-5 h-px w-full
                  "
                  style={{
                    backgroundColor: colors.border,
                  }}
                >
                  <div
                    className="
                      absolute left-0 top-0
                      h-px w-8
                      transition-all duration-500
                      group-hover:w-16
                    "
                    style={{
                      backgroundColor: primaryColor,
                    }}
                  />
                </div>

                {/* Hover Arrow */}

                <ArrowUpRight
                  size={16}
                  className="
                    absolute bottom-5 right-5
                    opacity-0 transition-all
                    duration-300
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                    group-hover:opacity-100
                  "
                  style={{
                    color: primaryColor,
                  }}
                />
              </motion.article>
            );
          })}
        </motion.div>

        {/* =================================
            CLOSING BRAND STATEMENT
        ================================== */}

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
          className="
            mt-8 flex flex-col
            items-center justify-center
            gap-3 text-center sm:mt-12
          "
        >
          <div
            className="flex items-center gap-2"
            style={{
              color: primaryColor,
            }}
          >
            <span
              className="h-px w-7"
              style={{
                backgroundColor: colors.border,
              }}
            />

            <Heart size={14} strokeWidth={1.7} />

            <span
              className="h-px w-7"
              style={{
                backgroundColor: colors.border,
              }}
            />
          </div>

          <p
            className="
              text-sm italic sm:text-base
            "
            style={{
              color: colors.text,
              fontFamily: "Georgia, 'Times New Roman', serif",
            }}
          >
            Every step tells your story.
          </p>

          <p
            className="
              text-[9px] font-semibold
              uppercase tracking-[0.2em]
            "
            style={{
              color: colors.muted,
            }}
          >
            Your comfort · Your style · Your journey
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyShopWithUs;
