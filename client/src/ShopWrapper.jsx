import React, { Suspense, useEffect, useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import TemplateLoader from "./Components/Dashboard/Menu_Templates/Loader/TemplateLoader.jsx";
import PageLoader from "./PageLoad/PageLoader.jsx";

// ✅ Map template IDs to lazy-loaded components
const templateMap = {
  1: React.lazy(() =>
    import("./Components/Dashboard/Menu_Templates/New_Template1/HomePage/New_Template1.jsx")
  ),
  // 1: React.lazy(() => import("./Components/Dashboard/Menu_Templates/Design1/Design1.jsx")),
  // 3: React.lazy(() => import("./Components/Dashboard/Menu_Templates/Design3/Design3.jsx")),
};

const ShopWrapper = ({ shopUsername, SelectedTemplate, plan, isMainDomain }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isReady, setIsReady] = useState(false);

  const SelectedComponent = templateMap[SelectedTemplate] || null;

  // ✅ Mark ready only when data & component exist
  useEffect(() => {
    if (shopUsername && SelectedComponent) {
      setIsReady(true);
    }
  }, [shopUsername, SelectedComponent]);

  // ✅ Redirect root "/" on custom domains to shop landing page
  useEffect(() => {
    if (!isMainDomain && location.pathname === "/") {
      navigate("/", { replace: true });
    }
  }, [isMainDomain, location.pathname, navigate]);

  if (!isReady) {
    return;
  }

  return (
    <Suspense fallback={<PageLoader />}>
      <SelectedComponent shopUsername={shopUsername} />
      <Outlet context={{ shopUsername, SelectedTemplate, plan }} />
    </Suspense>
  );
};

export default ShopWrapper;