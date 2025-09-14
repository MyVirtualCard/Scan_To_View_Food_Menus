// import React, { useEffect, useState } from "react";
// import "./App.css";
// import {
//   Routes,
//   Route,
//   useNavigate,
//   Navigate,
//   useLocation,
// } from "react-router-dom";
// import Login from "../src/Components/Authentication/Login";
// import LandingPage from "./Components/LandingPage/LandingPage";
// import Register from "./Components/Authentication/Register";
// import Client_Dashboard from "./Components/Dashboard/Client_Dashboard";
// import Dashboard from "./Components/Dashboard/Pages/Dashboard";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useContext } from "react";
// import { AppContext } from "../Context/Global_Context";
// import { Toaster } from "react-hot-toast";
// import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";
// import VerifyEmail from "./Components/Authentication/VerifyEmail.jsx";
// import EmailNote from "./Components/Authentication/EmailNote.jsx";
// import Category from "./Components/Dashboard/Pages/Category.jsx";
// import Items from "./Components/Dashboard/Pages/Items.jsx";
// import Orders from "./Components/Dashboard/Pages/Orders.jsx";
// import Template1 from "./Components/Dashboard/Menu_Templates/Template1.jsx";
// import Template2 from "./Components/Dashboard/Menu_Templates/Template2.jsx";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import PrintPage from "./Components/Dashboard/Menu_Templates/Print/PrintPage.jsx";
// import Shop_Content from "./Components/Dashboard/Pages/Shop";
// import Template3 from "./Components/Dashboard/Menu_Templates/Template3.jsx";
// import Template from "./Components/Dashboard/Pages/Template.jsx";
// import Template4 from "./Components/Dashboard/Menu_Templates/Template4.jsx";
// import Template5 from "./Components/Dashboard/Menu_Templates/Template5.jsx";
// import Template6 from "./Components/Dashboard/Menu_Templates/Template6.jsx";
// import Template7 from "./Components/Dashboard/Menu_Templates/Template7.jsx";
// import Template8 from "./Components/Dashboard/Menu_Templates/Template8.jsx";
// import Template9 from "./Components/Dashboard/Menu_Templates/Template9.jsx";
// import Template10 from "./Components/Dashboard/Menu_Templates/Template10.jsx";
// import Template11 from "./Components/Dashboard/Menu_Templates/Template11.jsx";
// import Template12 from "./Components/Dashboard/Menu_Templates/Template12.jsx";
// import Template13 from "./Components/Dashboard/Menu_Templates/Template13.jsx";
// import Inquiry_Template from "./Components/Dashboard/Menu_Templates/Inquiry_Template.jsx";
// import Enquiry from "./Components/Dashboard/Pages/Enquiry.jsx";
// import useNetworkToast from "./NetworkStatusPopup.jsx";
// import SingleProduct from "./Components/Dashboard/Menu_Templates/Template_Containers/SingleProduct.jsx";
// import CustomDomainMappingSettings from "./Components/Dashboard/Pages/DomainManagement.jsx";
// import PlanGuard from "./Components/PlanGuard.jsx";
// import CheckoutPage from "./Components/Dashboard/Pages/Checkout.jsx";
// import SuperAdmin_Dashboard from "./Components/SuperAdmin/SuperAdmin_Dashboard.jsx";
// import SDashboard from "./Components/SuperAdmin/Pages/SDashboard.jsx";
// import UsersPage from "./Components/SuperAdmin/Pages/UsersPage.jsx";
// import ManageUser from "./Components/SuperAdmin/Pages/ManageUser.jsx";
// import UserCheckoutPage from "./Components/SuperAdmin/ManageUser_Pages/UserCheckOutPage.jsx";
// import LiveChat from "./Components/SuperAdmin/Pages/LiveChat.jsx";
// import Subscriptions from "./Components/SuperAdmin/Pages/Subscriptions.jsx";
// import Coupons from "./Components/SuperAdmin/Pages/Coupons.jsx";
// import AffiliatesAdmin from "./Components/SuperAdmin/Pages/AffiliatesAdmin.jsx";
// import AffiliateLandingPage from "./Components/LandingPage/AllilicateLandingPage.jsx";
// import ResetPassword from "./Components/Authentication/ResetPassword.jsx";

// const App = () => {
//   useNetworkToast();
//   let navigate = useNavigate();
//   const location = useLocation();

//   let {
//     Shop,
//     backendUrl,
//     shopUsername,
//     setShopUsername,
//     SelectedTemplate,
//     setSelectedTemplate,
//     plan,
//   } = useContext(AppContext);

//   useEffect(() => {
//     const fetchMenuTemplate = async () => {
//       try {
//         const hostname = window.location.hostname.toLowerCase();
//         const pathSegments = window.location.pathname
//           .split("/")
//           .filter(Boolean);

//         let apiUrl = "";

