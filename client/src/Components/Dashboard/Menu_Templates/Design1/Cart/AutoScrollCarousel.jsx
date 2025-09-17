import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const AutoScrollCarousel = ({ suggestedProducts, item, setshowBillModal }) => {
  const navigate = useNavigate();
  const carouselRef = useRef(null);

  // Auto-scroll effect
  useEffect(() => {
    if (!carouselRef.current) return;
    const carousel = carouselRef.current;
    let scrollAmount = 0;
    let direction = 1; // 1: forward, -1: backward

    const step = () => {
      if (!carousel) return;

      carousel.scrollLeft += direction;
      scrollAmount += direction;

      // Reverse direction at ends
      if (carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth) {
        direction = -1;
      } else if (carousel.scrollLeft <= 0) {
        direction = 1;
      }

      requestAnimationFrame(step);
    };

    const animation = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animation);
  }, []);

  if (!suggestedProducts || suggestedProducts.length === 0) return null;

  return (
    <div className="w-full max-w-lg mt-6">
      <h3 className="text-md font-semibold text-gray-700 mb-3 text-start">
        You might like
      </h3>
      <div
        ref={carouselRef}
        className="flex overflow-x-auto space-x-4 py-2 scrollbar-hide scroll-smooth"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {suggestedProducts.map((product) => (
          <div
            key={product._id}
            className="min-w-[120px] bg-white shadow-sm rounded-xl p-2 flex-shrink-0 cursor-pointer hover:shadow-lg transition scroll-snap-align-start"
            onClick={() => {
              setshowBillModal(false);
              navigate(
                `/${product.shopUsername}/product/${
                  product.slug || product._id
                }`,
              
              );
            }}
          >
            <img
              src={
                product.image?.url || product.ImageAddress || product.IconLink
              }
              alt={product.itemName}
              className="w-[auto] h-[80px] object-cover rounded-lg m-auto"
            />
            <h4 className="text-sm font-medium mt-2">{product.itemName}</h4>
            <p className="text-xs text-gray-500">
              ₹{product.offerPrice || product.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AutoScrollCarousel;
