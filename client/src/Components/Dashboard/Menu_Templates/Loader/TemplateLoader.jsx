import React from "react";
import Lottie from "lottie-react";
import loaderAnime from "../../../../assets/Lottie_Animation/Cute Bird Flapping Animation.json";
import './TemplateLoader.scss'
import { motion } from "framer-motion";

const TemplateLoader = () => {
  return (
    <div className="template_loader z-10">
      <div className="loader_anime">
        <Lottie
          animationData={loaderAnime}
          background="transparent"
          speed="1"
          style={
            window.innerWidth > 776 ? { width: "300px" } : { width: "60%" }
          }
          loop
          autoplay
        ></Lottie>
       <small className="loader-text">Get Ready For Shopping<span className="dots"></span></small>
      </div>
    </div>
  );
};

export default TemplateLoader;
