// import React, { Suspense, useContext, useEffect, useState, useCallback } from "react";
// import { Routes, Route } from "react-router-dom";
// import { Toaster } from "react-hot-toast";
// import axios from "axios";

// import PageLoader from "./PageLoad/PageLoader.jsx";
// import LandingPage from "./Components/LandingPage/LandingPage.jsx";
// import AffiliateLandingPage from "./Components/LandingPage/AllilicateLandingPage.jsx";
// import Login from "./Components/Authentication/Login.jsx";
// import Register from "./Components/Authentication/Register.jsx";
// import VerifyEmail from "./Components/Authentication/VerifyEmail.jsx";
// import EmailNote from "./Components/Authentication/EmailNote.jsx";
// import ResetPassword from "./Components/Authentication/ResetPassword.jsx";
// import { AppContext } from "../Context/Global_Context.jsx";
// import useNetworkToast from "./NetworkStatusPopup.jsx";
// import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";

// // Lazy-loaded route groups
// const DashboardRoutes = React.lazy(() => import("./Routes/DashboardRoutes.jsx"));
// const ShopRoutes = React.lazy(() => import("./Routes/ShopRoutes.jsx"));
// const SuperAdminRoutes = React.lazy(() => import("./Routes/SuperAdminRoutes.jsx"));

// const App = () => {
//   useNetworkToast();

//   const {
//     backendUrl,
//     shopUsername,
//     setShopUsername,
//     SelectedTemplate,
//     setSelectedTemplate,
//     plan,
//   } = useContext(AppContext);

//   const [isMainDomain, setIsMainDomain] = useState(null);

//   // Detect main domain
//   useEffect(() => {
//     const host = window.location.hostname.toLowerCase();
//     setIsMainDomain(host === "localhost" || host === "onlineshop4u.in");
//   }, []);

//   // Fetch & cache shop template
//   const fetchMenuTemplate = useCallback(async () => {
//     try {
//       const cached = localStorage.getItem("shopTemplate");
//       if (cached) {
//         const data = JSON.parse(cached);
//         setShopUsername(data.shopUsername);
//         setSelectedTemplate(data.SelectedTemplate);
//         return;
//       }

//       const hostname = window.location.hostname.toLowerCase();
//       const pathSegments = window.location.pathname.split("/").filter(Boolean);
//       const apiUrl =
//         pathSegments.length > 0
//           ? `${backendUrl}/api/menu_template/${pathSegments[0]}`
//           : `${backendUrl}/api/menu_template/customTemp/${hostname}`;

//       const res = await axios.get(apiUrl);
//       if (res.data?.data) {
//         localStorage.setItem("shopTemplate", JSON.stringify(res.data.data));
//         setShopUsername(res.data.data.shopUsername);
//         setSelectedTemplate(res.data.data.SelectedTemplate);
//       }
//     } catch (error) {
//       console.error("❌ Error fetching menu template:", error);
//     }
//   }, [backendUrl, setShopUsername, setSelectedTemplate]);

//   useEffect(() => {
//     fetchMenuTemplate();
//   }, [fetchMenuTemplate]);

//   // Wait until domain detection
//   if (isMainDomain === null) return <PageLoader />;

//   // Skeleton loader for ShopRoutes
//   const ShopRoutesFallback = <PageLoader />;

//   return (
//     <>
//       <Toaster position="top-center" />
//       <Suspense fallback={<PageLoader />}>
//         <Routes>
//           {/* Landing page only on main domain */}
//           {isMainDomain && <Route path="/" element={<LandingPage />} />}
//           <Route path="/affiliate" element={<AffiliateLandingPage />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/verify-email" element={<VerifyEmail />} />
//           <Route path="/email_note" element={<EmailNote />} />
//           <Route path="/reset-password" element={<ResetPassword />} />

//           {/* Client Dashboard */}
//           <Route path="/client/*" element={<DashboardRoutes plan={plan} />} />

//           {/* Shop routes */}
//           {shopUsername && SelectedTemplate ? (
//             <Route
//               path="/*"
//               element={
//                 <Suspense fallback={ShopRoutesFallback}>
//                   <ShopRoutes
//                     shopUsername={shopUsername}
//                     SelectedTemplate={SelectedTemplate}
//                     isMainDomain={isMainDomain}
//                     plan={plan}
//                   />
//                 </Suspense>
//               }
//             />
//           ) : (
//             <Route path="/*" element={<PageLoader />} />
//           )}

