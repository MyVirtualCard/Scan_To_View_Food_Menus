


// import { useState, useEffect, useMemo, useContext, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import axios from "axios";
// import "./Banner.scss";
// import { AppContext } from "../../../../../../../Context/Global_Context";

// export default function Banner({ Shop, DynamicStyling }) {
//   const { backendUrl } = useContext(AppContext);

//   const shopUsername = Shop?.shopUsername;

//   const banners = useMemo(() => Shop?.banner || [], [Shop]);
//   const bannerStyling = useMemo(() => DynamicStyling?.banners || {}, [DynamicStyling]);

//   const [current, setCurrent] = useState(0);
//   const [selectedBanner, setSelectedBanner] = useState(null);
//   const [direction, setDirection] = useState(0);

//   const isMobile = window.innerWidth <= 640;
//   const isTablet = window.innerWidth > 640 && window.innerWidth < 1024;

//   const getValue = (desktop, mobile, isMobile) =>
//     isMobile ? mobile : desktop;

//   /** Fetch selected banner */
//   useEffect(() => {
//     if (!shopUsername) return;
//     const fetchBanner = async () => {
//       try {
//         const res = await axios.get(`${backendUrl}/api/theme/banner/${shopUsername}`);
//         if (res.data.success && res.data.data.length > 0) {
//           setSelectedBanner(res.data.data[current] || null);
//         }
//       } catch (err) {
//         console.error("Banner fetch error:", err);
//       }
//     };
//     fetchBanner();
//   }, [shopUsername, current]);

//   /** Auto slide */
//   useEffect(() => {
//     if (!banners.length) return;
//     const timer = setInterval(() => handleNext(), 5000);
//     return () => clearInterval(timer);
//   }, [banners, current]);

//   /** Manual controls */
//   const handleNext = () => {
//     setDirection(1);
//     setCurrent((p) => (p + 1) % banners.length);
//   };

//   const handlePrev = () => {
//     setDirection(-1);
//     setCurrent((p) => (p - 1 + banners.length) % banners.length);
//   };

//   const goToSlide = (i) => {
//     if (i === current) return;
//     setDirection(i > current ? 1 : -1);
//     setCurrent(i);
//   };

//   if (!banners.length) return null;

//   const currentBanner = banners[current];

//   /** FONT Scaling */
//   const deviceWidth = window.innerWidth;
//   let fontScale = 1;
//   if (deviceWidth <= 600) fontScale = 0.55;
//   else if (deviceWidth <= 992) fontScale = 0.75;
//   const scaleFont = (size) => size * fontScale + "px";

//   const hasDynamicContent =
//     selectedBanner &&
//     (selectedBanner.offerQuote ||
//       selectedBanner.title ||
//       selectedBanner.description);

//   /** SLIDE Animation Variants */
//   const slideVariants = {
//     enter: (direction) => ({
//       x: direction > 0 ? "100%" : "-100%",
//       opacity: 0,
//     }),
//     center: { x: 0, opacity: 1 },
//     exit: (direction) => ({
//       x: direction > 0 ? "-100%" : "100%",
//       opacity: 0,
//     }),
//   };

//   /** TEXT Smooth Fade In */
//   const textFade = {
//     hidden: { opacity: 0, y: 20 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
//   };

//   return (
//     <div
//       className="banner-container w-full relative overflow-hidden"
//       style={{
//         borderRadius: bannerStyling.borderRadius || "0px",
//         height: isMobile ? "250px" : isTablet ? "60vh" : "83vh",
//       }}
//     >
//       {/* 🔥 LEFT ARROW */}
//       <button
//         onClick={handlePrev}
//         className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-white/70 hover:bg-white text-black px-3 py-2 rounded-full shadow-md"
//       >
//         ❮
//       </button>

//       {/* 🔥 RIGHT ARROW */}
//       <button
//         onClick={handleNext}
//         className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-white/70 hover:bg-white text-black px-3 py-2 rounded-full shadow-md"
//       >
//         ❯
//       </button>

//       {/* 🔥 SLIDES */}
//       <AnimatePresence mode="wait" custom={direction}>
//         <motion.div
//           key={current}
//           custom={direction}
//           variants={slideVariants}
//           initial="enter"
//           animate="center"
//           exit="exit"
//           transition={{ duration: 0.8, ease: "easeInOut" }}
//           className="absolute w-full h-full"
//         >
//           <img
//             src={currentBanner.url}
//             className="w-full h-full object-cover"
//             alt=""
//             draggable="false"
//           />

