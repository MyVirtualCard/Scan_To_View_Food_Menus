// import React, {
//   useEffect,
//   useState,
//   useContext,
//   Suspense,
//   useMemo,
// } from "react";
// import {
//   Routes,
//   Route,
//   Navigate,
//   useLocation,
//   useNavigate,
// } from "react-router-dom";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import useNetworkToast from "./NetworkStatusPopup.jsx";
// import { AppContext } from "../Context/Global_Context";

// import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";
// import PlanGuard from "./Components/PlanGuard.jsx";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// // ✅ Eager imports (fast navigation for core pages)
// import Login from "./Components/Authentication/Login";
// import Register from "./Components/Authentication/Register";
// import VerifyEmail from "./Components/Authentication/VerifyEmail.jsx";
// import EmailNote from "./Components/Authentication/EmailNote.jsx";
// import ResetPassword from "./Components/Authentication/ResetPassword.jsx";

// import LandingPage from "./Components/LandingPage/LandingPage";
// import AffiliateLandingPage from "./Components/LandingPage/AllilicateLandingPage.jsx";

// import Client_Dashboard from "./Components/Dashboard/Client_Dashboard";
// import Dashboard from "./Components/Dashboard/Pages/Dashboard";
// import Shop_Content from "./Components/Dashboard/Pages/Shop";
// import Category from "./Components/Dashboard/Pages/Category.jsx";
// import Items from "./Components/Dashboard/Pages/Items.jsx";
// import Orders from "./Components/Dashboard/Pages/Orders.jsx";
// import Enquiry from "./Components/Dashboard/Pages/Enquiry.jsx";
// import CheckoutPage from "./Components/Dashboard/Pages/Checkout.jsx";

// import PrintPage from "./Components/Dashboard/Menu_Templates/Print/PrintPage.jsx";
// import SingleProduct from "./Components/Dashboard/Menu_Templates/Template_Containers/SingleProduct.jsx";
// import CategoryPage from "./Components/Dashboard/Menu_Templates/Design1/CategoryPage/Category.jsx";
// import SubCategoryPage from "./Components/Dashboard/Menu_Templates/Design1/SubCategory/SubCategory.jsx";
// import ProductPage from "./Components/Dashboard/Menu_Templates/Design1/ProductPage/ProductPage.jsx";
// import ShopWrapper from "./ShopWrapper.jsx";
// import Settings from "./Components/Dashboard/Pages/Settings.jsx";
// import AuthPage from "./Components/Dashboard/Menu_Templates/Design1/ClientAuth/SignUp.jsx";
// import ProfilePage from "./Components/Dashboard/Menu_Templates/Design1/ClientPages/ProfilePage.jsx";
// import Signup from "./Components/Dashboard/Menu_Templates/Design1/ClientAuth/SignUp.jsx";
// import ClientLogin from "./Components/Dashboard/Menu_Templates/Design1/ClientAuth/Login.jsx";
// import Clients_Orders from "./Components/Dashboard/Pages/Clients_Orders.jsx";
// import OrdersPage from "./Components/Dashboard/Menu_Templates/Design1/ClientPages/OrdersPage.jsx";
// // ✅ Lazy imports (rare or heavy pages)
// const Template = React.lazy(() =>
//   import("./Components/Dashboard/Pages/Template.jsx")
// );
// const CustomDomainMappingSettings = React.lazy(() =>
//   import("./Components/Dashboard/Pages/DomainManagement.jsx")
// );

// const Template1 = React.lazy(() =>
//   import("./Components/Dashboard/Menu_Templates/Design1/Design1.jsx")
// );

// const SuperAdmin_Dashboard = React.lazy(() =>
//   import("./Components/SuperAdmin/SuperAdmin_Dashboard.jsx")
// );
// const SDashboard = React.lazy(() =>
//   import("./Components/SuperAdmin/Pages/SDashboard.jsx")
// );
// const UsersPage = React.lazy(() =>
//   import("./Components/SuperAdmin/Pages/UsersPage.jsx")
// );
// const ManageUser = React.lazy(() =>
//   import("./Components/SuperAdmin/Pages/ManageUser.jsx")
// );
// const UserCheckoutPage = React.lazy(() =>
//   import("./Components/SuperAdmin/ManageUser_Pages/UserCheckOutPage.jsx")
// );
// const LiveChat = React.lazy(() =>
//   import("./Components/SuperAdmin/Pages/LiveChat.jsx")
// );
// const Subscriptions = React.lazy(() =>
//   import("./Components/SuperAdmin/Pages/Subscriptions.jsx")
// );
// const Coupons = React.lazy(() =>
//   import("./Components/SuperAdmin/Pages/Coupons.jsx")
// );
// const AffiliatesAdmin = React.lazy(() =>
//   import("./Components/SuperAdmin/Pages/AffiliatesAdmin.jsx")
// );

