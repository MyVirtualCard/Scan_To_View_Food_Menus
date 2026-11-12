import React from "react";
import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { motion, AnimatePresence } from "framer-motion";
import { Layers } from "lucide-react";
import {
  Layers3,
  CalendarDays,
  Clock3,
  Image as ImageIcon,
  MoreHorizontal,
  Pencil,
  Trash2,
  X,
  Check,
} from "lucide-react";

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
          {/* RESPONSIVE CATEGORY LIST */}
          <div className="mt-0 w-full overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
            {/* Table Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <h3 className="text-sm font-bold text-slate-800">
                  Category List
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Manage your store categories
                </p>
              </div>

              <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                {category?.length || 0} Categories
              </span>
            </div>

            {/* DESKTOP / TABLET TABLE */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[850px] border-collapse text-left border border-gray-300">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-500/80 text-[11px] font-bold uppercase tracking-wider text-white">
                    <th className="w-16 px-4 py-3 text-center">S.No</th>
                    <th className="w-24 px-3 py-3">Image</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3">Slug</th>

                    {isHotelType && (
                      <>
                        <th className="px-4 py-3">Available Days</th>
                        <th className="px-4 py-3">Time</th>
                      </>
                    )}

                    <th className="w-36 px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-300">
                  <AnimatePresence mode="popLayout">
                    {category?.map((data, index) => {
                      const imageUrl =
                        data?.ImageType === "Upload_Image"
                          ? data?.image?.url
                          : data?.ImageAddress;

                      const isSubCategory =
                        data?.parentCategory != null &&
                        data?.parentCategory !== "";

                      return (
                        <motion.tr
                          key={data._id}
                          layout
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                          className="group bg-white transition-colors hover:bg-emerald-50/40"
                        >
                          <td className="px-4 py-3 text-center text-xs font-semibold text-slate-400">
                            {index + 1}
                          </td>

                          {/* Image */}
                          <td className="px-3 py-2">
                            <button
                              type="button"
                              onClick={() => {
                                setSeletedCategory(data);
                                setCategoryEditFormToggle(true);
                                setSingleCategoryId(data._id);
                              }}
                              className="relative block"
                              aria-label={`Edit ${data.categoryName}`}
                            >
                              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-slate-300 bg-slate-50 transition group-hover:border-blue-500">
                                {imageUrl ? (
                                  <img
                                    src={imageUrl}
                                    alt={data.categoryName || "Category"}
                                    loading="lazy"
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  <ImageIcon
                                    size={18}
                                    className="text-slate-300"
                                  />
                                )}
                              </div>

                              {isSubCategory && (
                                <span className="absolute -right-2 -top-2 rounded-full border border-white bg-violet-100 px-1.5 py-0.5 text-[8px] font-bold text-violet-700">
                                  SUB
                                </span>
                              )}
                            </button>
                          </td>

                          {/* Category */}
                          <td className="max-w-[50px] px-4 py-3">
                            <p className="truncate text-sm font-bold text-slate-900">
                              {data.categoryName}
                            </p>
                            <p className="mt-0.5 text-[12px] text-slate-500">
                              {isSubCategory ? "Sub category" : "Main category"}
                            </p>
                          </td>

                          {/* Description */}
                          <td className="max-w-[180px] px-4 py-3">
                            <p
                              title={data?.description || ""}
                              className="line-clamp-2 text-sm leading-5 text-slate-500"
                            >
                              {data?.description || "No description"}
                            </p>
                          </td>

                          {/* Slug */}
                          <td className="max-w-[80px] px-4 py-3">
                            <span
                              title={data?.slug || ""}
                              className="block truncate rounded-md bg-slate-100 px-2 py-1 font-mono text-[12px] text-blue-600"
                            >
                              {data?.slug || "-"}
                            </span>
                          </td>

                          {/* Actions */}
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-2">
                              {/* Edit */}
                              <button
                                type="button"
                                onClick={() => {
                                  setSeletedCategory(data);
                                  setCategoryEditFormToggle(true);
                                  setSingleCategoryId(data._id);
                                }}
                                className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 text-xs font-semibold text-emerald-700 transition-all duration-200 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white active:scale-95"
                              >
                                <Pencil size={13} strokeWidth={2.2} />
                                Edit
                              </button>

                              {/* Delete */}
                              <button
                                type="button"
                                onClick={() => {
                                  setSeletedCategory(data);
                                  setDeleteCategoryId(data._id);
                                }}
                                className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-600 transition-all duration-200 hover:border-red-600 hover:bg-red-600 hover:text-white active:scale-95"
                              >
                                <Trash2 size={13} strokeWidth={2.2} />
                                Delete
                              </button>
                            </div>

                            {/* Delete Confirmation */}
                            <AnimatePresence>
                              {DeleteCategoryId === data._id && (
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.95, y: 6 }}
                                  animate={{ opacity: 1, scale: 1, y: 0 }}
                                  exit={{ opacity: 0, scale: 0.95, y: 6 }}
                                  transition={{ duration: 0.18 }}
                                  className="relative z-30 mx-auto mt-2 w-52 rounded-xl border border-red-100 bg-white p-3 text-left shadow-xl"
                                >
                                  <div className="flex items-center gap-2">
                                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                                      <Trash2 size={14} />
                                    </div>
                                    <p className="text-xs font-bold text-slate-800">
                                      Delete category?
                                    </p>
                                  </div>

                                  <p className="mt-2 text-[10px] leading-4 text-slate-500">
                                    Are you sure you want to delete{" "}
                                    <span className="font-bold text-slate-700">
                                      {data.categoryName}
                                    </span>
                                    ?
                                  </p>

                                  <div className="mt-3 flex gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setDeleteCategoryId(null)}
                                      className="flex-1 rounded-lg border border-slate-200 bg-white py-2 text-[10px] font-bold text-slate-600 transition hover:bg-slate-50"
                                    >
                                      Cancel
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => {
                                        HandleCategoryDelete(data._id);
                                        setDeleteCategoryId(null);
                                      }}
                                      className="flex-1 rounded-lg bg-red-600 py-2 text-[10px] font-bold text-white transition hover:bg-red-700 active:scale-95"
                                    >
                                      Confirm
                                    </button>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* MOBILE CATEGORY CARDS */}
            <div className="grid grid-cols-1 gap-3 bg-slate-50/60 p-3 md:hidden">
              <AnimatePresence mode="popLayout">
                {category?.map((data, index) => {
                  const imageUrl =
                    data?.ImageType === "Upload_Image"
                      ? data?.image?.url
                      : data?.ImageAddress;

                  const isSubCategory =
                    data?.parentCategory != null && data?.parentCategory !== "";

                  return (
                    <motion.div
                      key={data._id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
                    >
                      <div className="flex items-start gap-3">
                        {/* Image */}
                        <button
                          type="button"
                          onClick={() => {
                            setSeletedCategory(data);
                            setCategoryEditFormToggle(true);
                            setSingleCategoryId(data._id);
                          }}
                          className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                        >
                          {imageUrl ? (
                            <img
                              src={imageUrl}
                              alt={data.categoryName || "Category"}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <ImageIcon
                              className="m-auto text-slate-300"
                              size={20}
                            />
                          )}
                        </button>

                        {/* Details */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="truncate text-sm font-bold text-slate-800">
                                {data.categoryName}
                              </p>

                              <p className="mt-1 text-[10px] text-slate-400">
                                #{index + 1} ·{" "}
                                {isSubCategory
                                  ? "Sub category"
                                  : "Main category"}
                              </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setSeletedCategory(data);
                                  setCategoryEditFormToggle(true);
                                  setSingleCategoryId(data._id);
                                }}
                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700"
                              >
                                <Pencil size={14} />
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setSeletedCategory(data);
                                  setDeleteCategoryId(data._id);
                                }}
                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>

                          <p className="mt-2 line-clamp-2 break-words text-xs leading-4 text-slate-500">
                            {data?.description || "No description available"}
                          </p>
                        </div>
                      </div>

                      {/* Slug */}
                      <div className="mt-3 flex min-w-0 items-center gap-2 border-t border-slate-100 pt-2">
                        <span className="shrink-0 text-[10px] font-semibold text-slate-400">
                          SLUG
                        </span>
                        <span className="min-w-0 truncate font-mono text-[10px] text-slate-600">
                          {data?.slug || "-"}
                        </span>
                      </div>

                      {/* Hotel details */}
                      {isHotelType && (
                        <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
                          <div className="flex items-center gap-2 text-[11px] text-slate-600">
                            <CalendarDays
                              size={13}
                              className="shrink-0 text-emerald-600"
                            />
                            <div className="flex flex-wrap gap-1">
                              {data?.availableDays?.length > 0
                                ? data.availableDays.map((day, i) => (
                                    <span
                                      key={`${day}-${i}`}
                                      className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-700"
                                    >
                                      {day}
                                    </span>
                                  ))
                                : "-"}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-[11px] text-slate-600">
                            <Clock3 size={13} className="text-emerald-600" />
                            <span>
                              {data?.startTime || "--"} –{" "}
                              {data?.endTime || "--"}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Mobile Delete Confirmation */}
                      <AnimatePresence>
                        {DeleteCategoryId === data._id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 rounded-lg border border-red-100 bg-red-50 p-3">
                              <p className="text-xs font-bold text-red-700">
                                Delete this category?
                              </p>
                              <p className="mt-1 text-[10px] text-red-600">
                                This action cannot be undone.
                              </p>

                              <div className="mt-2 flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => setDeleteCategoryId(null)}
                                  className="flex-1 rounded-lg bg-white py-2 text-xs font-semibold text-slate-600"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    HandleCategoryDelete(data._id);
                                    setDeleteCategoryId(null);
                                  }}
                                  className="flex-1 rounded-lg bg-red-600 py-2 text-xs font-semibold text-white"
                                >
                                  Confirm Delete
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Empty State */}
            {(!category || category.length === 0) && (
              <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <Layers3 size={22} />
                </div>
                <p className="mt-3 text-sm font-bold text-slate-700">
                  No categories found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Create your first category to get started.
                </p>
              </div>
            )}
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
                y: [0, -8, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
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
              Your store doesn't have any product categories yet. Create
              categories to organize your products and help customers find items
              easily.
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
              ].map((item) => (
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
