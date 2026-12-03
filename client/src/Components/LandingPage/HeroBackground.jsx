// import { useEffect } from "react";
// import { motion, useReducedMotion } from "framer-motion";

// import heroBackImg from "../../assets/Landingpage/onlineshop4u-hero-pastel.png";

// import heroBackImg_mobile from "../../assets/Landingpage/onlineshop4u-hero-pastel_mobile1.png";

// export default function HeroBackground() {
//   const shouldReduceMotion = useReducedMotion();

//   // Preload the background image
//   useEffect(() => {
//     const image = new Image();
//     image.src = heroBackImg;
//   }, []);

//   return (
//     <div
//       className="
//         pointer-events-none absolute inset-0 z-0
//         overflow-hidden bg-[#fffaf8] max-h-[700px] sm:max-h-auto
//       "
//       aria-hidden="true"
//     >
//       {/* Responsive animated background */}
//       <motion.img
//         src={heroBackImg}
//         alt=""
//         initial={{
//           opacity: 0,
//           scale: shouldReduceMotion ? 1 : 1.025,
//         }}
//         animate={{
//           opacity: 1,
//           scale: shouldReduceMotion ? 1 : 1.06,
//         }}
//         transition={{
//           opacity: {
//             duration: shouldReduceMotion ? 0 : 1.5,
//             ease: "easeInOut",
//           },
//           scale: {
//             duration: shouldReduceMotion ? 0 : 12,
//             ease: "easeOut",
//           },
//         }}
//         className="
//           absolute inset-0
//           h-full w-full
//           object-cover
//           object-[55%_center]
//           sm:object-center
//           will-change-[opacity,transform]     md:block hidden
//         "
//         draggable={false}
//       />
//       <motion.img
//         src={heroBackImg_mobile}
//         alt=""
//         initial={{
//           opacity: 0,
//           scale: shouldReduceMotion ? 1 : 1.025,
//         }}
//         animate={{
//           opacity: 1,
//           scale: shouldReduceMotion ? 1 : 1.06,
//         }}
//         transition={{
//           opacity: {
//             duration: shouldReduceMotion ? 0 : 1.5,
//             ease: "easeInOut",
//           },
//           scale: {
//             duration: shouldReduceMotion ? 0 : 12,
//             ease: "easeOut",
//           },
//         }}
//         className="
//           absolute inset-0
//           h-full w-full
//           object-cover
//           object-[55%_center]
//           sm:object-center
//           will-change-[opacity,transform] backdrop-brightness-50     md:hidden block
//         "
//         draggable={false}
//       />
//       {/* Responsive soft pastel glows */}
//       <motion.div
//         animate={
//           shouldReduceMotion
//             ? {}
//             : {
//                 x: ["-3%", "4%", "-3%"],
//                 y: ["0%", "3%", "0%"],
//                 scale: [1, 1.06, 1],
//               }
//         }
//         transition={{
//           duration: 18,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//         className="
//           absolute -left-20 -top-16
//           h-52 w-52 rounded-full
//           bg-[#fff0b5]/25 blur-[65px]
//           sm:h-80 sm:w-80 sm:blur-[90px]
//           lg:h-[450px] lg:w-[450px]
//         "
//       />

//       <motion.div
//         animate={
//           shouldReduceMotion
//             ? {}
//             : {
//                 x: ["3%", "-4%", "3%"],
//                 y: ["0%", "-3%", "0%"],
//                 scale: [1, 1.08, 1],
//               }
//         }
//         transition={{
//           duration: 22,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//         className="
//           absolute -right-20 top-[10%]
//           h-56 w-56 rounded-full
//           bg-[#f7b9d0]/20 blur-[70px]
//           sm:h-80 sm:w-80 sm:blur-[100px]
//           lg:h-[450px] lg:w-[450px]
//         "
//       />

//       <motion.div
//         animate={
//           shouldReduceMotion
//             ? {}
//             : {
//                 x: ["-3%", "4%", "-3%"],
//                 scale: [1, 1.06, 1],
//               }
//         }
//         transition={{
//           duration: 20,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//         className="
//           absolute -bottom-20 left-[25%]
//           h-48 w-48 rounded-full
//           bg-[#d9c8ff]/20 blur-[65px]
//           sm:h-72 sm:w-72 sm:blur-[90px]
//         "
//       />
//     </div>
//   );
// }

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

import heroBackImg from "../../assets/Landingpage/onlineshop4u-hero-pastel.png";
import heroBackImgMobile from "../../assets/Landingpage/onlineshop4u-hero-pastel_mobile1.png";

export default function HeroBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="
        pointer-events-none absolute inset-0 z-0
        max-h-[700px] overflow-hidden bg-[#fffaf8]
      "
      aria-hidden="true"
    >
      {/* Responsive image loading */}
      <picture className="absolute inset-0 block h-full w-full">
        <source media="(max-width: 767px)" srcSet={heroBackImgMobile} />

        <img
          src={heroBackImg}
          alt=""
          fetchPriority="high"
          decoding="async"
          loading="eager"
          draggable={false}
          className="
            absolute inset-0 h-full w-full
            object-cover object-center
            select-none
          "
        />
      </picture>

      {/* Static readability overlay */}
      <div className="absolute inset-0 bg-white/5 md:bg-transparent" />

      {/* Lightweight animated gradient glows */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            animate={{
              x: ["-3%", "3%", "-3%"],
              y: ["0%", "3%", "0%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute -left-20 -top-20
              h-64 w-64 rounded-full
              bg-[#fff0b5]/20 blur-[60px]
              sm:h-80 sm:w-80
              lg:h-[400px] lg:w-[400px]
            "
          />

          <motion.div
            animate={{
              x: ["3%", "-3%", "3%"],
              y: ["0%", "-2%", "0%"],
            }}
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute -right-20 top-[10%]
              h-64 w-64 rounded-full
              bg-[#f7b9d0]/20 blur-[65px]
              sm:h-80 sm:w-80
              lg:h-[400px] lg:w-[400px]
            "
          />

          <motion.div
            animate={{
              x: ["-3%", "3%", "-3%"],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute -bottom-20 left-[25%]
              h-56 w-56 rounded-full
              bg-[#d9c8ff]/20 blur-[60px]
              sm:h-72 sm:w-72
            "
          />
        </>
      )}

      {/* Soft pastel finish */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-b
          from-white/5 via-transparent to-white/10
        "
      />
    </div>
  );
}
