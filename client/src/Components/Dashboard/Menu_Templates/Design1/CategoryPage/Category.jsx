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
  // useEffect(() => {
  //   if (!shopUsername || !categorySlug) return;

  //   const fetchCategoryItems = async () => {
  //     setLoading(true);
  //     setError(null);
  //     try {
  //       const { data } = await axios.get(
  //         `${backendUrl}/api/alldata/${shopUsername}/category/${categorySlug}`
  //       );
  //       if (data.success) {
  //         setCategory(data.category);
  //         setItems(data.items || []);
  //         setActiveCategory(data.category._id);
  //         setCategoryName(data?.category?.categoryName);
  //       } else {
  //         setError("Category not found");
  //       }
  //     } catch (err) {
  //       console.error(err);
  //       setError("Failed to load category items.");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchCategoryItems();
  // }, [shopUsername, categorySlug]);
  // ✅ Fetch category-specific items
useEffect(() => {
  if (!categorySlug) return;

  const fetchCategoryItems = async () => {
    setLoading(true);
    setError(null);

    try {
      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();

      const pathSegment = window.location.pathname
        .split("/")
        .filter(Boolean)[0]; // shopUsername if present

      let apiUrl = "";

      if (hostname === "localhost" || hostname === "onlineshop4u.in") {
        // ✅ Main domain → needs shopUsername from URL
        if (!pathSegment) throw new Error("Shop path not provided");
        apiUrl = `${backendUrl}/api/alldata/${pathSegment}/category/${categorySlug}`;
      } else {
        // ✅ Custom domains
        if (pathSegment && pathSegment !== categorySlug) {
          // e.g. bazzaroffers.com/arunstore/category/fruits
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}/${pathSegment}/category/${categorySlug}`;
        } else {
          // e.g. bazzaroffers.com/category/fruits
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}/category/${categorySlug}`;
        }
      }

      const { data } = await axios.get(apiUrl);

      if (data.success) {
        setCategory(data.category);
        setItems(data.items || []);
        setActiveCategory(data.category._id);
        setCategoryName(data?.category?.categoryName);
      } else {
        setError("Category not found");
      }
    } catch (err) {
      console.error("❌ Category fetch error:", err);
      setError("Failed to load category items.");
    } finally {
      setLoading(false);
    }
  };

  fetchCategoryItems();
}, [categorySlug, backendUrl]);

// useEffect(() => {
//   if (!categorySlug) return;

//   const fetchCategoryItems = async () => {
//     setLoading(true);
//     setError(null);

//     try {
//       const hostname = window.location.hostname
//         .replace(/^www\./, "")
//         .toLowerCase();

//       const pathSegment = window.location.pathname
//         .split("/")
//         .filter(Boolean)[0]; // shopUsername if present

//       let apiUrl = "";

//       if (hostname === "localhost" || hostname === "onlineshop4u.in") {
//         // ✅ Path-based shops
//         if (!pathSegment) throw new Error("Shop path not provided");
//         apiUrl = `${backendUrl}/api/alldata/${pathSegment}/category/${categorySlug}`;
//       } else {
//         // ✅ Custom domains / Subdomains
//         if (pathSegment && pathSegment !== categorySlug) {
//           // e.g. bazzaroffers.com/arunstore/category/fruits
//           apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}/${pathSegment}/category/${categorySlug}`;
//         } else {
//           // e.g. bazzaroffers.com/category/fruits
//           apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}/category/${categorySlug}`;
//         }
//       }

//       const { data } = await axios.get(apiUrl);

//       if (data.success) {
//         setCategory(data.category);
//         setItems(data.items || []);
//         setActiveCategory(data.category._id);
//         setCategoryName(data?.category?.categoryName);
//       } else {
//         setError("Category not found");
//       }
//     } catch (err) {
//       console.error("❌ Category fetch error:", err);
//       setError("Failed to load category items.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchCategoryItems();
// }, [categorySlug]);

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
