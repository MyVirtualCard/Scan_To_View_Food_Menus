// //........................Fully Optimized..................................//
// import React, {
//   Suspense,
//   useContext,
//   useEffect,
//   useState,
//   useCallback,
//   useRef,
// } from "react";
// import { Routes, Route, useLocation } from "react-router-dom";
// import { Toaster } from "react-hot-toast";
// import axios from "axios";
// // import './App.css'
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

// import ScrollToTop from "./ScrollToTop.jsx";
// import SearchProducts from "./Components/Dashboard/Menu_Templates/New_Template1/HomePage/SearchProducts.jsx";
// import NProgress from "nprogress";
// import "nprogress/nprogress.css";

// NProgress.configure({
//   minimum: 0.08,
//   speed: 700, // slower animation
//   trickle: true,
//   trickleRate: 0.02, // smaller increments
//   trickleSpeed: 250, // update every 250 ms
//   showSpinner: false,
// });
// // Lazy-loaded route groups
// const DashboardRoutes = React.lazy(
//   () => import("./Routes/DashboardRoutes.jsx"),
// );
// const ShopRoutes = React.lazy(() => import("./Routes/ShopRoutes.jsx"));
// const SuperAdminRoutes = React.lazy(
//   () => import("./Routes/SuperAdminRoutes.jsx"),
// );

// // Preload heavy routes after app loads
// const preloadCriticalRoutes = () => {
//   import("./Routes/DashboardRoutes.jsx");
//   import("./Routes/ShopRoutes.jsx");
// };

// const App = () => {
//   useNetworkToast();

//   const {
//     backendUrl,
//     shopUsername,
//     setShopUsername,
//     SelectedTemplate,
//     setSelectedTemplate,
//     plan,
//     setPageLoading,
//     shop,
//     user,
//   } = useContext(AppContext);

//   const [isMainDomain, setIsMainDomain] = useState(null);
//   const fetchAbortRef = useRef(null);

//   // Detect domain
//   useEffect(() => {
//     try {
//       const host = window.location.hostname.toLowerCase();
//       const mainHosts = new Set([
//         "localhost",
//         "onlineshop4u.in",
//         "www.onlineshop4u.in",
//       ]);
//       setIsMainDomain(mainHosts.has(host));
//     } catch (e) {
//       console.error("Domain detection failed:", e);
//       setIsMainDomain(true);
//     }
//   }, []);

//   // Fetch & cache shop template
//   const fetchMenuTemplate = useCallback(async () => {
//     if (fetchAbortRef.current) fetchAbortRef.current.abort();

//     const controller = new AbortController();
//     fetchAbortRef.current = controller;

//     try {
//       const cached = localStorage.getItem("shopTemplate");
//       if (cached) {
//         const parsed = JSON.parse(cached);
//         if (parsed?.shopUsername) setShopUsername(parsed.shopUsername);
//         if (parsed?.SelectedTemplate)
//           setSelectedTemplate(parsed.SelectedTemplate);
//       }

//       const hostname = window.location.hostname.toLowerCase();
//       const pathSegments = window.location.pathname.split("/").filter(Boolean);
//       const apiUrl =
//         pathSegments.length > 0
//           ? `${backendUrl}/api/menu_template/${encodeURIComponent(
//               pathSegments[0],
//             )}`
//           : `${backendUrl}/api/menu_template/customTemp/${encodeURIComponent(
//               hostname,
//             )}`;

//       const source = axios.CancelToken.source();
//       const timeoutMs = 8000;
//       const timeout = setTimeout(
//         () => source.cancel(`timeout:${timeoutMs}`),
//         timeoutMs,
//       );

//       const res = await axios.get(apiUrl, {
//         cancelToken: source.token,
//         signal: controller.signal,
//       });
//       clearTimeout(timeout);

//       if (res?.data?.data) {
//         const tpl = res.data.data;
//         localStorage.setItem("shopTemplate", JSON.stringify(tpl));
//         setShopUsername(tpl.shopUsername);
//         setSelectedTemplate(tpl.SelectedTemplate);
//       }
//     } catch (err) {
//       if (axios.isCancel(err)) {
//         console.info("Menu template request cancelled or timed out.");
//       } else {
//         console.error("Error fetching menu template:", err.message || err);
//       }
//     } finally {
//       fetchAbortRef.current = null;
//     }
//   }, [backendUrl, setShopUsername, setSelectedTemplate]);

//   useEffect(() => {
//     fetchMenuTemplate();
//     const preloadTimer = setTimeout(preloadCriticalRoutes, 1200);

//     return () => {
//       clearTimeout(preloadTimer);
//       if (fetchAbortRef.current) fetchAbortRef.current.abort();
//     };
//   }, [fetchMenuTemplate]);
//   const location = useLocation();