//           {/* Super Admin */}
//           <Route
//             path="/super-admin/*"
//             element={
//               <ProtectedRoute>
//                 <SuperAdminRoutes />
//               </ProtectedRoute>
//             }
//           />
//         </Routes>
//       </Suspense>
//     </>
//   );
// };

// export default App;

import React, {
  Suspense,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import axios from "axios";

import PageLoader from "./PageLoad/PageLoader.jsx";
import LandingPage from "./Components/LandingPage/LandingPage.jsx";
import AffiliateLandingPage from "./Components/LandingPage/AllilicateLandingPage.jsx";
import Login from "./Components/Authentication/Login.jsx";
import Register from "./Components/Authentication/Register.jsx";
import VerifyEmail from "./Components/Authentication/VerifyEmail.jsx";
import EmailNote from "./Components/Authentication/EmailNote.jsx";
import ResetPassword from "./Components/Authentication/ResetPassword.jsx";
import { AppContext } from "../Context/Global_Context.jsx";
import useNetworkToast from "./NetworkStatusPopup.jsx";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";

// Lazy-loaded route groups
const DashboardRoutes = React.lazy(() =>
  import("./Routes/DashboardRoutes.jsx")
);
const ShopRoutes = React.lazy(() => import("./Routes/ShopRoutes.jsx"));
const SuperAdminRoutes = React.lazy(() =>
  import("./Routes/SuperAdminRoutes.jsx")
);

const App = () => {
  useNetworkToast();

  const {
    backendUrl,
    shopUsername,
    setShopUsername,
    SelectedTemplate,
    setSelectedTemplate,
    plan,
  } = useContext(AppContext);

  const [isMainDomain, setIsMainDomain] = useState(null);

  // Detect main domain
  useEffect(() => {
    const host = window.location.hostname.toLowerCase();
    setIsMainDomain(host === "localhost" || host === "onlineshop4u.in");
  }, []);

  // Fetch & cache shop template
  const fetchMenuTemplate = useCallback(async () => {
    try {
      const cached = localStorage.getItem("shopTemplate");
      if (cached) {
        const data = JSON.parse(cached);
        setShopUsername(data.shopUsername);
        setSelectedTemplate(data.SelectedTemplate);
        return;
      }

      const hostname = window.location.hostname.toLowerCase();
      const pathSegments = window.location.pathname.split("/").filter(Boolean);

      const apiUrl =
        pathSegments.length > 0
          ? `${backendUrl}/api/menu_template/${pathSegments[0]}`
          : `${backendUrl}/api/menu_template/customTemp/${hostname}`;

      const res = await axios.get(apiUrl);
      if (res.data?.data) {
        localStorage.setItem("shopTemplate", JSON.stringify(res.data.data));
        setShopUsername(res.data.data.shopUsername);
        setSelectedTemplate(res.data.data.SelectedTemplate);
      }
    } catch (error) {
      console.error("❌ Error fetching menu template:", error);
    }
  }, [backendUrl, setShopUsername, setSelectedTemplate]);

  useEffect(() => {
    fetchMenuTemplate();
  }, [fetchMenuTemplate]);

  // Wait until domain detection
  if (isMainDomain === null) return <PageLoader />;

  return (
    <>
      <Toaster position="top-center" />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Landing page only on main domain */}
          {isMainDomain && <Route path="/" element={<LandingPage />} />}
          <Route path="/affiliate" element={<AffiliateLandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/email_note" element={<EmailNote />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Client Dashboard */}
          <Route path="/client/*" element={<DashboardRoutes plan={plan} />} />

          {/* Shop routes */}
          <Route
            path="/*"
            element={
              shopUsername && SelectedTemplate ? (
                <Suspense fallback={<PageLoader />}>
                  <ShopRoutes
                    shopUsername={shopUsername}
                    SelectedTemplate={SelectedTemplate}
                    isMainDomain={isMainDomain}
                    plan={plan}
                  />
                </Suspense>
              ) : (
                <PageLoader /> // ✅ just a component, not <Route>
              )
            }
          />

          {/* Super Admin */}
          <Route
            path="/super-admin/*"
            element={
              <ProtectedRoute>
                <SuperAdminRoutes />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </>
  );
};

export default App;

// import React, {
//   Suspense,
//   useContext,
//   useEffect,
//   useState,
//   useCallback,
// } from "react";
// import { Routes, Route, useNavigate } from "react-router-dom";
// import { Toaster } from "react-hot-toast";
// import axios from "axios";

// import PageLoader from "./PageLoad/PageLoader.jsx";
// import LandingPage from "./Components/LandingPage/LandingPage.jsx";
// import AffiliateLandingPage from "./Components/LandingPage/AllilicateLandingPage.jsx";
// import Login from "./Components/Authentication/Login.jsx";
// import Register from "./Components/Authentication/Register.jsx";
// import VerifyEmail from "./Components/Authentication/VerifyEmail.jsx";
// import EmailNote from "./Components/Authentication/EmailNote.jsx";
// import ResetPassword from "./Components/Authentication/ResetPassword.jsx";
// import { AppContext } from "../Context/Global_Context.jsx";
// import useNetworkToast from "./NetworkStatusPopup.jsx";
// import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";

// // Lazy-loaded route groups
// const DashboardRoutes = React.lazy(() =>
//   import("./Routes/DashboardRoutes.jsx")
// );
// const ShopRoutes = React.lazy(() => import("./Routes/ShopRoutes.jsx"));
// const SuperAdminRoutes = React.lazy(() =>
//   import("./Routes/SuperAdminRoutes.jsx")
// );

// const App = () => {
//   useNetworkToast();
//   const navigate = useNavigate();

//   const {
//     backendUrl,
//     shopUsername,
//     setShopUsername,
//     SelectedTemplate,
//     setSelectedTemplate,
//     plan,
//   } = useContext(AppContext);

//   const [isMainDomain, setIsMainDomain] = useState(null);

//   // ---- Init from cache (avoids flicker) ----
//   useEffect(() => {
//     const cached = localStorage.getItem("shopTemplate");
//     if (cached) {
//       const data = JSON.parse(cached);
//       setShopUsername(data.shopUsername);
//       setSelectedTemplate(data.SelectedTemplate);
//     }
//   }, [setShopUsername, setSelectedTemplate]);

//   // Detect main domain
//   useEffect(() => {
//     const host = window.location.hostname.toLowerCase();
//     setIsMainDomain(host === "localhost" || host === "onlineshop4u.in");
//   }, []);

//   // Fetch & update shop template if not cached
//   const fetchMenuTemplate = useCallback(async () => {
//     try {
//       const hostname = window.location.hostname.toLowerCase();
//       const pathSegments = window.location.pathname.split("/").filter(Boolean);

//       const apiUrl =
//         pathSegments.length > 0
//           ? `${backendUrl}/api/menu_template/${pathSegments[0]}`
//           : `${backendUrl}/api/menu_template/customTemp/${hostname}`;

//       const res = await axios.get(apiUrl);
//       if (res.data?.data) {
//         localStorage.setItem("shopTemplate", JSON.stringify(res.data.data));
//         setShopUsername(res.data.data.shopUsername);
//         setSelectedTemplate(res.data.data.SelectedTemplate);
//       }
//     } catch (error) {
//       console.error("❌ Error fetching menu template:", error);
//     }
//   }, [backendUrl, setShopUsername, setSelectedTemplate]);

//   useEffect(() => {
//     fetchMenuTemplate();
//   }, [fetchMenuTemplate]);

//   // Preload dashboard routes after login (simulate eager load)
//   useEffect(() => {
//     const isLoggedIn = !!localStorage.getItem("authToken");
//     if (isLoggedIn) {
//       import("./Routes/DashboardRoutes.jsx"); // preload chunk
//     }
//   }, []);

//   if (isMainDomain === null) return <PageLoader />;

//   return (
//     <>
//       <Toaster position="top-center" />
//       <Suspense fallback={<PageLoader />}>
//         <Routes>
//           {/* Landing page only on main domain */}
//           {isMainDomain && <Route path="/" element={<LandingPage />} />}
//           <Route path="/affiliate" element={<AffiliateLandingPage />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/verify-email" element={<VerifyEmail />} />
//           <Route path="/email_note" element={<EmailNote />} />
//           <Route path="/reset-password" element={<ResetPassword />} />

//           {/* Client Dashboard */}
//           <Route path="/client/*" element={<DashboardRoutes plan={plan} />} />

//           {/* Shop routes (render immediately, fallback inside ShopRoutes) */}
//           <Route
//             path="/*"
//             element={
//               <Suspense fallback={<PageLoader />}>
//                 <ShopRoutes
//                   shopUsername={shopUsername}
//                   SelectedTemplate={SelectedTemplate}
//                   isMainDomain={isMainDomain}
//                   plan={plan}
//                 />
//               </Suspense>
//             }
//           />

//           {/* Super Admin */}
//           <Route
//             path="/super-admin/*"
//             element={
//               <ProtectedRoute>
//                 <SuperAdminRoutes />
//               </ProtectedRoute>
//             }
//           />
//         </Routes>
//       </Suspense>
//     </>
//   );
// };

// export default App;