//         // 🟢 If first path segment exists → username route
//         if (pathSegments.length > 0) {
//           apiUrl = `${backendUrl}/api/menu_template/${pathSegments[0]}`;
//         } else {
//           // 🟢 No path param → custom domain route
//           apiUrl = `${backendUrl}/api/menu_template/customTemp/${hostname}`;
//         }

//         const res = await axios.get(apiUrl);

//         if (res.data?.data) {
//           setShopUsername(res.data.data.shopUsername);
//           setSelectedTemplate(res.data.data.SelectedTemplate);
//         } else {
//           console.warn("⚠ No template data found:", res.data?.message);
//         }
//       } catch (error) {
//         console.error("❌ Error fetching menu template:", error);
//       }
//     };

//     fetchMenuTemplate();
//   }, [backendUrl, setShopUsername, setSelectedTemplate]);

//   const host = window.location.hostname.toLowerCase();

//   // Define main domain for landing page
//   const [isMainDomain, setIsMainDomain] = useState(null);

//   useEffect(() => {
//     const host = window.location.hostname;
//     if (host === "localhost" || host === "onlineshop4u.in") {
//       setIsMainDomain(true);
//     } else {
//       setIsMainDomain(false);
//     }
//   }, []);

//   if (isMainDomain === null) return <p>Loading...</p>;
//   function ShopWrapper() {
//     if (!shopUsername || SelectedTemplate === null) {
//       return <div>Loading...</div>;
//     }

//     return (
//       <>
//         {(() => {
//           switch (SelectedTemplate) {
//             case 1:
//               return <Template3 shopUsername={shopUsername} />;
//             case 2:
//               return <Template4 shopUsername={shopUsername} />;
//             case 3:
//               return <Template1 shopUsername={shopUsername} />;
//             case 4:
//               return <Template2 shopUsername={shopUsername} />;
//             case 5:
//               return <Template7 shopUsername={shopUsername} />;
//             case 6:
//               return <Template9 shopUsername={shopUsername} />;
//             case 7:
//               return <Template8 shopUsername={shopUsername} />;
//             case 8:
//               return <Template10 shopUsername={shopUsername} />;
//             case 9:
//               return <Template11 shopUsername={shopUsername} />;
//             case 10:
//               return <Template12 shopUsername={shopUsername} />;
//             case 11:
//               return <Template13 shopUsername={shopUsername} />;
//             case 12:
//               return <Inquiry_Template shopUsername={shopUsername} />;
//             default:
//               return <div>Invalid Template Selected</div>;
//           }
//         })()}
//       </>
//     );
//   }

//   return (
//     <>
//       <Toaster
//         position="top-center"
//         reverseOrder={false}
//         toastOptions={{
//           // Global toast styles
//           style: {
//             borderRadius: "5px",
//             background: "#1f2937", // Tailwind dark gray-800
//             color: "#fff",
//             padding: "10px 20px",
//             fontSize: "13px",
//             boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
//           },
//           success: {
//             style: {
//               background: "#10b981", // Tailwind green-500
//               color: "#fff",
//             },
//             iconTheme: {
//               primary: "#fff",
//               secondary: "#065f46", // deep green
//             },
//           },
//           error: {
//             style: {
//               background: "#ef4444", // Tailwind red-500
//               color: "#fff",
//             },
//             iconTheme: {
//               primary: "#fff",
//               secondary: "#7f1d1d",
//             },
//           },
//           loading: {
//             style: {
//               background: "#3b82f6", // Tailwind blue-500
//               color: "#fff",
//             },
//           },
//         }}
//       />

//       <Routes>

//         {/* ✅ Main domain → React app runs only under /app */}
//         {isMainDomain ? (
//           <>
//             <Route path="/" element={<LandingPage />} />
//             <Route path="/app/*" element={<LandingPage />} />
//           </>
//         ) : (
//           <Route path="/*" element={<LandingPage />} />
//         )}
//          <Route path="/affiliate" element={<AffiliateLandingPage />} />
//         <Route path="/verify-email" element={<VerifyEmail />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/email_note" element={<EmailNote />} />
//            <Route path="/reset-password" element={<ResetPassword />} />

