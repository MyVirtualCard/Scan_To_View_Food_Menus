import React from "react";
import Lottie from "lottie-react";
import loaderAnime from "../../../../assets/Lottie_Animation/loading.json";
import './TemplateLoader.scss'
const TemplateLoader = () => {
  return (
    <div className="template_loader">
      <div className="loader_anime">
        <Lottie
          animationData={loaderAnime}
          background="transparent"
          speed="1"
          style={
            window.innerWidth > 776 ? { width: "50%" } : { width: "50%" }
          }
          loop
          autoplay
        ></Lottie>
        {/* <small>Loading....</small> */}
      </div>
    </div>
  );
};

export default TemplateLoader;
