import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MdDescription,
  MdReadMore,
} from "react-icons/md";
import { FaMapLocationDot } from "react-icons/fa6";
import { CiPhone, CiEdit } from "react-icons/ci";
import { IoIosCloseCircle } from "react-icons/io";
import { BiSolidTrash } from "react-icons/bi";

const ShopDetails = ({
  shop,
  category,
  items,
  FullDescription,
  setFullDescription,
  setDeletePopupToggle,
  setDeleteShopId,
  setShopEditFormToggle,
  setSingleShopId,
  setSelectedShopId,
  DeletePopupToggle,
  HandleShopDelete,
}) => {
  return (
    <div className="p-6">
      {shop?.length > 0 && (
        <div className="relative">
          {/* Full description popup */}
          <AnimatePresence>
            {FullDescription && (
              <motion.div
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="bg-white rounded-2xl shadow-lg max-w-xl w-full p-6"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex justify-between items-center border-b pb-3">
                    <h4 className="text-xl font-semibold text-gray-800">
                      Shop Description
                    </h4>
                    <button
                      className="text-gray-500 hover:text-red-500 text-2xl"
                      onClick={() => setFullDescription(null)}
                    >
                      <IoIosCloseCircle />
                    </button>
                  </div>
                  <div className="mt-4 text-gray-700 leading-relaxed">
                    <p>{FullDescription}</p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Title */}
          {!FullDescription && (
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Your Shops
            </h3>
          )}

          {/* Shop cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shop.map((data, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl border border-gray-100 shadow hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Banner / Header */}
                <div
                  className="flex items-center p-5"
                  style={{ backgroundColor: data?.themeColor }}
                >
                  <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center overflow-hidden shadow">
                    {data.logo?.url ? (
                      <img
                        src={data.logo?.url}
                        alt="logo"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                        alt="logo"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="ml-4">
                    <p className="text-white text-lg font-bold">
                      {data?.shopName}
                    </p>
                    <small className="text-white/80">
                      {data?.type === "Both"
                        ? "Veg & Non-Veg Hotel"
                        : data?.type}
                    </small>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex flex-col gap-4 flex-grow">
                  {/* Description */}
                  <div>
                    <div className="flex justify-between items-center text-gray-700 font-medium">
                      <span className="flex items-center gap-2">
                        <MdDescription /> Description
                      </span>
                      <button
                        className="text-sm text-blue-600 flex items-center gap-1 hover:underline"
                        onClick={() => setFullDescription(data?.description)}
                      >
                        Read More <MdReadMore />
                      </button>
                    </div>
                    <p className="mt-2 text-gray-600 text-sm line-clamp-2">
                      {data?.description}
                    </p>
                  </div>

                  {/* Location & Contact */}
                  <div>
                    <div className="flex justify-between items-center text-gray-700 font-medium">
                      <span className="flex items-center gap-2">
                        <FaMapLocationDot /> Location
                      </span>
                      <span className="flex items-center gap-2 text-gray-600 text-sm">
                        <CiPhone /> {data?.phone}
                      </span>
                    </div>
                    <p className="mt-2 text-gray-600 text-sm leading-snug">
                      {data?.addressLine1}, {data?.state}, {data?.country} -{" "}
                      {data?.pincode}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="font-bold text-lg text-gray-800">
                        {category?.length < 10
                          ? "0" + category?.length
                          : category?.length}
                      </p>
                      <small className="text-gray-500">Categories</small>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="font-bold text-lg text-gray-800">
                        {items?.length < 10
                          ? "0" + items?.length
                          : items?.length}
                      </p>
                      <small className="text-gray-500">Items</small>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="font-bold text-green-600">Active</p>
                      <small className="text-gray-500">Status</small>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center p-4 border-t border-gray-200 bg-gray-50">
                  <button
                    onClick={() => {
                      setDeletePopupToggle(true);
                      setDeleteShopId(data._id);
                    }}
                    className="flex items-center gap-2 px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-600 hover:text-white transition"
                  >
                    <BiSolidTrash />
                    Delete
                  </button>
                  <button
                    onClick={() => {
                      setShopEditFormToggle(true);
                      setSingleShopId(data._id);
                      setSelectedShopId(data._id);
                    }}
                    className="flex items-center gap-2 px-4 py-2 text-white rounded-lg shadow"
                    style={{ backgroundColor: data?.themeColor }}
                  >
                    <CiEdit />
                    Edit
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <AnimatePresence>
        {DeletePopupToggle && (
          <motion.div
            className="absolute top-50 left-50 inset-0 bg-black/40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-xl shadow-lg p-6 max-w-sm w-full text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-gray-700 mb-4">
                Are you sure you want to delete this shop?
              </p>
              <div className="flex justify-center gap-4">
                <button
                  className="px-4 py-2 rounded-lg border border-gray-400 text-gray-600 hover:bg-gray-100"
                  onClick={() => setDeletePopupToggle(false)}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                  onClick={() => HandleShopDelete()}
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ShopDetails;
