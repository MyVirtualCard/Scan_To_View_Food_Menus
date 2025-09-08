import React from "react";
import "./ClientLoader.scss";
import loaderAnime from "../../../assets/Lottie_Animation/Sandy Loading.json";
import Lottie from "lottie-react";

const ClientLoader = () => {
  return (
    <div className="clientloader_overlay">
      <div className="clientloader_box">
        <Lottie
          animationData={loaderAnime}
          loop
          autoplay
          style={{ width: window.innerWidth > 776 ? "180px" : "120px" }}
        />
        <small className="loading-text">Fetching Your Data</small>
      </div>
    </div>
  );
};

export default ClientLoader;
