import React, { useState, useEffect } from "react";
import "./styles/Shop.scss";
import { FcShop } from "react-icons/fc";
import { FaPlus, FaSquarePhone, FaUserCheck } from "react-icons/fa6";
import AddShopForm from "./Forms/AddShopForm";
import { useContext } from "react";
import toast from "react-hot-toast";
import { AppContext } from "../../../../Context/Global_Context";
import axios from "axios";
import { MdDescription } from "react-icons/md";
import { MdReadMore } from "react-icons/md";
import { IoIosCloseCircle } from "react-icons/io";
import { FaMapLocationDot } from "react-icons/fa6";
import { CiPhone } from "react-icons/ci";
import { BiSolidCategoryAlt } from "react-icons/bi";
import { BiSolidFoodMenu } from "react-icons/bi";
const Shop = () => {
  let {
    backendUrl,
    shop,
    setShop,
    loading,
    setLoading,
    CurrentShopData,
    setCurrentShopData,
  } = useContext(AppContext);
  let [OpenForm, setOpenForm] = useState(false);
  let [FullDescription, setFullDescription] = useState(null);
  let [EditFormToggle, setEditToggle] = useState(false);
  let [ShopId, setShopId] = useState();

  if (loading) return <p>Loading your shop...</p>;

  let HandleShopDetailFetch = async (ShopId) => {
    setEditToggle(true);
    try {
      await axios
        .get(`${backendUrl}/api/shop/${ShopId}`, {
          withCredentials: true, // Needed for cookie-based auth
        })
        .then((res) => {
          if (res.data?.success) {
            setCurrentShopData(res.data?.data[0]);
          }
        })
        .catch((error) => {
          console.log(error.message);
        });
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <>
      {!OpenForm && shop?.length <= 0 && (
        <div className="shop_container">
          <div className="icon">
            <FcShop />
          </div>
          <div className="note">
            <p>
              Your business journey starts here! 🚀 Ready to add your first
              shop?
            </p>
          </div>
          <div className="action">
            <button onClick={() => setOpenForm(true)}>
              <FaPlus className="icon" /> Add Shop
            </button>
          </div>
        </div>
      )}

      {shop?.length > 0 && 
           <div
            className={`shop_detail_container ${
              FullDescription != null ? "shadowback" : ""
            }`}
          >
            {FullDescription != null && (
              <div className="full_description_container_box">
                <div className="header">
                  <div className="title">
                    <h4>Shop Description</h4>
                  </div>
                  <div
                    className="close"
                    onClick={() => {
                      setFullDescription(null);
                    }}
                  >
                    <IoIosCloseCircle />
                  </div>
                </div>
                <div className="description">
                  <p>{FullDescription}</p>
                </div>
              </div>
            )}

            {FullDescription === null && (
              <div className="shop_title">
                <h3>Your Shops</h3>
              </div>
            )}

            {FullDescription === null && (
              <div className="all_shops">
                {shop.map((data, index) => {
                  return (
                    <div className="shop_box" key={index}>
                      <div
                        className="banner"
                        style={{ backgroundColor: data?.themeColor }}
                      >
                        <div className="logo">
                          {data.logo == null ? (
                            <img
                              src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                              alt="logo"
                            />
                          ) : (
                            <img src={data.logo} alt="logo"></img>
                          )}
                        </div>
                        <div className="shop_name">
                          <p>{data?.shopName}</p>
                        </div>
                        <div className="category">
                          <small>
                            {data?.type === "Both"
                              ? "Both Vegetarian & Non-Vegetarian Hotel"
                              : data?.type + "Hotel"}
                          </small>
                        </div>
                      </div>
                      <div className="shop_details">
                        <div className="row_1">
                          <div
                            className="title"
                            style={{ color: data?.themeColor }}
                          >
                            <div className="first">
                              Description <MdDescription className="icon" />
                            </div>
                            <div
                              className="second"
                              onClick={() =>
                                setFullDescription(data?.description)
                              }
                            >
                              <small>Read More</small>
                              <MdReadMore className="icon" />
                            </div>
                          </div>
                          <div className="content">
                            <div className="first_data desc">
                              <p>{data?.description.slice(0, 107)}</p>
                            </div>
                          </div>
                        </div>
                        <div className="row_2">
                          <div
                            className="title"
                            style={{ color: data?.themeColor }}
                          >
                            <div className="first">
                              Location <FaMapLocationDot className="icon" />
                            </div>
                            <div className="second">
                              <small>Contact</small>
                              <CiPhone className="icon" />
                            </div>
                          </div>
                          <div className="content">
                            <div className="first_data">
                              <p>{data?.addressLine1},</p>
                              <p>
                                {data?.state},{data?.state},<br />
                                {data?.country},{data?.pincode}
                              </p>
                            </div>
                            <div className="second_data">
                              <small>{data?.phone}</small>
                            </div>
                          </div>
                        </div>
                        <div className="row_3">
                          <div
                            className="items_title"
                            style={{ color: data?.themeColor }}
                          >
                            <div className="first">
                              Categories <BiSolidCategoryAlt className="icon" />
                            </div>
                            <div className="second">
                              Items
                              <BiSolidFoodMenu className="icon" />
                            </div>
                            <div className="third">
                              Status
                              <FaUserCheck className="icon" />
                            </div>
                          </div>
                          <div className="items_detail">
                            <div className="count">
                              <p>0</p>
                            </div>
                            <div className=" count">
                              <p>0</p>
                            </div>
                            <div className=" count">
                              <p>Active</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="actions">
                        <div className="delete">
                          <button>Delete</button>
                        </div>
                        <div className="edit">
                          <button
                            onClick={() => {
                              HandleShopDetailFetch(data._id);
                              setOpenForm(true);
                            }}
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
      }

      {OpenForm && (
        <div className="addshop_container">
          <AddShopForm setOpenForm={setOpenForm} />
        </div>
      )}
    </>
  );
};

export default Shop;
