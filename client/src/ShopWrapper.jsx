import React, { Suspense, useMemo } from "react";
import TemplateLoader from "./Components/Dashboard/Menu_Templates/Loader/TemplateLoader.jsx";
import { Outlet } from "react-router-dom";
const ShopWrapper = ({ shopUsername, SelectedTemplate }) => {
  if (!shopUsername || SelectedTemplate === null) {
    return <div>Loading...</div>;
  }

  // ✅ Map template IDs to dynamic imports
  const SelectedComponent = useMemo(() => {
    switch (SelectedTemplate) {
      case 1:
        return React.lazy(() =>
          import("./Components/Dashboard/Menu_Templates/Design1/Design1.jsx")
        );
      // case 2: return React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template4.jsx"));
      // case 3: return React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template1.jsx"));
      // case 4: return React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template2.jsx"));
      // case 5: return React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template7.jsx"));
      // case 6: return React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template9.jsx"));
      // case 7: return React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template8.jsx"));
      // case 8: return React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template10.jsx"));
      // case 9: return React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template11.jsx"));
      // case 10: return React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template12.jsx"));
      // case 11: return React.lazy(() => import("./Components/Dashboard/Menu_Templates/Design1/Design1.jsx"));
      // case 12: return React.lazy(() => import("./Components/Dashboard/Menu_Templates/Inquiry_Template.jsx"));
      default:
        return null;
    }
  }, [SelectedTemplate]);

  if (!SelectedComponent) return <div>Invalid Template Selected</div>;

  // ✅ Suspense ensures smooth fallback while lazy loads
  return (
    <Suspense fallback={""}>
      <SelectedComponent shopUsername={shopUsername} />
      {/* Child pages (CategoryPage, ProductPage, etc.) will render here */}
      <Outlet shopUsername={shopUsername}/>
    </Suspense>
  );
};

export default ShopWrapper;
