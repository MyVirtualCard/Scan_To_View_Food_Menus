import { useState, useEffect } from "react";
import { FaArrowDown, FaBan, FaArrowLeft } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import "./ProductList.scss";
import { BsEmojiAstonished } from "react-icons/bs";
import { IoMdHeartEmpty } from "react-icons/io";
import { IoMdHeart } from "react-icons/io";
import { NavLink } from "react-router-dom";
const ProductList = ({
  Items,
  searchQuery,
  filteredItems,
  shuffledItems,
  Categories,
  SpecificCategoryItems,
  addToCart,
  removeFromCart,
  updateQuantity,
  getItemQuantity,
  setItemPopup,
  setshowBillModal,
  handleCategoryOnClick,
  likedItems, setLikedItems,
  toggleLike,
  Shop
}) => {

 

  useEffect(() => {
    const storedLikes = JSON.parse(localStorage.getItem("likedItems")) || [];
    setLikedItems(storedLikes);
  }, []);

  return Items.length > 0 ? (
    <div
      className={`items9_session ${
        searchQuery.length > 0 ? "filtered_session" : ""
      }`}
      onClick={() => setshowBillModal(false)}
    >
      {searchQuery.length <= 0 ? (
        <div className="item_title">
          <h4>Choose your Product</h4>
          <FaArrowDown />
        </div>
      ) : (
        <div className="item_title result">
          <h4>Showing results for "{searchQuery}"</h4>
        </div>
      )}

      <div className="items_container w-full ">
        {searchQuery.length > 0 && filteredItems.length === 0 && (
          <div className="text-center text-gray-500 ">
            No items found matching "<strong>{searchQuery}</strong>"
          </div>
        )}

        {(searchQuery.length > 0 ? filteredItems : shuffledItems).map(
          (data,index) => (
            <div key={index}>
              {data?.showItem && (
                <div className={`item relative ${data?.outOfStock && "dullItem"}`}>
                  <div
                    className="absolute top-1 left-1 text-xl cursor-pointer z-5"
                    onClick={() => toggleLike(data._id)}
                  >
                    {likedItems.includes(data._id) ? <IoMdHeart className="fullheart"/> : <IoMdHeartEmpty className="emptyheart"/>}
                  </div>
                  <NavLink className="image" to={`/${Shop?.shopUsername}/${data._id}/${data?.itemName.replace(/\s+/g, "_")}`}>
                    {data.ImageType === "Upload_Image" && data?.image?.url && (
                      <img
                        src={data.image.url}
                        alt="uploaded"
                        className="w-auto h-100"
                      />
                    )}

                    {data.ImageType === "Paste_Image_Address" &&
                      data?.ImageAddress?.length > 0 && (
                        <img
                          src={data.ImageAddress}
                          alt="pasted"
                          className="w-auto h-100"
                        />
                      )}

                    {data.ImageType === "Icon_Link" &&
                      data?.IconLink?.length > 0 && (
                        <img src={data.IconLink} alt="icon" className="icon" />
                      )}
                  </NavLink>

                  <div className={`item_content`}>
                    <div className="title">
                      <h4>{data?.itemName.slice(0, 30)}</h4>
                                                                                         {Shop?.type == "Pure Veg Hotels" ||
                                    Shop.type == "Non-Veg Specials" ||
                                    Shop.type == "Both" ? (
                                      ""
                                    ) : (
                                      <>
                                      {data.qty > 0 ? 
                                           <div className="quantity_detail">
                                        {/* <small className="text-gray-600">{data.packOf} x {data.qty} {data.unit.slice(0,1).toUpperCase()+data.unit.slice(1,40)}</small> */}
                                          <small className="text-gray-600">{data.packOf || ''} x {data.qty || ''} {data.unit || ''}</small>
                                      </div>
                                      
                                      : ''}
                                      </>
                                 
                                    )}
                    </div>
                    <div className="detail">
                      {!data?.outOfStock && (
                        <div className={`price`}>
                          <div className="old">
                            {data?.offerPrice ? (
                              // <small className="line">
                              //   ₹ {data?.price}
                              // </small>
                              ""
                            ) : (
                              <small className="active">₹ {data?.price}</small>
                            )}
                          </div>

                          <div className="offer">
                            {data?.offerPrice ? (
                              <small className="active">
                                ₹ {data?.offerPrice}
                              </small>
                            ) : (
                              // <small className="line">--</small>
                              ""
                            )}
                          </div>
                        </div>
                      )}

                      <div
                        className={`action ${
                          data?.outOfStock ? "fullwidth" : ""
                        }`}
                      >
                        {data?.outOfStock ? (
                          <button className="outofstock">
                            Out Of Stock..{" "}
                            <BsEmojiAstonished className="icon" />
                          </button>
                        ) : getItemQuantity(data._id) === 0 ? (
                          <button
                            onClick={() => addToCart(data)}
                            className="add-button"
                          >
                            <IoCartOutline className="icon" />
                            Add
                          </button>
                        ) : (
                          <div className="qty-controls">
                            <button
                              onClick={() =>
                                getItemQuantity(data._id) > 1
                                  ? updateQuantity(
                                      data._id,
                                      getItemQuantity(data._id) - 1
                                    )
                                  : removeFromCart(data._id)
                              }
                              className="qty-btn"
                            >
                              –
                            </button>
                            <div className="qty-display">
                              {getItemQuantity(data._id)}
                            </div>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  data._id,
                                  getItemQuantity(data._id) + 1
                                )
                              }
                              className="qty-btn"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </div>
  ) : (
    ""
  );
};

export default ProductList;
