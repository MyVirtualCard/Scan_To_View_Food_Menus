// import React, { Suspense, useMemo } from "react";
// import TemplateLoader from "./Components/Dashboard/Menu_Templates/Loader/TemplateLoader.jsx";
// import { Outlet } from "react-router-dom";

// const ShopWrapper = ({ shopUsername, SelectedTemplate }) => {

//   if (!shopUsername || SelectedTemplate === null) {
//     return <TemplateLoader />; // fallback while checking props
//   }

//   // ✅ Map template IDs to dynamic imports
//   const SelectedComponent = useMemo(() => {
//     switch (SelectedTemplate) {
//       case 1:
//         return React.lazy(() =>
//           import("./Components/Dashboard/Menu_Templates/Design1/Design1.jsx")
//         );
//       default:
//         return null;
//     }
//   }, [SelectedTemplate]);

//   if (!SelectedComponent) return <div>Invalid Template Selected</div>;

//   return (
//     <Suspense fallback={<TemplateLoader />}>
//       <SelectedComponent shopUsername={shopUsername} />
//       {/* ✅ Pass props to child routes via Outlet context */}
//       <Outlet context={{ shopUsername }} />
//     </Suspense>
//   );
// };

// export default ShopWrapper;

import React, { Suspense, useMemo, useEffect } from "react";
import TemplateLoader from "./Components/Dashboard/Menu_Templates/Loader/TemplateLoader.jsx";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import PlanGuard from "./Components/PlanGuard.jsx";

const ShopWrapper = ({ shopUsername, SelectedTemplate,plan }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Show loader while shopUsername or template is missing
  if (!shopUsername || SelectedTemplate === null) {
    return <TemplateLoader />;
  }

  // ✅ Redirect root "/" on custom domain to shop landing page
  useEffect(() => {
    if (location.pathname === "/" && shopUsername) {
      navigate("/", { replace: true });
    }
  }, [location.pathname, shopUsername, navigate]);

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
      {/* ✅ Wrap the shop template with PlanGuard for paid features */}

      <SelectedComponent shopUsername={shopUsername} />

      {/* ✅ Render nested client routes */}
      <Outlet context={{ shopUsername, SelectedTemplate, plan }} />
    </Suspense>
  );
};

export default ShopWrapper;