//         {/* //User Admin */}
//         <Route
//           path="/client"
//           element={
//             <ProtectedRoute>
//               <Client_Dashboard />
//             </ProtectedRoute>
//           }
//         >
//           {/* 👇 This route runs when you visit /admin directly */}
//           <Route
//             index
//             element={
//               <ProtectedRoute>
//                 <Navigate to="dashboard" />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="dashboard"
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="My-Shop"
//             element={
//               <ProtectedRoute>
//                 <Shop_Content />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="My-Category"
//             element={
//               <ProtectedRoute>
//                 <PlanGuard plan={plan}>
//                   <Category />
//                 </PlanGuard>
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="My-Items"
//             element={
//               <ProtectedRoute>
//                 <PlanGuard plan={plan}>
//                   <Items />
//                 </PlanGuard>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="checkout"
//             element={
//               <ProtectedRoute>
//                 <CheckoutPage />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="Menu-Template"
//             element={
//               <ProtectedRoute>
//                 <PlanGuard plan={plan}>
//                   <Template />
//                 </PlanGuard>
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="My-Orders"
//             element={
//               <ProtectedRoute>
//                 <PlanGuard plan={plan}>
//                   <Orders />
//                 </PlanGuard>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="My-Enquiry"
//             element={
//               <ProtectedRoute>
//                 <PlanGuard plan={plan}>
//                   <Enquiry />
//                 </PlanGuard>
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="Domain"
//             element={
//               <ProtectedRoute>
//                 <PlanGuard plan={plan}>
//                   <CustomDomainMappingSettings />
//                 </PlanGuard>
//               </ProtectedRoute>
//             }
//           />
//         </Route>

//         <Route path="bill" element={<PrintPage Shop={Shop} />} />
//         <Route path="/:shopUsername" element={<ShopWrapper />} />
//         {/* Custom domain / subdomain shops served at root "/" */}
//         {!isMainDomain && <Route path="/" element={<ShopWrapper />} />}
//         <Route
//           path="/:shopUsername/:id/:productName"
//           element={<SingleProduct />}
//         />

//         {/* Super Admin */}

//         <Route
//           path="/super-admin"
//           element={
//             <ProtectedRoute>
//               <SuperAdmin_Dashboard />
//             </ProtectedRoute>
//           }
//         >
//           {/* 👇 This route runs when you visit /admin directly */}
//           <Route
//             index
//             element={
//               <ProtectedRoute>
//                 <Navigate to="dashboard" />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="dashboard"
//             element={
//               <ProtectedRoute>
//                 <SDashboard />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="users"
//             element={
//               <ProtectedRoute>
//                 <UsersPage />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="subscriptions"
//             element={
//               <ProtectedRoute>
//                 <Subscriptions />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="coupons"
//             element={
//               <ProtectedRoute>
//                 <Coupons />
//               </ProtectedRoute>
//             }
//           />

// <Route
//   path="affiliates"
//   element={
//     <ProtectedRoute>
//       <AffiliatesAdmin />
//     </ProtectedRoute>
//   }
// />

//           <Route
//             path="live-chat"
//             element={
//               <ProtectedRoute>
//                 <LiveChat />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="manage/:username"
//             element={
//               <ProtectedRoute>
//                 <ManageUser />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="manage/checkout/:username"
//             element={
//               <ProtectedRoute>
//                 <UserCheckoutPage />
//               </ProtectedRoute>
//             }
//           />
//         </Route>
//       </Routes>
//     </>
//   );
// };

// export default App;

//updated app.js with optimize component

// import React, { useEffect, useState, useContext, Suspense } from "react";
// import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import useNetworkToast from "./NetworkStatusPopup.jsx";
// import { AppContext } from "../Context/Global_Context";

// import { lazyWithPreload } from "./utils/lazyWithPreload.jsx";
// import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";
// import PlanGuard from "./Components/PlanGuard.jsx";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// // ✅ Lazy imports with preload
// // Auth
// const Login = lazyWithPreload(() => import("./Components/Authentication/Login"));
// const Register = lazyWithPreload(() => import("./Components/Authentication/Register"));
// const VerifyEmail = lazyWithPreload(() => import("./Components/Authentication/VerifyEmail.jsx"));
// const EmailNote = lazyWithPreload(() => import("./Components/Authentication/EmailNote.jsx"));
// const ResetPassword = lazyWithPreload(() => import("./Components/Authentication/ResetPassword.jsx"));

// // Landing
// const LandingPage = lazyWithPreload(() => import("./Components/LandingPage/LandingPage"));
// const AffiliateLandingPage = lazyWithPreload(() => import("./Components/LandingPage/AllilicateLandingPage.jsx"));

// // Client
// const Client_Dashboard = lazyWithPreload(() => import("./Components/Dashboard/Client_Dashboard"));
// const Dashboard = lazyWithPreload(() => import("./Components/Dashboard/Pages/Dashboard"));
// const Shop_Content = lazyWithPreload(() => import("./Components/Dashboard/Pages/Shop"));
// const Category = lazyWithPreload(() => import("./Components/Dashboard/Pages/Category.jsx"));
// const Items = lazyWithPreload(() => import("./Components/Dashboard/Pages/Items.jsx"));
// const Orders = lazyWithPreload(() => import("./Components/Dashboard/Pages/Orders.jsx"));
// const Template = lazyWithPreload(() => import("./Components/Dashboard/Pages/Template.jsx"));
// const Enquiry = lazyWithPreload(() => import("./Components/Dashboard/Pages/Enquiry.jsx"));
// const CheckoutPage = lazyWithPreload(() => import("./Components/Dashboard/Pages/Checkout.jsx"));
// const CustomDomainMappingSettings = lazyWithPreload(() => import("./Components/Dashboard/Pages/DomainManagement.jsx"));

