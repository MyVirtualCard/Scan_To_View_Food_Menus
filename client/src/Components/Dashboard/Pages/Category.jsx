import React, { useContext, useEffect, useRef, useState } from "react";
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
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { Line, Circle } from "rc-progress";
import { ProgressBar } from "react-step-progress-bar";
import "react-step-progress-bar/styles.css";
import ClientLoader from "../PageLoader/ClientLoader";
import { motion } from "framer-motion";
import { Usage } from "./Usage";
import { AnimatePresence } from "framer-motion";
import { MdClose, MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import {
  ArrowRight,
  ChevronDown,
  FileJson,
  FileSpreadsheet,
  LayoutDashboard,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
} from "lucide-react";

import {
  Download,
  FolderOpen,
  Sprout,
  Shirt,
  Footprints,
  Smartphone,
  Layers3,
  Check,
} from "lucide-react";

// --------------------------------------------------
// Category Configuration
// --------------------------------------------------

const categoryFilters = [
  {
    name: "all",
    label: "All Categories",
    icon: Layers3,
  },
  {
    name: "Grocery",
    label: "Grocery",
    icon: Sprout,
  },
  {
    name: "Clothing",
    label: "Fashion",
    icon: Shirt,
  },
  {
    name: "Footwear",
    label: "Footwear",
    icon: Footprints,
  },
  {
    name: "Electronics",
    label: "Electronics",
    icon: Smartphone,
  },
];
import CategoryImport from "./CategoryImport";
import CategoryList from "./CategoryList";
import { Upload } from "lucide-react";
import CategoryFileUploader from "./CategoryFileUploader";
const Category = () => {
  let navigate = useNavigate();
  let {
    backendUrl,
    shop,
    category,
    setReload,
    setShop,
    setCategory,
    setEnquiries,
    setItems,
    setOrders,
    plan,
  } = useContext(AppContext);
  let [importOpen, setImportOpen] = useState(false);
  let [CategoryFormToggle, setCategoryFormToggle] = useState(false);
  let [SelectedShop, setSelectedShop] = useState();
  let [DeletePopupToggle, setDeletePopupToggle] = useState(false);
  let [DeleteCategoryId, setDeleteCategoryId] = useState(null);
  let [SeletedCategory, setSeletedCategory] = useState();
  //Edit States:
  const [CategoryEditFormToggle, setCategoryEditFormToggle] = useState(false);
  const [SingleCategoryId, setSingleCategoryId] = useState(null);
  const [usage, setUsage] = useState(0);
  const [limit, setLimit] = useState(0);
  let [CategoryCount, setCategoryCount] = useState(0);
  let [loading, setLoading] = useState(false);
  const [minLoadingDone, setMinLoadingDone] = useState(false);
  const [categoryType, setCategoryType] = useState("all");
  const [file, setFile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const filteredCategories =
    categoryType === "all"
      ? category
      : category.filter((cat) => cat.categoryType === categoryType);
  // Ensure loader shows for at least 3s
  useEffect(() => {
    const timer = setTimeout(() => setMinLoadingDone(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const FetchCategory = async () => {
    if (!shop?.[0]?.shopUsername) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `${backendUrl}/api/category/${shop[0].shopUsername}`,
        { withCredentials: true },
      );
      setCategory(res.data?.data || []);
      setUsage(res.data?.usage || 0);
      setLimit(res.data?.limit || 0);
      setSelectedShop(shop[0]);
    } catch (error) {
      console.error("❌ Category fetch failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchCategory();
  }, [shop, DeletePopupToggle]); // ✅ depend only on shop change & delete action

  let HandleCategoryDelete = async () => {
    const toastId = toast.loading("Deleting...");
    try {
      const res = await axios.delete(
        `${backendUrl}/api/category/${DeleteCategoryId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        },
      );
      FetchCategory();
      setCategoryCount(--CategoryCount);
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

  const handleImport = async () => {
    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("file", file);
      formData.append("shopUsername", shop[0]?.shopUsername);

      const { data } = await axios.post(
        `${backendUrl}/api/category/import`,
        formData,
        { withCredentials: true },
      );

      toast.success(data.message);

      setImportOpen(false);
      setFile(null);
      setCategories([]);

      FetchCategory(); // Reload category list
    } catch (err) {
      toast.error(err.response?.data?.message || "Import failed");
    } finally {
      setLoading(false);
    }
  };
  // ✅ single condition for both render & animation
  const shouldShowLoader = loading || !minLoadingDone;
  const canCreateCategory = Number(limit) <= 0 || Number(usage) < Number(limit);
  const [showUsage, setShowUsage] = useState(false);
  const usageRef = useRef(null);
  if (shouldShowLoader) {
    return (
      <div className="flex items-center justify-center h-full">
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: shouldShowLoader ? 1 : 0 }} // ✅ fixed
          transition={{ duration: 0.5 }}
        >
          <ClientLoader />
        </motion.div>
      </div>
    );
  }
  const handleExport = (type) => {
    const link = document.createElement("a");
    link.href = `${backendUrl}/api/export/${type}/${shop[0]._id}`;
    link.download = `${shop[0].shopName}-categories.${type}`; // ✅ filename as shopUsername
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <div className="category_container w-full relative">
        {/* // No Store Found */}
        {(!shop || shop.length === 0) && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative mx-auto flex min-h-[420px] w-full max-w-5xl items-center justify-center overflow-hidden rounded-md border border-emerald-50 bg-white p-2 shadow-sm sm:p-4 lg:p-6"
          >
            {/* Background decoration */}
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-emerald-50 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-teal-50 blur-3xl" />

            {/* Decorative circles */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-[12%] top-[15%] hidden h-12 w-12 items-center justify-center rounded-xl border border-emerald-100 bg-white text-emerald-500 shadow-sm sm:flex"
            >
              <ShoppingBag size={22} />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0], rotate: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[18%] left-[12%] hidden h-11 w-11 items-center justify-center rounded-xl border border-emerald-100 bg-white text-emerald-500 shadow-sm sm:flex"
            >
              <Sparkles size={20} />
            </motion.div>

            {/* Main Content */}
            <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center text-center">
              {/* Animated Store Icon */}
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 14,
                  delay: 0.1,
                }}
                className="relative mb-6"
              >
                <motion.div
                  animate={{ scale: [1, 1.07, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-emerald-500 to-green-700 text-white shadow-xl shadow-emerald-200/70 sm:h-28 sm:w-28"
                >
                  <Store size={46} strokeWidth={1.6} />
                </motion.div>

                {/* Plus badge */}
                <motion.div
                  animate={{ rotate: [0, 90, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-emerald-100 text-emerald-700 shadow-sm"
                >
                  <Plus size={19} strokeWidth={2.5} />
                </motion.div>

                {/* Glow */}
                <div className="absolute inset-0 -z-10 rounded-full bg-emerald-300/30 blur-2xl" />
              </motion.div>

              {/* Label */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-emerald-700">
                  Get Started
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
              >
                Your Store Is Waiting
                <span className="mt-1 block text-emerald-700">
                  Let's Build Something Great!
                </span>
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 max-w-md text-sm leading-6 text-slate-500 sm:text-base"
              >
                You haven't created a store yet. Set up your online shop,
                showcase your products, and start growing your business with
                OnlineShop4U.
              </motion.p>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6 flex flex-wrap items-center justify-center gap-2"
              >
                {[
                  "Easy Store Setup",
                  "Product Management",
                  "Online Presence",
                ].map((feature) => (
                  <span
                    key={feature}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-[10px] font-semibold text-slate-600 sm:text-xs"
                  >
                    {feature}
                  </span>
                ))}
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-8 w-full sm:w-auto"
              >
                <Link
                  to="/client/My-Shop"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-md bg-gradient-to-r from-emerald-600 to-green-700 px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-200 sm:w-auto"
                >
                  <Plus size={19} strokeWidth={2.5} />
                  Create Your Store
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] font-medium text-slate-400">
                  <LayoutDashboard size={12} />
                  Start managing your business in one place
                </p>
              </motion.div>
            </div>
          </motion.section>
        )}
        {CategoryFormToggle || CategoryEditFormToggle ? (
          <></>
        ) : (
          <>
            {shop?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full space-y-4"
              >
                <section className="relative  rounded-sm border border-slate-200 bg-white shadow-sm">
                  <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-emerald-50/80 blur-3xl" />

                  <div className="relative flex flex-col gap-5 p-1 sm:p-0 lg:flex-row lg:items-center lg:justify-between">
                    {/* Title */}
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FCEAF3] text-[#C83D88]">
                        <FolderOpen size={23} strokeWidth={1.8} />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-xl font-extrabold tracking-tight text-[#382B46] sm:text-2xl">
                            Category Management
                          </h2>

                          <span className="rounded-full border border-[#F0DFE9] bg-[#FFF7FB] px-2.5 py-1 text-[10px] font-bold text-[#913BA5]">
                            Store
                          </span>
                        </div>

                        <p className="mt-1 text-xs leading-5 text-[#74677D] sm:text-sm">
                          Organize, manage and structure your store products.
                        </p>
                      </div>
                    </div>

                    {/* Usage + Create */}
                    <div className="flex items-center justify-between gap-2 sm:justify-end">
                      {/* Usage Popup */}
                      <div className="relative shrink-0" ref={usageRef}>
                        <button
                          type="button"
                          onClick={() => setShowUsage((prev) => !prev)}
                          aria-label="View category usage"
                          aria-expanded={showUsage}
                          className={`relative flex h-10 w-10 items-center justify-center rounded-lg border transition-all duration-200 ${
                            showUsage
                              ? "border-[#E7489B]/40 bg-[#FCEAF3] text-[#C83D88]"
                              : "border-[#F0DFE9] bg-white text-[#74677D] hover:border-[#E7489B]/40 hover:bg-[#FFF7FB] hover:text-[#C83D88]"
                          }`}
                        >
                          <Layers3 size={19} />

                          {limit > 0 && usage / limit >= 0.8 && (
                            <span className="absolute right-1 top-1 h-2 w-2 rounded-full border-2 border-white bg-amber-500" />
                          )}
                        </button>

                        <AnimatePresence>
                          {showUsage && (
                            <motion.div
                              initial={{ opacity: 0, y: 8, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 8, scale: 0.95 }}
                              transition={{ duration: 0.2 }}
                              className="
    fixed inset-0 z-[200]
    flex flex-col items-center justify-center
    p-4
    sm:absolute sm:inset-auto
    sm:right-0 sm:top-full
    sm:mt-2 sm:block sm:p-0
    w-full sm:w-[min(320px,calc(100vw-32px))]
    origin-center sm:origin-top-right
  "
                            >
                              <div className="w-[300px] rounded-xl border border-slate-300 bg-white p-3 shadow-xl sm:w-full">
                                <div className="mb-0 flex items-center justify-between px-2 w-full">
                                  <span className="text-sm font-bold text-slate-800">
                                    Category Usage
                                  </span>

                                  <button
                                    type="button"
                                    onClick={() => setShowUsage(false)}
                                    className="flex h-10 w-10 items-center justify-center rounded-lg text-red-600 hover:bg-slate-100 hover:text-red-500"
                                    aria-label="Close usage"
                                  >
                                    <MdClose size={17} />
                                  </button>
                                </div>

                                <Usage
                                  limit={limit}
                                  usage={usage}
                                  title="Categories"
                                />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Create Category */}
                      {canCreateCategory && (
                        <motion.button
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() => {
                            setShowUsage(false);
                            setSeletedCategory(null);
                            setSingleCategoryId(null);
                            setCategoryEditFormToggle(false);
                            setCategoryFormToggle(true);
                          }}
                          className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E7489B] to-[#913BA5] px-4 text-xs font-bold text-white shadow-sm transition hover:brightness-105 sm:flex-none sm:px-5 sm:text-sm"
                        >
                          <Plus size={17} />
                          Create Category
                        </motion.button>
                      )}
                    </div>
                  </div>

                  {/* Bottom Divider */}
                  <div className="h-px bg-slate-100" />

                  {/* ====================================== */}
                  {/* Filter Toolbar */}
                  {/* ====================================== */}

                  <div className="flex flex-col gap-3 p-1 sm:p-1 lg:flex-row lg:items-center lg:justify-between">
                    {/* Category Filters */}
                    <div className="min-w-0 flex-1">
                      <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Browse Categories
                      </p>

                      <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {categoryFilters.map((item) => {
                          const isActive = categoryType === item.name;
                          const Icon = item.icon;

                          return (
                            <button
                              key={item.name}
                              type="button"
                              onClick={() => setCategoryType(item.name)}
                              className={`
  relative inline-flex shrink-0 items-center gap-2
  overflow-hidden rounded-lg border px-3.5 py-2.5
  text-xs font-bold transition-all duration-200
  ${
    isActive
      ? "border-[#E7489B]/30 bg-[#FCEAF3] text-[#913BA5]"
      : "border-[#F0DFE9] bg-white text-[#74677D] hover:border-[#E7489B]/30 hover:bg-[#FFF7FB] hover:text-[#C83D88]"
  }
`}
                            >
                              {isActive && (
                                <motion.span
                                  layoutId="category-filter-active"
                                  className="absolute inset-0 rounded-lg border border-[#E7489B]/30 bg-[#FCEAF3]"
                                  transition={{
                                    type: "spring",
                                    stiffness: 350,
                                    damping: 30,
                                  }}
                                />
                              )}

                              <span className="relative z-10 flex items-center gap-2">
                                <Icon size={15} strokeWidth={2} />
                                {item.label}

                                {isActive && <Check size={13} />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Import / Export */}
                    <div className="relative z-[100] shrink-0">
                      <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className={`flex w-full items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-xs font-bold transition-all duration-200 sm:w-auto ${
                          menuOpen
                            ? "border-amber-200 bg-amber-50 text-amber-800"
                            : "border-slate-300 bg-white text-slate-600 hover:border-amber-200 hover:bg-amber-50"
                        }`}
                      >
                        <Upload size={16} />
                        Import / Export
                        <ChevronDown
                          size={15}
                          className={`transition-transform duration-200 ${
                            menuOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {menuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.97 }}
                            transition={{ duration: 0.18 }}
                            className="absolute right-0 top-full z-[9999] mt-2 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
                          >
                            <div className="border-b border-slate-100 bg-slate-50 px-4 py-2.5">
                              <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                                Export Data
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                handleExport("json");
                                setMenuOpen(false);
                              }}
                              className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                            >
                              <FileJson
                                size={18}
                                className="text-emerald-600"
                              />
                              Export JSON
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                handleExport("csv");
                                setMenuOpen(false);
                              }}
                              className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                            >
                              <FileSpreadsheet
                                size={18}
                                className="text-blue-600"
                              />
                              Export CSV
                            </button>

                            <div className="border-t border-slate-100" />

                            <div className="bg-slate-50 px-4 py-2.5">
                              <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                                Import Data
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setMenuOpen(false);
                                setImportOpen(true);
                              }}
                              className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-slate-600 hover:bg-violet-50 hover:text-violet-700"
                            >
                              <Upload size={18} className="text-violet-600" />
                              Import JSON / CSV
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </section>

                {/* ====================================== */}
                {/* Category List */}
                {/* ====================================== */}

                {/* <motion.section
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.35 }}
                  className="min-w-0 w-full"
                >
                  <CategoryList
                    category={filteredCategories}
                    shop={shop}
                    setSeletedCategory={setSeletedCategory}
                    setDeleteCategoryId={setDeleteCategoryId}
                    setCategoryEditFormToggle={setCategoryEditFormToggle}
                    setSingleCategoryId={setSingleCategoryId}
                    DeleteCategoryId={DeleteCategoryId}
                    HandleCategoryDelete={HandleCategoryDelete}
                  />
                </motion.section> */}
              </motion.div>
            )}
          </>
        )}

        <AnimatePresence mode="wait">
          {CategoryFormToggle || CategoryEditFormToggle ? (
            <motion.section
              key="category-form"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 min-h-[70vh] w-full rounded-md border border-slate-200 bg-white p-1 shadow-sm sm:p-1 lg:p-1"
            >
              <div className="mb-1 flex items-center justify-between border-b border-slate-100 pb-1">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {CategoryEditFormToggle
                      ? "Edit Category"
                      : "Create Category"}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {CategoryEditFormToggle
                      ? "Update your category details."
                      : "Add a new category to your store."}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCategoryFormToggle(false);
                    setCategoryEditFormToggle(false);
                    setSeletedCategory(null);
                    setSingleCategoryId(null);
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  aria-label="Close category form"
                >
                  <MdClose size={20} />
                </button>
              </div>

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
                CategoryCount={CategoryCount}
                setCategoryCount={setCategoryCount}
                FetchCategory={FetchCategory}
              />
            </motion.section>
          ) : (
            <motion.div
              key="category-management"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="w-full space-y-4"
            >
              {/* Keep your Category Management header and filter toolbar here */}

              <CategoryList
                category={filteredCategories}
                shop={shop}
                setSeletedCategory={setSeletedCategory}
                setDeleteCategoryId={setDeleteCategoryId}
                setCategoryEditFormToggle={setCategoryEditFormToggle}
                setSingleCategoryId={setSingleCategoryId}
                DeleteCategoryId={DeleteCategoryId}
                HandleCategoryDelete={HandleCategoryDelete}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {importOpen && (
          <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
            <div className="bg-white w-full max-w-xl rounded-lg shadow-xl relative">
              <div className="border-b border-gray-300 p-4">
                <h2 className="font-bold text-xl">Import Categories</h2>
              </div>
              <div className="absolute top-5 right-5 cursor-pointer hover:text-red-600 hover:rotate-180">
                <MdClose size={20} onClick={() => setImportOpen(false)} />
              </div>

              <div className="p-6">
                <CategoryFileUploader
                  file={file}
                  setFile={setFile}
                  categories={categories}
                  setCategories={setCategories}
                  handleImport={handleImport}
                  setImportOpen={setImportOpen}
                  loading={loading}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Category;
