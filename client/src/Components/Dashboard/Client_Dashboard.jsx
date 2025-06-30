import React from "react";
import "./Client_Dashboard.scss";
import SideNav from "./Sidenav/SideNav";
import Content from "./Content/Content";
import { Outlet } from "react-router-dom";
const Dashboard = () => {
  
  return (
    <>
      <div className="dashboard_container">
       
        <div className="left_sidenav">
          <SideNav />
        </div>
        <div className="right_content">
          <Content />
       
        </div>
      </div>
    </>
  );
};

export default Dashboard;