//           {/* TEXT OVERLAY */}
//           <motion.div
//             variants={textFade}
//             initial="hidden"
//             animate="show"
//             className="absolute inset-0 w-full h-full pointer-events-none"
//           >
//             {hasDynamicContent && selectedBanner && (
//               <>
//                 {/* OFFER */}
//                 {selectedBanner.offerQuote && (
//                   <div
//                     style={{
//                       position: "absolute",
//                       top: `${getValue(
//                         selectedBanner.offerTop,
//                         selectedBanner.mobileOfferTop,
//                         isMobile
//                       )}%`,
//                       left: `${getValue(
//                         selectedBanner.offerLeft,
//                         selectedBanner.mobileOfferLeft,
//                         isMobile
//                       )}%`,
//                       fontFamily: selectedBanner.offerFontFamily,
//                       fontSize: scaleFont(
//                         getValue(
//                           selectedBanner.offerFontSize,
//                           selectedBanner.mobileOfferFontSize,
//                           isMobile
//                         )
//                       ),
//                       fontWeight: selectedBanner.offerFontWeight,
//                       color: getValue(
//                         selectedBanner.offerColor,
//                         selectedBanner.mobileOfferColor,
//                         isMobile
//                       ),
//                     }}
//                   >
//                     {selectedBanner.offerQuote}
//                   </div>
//                 )}

//                 {/* TITLE */}
//                 {selectedBanner.title && (
//                   <div
//                     style={{
//                       position: "absolute",
//                       top: `${getValue(
//                         selectedBanner.titleTop,
//                         selectedBanner.mobileTitleTop,
//                         isMobile
//                       )}%`,
//                       left: `${getValue(
//                         selectedBanner.titleLeft,
//                         selectedBanner.mobileTitleLeft,
//                         isMobile
//                       )}%`,
//                       fontFamily: selectedBanner.titleFontFamily,
//                       fontSize: scaleFont(
//                         getValue(
//                           selectedBanner.titleFontSize,
//                           selectedBanner.mobileTitleFontSize,
//                           isMobile
//                         )
//                       ),
//                       fontWeight: selectedBanner.titleFontWeight,
//                       color: getValue(
//                         selectedBanner.titleColor,
//                         selectedBanner.mobileTitleColor,
//                         isMobile
//                       ),
//                     }}
//                   >
//                     {selectedBanner.title}
//                   </div>
//                 )}

//                 {/* DESCRIPTION */}
//                 {selectedBanner.description && (
//                   <div
//                     style={{
//                       position: "absolute",
//                       top: `${getValue(
//                         selectedBanner.descTop,
//                         selectedBanner.mobileDescTop,
//                         isMobile
//                       )}%`,
//                       left: `${getValue(
//                         selectedBanner.descLeft,
//                         selectedBanner.mobileDescLeft,
//                         isMobile
//                       )}%`,
//                       maxWidth: isMobile ? "90%" : "100%",
//                       fontFamily: selectedBanner.descFontFamily,
//                       fontSize: scaleFont(
//                         getValue(
//                           selectedBanner.descFontSize,
//                           selectedBanner.mobileDescFontSize,
//                           isMobile
//                         )
//                       ),
//                       fontWeight: selectedBanner.descFontWeight,
//                       color: getValue(
//                         selectedBanner.descColor,
//                         selectedBanner.mobileDescColor,
//                         isMobile
//                       ),
//                       lineHeight: "1.4",
//                     }}
//                   >
//                     {selectedBanner.description}
//                   </div>
//                 )}
//               </>
//             )}
//           </motion.div>
//         </motion.div>
//       </AnimatePresence>

//       {/* 🔥 DOTS */}
//       <div className="absolute bottom-4 w-full flex justify-center gap-2 z-30">
//         {banners.map((_, i) => (
//           <div
//             key={i}
//             onClick={() => goToSlide(i)}
//             className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
//               i === current ? "bg-white scale-125" : "bg-white/50"
//             }`}
//           ></div>
//         ))}
//       </div>
//     </div>
//   );
// }
import { useState, useEffect, useMemo, useContext } from "react";
import { motion } from "framer-motion";
import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import "./Banner.scss";
import { AppContext } from "../../../../../../../Context/Global_Context";

