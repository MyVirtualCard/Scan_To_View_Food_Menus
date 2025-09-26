import React, { useContext } from "react";
import "./PageLoader.scss";
import { AppContext } from "../../Context/Global_Context.jsx";

const PageLoader = () => {
  const { SelectedTemplate } = useContext(AppContext);

  // Determine layout based on template
  const templateConfig = {
    1: { columns: 3, cards: 6 }, // Example: grid 3 cols, 6 products
    2: { columns: 4, cards: 8 },
    3: { columns: 2, cards: 4 },
    default: { columns: 3, cards: 6 },
  };

  const { columns, cards } = templateConfig[SelectedTemplate] || templateConfig.default;

  const skeletonCards = Array.from({ length: cards }).map((_, index) => (
    <div className="skeleton-card" key={index}>
      <div className="skeleton-image"></div>
      <div className="skeleton-text skeleton-title"></div>
      <div className="skeleton-text skeleton-price"></div>
      <div className="skeleton-button"></div>
    </div>
  ));

  return (
    <div className="page-loader-dynamic">
      <div className="skeleton-header"></div>
      <div className="skeleton-grid" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {skeletonCards}
      </div>
    </div>
  );
};

export default PageLoader;
