// components/PreloadLink.jsx
import React from "react";
import { Link } from "react-router-dom";

const PreloadLink = ({ to, component, children, ...rest }) => {
  const handlePreload = () => {
    if (component?.preload) {
      component.preload(); // ✅ Trigger preload on hover/touch
    }
  };

  return (
    <Link
      to={to}
      onMouseEnter={handlePreload}
      onTouchStart={handlePreload}
      {...rest}
    >
      {children}
    </Link>
  );
};

export default PreloadLink;
