import React, { useContext } from "react";
import "./PageLoader.scss";
import { AppContext } from "../../Context/Global_Context.jsx";

const PageLoader = () => {
  const { SelectedTemplate } = useContext(AppContext);

  const templateConfig = {
    1: { columns: 2, cards: 6 },
    2: { columns: 3, cards: 9 },
    3: { columns: 1, cards: 4 },
    default: { columns: 2, cards: 6 },
  };

  const { columns, cards } =
    templateConfig[SelectedTemplate] || templateConfig.default;

  const skeletonCards = Array.from({ length: cards }).map((_, index) => (
    <div className="skeleton-card" key={index}>
      <div className="skeleton skeleton-img"></div>
      <div className="skeleton skeleton-line short"></div>
      <div className="skeleton skeleton-line"></div>
      <div className="skeleton skeleton-btn"></div>
    </div>
  ));

  return (
    <div className="page-loader-full">
      {/* Floating header */}
      <div className="skeleton skeleton-header"></div>

      {/* Scrollable cards */}
      <div
        className="skeleton-grid"
        style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
      >
        {skeletonCards}
      </div>
    </div>
  );
};

export default PageLoader;
