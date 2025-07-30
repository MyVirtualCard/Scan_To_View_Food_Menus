
// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const BannerSlideshow = ({ Shop }) => {
//   if (!Array.isArray(Shop.banner) || Shop?.banner.length === 0) return null;

//   const settings = {
//     dots: true,
//     infinite: true,
//     autoplay: true,
//     speed: 800,
//     autoplaySpeed: 3000,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: true,
//   };


//   return (
// <div className="w-full h-full items-center justify-center align-middle">
//   <Slider {...settings}>
//     {Shop?.banner?.map((banner, index) => (
//       <div key={index} className="w-full">
//         <div className="w-full h-[200px] sm:h-[100vh] md:h-[100vh]">
//           <img
//             src={banner.url}
//             alt={`banner-${index}`}
//             className="w-full h-full object-cover"
//           />
//         </div>
//       </div>
//     ))}
//   </Slider>
// </div>


//   );
// };

// export default BannerSlideshow;
// components/BannerSlideshow.jsx


// Custom Left Arrow
import React from "react";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./styles/BannerSlideshow.scss"; // Optional for extra styling

const NextArrow = ({ onClick }) => (
  <div
    className="custom-arrow right"
    onClick={onClick}
  >
    <ChevronRight size={24} />
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div
    className="custom-arrow left"
    onClick={onClick}
  >
    <ChevronLeft size={24} />
  </div>
);

const BannerSlideshow = ({ Shop }) => {
  if (!Array.isArray(Shop?.banner) || Shop?.banner.length === 0) return null;

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="w-full h-full">
      <Slider {...settings}>
        {Shop.banner.map((banner, index) => (
          <div key={index}>
            <img
              src={banner.url}
              alt={`banner-${index}`}
              className="w-full h-[250px]  md:h-[450px] lg:h-[500px] object-cover "
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default BannerSlideshow;


