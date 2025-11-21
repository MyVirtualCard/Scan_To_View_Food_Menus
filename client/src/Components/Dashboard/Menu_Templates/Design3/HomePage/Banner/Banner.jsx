

// import { useState, useEffect, useMemo, useContext } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import axios from "axios";
// import "./Banner.scss";
// import { AppContext } from "../../../../../../../Context/Global_Context";

// export default function Banner({ Shop, DynamicStyling }) {
//   const { backendUrl } = useContext(AppContext);

//   const shopId = Shop?._id;
//   const shopUsername = Shop?.shopUsername;

//   const banners = useMemo(() => Shop?.banner || [], [Shop]);
//   const bannerStyling = useMemo(() => DynamicStyling?.banners || {}, [DynamicStyling]);

//   const [current, setCurrent] = useState(0);
//   const [selectedBanner, setSelectedBanner] = useState(null);
//   const [deviceType, setDeviceType] = useState("desktop"); // mobile | tablet | desktop

//   /** --------------------------------------------------------
//    *  🟩 1. Device Detection (Auto)
//    * -------------------------------------------------------- */
//   useEffect(() => {
//     const updateDevice = () => {
//       const w = window.innerWidth;
//       if (w <= 600) setDeviceType("mobile");
//       else if (w <= 992) setDeviceType("tablet");
//       else setDeviceType("desktop");
//     };
//     updateDevice();
//     window.addEventListener("resize", updateDevice);
//     return () => window.removeEventListener("resize", updateDevice);
//   }, []);

//   /** --------------------------------------------------------
//    *  🟩 2. Fetch Selected Banner Dynamic Data
//    * -------------------------------------------------------- */
//   useEffect(() => {
//     if (!shopId) return;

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
//   }, [shopId, current]);

//   /** --------------------------------------------------------
//    *  🟩 3. Auto Slide
//    * -------------------------------------------------------- */
//   useEffect(() => {
//     if (!banners.length) return;
//     const timer = setInterval(() => {
//       setCurrent((p) => (p + 1) % banners.length);
//     }, 5000);
//     return () => clearInterval(timer);
//   }, [banners]);

//   if (!banners.length) return null;

//   const currentBanner = banners[current];

//   /** --------------------------------------------------------
//    *  🟩 4. Responsive Values Based on Device
//    * -------------------------------------------------------- */
//   const deviceRules = {
//     mobile: {
//       height: "60vh",
//       fontScale: 0.55,
//       maxWidth: "85%",
//     },
//     tablet: {
//       height: "75vh",
//       fontScale: 0.75,
//       maxWidth: "65%",
//     },
//     desktop: {
//       height: bannerStyling.height || "83vh",
//       fontScale: 1,
//       maxWidth: "40%",
//     },
//   };

//   const rules = deviceRules[deviceType];

//   // Utility for scaling font-size dynamically
//   const scaleFont = (size) => size * rules.fontScale + "px";

//   // Is dynamic data available?
//   const hasDynamicContent =
//     selectedBanner &&
//     (selectedBanner.offerQuote ||
//       selectedBanner.title ||
//       selectedBanner.description);

//   /** --------------------------------------------------------
//    *  🟩 5. Component Render
//    * -------------------------------------------------------- */
//   return (
//     <div
//       className="banner-container"
//       style={{
//         borderRadius: bannerStyling.borderRadius || "0px",
//         height: rules.height,
//         overflow: "hidden",
//         position: "relative",
//       }}
//     >
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={current}
//           className="banner-slide"
//           style={{
//             backgroundImage: `url(${currentBanner.url})`,
//           }}
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0, y: -40 }}
//           transition={{ duration: 0.8 }}
//         >
       

//           {/* Dynamic Text Content */}
//           {hasDynamicContent && selectedBanner && (
//             <div className="banner-content-wrapper">

//               {/* Offer */}
//               {selectedBanner.offerQuote && (
//                 <div
//                   className="banner-offer"
//                   style={{
//                     top: `${selectedBanner.offerTop}%`,
//                     left: `${selectedBanner.offerLeft}%`,
//                     fontFamily: selectedBanner.offerFontFamily,
//                     fontSize: scaleFont(selectedBanner.offerFontSize),
//                     fontWeight: selectedBanner.offerFontWeight,
//                     color: selectedBanner.offerColor,
//                   }}
//                 >
//                   {selectedBanner.offerQuote}
//                 </div>
//               )}

//               {/* Title */}
//               {selectedBanner.title && (
//                 <div
//                   className="banner-title"
//                   style={{
//                     top: `${selectedBanner.titleTop}%`,
//                     left: `${selectedBanner.titleLeft}%`,
//                     fontFamily: selectedBanner.titleFontFamily,
//                     fontSize: scaleFont(selectedBanner.titleFontSize),
//                     fontWeight: selectedBanner.titleFontWeight,
//                     color: selectedBanner.titleColor,
//                   }}
//                 >
//                   {selectedBanner.title}
//                 </div>
//               )}

