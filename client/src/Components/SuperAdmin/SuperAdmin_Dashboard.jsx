import React, { useEffect, useState } from "react";
import "./SuperAdmin_Dashboard.scss";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../../../Context/Global_Context";
import SuperAdmin_SideNav from "./Sidenav/SuperAdmin_SideNav";
import SuperAdmin_Content from "./Content/SuperAdmin_Content";
import toast from "react-hot-toast";
import axios from "axios";

const SuperAdmin_Dashboard = () => {
  let {
    user,
    shop,
    setShop,
    backendUrl,
    loading,
    setLoading,
    reload,
    setReload,
    category,
    setCategory,
    setItems,
    items,
    orders,
    setOrders,
    setEnquiries,
    plan,
    setPlan,
  } = useContext(AppContext);

  let navigate = useNavigate();
  let location = useLocation();

  let [sideMenuclose, setsideMenuclose] = useState(false);
  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        // Step 1: Fetch Shop
        const shopResponse = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true,
        });
        const shopData = shopResponse?.data?.data[0];
        if (!shopData) throw new Error("Shop data not found");

        if (isMounted) {
          setShop(shopResponse?.data?.data);
          setReload(false);
        }

        // Step 2: Fetch Categories
        const categoryRes = await axios.get(
          `${backendUrl}/api/category/${shopData.shopUsername}`,
          { withCredentials: true }
        );

        if (isMounted) {
          setCategory(categoryRes?.data?.data);
        }

        // Step 3: Fetch Items
        const itemRes = await axios.get(
          `${backendUrl}/api/item/${shopData.shopUsername}`,
          { withCredentials: true }
        );

        if (isMounted) {
          setItems(itemRes?.data?.data);
        }

        // Step 4: Fetch Orders
        const orderRes = await axios.get(
          `${backendUrl}/api/orders/allOrderShop/${shopData.shopUsername}`,
          { withCredentials: true }
        );

        if (isMounted) {
          setOrders(orderRes?.data?.data);
        }

        // Step 4: Fetch Enquiries
        const enquiryRes = await axios.get(
          `${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`,
          { withCredentials: true }
        );

        if (isMounted) {
          setEnquiries(enquiryRes?.data?.data);
        }
        // Step 4: Fetch Plan
        const planRes = await axios.get(
          `${backendUrl}/api/subscription/check`,
          { withCredentials: true }
        );

        if (isMounted) {
          setPlan(planRes?.data);
        }
      } catch (error) {
        console.log(error.response?.data?.message || "Failed to fetch data");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    // fetchData();

    return () => {
      isMounted = false;
    };
  }, [location.pathname]); // You can also add `token` or `reload` here if needed

  // Define paths where sidebar should be hidden
  const hideSidebarPaths = ["/super-admin/manage"];

  // Check if current path starts with any hideSidebarPaths
  const hideSidebar = hideSidebarPaths.some((path) =>
    location.pathname.startsWith(path)
  );
  return (
    <>
      <div className="dashboard_container">
        {!hideSidebar && (
          <div className={`left_sidenav ${sideMenuclose ? "close" : ""}`}>
            <SuperAdmin_SideNav
              user={user}
              sideMenuclose={sideMenuclose}
              setsideMenuclose={setsideMenuclose}
            />
          </div>
        )}

        <div
          className={`right_content ${sideMenuclose ? "expandContent" : ""} ${hideSidebar ? 'fullwidth':''}`}
        >
          <SuperAdmin_Content
            user={user}
            sideMenuclose={sideMenuclose}
            setsideMenuclose={setsideMenuclose}
            hideSidebar={hideSidebar}
          />
        </div>
      </div>
    </>
  );
};

export default SuperAdmin_Dashboard;
