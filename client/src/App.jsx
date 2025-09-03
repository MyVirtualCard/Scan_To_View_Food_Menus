import React, { useEffect, useState } from "react";
import "./App.css";
import {
  Routes,
  Route,
  useNavigate,
  Navigate,
  useLocation,
} from "react-router-dom";
import Login from "../src/Components/Authentication/Login";
import LandingPage from "./Components/LandingPage/LandingPage";
import Register from "./Components/Authentication/Register";
import Client_Dashboard from "./Components/Dashboard/Client_Dashboard";
import Dashboard from "./Components/Dashboard/Pages/Dashboard";
import axios from "axios";
import toast from "react-hot-toast";
import { useContext } from "react";
import { AppContext } from "../Context/Global_Context";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";
import VerifyEmail from "./Components/Authentication/VerifyEmail.jsx";
import EmailNote from "./Components/Authentication/EmailNote.jsx";
import Category from "./Components/Dashboard/Pages/Category.jsx";
import Items from "./Components/Dashboard/Pages/Items.jsx";
import Orders from "./Components/Dashboard/Pages/Orders.jsx";
import Template1 from "./Components/Dashboard/Menu_Templates/Template1.jsx";
import Template2 from "./Components/Dashboard/Menu_Templates/Template2.jsx";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PrintPage from "./Components/Dashboard/Menu_Templates/Print/PrintPage.jsx";
import Shop_Content from "./Components/Dashboard/Pages/Shop";
import Template3 from "./Components/Dashboard/Menu_Templates/Template3.jsx";
import Template from "./Components/Dashboard/Pages/Template.jsx";
import Template4 from "./Components/Dashboard/Menu_Templates/Template4.jsx";
import Template5 from "./Components/Dashboard/Menu_Templates/Template5.jsx";
import Template6 from "./Components/Dashboard/Menu_Templates/Template6.jsx";
import Template7 from "./Components/Dashboard/Menu_Templates/Template7.jsx";
import Template8 from "./Components/Dashboard/Menu_Templates/Template8.jsx";
import Template9 from "./Components/Dashboard/Menu_Templates/Template9.jsx";
import Template10 from "./Components/Dashboard/Menu_Templates/Template10.jsx";
import Template11 from "./Components/Dashboard/Menu_Templates/Template11.jsx";
import Template12 from "./Components/Dashboard/Menu_Templates/Template12.jsx";
import Template13 from "./Components/Dashboard/Menu_Templates/Template13.jsx";
import Inquiry_Template from "./Components/Dashboard/Menu_Templates/Inquiry_Template.jsx";
import Enquiry from "./Components/Dashboard/Pages/Enquiry.jsx";
import useNetworkToast from "./NetworkStatusPopup.jsx";
import SingleProduct from "./Components/Dashboard/Menu_Templates/Template_Containers/SingleProduct.jsx";
import CustomDomainMappingSettings from "./Components/Dashboard/Pages/DomainManagement.jsx";
import PlanGuard from "./Components/PlanGuard.jsx";
import CheckoutPage from "./Components/Dashboard/Pages/Checkout.jsx";
import SuperAdmin_Dashboard from "./Components/SuperAdmin/SuperAdmin_Dashboard.jsx";
import SDashboard from "./Components/SuperAdmin/Pages/SDashboard.jsx";
import UsersPage from "./Components/SuperAdmin/Pages/UsersPage.jsx";
import ManageUser from "./Components/SuperAdmin/Pages/ManageUser.jsx";
import UserCheckoutPage from "./Components/SuperAdmin/ManageUser_Pages/UserCheckOutPage.jsx";
import LiveChat from "./Components/SuperAdmin/Pages/LiveChat.jsx";
import Subscriptions from "./Components/SuperAdmin/Pages/Subscriptions.jsx";
import Coupons from "./Components/SuperAdmin/Pages/Coupons.jsx";

