import React from "react";
import Lottie from "lottie-react";
import loaderAnime from "../../../assets/Lottie_Animation/fruit_Loader.json"; // You can replace with any neutral loader
import "./ClientLoader.scss";

const ClientLoader = () => {
  return (
    <div className="clientloader_overlay">
      <div className="clientloader_box animate-fadeIn">
        <div className="loader_container animate-float">
          <Lottie
            animationData={loaderAnime}
            loop
            autoplay
            style={{
              width: window.innerWidth > 776 ? "220px" : "160px",
              borderRadius: "16px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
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