// // ------------------- MAIN APP -------------------
// const App = () => {
//   useNetworkToast();
//   const location = useLocation();
//   const navigate = useNavigate();

//   const {
//     Shop,
//     backendUrl,
//     shopUsername,
//     setShopUsername,
//     SelectedTemplate,
//     setSelectedTemplate,
//     plan,
//   } = useContext(AppContext);

//   const [isMainDomain, setIsMainDomain] = useState(null);

//   // ✅ Fetch template
//   useEffect(() => {
//     const fetchMenuTemplate = async () => {
//       try {
//         const hostname = window.location.hostname.toLowerCase();
//         const pathSegments = window.location.pathname
//           .split("/")
//           .filter(Boolean);

//         const apiUrl =
//           pathSegments.length > 0
//             ? `${backendUrl}/api/menu_template/${pathSegments[0]}`
//             : `${backendUrl}/api/menu_template/customTemp/${hostname}`;

//         const res = await axios.get(apiUrl);
//         if (res.data?.data) {
//           setShopUsername(res.data.data.shopUsername);
//           setSelectedTemplate(res.data.data.SelectedTemplate);
//         }
//       } catch (error) {
//         console.error("❌ Error fetching menu template:", error);
//       }
//     };

//     fetchMenuTemplate();
//   }, [backendUrl, setShopUsername, setSelectedTemplate]);

//   // ✅ Detect main domain
//   useEffect(() => {
//     const host = window.location.hostname.toLowerCase();
//     setIsMainDomain(host === "localhost" || host === "onlineshop4u.in");
//   }, []);

//   if (isMainDomain === null) return <p>Loading...</p>;

//   // Proper ShopWrapper (stable, no reloads)

//   return (
//     <>
//       <Toaster position="top-center" />
//       <Routes>
//         {/* Landing */}
//         {isMainDomain ? (
//           <>
//             <Route path="/" element={<LandingPage />} />
//             <Route path="/app/*" element={<LandingPage />} />
//           </>
//         ) : (
//           <Route path="/*" element={<LandingPage />} />
//         )}

//         {/* Public */}
//         <Route path="/affiliate" element={<AffiliateLandingPage />} />
//         <Route path="/verify-email" element={<VerifyEmail />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/email_note" element={<EmailNote />} />
//         <Route path="/reset-password" element={<ResetPassword />} />

//         {/* Client */}
//         <Route
//           path="/client"
//           element={
//             <ProtectedRoute>
//               <Client_Dashboard />
//             </ProtectedRoute>
//           }
//         >
//           <Route index element={<Navigate to="dashboard" />} />
//           <Route path="dashboard" element={<Dashboard />} />
//           <Route path="My-Shop" element={<Shop_Content />} />
//           <Route
//             path="My-Category"
//             element={
//               <PlanGuard plan={plan}>
//                 <Category />
//               </PlanGuard>
//             }
//           />
//           <Route
//             path="My-Items"
//             element={
//               <PlanGuard plan={plan}>
//                 <Items />
//               </PlanGuard>
//             }
//           />
//           <Route path="checkout" element={<CheckoutPage />} />
//           <Route path="setting" element={<Settings />} />
//           <Route
//             path="Menu-Template"
//             element={
//               <PlanGuard plan={plan}>
//                 <Template />
//               </PlanGuard>
//             }
//           />
//           <Route
//             path="My-Orders"
//             element={
//               <PlanGuard plan={plan}>
//                 <Clients_Orders />
//               </PlanGuard>
//             }
//           />
//           <Route
//             path="My-Enquiry"
//             element={
//               <PlanGuard plan={plan}>
//                 <Enquiry />
//               </PlanGuard>
//             }
//           />
//           <Route
//             path="Domain"
//             element={
//               <PlanGuard plan={plan}>
//                 <CustomDomainMappingSettings />
//               </PlanGuard>
//             }
//           />
//         </Route>

//         {/* Shop */}
//         <Route path="bill" element={<PrintPage Shop={Shop} />} />