const App = () => {
  useNetworkToast();
  let navigate = useNavigate();
  const location = useLocation();

  let {
    Shop,
    backendUrl,
    shopUsername,
    setShopUsername,
    SelectedTemplate,
    setSelectedTemplate,
    plan,
  } = useContext(AppContext);

  // useEffect(() => {
  //   try {
  //     axios
  //       .get(
  //         backendUrl +
  //           `/api/menu_template/${window.location.pathname?.split("/")[1]}`,
  //       )
  //       .then((res) => {
  //         console.log(res.data.data)
  //         if (res.data?.data) {
  //           setShopUsername(res.data?.data.shopUsername);
  //           setSelectedTemplate(res.data?.data.SelectedTemplate);
  //           // console.log(res.data?.data[0])
  //         }
  //       })
  //       .catch((error) => {
  //         console.log(error);
  //         // toast.error(error.response.data.message);
  //       });
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }, [navigate]);

  //   useEffect(() => {
  //     const fetchMenuTemplate = async () => {
  //       try {
  //         // 1️⃣ Get hostname without port, lowercase
  //         const hostname = window.location.hostname.toLowerCase();

  //         // 2️⃣ Try to get shopUsername from custom domain or subdomain
  //         let shopUsername = null;

  //         // If on your main domain with subdomain: e.g. glamkart.onlineshop4u.in
  //         if (hostname.endsWith(".onlineshop4u.in")) {
  //           shopUsername = hostname.split(".")[0]; // subdomain part as shopUsername
  //         } else {
  //           // 3️⃣ If custom domain or no subdomain, fallback to URL path segment
  //           shopUsername = window.location.pathname.split("/")[1];
  //         }

  //         if (!shopUsername || shopUsername.trim() === "") {
  //           console.error("Shop username could not be determined from path");
  //           return;
  //         }
  // console.log(`shopUsername :${shopUsername}`)
  //         // 4️⃣ Fetch menu template for this shopUsername
  //         const res = await axios.get(
  //           `${backendUrl}/api/menu_template/${shopUsername}`
  //         );
  //         if (res.data?.data) {
  //           console.log(res)
  //           setShopUsername(res.data.data.shopUsername);
  //           setSelectedTemplate(res.data.data.SelectedTemplate);
  //         }
  //       } catch (error) {
  //         console.error("Error fetching menu template:", error);
  //         // Optionally show toast or fallback UI here
  //       }
  //     };

  //     fetchMenuTemplate();
  //   }, [location.pathname, backendUrl, setShopUsername, setSelectedTemplate]);

  // useEffect(() => {
  //   const fetchMenuTemplate = async () => {
  //     try {
  //       const hostname = window.location.hostname.toLowerCase();
  //       const pathSegments = window.location.pathname.split("/").filter(Boolean);

  //       let shopUsername = null;

  //       // 1️⃣ If subdomain like glamkart.onlineshop4u.in
  //       if (hostname.endsWith(".onlineshop4u.in") && hostname.split(".").length > 2) {
  //         shopUsername = hostname.split(".")[0];
  //       }

  //       // 2️⃣ If development mode or main domain path based: localhost:3000/globalkart
  //       if (!shopUsername && pathSegments.length > 0) {
  //         shopUsername = pathSegments[0];
  //       }

  //       // 3️⃣ If custom domain → fetch mapping first
  //       if (!shopUsername) {
  //         const mapRes = await axios.get(`${backendUrl}/api/custom-domain/${hostname}`);
  //         console.log(mapRes)
  //         if (mapRes.data?.shopUsername) {
  //           shopUsername = mapRes.data.shopUsername;
  //         }
  //       }

  //       if (!shopUsername) {
  //         console.error("❌ Could not determine shopUsername");
  //         return;
  //       }

  //       console.log(`✅ Detected shopUsername: ${shopUsername}`);

  //       // 4️⃣ Fetch template data by shopUsername
  //       const res = await axios.get(`${backendUrl}/api/menu_template/${shopUsername}`);
  //       if (res.data?.data) {
  //         setShopUsername(res.data.data.shopUsername);
  //         setSelectedTemplate(res.data.data.SelectedTemplate);
  //       }
  //     } catch (error) {
  //       console.error("Error fetching menu template:", error);
  //     }
  //   };

  //   fetchMenuTemplate();
  // }, [backendUrl, setShopUsername, setSelectedTemplate]);
  // useEffect(() => {
  //   const fetchMenuTemplate = async () => {
  //     try {
  //       const hostname = window.location.hostname.toLowerCase();
  //       const pathSegments = window.location.pathname.split("/").filter(Boolean);
  // console.log(pathSegments)
  //       let apiUrl = "";

  //       // 🟢 If first path segment exists, send it as :shopUsername param
  //       if (pathSegments.length > 0) {
  //         apiUrl = `${backendUrl}/api/menu_template/${pathSegments[0]}`;
  //       } else {
  //         // 🟢 No path param → let backend detect from custom domain or subdomain
  //         apiUrl = `${backendUrl}/api/menu_template/customTemp/${hostname}`;
  //       }

  //       const res = await axios.get(apiUrl);
  //       console.log(res)

  //       if (res.data?.data) {
  //         console.log("✅ Template Data:", res.data.data);
  //         setShopUsername(res.data.data.shopUsername);
  //         setSelectedTemplate(res.data.data.SelectedTemplate);
  //       } else {
  //         console.warn("⚠ No template data found.");
  //       }
  //     } catch (error) {
  //       console.error("❌ Error fetching menu template:", error);
  //     }
  //   };

  //   fetchMenuTemplate();
  // }, [backendUrl, setShopUsername, setSelectedTemplate]);
  useEffect(() => {
    const fetchMenuTemplate = async () => {
      try {
        const hostname = window.location.hostname.toLowerCase();
        const pathSegments = window.location.pathname
          .split("/")
          .filter(Boolean);

        let apiUrl = "";

        // 🟢 If first path segment exists → username route
        if (pathSegments.length > 0) {
          apiUrl = `${backendUrl}/api/menu_template/${pathSegments[0]}`;
        } else {
          // 🟢 No path param → custom domain route
          apiUrl = `${backendUrl}/api/menu_template/customTemp/${hostname}`;
        }

        const res = await axios.get(apiUrl);

        if (res.data?.data) {
          setShopUsername(res.data.data.shopUsername);
          setSelectedTemplate(res.data.data.SelectedTemplate);
        } else {
          console.warn("⚠ No template data found:", res.data?.message);
        }
      } catch (error) {
        console.error("❌ Error fetching menu template:", error);
      }
    };

    fetchMenuTemplate();
  }, [backendUrl, setShopUsername, setSelectedTemplate]);

  const host = window.location.hostname.toLowerCase();

  // Define main domain for landing page
  const mainDomain = "onlineshop4u.in";

  const isMainDomain = host === mainDomain || host === `www.${mainDomain}`;
  // function ShopWrapper() {
  //   // Logic to fetch and set shopUsername and SelectedTemplate...
  //   if (!shopUsername || SelectedTemplate === null) {
  //     return <div>Loading...</div>;
  //   }

  //   switch (SelectedTemplate) {
  //     case 1:
  //       return <Template3 shopUsername={shopUsername} />;
  //     case 2:
  //       return <Template4 shopUsername={shopUsername} />;
  //     case 3:
  //       return <Template1 shopUsername={shopUsername} />;
  //     case 4:
  //       return <Template2 shopUsername={shopUsername} />;
  //     case 5:
  //       return <Template7 shopUsername={shopUsername} />;
  //     case 6:
  //       return <Template9 shopUsername={shopUsername} />;
  //     case 7:
  //       return <Template8 shopUsername={shopUsername} />;
  //     case 8:
  //       return <Template10 shopUsername={shopUsername} />;
  //     case 9:
  //       return <Template11 shopUsername={shopUsername} />;
  //     case 10:
  //       return <Template12 shopUsername={shopUsername} />;
  //     case 11:
  //       return <Template13 shopUsername={shopUsername} />;
  //     case 12:
  //       return <Inquiry_Template shopUsername={shopUsername} />;
  //     default:
  //       return <div>Invalid Template Selected</div>;
  //   }
  // }
  function ShopWrapper() {
    if (!shopUsername || SelectedTemplate === null) {
      return <div>Loading...</div>;
    }

    return (
      <>
        {(() => {
          switch (SelectedTemplate) {
            case 1:
              return <Template3 shopUsername={shopUsername} />;
            case 2:
              return <Template4 shopUsername={shopUsername} />;
            case 3:
              return <Template1 shopUsername={shopUsername} />;
            case 4:
              return <Template2 shopUsername={shopUsername} />;
            case 5:
              return <Template7 shopUsername={shopUsername} />;
            case 6:
              return <Template9 shopUsername={shopUsername} />;
            case 7:
              return <Template8 shopUsername={shopUsername} />;
            case 8:
              return <Template10 shopUsername={shopUsername} />;
            case 9:
              return <Template11 shopUsername={shopUsername} />;
            case 10:
              return <Template12 shopUsername={shopUsername} />;
            case 11:
              return <Template13 shopUsername={shopUsername} />;
            case 12:
              return <Inquiry_Template shopUsername={shopUsername} />;
            default:
              return <div>Invalid Template Selected</div>;
          }
        })()}
      </>
    );
  }

  return (
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          // Global toast styles
          style: {
            borderRadius: "5px",
            background: "#1f2937", // Tailwind dark gray-800
            color: "#fff",
            padding: "10px 20px",
            fontSize: "13px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
          },
          success: {
            style: {
              background: "#10b981", // Tailwind green-500
              color: "#fff",
            },
            iconTheme: {
              primary: "#fff",
              secondary: "#065f46", // deep green
            },
          },
          error: {
            style: {
              background: "#ef4444", // Tailwind red-500
              color: "#fff",
            },
            iconTheme: {
              primary: "#fff",
              secondary: "#7f1d1d",
            },
          },
          loading: {
            style: {
              background: "#3b82f6", // Tailwind blue-500
              color: "#fff",
            },
          },
        }}
      />

      <Routes>
        
        {/* Landing page at root ONLY if on main domain */}
        {/* {isMainDomain && <Route path="/app/*" element={<LandingPage />} />} */}
        {/* ✅ Main domain → React app runs only under /app */}
        {isMainDomain ? (
          <Route path="/app/*" element={<LandingPage />} />
        ) : (
          // ✅ For custom domains or subdomains → React works directly on /
          <Route path="/*" element={<LandingPage />} />
        )}
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/email_note" element={<EmailNote />} />

        {/* //User Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Client_Dashboard />
            </ProtectedRoute>
          }
        >
          {/* 👇 This route runs when you visit /admin directly */}
          <Route
            index
            element={
              <ProtectedRoute>
                <Navigate to="dashboard" />
              </ProtectedRoute>
            }
          />

          <Route
            path="dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="My-Shop"
            element={
              <ProtectedRoute>
                <Shop_Content />
              </ProtectedRoute>
            }
          />

          <Route
            path="My-Category"
            element={
              <ProtectedRoute>
                <PlanGuard plan={plan}>
                  <Category />
                </PlanGuard>
              </ProtectedRoute>
            }
          />

          <Route
            path="My-Items"
            element={
              <ProtectedRoute>
                <PlanGuard plan={plan}>
                  <Items />
                </PlanGuard>
              </ProtectedRoute>
            }
          />
          <Route
            path="checkout"
            element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="Menu-Template"
            element={
              <ProtectedRoute>
                <PlanGuard plan={plan}>
                  <Template />
                </PlanGuard>
              </ProtectedRoute>
            }
          />

          <Route
            path="My-Orders"
            element={
              <ProtectedRoute>
                <PlanGuard plan={plan}>
                  <Orders />
                </PlanGuard>
              </ProtectedRoute>
            }
          />
          <Route
            path="My-Enquiry"
            element={
              <ProtectedRoute>
                <PlanGuard plan={plan}>
                  <Enquiry />
                </PlanGuard>
              </ProtectedRoute>
            }
          />
          <Route
            path="Domain"
            element={
              <ProtectedRoute>
                <PlanGuard plan={plan}>
                  <CustomDomainMappingSettings />
                </PlanGuard>
              </ProtectedRoute>
            }
          />
        </Route>

        <Route path="bill" element={<PrintPage Shop={Shop} />} />
        <Route path="/:shopUsername" element={<ShopWrapper />} />
        {/* Custom domain / subdomain shops served at root "/" */}
        {!isMainDomain && <Route path="/" element={<ShopWrapper />} />}
        <Route
          path="/:shopUsername/:id/:productName"
          element={<SingleProduct />}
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
          {/* 👇 This route runs when you visit /admin directly */}
          <Route
            index
            element={
              <ProtectedRoute>
                <Navigate to="dashboard" />
              </ProtectedRoute>
            }
          />
          <Route
            path="dashboard"
            element={
              <ProtectedRoute>
                <SDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="users"
            element={
              <ProtectedRoute>
                <UsersPage />
              </ProtectedRoute>
            }
          />
             <Route
            path="subscriptions"
            element={
              <ProtectedRoute>
                <Subscriptions />
              </ProtectedRoute>
            }
          />
                <Route
            path="coupons"
            element={
              <ProtectedRoute>
                <Coupons />
              </ProtectedRoute>
            }
          />
                   <Route
            path="live-chat"
            element={
              <ProtectedRoute>
                <LiveChat />
              </ProtectedRoute>
            }
          />
          <Route
            path="manage/:username"
            element={
              <ProtectedRoute>
                <ManageUser />
              </ProtectedRoute>
            }
          />
             <Route
            path="manage/checkout/:username"
            element={
              <ProtectedRoute>
                <UserCheckoutPage />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </>
  );
};

export default App;
