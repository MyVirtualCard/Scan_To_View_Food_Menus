import React, { useEffect, useState } from "react";
import "./Client_Dashboard.scss";
import SideNav from "./Sidenav/SideNav";
import Content from "./Content/Content";
import { Outlet,useNavigate,useLocation } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../../../Context/Global_Context";
import toast from "react-hot-toast";
import axios from "axios";
const Dashboard = () => {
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
      orders,setOrders,
      setEnquiries,
      plan,
      setPlan
  
  } = useContext(AppContext);

  let navigate=useNavigate();
  let location=useLocation();

  let[sideMenuclose,setsideMenuclose]=useState(false)
useEffect(() => {
  let isMounted = true;
  const controller = new AbortController(); // for request cancellation

  const fetchData = async () => {
    try {
      // Step 1: Fetch Shop (needed for shopUsername)
      const shopResponse = await axios.get(`${backendUrl}/api/shop`, {
        withCredentials: true,
        signal: controller.signal,
      });

      const shopData = shopResponse?.data?.data?.[0];
      if (!shopData) throw new Error("Shop data not found");

      if (isMounted) {
        setShop(shopResponse.data.data);
        setReload(false); // reset reload once data is fetched
      }

      // Step 2: Fetch all dependent data in parallel
      const [categoryRes, itemRes, orderRes, enquiryRes, planRes] = await Promise.all([
        axios.get(`${backendUrl}/api/category/${shopData.shopUsername}`, {
          withCredentials: true,
          signal: controller.signal,
        }),
        axios.get(`${backendUrl}/api/item/${shopData.shopUsername}`, {
          withCredentials: true,
          signal: controller.signal,
        }),
        axios.get(`${backendUrl}/api/orders/allOrderShop/${shopData.shopUsername}`, {
          withCredentials: true,
          signal: controller.signal,
        }),
        axios.get(`${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`, {
          withCredentials: true,
          signal: controller.signal,
        }),
        axios.get(`${backendUrl}/api/subscription/check`, {
          withCredentials: true,
          signal: controller.signal,
        }),
      ]);

      if (isMounted) {
        setCategory(categoryRes.data?.data);
        setItems(itemRes.data?.data);
        setOrders(orderRes.data?.data);
        setEnquiries(enquiryRes.data?.data);
        setPlan(planRes.data);
      }
    } catch (error) {
      if (!axios.isCancel(error)) {
        console.error(error.response?.data?.message || "Failed to fetch data");
      }
    } finally {
      if (isMounted) setLoading(false);
    }
  };

  fetchData();

  return () => {
    isMounted = false;
    controller.abort(); // cancel ongoing requests
  };
}, [location.pathname, reload]); // 👈 refetch when pathname changes OR reload is true



  return (
    <>
      <div className="dashboard_container">
        <div className={`left_sidenav ${sideMenuclose ? 'close' : ''}`}>
          <SideNav user={user} sideMenuclose={sideMenuclose} setsideMenuclose={setsideMenuclose}/>
        </div>
        <div className={`right_content ${sideMenuclose ? 'expandContent' : ''}`}>
          <Content user={user} sideMenuclose={sideMenuclose} setsideMenuclose={setsideMenuclose}/>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
