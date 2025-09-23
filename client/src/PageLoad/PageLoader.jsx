import React from "react";
import "./PageLoader.scss";

const PageLoader = () => {
  return (
    <div className="page-loader">
      <div className="loader">
        <div></div>
        <div></div>
        <div></div>
      </div>
      <p>Loading...</p>
    </div>
  );
};

export default PageLoader;