//               {/* Description */}
//               {selectedBanner.description && (
//                 <div
//                   className="banner-desc"
//                   style={{
//                     top: `${selectedBanner.descTop}%`,
//                     left: `${selectedBanner.descLeft}%`,
//                     fontFamily: selectedBanner.descFontFamily,
//                     fontSize: scaleFont(selectedBanner.descFontSize),
//                     fontWeight: selectedBanner.descFontWeight,
//                     color: selectedBanner.descColor,
//                     maxWidth: rules.maxWidth,
//                     lineHeight: "1.4",
//                   }}
//                 >
//                   {selectedBanner.description}
//                 </div>
//               )}
//             </div>
//           )}
//         </motion.div>
//       </AnimatePresence>
//     </div>
//   );
// }


import { useState, useEffect, useMemo, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import "./Banner.scss";
import { AppContext } from "../../../../../../../Context/Global_Context";

export default function Banner({ Shop, DynamicStyling }) {
  const { backendUrl } = useContext(AppContext);

  const shopUsername = Shop?.shopUsername;

  const banners = useMemo(() => Shop?.banner || [], [Shop]);
  const bannerStyling = useMemo(() => DynamicStyling?.banners || {}, [DynamicStyling]);

  const [current, setCurrent] = useState(0);
  const [selectedBanner, setSelectedBanner] = useState(null);

  /** Fetch selected banner */
  useEffect(() => {
    if (!shopUsername) return;

    const fetchBanner = async () => {
      try {
        const res = await axios.get(`${backendUrl}/api/theme/banner/${shopUsername}`);
        if (res.data.success && res.data.data.length > 0) {
          setSelectedBanner(res.data.data[current] || null);
        }
      } catch (err) {
        console.error("Banner fetch error:", err);
      }
    };

    fetchBanner();
  }, [shopUsername, current]);

  /** Auto slide */
  useEffect(() => {
    if (!banners.length) return;
    const timer = setInterval(() => {
      setCurrent((p) => (p + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners]);

  if (!banners.length) return null;

  const currentBanner = banners[current];

  /** Device scaling (optional, kept same) */
  const deviceWidth = window.innerWidth;
  let fontScale = 1;

  if (deviceWidth <= 600) fontScale = 0.55;
  else if (deviceWidth <= 992) fontScale = 0.75;

  const scaleFont = (size) => size * fontScale + "px";

  const hasDynamicContent =
    selectedBanner &&
    (selectedBanner.offerQuote ||
      selectedBanner.title ||
      selectedBanner.description);

  /** ----------------------------------------------------------
   *  🔥 FIXED STRUCTURE — EXACT SAME AS EDITOR
   * ---------------------------------------------------------- */
  return (
    <div
      className="banner-container"
      style={{
        borderRadius: bannerStyling.borderRadius || "0px",
        height: "83vh",            // 🔥 EXACT MATCH WITH EDITOR
        overflow: "hidden",
        position: "relative",
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="relative w-full h-full"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.8 }}
        >
          {/* BACKGROUND IMAGE */}
          <img
            src={currentBanner.url}
            className="absolute inset-0 w-full h-full object-cover"
            alt=""
          />

          {/* 🔥 EXACT SAME OVERLAY WRAPPER AS EDITOR */}
          <div
            id="desktop-banner-overlay"
            className="absolute inset-0 w-full h-full"
            style={{ pointerEvents: "none" }}
          >
            {hasDynamicContent && selectedBanner && (
              <>
                {/* OFFER */}
                {selectedBanner.offerQuote && (
                  <div
                    style={{
                      position: "absolute",
                      top: `${selectedBanner.offerTop}%`,
                      left: `${selectedBanner.offerLeft}%`,
                      fontFamily: selectedBanner.offerFontFamily,
                      fontSize: scaleFont(selectedBanner.offerFontSize),
                      fontWeight: selectedBanner.offerFontWeight,
                      color: selectedBanner.offerColor,
                    }}
                  >
                    {selectedBanner.offerQuote}
                  </div>
                )}

                {/* TITLE */}
                {selectedBanner.title && (
                  <div
                    style={{
                      position: "absolute",
                      top: `${selectedBanner.titleTop}%`,
                      left: `${selectedBanner.titleLeft}%`,
                      fontFamily: selectedBanner.titleFontFamily,
                      fontSize: scaleFont(selectedBanner.titleFontSize),
                      fontWeight: selectedBanner.titleFontWeight,
                      color: selectedBanner.titleColor,
                    }}
                  >
                    {selectedBanner.title}
                  </div>
                )}

                {/* DESCRIPTION */}
                {selectedBanner.description && (
                  <div
                    style={{
                      position: "absolute",
                      top: `${selectedBanner.descTop}%`,
                      left: `${selectedBanner.descLeft}%`,
                      maxWidth: "40%",
                      fontFamily: selectedBanner.descFontFamily,
                      fontSize: scaleFont(selectedBanner.descFontSize),
                      fontWeight: selectedBanner.descFontWeight,
                      color: selectedBanner.descColor,
                      lineHeight: "1.4",
                    }}
                  >
                    {selectedBanner.description}
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
