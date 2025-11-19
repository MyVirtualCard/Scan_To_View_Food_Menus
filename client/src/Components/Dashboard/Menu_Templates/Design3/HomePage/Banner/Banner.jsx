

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
//   const [selectedBannerIndex, setSelectedBannerIndex] = useState(0);
//   const [selectedBanner, setSelectedBanner] = useState(null);

//   // Fetch selected banner dynamic data
//   useEffect(() => {
//     if (!shopId) return;

//     const fetchBanner = async () => {
//       try {
//         const res = await axios.get(`${backendUrl}/api/theme/banner/${shopUsername}`);

//         if (res.data.success && res.data.data.length > 0) {
//           setSelectedBanner(res.data.data[selectedBannerIndex] || null);
//         }
//       } catch (err) {
//         console.error("Error fetching banners:", err);
//       }
//     };

//     fetchBanner();
//   }, [shopId, selectedBannerIndex]);

//   // Auto slide
//   useEffect(() => {
//     if (!banners.length) return;

//     const timer = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % banners.length);
//     }, 5000);

//     return () => clearInterval(timer);
//   }, [banners]);

//   // Sync text-banner with current image
//   useEffect(() => {
//     setSelectedBannerIndex(current);
//   }, [current]);

//   if (!banners.length) return null;

//   const currentBanner = banners[current];

//   // Check if this banner has any dynamic values
//   const hasDynamicContent =
//     selectedBanner &&
//     (selectedBanner.offerQuote ||
//       selectedBanner.title ||
//       selectedBanner.description);

//   // Extract dynamic styling safely
//   const {
//     borderRadius = "0px",
//     height = "90vh",
//     // overlayColor = "rgba(0,0,0,0.3)",
//     animation = "fade-slide",
//   } = bannerStyling;

//   return (
//     <div
//       className="banner-container"
//       style={{
//         borderRadius,
//         height,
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
//           initial={animation === "fade-slide" ? { opacity: 0, y: 40 } : { opacity: 0 }}
//           animate={animation === "fade-slide" ? { opacity: 1, y: 0 } : { opacity: 1 }}
//           exit={animation === "fade-slide" ? { opacity: 0, y: -40 } : { opacity: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           {/* Overlay only if dynamic content exists */}
//           {hasDynamicContent && (
//             <div
//               className="banner-overlay"
//               style={{
//                 // background: overlayColor,
//                 borderRadius,
//                 width: "100%",
//                 height: "100%",
//                 position: "absolute",
//                 top:'0%',
//                 left:'0%',
          
//               }}
//             />
//           )}

//           {/* Dynamic Content (Only when present) */}
//           {hasDynamicContent && selectedBanner && (
//             <div className="banner-content-wrapper">

//               {/* Offer */}
//               {selectedBanner.offerQuote && (
//                 <div
//                   className="banner-offer"
//                   style={{
//                     position: "relative",
//                     top: `${selectedBanner.offerTop}%`,
//                     left: `${selectedBanner.offerLeft}%`,
//                     fontFamily: selectedBanner.offerFontFamily,
//                     fontSize: `${selectedBanner.offerFontSize}px`,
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
//                     position: "absolute",
//                     top: `${selectedBanner.titleTop}%`,
//                     left: `${selectedBanner.titleLeft}%`,
//                     fontFamily: selectedBanner.titleFontFamily,
//                     fontSize: `${selectedBanner.titleFontSize}px`,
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
//                     position: "absolute",
//                     top: `${selectedBanner.descTop}%`,
//                     left: `${selectedBanner.descLeft}%`,
//                     fontFamily: selectedBanner.descFontFamily,
//                     fontSize: `${selectedBanner.descFontSize}px`,
//                     fontWeight: selectedBanner.descFontWeight,
//                     color: selectedBanner.descColor,
//                     maxWidth: "40%",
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

  const shopId = Shop?._id;
  const shopUsername = Shop?.shopUsername;

  const banners = useMemo(() => Shop?.banner || [], [Shop]);
  const bannerStyling = useMemo(() => DynamicStyling?.banners || {}, [DynamicStyling]);

  const [current, setCurrent] = useState(0);
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [deviceType, setDeviceType] = useState("desktop"); // mobile | tablet | desktop

  /** --------------------------------------------------------
   *  🟩 1. Device Detection (Auto)
   * -------------------------------------------------------- */
  useEffect(() => {
    const updateDevice = () => {
      const w = window.innerWidth;
      if (w <= 600) setDeviceType("mobile");
      else if (w <= 992) setDeviceType("tablet");
      else setDeviceType("desktop");
    };
    updateDevice();
    window.addEventListener("resize", updateDevice);
    return () => window.removeEventListener("resize", updateDevice);
  }, []);

  /** --------------------------------------------------------
   *  🟩 2. Fetch Selected Banner Dynamic Data
   * -------------------------------------------------------- */
  useEffect(() => {
    if (!shopId) return;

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
  }, [shopId, current]);

  /** --------------------------------------------------------
   *  🟩 3. Auto Slide
   * -------------------------------------------------------- */
  useEffect(() => {
    if (!banners.length) return;
    const timer = setInterval(() => {
      setCurrent((p) => (p + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners]);

  if (!banners.length) return null;

  const currentBanner = banners[current];

  /** --------------------------------------------------------
   *  🟩 4. Responsive Values Based on Device
   * -------------------------------------------------------- */
  const deviceRules = {
    mobile: {
      height: "60vh",
      fontScale: 0.55,
      maxWidth: "85%",
    },
    tablet: {
      height: "75vh",
      fontScale: 0.75,
      maxWidth: "65%",
    },
    desktop: {
      height: bannerStyling.height || "90vh",
      fontScale: 1,
      maxWidth: "40%",
    },
  };

  const rules = deviceRules[deviceType];

  // Utility for scaling font-size dynamically
  const scaleFont = (size) => size * rules.fontScale + "px";

  // Is dynamic data available?
  const hasDynamicContent =
    selectedBanner &&
    (selectedBanner.offerQuote ||
      selectedBanner.title ||
      selectedBanner.description);

  /** --------------------------------------------------------
   *  🟩 5. Component Render
   * -------------------------------------------------------- */
  return (
    <div
      className="banner-container"
      style={{
        borderRadius: bannerStyling.borderRadius || "0px",
        height: rules.height,
        overflow: "hidden",
        position: "relative",
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="banner-slide"
          style={{
            backgroundImage: `url(${currentBanner.url})`,
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.8 }}
        >
       

          {/* Dynamic Text Content */}
          {hasDynamicContent && selectedBanner && (
            <div className="banner-content-wrapper">

              {/* Offer */}
              {selectedBanner.offerQuote && (
                <div
                  className="banner-offer"
                  style={{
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

              {/* Title */}
              {selectedBanner.title && (
                <div
                  className="banner-title"
                  style={{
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

              {/* Description */}
              {selectedBanner.description && (
                <div
                  className="banner-desc"
                  style={{
                    top: `${selectedBanner.descTop}%`,
                    left: `${selectedBanner.descLeft}%`,
                    fontFamily: selectedBanner.descFontFamily,
                    fontSize: scaleFont(selectedBanner.descFontSize),
                    fontWeight: selectedBanner.descFontWeight,
                    color: selectedBanner.descColor,
                    maxWidth: rules.maxWidth,
                    lineHeight: "1.4",
                  }}
                >
                  {selectedBanner.description}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
