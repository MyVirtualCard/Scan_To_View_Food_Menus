import React, { useState } from "react";
import "./styles/Shop.scss";
import { FcShop } from "react-icons/fc";
import { FaPlus } from "react-icons/fa6";
import AddShopForm from "./Forms/AddShopForm";
const Shop = () => {
  let [OpenForm, setOpenForm] = useState(false);
  return (
    <>
      {!OpenForm && (
        <div className="shop_container">
          <div className="icon">
            <FcShop />
          </div>
          <div className="note">
            <p>
              Your business journey starts here! 🚀 Ready to add your first
              shop?
            </p>
          </div>
          <div className="action">
            <button onClick={() => setOpenForm(true)}>
              <FaPlus className="icon" /> Add Shop
            </button>
          </div>
        </div>
      )}

      {OpenForm && (
        <div className="addshop_container">
          <AddShopForm setOpenForm={setOpenForm} />
        </div>
      )}
    </>
  );
};

export default Shop;
