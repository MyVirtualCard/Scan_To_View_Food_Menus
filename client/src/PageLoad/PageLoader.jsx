import React, { useContext, useMemo } from "react";
import "./PageLoader.scss";
import { AppContext } from "../../Context/Global_Context.jsx";

const PageLoader = () => {
  const { SelectedTemplate } = useContext(AppContext);

  const templateConfig = {
    1: { columns: 2, cards: 6 },
    2: { columns: 3, cards: 9 },
    3: { columns: 1, cards: 4 },
  };

  const { columns, cards } = useMemo(() => {
    return templateConfig[SelectedTemplate] || { columns: 2, cards: 6 };
  }, [SelectedTemplate]);

  return (
    <div className="page-loader">
      <div className="loader-header shimmer" />

      <div
        className="loader-grid"
        style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
      >
        {Array.from({ length: cards }).map((_, index) => (
          <div className="loader-card" key={index}>
            <div className="loader-avatar shimmer" />
            <div className="loader-lines">
              <div className="loader-line short shimmer" />
              <div className="loader-line shimmer" />
            </div>
            <div className="loader-button shimmer" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PageLoader;
