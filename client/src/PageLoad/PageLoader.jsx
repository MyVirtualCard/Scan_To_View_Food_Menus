
import React, { useContext, useEffect, useState } from "react";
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

  // For real-time preview animation: track which elements are “visible”
  const [visibleItems, setVisibleItems] = useState(
    Array.from({ length: cards }).map(() => ({
      avatar: false,
      line1: false,
      line2: false,
      button: false,
    }))
  );

  useEffect(() => {
    const intervals = visibleItems.map((_, index) =>
      setTimeout(() => {
        setVisibleItems(prev => {
          const newState = [...prev];
          newState[index] = {
            avatar: true,
            line1: true,
            line2: true,
            button: true,
          };
          return newState;
        });
      }, index * 300) // staggered animation per card
    );

    return () => intervals.forEach(clearTimeout);
  }, [cards]);

  const loaderCards = Array.from({ length: cards }).map((_, index) => {
    const { avatar, line1, line2, button } = visibleItems[index];
    return (
      <div className="card-preview" key={index}>
        <div className={`avatar shape ${avatar ? "visible" : ""}`}></div>
        <div className="text-block">
          <div className={`line short ${line1 ? "visible" : ""}`}></div>
          <div className={`line ${line2 ? "visible" : ""}`}></div>
        </div>
        <div className={`button shape ${button ? "visible" : ""}`}></div>
      </div>
    );
  });

  return (
    <div className="page-loader-full real-time-loader">
      <div className="floating-header shimmer"></div>
      <div
        className="cards-grid"
        style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
      >
        {loaderCards}
      </div>
    </div>
  );
};

export default PageLoader;
