import React from "react";
import emptyCartImg from "../../../../../assets/New_Template1/Cart/empty_cart.jpg";
import { useNavigate } from "react-router-dom";
import { BiRightArrowCircle } from "react-icons/bi";


const EmptyCartPage = ({ Shop }) => {
  const navigate = useNavigate();

  const handleContinueShopping = () => {
    const basePath = Shop?.customDomain
      ? "/"
      : `/${Shop?.shopUsername}`;

    navigate(`${basePath}/products`);
  };

  return (
    <div className="w-full min-h-[65vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center flex flex-col items-center">

        {/* Image */}
        <div className="w-48 sm:w-64 mb-6">
          <img
            src={emptyCartImg}
            alt="Empty Cart"
            className="w-full object-contain"
          />
        </div>

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
          Your Cart is Empty
        </h2>

        {/* Subtext */}
        <p className="text-sm sm:text-base text-gray-500 mb-6 leading-relaxed">
          Looks like you haven’t added anything yet.  
          Start shopping and fill your cart with amazing products.
        </p>


                {/* CTA */}
                <button
        onClick={() => {
          const base = Shop?.customDomain
            ? ""
            : `/${Shop?.shopUsername}`;
        
          navigate(`${base}/products`);
        }}
        
                  className="flex place-items-center group justify-center gap-2 px-6 py-2.5 rounded-none bg-black text-white text-sm font-medium hover:bg-gray-800 transition-all duration-300"
                >
                  Continue Shopping <BiRightArrowCircle size={20} className="group-hover:translate-x-2 transition-all"/>
                </button>
        
      </div>
    </div>
  );
};

export default EmptyCartPage;
