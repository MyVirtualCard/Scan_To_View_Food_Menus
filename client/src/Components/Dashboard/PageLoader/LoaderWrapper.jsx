import React, { useEffect, useState } from "react";
import ClientLoader from "./ClientLoader";

const LoaderWrapper = ({ loading, children }) => {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    let timer;

    if (loading) {
      setShowLoader(true);
      // Keep loader for minimum 5 seconds
      timer = setTimeout(() => {
        setShowLoader(false);
      }, 5000);
    } else {
      // If not loading, remove after 5s if timer already set
      timer = setTimeout(() => {
        setShowLoader(false);
      }, 5000);
    }

    return () => clearTimeout(timer);
  }, [loading]);

  if (showLoader) {
    return <ClientLoader />;
  }

  return <>{children}</>;
};

export default LoaderWrapper;
