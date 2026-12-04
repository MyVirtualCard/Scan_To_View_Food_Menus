import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Star,
  Quote,
  ShieldCheck,
  MessageCircle,
  Heart,
  Sparkles,
} from "lucide-react";

import { useTheme } from "../FootwearTheme";

const STATIC_REVIEWS = [
  {
    _id: "static-review-1",
    name: "Fashion Customer",
    avatar: "",
    rating: 5,
    comment:
      "Loved the style and the overall shopping experience. The pieces look beautiful and are easy to style.",
    isVerified: false,
    date: "2026-10-20",
  },
  {
    _id: "static-review-2",
    name: "Style Customer",
    avatar: "",
    rating: 4.5,
    comment:
      "A lovely collection with stylish options. The ordering process was simple and convenient.",
    isVerified: false,
    date: "2026-10-22",
  },
  {
    _id: "static-review-3",
    name: "Happy Shopper",
    avatar: "",
    rating: 5,
    comment:
      "Found a look I really liked. The product details made it easy to choose what suited me.",
    isVerified: false,
    date: "2026-10-25",
  },
];

const CustomerReviews = ({
  Reviews,
  DynamicStyling,
  title = "Love notes from our customers",
  subtitle = "A few words from shoppers who found their style with us.",
}) => {
  const reduceMotion = useReducedMotion();

  const theme = useTheme();
  const productTheme = theme.product || {};

  // -----------------------------------------
  // CENTRALIZED FOOTWEAR THEME
  // -----------------------------------------

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    theme.primary;

  const colors = {
    // Backgrounds
    background: theme.pageBackground,
    surface: theme.surface,
    surfaceSoft: theme.surfaceSoft,
    surfaceMuted: theme.surfaceMuted,

    // Typography
    text: theme.text,
    muted: theme.textMuted,
    softText: theme.textSoft,

    // Borders
    border: theme.border,

    // Brand
    primary: primaryColor,
    primaryHover: theme.primaryHover,
    accentSoft: theme.primarySoft,

    // Status
    success: theme.success,
    warning: theme.warning,
    danger: theme.danger,

    // Product
    productAccent: productTheme.accent,
    productMuted: productTheme.muted,

    // Design
    radius: theme.radius,
    shadow: theme.shadow,
  };

  const reviewSource =
    Array.isArray(Reviews) && Reviews.length > 0 ? Reviews : STATIC_REVIEWS;

  const reviews = useMemo(() => {
    return (Array.isArray(reviewSource) ? reviewSource : [])
      .filter((review) => {
        const rating = Number(review?.rating);
        return (
          review &&
          Number.isFinite(rating) &&
          rating >= 1 &&
          rating <= 5 &&
          typeof review.comment === "string" &&
          review.comment.trim()
        );
      })
      .slice(0, 6);
  }, [reviewSource]);

  const averageRating = useMemo(() => {
    if (!reviews.length) return 0;
    return (
      reviews.reduce((sum, review) => sum + Number(review.rating), 0) /
      reviews.length
    );
  }, [reviews]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 22,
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

  const renderStars = (rating) => {
    const roundedRating = Math.round(Number(rating));

    return (
      <div
        className="flex items-center gap-0.5"
        aria-label={`${Number(rating).toFixed(1)} out of 5 stars`}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={13}
            strokeWidth={1.5}
            fill={star <= roundedRating ? colors.warning : "transparent"}
            color={star <= roundedRating ? colors.warning : colors.border}
          />
        ))}
      </div>
    );
  };

  const getInitials = (name = "Customer") =>
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0] || "")
      .join("")
      .toUpperCase();

  const formatDate = (date) => {
    if (!date) return "";
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return "";

    return parsed.toLocaleDateString("en-IN", {
      month: "short",
      year: "numeric",
    });
  };
  if (!reviews.length) return null;

  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="relative w-full overflow-hidden py-2 sm:py-4 lg:py-5"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
      }}
    >
      {/* Soft, understated editorial background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-24 h-80 w-80 rounded-full blur-[100px]"
        style={{
          backgroundColor: theme.primarySoft,
          opacity: 0.5,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full blur-[100px]"
        style={{
          backgroundColor: theme.primarySoft,
          opacity: 0.5,
        }}
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Editorial heading */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="mb-8 grid gap-5 sm:mb-10 lg:grid-cols-[1fr_auto] lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span
                className="h-px w-8"
                style={{ backgroundColor: primaryColor }}
              />
              <span
                className="text-[9px] font-bold uppercase tracking-[0.23em] sm:text-[10px]"
                style={{ color: primaryColor }}
              >
                Customer stories
              </span>
              <Heart size={12} style={{ color: primaryColor }} />
            </div>

            <h2
              id="customer-reviews-heading"
              className="text-3xl font-medium leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-5xl"
              style={{
                color: colors.text,
                fontFamily: "Georgia, 'Times New Roman', serif",
              }}
            >
              {title}
            </h2>

            {subtitle && (
              <p
                className="mt-4 max-w-xl text-xs leading-6 sm:text-sm sm:leading-7"
                style={{ color: colors.muted }}
              >
                {subtitle}
              </p>
            )}
          </div>

          <div
            className="hidden border-l pl-5 lg:block"
            style={{ borderColor: colors.border }}
          >
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: colors.muted }}
            >
              Shared with love
            </p>
            <p
              className="mt-1 text-sm"
              style={{
                color: colors.text,
                fontFamily: "Georgia, 'Times New Roman', serif",
              }}
            >
              Real voices. Real experiences.
            </p>
          </div>
        </motion.div>

        {/* Rating overview */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
          className="mb-7 flex flex-wrap items-center gap-4 border-y py-5 sm:mb-9 sm:py-6"
          style={{ borderColor: colors.border }}
        >
          <div>
            <div
              className="text-3xl font-medium tracking-tight sm:text-4xl"
              style={{
                color: colors.text,
                fontFamily: "Georgia, 'Times New Roman', serif",
              }}
            >
              {averageRating.toFixed(1)}
              <span className="ml-1 text-sm" style={{ color: colors.muted }}>
                / 5
              </span>
            </div>
            <div className="mt-1">{renderStars(averageRating)}</div>
          </div>

          <div
            className="h-10 w-px"
            style={{ backgroundColor: colors.border }}
          />

          <div>
            <p
              className="text-xs font-semibold sm:text-sm"
              style={{ color: colors.text }}
            >
              Customer feedback
            </p>
            <p
              className="mt-1 text-[10px] sm:text-xs"
              style={{ color: colors.muted }}
            >
              Based on {reviews.length} published{" "}
              {reviews.length === 1 ? "review" : "reviews"}
            </p>
          </div>

          <div className="ml-auto hidden items-center gap-2 sm:flex">
            <Sparkles size={14} style={{ color: primaryColor }} />
            <span
              className="text-[10px] font-medium uppercase tracking-[0.12em]"
              style={{ color: colors.muted }}
            >
              Your style matters
            </span>
          </div>
        </motion.div>

        {/* Review cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          {reviews.map((review, index) => (
            <motion.article
              key={review._id || review.id || index}
              variants={cardVariants}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className="group relative flex min-w-0 flex-col border p-5 transition-shadow duration-300 sm:p-6"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: theme.radius?.lg || 18,
                boxShadow: theme.shadow?.card,
              }}
            >
              {/* Top detail */}
              <div className="flex items-start justify-between gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full"
                  style={{
                    backgroundColor: colors.accentSoft,
                    color: primaryColor,
                  }}
                >
                  {review.avatar || review.image ? (
                    <img
                      src={review.avatar || review.image}
                      alt={review.name || "Customer"}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-[11px] font-bold">
                      {getInitials(review.name)}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3
                    className="truncate text-xs font-semibold sm:text-sm"
                    style={{ color: colors.text }}
                  >
                    {review.name || "Customer"}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    {review.isVerified && (
                      <span
                        className="inline-flex items-center gap-1 text-[10px] font-medium"
                        style={{ color: primaryColor }}
                      >
                        <ShieldCheck size={11} />
                        Verified purchase
                      </span>
                    )}

                    {review.date && (
                      <span
                        className="text-[10px]"
                        style={{ color: colors.muted }}
                      >
                        {formatDate(review.date)}
                      </span>
                    )}
                  </div>
                </div>

                <MessageCircle
                  size={16}
                  className="shrink-0"
                  style={{ color: colors.border }}
                />
              </div>

              {/* Review text */}
              <div className="relative mt-5 flex-1">
                <Quote
                  size={20}
                  strokeWidth={1.4}
                  className="mb-2"
                  style={{ color: `${primaryColor}75` }}
                />
                <p
                  className="text-[13px] leading-6 sm:text-sm sm:leading-7"
                  style={{ color: colors.text }}
                >
                  “{review.comment}”
                </p>
              </div>

              {/* Rating and bottom accent */}
              <div
                className="mt-5 flex items-center justify-between border-t pt-4"
                style={{ borderColor: colors.border }}
              >
                {renderStars(review.rating)}
                <span
                  className="text-[9px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: colors.muted }}
                >
                  Customer note
                </span>
              </div>

              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-0 transition-all duration-500 group-hover:w-full"
                style={{ backgroundColor: primaryColor }}
              />
            </motion.article>
          ))}
        </motion.div>

        {/* Closing note */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 text-center sm:mt-10"
        >
          <div
            className="flex items-center gap-2"
            style={{ color: primaryColor }}
          >
            <span
              className="h-px w-7"
              style={{ backgroundColor: colors.border }}
            />
            <Heart size={13} strokeWidth={1.6} />
            <span
              className="h-px w-7"
              style={{ backgroundColor: colors.border }}
            />
          </div>

          <p
            className="text-sm italic sm:text-base"
            style={{
              color: colors.text,
              fontFamily: "Georgia, 'Times New Roman', serif",
            }}
          >
            Thank you for making us part of your style story.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CustomerReviews;
