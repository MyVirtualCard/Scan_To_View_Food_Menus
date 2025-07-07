import React from 'react'
import './styles/Items.scss'
import Lottie from "lottie-react";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import categoryIcon from '../../../assets/emojii/category.png'
import { FaShop } from "react-icons/fa6";
const Items = () => {
  return (
    <>
        <div className="items_container">
        <div className="no_category_content">
          <div className="icon">
            <Lottie
              animationData={nodataAnime}
              background="transparent"
              speed="1"
              style={
                window.innerWidth > 776 ? { width: "20%" } : { width: "50%" }
              }
              loop
              autoplay
            ></Lottie>
          </div>
          <div className="note">
            <p><span>No Categories <img src={categoryIcon} alt="" /> Found!</span> Please Create Category in Menu Category Section.... </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Items;