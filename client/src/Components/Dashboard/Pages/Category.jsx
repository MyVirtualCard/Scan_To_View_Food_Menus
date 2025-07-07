import React, { useContext } from "react";
import "./styles/Category.scss";
import Lottie from "lottie-react";
import categoryAnime from "../../../assets/Lottie_Animation/category.json";
import shopIcon from "../../../assets/emojii/shop.png";
import { AppContext } from "../../../../Context/Global_Context";
import { IoMdAdd } from "react-icons/io";
const Category = () => {
  let { shop,category } = useContext(AppContext);

  console.log(shop);
  return (
    <>
      <div className="category_container">
        {shop?.length <= 0 && (
          <div className="no_category_content">
            <div className="icon">
              <Lottie
                animationData={categoryAnime}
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

        <div className="shop_detail_container">
          <div className="title">
            <h4>Created Shops</h4>
          </div>
          {shop?.map((data, index) => {
            return (
              <div className="shop_detail" key={index} id="active-shop">
                <div className="left">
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
                     <small>
                          {data?.type === "Both"
                            ? "Both Vegetarian & Non-Vegetarian Hotel"
                            : data?.type + " " + "Hotel"}
                        </small>
                        <p className="place">{data?.city} , {data?.state}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="category_content">
          <div className="header_session">
            <div className="left">

              <h3>Category Usage</h3>

              <small>{category?.length} of 2 Categories used</small>

            </div>
            <div className="right">
              <button>
              <IoMdAdd className="icon"/>  Add Category
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Category;