export default function Banner({ Shop, DynamicStyling }) {
  const { backendUrl } = useContext(AppContext);

  const shopUsername = Shop?.shopUsername;
  const banners = useMemo(() => Shop?.banner || [], [Shop]);
  const bannerStyling = useMemo(() => DynamicStyling?.banners || {}, [DynamicStyling]);

  const [current, setCurrent] = useState(0);
  const [selectedBanner, setSelectedBanner] = useState(null);

  const isMobile =
    typeof window !== "undefined" ? window.innerWidth <= 640 : false;
  const isTablet =
    typeof window !== "undefined"
      ? window.innerWidth > 640 && window.innerWidth < 1024
      : false;

  const getValue = (desktop, mobile) =>
    isMobile ? mobile ?? desktop : desktop ?? mobile;

  /** Fetch selected banner */
  useEffect(() => {
    if (!shopUsername) return;
    const fetchBanner = async () => {
      try {
        const res = await axios.get(
          `${backendUrl}/api/theme/banner/${shopUsername}`
        );
        if (res.data.success && res.data.data.length > 0) {
          setSelectedBanner(res.data.data[current] || null);
        } else {
          setSelectedBanner(null);
        }
      } catch (err) {
        console.error("Banner fetch error:", err);
        setSelectedBanner(null);
      }
    };
    fetchBanner();
  }, [shopUsername, current, backendUrl]);

  if (!banners.length) return null;

  /** FONT Scaling */
  const deviceWidth = typeof window !== "undefined" ? window.innerWidth : 1200;
  let fontScale = 1;
  if (deviceWidth <= 600) fontScale = 0.55;
  else if (deviceWidth <= 992) fontScale = 0.75;

  const scaleFont = (size) =>
    typeof size === "number" ? `${size * fontScale}px` : size || "16px";

  const hasDynamicContent =
    selectedBanner &&
    (selectedBanner.offerQuote ||
      selectedBanner.title ||
      selectedBanner.description);

  /** TEXT Animation */
  const textMotion = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  /** Compute overlay styles */
  const offerStyle = selectedBanner
    ? {
        position: "absolute",
        top: `${getValue(
          selectedBanner.offerTop ?? 5,
          selectedBanner.mobileOfferTop ?? 5
        )}%`,
        left: `${getValue(
          selectedBanner.offerLeft ?? 5,
          selectedBanner.mobileOfferLeft ?? 5
        )}%`,
        fontFamily: selectedBanner.offerFontFamily || "inherit",
        fontSize: scaleFont(
          getValue(
            selectedBanner.offerFontSize ?? 20,
            selectedBanner.mobileOfferFontSize ?? 18
          )
        ),
        fontWeight: selectedBanner.offerFontWeight || 600,
        color: getValue(
          selectedBanner.offerColor,
          selectedBanner.mobileOfferColor
        ),
        whiteSpace: "pre-wrap",
        pointerEvents: "none",
      }
    : {};

  const titleStyle = selectedBanner
    ? {
        position: "absolute",
        top: `${getValue(
          selectedBanner.titleTop ?? 20,
          selectedBanner.mobileTitleTop ?? 18
        )}%`,
        left: `${getValue(
          selectedBanner.titleLeft ?? 5,
          selectedBanner.mobileTitleLeft ?? 5
        )}%`,
        fontFamily: selectedBanner.titleFontFamily || "inherit",
        fontSize: scaleFont(
          getValue(
            selectedBanner.titleFontSize ?? 36,
            selectedBanner.mobileTitleFontSize ?? 28
          )
        ),
        fontWeight: selectedBanner.titleFontWeight || 700,
        color: getValue(
          selectedBanner.titleColor,
          selectedBanner.mobileTitleColor
        ),
        whiteSpace: "pre-wrap",
      }
    : {};

  const descStyle = selectedBanner
    ? {
        position: "absolute",
        top: `${getValue(
          selectedBanner.descTop ?? 35,
          selectedBanner.mobileDescTop ?? 34
        )}%`,
        left: `${getValue(
          selectedBanner.descLeft ?? 5,
          selectedBanner.mobileDescLeft ?? 5
        )}%`,
        maxWidth: isMobile ? "90%" : "60%",
        fontFamily: selectedBanner.descFontFamily || "inherit",
        fontSize: scaleFont(
          getValue(
            selectedBanner.descFontSize ?? 16,
            selectedBanner.mobileDescFontSize ?? 14
          )
        ),
        fontWeight: selectedBanner.descFontWeight || 400,
        color: getValue(
          selectedBanner.descColor,
          selectedBanner.mobileDescColor
        ),
        lineHeight: "1.4",
        whiteSpace: "pre-wrap",
      }
    : {};

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        borderRadius: bannerStyling.borderRadius || "0px",
        height: isMobile ? "250px" : isTablet ? "60vh" : "83vh",
      }}
    >
      <Swiper
        modules={[Autoplay, Navigation, Pagination, EffectFade]}
        autoplay={{ delay: 5000 }}
        effect="fade"
        loop={true}
        navigation
        pagination={{ clickable: true }}
        onSlideChange={(s) => setCurrent(s.realIndex)}
        className="w-full h-full"
      >
        {banners.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-full relative">
              <img
                src={slide.url}
                alt=""
                className="w-full h-full object-cover absolute inset-0"
                draggable="false"
                onDragStart={(e) => e.preventDefault()}
              />

              {/* TEXT OVERLAY */}
              {hasDynamicContent && selectedBanner && current === index && (
                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={textMotion}
                  className="absolute inset-0 pointer-events-none"
                >
                  {selectedBanner.offerQuote && (
                    <motion.div style={offerStyle}>
                      {selectedBanner.offerQuote}
                    </motion.div>
                  )}

                  {selectedBanner.title && (
                    <motion.div style={titleStyle}>
                      {selectedBanner.title}
                    </motion.div>
                  )}

                  {selectedBanner.description && (
                    <motion.div style={descStyle}>
                      {selectedBanner.description}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
