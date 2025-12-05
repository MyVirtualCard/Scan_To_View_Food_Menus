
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
                    <motion.div style={descStyle} className="text-center">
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
