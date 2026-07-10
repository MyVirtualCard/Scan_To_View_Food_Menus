import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import './Banner.scss'
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {motion} from 'framer-motion'
import banner1 from "../../../../../../assets/New_Template1/Banner/1.webp";
import banner2 from "../../../../../../assets/New_Template1/Banner/2.webp";
import banner3 from "../../../../../../assets/New_Template1/Banner/3.webp";
import banner4 from "../../../../../../assets/New_Template1/Banner/4.webp";
import banner5 from "../../../../../../assets/New_Template1/Banner/5.webp";
import banner6 from "../../../../../../assets/New_Template1/Banner/6.webp";
import banner7 from "../../../../../../assets/New_Template1/Banner/7.webp";

const banners = [
  {
    id: 1,
    image: banner1,
    title: "Fashion at Better Prices",
    subtitle: "Up to 75% Off",
    badge: "THE REPUBLIC SALE",
    cta: "Shop Now",
  },
  {
    id: 2,
    image: banner2,
    title: "New Season Styles",
    subtitle: "Min 50% Off",
    badge: "LIMITED DEAL",
    cta: "Explore",
  },
  {
    id: 3,
    image: banner3,
    title: "Trending Collections",
    subtitle: "Flat 40% Off",
    badge: "HOT PICKS",
    cta: "View Now",
  },
  {
    id: 4,
    image: banner4,
    title: "Daily Essentials",
    subtitle: "Best Prices",
    badge: "BEST DEALS",
    cta: "Shop Today",
  },
   {
    id: 5,
    image: banner5,
    title: "Daily Essentials",
    subtitle: "Best Prices",
    badge: "BEST DEALS",
    cta: "Shop Today",
  },
   {
    id: 6,
    image: banner6,
    title: "Daily Essentials",
    subtitle: "Best Prices",
    badge: "BEST DEALS",
    cta: "Shop Today",
  },
   {
    id: 7,
    image: banner7,
    title: "Daily Essentials",
    subtitle: "Best Prices",
    badge: "BEST DEALS",
    cta: "Shop Today",
  },
];

const Banner = ({Shop}) => {
  const [activeIndex, setActiveIndex] = useState(0);
const [progressKey, setProgressKey] = useState(0);
const banners = Shop?.banner || [];
const autoplayDelay = 4000
  return (
    <section className="w-full relative pt-4 sm:pt-[10vh]">
      {!Shop ?  
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true, // 🔥 hover stops sliding
        }}
        navigation
        pagination={{ clickable: true }}
        loop
        speed={700}
        className="w-full"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div className="relative h-auto sm:h-[350px] lg:h-[550px]">
              <img
                src={banner.image}
                alt={banner.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/10" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper> : 

<>
  <Swiper
    modules={[Autoplay]}
    autoplay={
      banners.length > 1
        ? {
            delay: autoplayDelay,
            disableOnInteraction: false,
          }
        : false
    }
    loop={banners.length > 1}
    speed={800}
    onSlideChange={(swiper) => {
      setActiveIndex(swiper.realIndex);
      setProgressKey((prev) => prev + 1);
    }}
    className="w-full"
  >
    {banners.map((banner) => (
      <SwiperSlide key={banner._id}>
        <div className="relative mx-0 sm:mx-0 mt-0 sm:mt-0 rounded-none sm:rounded-none overflow-hidden shadow-md">
          <div className="relative w-full h-[230px] sm:h-[350px] lg:h-[90vh]">
            <img
              src={banner.url}
              alt="banner"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>

  {/* SMALL PROGRESS LINES */}
  {banners.length > 1 && (
    <div className="flex justify-center gap-2 z-10  absolute left-1/2 bottom-2">
   {/* SMALL PROGRESS LINES */}
{banners.length > 1 && (
  <div className="
    absolute
    bottom-0 sm:bottom-0 md:bottom-0
    left-1/2
    -translate-x-1/2
    flex
    gap-2
    z-20
  ">
    {banners.map((_, index) => (
      <div
        key={index}
        className="relative h-[5px] w-6 sm:w-10 md:w-10 bg-white/10 rounded-full overflow-hidden"
      >
        {index === activeIndex && (
          <motion.div
            key={progressKey}
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{
              duration: autoplayDelay / 1500,
              ease: "linear",
            }}
            className="absolute left-0 top-0 h-full bg-white"
          />
        )}
      </div>
    ))}
  </div>
)}
    </div>
  )}
</>

      }
     
    </section>
  );
};

export default Banner;
