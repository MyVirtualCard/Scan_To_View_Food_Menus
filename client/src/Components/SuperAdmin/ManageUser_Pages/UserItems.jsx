import React, { useContext, useState, useEffect } from "react";
import "./styles/UserItems.scss";
import Lottie from "lottie-react";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import categoryIcon from "../../../assets/emojii/category.png";
import { AppContext } from "../../../../Context/Global_Context";
import { IoMdAdd } from "react-icons/io";
import toast from "react-hot-toast";
import axios from "axios";
import { motion } from "framer-motion";
import { Eye, EyeOff, PackageCheck, PackageX } from "lucide-react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import { ProgressBar } from "react-step-progress-bar";
import "react-step-progress-bar/styles.css";
import UserCategoryScroll from "./UserCategoryScroll";
const UserItems = ({ category, shop, items }) => {
  const [ItemFormToggle, setItemFormToggle] = useState(false);
  const [ItemEditFormToggle, setItemEditFormToggle] = useState(false);
  const [SingleItemId, setSingleItemId] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(false); // ✅ Skeleton loading state
  const [usage, setUsage] = useState(0);
  const [limit, setLimit] = useState(0);

  // 🔹 Skeleton row for table
  const SkeletonRow = () => (
    <tr className="animate-pulse bg-gray-100">
      <td className="px-2 py-3 text-center">
        <div className="h-4 w-6 bg-gray-300 rounded"></div>
      </td>
      <td className="px-2 py-3 text-center">
        <div className="h-12 w-12 bg-gray-300 rounded mx-auto"></div>
      </td>
      <td className="px-2 py-3 text-center">
        <div className="h-4 w-24 bg-gray-300 rounded mx-auto"></div>
      </td>
      <td className="px-2 py-3 text-center">
        <div className="h-4 w-16 bg-gray-300 rounded mx-auto"></div>
      </td>
      <td className="px-2 py-3 text-center">
        <div className="h-4 w-16 bg-gray-300 rounded mx-auto"></div>
      </td>
      <td className="px-2 py-3 text-center">
        <div className="h-4 w-20 bg-gray-300 rounded mx-auto"></div>
      </td>
    </tr>
  );
  const CategoryUsage = ({ usage, limit }) => {
    const percent = limit > 0 ? (usage / limit) * 100 : 0;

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
            Product Usage
          </span>
          <span className="text-sm font-semibold text-gray-700">
            {usage}/{limit}
          </span>
        </div>

        <ProgressBar percent={percent} filledBackground={color} height="12px" />

        <p className="text-xs text-gray-600 mt-2 text-start">
          {percent < 90
            ? "Still have room to add more Products 🚀"
            : "Limit almost reached!"}
        </p>
      </div>
    );
  };

  return (
    <div className="useritems_container">
      {category.length <= 0 || shop.length <= 0 ? (
        <div className="no_category_content">
          <div className="icon">
            <Lottie
              animationData={nodataAnime}
              style={
                window.innerWidth > 776 ? { width: "20%" } : { width: "50%" }
              }
              loop
              autoplay
            />
          </div>
          <div className="note">
            <p>
              <span>
                Product Category <img src={categoryIcon} alt="" /> Not Found!
              </span>{" "}
              Please Create Category in Product Categories Section....
              <Link
                to={"/client/My-Category"}
                className="text-sm text-blue-700 flex gap-1 place-items-center"
              >
                <FaArrowLeft /> Create Category
              </Link>
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* {shop?.length > 0 && (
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
          )} */}

          {category?.data?.length > 0 && (
            <>
              <div className="category_section my-0 w-full p-0">
                <h4 className="text-lg font-semibold mb-3">
                  All Categories - {category?.data?.length}
                </h4>

                {/* Responsive scrollable list on mobile, grid on desktop */}
                {/* Full-width scrollable row (single line) */}
                <UserCategoryScroll
                  category={category}
                  selectedCategory={selectedCategory}
                />
              </div>

              <div className="category_content">
                <div className="header_session">
                  <div className="left">
                    <h3>Store Products</h3>
                    <CategoryUsage limit={items?.limit} usage={items?.usage} />
                  </div>
                </div>

                <div className="overflow-x-auto w-full">
                  <table className="min-w-full divide-y divide-gray-200 my-3 rounded-lg overflow-hidden">
                    <thead className="bg-gray-700 text-white font-medium">
                      <tr>
                        <th className="px-2 py-3 text-left font-medium">
                          S.No
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Image
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Name
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Qty
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Price
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Offer Price
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Show Product
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          OutOf Stock
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-gray-200 divide-y divide-gray-200">
                      {loading ? (
                        // 🔹 Show 5 skeleton rows
                        <>
                          <SkeletonRow />
                          <SkeletonRow />
                          <SkeletonRow />
                          <SkeletonRow />
                          <SkeletonRow />
                        </>
                      ) : items?.data?.length > 0 ? (
                        items?.data?.map((data, index) => (
                          <tr key={data._id} className="text-sm text-gray-700">
                            <td className="px-2 py-3 text-center">
                              {index + 1}
                            </td>
                            <td className="px-2 py-3 text-center">
                              {data.ImageType === "Upload_Image" &&
                                data.image?.url && (
                                  <img
                                    src={data.image.url}
                                    alt="item"
                                    className="w-auto h-16 object-cover rounded mx-auto"
                                  />
                                )}
                              {data.ImageType === "Paste_Image_Address" &&
                                data.ImageAddress && (
                                  <img
                                    src={data.ImageAddress}
                                    alt="item"
                                    className="w-auto h-16 object-cover rounded mx-auto"
                                  />
                                )}
                              {data.ImageType === "Icon_Link" &&
                                data.IconLink && (
                                  <img
                                    src={data.IconLink}
                                    alt="icon"
                                    className="w-auto h-16 object-cover rounded mx-auto"
                                  />
                                )}
                            </td>
                            <td className="px-2 py-3 text-center">
                              {data.itemName}
                            </td>
                            <td className="px-2 py-3 text-center">
                              {data.qty || ""} x {data.packOf || ""}{" "}
                              {data.unit || ""}
                            </td>
                            <td className="px-2 py-3 text-center">
                              ₹{data.price}
                            </td>
                            <td className="px-2 py-3 text-center">
                              {data.offerPrice ? `₹${data.offerPrice}` : "-"}
                            </td>
                           {/* Show Item Icon */}
      <td className="text-center">
        <motion.div
          key={data.showItem}
          initial={{ scale: 0.5, rotateY: 90, opacity: 0 }}
          animate={{ scale: 1, rotateY: 0, opacity: 1 }}
          exit={{ scale: 0.5, rotateY: -90, opacity: 0 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="flex justify-center"
        >
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              boxShadow: [
                "0 0 10px rgba(34,197,94,0.6)",
                "0 0 20px rgba(34,197,94,0.9)",
                "0 0 10px rgba(34,197,94,0.6)",
              ],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut",
            }}
            className="rounded-full p-1.5"
            style={{
              background: data.showItem
                ? "linear-gradient(135deg,#22c55e,#16a34a)"
                : "linear-gradient(135deg,#ef4444,#b91c1c)",
            }}
          >
            {data.showItem ? (
              <Eye className="w-6 h-6 text-white" />
            ) : (
              <EyeOff className="w-6 h-6 text-white" />
            )}
          </motion.div>
        </motion.div>
      </td>

      {/* Out of Stock Icon */}
      <td className="text-center">
        <motion.div
          key={data.outOfStock}
          initial={{ scale: 0.5, rotateX: 90, opacity: 0 }}
          animate={{ scale: 1, rotateX: 0, opacity: 1 }}
          exit={{ scale: 0.5, rotateX: -90, opacity: 0 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="flex justify-center"
        >
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              boxShadow: [
                "0 0 10px rgba(239,68,68,0.6)",
                "0 0 20px rgba(239,68,68,0.9)",
                "0 0 10px rgba(239,68,68,0.6)",
              ],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut",
            }}
            className="rounded-full p-1.5"
            style={{
              background: data.outOfStock
                ? "linear-gradient(135deg,#ef4444,#b91c1c)"
                : "linear-gradient(135deg,#22c55e,#16a34a)",
            }}
          >
            {data.outOfStock ? (
              <PackageX className="w-6 h-6 text-white" />
            ) : (
              <PackageCheck className="w-6 h-6 text-white" />
            )}
          </motion.div>
        </motion.div>
      </td>

                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-4 py-3 text-center text-red-500"
                          >
                            No Data Found!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default UserItems;
