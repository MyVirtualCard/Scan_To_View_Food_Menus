import React, { useContext, useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../../../../../Context/Global_Context";
import Navbar from "../Navbar/Navbar";
import AllProducts from "../AllProducts/AllProducts";
import { motion, AnimatePresence } from "framer-motion";
import Lottie from "lottie-react";
import emptyAnime from "../../../../../assets/Lottie_Animation/Empty box.json";
import { useReactToPrint } from "react-to-print";
import StoreFooter from "../Footer/StoreFooter";
const CategoryPage = () => {
  const navigate = useNavigate();
  const { backendUrl } = useContext(AppContext);
  const { shopUsername, categorySlug } = useParams();

  const [Shop, setShop] = useState(null);
  const [Categories, setCategories] = useState([]);
  const [CategoryName, setCategoryName] = useState();
  const [Items, setItems] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(null);
  const [error, setError] = useState(null);

  // ✅ Fetch shop data
  useEffect(() => {
    const fetchShopData = async () => {
      setLoading(true);
      setError(null);
      try {
        const hostname = window.location.hostname
          .replace(/^www\./, "")
          .toLowerCase();
        let apiUrl = "";

        if (hostname === "localhost" || hostname === "onlineshop4u.in") {
          const pathSegment = window.location.pathname
            .split("/")
            .filter(Boolean)[0];
          if (!pathSegment) throw new Error("Shop path not provided");
          apiUrl = `${backendUrl}/api/alldata/${pathSegment}`;
        } else {
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
        }

        const res = await axios.get(apiUrl);
        setShop(res.data.shop || null);
        setCategories(res.data?.categories || []);
      } catch (err) {
        console.error("❌ Fetch error:", err);
        setError("Failed to load shop data.");
      } finally {
        setLoading(false);
      }
    };

    fetchShopData();
  }, []);

  // ✅ Fetch category-specific items
  useEffect(() => {
    if (!shopUsername || !categorySlug) return;

    const fetchCategoryItems = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/alldata/${shopUsername}/category/${categorySlug}`
        );
        if (data.success) {
          setCategory(data.category);
          setItems(data.items || []);
          setActiveCategory(data.category._id);
          setCategoryName(data?.category?.categoryName);
        } else {
          setError("Category not found");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load category items.");
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryItems();
  }, [shopUsername, categorySlug]);

  // Cart
  const [hideTitle, setHideTitle] = useState(false);
  const billRef = useRef();
  const [showBillModal, setshowBillModal] = useState(false);
  let [OpenCart, setOpenCart] = useState(false);
  let [showModal, setshowModal] = useState(false);
  let [showAddressInput, setShowAddressInput] = useState(false);
  let [showWishList, setShowWishList] = useState(false);
  ///Get Local Storage Value

  let [RecentOrder, setRecentOrder] = useState([]);
  let [OrderHistory, setOrderHistory] = useState([]);

  useEffect(() => {
    let recentOrder = JSON.parse(localStorage.getItem("recentOrder"));
    setRecentOrder(recentOrder);
    let OrderHistry = JSON.parse(localStorage.getItem("orderHistory"));
    setOrderHistory(OrderHistry);
  }, [localStorage.getItem("recentOrder")]);
  const handlePrint = useReactToPrint({
    content: () => billRef.current,
  });
  const handlePlaceOrder = () => {
    // You can also call your backend here to record the order
    handlePrint();
  };
  // ✅ Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen place-items-center">
        <motion.p
          className="text-gray-500 text-lg"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Loading products...
        </motion.p>
      </div>
    );
  }

  // ✅ Error state
  if (error) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  // ✅ Empty state
  if (!category || Items.length === 0) {
    return (
      <div className="max-w-[1300px] relative min-h-auto mx-auto h-[100%]">
        {/* 🔝 Sticky Navbar */}
        {/* <div className="sticky top-0 z-150 h-[10vh]">
          <Navbar Shop={Shop} Categories={Categories} />
        </div> */}
        {/* 🔹 Centered Category Selector */}
        {/* <div className="sticky top-[9vh] z-140 bg-white shadow-sm py-1 px-0 max-w-[1300px] mx-auto">
          <div className="flex justify-center">
            <div
              className="flex space-x-10 overflow-x-auto px-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent scroll-smooth"
              style={{
                scrollbarWidth: "thin", // Firefox
                scrollbarColor: "#d1d5db transparent", // Firefox
              }}
            >
              {Categories.map((cat) => (
                <motion.div
                  key={cat._id}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center cursor-pointer flex-shrink-0 snap-center ${
                    activeCategory === cat._id
                      ? "text-blue-600 text-[0.8rem] font-bold"
                      : "text-gray-700"
                  }`}
                  onClick={() =>
                    navigate(`/${Shop.shopUsername}/category/${cat.slug}`)
                  }
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gray-100 overflow-hidden shadow-sm">
                    <img
                      src={
                        cat.ImageType === "Upload_Image"
                          ? cat?.image?.url
                          : cat.ImageType === "Paste_Image_Address"
                          ? cat?.ImageAddress
                          : cat?.IconLink
                      }
                      alt={cat.categoryName}
                      className="w-12 h-12 object-cover rounded-full"
                    />
                  </div>
                  <small className="text-[0.7rem] mt-1 text-center truncate w-auto font-medium">
                    {cat.categoryName}
                  </small>
                </motion.div>
              ))}
            </div>
          </div>
        </div> */}

        <div className="max-w-[1300px] mx-auto px-0 py-0 min-h-[100%] flex flex-col justify-center place-items-center my-2">
          <p className="text-gray-700 text-lg mb-2 font-semibold">
            No products found in this category!
          </p>
          <p className="text-gray-600">Try selecting a different category.</p>
          <div className="anime">
            <Lottie
              animationData={emptyAnime}
              loop
              autoplay
              style={{ width: window.innerWidth > 776 ? "180px" : "180px" }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1300px] relative min-h-auto mx-auto">
      {/* 🔝 Sticky Navbar */}
      {/* <div className="sticky top-0 z-450">
        <Navbar
          Shop={Shop}
          hideTitle={hideTitle}
          setHideTitle={setHideTitle}
          Items={Items}
          Categories={Categories}
          setshowBillModal={setshowBillModal}
          showWishList={showWishList}
          setShowWishList={setShowWishList}
          setOpenCart={setOpenCart}
          showBillModal={showBillModal}
        />
      </div> */}

      {/* 🔹 Centered Category Selector */}
      {/* <div className="sticky top-[10vh] z-140 bg-white shadow-sm py-1 px-0 max-w-[1300px] mx-auto">
        <div className="flex justify-center">
          <div
            className="flex space-x-10 overflow-x-auto px-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent scroll-smooth"
            style={{
              scrollbarWidth: "thin", // Firefox
              scrollbarColor: "#d1d5db transparent", // Firefox
            }}
          >
            {Categories.map((cat) => (
              <motion.div
                key={cat._id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
                className={`flex flex-col items-center cursor-pointer flex-shrink-0 snap-center ${
                  activeCategory === cat._id
                    ? "text-blue-600 text-[0.8rem] font-bold"
                    : "text-gray-700"
                }`}
                onClick={() =>
                  navigate(`/${Shop.shopUsername}/category/${cat.slug}`)
                }
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gray-100 overflow-hidden shadow-sm">
                  <img
                    src={
                      cat.ImageType === "Upload_Image"
                        ? cat?.image?.url
                        : cat.ImageType === "Paste_Image_Address"
                        ? cat?.ImageAddress
                        : cat?.IconLink
                    }
                    alt={cat.categoryName}
                    className="w-12 h-12 object-cover rounded-full"
                  />
                </div>
                <small className="text-[0.7rem] mt-1 text-center truncate w-auto font-medium">
                  {cat.categoryName}
                </small>
              </motion.div>
            ))}
          </div>
        </div>
      </div> */}

      {/* 🔹 Category Products */}
      <div className="max-w-[1300px] mx-auto px-0 pt-[0vh]">
        <AnimatePresence>
          <motion.div
            key={categorySlug}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <AllProducts
              Categories={Categories}
              Items={Items}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              CategoryName={CategoryName}
              onAddToCart={(item) => console.log("Add to cart:", item)}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      {Items.length > 0 && Categories.length > 0 ? (
        <>
          <div className="footer">
            <StoreFooter Shop={Shop} />
          </div>
        </>
      ) : (
        ""
      )}
    </div>
  );
};

export default CategoryPage;
