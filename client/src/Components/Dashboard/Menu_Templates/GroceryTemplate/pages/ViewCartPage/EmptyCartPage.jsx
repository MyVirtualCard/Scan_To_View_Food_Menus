// import React from "react";
// import emptyCartImg from "../../../../../../assets/New_Template1/Cart/empty_cart.jpg";
// import { useNavigate } from "react-router-dom";
// import { BiRightArrowCircle } from "react-icons/bi";

// const EmptyCartPage = ({ Shop }) => {
//   const navigate = useNavigate();

//   const handleContinueShopping = () => {
//     const basePath = Shop?.customDomain ? "/" : `/${Shop?.shopUsername}`;

//     navigate(`${basePath}/products`);
//   };

//   return (
//     <div className="w-full min-h-[65vh] flex items-center justify-center px-4">
//       <div className="max-w-md w-full bg-white border border-gray-100 p-4 sm:p-8 text-center flex flex-col items-center">
//         {/* Image */}
//         <div className="w-48 sm:w-64 mb-6">
//           <img
//             src={emptyCartImg}
//             alt="Empty Cart"
//             className="w-full object-contain"
//           />
//         </div>

//         {/* Heading */}
//         <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
//           Your Cart is Empty
//         </h2>

//         {/* Subtext */}
//         <p className="text-sm sm:text-base text-gray-500 mb-6 leading-relaxed">
//           Looks like you haven’t added anything yet. Start shopping and fill
//           your cart with amazing products.
//         </p>

//         {/* CTA */}
//         <button
//           onClick={() => {
//             const base = Shop?.customDomain ? "" : `/${Shop?.shopUsername}`;

//             navigate(`${base}/products`);
//           }}
//           className="flex place-items-center group justify-center gap-2 px-6 py-2.5 rounded-none bg-black text-white text-sm font-medium hover:bg-gray-800 transition-all duration-300"
//         >
//           Continue Shopping{" "}
//           <BiRightArrowCircle
//             size={20}
//             className="group-hover:translate-x-2 transition-all"
//           />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default EmptyCartPage;

import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Heart,
  Sparkles,
} from "lucide-react";

import emptyCartImg from "../../../../../../assets/New_Template1/Cart/empty_cart.jpg";

const EmptyCartPage = ({ Shop }) => {
  const navigate = useNavigate();

  const handleContinueShopping = () => {
    const basePath = Shop?.customDomain
      ? ""
      : Shop?.shopUsername
        ? `/${Shop.shopUsername}`
        : "";

    navigate(`${basePath}/products`);
  };

  const shopName = Shop?.shopName || "our store";

  return (
    <section className="relative isolate flex min-h-[75vh] w-full items-center justify-center overflow-hidden bg-[#fff] px-2 py-2 sm:px-2 lg:py-3">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-0 -z-10 h-72 w-72 rounded-full bg-[#80AB5E]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 -z-10 h-80 w-80 rounded-full bg-[#80AB5E]/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="mx-auto w-full max-w-5xl"
      >
        <div className="grid items-center gap-8 overflow-hidden bg-transparent p-5 shadow-[0_15px_60px_rgba(35,65,25,0.07)] sm:p-8 md:grid-cols-2 md:gap-10 md:p-12">
          {/* Left: Illustration */}
          <div className="relative flex min-h-[240px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#f3f8ef] via-[#f8faf6] to-[#eaf2e4] p-5 sm:min-h-[340px] sm:p-8">
            <div className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full border border-white bg-white/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#63854a] shadow-sm sm:left-7 sm:top-7">
              <Sparkles size={12} />
              Waiting for you
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full max-w-[260px] sm:max-w-[330px]"
            >
              <img
                src={emptyCartImg}
                alt="Your shopping cart is currently empty"
                className="mx-auto max-h-[280px] w-full object-contain drop-shadow-sm sm:max-h-[330px]"
              />
            </motion.div>

            <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#63854a] shadow-md sm:bottom-7 sm:right-7">
              <ShoppingBag size={22} />
            </div>
          </div>

          {/* Right: Content */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#80AB5E]/10 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#63854a]">
              <ShoppingBag size={14} />
              Your shopping bag
            </div>

            <h1 className="max-w-md text-3xl font-extrabold leading-[1.15] tracking-tight text-[#17251b] sm:text-4xl lg:text-[42px]">
              Your cart is
              <span className="block text-[#80AB5E]">feeling lonely!</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
              Looks like you haven't added anything to your cart yet. Discover
              something you love at{" "}
              <span className="font-semibold text-slate-700">{shopName}</span>{" "}
              and make your shopping bag happy.
            </p>

            {/* CTA */}
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleContinueShopping}
              className="group mt-7 flex w-full items-center justify-center gap-3 rounded-md bg-[#63854a] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#63854a]/20 transition-colors duration-300 hover:bg-[#4f713a] sm:w-auto sm:min-w-[230px]"
            >
              Explore Products
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </motion.button>

            <p className="mt-4 text-xs text-slate-400">
              Your next favourite product is just a click away.
            </p>

            {/* Benefits */}
            <div className="mt-8 grid w-full grid-cols-3 gap-2 border-t border-slate-100 pt-6 sm:gap-4">
              <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#80AB5E]/10 text-[#63854a]">
                  <Truck size={17} />
                </div>
                <span className="text-[10px] font-semibold leading-4 text-slate-600 sm:text-xs">
                  Easy Delivery
                </span>
              </div>

              <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#80AB5E]/10 text-[#63854a]">
                  <ShieldCheck size={17} />
                </div>
                <span className="text-[10px] font-semibold leading-4 text-slate-600 sm:text-xs">
                  Secure Shopping
                </span>
              </div>

              <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#80AB5E]/10 text-[#63854a]">
                  <Heart size={17} />
                </div>
                <span className="text-[10px] font-semibold leading-4 text-slate-600 sm:text-xs">
                  Made for You
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <p className="mt-6 text-center text-[11px] font-medium tracking-wide text-slate-400">
          A LITTLE DISCOVERY CAN MAKE YOUR DAY BETTER
        </p>
      </motion.div>
    </section>
  );
};

export default EmptyCartPage;
