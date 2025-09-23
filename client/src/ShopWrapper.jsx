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




// import React, { Suspense, useMemo } from "react";
// import { Outlet } from "react-router-dom";
// import TemplateLoader from "./Components/Dashboard/Menu_Templates/Loader/TemplateLoader.jsx";

// const ShopWrapper = ({ shopUsername, SelectedTemplate, plan }) => {
//   if (!shopUsername || SelectedTemplate === null) return <TemplateLoader />;

//   const SelectedComponent = useMemo(() => {
//     switch (SelectedTemplate) {
//       case 1:
//         return React.lazy(() => import("./Components/Dashboard/Menu_Templates/Design1/Design1.jsx"));
//       default:
//         return null;
//     }
//   }, [SelectedTemplate]);

//   if (!SelectedComponent) return <TemplateLoader />;

//   return (
//     <Suspense fallback={<TemplateLoader />}>
//       <SelectedComponent shopUsername={shopUsername} />
//       <Outlet context={{ shopUsername, SelectedTemplate, plan }} />
//     </Suspense>
//   );
// };

// export default ShopWrapper;


import React, { Suspense, useMemo, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import TemplateLoader from "./Components/Dashboard/Menu_Templates/Loader/TemplateLoader.jsx";

const ShopWrapper = ({ shopUsername, SelectedTemplate, plan, isMainDomain }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Show loader until shopUsername and template are ready
  if (!shopUsername || SelectedTemplate === null) return <TemplateLoader />;

  // Map template IDs to components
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

  if (!SelectedComponent) return <TemplateLoader />;

  // ✅ Redirect root "/" on custom domains to shop landing page
  useEffect(() => {
    if (!isMainDomain && location.pathname === "/") {
      navigate("/", { replace: true }); // can adjust to landing route if needed
    }
  }, [isMainDomain, location.pathname, navigate]);

  return (
    <Suspense fallback={<TemplateLoader />}>
      <SelectedComponent shopUsername={shopUsername} />
      <Outlet context={{ shopUsername, SelectedTemplate, plan }} />
    </Suspense>
  );
};

export default ShopWrapper;