// // Shop Templates
// const PrintPage = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Print/PrintPage.jsx"));
// const SingleProduct = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template_Containers/SingleProduct.jsx"));
// const Template1 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template1.jsx"));
// const Template2 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template2.jsx"));
// const Template3 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template3.jsx"));
// const Template4 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template4.jsx"));
// const Template5 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template5.jsx"));
// const Template6 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template6.jsx"));
// const Template7 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template7.jsx"));
// const Template8 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template8.jsx"));
// const Template9 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template9.jsx"));
// const Template10 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template10.jsx"));
// const Template11 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template11.jsx"));
// const Template12 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template12.jsx"));
// const Template13 = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Template13.jsx"));
// const Inquiry_Template = lazyWithPreload(() => import("./Components/Dashboard/Menu_Templates/Inquiry_Template.jsx"));

// // SuperAdmin
// const SuperAdmin_Dashboard = lazyWithPreload(() => import("./Components/SuperAdmin/SuperAdmin_Dashboard.jsx"));
// const SDashboard = lazyWithPreload(() => import("./Components/SuperAdmin/Pages/SDashboard.jsx"));
// const UsersPage = lazyWithPreload(() => import("./Components/SuperAdmin/Pages/UsersPage.jsx"));
// const ManageUser = lazyWithPreload(() => import("./Components/SuperAdmin/Pages/ManageUser.jsx"));
// const UserCheckoutPage = lazyWithPreload(() => import("./Components/SuperAdmin/ManageUser_Pages/UserCheckOutPage.jsx"));
// const LiveChat = lazyWithPreload(() => import("./Components/SuperAdmin/Pages/LiveChat.jsx"));
// const Subscriptions = lazyWithPreload(() => import("./Components/SuperAdmin/Pages/Subscriptions.jsx"));
// const Coupons = lazyWithPreload(() => import("./Components/SuperAdmin/Pages/Coupons.jsx"));
// const AffiliatesAdmin = lazyWithPreload(() => import("./Components/SuperAdmin/Pages/AffiliatesAdmin.jsx"));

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
//         const pathSegments = window.location.pathname.split("/").filter(Boolean);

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

//   // ✅ Wrapper for Templates
//   function ShopWrapper() {
//     if (!shopUsername || SelectedTemplate === null) {
//       return <div>Loading...</div>;
//     }

//     const templates = {
//       1: <Template3 shopUsername={shopUsername} />,
//       2: <Template4 shopUsername={shopUsername} />,
//       3: <Template1 shopUsername={shopUsername} />,
//       4: <Template2 shopUsername={shopUsername} />,
//       5: <Template7 shopUsername={shopUsername} />,
//       6: <Template9 shopUsername={shopUsername} />,
//       7: <Template8 shopUsername={shopUsername} />,
//       8: <Template10 shopUsername={shopUsername} />,
//       9: <Template11 shopUsername={shopUsername} />,
//       10: <Template12 shopUsername={shopUsername} />,
//       11: <Template13 shopUsername={shopUsername} />,
//       12: <Inquiry_Template shopUsername={shopUsername} />,
//     };

//     return templates[SelectedTemplate] || <div>Invalid Template Selected</div>;
//   }

//   return (
//     <>
//       <Toaster position="top-center" />

//       <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
//         <Routes>
//           {/* Landing */}
//           {isMainDomain ? (
//             <>
//               <Route path="/" element={<LandingPage />} />
//               <Route path="/app/*" element={<LandingPage />} />
//             </>
//           ) : (
//             <Route path="/*" element={<LandingPage />} />
//           )}

//           {/* Public */}
//           <Route path="/affiliate" element={<AffiliateLandingPage />} />
//           <Route path="/verify-email" element={<VerifyEmail />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/email_note" element={<EmailNote />} />
//           <Route path="/reset-password" element={<ResetPassword />} />

//           {/* Client */}
//           <Route
//             path="/client"
//             element={
//               <ProtectedRoute>
//                 <Client_Dashboard />
//               </ProtectedRoute>
//             }
//           >
//             <Route index element={<Navigate to="dashboard" />} />
//             <Route path="dashboard" element={<Dashboard />} />
//             <Route path="My-Shop" element={<Shop_Content />} />
//             <Route path="My-Category" element={<PlanGuard plan={plan}><Category /></PlanGuard>} />
//             <Route path="My-Items" element={<PlanGuard plan={plan}><Items /></PlanGuard>} />
//             <Route path="checkout" element={<CheckoutPage />} />
//             <Route path="Menu-Template" element={<PlanGuard plan={plan}><Template /></PlanGuard>} />
//             <Route path="My-Orders" element={<PlanGuard plan={plan}><Orders /></PlanGuard>} />
//             <Route path="My-Enquiry" element={<PlanGuard plan={plan}><Enquiry /></PlanGuard>} />
//             <Route path="Domain" element={<PlanGuard plan={plan}><CustomDomainMappingSettings /></PlanGuard>} />
//           </Route>