//         <Route
//           path="/:shopUsername"
//           element={
//             <ShopWrapper
//               shopUsername={shopUsername}
//               SelectedTemplate={SelectedTemplate}
//             />
//           }
//         >
//           <Route path="signup" element={<Signup />} />
//           <Route path="login" element={<ClientLogin />} />
//           <Route path="profile" element={<ProfilePage />} />
//           <Route path="orders" element={<OrdersPage />} />
//           <Route path=":id/:productName" element={<SingleProduct />} />
//           <Route path="category/:categorySlug" element={<CategoryPage />} />
//           <Route
//             path="category/:categorySlug/:subSlug"
//             element={<SubCategoryPage />}
//           />
//           <Route path="product/:productSlug" element={<ProductPage />} />
//         </Route>

//         {!isMainDomain && (
//           <Route
//             path="/"
//             element={
//               <ShopWrapper
//                 shopUsername={shopUsername}
//                 SelectedTemplate={SelectedTemplate}
//               />
//             }
//           >
//             <Route path=":id/:productName" element={<SingleProduct />} />
//             <Route path="category/:categorySlug" element={<CategoryPage />} />
//             <Route
//               path="category/:categorySlug/:subSlug"
//               element={<SubCategoryPage />}
//             />
//             <Route path="product/:productSlug" element={<ProductPage />} />
//           </Route>
//         )}

//         {/* Super Admin */}
//         <Route
//           path="/super-admin"
//           element={
//             <ProtectedRoute>
//               <SuperAdmin_Dashboard />
//             </ProtectedRoute>
//           }
//         >
//           <Route index element={<Navigate to="dashboard" />} />
//           <Route path="dashboard" element={<SDashboard />} />
//           <Route path="users" element={<UsersPage />} />
//           <Route path="subscriptions" element={<Subscriptions />} />
//           <Route path="coupons" element={<Coupons />} />
//           <Route path="affiliates" element={<AffiliatesAdmin />} />
//           <Route path="live-chat" element={<LiveChat />} />
//           <Route path="manage/:username" element={<ManageUser />} />
//           <Route
//             path="manage/checkout/:username"
//             element={<UserCheckoutPage />}
//           />
//         </Route>
//       </Routes>
//     </>
//   );
// };

// export default App;

///............................................................................

// import React, { Suspense, useContext, useEffect, useState } from "react";
// import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
// import { Toaster } from "react-hot-toast";

// import PageLoader from "./PageLoad/PageLoader.jsx";
// // ✅ Eager imports (must-load instantly)
// import LandingPage from "./Components/LandingPage/LandingPage";
// import AffiliateLandingPage from "./Components/LandingPage/AllilicateLandingPage.jsx";
// import Login from "./Components/Authentication/Login";
// import Register from "./Components/Authentication/Register";
// import VerifyEmail from "./Components/Authentication/VerifyEmail.jsx";
// import EmailNote from "./Components/Authentication/EmailNote.jsx";
// import ResetPassword from "./Components/Authentication/ResetPassword.jsx";
// import { AppContext } from "../Context/Global_Context.jsx";
// import useNetworkToast from "./NetworkStatusPopup.jsx";
// import axios from "axios";
// import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";

// // ✅ Lazy imports (code-split)
// const DashboardRoutes = React.lazy(() =>
//   import("./Routes/DashboardRoutes.jsx")
// );
// const ShopRoutes = React.lazy(() => import("./Routes/ShopRoutes.jsx"));
// const SuperAdminRoutes = React.lazy(() =>
//   import("./Routes/SuperAdminRoutes.jsx")
// );

// const App = () => {
//   useNetworkToast();
//   const location = useLocation();
//   const navigate = useNavigate();
//   const {
//     Shop,
//     backendUrl,
//     shopUsername,
//     setShopUsername,
//     SelectedTemplate,
//     setSelectedTemplate,
//     plan,
//   } = useContext(AppContext);

//   const [isMainDomain, setIsMainDomain] = useState(null);

//   // ✅ Fetch template
//   useEffect(() => {
//     const fetchMenuTemplate = async () => {
//       try {
//         const hostname = window.location.hostname.toLowerCase();
//         const pathSegments = window.location.pathname
//           .split("/")
//           .filter(Boolean);

//         const apiUrl =
//           pathSegments.length > 0
//             ? `${backendUrl}/api/menu_template/${pathSegments[0]}`
//             : `${backendUrl}/api/menu_template/customTemp/${hostname}`;

//         const res = await axios.get(apiUrl);
//         if (res.data?.data) {
//           setShopUsername(res.data.data.shopUsername);
//           setSelectedTemplate(res.data.data.SelectedTemplate);
//         }
//       } catch (error) {
//         console.error("❌ Error fetching menu template:", error);
//       }
//     };

