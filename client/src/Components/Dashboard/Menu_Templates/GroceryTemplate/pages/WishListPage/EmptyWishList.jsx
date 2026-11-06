import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import emptyWishlist from "../../../../../../assets/Lottie_Animation/empty_wishlist.json";
import { Heart, ShoppingBag, ArrowRight, Sparkles } from "lucide-react";

const EmptyWishList = ({ Shop }) => {
  const navigate = useNavigate();

  const buildPath = (path) => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

    return isMain ? `/${Shop?.shopUsername}${path}` : path;
  };

  const handleShopping = () => {
    navigate(buildPath("/products"));
  };

  return (
    <section className="w-full px-2 py-2 sm:px-5 sm:py-7">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative mx-auto flex w-full max-w-4xl flex-col items-center overflow-hidden rounded-md border border-[#e8eee3] bg-gradient-to-br from-[#f8fbf5] via-white to-[#f1f7ed] px-4 py-5 text-center sm:flex-row sm:gap-6 sm:px-8 sm:py-6 sm:text-left"
      >
        {/* DECORATIVE BACKGROUND */}
        <div className="pointer-events-none absolute -right-12 -top-14 h-36 w-36 rounded-full bg-[#80ab5e]/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-12 h-36 w-36 rounded-full bg-emerald-100/50 blur-2xl" />

        {/* ANIMATION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative z-10 w-36 flex-shrink-0 sm:w-44 md:w-48"
        >
          <Lottie
            animationData={emptyWishlist}
            loop
            autoplay
            className="w-full"
          />
        </motion.div>

        {/* CONTENT */}
        <div className="relative z-10 flex min-w-0 flex-1 flex-col items-center sm:items-start">
          {/* LABEL */}
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#dce9d2] bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#63854a] sm:text-xs">
            <Sparkles size={12} />
            Your favorites await
          </div>

          {/* HEADING */}
          <h2 className="text-lg font-extrabold tracking-tight text-gray-900 sm:text-xl md:text-2xl">
            Your Wishlist is Empty
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-2 max-w-md text-xs leading-5 text-gray-500 sm:text-sm sm:leading-6">
            You haven't saved any products yet. Explore our collection and keep
            the things you love in one place.
          </p>

          {/* CTA */}
          <motion.button
            type="button"
            onClick={handleShopping}
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.97 }}
            className="group mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-[#63854a] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#63854a]/20 transition-colors hover:bg-[#4e6e39] sm:text-sm"
          >
            <ShoppingBag size={16} />
            Continue Shopping
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </motion.button>

          {/* SUPPORTING TEXT */}
          <div className="mt-3 flex items-center gap-1.5 text-[10px] font-medium text-gray-400 sm:text-xs">
            <Heart size={12} className="text-rose-400" />
            Save your favorite products for later
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default EmptyWishList;