//           {/* Shop */}
//           <Route path="bill" element={<PrintPage Shop={Shop} />} />
//           <Route path="/:shopUsername" element={<ShopWrapper />} />
//           {!isMainDomain && <Route path="/" element={<ShopWrapper />} />}
//           <Route path="/:shopUsername/:id/:productName" element={<SingleProduct />} />

//           {/* Super Admin */}
//           <Route
//             path="/super-admin"
//             element={
//               <ProtectedRoute>
//                 <SuperAdmin_Dashboard />
//               </ProtectedRoute>
//             }
//           >
//             <Route index element={<Navigate to="dashboard" />} />
//             <Route path="dashboard" element={<SDashboard />} />
//             <Route path="users" element={<UsersPage />} />
//             <Route path="subscriptions" element={<Subscriptions />} />
//             <Route path="coupons" element={<Coupons />} />
//             <Route path="affiliates" element={<AffiliatesAdmin />} />
//             <Route path="live-chat" element={<LiveChat />} />
//             <Route path="manage/:username" element={<ManageUser />} />
//             <Route path="manage/checkout/:username" element={<UserCheckoutPage />} />
//           </Route>
//         </Routes>
//       </Suspense>
//     </>
//   );
// };

// export default App;

//lazy load

// import React, { useEffect, useState, useContext, Suspense } from "react";
// import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import useNetworkToast from "./NetworkStatusPopup.jsx";
// import { AppContext } from "../Context/Global_Context";

// import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";
// import PlanGuard from "./Components/PlanGuard.jsx";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// // ✅ Lazy imports (without preload)
// const Login = React.lazy(() => import("./Components/Authentication/Login"));
// const Register = React.lazy(() => import("./Components/Authentication/Register"));
// const VerifyEmail = React.lazy(() => import("./Components/Authentication/VerifyEmail.jsx"));
// const EmailNote = React.lazy(() => import("./Components/Authentication/EmailNote.jsx"));
// const ResetPassword = React.lazy(() => import("./Components/Authentication/ResetPassword.jsx"));

// // Landing
// const LandingPage = React.lazy(() => import("./Components/LandingPage/LandingPage"));
// const AffiliateLandingPage = React.lazy(() => import("./Components/LandingPage/AllilicateLandingPage.jsx"));

// // Client
// const Client_Dashboard = React.lazy(() => import("./Components/Dashboard/Client_Dashboard"));
// const Dashboard = React.lazy(() => import("./Components/Dashboard/Pages/Dashboard"));
// const Shop_Content = React.lazy(() => import("./Components/Dashboard/Pages/Shop"));
// const Category = React.lazy(() => import("./Components/Dashboard/Pages/Category.jsx"));
// const Items = React.lazy(() => import("./Components/Dashboard/Pages/Items.jsx"));
// const Orders = React.lazy(() => import("./Components/Dashboard/Pages/Orders.jsx"));
// const Template = React.lazy(() => import("./Components/Dashboard/Pages/Template.jsx"));
// const Enquiry = React.lazy(() => import("./Components/Dashboard/Pages/Enquiry.jsx"));
// const CheckoutPage = React.lazy(() => import("./Components/Dashboard/Pages/Checkout.jsx"));
// const CustomDomainMappingSettings = React.lazy(() => import("./Components/Dashboard/Pages/DomainManagement.jsx"));

// // Shop Templates
// const PrintPage = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Print/PrintPage.jsx"));
// const SingleProduct = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template_Containers/SingleProduct.jsx"));
// const Template1 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template1.jsx"));
// const Template2 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template2.jsx"));
// const Template3 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template3.jsx"));
// const Template4 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template4.jsx"));
// const Template5 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template5.jsx"));
// const Template6 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template6.jsx"));
// const Template7 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template7.jsx"));
// const Template8 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template8.jsx"));
// const Template9 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template9.jsx"));
// const Template10 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template10.jsx"));
// const Template11 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template11.jsx"));
// const Template12 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template12.jsx"));
// const Template13 = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Template13.jsx"));
// const Inquiry_Template = React.lazy(() => import("./Components/Dashboard/Menu_Templates/Inquiry_Template.jsx"));

