import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../../../../../Context/Global_Context";
import Navbar from "../Navbar/Navbar";
import AllProducts from "../AllProducts/AllProducts";
import Lottie from "lottie-react";
import emptyAnime from "../../../../../assets/Lottie_Animation/Empty box.json";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import StoreFooter from "../Footer/StoreFooter";
const SubCategoryPage = () => {
  let navigate = useNavigate();
  const { backendUrl } = useContext(AppContext);
  const { shopUsername, categorySlug, subSlug } = useParams();
  const [CategoryName, setCategoryName] = useState();
  const [Shop, setShop] = useState(null);
  const [Categories, setCategories] = useState([]);
  const [subCategory, setSubCategory] = useState(null);
  const [Items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(null);
  const [error, setError] = useState(null);

  // Fetch shop data including categories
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
          apiUrl = `${backendUrl}/api/allData/${pathSegment}`;
        } else {
          apiUrl = `${backendUrl}/api/allData/customShop/${hostname}`;
        }

        const res = await axios.get(apiUrl);
        setShop(res.data.shop || null);
        setCategories(res.data.categories || []);
      } catch (err) {
        console.error("❌ Fetch error:", err);
        setError("Failed to load shop data");
      } finally {
        setLoading(false);
      }
    };

    fetchShopData();
  }, [backendUrl]);

  // Fetch subcategory products
  useEffect(() => {
    if (!shopUsername || !categorySlug || !subSlug) return;

    const fetchSubCategoryItems = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/allData/${shopUsername}/category/${categorySlug}/${subSlug}`
        );

        if (data.success) {
          setSubCategory(data.subCategory);
          setItems(data.items || []);
          setActiveCategory(data.subCategory?._id || null);

          setCategoryName(data?.subCategory?.categoryName);
        } else {
          setError("Subcategory not found or has no products");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load subcategory products");
      } finally {
        setLoading(false);
      }
    };

    fetchSubCategoryItems();
  }, [shopUsername, categorySlug, subSlug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <p className="text-gray-500 text-lg animate-pulse">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  // ✅ Empty state
  if (!subCategory || Items.length === 0) {
    return (
      <div className="max-w-[1500px] relative min-h-auto mx-auto h-[100%] overflow-x-hidden w-full">
    

        <div className="max-w-[1500px] mx-auto px-0 py-0 min-h-[100%] flex flex-col justify-center place-items-center my-2">
          <div className="anime">
            <Lottie
              animationData={emptyAnime}
              loop
              autoplay
              style={{ width: window.innerWidth > 776 ? "280px" : "180px" }}
            />
          </div>
          <p className="text-gray-700 text-lg mb-2 font-semibold">
            No products found in this subcategory!
          </p>
          <p className="text-gray-600">Try selecting a different category.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full relative min-h-auto mx-auto">
    

      {/* 🔹 Category Products */}
      <div className="max-w-[1500px] mx-auto sm:px-5 py-0">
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
                <div className="footer w-full">
                  <StoreFooter Shop={Shop} />
                </div>
              </>
            ) : (
              ""
            )}
    </div>
  );
};

export default SubCategoryPage;
