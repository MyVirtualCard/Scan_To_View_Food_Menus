import React, { useContext, useState, useEffect } from "react";
import "./styles/Items.scss";
import Lottie from "lottie-react";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import categoryIcon from "../../../assets/emojii/category.png";
import { FaShop } from "react-icons/fa6";
import { AppContext } from "../../../../Context/Global_Context";
import { IoMdAdd } from "react-icons/io";
import toast from "react-hot-toast";
import axios from "axios";
const Items = () => {
  let { category, shop, setCategory,items } = useContext(AppContext);

  const [selectedCategory, setSelectedCategory] = useState(null);
  useEffect(() => {
    const fetchCategories = async () => {
      setSelectedCategory(category[0])
    };
    fetchCategories();
  }, [category.shopId]);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category); // category = { _id, name, etc. }
  };

  return (
    <>
      <div className="items_container">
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
                            {data.logo == null ? (
                              <img
                                src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                                alt="logo"
                              />
                            ) : (
                              <img src={data.logo} alt="logo"></img>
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
            {category?.length > 0 ? (
              <>
                <div className="category_title">
                  <h4>Your Categories</h4>
                </div>

                <div className="view_category_list">
                  {category.map((data, index) => {
                    return (
                      <div
                        key={data._id}
                        onClick={() => handleCategoryClick(data)}
                        className={`category ${
                          selectedCategory?._id === data._id ? "active" : ""
                        }`}
                      >
                        <div className="title">
                          <h3>{data?.categoryName}</h3>
                        </div>
                      </div>
                    );
                  })}
                </div>

                  <div className="category_content">
                              <div className="header_session">
                                <div className="left">
                                  <h3>Menu Item Usage</h3>
                
                                  <small>{items?.length} of 10 Items used</small>
                                </div>
                                <div className="right">
                                  <button >
                                    <IoMdAdd className="icon" /> Add Item
                                  </button>
                                </div>
                              </div>
                
                              {items?.length > 0 ? (
                                <>
                                  <div className="category_list">
                                    {category.map((data, index) => {
                                      return (
                                        <div className="category" key={index}>
                                          <div className="title">
                                            <h3>{data?.categoryName}</h3>
                                          </div>
                                          <div className="days_title">
                                            <small>Available Days :</small>
                                          </div>
                                          <div className="days_session">
                                            {data?.availableDays?.map((data, index) => {
                                              return (
                                                <div className="days" key={index}>
                                                  <p>{data}</p>
                                                </div>
                                              );
                                            })}
                                          </div>
                                          <div className="time_row">
                                            <div className="start_time">
                                              <div className="time_title">
                                                <h5>Start Time</h5>
                                              </div>
                                              <div className="time">
                                                <p>{data?.startTime}</p>
                                              </div>
                                            </div>
                                            <div className="end_time">
                                              <div className="time_title">
                                                <h5>End Time</h5>
                                              </div>
                                                <div className="time">
                                                <p>{data?.endTime}</p>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="items_row">
                
                                            <h2>Menu Items - <span>0</span></h2>
                
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div className="no_category_note">
                                    <small>
                                      Nothing to see... yet. Add your first Item!
                                    </small>
                                  </div>
                                </>
                              )}
                            </div>
              </>
            ) : (
        ''
            )}
          </>
        )}
      </div>
    </>
  );
};

export default Items;