// // SuperAdmin
// const SuperAdmin_Dashboard = React.lazy(() => import("./Components/SuperAdmin/SuperAdmin_Dashboard.jsx"));
// const SDashboard = React.lazy(() => import("./Components/SuperAdmin/Pages/SDashboard.jsx"));
// const UsersPage = React.lazy(() => import("./Components/SuperAdmin/Pages/UsersPage.jsx"));
// const ManageUser = React.lazy(() => import("./Components/SuperAdmin/Pages/ManageUser.jsx"));
// const UserCheckoutPage = React.lazy(() => import("./Components/SuperAdmin/ManageUser_Pages/UserCheckOutPage.jsx"));
// const LiveChat = React.lazy(() => import("./Components/SuperAdmin/Pages/LiveChat.jsx"));
// const Subscriptions = React.lazy(() => import("./Components/SuperAdmin/Pages/Subscriptions.jsx"));
// const Coupons = React.lazy(() => import("./Components/SuperAdmin/Pages/Coupons.jsx"));
// const AffiliatesAdmin = React.lazy(() => import("./Components/SuperAdmin/Pages/AffiliatesAdmin.jsx"));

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
//         const pathSegments = window.location.pathname.split("/").filter(Boolean);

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

//   // ✅ Wrapper for Templates
//   function ShopWrapper() {
//     if (!shopUsername || SelectedTemplate === null) {
//       return <div>Loading...</div>;
//     }

//     const templates = {
//       1: <Template3 shopUsername={shopUsername} />,
//       2: <Template4 shopUsername={shopUsername} />,
//       3: <Template1 shopUsername={shopUsername} />,
//       4: <Template2 shopUsername={shopUsername} />,
//       5: <Template7 shopUsername={shopUsername} />,
//       6: <Template9 shopUsername={shopUsername} />,
//       7: <Template8 shopUsername={shopUsername} />,
//       8: <Template10 shopUsername={shopUsername} />,
//       9: <Template11 shopUsername={shopUsername} />,
//       10: <Template12 shopUsername={shopUsername} />,
//       11: <Template13 shopUsername={shopUsername} />,
//       12: <Inquiry_Template shopUsername={shopUsername} />,
//     };

//     return templates[SelectedTemplate] || <div>Invalid Template Selected</div>;
//   }

//   return (
//     <>
//       <Toaster position="top-center" />

//       <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
//         <Routes>
//           {/* Landing */}
//           {isMainDomain ? (
//             <>
//               <Route path="/" element={<LandingPage />} />
//               <Route path="/app/*" element={<LandingPage />} />
//             </>
//           ) : (
//             <Route path="/*" element={<LandingPage />} />
//           )}

//           {/* Public */}
//           <Route path="/affiliate" element={<AffiliateLandingPage />} />
//           <Route path="/verify-email" element={<VerifyEmail />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/email_note" element={<EmailNote />} />
//           <Route path="/reset-password" element={<ResetPassword />} />

//           {/* Client */}
//           <Route
//             path="/client"
//             element={
//               <ProtectedRoute>
//                 <Client_Dashboard />
//               </ProtectedRoute>
//             }
//           >
//             <Route index element={<Navigate to="dashboard" />} />
//             <Route path="dashboard" element={<Dashboard />} />
//             <Route path="My-Shop" element={<Shop_Content />} />
//             <Route path="My-Category" element={<PlanGuard plan={plan}><Category /></PlanGuard>} />
//             <Route path="My-Items" element={<PlanGuard plan={plan}><Items /></PlanGuard>} />
//             <Route path="checkout" element={<CheckoutPage />} />
//             <Route path="Menu-Template" element={<PlanGuard plan={plan}><Template /></PlanGuard>} />
//             <Route path="My-Orders" element={<PlanGuard plan={plan}><Orders /></PlanGuard>} />
//             <Route path="My-Enquiry" element={<PlanGuard plan={plan}><Enquiry /></PlanGuard>} />
//             <Route path="Domain" element={<PlanGuard plan={plan}><CustomDomainMappingSettings /></PlanGuard>} />
//           </Route>

//           {/* Shop */}
//           <Route path="bill" element={<PrintPage Shop={Shop} />} />
//           <Route path="/:shopUsername" element={<ShopWrapper />} />
//           {!isMainDomain && <Route path="/" element={<ShopWrapper />} />}
//           <Route path="/:shopUsername/:id/:productName" element={<SingleProduct />} />

//           {/* Super Admin */}
//           <Route
//             path="/super-admin"
//             element={
//               <ProtectedRoute>
//                 <SuperAdmin_Dashboard />
//               </ProtectedRoute>
//             }
//           >
//             <Route index element={<Navigate to="dashboard" />} />
//             <Route path="dashboard" element={<SDashboard />} />
//             <Route path="users" element={<UsersPage />} />
//             <Route path="subscriptions" element={<Subscriptions />} />
//             <Route path="coupons" element={<Coupons />} />
//             <Route path="affiliates" element={<AffiliatesAdmin />} />
//             <Route path="live-chat" element={<LiveChat />} />
//             <Route path="manage/:username" element={<ManageUser />} />
//             <Route path="manage/checkout/:username" element={<UserCheckoutPage />} />
//           </Route>
//         </Routes>
//       </Suspense>
//     </>
//   );
// };

// export default App;

