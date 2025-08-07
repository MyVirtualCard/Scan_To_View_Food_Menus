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
import { useNavigate } from "react-router-dom";
const Category = () => {
  let navigate=useNavigate();
  let { backendUrl, shop, category, setReload, setShop, setCategory,setEnquiries,setLoading,setItems,setOrders } =
    useContext(AppContext);
  let [CategoryFormToggle, setCategoryFormToggle] = useState(false);
  let [SelectedShop, setSelectedShop] = useState();
  let [DeletePopupToggle, setDeletePopupToggle] = useState(false);
  let [DeleteCategoryId, setDeleteCategoryId] = useState(null);
  let [SeletedCategory, setSeletedCategory] = useState();
  //Edit States:
  const [CategoryEditFormToggle, setCategoryEditFormToggle] = useState(false);
  const [SingleCategoryId, setSingleCategoryId] = useState(null);

  let FetchCategory=async()=>{
    await axios.get(`${backendUrl}/api/category/${shop[0]?.shopUsername}`).then((res)=>{
      setCategory(res.data.data)
    }).catch((error)=>{
      console.log(error)
    })
  };


  useEffect(() => {
    FetchCategory();
    setSelectedShop(shop[0]);
  }, [category]);

  let HandleCategoryDelete = async () => {
    const toastId = toast.loading("Deleting...");
    try {
      const res = await axios.delete(
        `${backendUrl}/api/category/${SeletedCategory?.categoryName}/${DeleteCategoryId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      setReload((prev) => !prev); // 🔁 trigger re-fetch
      setCategoryFormToggle(false);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete shop");
    } finally {
      toast.dismiss(toastId);
      setDeletePopupToggle(false); // ✅ close popup
    }
  };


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

        {CategoryFormToggle || CategoryEditFormToggle ? (
          <>
            <div className="category_fullWidth_container">
              <AddCategoryForm
                setCategoryFormToggle={setCategoryFormToggle}
                CategoryFormToggle={CategoryFormToggle}
                SelectedShop={SelectedShop}
                SeletedCategory={SeletedCategory}
                setSeletedCategory={setSeletedCategory}
                CategoryEditFormToggle={CategoryEditFormToggle}
                setCategoryEditFormToggle={setCategoryEditFormToggle}
                SingleCategoryId={SingleCategoryId}
                setSingleCategoryId={setSingleCategoryId}
                shop={shop}
              />
            </div>
          </>
        ) : (
          <>
            {shop?.length > 0 ? (
              <>
                <div className="category_shop_detail_container">
                  <div className="title">
                    <h4>Created Shops</h4>
                  </div>
                  {shop?.map((data, index) => {
                    return (
                      <div
                        className={`shop_detail`}
                        key={index}
                        id="active-shop"
                        onClick={() => setSelectedShop(data)}
                      >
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

                      <small>
                        Total Usage :{" "}
                        {category?.length < 10 && category?.length > 0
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
                        {category.map((data, index) => {
                          return (
                            <div className="category" key={index}>
                              <div className="head flex items-center justify-between">
                                <div className="cat_image">
                                  {data.ImageType === "Upload_Image" && (
                                    <>
                                      {data?.image?.url ? (
                                        <img
                                          src={data?.image?.url}
                                          alt="image"
                                        />
                                      ) : (
                                        ""
                                      )}
                                    </>
                                  )}
                                  {data.ImageType === "Paste_Image_Address" && (
                                    <>
                                      {data?.ImageAddress.length > 0 ? (
                                        <img
                                          src={data?.ImageAddress}
                                          alt="image"
                                        />
                                      ) : (
                                        ""
                                      )}
                                    </>
                                  )}
                                  {data.ImageType === "Icon_Link" && (
                                    <>
                                      {data?.IconLink.length > 0 ? (
                                        <img
                                          src={data?.IconLink}
                                          alt="icon"
                                          className="icon "
                                        />
                                      ) : (
                                        ""
                                      )}
                                    </>
                                  )}
                                </div>
                                {/* Title & Days */}
                                <div className="title">
                                  <h3>{data?.categoryName}</h3>
                                </div>
                              </div>
                              <div className="description">
                                <h5>Description</h5>

                                <p>{data?.description || ''}</p>
                              </div>

                              {shop[0]?.type == "Pure Veg Hotels" ||
                              shop[0].type == "Non-Veg Specials" ||
                              shop[0].type == "Both" ? (
                                <>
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
                                </>
                              ) : (
                                ""
                              )}

                              {/* Actions */}
                              <div className="action_row">
                                <div className="delete">
                                  <button
                                    onClick={() => {
                                      setSeletedCategory(data),
                                        setDeleteCategoryId(data._id);
                                    }}
                                  >
                                    Delete
                                  </button>
                                </div>
                                <div className="edit">
                                  <button
                                    onClick={() => {
                                      setSeletedCategory(data);
                                      setCategoryEditFormToggle(true),
                                        setSingleCategoryId(data._id);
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
                                    Are you sure you want to delete this
                                    category?
                                  </small>
                                  <div className="actions">
                                    <div className="cancel">
                                      <button
                                        onClick={() =>
                                          setDeleteCategoryId(null)
                                        }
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
          </>
        )}
      </div>
    </>
  );
};

export default Category;
