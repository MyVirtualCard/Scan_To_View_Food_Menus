import React, { useContext, useState, useEffect } from "react";
import "./styles/Orders.scss";
import Lottie from "lottie-react";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import categoryIcon from "../../../assets/emojii/category.png";
import { AppContext } from "../../../../Context/Global_Context";
import { IoMdAdd } from "react-icons/io";
import toast from "react-hot-toast";
import axios from "axios";
import AddItemForm from "./Forms/AddItemForm";
const Orders = () => {
  let { category, shop, setCategory, items, backendUrl, setItems } =
    useContext(AppContext);

    console.log(shop);

    let[Orders,setOrders]=useState([])

  let FetchRecentOrder = async () => {
    let res = await axios.get(
      `${backendUrl}/api/orders/allOrderShop/${shop[0]?.shopUsername}`
    );

    console.log(res.data.data)
    // setRecentOrder(res.data.data);
  };

  useEffect(() => {
    FetchRecentOrder();
  }, []);






  return (
    <>
      <div className="orders_container">
        {category.length <= 0 && shop.length <= 0 ? (
          <div className="no_category_content">
            <div className="icon">
              <Lottie
                animationData={nodataAnime}
                background="transparent"
                speed="1"
                style={
                  window.innerWidth > 776 ? { width: "20%" } : { width: "50%" }
                }
                loop
                autoplay
              ></Lottie>
            </div>
            <div className="note">
              <p>
                <span>
                  No Categories <img src={categoryIcon} alt="" /> Found!
                </span>{" "}
                Please Create Category in Menu Category Section....{" "}
              </p>
            </div>
          </div>
        ) : (
          <>
            {shop?.length > 0 ? (
              <>
                <div className="shop2_detail_container">
                  <div className="title">
                    <h4>Your Shops</h4>
                  </div>
                  {shop?.map((data, index) => {
                    return (
                      <div className="shop_detail" key={index} id="active-shop">
                        <div className="logo_left">
                          <div className="logo">
                            {data.logo?.url == null ? (
                              <img
                                src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                                alt="logo"
                              />
                            ) : (
                              <img src={data.logo?.url} alt="logo"></img>
                            )}
                          </div>
                        </div>
                        <div className="right">
                          <h5>{data?.shopName}</h5>
                        </div>
                      </div>
                    );
                  })}
                </div>

             
              </>
            ) : (
              ""
            )}

<div className="order_container">
       <div className="order_title">
                <h4>Order History</h4>
            </div>
</div>
     
        
          </>
        )}


      </div>
    </>
  );
};

export default Orders;