//........................................

import React, { useEffect, useState, useContext, Suspense } from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import useNetworkToast from "./NetworkStatusPopup.jsx";
import { AppContext } from "../Context/Global_Context";

import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";
import PlanGuard from "./Components/PlanGuard.jsx";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// ✅ Eager imports (fast navigation for core pages)
import Login from "./Components/Authentication/Login";
import Register from "./Components/Authentication/Register";
import VerifyEmail from "./Components/Authentication/VerifyEmail.jsx";
import EmailNote from "./Components/Authentication/EmailNote.jsx";
import ResetPassword from "./Components/Authentication/ResetPassword.jsx";

import LandingPage from "./Components/LandingPage/LandingPage";
import AffiliateLandingPage from "./Components/LandingPage/AllilicateLandingPage.jsx";

import Client_Dashboard from "./Components/Dashboard/Client_Dashboard";
import Dashboard from "./Components/Dashboard/Pages/Dashboard";
import Shop_Content from "./Components/Dashboard/Pages/Shop";
import Category from "./Components/Dashboard/Pages/Category.jsx";
import Items from "./Components/Dashboard/Pages/Items.jsx";
import Orders from "./Components/Dashboard/Pages/Orders.jsx";
import Enquiry from "./Components/Dashboard/Pages/Enquiry.jsx";
import CheckoutPage from "./Components/Dashboard/Pages/Checkout.jsx";

import PrintPage from "./Components/Dashboard/Menu_Templates/Print/PrintPage.jsx";
import SingleProduct from "./Components/Dashboard/Menu_Templates/Template_Containers/SingleProduct.jsx";
import CategoryPage from "./Components/Dashboard/Menu_Templates/Design1/CategoryPage/Category.jsx";
import SubCategoryPage from "./Components/Dashboard/Menu_Templates/Design1/SubCategory/SubCategory.jsx";
import ProductPage from "./Components/Dashboard/Menu_Templates/Design1/ProductPage/ProductPage.jsx";

// ✅ Lazy imports (rare or heavy pages)
const Template = React.lazy(() =>
  import("./Components/Dashboard/Pages/Template.jsx")
);
const CustomDomainMappingSettings = React.lazy(() =>
  import("./Components/Dashboard/Pages/DomainManagement.jsx")
);

const Template1 = React.lazy(() =>
  import("./Components/Dashboard/Menu_Templates/Template1.jsx")
);
const Template2 = React.lazy(() =>
  import("./Components/Dashboard/Menu_Templates/Template2.jsx")
);
const Template3 = React.lazy(() =>
  import("./Components/Dashboard/Menu_Templates/Template3.jsx")
);
const Template4 = React.lazy(() =>
  import("./Components/Dashboard/Menu_Templates/Template4.jsx")
);
const Template7 = React.lazy(() =>
  import("./Components/Dashboard/Menu_Templates/Template7.jsx")
);
const Template8 = React.lazy(() =>
  import("./Components/Dashboard/Menu_Templates/Template8.jsx")
);
const Template9 = React.lazy(() =>
  import("./Components/Dashboard/Menu_Templates/Template9.jsx")
);
const Template10 = React.lazy(() =>
  import("./Components/Dashboard/Menu_Templates/Template10.jsx")
);
const Template11 = React.lazy(() =>
  import("./Components/Dashboard/Menu_Templates/Template11.jsx")
);
const Template12 = React.lazy(() =>
  import("./Components/Dashboard/Menu_Templates/Template12.jsx")
);
const Template13 = React.lazy(() =>
  import("./Components/Dashboard/Menu_Templates/Design1/Design1.jsx")
);
const Inquiry_Template = React.lazy(() =>
  import("./Components/Dashboard/Menu_Templates/Inquiry_Template.jsx")
);

const SuperAdmin_Dashboard = React.lazy(() =>
  import("./Components/SuperAdmin/SuperAdmin_Dashboard.jsx")
);
const SDashboard = React.lazy(() =>
  import("./Components/SuperAdmin/Pages/SDashboard.jsx")
);
const UsersPage = React.lazy(() =>
  import("./Components/SuperAdmin/Pages/UsersPage.jsx")
);
const ManageUser = React.lazy(() =>
  import("./Components/SuperAdmin/Pages/ManageUser.jsx")
);
const UserCheckoutPage = React.lazy(() =>
  import("./Components/SuperAdmin/ManageUser_Pages/UserCheckOutPage.jsx")
);
const LiveChat = React.lazy(() =>
  import("./Components/SuperAdmin/Pages/LiveChat.jsx")
);
const Subscriptions = React.lazy(() =>
  import("./Components/SuperAdmin/Pages/Subscriptions.jsx")
);
const Coupons = React.lazy(() =>
  import("./Components/SuperAdmin/Pages/Coupons.jsx")
);
const AffiliatesAdmin = React.lazy(() =>
  import("./Components/SuperAdmin/Pages/AffiliatesAdmin.jsx")
);

