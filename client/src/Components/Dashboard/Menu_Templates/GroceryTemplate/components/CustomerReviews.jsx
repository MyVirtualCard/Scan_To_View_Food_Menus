import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Star,
  Quote,
  ShieldCheck,
  MessageCircle,
  Sparkles,
} from "lucide-react";
const Reviews = [
  {
    _id: "review001",
    name: "Arun Kumar",
    avatar: "",
    rating: 5,
    comment:
      "Excellent shopping experience. Products were delivered quickly and the quality was really good.",
    isVerified: true,
    date: "2026-10-20",
  },
  {
    _id: "review002",
    name: "Priya",
    avatar: "",
    rating: 4,
    comment:
      "Good product quality and smooth ordering experience. Will definitely shop again.",
    isVerified: true,
    date: "2026-10-22",
  },
  {
    _id: "review003",
    name: "John Doe",
    avatar: "",
    rating: 3.8,
    comment:
      "The products were decent, but the delivery took longer than expected. Overall, a satisfactory experience.",
    isVerified: true,
    date: "2026-10-25",
  },
];
const CustomerReviews = ({
  //   Reviews = [],
  DynamicStyling,
  title = "What Our Customers Say",
  subtitle = "Real experiences from people who love shopping with us.",
}) => {
  const reduceMotion = useReducedMotion();

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    "#087443";

  // Normalize reviews
  const reviews = useMemo(() => {
    return (Array.isArray(Reviews) ? Reviews : [])
      .filter(
        (review) =>
          review &&
          Number(review.rating) >= 1 &&
          Number(review.rating) <= 5 &&
          review.comment?.trim(),
      )
      .slice(0, 6);
  }, [Reviews]);

  // Calculate actual average rating
  const averageRating = useMemo(() => {
    if (!reviews.length) return 0;

    const total = reviews.reduce(
      (sum, review) => sum + Number(review.rating),
      0,
    );

    return total / reviews.length;
  }, [reviews]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.13,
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

  const renderStars = (rating) => {
    return (
      <div
        className="flex items-center gap-0.5"
        aria-label={`${rating} out of 5 stars`}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            strokeWidth={1.5}
            fill={
              star <= Math.round(Number(rating)) ? "#F5B942" : "transparent"
            }
            color={star <= Math.round(Number(rating)) ? "#F5B942" : "#CBD5E1"}
          />
        ))}
      </div>
    );
  };

  const getInitials = (name = "Customer") => {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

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
      className="relative isolate w-full overflow-hidden bg-[#f7faf7] px-3 py-3 sm:px-5 sm:py-5 lg:px-8 lg:py-5"
      aria-labelledby="customer-reviews-heading"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -left-28 top-0 h-72 w-72 rounded-full opacity-20 blur-[100px]"
          style={{ backgroundColor: primaryColor }}
        />

        <div className="absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-emerald-100 opacity-70 blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "radial-gradient(#315d43 0.8px, transparent 0.8px)",
            backgroundSize: "22px 22px",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1440px]">
        {/* Section heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-8 max-w-2xl text-center sm:mb-11"
        >
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] sm:text-xs"
            style={{
              color: primaryColor,
              backgroundColor: `${primaryColor}0D`,
              borderColor: `${primaryColor}20`,
            }}
          >
            <Sparkles size={14} />
            Customer Stories
          </div>

          <h2
            id="customer-reviews-heading"
            className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl md:text-4xl"
          >
            {title.split("Our Customers")[0]}
            {title.includes("Our Customers") ? (
              <>
                <span style={{ color: primaryColor }}>Our Customers</span>
              </>
            ) : null}
            {title.includes("Our Customers")
              ? title.split("Our Customers")[1]
              : ""}
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-xs leading-6 text-slate-800 sm:text-sm">
            {subtitle}
          </p>

          <div
            className="mx-auto mt-5 h-1 w-14 rounded-full"
            style={{ backgroundColor: primaryColor }}
          />
        </motion.div>

        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-8 flex max-w-md flex-wrap items-center justify-center gap-4 rounded-2xl border border-white bg-white/80 px-5 py-4 shadow-sm sm:mb-10"
        >
          <div className="text-center">
            <div className="text-3xl font-black tracking-tight text-slate-900">
              {averageRating.toFixed(1)}
              <span className="text-base text-slate-400">/5</span>
            </div>

            <div className="mt-1">{renderStars(averageRating)}</div>
          </div>

          <div className="h-10 w-px bg-slate-200" />

          <div>
            <p className="text-sm font-bold text-slate-800">
              Customer Satisfaction
            </p>
            <p className="mt-1 text-[10px] text-slate-700 sm:text-xs">
              Based on {reviews.length} published{" "}
              {reviews.length === 1 ? "review" : "reviews"}
            </p>
          </div>
        </motion.div>

        {/* Review cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          {reviews.map((review, index) => (
            <motion.article
              key={review._id || review.id || index}
              variants={cardVariants}
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      y: -7,
                      transition: { duration: 0.25 },
                    }
              }
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white p-2 shadow-[0_5px_25px_rgba(15,23,42,0.04)] transition-shadow duration-300 hover:shadow-[0_15px_35px_rgba(15,23,42,0.09)] sm:p-2"
            >
              {/* Customer info */}
              <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                {review.avatar || review.image ? (
                  <img
                    src={review.avatar || review.image}
                    alt={review.name || "Customer"}
                    loading="lazy"
                    className="h-11 w-11 shrink-0 rounded-full border border-slate-100 object-cover"
                  />
                ) : (
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                    style={{
                      backgroundColor: `${primaryColor}12`,
                      color: primaryColor,
                    }}
                  >
                    {getInitials(review.name)}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-xs font-extrabold text-slate-900 sm:text-sm">
                    {review.name || "Customer"}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    {review.isVerified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        <ShieldCheck size={12} />
                        Verified purchase
                      </span>
                    )}

                    {review.date && (
                      <span className="text-[10px] text-slate-400">
                        {formatDate(review.date)}
                      </span>
                    )}
                  </div>
                </div>

                <MessageCircle
                  size={17}
                  className="shrink-0 text-slate-200 transition-colors group-hover:text-emerald-500"
                />
              </div>
              {/* Top accent */}
              <div
                className="absolute left-0 top-0 h-[3px] w-0 transition-all duration-500 group-hover:w-full"
                style={{ backgroundColor: primaryColor }}
              />

              {/* Review content */}
              <p className="mb-6 flex-1 text-sm leading-7 text-slate-900">
                "{review.comment}"
              </p>

              {/* Quote icon */}
              <div className="mb-4 flex items-center justify-between">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: `${primaryColor}10`,
                    color: primaryColor,
                  }}
                >
                  <Quote size={19} />
                </div>

                {renderStars(review.rating)}
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom trust message */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 flex items-center justify-center gap-2 text-center sm:mt-10"
        >
          <ShieldCheck size={17} style={{ color: primaryColor }} />

          <p className="text-[10px] font-semibold text-slate-600 sm:text-xs">
            Your trust means everything to us.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CustomerReviews;