//   useEffect(() => {
//     NProgress.done();
//     setPageLoading(false);
//   }, [location]);

//   return (
//     <>
//       <Toaster
//         position="top-center"
//         gutter={12}
//         containerStyle={{
//           top: 20,
//           right: 20,
//         }}
//         toastOptions={{
//           duration: 3000,

//           style: {
//             borderRadius: "3px",
//             padding: "10px 12px",
//             fontSize: "13px",
//             fontWeight: 500,
//             boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//             zIndex: 999,
//           },
//           success: {
//             style: {
//               background: "#e6f9ed",
//               color: "#0a4d2c",
//               border: "1px solid #b5e1c2",
//             },
//             iconTheme: {
//               primary: "#22c55e",
//               secondary: "white",
//             },
//           },
//           error: {
//             style: {
//               background: "#fdeaea",
//               color: "#7a1e1e",
//               border: "1px solid #f5b5b5",
//             },
//             iconTheme: {
//               primary: "#ef4444",
//               secondary: "white",
//             },
//           },
//           loading: {
//             style: {
//               background: "#e8f2ff",
//               color: "#1d4ed8",
//               border: "1px solid #b3d1ff",
//             },
//             iconTheme: {
//               primary: "#3b82f6",
//               secondary: "white",
//             },
//           },
//         }}
//       />

//       <Suspense>
//         <Routes>
//           {/* Landing page only on main domain */}
//           {isMainDomain && <Route path="/" element={<LandingPage />} />}

//           <Route path="/affiliate" element={<AffiliateLandingPage />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/verify-email" element={<VerifyEmail />} />
//           <Route path="/email_note" element={<EmailNote />} />
//           <Route path="/reset-password" element={<ResetPassword />} />
//           {/* <Route path="/:shopUsername/search" element={<SearchProducts />} /> */}
//           {/* Client Dashboard */}
//           <Route
//             path="/client/*"
//             element={
//               <Suspense fallback={<PageLoader />}>
//                 <DashboardRoutes plan={plan} shop={shop} user={user} />
//               </Suspense>
//             }
//           />

//           {/* Shop Routes */}

//           <Route path="/*" element={<ShopRoutes />} />

//           {/* Super Admin */}
//           <Route
//             path="/super-admin/*"
//             element={
//               <ProtectedRoute>
//                 <SuperAdminRoutes shop={shop} user={user} />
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
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { Routes, Route, useLocation, useOutletContext } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import axios from "axios";
import NProgress from "nprogress";

import "nprogress/nprogress.css";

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
import ShopWrapper from "./ShopWrapper.jsx";
import WomenFashionRoutes from "./Routes/WomenFashionRoute.jsx";
import FootwearRoutes from "./Routes/FootwearRoute.jsx";
import New_Template1 from "./Components/Dashboard/Menu_Templates/New_Template1/New_Template1.jsx";

// Lazy-loaded route groups
const DashboardRoutes = React.lazy(
  () => import("./Routes/DashboardRoutes.jsx"),
);

const ShopRoutes = React.lazy(() => import("./Routes/ShopRoutes.jsx"));

const SuperAdminRoutes = React.lazy(
  () => import("./Routes/SuperAdminRoutes.jsx"),
);

// NProgress configuration
NProgress.configure({
  minimum: 0.08,
  speed: 300,
  trickle: true,
  trickleRate: 0.08,
  trickleSpeed: 200,
  showSpinner: false,
});

const MAIN_HOSTS = new Set([
  "localhost",
  "127.0.0.1",
  "onlineshop4u.in",
  "www.onlineshop4u.in",
]);

const TEMPLATE_CACHE_KEY = "shopTemplate";
const TEMPLATE_TIMEOUT = 8000;

// Safe localStorage helpers
const getCachedTemplate = () => {
  try {
    const cached = localStorage.getItem(TEMPLATE_CACHE_KEY);
    return cached ? JSON.parse(cached) : null;
  } catch {
    return null;
  }
};

const saveCachedTemplate = (template) => {
  try {
    localStorage.setItem(TEMPLATE_CACHE_KEY, JSON.stringify(template));
  } catch (error) {
    console.warn("Unable to cache shop template:", error);
  }
};