// ------------------- MAIN APP -------------------
const App = () => {
  useNetworkToast();
  const location = useLocation();
  const navigate = useNavigate();

  const {
    Shop,
    backendUrl,
    shopUsername,
    setShopUsername,
    SelectedTemplate,
    setSelectedTemplate,
    plan,
  } = useContext(AppContext);

  const [isMainDomain, setIsMainDomain] = useState(null);

  // ✅ Fetch template
  useEffect(() => {
    const fetchMenuTemplate = async () => {
      try {
        const hostname = window.location.hostname.toLowerCase();
        const pathSegments = window.location.pathname
          .split("/")
          .filter(Boolean);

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

  // ✅ Detect main domain
  useEffect(() => {
    const host = window.location.hostname.toLowerCase();
    setIsMainDomain(host === "localhost" || host === "onlineshop4u.in");
  }, []);

  if (isMainDomain === null) return <p>Loading...</p>;

  // ✅ Wrapper for Templates
  function ShopWrapper() {
    if (!shopUsername || SelectedTemplate === null) {
      return <div>Loading...</div>;
    }

    const templates = {
      1: <Template3 shopUsername={shopUsername} />,
      2: <Template4 shopUsername={shopUsername} />,
      3: <Template1 shopUsername={shopUsername} />,
      4: <Template2 shopUsername={shopUsername} />,
      5: <Template7 shopUsername={shopUsername} />,
      6: <Template9 shopUsername={shopUsername} />,
      7: <Template8 shopUsername={shopUsername} />,
      8: <Template10 shopUsername={shopUsername} />,
      9: <Template11 shopUsername={shopUsername} />,
      10: <Template12 shopUsername={shopUsername} />,
      11: <Template13 shopUsername={shopUsername} />,
      12: <Inquiry_Template shopUsername={shopUsername} />,
    };

    return templates[SelectedTemplate] || <div>Invalid Template Selected</div>;
  }

  return (
    <>
      <Toaster position="top-center" />

      {/* <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
        </Suspense> */}
      <Routes>
        {/* Landing */}
        {isMainDomain ? (
          <>
            <Route path="/" element={<LandingPage />} />
            <Route path="/app/*" element={<LandingPage />} />
          </>
        ) : (
          <Route path="/*" element={<LandingPage />} />
        )}

        {/* Public */}
        <Route path="/affiliate" element={<AffiliateLandingPage />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/email_note" element={<EmailNote />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Client */}
        <Route
          path="/client"
          element={
            <ProtectedRoute>
              <Client_Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="My-Shop" element={<Shop_Content />} />
          <Route
            path="My-Category"
            element={
              <PlanGuard plan={plan}>
                <Category />
              </PlanGuard>
            }
          />
          <Route
            path="My-Items"
            element={
              <PlanGuard plan={plan}>
                <Items />
              </PlanGuard>
            }
          />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route
            path="Menu-Template"
            element={
              <PlanGuard plan={plan}>
                <Template />
              </PlanGuard>
            }
          />
          <Route
            path="My-Orders"
            element={
              <PlanGuard plan={plan}>
                <Orders />
              </PlanGuard>
            }
          />
          <Route
            path="My-Enquiry"
            element={
              <PlanGuard plan={plan}>
                <Enquiry />
              </PlanGuard>
            }
          />
          <Route
            path="Domain"
            element={
              <PlanGuard plan={plan}>
                <CustomDomainMappingSettings />
              </PlanGuard>
            }
          />
        </Route>

        {/* Shop */}
        <Route path="bill" element={<PrintPage Shop={Shop} />} />

        <Route path="/:shopUsername" element={<ShopWrapper />} />
        {!isMainDomain && <Route path="/" element={<ShopWrapper />} />}
        <Route
          path="/:shopUsername/:id/:productName"
          element={<SingleProduct />}
        />
        <Route
          path="/:shopUsername/category/:categorySlug"
          element={<CategoryPage />}
        />
        <Route
          path="/:shopUsername/category/:categorySlug/:subSlug"
          element={<SubCategoryPage />}
        />
        <Route
          path="/:shopUsername/product/:productSlug"
          element={<ProductPage />}
        />

        {/* Super Admin */}
        <Route
          path="/super-admin"
          element={
            <ProtectedRoute>
              <SuperAdmin_Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" />} />
          <Route path="dashboard" element={<SDashboard />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="subscriptions" element={<Subscriptions />} />
          <Route path="coupons" element={<Coupons />} />
          <Route path="affiliates" element={<AffiliatesAdmin />} />
          <Route path="live-chat" element={<LiveChat />} />
          <Route path="manage/:username" element={<ManageUser />} />
          <Route
            path="manage/checkout/:username"
            element={<UserCheckoutPage />}
          />
        </Route>
      </Routes>
    </>
  );
};

export default App;
