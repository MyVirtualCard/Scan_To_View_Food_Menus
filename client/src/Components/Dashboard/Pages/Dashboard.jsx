import React, { useState } from "react";
import "./styles/Dashboard.scss";
import hand from "../../../assets/emojii/hand.png";
import shopIcon from "../../../assets/emojii/food_stal.png";
import categoryIcon from "../../../assets/emojii/category.png";
import item from "../../../assets/emojii/item.png";
import money from "../../../assets/emojii/money.png";
import OverviewChart from "./OverviewChart";
import { useContext } from "react";
import { AppContext } from "../../../../Context/Global_Context";
import { useEffect } from "react";
const Dashboard = () => {
  let { shop, setShop, category,items } = useContext(AppContext);
  let [TotalShop, setTotalShop] = useState(0);
  let [TotalCategory, setTotalCategory] = useState(0);
  let [TotalItems, setTotalItems] = useState(0);

  useEffect(() => {
    setTotalShop(shop?.length);
    setTotalCategory(category?.length);
    setTotalItems(items?.length)
  }, []);

  return (
    <>
      <div className="dashboard_page_container">
        <div className="user_welcome_note">
          <h4>
            Hi , <span>Kodiyarasu</span>{" "}
          </h4>
          <img src={hand} alt="hand" />
        </div>
        <div className="detail_box_container">
          <div className="box">
            <div className="icon">
              <img src={shopIcon} alt="shop" />
            </div>
            <div className="title">
              <p>Total Store</p>
            </div>
            <div className="count">
              {TotalShop <= 9 ? <p>0{TotalShop}</p> : <p>{TotalShop}</p>}
            </div>
          </div>
          <div className="box">
            <div className="icon">
              <img src={categoryIcon} alt="shop" />
            </div>
            <div className="title">
              <p>Total Categories</p>
            </div>
            <div className="count">
              {TotalCategory <= 9 ? (
                <p>0{TotalCategory}</p>
              ) : (
                <p>{TotalCategory}</p>
              )}
            </div>
          </div>
          <div className="box">
            <div className="icon">
              <img src={item} alt="shop" />
            </div>
            <div className="title">
              <p>Total Products/Items</p>
            </div>
            <div className="count">
              {TotalItems <= 9 ? <p>0{TotalItems}</p> : <p>{TotalItems}</p>}
            </div>
          </div>
          <div className="box">
            <div className="icon">
              <img src={money} alt="shop" />
            </div>
            <div className="title">
              <p>Current Plan</p>
            </div>
            <div className="count">
              <p className="plan">No Plan</p>
            </div>
          </div>
        </div>
        <div className="overview_container">
          <OverviewChart
            TotalShop={TotalShop}
            TotalCategory={TotalCategory}
            TotalItems={TotalItems}
          />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
