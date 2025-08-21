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
  
  } = useContext(AppContext);

  let navigate=useNavigate();
  let location=useLocation();

  let[sideMenuclose,setsideMenuclose]=useState(false)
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
        {  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json'
  }, withCredentials: true }
      );

      if (isMounted) {
        setCategory(categoryRes?.data?.data);
      }

      // Step 3: Fetch Items
      const itemRes = await axios.get(
        `${backendUrl}/api/item/${shopData.shopUsername}`,
        {  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json'
  }, withCredentials: true }
      );

      if (isMounted) {
        setItems(itemRes?.data?.data);
      }

      // Step 4: Fetch Orders
      const orderRes = await axios.get(
        `${backendUrl}/api/orders/allOrderShop/${shopData.shopUsername}`,
        {  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json'
  }, withCredentials: true }
      );

      if (isMounted) {
        setOrders(orderRes?.data?.data);
      }

       // Step 4: Fetch Enquiries
      const enquiryRes = await axios.get(
        `${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`,
        {  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json'
  }, withCredentials: true }
      );

      if (isMounted) {
        setEnquiries(enquiryRes?.data?.data);
      }

    } catch (error) {
      console.log(error.response?.data?.message || "Failed to fetch data");
    } finally {
      if (isMounted) setLoading(false);
    }
  };

  fetchData();

  return () => {
    isMounted = false;
  };
}, [location.pathname]); // You can also add `token` or `reload` here if needed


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