//     fetchMenuTemplate();
//   }, [backendUrl, setShopUsername, setSelectedTemplate]);

//   // ✅ Detect main domain
//   useEffect(() => {
//     const host = window.location.hostname.toLowerCase();
//     setIsMainDomain(host === "localhost" || host === "onlineshop4u.in");
//   }, []);

//   return (
//     <>
//       <Toaster position="top-center" />
//       <Suspense fallback={<PageLoader />}>
//         <Routes>
//           {/* Public */}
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


       

//           <Route
//             path="/*"
//             element={
//               <ShopRoutes
//                 shopUsername={shopUsername}
//                 SelectedTemplate={SelectedTemplate}
//                 isMainDomain={isMainDomain}
//                 plan={plan}
//               />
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


//..................

import React, { Suspense, useContext, useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import axios from "axios";

import PageLoader from "./PageLoad/PageLoader.jsx";
import LandingPage from "./Components/LandingPage/LandingPage";
import AffiliateLandingPage from "./Components/LandingPage/AllilicateLandingPage.jsx";
import Login from "./Components/Authentication/Login";
import Register from "./Components/Authentication/Register";
import VerifyEmail from "./Components/Authentication/VerifyEmail.jsx";
import EmailNote from "./Components/Authentication/EmailNote.jsx";
import ResetPassword from "./Components/Authentication/ResetPassword.jsx";
import { AppContext } from "../Context/Global_Context.jsx";
import useNetworkToast from "./NetworkStatusPopup.jsx";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";

const DashboardRoutes = React.lazy(() => import("./Routes/DashboardRoutes.jsx"));
const ShopRoutes = React.lazy(() => import("./Routes/ShopRoutes.jsx"));
const SuperAdminRoutes = React.lazy(() => import("./Routes/SuperAdminRoutes.jsx"));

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

  // Fetch shop template
  useEffect(() => {
    const fetchMenuTemplate = async () => {
      try {
        const hostname = window.location.hostname.toLowerCase();
        const pathSegments = window.location.pathname.split("/").filter(Boolean);

        const apiUrl =
          pathSegments.length > 0
            ? `${backendUrl}/api/menu_template/${pathSegments[0]}`
            : `${backendUrl}/api/menu_template/customTemp/${hostname}`;

        const res = await axios.get(apiUrl);
        if (res.data?.data) {
          setShopUsername(res.data.data.shopUsername);
          setSelectedTemplate(res.data.data.SelectedTemplate);
        }
      } catch (error) {
        console.error("❌ Error fetching menu template:", error);
      }
    };

    fetchMenuTemplate();
  }, [backendUrl, setShopUsername, setSelectedTemplate]);

  // Only render routes after isMainDomain is detected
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
          {shopUsername && SelectedTemplate && (
            <Route
              path="/*"
              element={
                <ShopRoutes
                  shopUsername={shopUsername}
                  SelectedTemplate={SelectedTemplate}
                  isMainDomain={isMainDomain}
                  plan={plan}
                />
              }
            />
          )}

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



//         <Route
//           path="/:shopUsername"
//           element={
//             <ShopWrapper
//               shopUsername={shopUsername}
//               SelectedTemplate={SelectedTemplate}
//             />
//           }
//         >
//           <Route path="signup" element={<Signup />} />
//           <Route path="login" element={<ClientLogin />} />
//           <Route path="profile" element={<ProfilePage />} />
//           <Route path="orders" element={<OrdersPage />} />
//           <Route path=":id/:productName" element={<SingleProduct />} />
//           <Route path="category/:categorySlug" element={<CategoryPage />} />
//           <Route
//             path="category/:categorySlug/:subSlug"
//             element={<SubCategoryPage />}
//           />
//           <Route path="product/:productSlug" element={<ProductPage />} />
//         </Route>

//         {!isMainDomain && (
//           <Route
//             path="/"
//             element={
//               <ShopWrapper
//                 shopUsername={shopUsername}
//                 SelectedTemplate={SelectedTemplate}
//               />
//             }
//           >
//             <Route path=":id/:productName" element={<SingleProduct />} />
//             <Route path="category/:categorySlug" element={<CategoryPage />} />
//             <Route
//               path="category/:categorySlug/:subSlug"
//               element={<SubCategoryPage />}
//             />
//             <Route path="product/:productSlug" element={<ProductPage />} />
//           </Route>
//         )}