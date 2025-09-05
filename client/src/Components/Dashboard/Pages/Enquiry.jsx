import React, { useContext, useState, useEffect } from "react";
import "./styles/Enquiry.scss";
import Lottie from "lottie-react";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import itemIcon from "../../../assets/emojii/item.png";
import { AppContext } from "../../../../Context/Global_Context";
import { IoMdAdd } from "react-icons/io";
import toast from "react-hot-toast";
import axios from "axios";
import AddItemForm from "./Forms/AddItemForm";
import { FcTemplate } from "react-icons/fc";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
const Enquiry = () => {
  let {
    category,
    shop,
    setCategory,
    items,
    backendUrl,
    setItems,
    cart,
    orders,
    setOrders,
    setEnquiries,
    enquiries,
        SelectedTemplate
  } = useContext(AppContext);

  return (
    <>
      <div className="enquiry_container">
        {SelectedTemplate === null || SelectedTemplate === undefined ? (
        <div className="no_category_content">
                <div className="icon">
                  <Lottie
                    animationData={nodataAnime}
                    background="transparent"
                    speed="1"
                    style={
                      window.innerWidth > 776
                        ? { width: "20%" }
                        : { width: "50%" }
                    }
                    loop
                    autoplay
                  ></Lottie>
                </div>
                <div className="note">
                  <p>
                    <span>
                      Store Theme <FcTemplate className="text-gray-800 text-2xl"/> Not
                      Selected!
                    </span>{" "}
                    Please Select Your Theme in Store Theme Section....{" "}
                    <Link
                      to={"/client/Menu-Template"}
                      className="text-sm text-blue-700 flex gap-1 place-items-center"
                    >
                      <FaArrowLeft /> Select Theme
                    </Link>{" "}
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
              <div className="history_container">
                <div className="history_title">
                  <h4>
                    Enquiry History -{" "}
                    {enquiries.length < 10 && enquiries.length > 0
                      ? "0" + enquiries.length
                      : enquiries.length}
                  </h4>
                </div>
                {enquiries.length > 0 ? (
                  <>
                    <div className="histories">
                      {enquiries.map((data, index) => {
                        return (
                          <div
                            className="history_bill_box relative"
                            style={{
                              fontFamily: '"Courier New", Courier, monospace',
                              fontSize: "12px",
                              width: "300px",
                              maxWidth: "300px",
                              padding: "10px",
                              lineHeight: "1.5",
                            }}
                            key={index}
                          >
                            <div id="print-section">
                              <div className="w-[300px]  font-mono text-[11px]  mx-auto p-2 relative">
                                {/* .image */}
                                <div
                                  className="image"
                                  style={{
                                    position: "absolute",
                                    left: "1%",
                                    top: "-2%",
                                  }}
                                >
                                  <img
                                    src={data?.logo}
                                    alt="logo"
                                    style={{
                                      width: "60px",
                                      height: "60px",
                                      borderRadius: "50%",
                                    }}
                                  />
                                </div>
                                {/* Header */}
                                <div className="text-center mb-2">
                                  <p className="font-bold text-sm text-center">
                                    {shop[0]?.shopName || ""}
                                  </p>
                                  <p>{shop[0]?.addressLine1 || ""}</p>
                                </div>

                                {/* Bill Meta Info */}
                                <div className="flex justify-between text-xs mb-1">
                                  <span className="flex  gap-0.2">
                                    ORD ID-<p>{data?.enquiryId}</p>
                                  </span>
                                </div>
                                <div className="text-right text-xs mb-2 flex justify-between text-gray-600">
                                  <span>{data?.date}</span>
                                  <span> {data?.time}</span>
                                </div>
                                {/* user info */}
                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px",
                                    marginTop: "0.5rem",
                                    width: "100%",
                                  }}
                                >
                                  <div className="left">
                                    <p>{data?.fullname || ""}</p>
                                  </div>
                                  <div className="right">
                                    <p>{data?.mobilenumber || ""}</p>
                                  </div>
                                </div>
                                <div className="location text-center">
                                  <small>
                                    {`${data?.street || ""} ,
              ${data?.state},
              ${data?.pin}`}
                                  </small>
                                </div>

                                {/* Items Table */}
                                <table className="w-full border-spacing-y-0 mt-5">
                                  <thead className="border-b border-black">
                                    <tr className="border-b border-black">
                                      <th style={{ textAlign: "left" }}>Sn</th>
                                      <th style={{ textAlign: "left" }}>
                                        Image
                                      </th>
                                      <th style={{ textAlign: "left" }}>
                                        Item
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {data?.items[0]?.length > 0 &&
                                      data?.items[0]?.map((data, index) => (
                                        <tr
                                          key={index}
                                          className={
                                            index === cart.length - 1 ? "" : ""
                                          }
                                        >
                                          <td>{index + 1}</td>
                                          <td
                                            style={{
                                              textAlign: "center",
                                              padding: "6px 4px",
                                            }}
                                          >
                                            {data.ImageType ===
                                              "Upload_Image" &&
                                              data?.image?.url && (
                                                <img
                                                  src={data.image.url}
                                                  alt="uploaded"
                                                  style={{
                                                    width: "40px",
                                                    height: "40px",
                                                    borderRadius: "5px",
                                                      boxShadow:"0px 4px 5px rgba(0,0,0,0.4)",
                                                    objectFit: "cover",
                                                    objectPosition: "center",
                                                  }}
                                                />
                                              )}

                                            {data.ImageType ===
                                              "Paste_Image_Address" &&
                                              data?.ImageAddress?.length >
                                                0 && (
                                                <img
                                                  src={data.ImageAddress}
                                                  alt="pasted"
                                                  style={{
                                                    width: "40px",
                                                    height: "40px",
                                                   borderRadius: "5px",
                                                    objectFit: "cover",
                                                      boxShadow:"0px 4px 5px rgba(0,0,0,0.4)",
                                                    objectPosition: "center",
                                                  }}
                                                />
                                              )}

                                            {data.ImageType === "Icon_Link" &&
                                              data?.IconLink?.length > 0 && (
                                                <img
                                                  src={data.IconLink}
                                                  alt="icon"
                                                  style={{
                                                    width: "40px",
                                                    height: "40px",
                                                  borderRadius: "5px",
                                                  boxShadow:"0px 4px 5px rgba(0,0,0,0.4)",
                                                    objectFit: "cover",
                                                    objectPosition: "center",
                                                  }}
                                                />
                                              )}
                                          </td>
                                          <td className="text-left">
                                            {data.itemName}
                                          </td>
                                        </tr>
                                      ))}
                                  </tbody>
                                </table>

                                {/* Summary */}
                                <div className="mt-2 border-t border-dotted border-black pt-1 space-y-[2px]">
                                  <div className="flex justify-between font-bold  border-black pt-1 mt-1">
                                    <span>Total Enquiry Items:</span>
                                    <span>{data?.items[0]?.length}</span>
                                  </div>
                                </div>

                                {/* Footer */}
                                <div className="text-center mt-2 text-[11px]">
                                  <p>Thank you for your visit!</p>
                                  <p>
                                    This software is designed by onlineshop4u.in
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="w-full flex items-center justify-start text-green-500 text-sm">
                    History Not Found!
                  </p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Enquiry;
