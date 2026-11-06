import React, { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import Lottie from "lottie-react";
import { motion } from "framer-motion";
import emptyAnime from "../../../../../../assets/Lottie_Animation/Empty box.json";
import AutoScrollCarousel from "./AutoScrollCarousel";
import { FaRegHandPointLeft } from "react-icons/fa";

const EmptyCart = ({ Items, setCartOpen, Categories }) => {
  const navigate = useNavigate();
  const [suggestedProducts, setSuggestedProducts] = useState([]);

  // Pick 5 random products each render
  useEffect(() => {
    if (Items?.length > 0) {
      const shuffled = [...Items].sort(() => 0.5 - Math.random());
      setSuggestedProducts(shuffled.slice(0, 25));
    }
  }, [Items]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center mt-0 space-y-0 text-center text-gray-500 px-1 "
    >
      {/* Heading */}
      <h2 className="text-2xl font-bold text-gray-700">Your cart is empty!</h2>
      <p className="text-sm text-gray-400 max-w-xs mb-3">
        Looks like you haven’t added any items yet. Start exploring our products
        and fill your cart with amazing deals!
      </p>
      {/* Lottie Animation */}

      <Lottie
        animationData={emptyAnime}
        loop
        autoplay
        style={{ width: window.innerWidth > 776 ? "180px" : "150px" }}
      />

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={() => setCartOpen(false)}
          className="text-xs text-blue-600  hover:text-green-700 transition flex justify-center place-items-center gap-3"
        >
          <FaRegHandPointLeft /> Continue Shopping
        </button>
      </div>

      {/* Random Suggested Products Carousel */}
      <AutoScrollCarousel
        suggestedProducts={suggestedProducts}
        item={Items}
        setCartOpen={setCartOpen}
        Categories={Categories}
      />

      {/* Support Link */}
      <p className="absolute bottom-5 text-xs text-gray-400 mt-2">
        Need help?{" "}
        <span className="text-violet-500 underline cursor-pointer">
          Contact Support
        </span>
      </p>
    </motion.div>
  );
};

export default EmptyCart;
