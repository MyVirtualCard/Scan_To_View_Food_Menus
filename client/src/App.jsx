// import React, {
//   Suspense,
//   useContext,
//   useEffect,
//   useState,
//   useCallback,
// } from "react";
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
// const DashboardRoutes = React.lazy(() =>
//   import("./Routes/DashboardRoutes.jsx")
// );
// const ShopRoutes = React.lazy(() => import("./Routes/ShopRoutes.jsx"));
// const SuperAdminRoutes = React.lazy(() =>
//   import("./Routes/SuperAdminRoutes.jsx")
// );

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
//           <Route
//             path="/*"
//             element={
//               shopUsername && SelectedTemplate ? (
//                 <Suspense fallback={<PageLoader />}>
//                   <ShopRoutes
//                     shopUsername={shopUsername}
//                     SelectedTemplate={SelectedTemplate}
//                     isMainDomain={isMainDomain}
//                     plan={plan}
//                   />
//                 </Suspense>
//               ) : (
//                 <PageLoader /> // ✅ Fixed
//               )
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

//........................Fully Optimized..................................//
import React, {
  Suspense,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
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

// Preload heavy routes after app loads
const preloadCriticalRoutes = () => {
  import("./Routes/DashboardRoutes.jsx");
  import("./Routes/ShopRoutes.jsx");
};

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
  const fetchAbortRef = useRef(null);

  // Detect domain
  useEffect(() => {
    try {
      const host = window.location.hostname.toLowerCase();
      const mainHosts = new Set([
        "localhost",
        "onlineshop4u.in",
        "www.onlineshop4u.in",
      ]);
      setIsMainDomain(mainHosts.has(host));
    } catch (e) {
      console.error("Domain detection failed:", e);
      setIsMainDomain(true);
    }
  }, []);

  // Fetch & cache shop template
  const fetchMenuTemplate = useCallback(async () => {
    if (fetchAbortRef.current) fetchAbortRef.current.abort();

    const controller = new AbortController();
    fetchAbortRef.current = controller;

    try {
      const cached = localStorage.getItem("shopTemplate");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.shopUsername) setShopUsername(parsed.shopUsername);
        if (parsed?.SelectedTemplate)
          setSelectedTemplate(parsed.SelectedTemplate);
      }

      const hostname = window.location.hostname.toLowerCase();
      const pathSegments = window.location.pathname.split("/").filter(Boolean);
      const apiUrl =
        pathSegments.length > 0
          ? `${backendUrl}/api/menu_template/${encodeURIComponent(
              pathSegments[0]
            )}`
          : `${backendUrl}/api/menu_template/customTemp/${encodeURIComponent(
              hostname
            )}`;

      const source = axios.CancelToken.source();
      const timeoutMs = 8000;
      const timeout = setTimeout(
        () => source.cancel(`timeout:${timeoutMs}`),
        timeoutMs
      );

      const res = await axios.get(apiUrl, {
        cancelToken: source.token,
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (res?.data?.data) {
        const tpl = res.data.data;
        localStorage.setItem("shopTemplate", JSON.stringify(tpl));
        setShopUsername(tpl.shopUsername);
        setSelectedTemplate(tpl.SelectedTemplate);
      }
    } catch (err) {
      if (axios.isCancel(err)) {
        console.info("Menu template request cancelled or timed out.");
      } else {
        console.error("Error fetching menu template:", err.message || err);
      }
    } finally {
      fetchAbortRef.current = null;
    }
  }, [backendUrl, setShopUsername, setSelectedTemplate]);

  useEffect(() => {
    fetchMenuTemplate();
    const preloadTimer = setTimeout(preloadCriticalRoutes, 1200);

    return () => {
      clearTimeout(preloadTimer);
      if (fetchAbortRef.current) fetchAbortRef.current.abort();
    };
  }, [fetchMenuTemplate]);

  // if (isMainDomain === null) return <PageLoader />;

  return (
    <>
<Toaster
  position="top-center"
  toastOptions={{
    duration: 3000,
    style: {
      borderRadius: "6px",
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
      iconTheme: {
        primary: "#22c55e",
        secondary: "white",
      },
    },
    error: {
      style: {
        background: "#fdeaea",
        color: "#7a1e1e",
        border: "1px solid #f5b5b5",
      },
      iconTheme: {
        primary: "#ef4444",
        secondary: "white",
      },
    },
    loading: {
      style: {
        background: "#e8f2ff",
        color: "#1d4ed8",
        border: "1px solid #b3d1ff",
      },
      iconTheme: {
        primary: "#3b82f6",
        secondary: "white",
      },
    },
  }}
/>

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
          <Route path="/client/*" element={<Suspense fallback={<PageLoader/>}>
            <DashboardRoutes plan={plan} />
            </Suspense>} />

          {/* Shop Routes */}
          <Route
            path="/*"
            element={
              <>
                {shopUsername && SelectedTemplate ? (
                  <ShopRoutes
                    shopUsername={shopUsername}
                    SelectedTemplate={SelectedTemplate}
                    isMainDomain={isMainDomain}
                    plan={plan}
                  />
                ) : (
                  <PageLoader />
                )}
              </>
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
