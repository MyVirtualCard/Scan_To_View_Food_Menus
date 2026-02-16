import React, { useContext, useEffect, useState } from "react";
import "./HomePage.scss";
import { CiSearch } from "react-icons/ci";
import HomeNavbar from "./Navbar/HomeNavbar";
import Banner from "./Banner/Banner";
import ShopCategories from "./Categories/ShopCategories";
import BestSeller from "./BestSeller/BestSeller";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
import TemplateLoader from "../../Loader/TemplateLoader";
import { motion } from "framer-motion";
import Offernavbar from "./Navbar/OfferNavbar";
import CategoryList from "./Category/CategoryList";
import LatestProducts from "./LatestProducts/LatestProducts";
import HighLightProducts from "./HighLightProducts/HighLightProducts";
import DiscountProducts from "./DiscountProducts/DiscountProducts";
import FeatureSection from "./FeatureSection/FeatureSection";
import NewsletterSection from "./NewsletterSection/NewsletterSection";
import HomeFooter from "./HomeFooter/HomeFooter";
import AllProducts from "../AllProducts/AllProducts";
const HomePage4 = () => {
  const { backendUrl, setClient, cart } = useContext(AppContext);

  const [Shop, setShop] = useState(null);
  const [Items, setItems] = useState([]);
  const [Categories, setCategories] = useState([]);
 const [templateLoading, setTemplateLoading] = useState(true);
 const [DynamicStyling,setDynamicStyling]=useState()


 // Detect domain & shop identifier
const pathParts = window.location.pathname.split("/").filter(Boolean);
const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

const isCustomDomain =
  hostname !== "localhost" && hostname !== "onlineshop4u.in";

// shopIdentifier = trends (from /trends/products)
const shopIdentifier = isCustomDomain ? hostname : pathParts[0];

// homepage conditions
const isShopHome =
  (isCustomDomain && pathParts.length === 0) ||
  (!isCustomDomain && pathParts.length === 1);

// detect products page
// Example URLs:
// /trends/products
// /trends/products/xyz
// customdomain.com/products
const isProductsPage =
  pathParts.length >= 2 && pathParts[1].toLowerCase() === "products";


  // Fetch Shop Data
  const fetchStoreData = async () => {
    try {
      const apiUrl = isCustomDomain
        ? `${backendUrl}/api/allData/customShop/${hostname}`
        : `${backendUrl}/api/allData/${shopIdentifier}`;
      const res = await axios.get(apiUrl);
    
      setItems(res.data?.allItems || []);
      setShop(res.data?.shop || null);
      setCategories(res.data?.categories || []);
      setDynamicStyling(res?.data?.DynamicStyleArray || []
)

      console.log(res.data)
    } catch (err) {
      console.error("❌ Fetch error:", err);
    } finally {
      setTemplateLoading(false);
    }
  };


  // Fetch shop data & orders
  useEffect(() => {
    fetchStoreData();
  }, [shopIdentifier]);

  const [minLoadDone, setMinLoadDone] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
    // --- Minimum loader (1.2s) ---
  useEffect(() => {
    const timer = setTimeout(() => setMinLoadDone(true), 1200);
    return () => clearTimeout(timer);
  }, []);
  // --- Hide loader when both done ---
  useEffect(() => {
    if (minLoadDone && !templateLoading) {
      const t = setTimeout(() => setShowLoader(false), 200);
      return () => clearTimeout(t);
    }
  }, [minLoadDone, templateLoading]);
return (
  <>
    {showLoader ? (
      <motion.div
        key="loader"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <TemplateLoader templateLoading={templateLoading} />
      </motion.div>
    ) : (
      <>
        {isShopHome ? (
          <div className="home_page_container relative">

            <Offernavbar />

            {/* navbar */}
            <HomeNavbar Shop={Shop} DynamicStyling={DynamicStyling} />

            {/* banner */}
            <Banner Shop={Shop} DynamicStyling={DynamicStyling} />

            {/* CategoryList */}
            <CategoryList Categories={Categories} />

            {/* LatestProducts */}
            <LatestProducts Items={Items} DynamicStyling={DynamicStyling} />

            {/* Highlight Products */}
            <HighLightProducts Items={Items} DynamicStyling={DynamicStyling} />

            {/* Discount Products */}
            <DiscountProducts Items={Items} DynamicStyling={DynamicStyling} />

            {/* FeatureSection */}
            <FeatureSection />

            {/* NewsLetter */}
            <NewsletterSection />

            {/* Footer */}
            <HomeFooter
              Shop={Shop}
              DynamicStyling={DynamicStyling}
              Categories={Categories}
            />
          </div>
        ) : (
          <div>
            {isProductsPage && <AllProducts Shop={Shop} DynamicStyling={DynamicStyling} Items={Items} Categories={Categories}/>}
            
            {/* This is where you can show product/category pages */}
            {/* Or leave empty if router handles other pages */}
          </div>
        )}
      </>
    )}
  </>
);

};
export default HomePage4;
