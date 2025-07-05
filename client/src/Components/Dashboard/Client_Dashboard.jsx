import React,{useEffect,useState} from "react";
import "./Client_Dashboard.scss";
import SideNav from "./Sidenav/SideNav";
import Content from "./Content/Content";
import { Outlet } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../../../Context/Global_Context";
import toast from "react-hot-toast";
import axios from "axios";
const Dashboard = () => {
  let{user,shop,setShop,backendUrl,loading,setLoading}=useContext(AppContext);

    const fetchMyShop = async () => {
      try {
        const response = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true, // Needed for cookie-based auth
        });
        setShop(response.data.data);
      } catch (error) {
        // toast.error(error.response?.data?.message || "Failed to load shop");
        console.log(error.response?.data?.message)
      } finally {
        setLoading(false);
      }
    };
  
    useEffect(() => {
      fetchMyShop();
    }, []);
  return (
    <>
      <div className="dashboard_container">
       
        <div className="left_sidenav">
          <SideNav user={user}/>
        </div>
        <div className="right_content">
          <Content user={user}/>
       
        </div>
      </div>
    </>
  );
};

export default Dashboard;
