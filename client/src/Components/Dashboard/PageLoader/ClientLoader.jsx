import React from "react";
import Lottie from "lottie-react";
import loaderAnime from "../../../assets/Lottie_Animation/fruit_Loader.json";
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
              width: window.innerWidth > 776 ? "260px" : "180px",
            }}
          />
        </div>

        <div className="loading-text">
          <span>Fetching your data</span>
          <span className="dots">...</span>
        </div>
      </div>
    </div>
  );
};

export default ClientLoader;
