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
import AddItemForm from "./Forms/AddItemForm";
const Items = () => {
  let { category, shop, setCategory, items, backendUrl, setItems } =
    useContext(AppContext);
  const [ItemFormToggle, setItemFormToggle] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedItem, setSelectedItem] = useState([]);

  //Edit States:
  const [ItemEditFormToggle, setItemEditFormToggle] = useState(false);
  const [SingleItemId, setSingleItemId] = useState(null);

  const FetchAllItems = async () => {
    const itemResponse = await axios.get(
      `${backendUrl}/api/item/${selectedCategory?.shopUsername}`, // make sure it's not shopUserName typo
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        withCredentials: true,
      }
    );
    setItems(itemResponse.data.data);
  };

  const fetchCategories = async () => {
    setSelectedCategory(category[0]);
  };
  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category); // category = { _id, name, etc. }
  };

  let fetchSpecificCategoryItems = async () => {
    const toastId = toast.loading("Fetching...");
    try {
      await axios
        .get(
          `${backendUrl}/api/item/specificItem/${selectedCategory?.categoryName}`
        )
        .then((res) => {
          toast.dismiss(toastId); // ✅ remove loading
          setSelectedItem(res?.data?.data);
        })
        .catch((error) => {
          toast.dismiss(toastId); // ✅ remove loading
          // toast.error(error.message);
        });
    } catch (error) {
      toast.dismiss(toastId); // ✅ remove loading
      toast.error(error.message);
    }
  };
  useEffect(() => {
    // FetchAllItems();
    fetchSpecificCategoryItems();
  }, [selectedCategory]);

  //Delete Specific Item

  const HandleDelete = async (categoryName, itemId) => {
    const toastId = toast.loading("Deleting...");
    await axios
      .delete(`${backendUrl}/api/item/delete/${categoryName}/${itemId}`)
      .then((res) => {
        toast.dismiss(toastId);
        toast.success(res.data.message);
        setTimeout(() => {
          setSelectedCategory(res.data.data);
        }, 1000);
      })
      .catch((error) => {
        toast.dismiss(toastId);
        toast.error(error.message);
      });
  };
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(
        backendUrl+"/api/item/bulk-upload",   // ✅ Your backend route
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },{ withCredentials: true,}
      );
      alert(res.data.message);
      window.location.reload(); // Refresh list after upload
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    }
  };

  const handleDownloadTemplate = (type) => {
    if (type === "csv") {
      window.location.href = "/templates/product_bulk_template.csv";
    } else {
      window.location.href = "/templates/product_bulk_template.xlsx";
    }
  };
  return (
    <>
      <div className="items_container">
        {ItemFormToggle || ItemEditFormToggle ? (
          <>
            <div className="item_form_container">
              <AddItemForm
                ItemFormToggle={ItemFormToggle}
                setItemFormToggle={setItemFormToggle}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                setSelectedItem={setSelectedItem}
                ItemEditFormToggle={ItemEditFormToggle}
                setItemEditFormToggle={setItemEditFormToggle}
                SingleItemId={SingleItemId}
                setSingleItemId={setSingleItemId}
              />
            </div>
          </>
        ) : (
          <>
            {category.length <= 0 && shop.length <= 0 ? (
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
                          <div
                            className="shop_detail"
                            key={index}
                            id="active-shop"
                          >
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

                    {items?.length > 0 && (
                      <div className="preview_link">
                        <p>Preview :</p>
                        <a
                          href={`${import.meta.env.VITE_APP_FRONTEND_API_URL}/${
                            selectedCategory?.shopUsername
                          }`}
                          target="_blank"
                        >
                          {import.meta.env.VITE_APP_FRONTEND_API_URL}/
                          {selectedCategory?.shopUsername}
                        </a>
                      </div>
                    )}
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
                      {/* <div
                    className={`category ${
                      selectedCategory[0]?.shopUsername === shop[0]?.shopUsername ? "active" : ""
                    }`}
                    onClick={() =>
                      {handleCategoryClick(shop[0]?.shopUsername),FetchAllItems(shop[0]?.shopUsername)}
                    }
                  >
                    <div className="title">
                      <h3>All</h3>
                    </div>
                  </div> */}

                      {category.map((data, index) => {
                        return (
                          <div
                            key={index}
                            onClick={() => handleCategoryClick(data)}
                            className={`category ${
                              selectedCategory?._id === data._id ? "active" : ""
                            }`}
                          >
                            <div className="image">
                              {/* {data?.image?.url ? (
                            <img
                              src={data?.image?.url}
                              alt="image"
                              className="w-auto h-100"
                            />
                          ) : (
                            ""
                          )} */}
                              {data.ImageType === "Upload_Image" && (
                                <>
                                  {data?.image?.url ? (
                                    <img
                                      src={data?.image?.url}
                                      alt="image"
                                      className="w-auto h-100"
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
                                      className="w-auto h-100"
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
                                      className="icon"
                                    />
                                  ) : (
                                    ""
                                  )}
                                </>
                              )}
                            </div>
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
                          <h3>Shop Products</h3>

                          <small>
                            Total Products -{" "}
                            {items?.length < 10 && items.length > 0
                              ? "0" + items?.length
                              : items?.length}
                          </small>
                        </div>
                        <div className="right">
                          <button onClick={() => setItemFormToggle(true)}>
                            <IoMdAdd className="icon" /> Add Product
                          </button>
                              {/* New Import Products */}
      <label className="bg-green-500 flex gap-1.5 place-content-center justify-center place-items-center text-white px-4 py-2 rounded-md shadow cursor-pointer">
      <IoMdAdd className="icon" />   Import Products
        <input
          type="file"
          accept=".csv,.xlsx"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {file && (
        <button
          onClick={handleUpload}
          className="bg-purple-500 text-white px-4 py-2 rounded-lg shadow"
        >
          Upload
        </button>
      )}

                        </div>
                      </div>

                      {items?.length > 0 ? (
                        <>
                          <div className="overflow-x-auto w-full">
                            <table className="min-w-full divide-y divide-gray-200 my-3 rounded-lg overflow-hidden">
                              <thead className="bg-gray-800 text-white">
                                <tr>
                                  <th className="w-[50px] px-2 py-3 text-left text-sm font-semibold">
                                    S.No
                                  </th>
                                  <th className="px-4 py-3 text-center text-sm font-semibold">
                                    Image
                                  </th>
                                  <th className="px-4 py-3 text-center text-sm font-semibold">
                                    Name
                                  </th>
                                  {shop[0]?.type == "Pure Veg Hotels" ||
                                  shop[0].type == "Non-Veg Specials" ||
                                  shop[0].type == "Both" ? (
                                    ""
                                  ) : (
                                    <th className="px-4 py-3 text-center text-sm font-semibold">
                                      Qty
                                    </th>
                                  )}

                                  <th className="px-4 py-3 text-center text-sm font-semibold">
                                    Price
                                  </th>
                                  <th className="px-4 py-3 text-center text-sm font-semibold">
                                    Offer-Price
                                  </th>
                                  <th className="px-4 py-3 text-center text-sm font-semibold">
                                    Actions
                                  </th>
                                </tr>
                              </thead>

                              <tbody className="bg-gray-200 divide-y divide-gray-200">
                                {selectedItem.length > 0 ? (
                                  <>
                                    {selectedItem?.map((data, index) => (
                                      <tr
                                        key={index}
                                        className="text-sm text-gray-700 border-white"
                                      >
                                        <td className="px-2 py-3 text-center">
                                          {index + 1}
                                        </td>
                                        <td className="px-2 py-3 text-center">
                                          {/* <img
                                        src={
                                          data.image?.url ||
                                          "https://cdn.pixabay.com/photo/2015/10/01/21/57/wallpaper-967837_640.jpg"
                                        }
                                        alt="Item"
                                        className="w-auto h-16 object-cover rounded mx-auto"
                                      /> */}
                                          {data.ImageType ===
                                            "Upload_Image" && (
                                            <>
                                              {data?.image?.url ? (
                                                <img
                                                  src={data?.image?.url}
                                                  alt="image"
                                                  className="w-auto h-16 object-cover rounded mx-auto"
                                                />
                                              ) : (
                                                ""
                                              )}
                                            </>
                                          )}
                                          {data.ImageType ===
                                            "Paste_Image_Address" && (
                                            <>
                                              {data?.ImageAddress.length > 0 ? (
                                                <img
                                                  src={data?.ImageAddress}
                                                  alt="image"
                                                  className="w-auto h-16 object-cover rounded mx-auto"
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
                                                  className=" icon w-auto h-16 object-cover rounded mx-auto"
                                                />
                                              ) : (
                                                ""
                                              )}
                                            </>
                                          )}
                                        </td>
                                        <td className="px-2 py-3 text-center">
                                          {data.itemName}
                                        </td>
                                        {shop[0]?.type == "Pure Veg Hotels" ||
                                        shop[0].type == "Non-Veg Specials" ||
                                        shop[0].type == "Both" ? (
                                          " "
                                        ) : (
                                          <td className="px-2 py-3 text-center">
                                          {data.packOf} x {data.qty}{data.unit}
                                          </td>
                                        )}

                                        <td className="px-2 py-3 text-center">
                                          ₹{data.price}
                                        </td>
                                        <td className="px-2 py-3 text-center">
                                          {data.offerPrice
                                            ? `₹${data.offerPrice}`
                                            : "-"}
                                        </td>
                                        <td className="px-2 py-3 text-center">
                                          <div className="flex justify-center items-center gap-6">
                                            <button
                                              className="text-red-600 hover:text-red-800 flex items-center gap-1"
                                              onClick={() =>
                                                HandleDelete(
                                                  data.categoryName,
                                                  data._id
                                                )
                                              }
                                            >
                                              <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="w-4 h-4"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                              >
                                                <path
                                                  strokeLinecap="round"
                                                  strokeLinejoin="round"
                                                  strokeWidth={2}
                                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-3h4m-4 0a1 1 0 00-1 1v1h6V5a1 1 0 00-1-1m-4 0h4"
                                                />
                                              </svg>
                                              Delete
                                            </button>
                                            <button
                                              className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1"
                                              onClick={() => {
                                                setItemEditFormToggle(true),
                                                  setSingleItemId(data._id);
                                              }}
                                            >
                                              <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="w-4 h-4"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                              >
                                                <path
                                                  strokeLinecap="round"
                                                  strokeLinejoin="round"
                                                  strokeWidth={2}
                                                  d="M15.232 5.232l3.536 3.536M9 11l3.536 3.536M3 21h6l12-12-6-6L3 21z"
                                                />
                                              </svg>
                                              Edit
                                            </button>
                                          </div>
                                        </td>
                                      </tr>
                                    ))}
                                  </>
                                ) : (
                                  <>
                                    <tr>
                                      <td
                                        colSpan={6}
                                        className="px-4 py-3 text-center text-red-500"
                                      >
                                        <small className="text-1xl">
                                          Nothing to see... yet. Add your Item!
                                        </small>
                                      </td>
                                    </tr>
                                  </>
                                )}
                              </tbody>
                            </table>
                          </div>
                        </>
                      ) : (
                        <>
                          <table className="min-w-full divide-y divide-gray-200 my-3 rounded-lg overflow-hidden">
                            <thead className="bg-gray-800 text-white rounded-2xl">
                              <tr>
                                <th className="w-[40px] px-2 py-3 text-left text-sm font-semibold">
                                  S.No
                                </th>
                                <th className="px-4 py-3 text-left text-sm font-semibold">
                                  Image
                                </th>
                                <th className="px-4 py-3 text-left text-sm font-semibold">
                                  Name
                                </th>
                                <th className="px-4 py-3 text-left text-sm font-semibold">
                                  Price
                                </th>
                                <th className="px-4 py-3 text-left text-sm font-semibold">
                                  Offer-Price
                                </th>
                                <th className="px-4 py-3 text-center text-sm font-semibold">
                                  Actions
                                </th>
                              </tr>
                            </thead>

                            <tbody className="bg-gray-200 divide-y divide-gray-200">
                              <tr>
                                <td
                                  colSpan={6}
                                  className="px-4 py-3 text-center text-red-500"
                                >
                                  <small className="text-1xl">
                                    Nothing to see... yet. Add your first Item!
                                  </small>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </>
                      )}
                    </div>
                  </>
                ) : (
                  ""
                )}
              </>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default Items;
