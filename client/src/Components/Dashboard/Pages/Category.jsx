import React, { useContext, useEffect, useState } from "react";
import "./styles/Category.scss";
import Lottie from "lottie-react";
import categoryAnime from "../../../assets/Lottie_Animation/category.json";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import shopIcon from "../../../assets/emojii/shop.png";
import { AppContext } from "../../../../Context/Global_Context";
import { IoMdAdd } from "react-icons/io";
import toast from "react-hot-toast";
import axios from "axios";
import AddCategoryForm from "./Forms/AddCategoryForm";
const Category = () => {
  let { backendUrl, shop, category, setReload, setShop, setCategory } =
    useContext(AppContext);
  let [CategoryFormToggle, setCategoryFormToggle] = useState(false);

  let [SelectedShop, setSelectedShop] = useState();
  let [DeletePopupToggle, setDeletePopupToggle] = useState(false);
  let [DeleteCategoryId, setDeleteCategoryId] = useState(null);
  let[SeletedCategory,setSeletedCategory]=useState()
  useEffect(() => {
    setSelectedShop(shop[0]);
  }, []);



  let HandleCategoryDelete = async () => {
    const toastId = toast.loading("Deleting...");
    try {
      const res = await axios.delete(
        `${backendUrl}/api/category/${SeletedCategory?.categoryName}/${DeleteCategoryId}`,
        {
          withCredentials: true,
        }
      );
      setReload((prev) => !prev); // 🔁 trigger re-fetch
      setShop([]);
      setCategoryFormToggle(false);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete shop");
    } finally {
      toast.dismiss(toastId);
      setDeletePopupToggle(false); // ✅ close popup
    }
  };

  console.log(SeletedCategory)
  return (
    <>
      <div className="category_container">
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
                  No Shop <img src={shopIcon} alt="" /> Found!
                </span>{" "}
                Please Create Your Shop in My Shop Section....{" "}
              </p>
            </div>
          </div>
        )}

        {CategoryFormToggle ? (
          <>
            <div className="category_form_container">
              <AddCategoryForm
                setCategoryFormToggle={setCategoryFormToggle}
                SelectedShop={SelectedShop}
              />
            </div>
          </>
        ) : (
          ""
        )}

        {shop?.length > 0 ? (
          <>
            <div className="category_shop_detail_container">
              <div className="title">
                <h4>Created Shops</h4>
              </div>
              {shop?.map((data, index) => {
                return (
                  <div
                    className="shop_detail"
                    key={index}
                    id="active-shop"
                    onClick={() => setSelectedShop(data)}
                  >
                    <div className="left">
                      <div className="logo1">
                        {data?.logo == null ? (
                          <img
                            src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                            alt="logo"
                          />
                        ) : (
                          <img src={data?.logo} alt="logo"></img>
                        )}
                      </div>
                    </div>
                    <div className="right">
                      <h5>{data?.shopName}</h5>
                      <small>
                        {data?.type === "Both"
                          ? "Both Vegetarian & Non-Vegetarian Hotel"
                          : data?.type + " " + "Hotel"}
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

                  <small>
                    Total Usage :{" "}
                    {category?.length < 10
                      ? "0" + category?.length
                      : category?.length}
                  </small>
                </div>
                <div className="right">
                  <button onClick={() => setCategoryFormToggle(true)}>
                    <IoMdAdd className="icon" /> Add Category
                  </button>
                </div>
              </div>

              {category?.length > 0 ? (
                <>
                  <div className="category_list">
                    {/* {category.map((data, index) => {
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
                          <div className="action_row">
                            <div className="delete">
                              <button
                                onClick={() => {
                                  setDeletePopupToggle(true),
                                    setDeleteCategoryId(data._id);
                                }}
                              >
                                Delete
                              </button>
                            </div>
                            <div className="edit">
                              <button
                                onClick={() => {
                                  // HandleShopDetailFetch(data._id);
                                  // setCategoryFormToggle(true);
                                }}
                              >
                                Edit
                              </button>
                            </div>
                          </div>
                              {DeletePopupToggle ?(
                      <>
                        <div className="delete_popup">
                          <small>Are u sure want to Delete this Category?</small>

                          <div className="actions">
                            <div className="cancel">
                              <button
                                onClick={() => setDeletePopupToggle(false)}
                              >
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
                    ) : ''}
                        </div>
                      );
                    })} */}
                    {category.map((data, index) => {
                      return (
                        <div className="category" key={data._id}>
                          {/* Title & Days */}
                          <div className="title">
                            <h3>{data?.categoryName}</h3>
                          </div>
                          <div className="days_title">
                            <small>Available Days :</small>
                          </div>
                          <div className="days_session">
                            {data?.availableDays?.map((day, i) => (
                              <div className="days" key={i}>
                                <p>{day}</p>
                              </div>
                            ))}
                          </div>

                          {/* Time Section */}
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

                          {/* Actions */}
                          <div className="action_row">
                            <div className="delete">
                              <button
                                onClick={() => {setSeletedCategory(data),setDeleteCategoryId(data._id)}}
                              >
                                Delete
                              </button>
                            </div>
                            <div className="edit">
                              <button
                                onClick={() => {
                                  // HandleShopDetailFetch(data._id);
                                  // setCategoryFormToggle(true);
                                }}
                              >
                                Edit
                              </button>
                            </div>
                          </div>

                          {/* Conditional Delete Popup Only For This Category */}
                          {DeleteCategoryId === data._id && (
                            <div className="delete_popup">
                              <small>
                                Are you sure you want to delete this category?
                              </small>
                              <div className="actions">
                                <div className="cancel">
                                  <button
                                    onClick={() => setDeleteCategoryId(null)}
                                  >
                                    Cancel
                                  </button>
                                </div>
                                <div className="delete">
                                  <button
                                    onClick={() => {
                                      HandleCategoryDelete(data._id);
                                      setDeleteCategoryId(null);
                                    }}
                                  >
                                    Delete
                                  </button>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <>
                  <div className="no_category_note">
                    <small>
                      Nothing to see... yet. Add your first category!
                    </small>
                  </div>
                </>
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

export default Category;
