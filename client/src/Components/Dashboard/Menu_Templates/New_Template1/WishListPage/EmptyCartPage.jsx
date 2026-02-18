import React from "react";
import empty_cart from "../../../../../assets/New_Template1/Cart/empty_cart.avif";
const EmptyCartPage = ({ Items, Categories }) => {
  return (
    <>
      <div className="empty_cart w-full max-w-7xl  flex flex-col justify-start place-items-center mb-5 mx-auto">
        <div className="image flex flex-col gap-2 text-gray-600">
          <img src={empty_cart} alt="empty-cart" className="w-80" />
          <small>Your cart is empty!</small>
          <small>Explore our wide selection and find something you like</small>
        </div>
      </div>
    </>
  );
};

export default EmptyCartPage;
