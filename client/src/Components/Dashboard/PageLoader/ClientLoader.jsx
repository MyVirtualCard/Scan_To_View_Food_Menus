import React from "react";
import Lottie from "lottie-react";
import loaderAnime from "../../../assets/Lottie_Animation/fruit_Loader.json"; // You can replace with any neutral loader
import "./ClientLoader.scss";

const ClientLoader = () => {
  return (
    <div className="clientloader_overlay">
      <div className="clientloader_box animate-fadeIn">
        <div className="loader_container animate-float w-full  flex justify-center place-items-center">
          <Lottie
            animationData={loaderAnime}
            loop
            autoplay
            style={{
              width: window.innerWidth > 776 ? "220px" : "160px",
     
         
            }}
          />
        </div>

        <div className="loading-text">
          <span>Fetching Your Data &nbsp;</span>
          <span className="dots">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </div>

        <div className="loader-message">
          Please wait while we load the latest data...
        </div>
      </div>
    </div>
  );
};

export default ClientLoader;
