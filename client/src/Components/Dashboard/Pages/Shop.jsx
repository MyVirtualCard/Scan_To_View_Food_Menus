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
import Lottie from "lottie-react";
import shopAnime from "../../../assets/Lottie_Animation/shop.json";
import { useLocation } from "react-router-dom";
import PlanComponent from "./Plan";
const Shop_Content = () => {
  let location=useLocation();
  let {
    backendUrl,
    shop,
    setShop,
    loading,
    setLoading,
    category,
    items,
    CurrentShopData,
    setCurrentShopData,
    setReload,
    plan,
    setPlan
  } = useContext(AppContext);
  let [OpenForm, setOpenForm] = useState(false);
  let [FullDescription, setFullDescription] = useState(null);
  let [EditFormToggle, setEditToggle] = useState(false);
  let [DeletePopupToggle, setDeletePopupToggle] = useState(false);
  let [DeleteShopId, setDeleteShopId] = useState(null);

  //Edit States:
  const [ShopEditFormToggle, setShopEditFormToggle] = useState(false);
  const [SingleShopId, setSingleShopId] = useState(null);
  const [selectedShopId, setSelectedShopId] = useState(null);

let HandleShopDetailFetch = async (ShopId) => {
  setEditToggle(true);

  // 🚫 Stop early if ShopId is invalid
  if (!ShopId || ShopId === "null" || ShopId === "undefined") {
    console.warn("❌ No valid ShopId, skipping fetch");
    return;
  }

  try {
    const res = await axios.get(`${backendUrl}/api/shop/${ShopId}`);

    if (res.data?.success) {
      setCurrentShopData(res.data?.data[0]);
    }
  } catch (error) {
    console.error("❌ Fetch shop failed:", error.message);
  }
};

  let HandleShopDelete = async () => {
    const toastId = toast.loading("Deleting...");
    try {
      const res = await axios.delete(`${backendUrl}/api/shop/${DeleteShopId}`, {
          headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json'
  },
        withCredentials: true,
      });
      setReload((prev) => !prev); // 🔁 trigger re-fetch
      setShop([]);
      setOpenForm(false);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete shop");
    } finally {
      toast.dismiss(toastId);
      setDeletePopupToggle(false); // ✅ close popup
    }
  };

  const [hasActivePlan, setHasActivePlan] = useState(false);

  useEffect(() => {
    // Fetch user plan status
    axios.get("/api/auth/plan-status").then((res) => {
      const { isActive } = res.data;
      setHasActivePlan(isActive);
      setLoading(false);
    });
    HandleShopDetailFetch();
  }, []);
  // 🔹 Extract fetchSubs into a reusable function
  const fetchSubs = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/subscription/check`, {
        withCredentials: true,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setHasActivePlan(data?.hasActivePlan);
      setPlan(data || []);
    } catch (err) {
      console.error("❌ Failed to fetch subscription:", err);
    }
  };

  useEffect(() => {
    fetchSubs();
  }, [plan,location.pathname]);
  if (loading) return <p>Loading...</p>;

  return (
    <>
      {hasActivePlan ? (
        <>
          {/*If No Shop Found Display Add Shop Note */}
          {!OpenForm && shop?.length <= 0 && (
            <div className="shop_container">
              <div className="icon">
                <Lottie
                  animationData={shopAnime}
                  background="transparent"
                  speed="1"
                  style={
                    window.innerWidth > 776
                      ? { width: "25%" }
                      : { width: "50%" }
                  }
                  loop
                  autoplay
                ></Lottie>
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
          {/* //Shop Create Form And Edit Form */}
          {OpenForm || ShopEditFormToggle ? (
            <>
              <div className="addshop_container">
                <AddShopForm
                  setOpenForm={setOpenForm}
                  OpenForm={OpenForm}
                  ShopEditFormToggle={ShopEditFormToggle}
                  setShopEditFormToggle={setShopEditFormToggle}
                  SingleShopId={SingleShopId}
                  setSingleShopId={setSingleShopId}
                  selectedShopId={selectedShopId}
                />
              </div>
            </>
          ) : (
            ""
          )}

          {/* Created Shop Detail Box page */}
          {shop?.length > 0 && (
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
                          <div
                            className="logo"
                            style={{ backgroundColor: data?.themeColor }}
                          >
                            {data.logo?.url == null ? (
                              <img
                                src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                                alt="logo"
                              />
                            ) : (
                              <img src={data.logo?.url} alt="logo"></img>
                            )}
                          </div>
                          <div className="content">
                            <div className="shop_name">
                              <p>{data?.shopName}</p>
                            </div>
                            <div className="category">
                              <small>
                                {data?.type === "Both" &&
                                  "Both Vegetarian & Non-Vegetarian Hotel"}
                                {data?.type}
                              </small>
                            </div>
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
                                Categories{" "}
                                <BiSolidCategoryAlt className="icon" />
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
                                <p>
                                  {category?.length < 10
                                    ? "0" + category?.length
                                    : category?.length}
                                </p>
                              </div>
                              <div className=" count">
                                <p>
                                  {items?.length < 10
                                    ? "0" + items?.length
                                    : items?.length}
                                </p>
                              </div>
                              <div className=" count">
                                <p>Active</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="actions">
                          <div className="delete">
                            <button
                              onClick={() => {
                                setDeletePopupToggle(true),
                                  setDeleteShopId(data._id);
                              }}
                            >
                              Delete
                            </button>
                          </div>
                          <div className="edit">
                            <button
                              onClick={() => {
                                setShopEditFormToggle(true);
                                setSingleShopId(data._id);
                                setSelectedShopId(data._id);
                              }}
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {DeletePopupToggle && (
                    <>
                      <div className="delete_popup">
                        <small>Are u sure want to Delete this Shop?</small>

                        <div className="actions">
                          <div className="cancel">
                            <button onClick={() => setDeletePopupToggle(false)}>
                              Cancel
                            </button>
                          </div>
                          <div className="delete">
                            <button onClick={() => HandleShopDelete()}>
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <>
        <div className="plan_container">
  <PlanComponent hasActivePlan={hasActivePlan} setHasActivePlan={setHasActivePlan}/>
        </div>
        
        </>
      )}
    </>
  );
};

export default Shop_Content;
