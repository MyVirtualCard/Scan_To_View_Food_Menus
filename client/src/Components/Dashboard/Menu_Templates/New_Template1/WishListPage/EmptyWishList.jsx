import React from "react";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import emptyWishlist from "../../../../../assets/Lottie_Animation/empty_wishlist.json";
import { BiRightArrow, BiRightArrowCircle } from "react-icons/bi";

const EmptyWishList = ({ Shop }) => {
  const navigate = useNavigate();

  const buildPath = (path) => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

    return isMain ? `/${Shop?.shopUsername}${path}` : path;
  };


  return (
    <div className="w-full min-h-[60vh] flex items-center justify-center px-4 z-1 pt-[10vh] sm:pt-[0vh] overflow-hidden">
      <div className="max-w-md w-full bg-white  border border-gray-100 z-1 p-8 text-center flex flex-col items-center">
        {/* Animation */}
        <div className="w-48 sm:w-64 mb-6">
          <Lottie animationData={emptyWishlist} loop autoplay />
        </div>

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
          Your Wishlist is Empty
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base text-gray-500 mb-6 leading-relaxed">
          Looks like you haven’t saved anything yet. Start exploring and add
          your favorite items.
        </p>

        {/* CTA */}
        <button
          onClick={() => {
            navigate(buildPath("/products"));
          }}
          className="flex cursor-pointer place-items-center group justify-center gap-2 px-6 py-2.5 rounded-none bg-black text-white text-sm font-medium hover:bg-gray-800 transition-all duration-300"
        >
          Continue Shopping{" "}
          <BiRightArrowCircle
            size={20}
            className="group-hover:translate-x-2 transition-all"
          />
        </button>

        
      </div>
    </div>
  );
};

export default EmptyWishList;
