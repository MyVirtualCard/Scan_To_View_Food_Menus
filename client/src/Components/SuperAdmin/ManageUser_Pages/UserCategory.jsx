import React, { useContext, useEffect, useState } from "react";
import "./styles/UserCategory.scss";
import Lottie from "lottie-react";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import shopIcon from "../../../assets/emojii/shop.png";
import { AppContext } from "../../../../Context/Global_Context";
import { IoMdAdd } from "react-icons/io";
import toast from "react-hot-toast";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { Line, Circle } from "rc-progress";
import { ProgressBar } from "react-step-progress-bar";
import "react-step-progress-bar/styles.css";
const UserCategory = ({ shop, category }) => {
  console.log(category);

  //Edit States:
  const CategoryUsage = () => {
    const percent =
      category.limit > 0 ? (category.usage / category.limit) * 100 : 0;

    // 🎨 Dynamic colors
    let color = "linear-gradient(to right, #22c55e, #16a34a)"; // green
    if (percent >= 70 && percent < 90) {
      color = "linear-gradient(to right, #facc15, #eab308)"; // yellow
    } else if (percent >= 90) {
      color = "linear-gradient(to right, #ef4444, #dc2626)"; // red
    }

    return (
      <div className="w-full max-w-md mx-start mt-4">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-gray-700">
            Categories Usage
          </span>
          <span className="text-sm font-semibold text-gray-600">
            {category?.usage}/{category?.limit}
          </span>
        </div>

        <ProgressBar percent={percent} filledBackground={color} height="12px" />

        <p className="text-xs text-gray-500 mt-2 text-start">
          {percent < 90
            ? "Still have room to add more categories 🚀"
            : "Limit almost reached!🔒"}
        </p>
      </div>
    );
  };
  return (
    <>
      <div className="usercategory_container">
        {shop?.length <= 0 && (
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
                  Store <img src={shopIcon} alt="" /> Not Found!
                </span>{" "}
                Please Create Your Store in My Store Section....{" "}
                <Link
                  to={"/client/My-Shop"}
                  className="text-sm text-blue-700 flex gap-1 place-items-center"
                >
                  <FaArrowLeft /> Create Store
                </Link>{" "}
              </p>
            </div>
          </div>
        )}

        {shop?.length > 0 ? (
          <>
            <div className="category_shop_detail_container">
              <div className="title">
                <h4>Created Shop</h4>
              </div>
              {shop?.map((data, index) => {
                return (
                  <div className={`shop_detail`} key={index} id="active-shop">
                    <div className="left">
                      <div className="logo1">
                        {data?.logo?.url == null ? (
                          <img
                            src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                            alt="logo"
                          />
                        ) : (
                          <img src={data?.logo?.url} alt="logo"></img>
                        )}
                      </div>
                    </div>
                    <div className="right">
                      <h5>{data?.shopName}</h5>
                      <small>
                        {data?.type === "Both" &&
                          "Both Vegetarian & Non-Vegetarian Hotel"}
                        {data?.type}
                      </small>
                      <p className="place">
                        {data?.city} , {data?.state}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="category_content">
              <div className="header_session">
                <div className="left">
                  <h3>Menu Categories</h3>
                  <CategoryUsage  />
                </div>
              </div>

              {category?.data?.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-6">
                  {category?.data?.map((data, index) => (
                    <div
                      key={index}
                      className="bg-white shadow-md hover:shadow-xl rounded-md overflow-hidden transition duration-300 border border-gray-100 shadow-gray-400"
                    >
                      {/* Image */}
                      <div className="h-30 w-30 flex items-center justify-center bg-gray-50 overflow-hidden m-auto my-1 rounded-md ">
                        <img
                          src={
                            data.ImageType === "Upload_Image" &&
                            data?.image?.url
                              ? data.image.url
                              : data.ImageType === "Paste_Image_Address" &&
                                data?.ImageAddress.length > 0
                              ? data.ImageAddress
                              : data.ImageType === "Icon_Link" &&
                                data?.IconLink.length > 0
                              ? data.IconLink
                              : "https://via.placeholder.com/150"
                          }
                          alt="Category"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="p-4">
                        {/* Title */}
                        <h3 className="text-lg font-semibold text-gray-800 truncate">
                          {data?.categoryName}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {data?.description?.slice(0, 40) || "No description"}
                        </p>

                        {/* Days & Time (Only if shop type matches) */}
                        {(shop[0]?.type === "Pure Veg Hotels" ||
                          shop[0]?.type === "Non-Veg Specials" ||
                          shop[0]?.type === "Both") && (
                          <>
                            <div className="mt-3">
                              <p className="text-xs text-gray-500">
                                Available Days:
                              </p>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {data?.availableDays?.map((day, i) => (
                                  <span
                                    key={i}
                                    className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full"
                                  >
                                    {day}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Times */}
                            <div className="flex justify-between text-sm text-gray-600 mt-3">
                              <div>
                                <span className="font-medium">Start:</span>{" "}
                                {data?.startTime || "--"}
                              </div>
                              <div>
                                <span className="font-medium">End:</span>{" "}
                                {data?.endTime || "--"}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <small className="text-gray-500">
                    Nothing to see... yet. Add your first category! 🚀
                  </small>
                </div>
              )}
            </div>
          </>
        ) : (
          ""
        )}
      </div>
    </>
  );
};

export default UserCategory;
