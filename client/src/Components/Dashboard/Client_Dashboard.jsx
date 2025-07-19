import React, { useEffect, useState } from "react";
import "./Client_Dashboard.scss";
import SideNav from "./Sidenav/SideNav";
import Content from "./Content/Content";
import { Outlet,useNavigate } from "react-router-dom";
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
      orders,setOrders
  } = useContext(AppContext);

  let navigate=useNavigate()

  // const fetchMyShop = async () => {
  //   try {
  //     const response = await axios.get(`${backendUrl}/api/shop`, {
  //       withCredentials: true, // Needed for cookie-based auth
  //     });
  //     setShop(response.data.data);
  //   } catch (error) {
  //     // toast.error(error.response?.data?.message || "Failed to load shop");
  //     console.log(error.response?.data?.message)
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchMyShop();
  // }, [reload]);

useEffect(() => {
  let isMounted = true;

  const fetchData = async () => {
    try {
      // Fetch shop first
      const shopResponse = await axios.get(`${backendUrl}/api/shop`, {
        withCredentials: true,
      });

      const shopData = shopResponse?.data.data[0];
      if (isMounted) {
        setShop(shopResponse?.data.data);
        setReload(false);
      }

      // Then fetch category using shopUsername
      const categoryResponse = await axios.get(
        `${backendUrl}/api/category/${shopData?.shopUsername}`, // make sure it's not shopUserName typo
        {
          withCredentials: true,
        }
      );
    

      if (isMounted) {
        setCategory(categoryResponse?.data?.data);
      }
        // Then fetch category using shopUsername
      const itemResponse = await axios.get(
        `${backendUrl}/api/item/${shopData?.shopUsername}`, // make sure it's not shopUserName typo
        {
          withCredentials: true,
        }
      );
    

      if (isMounted) {
        setItems(itemResponse?.data?.data);
      }

             // Then fetch category using shopUsername
      const orderResponse = await axios.get(
      `${backendUrl}/api/orders/allOrderShop/${shop[0]?.shopUsername}`, {
          withCredentials: true,
        }
    );
    

      if (isMounted) {
        setOrders(orderResponse?.data?.data);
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
}, [navigate]); // or any other dependency like token

  return (
    <>
      <div className="dashboard_container">
        <div className="left_sidenav">
          <SideNav user={user} />
        </div>
        <div className="right_content">
          <Content user={user} />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
