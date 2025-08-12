import React, { useEffect } from "react";
import "./App.css";
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";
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
const App = () => {
  useNetworkToast();
  let navigate = useNavigate();

  let {
    Shop,
    backendUrl,
    shopUsername,
    setShopUsername,
    SelectedTemplate,
    setSelectedTemplate,
  } = useContext(AppContext);

  // useEffect(() => {
  //   try {
  //     axios
  //       .get(
  //         backendUrl +
  //           `/api/menu_template/${window.location.pathname?.split("/")[1]}`,
  //       )
  //       .then((res) => {
  //         if (res.data?.data?.length > 0) {
  //           setShopUsername(res.data?.data[0].shopUsername);
  //           setSelectedTemplate(res.data?.data[0].SelectedTemplate);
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



useEffect(() => {
  const fetchMenuTemplate = async () => {
    try {
      // 1️⃣ Get hostname without port, lowercase
      const hostname = window.location.hostname.toLowerCase();

      // 2️⃣ Try to get shopUsername from custom domain or subdomain
      let shopUsername = null;

      // If on your main domain with subdomain: e.g. glamkart.onlineshop4u.in
      if (hostname.endsWith(".onlineshop4u.in")) {
        shopUsername = hostname.split(".")[0]; // subdomain part as shopUsername
      } else {
        // 3️⃣ If custom domain or no subdomain, fallback to URL path segment
        shopUsername = window.location.pathname.split("/")[1];
      }

      if (!shopUsername) {
        console.error("Shop username could not be determined from host or path");
        return;
      }

      // 4️⃣ Fetch menu template for this shopUsername
      const res = await axios.get(`${backendUrl}/api/menu_template/${shopUsername}`);

      if (res.data?.data?.length > 0) {
        setShopUsername(res.data.data[0].shopUsername);
        setSelectedTemplate(res.data.data[0].SelectedTemplate);
      }
    } catch (error) {
      console.error("Error fetching menu template:", error);
      // Optionally show toast or fallback UI here
    }
  };

  fetchMenuTemplate();
}, [navigate]); // or [] if you don't want to refetch on navigation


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
        {/* <Route path="/" element={<LandingPage />} /> */}
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/email_note" element={<EmailNote />} />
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
                <Category />
              </ProtectedRoute>
            }
          />

          <Route
            path="My-Items"
            element={
              <ProtectedRoute>
                <Items />
              </ProtectedRoute>
            }
          />

          <Route
            path="Menu-Template"
            element={
              <ProtectedRoute>
                <Template />
              </ProtectedRoute>
            }
          />

          <Route
            path="My-Orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route
            path="My-Enquiry"
            element={
              <ProtectedRoute>
                <Enquiry />
              </ProtectedRoute>
            }
          />
          <Route
            path="Domain"
            element={
              <ProtectedRoute>
                <CustomDomainMappingSettings />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path="bill" element={<PrintPage Shop={Shop} />} />
        {shopUsername && SelectedTemplate === 1 ? (
          <Route path="/:shopUsername" element={<Template3 />} />
        ) : (
          ""
        )}
        {shopUsername && SelectedTemplate === 2 ? (
          <Route path="/:shopUsername" element={<Template4 />} />
        ) : (
          ""
        )}
        {shopUsername && SelectedTemplate === 3 ? (
          <Route path="/:shopUsername" element={<Template1 />} />
        ) : (
          ""
        )}
        {shopUsername && SelectedTemplate === 4 ? (
          <Route path="/:shopUsername" element={<Template2 />} />
        ) : (
          ""
        )}
        {shopUsername && SelectedTemplate === 5 ? (
          <Route path="/:shopUsername" element={<Template7 />} />
        ) : (
          ""
        )}
        {shopUsername && SelectedTemplate === 6 ? (
          <Route path="/:shopUsername" element={<Template9 />} />
        ) : (
          ""
        )}
        {shopUsername && SelectedTemplate === 7 ? (
          <Route path="/:shopUsername" element={<Template8 />} />
        ) : (
          ""
        )}
        {shopUsername && SelectedTemplate === 8 ? (
          <Route path="/:shopUsername" element={<Template10 />} />
        ) : (
          ""
        )}
        {shopUsername && SelectedTemplate === 9 ? (
          <Route path="/:shopUsername" element={<Template11 />} />
        ) : (
          ""
        )}
        {shopUsername && SelectedTemplate === 10 ? (
          <Route path="/:shopUsername" element={<Template12 />} />
        ) : (
          ""
        )}

        {shopUsername && SelectedTemplate === 11 ? (
          <Route path="/:shopUsername" element={<Template13 />}>
         
          </Route>
        ) : (
          ""
        )}
   <Route path="/:shopUsername/:id/:productName" element={<SingleProduct/>}/>
        {shopUsername && SelectedTemplate === 12 ? (
          <Route path="/:shopUsername" element={<Inquiry_Template />} />
        ) : (
          ""
        )}
        {/* <Route path="/arun-grocery-shop" element={<Template6/>} /> */}
      </Routes>
    </>
  );
};

export default App;
