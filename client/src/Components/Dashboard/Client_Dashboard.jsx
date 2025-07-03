import React from "react";
import "./Client_Dashboard.scss";
import SideNav from "./Sidenav/SideNav";
import Content from "./Content/Content";
import { Outlet } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../../../Context/Global_Context";
const Dashboard = () => {
  let{user}=useContext(AppContext);
  console.log(user)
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
