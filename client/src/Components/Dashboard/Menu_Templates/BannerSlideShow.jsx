// components/BannerSlideshow.jsx
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const BannerSlideshow = ({ Shop }) => {
  if (!Array.isArray(Shop.banner) || Shop?.banner.length === 0) return null;

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 800,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };


  return (
<div className="w-full h-full items-center justify-center align-middle">
  <Slider {...settings}>
    {Shop?.banner?.map((banner, index) => (
      <div key={index} className="w-full">
        <div className="w-full h-[200px] sm:h-[100vh] md:h-[100vh]">
          <img
            src={banner.url}
            alt={`banner-${index}`}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    ))}
  </Slider>
</div>


  );
};

export default BannerSlideshow;
