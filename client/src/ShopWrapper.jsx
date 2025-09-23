import React, { Suspense, useMemo } from "react";
import TemplateLoader from "./Components/Dashboard/Menu_Templates/Loader/TemplateLoader.jsx";
import { Outlet } from "react-router-dom";

const ShopWrapper = ({ shopUsername, SelectedTemplate }) => {

  if (!shopUsername || SelectedTemplate === null) {
    return <TemplateLoader />; // fallback while checking props
  }

  // ✅ Map template IDs to dynamic imports
  const SelectedComponent = useMemo(() => {
    switch (SelectedTemplate) {
      case 1:
        return React.lazy(() =>
          import("./Components/Dashboard/Menu_Templates/Design1/Design1.jsx")
        );
      default:
        return null;
    }
  }, [SelectedTemplate]);

  if (!SelectedComponent) return <div>Invalid Template Selected</div>;

  return (
    <Suspense fallback={<TemplateLoader />}>
      <SelectedComponent shopUsername={shopUsername} />
      {/* ✅ Pass props to child routes via Outlet context */}
      <Outlet context={{ shopUsername }} />
    </Suspense>
  );
};

export default ShopWrapper;