const App = () => {
  useNetworkToast();

  const {
    backendUrl,
    shopUsername,
    setShopUsername,
    setSelectedTemplate,
    plan,
    setPageLoading,
    shop,
    user,
    templateData,
  } = useContext(AppContext);

  const location = useLocation();

  const [isMainDomain, setIsMainDomain] = useState(null);

  // Detect main domain
  useEffect(() => {
    const hostname = window.location.hostname.toLowerCase();
    setIsMainDomain(MAIN_HOSTS.has(hostname));
  }, []);

  // Apply template data
  const applyTemplate = useCallback(
    (template) => {
      if (!template) return;

      if (template.shopUsername) {
        setShopUsername(template.shopUsername);
      }

      if (template.SelectedTemplate) {
        setSelectedTemplate(template.SelectedTemplate);
      }
    },
    [setShopUsername, setSelectedTemplate],
  );

  // Fetch template with cache-first loading
  const fetchMenuTemplate = useCallback(
    async (signal) => {
      if (!backendUrl || signal?.aborted) return;

      // Immediately apply cached template
      const cachedTemplate = getCachedTemplate();

      if (cachedTemplate) {
        applyTemplate(cachedTemplate);
      }

      const hostname = window.location.hostname.toLowerCase();

      const pathSegments = window.location.pathname.split("/").filter(Boolean);

      const apiUrl =
        pathSegments.length > 0
          ? `${backendUrl}/api/menu_template/${encodeURIComponent(
              pathSegments[0],
            )}`
          : `${backendUrl}/api/menu_template/customTemp/${encodeURIComponent(
              hostname,
            )}`;

      const controller = new AbortController();

      // Abort if component unmounts or request times out
      const abortRequest = () => controller.abort();

      const timeoutId = setTimeout(abortRequest, TEMPLATE_TIMEOUT);

      // Forward component cleanup cancellation
      const handleAbort = () => controller.abort();

      signal?.addEventListener("abort", handleAbort);

      try {
        const response = await axios.get(apiUrl, {
          signal: controller.signal,
          timeout: TEMPLATE_TIMEOUT,
        });

        if (controller.signal.aborted) return;

        const template = response?.data?.data;

        if (template) {
          saveCachedTemplate(template);
          applyTemplate(template);
        }
      } catch (error) {
        if (
          error.code !== "ERR_CANCELED" &&
          error.name !== "CanceledError" &&
          !controller.signal.aborted
        ) {
          console.error(
            "Error fetching menu template:",
            error.message || error,
          );
        }
      } finally {
        clearTimeout(timeoutId);
        signal?.removeEventListener("abort", handleAbort);
      }
    },
    [backendUrl, applyTemplate],
  );

  // Fetch template once on app startup
  useEffect(() => {
    const controller = new AbortController();

    fetchMenuTemplate(controller.signal);

    return () => {
      controller.abort();
    };
  }, [fetchMenuTemplate]);

  // Finish navigation loading
  useEffect(() => {
    NProgress.done();
    setPageLoading(false);
  }, [location.key, setPageLoading]);

  return (
    <>
      {/* Global toast notifications */}
      <Toaster
        position="top-center"
        gutter={12}
        containerStyle={{
          top: 20,
          right: 20,
          zIndex: 9999,
        }}
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "8px",
            padding: "10px 12px",
            fontSize: "13px",
            fontWeight: 500,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          },
          success: {
            style: {
              background: "#e6f9ed",
              color: "#0a4d2c",
              border: "1px solid #b5e1c2",
            },
          },
          error: {
            style: {
              background: "#fdeaea",
              color: "#7a1e1e",
              border: "1px solid #f5b5b5",
            },
          },
          loading: {
            style: {
              background: "#e8f2ff",
              color: "#1d4ed8",
              border: "1px solid #b3d1ff",
            },
          },
        }}
      />

      {/* Single global Suspense boundary */}
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Main landing page */}
          {isMainDomain === true && (
            <Route path="/" element={<LandingPage />} />
          )}

          {/* Public authentication routes */}
          <Route path="/affiliate" element={<AffiliateLandingPage />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/verify-email" element={<VerifyEmail />} />

          <Route path="/email_note" element={<EmailNote />} />

          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Client dashboard */}
          <Route
            path="/client/*"
            element={<DashboardRoutes plan={plan} shop={shop} user={user} />}
          />

          {/* Super admin */}
          <Route
            path="/super-admin/*"
            element={
              <ProtectedRoute>
                <SuperAdminRoutes shop={shop} user={user} />
              </ProtectedRoute>
            }
          />

          {/* Storefront routes */}

          {templateData?.template?.templateId === 1 && (
            <Route path="/*" element={<ShopRoutes />} />
          )}
          {templateData?.template?.templateId === 2 && (
            <Route path="/*" element={<WomenFashionRoutes />} />
          )}
          {templateData?.template?.templateId === 3 && (
            <Route path="/*" element={<FootwearRoutes />} />
          )}
        </Routes>
      </Suspense>
    </>
  );
};

export default App;
