import React from "react";
import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { motion, AnimatePresence } from "framer-motion";
import { Layers } from "lucide-react";

const CategoryList = ({
  category,
  shop,
  setSeletedCategory,
  setDeleteCategoryId,
  setCategoryEditFormToggle,
  setSingleCategoryId,
  DeleteCategoryId,
  HandleCategoryDelete,
}) => {
  const isHotelType =
    shop[0]?.type === "Pure Veg Hotels" ||
    shop[0]?.type === "Non-Veg Specials" ||
    shop[0]?.type === "Both";

  console.log(category);
  return (
    <>
      {category?.length > 0 ? (
        <>
          {/* TABLE VIEW - Large Devices */}
          <div className="hidden md:block overflow-x-auto overflow-y-hidden w-full rounded-lg mt-6 shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead
                className=" bg-gradient-to-r
 from-[#c5f7d5]
 to-[#D7F8DF]

 text-gray-700 "
              >
                <tr>
                  <th className="px-2 py-3 text-center text-sm">S.No</th>
                  <th className="px-4 py-3 text-center text-sm">Image</th>
                  <th className="px-4 py-3 text-left text-sm">Category Name</th>
                  <th className="px-4 py-3 text-left text-sm">Description</th>
                  <th className="px-4 py-3 text-left text-sm">Slug</th>
                  {isHotelType && (
                    <>
                      <th className="px-4 py-3 text-center text-sm">Days</th>
                      <th className="px-4 py-3 text-center text-sm">Time</th>
                    </>
                  )}
                  <th className="px-4 py-3 text-center text-sm">Actions</th>
                </tr>
              </thead>

              <tbody className="bg-gray-100 divide-y divide-dashed divide-gray-300 border-b border-gray-300 ">
                <AnimatePresence>
                  {category.map((data, index) => {
                    return (
                      <motion.tr
                        key={data._id}
                        className="text-sm text-gray-700 bg-[#f1f1f186]  hover:bg-[#cecece86]"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <td className="px-2 py-3 text-center">{index + 1}</td>

                        {/* Image */}
                        <td className="px-2 py-3 text-center relative">
                          {data.ImageType === "Upload_Image" && (
                            <img
                              src={
                                data?.image?.url ||
                                "https://via.placeholder.com/100"
                              }
                              alt="Category"
                              className="w-auto h-20 object-cover rounded-md mx-auto  hover:scale-102 cursor-pointer"
                              onClick={() => {
                                setSeletedCategory(data);
                                setCategoryEditFormToggle(true);
                                setSingleCategoryId(data._id);
                              }}
                            />
                          )}
                          {data.ImageType === "Paste_Image_Address" && (
                            <img
                              src={
                                data?.ImageAddress ||
                                "https://via.placeholder.com/100"
                              }
                              alt="Category"
                              className="w-auto h-20 object-cover rounded-md mx-auto  hover:scale-102 cursor-pointer"
                              onClick={() => {
                                setSeletedCategory(data);
                                setCategoryEditFormToggle(true);
                                setSingleCategoryId(data._id);
                              }}
                            />
                          )}
                          {data.parentCategory != null &&
                            data.parentCategory !== "" && (
                              <span className="px-2 py-0.5 text-[0.6rem] rounded-full bg-gray-200 text-blue-700 font-medium absolute bottom-1 right-1">
                                Sub-Cat
                              </span>
                            )}
                        </td>

                        <td className="px-4 py-3 font-semibold text-gray-800">
                          {data.categoryName}
                        </td>

                        <td className="px-4 py-3 text-gray-600">
                          {data?.description?.length > 90
                            ? data.description.slice(0, 90) + "..."
                            : data?.description || "No description"}
                        </td>
                        <td className="px-4 py-3 text-blue-600">
                          {data?.slug?.length > 50
                            ? data.slug.slice(0, 50) + "..."
                            : data?.slug || "No Slug"}
                        </td>

                        {isHotelType && (
                          <>
                            <td className="px-4 py-3 text-center">
                              <div className="flex flex-wrap justify-center gap-1">
                                {data?.availableDays?.length > 0
                                  ? data.availableDays.map((day, i) => (
                                      <span
                                        key={i}
                                        className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full"
                                      >
                                        {day}
                                      </span>
                                    ))
                                  : "-"}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-center text-xs text-gray-600">
                              Start: {data?.startTime || "--"} <br /> End:{" "}
                              {data?.endTime || "--"}
                            </td>
                          </>
                        )}

                        {/* Actions */}
                        <td className="px-2 py-3 text-center">
                          <div className="flex justify-center items-center gap-4">
                            <button
                              className="text-red-600 hover:text-red-800 flex items-center gap-1"
                              onClick={() => {
                                setSeletedCategory(data);
                                setDeleteCategoryId(data._id);
                              }}
                            >
                              <MdDeleteOutline /> Delete
                            </button>
                            <button
                              className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1"
                              onClick={() => {
                                setSeletedCategory(data);
                                setCategoryEditFormToggle(true);
                                setSingleCategoryId(data._id);
                              }}
                            >
                              <CiEdit /> Edit
                            </button>
                          </div>
                          {/* Delete Confirmation */}
                          {DeleteCategoryId === data._id && (
                            <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded absolute right-10">
                              <p className="text-xs text-gray-700 mb-2">
                                Are you sure you want to delete this category?
                              </p>
                              <div className="flex gap-2 justify-center">
                                <button
                                  className="px-3 py-1 text-xs bg-gray-200 rounded hover:bg-gray-300"
                                  onClick={() => setDeleteCategoryId(null)}
                                >
                                  Cancel
                                </button>
                                <button
                                  className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-800"
                                  onClick={() => {
                                    HandleCategoryDelete(data._id);
                                    setDeleteCategoryId(null);
                                  }}
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          )}
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* CARD VIEW - Mobile Devices */}
          <div className="block md:hidden space-y-4 mt-6 mb-10">
            <AnimatePresence>
              {category.map((data, index) => (
                <motion.div
                  key={data._id}
                  className="bg-white rounded-sm border border-gray-300 p-4 relative overflow-hidden"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  {/* Serial Number Tag */}
                  <span className="absolute top-0 left-0 bg-gray-800 text-white text-xs px-2 py-0.5 rounded-sm shadow z-1">
                    #{index + 1}
                  </span>

                  {/* Header Section */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 relative">
                      <img
                        src={
                          data.ImageType === "Upload_Image" && data?.image?.url
                            ? data.image.url
                            : data.ImageType === "Paste_Image_Address" &&
                                data?.ImageAddress
                              ? data.ImageAddress
                              : data.ImageType === "Icon_Link" && data?.IconLink
                                ? data.IconLink
                                : "https://via.placeholder.com/120"
                        }
                        alt={data.categoryName}
                        className="w-20 h-auto rounded-lg object-cover border border-gray-300 hover:scale-102 cursor-pointer"
                        onClick={() => {
                          setSeletedCategory(data);
                          setCategoryEditFormToggle(true);
                          setSingleCategoryId(data._id);
                        }}
                      />
                      {data.parentCategory != null &&
                        data.parentCategory !== "" && (
                          <span className="px-2 py-0.5 text-[0.6rem] rounded-full bg-gray-200 text-blue-700 font-medium absolute -bottom-2 right-1">
                            Sub-Cat
                          </span>
                        )}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 text-base leading-tight">
                        {data.categoryName}
                      </h3>
                      <p className="text-xs text-blue-600 mt-1 break-all">
                        <small className="text-gray-700">Slug : </small>{" "}
                        {data.slug}
                      </p>
                      <p className="text-xs text-gray-600 mt-1 break-all">
                        <small className="text-green-800">KeyWords : </small>{" "}
                        {data.metaKeywords}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mt-3 leading-snug">
                    {data?.description?.length > 80
                      ? data.description.slice(0, 80) + "..."
                      : data?.description || "No description"}
                  </p>

                  {/* Days & Time (if Hotel type) */}
                  {isHotelType && (
                    <div className="mt-3 grid grid-cols-2 gap-y-1 text-xs text-gray-700">
                      <div>
                        <strong>Days:</strong>{" "}
                        {data.availableDays?.length > 0
                          ? data.availableDays.join(", ")
                          : "-"}
                      </div>
                      <div className="text-right">
                        <strong>Time:</strong> {data.startTime || "--"} -{" "}
                        {data.endTime || "--"}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex justify-end gap-8 mt-4 relative">
                    {DeleteCategoryId != data._id && (
                      <>
                        <button
                          className="text-red-600 hover:text-red-800 flex items-center gap-1 text-sm"
                          onClick={() => {
                            setSeletedCategory(data);
                            setDeleteCategoryId(data._id);
                          }}
                        >
                          <MdDeleteOutline /> Delete
                        </button>
                        <button
                          className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1 text-sm"
                          onClick={() => {
                            setSeletedCategory(data);
                            setCategoryEditFormToggle(true);
                            setSingleCategoryId(data._id);
                          }}
                        >
                          <CiEdit /> Edit
                        </button>
                      </>
                    )}

                    {/* Delete Confirmation */}
                    {DeleteCategoryId === data._id && (
                      <div className="relative  right-0 bg-red-50 border border-red-200 rounded-md p-1 shadow-md w-48 z-10">
                        <p className="text-xs text-gray-700 mb-2 text-center">
                          Are you sure you want to delete?
                        </p>
                        <div className="flex gap-2 justify-center">
                          <button
                            className="px-2 py-1 text-xs bg-gray-200 rounded hover:bg-gray-300"
                            onClick={() => setDeleteCategoryId(null)}
                          >
                            Cancel
                          </button>
                          <button
                            className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                            onClick={() => {
                              HandleCategoryDelete(data._id);
                              setDeleteCategoryId(null);
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </>
      ) : (
       <>
       <motion.div
  initial={{
    opacity: 0,
    scale: 0.9,
    y: 30,
  }}
  animate={{
    opacity: 1,
    scale: 1,
    y: 0,
  }}
  transition={{
    duration: 0.4,
    ease: "easeOut",
  }}
  className="
    mb-4

    flex
    flex-col
    items-center
    justify-center

    bg-white

    border
    border-gray-100

    rounded-3xl

    shadow-[0_10px_40px_rgba(0,0,0,0.07)]

    py-0
    px-0

    text-center
  "
>


  {/* Icon */}

  <motion.div
    animate={{
      y:[0,-8,0],
    }}

    transition={{
      repeat:Infinity,
      duration:2,
    }}

    className="
      w-24
      h-24

      rounded-full

      bg-green-50

      flex
      items-center
      justify-center

      mb-5
    "
  >

    <Layers
      size={45}

      className="
        text-[#35A853]
      "
    />

  </motion.div>




  {/* Title */}

  <h3
    className="
      text-xl
      sm:text-2xl

      font-black

      text-gray-900
    "
  >

    No Categories Created

  </h3>




  {/* Description */}

  <p
    className="
      mt-2

      text-sm

      text-gray-500

      max-w-md

      leading-6
    "
  >

    Your store doesn't have any product categories yet.
    Create categories to organize your products and help customers find items easily.

  </p>





  {/* Info Tags */}

  <div
    className="
      mt-5

      flex
      flex-wrap
      justify-center

      gap-2
    "
  >

    {[
      "🥦 Grocery",
      "👕 Clothing",
      "📱 Electronics",
      "👟 Footwear",
    ].map((item)=>(

      <span
        key={item}

        className="
          bg-green-50

          border
          border-green-100

          text-green-700

          px-3
          py-1

          rounded-full

          text-xs

          font-semibold
        "
      >

        {item}

      </span>

    ))}

  </div>



</motion.div>
       </>
      )}
    </>
  );
};

export default CategoryList;
