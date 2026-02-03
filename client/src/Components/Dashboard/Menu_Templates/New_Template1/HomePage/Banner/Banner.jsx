import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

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
  return (
    <section className="w-full">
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
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true, // 🔥 hover stops sliding
        }}
        navigation
        pagination={{ clickable: true }}
        loop
        speed={700}
        className="w-full"
      >
        {Shop?.banner?.map((banner) => (
          <SwiperSlide key={banner._id}>
            <div className="relative h-[200px] min-h-[200px]  sm:min-h-[400px]  lg:min-h-[83vh]">
              <img
                src={banner.url}
                alt={'banner'}
                loading="lazy"
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/10" />

              {/* Content */}
              {/* <div className="absolute inset-0 flex items-center px-6 sm:px-12">
                <div className="max-w-lg">
                  <span className="inline-block bg-white px-3 py-1 text-xs font-semibold rounded-full mb-3">
                    {banner.badge}
                  </span>

                  <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
                    {banner.title}
                  </h2>

                  <p className="mt-2 text-lg sm:text-2xl font-semibold text-orange-600">
                    {banner.subtitle}
                  </p>

                  <button className="mt-5 px-6 py-2 bg-black text-white text-sm font-medium rounded-md hover:opacity-90">
                    {banner.cta}
                  </button>
                </div>
              </div> */}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>}
     
    </section>
  );
};

export default Banner;
