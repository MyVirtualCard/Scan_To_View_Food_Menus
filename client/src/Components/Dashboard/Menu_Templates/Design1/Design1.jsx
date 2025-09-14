// import React, { useContext, useState, useEffect,useMemo } from "react";
// import "./Design1.scss";
// import { AppContext } from "../../../../../Context/Global_Context";
// import axios from "axios";
// import TemplateLoader from "../Loader/TemplateLoader";
// import { motion, AnimatePresence } from "framer-motion";
// import Navbar from "./Navbar/Navbar";
// import BannerSection from "./Banner/Banner";
// import AllProducts from "./AllProducts/AllProducts";

// const Design1 = () => {
//   let { backendUrl } = useContext(AppContext);
//   const [loading, setLoading] = useState(true);
//   //Store Data States
//   let [Categories, setCategories] = useState([]);
//   let [Items, setItems] = useState([]);
//   let [Shop, setShop] = useState(null);

//   const [hideTitle, setHideTitle] = useState(false);

//   //Fetch Store Data
//   useEffect(() => {
//     if (Shop && Items.length > 0 && Categories.length > 0) return;

//     const fetchShopData = async () => {
//       setLoading(true);
//       try {
//         const hostname = window.location.hostname
//           .replace(/^www\./, "")
//           .toLowerCase();
//         const pathnameSegments = window.location.pathname
//           .split("/")
//           .filter(Boolean);

//         let apiUrl = "";

//         if (hostname === "localhost") {
//           if (pathnameSegments.length > 0) {
//             apiUrl = `${backendUrl}/api/alldata/${pathnameSegments[0]}`;
//           } else {
//             console.error("❌ Localhost requires shop path");
//             return;
//           }
//         } else if (hostname === "onlineshop4u.in") {
//           if (pathnameSegments.length > 0) {
//             apiUrl = `${backendUrl}/api/alldata/${pathnameSegments[0]}`;
//           } else {
//             console.error("❌ Shop path not provided on main domain");
//             return;
//           }
//         } else if (hostname.endsWith(".onlineshop4u.in")) {
//           apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
//         } else {
//           apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
//         }

//         const res = await axios.get(apiUrl);
//         console.log(res.data.categories);

//         setItems(res.data.allItems || []);
//         setShop(res.data.shop || null);
//         setCategories(res.data.categories || []);
//       } catch (err) {
//         console.error("❌ Fetch error:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchShopData();
//   }, []);

//     const [activeCategory, setActiveCategory] = useState(null);


//   // Filter items by activeCategory
// // Get the IDs of the selected category and its subcategories
// const getCategoryAndSubIds = (categoryId) => {
//   const category = Categories.find((cat) => cat._id === categoryId);
//   if (!category) return [];
//   // Include parent + subcategory IDs
//   const subIds = category.subCategories?.map((sub) => sub._id) || [];
//   return [categoryId, ...subIds];
// };

// const filteredItems = activeCategory
//   ? Items.filter((item) => {
//       const allIds = getCategoryAndSubIds(activeCategory);
//       return allIds.includes(item.categoryId); // if product only has categoryId
//       // OR if your products have parentCategory/subCategory:
//       // return allIds.includes(item.parentCategory) || allIds.includes(item.subCategory);
//     })
//   : Items;
  


//   return (
//     <div className=" relative design1_container">
//       <AnimatePresence mode="wait">
//         {loading ? (
//           <motion.div
//             key="loader"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <TemplateLoader />
//           </motion.div>
//         ) : (
//           <motion.div
//             key="content"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.6 }}
//           >
//             {/* header */}
//             <div className="fixed top-0 navbar h-[10vh]">
//               <Navbar
//                 Shop={Shop}
//                 hideTitle={hideTitle}
//                 setHideTitle={setHideTitle} Items={Items}
//                 Categories={Categories}
//               />
//             </div>

//             {/* Banner session */}
//             <div className="banner_session pt-[10vh] md:pt-[10vh]">
//               <BannerSection Shop={Shop} Categories={Categories} Items={Items} activeCategory={activeCategory} setActiveCategory={setActiveCategory}/>
//             </div>
//             {/* All Produts */}
//             <div className="all_product_session p-1">
//               <AllProducts Items={Items}  activeCategory={activeCategory} setActiveCategory={setActiveCategory} filteredItems={filteredItems} Categories={Categories}/>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default Design1;


import React, { useContext, useState, useEffect } from "react";
import "./Design1.scss";
import { AppContext } from "../../../../../Context/Global_Context";
import axios from "axios";
import TemplateLoader from "../Loader/TemplateLoader";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar/Navbar";
import BannerSection from "./Banner/Banner";
import AllProducts from "./AllProducts/AllProducts";

const Design1 = () => {
  let { backendUrl } = useContext(AppContext);
  const [loading, setLoading] = useState(true); // API loading
  const [minLoadDone, setMinLoadDone] = useState(false); // 3s timer
  const [showLoader, setShowLoader] = useState(true); // final control

  // Store Data
  let [Categories, setCategories] = useState([]);
  let [Items, setItems] = useState([]);
  let [Shop, setShop] = useState(null);

  const [hideTitle, setHideTitle] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  // --- Fetch Shop Data ---
  useEffect(() => {
    const fetchShopData = async () => {
      try {
        const hostname = window.location.hostname
          .replace(/^www\./, "")
          .toLowerCase();
        const pathnameSegments = window.location.pathname
          .split("/")
          .filter(Boolean);

        let apiUrl = "";

        if (hostname === "localhost") {
          if (pathnameSegments.length > 0) {
            apiUrl = `${backendUrl}/api/alldata/${pathnameSegments[0]}`;
          } else {
            console.error("❌ Localhost requires shop path");
            return;
          }
        } else if (hostname === "onlineshop4u.in") {
          if (pathnameSegments.length > 0) {
            apiUrl = `${backendUrl}/api/alldata/${pathnameSegments[0]}`;
          } else {
            console.error("❌ Shop path not provided on main domain");
            return;
          }
        } else if (hostname.endsWith(".onlineshop4u.in")) {
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
        } else {
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
        }

        const res = await axios.get(apiUrl);
        setItems(res.data.allItems || []);
        setShop(res.data.shop || null);
        setCategories(res.data.categories || []);
      } catch (err) {
        console.error("❌ Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchShopData();

    // Minimum loader 3s
    const timer = setTimeout(() => {
      setMinLoadDone(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Combine conditions → Hide loader only after data + 3s
  useEffect(() => {
    if (!loading && minLoadDone) {
      setShowLoader(false);
    }
  }, [loading, minLoadDone]);

  // --- Category Filtering ---
  const getCategoryAndSubIds = (categoryId) => {
    const category = Categories.find((cat) => cat._id === categoryId);
    if (!category) return [];
    const subIds = category.subCategories?.map((sub) => sub._id) || [];
    return [categoryId, ...subIds];
  };

  const filteredItems = activeCategory
    ? Items.filter((item) => {
        const allIds = getCategoryAndSubIds(activeCategory);
        return allIds.includes(item.categoryId);
      })
    : Items;

  return (
    <div className="relative design1_container">
      <AnimatePresence mode="wait">
        {showLoader ? (
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <TemplateLoader />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
          >
            {/* header */}
            <div className="fixed top-0 navbar h-[10vh]">
              <Navbar
                Shop={Shop}
                hideTitle={hideTitle}
                setHideTitle={setHideTitle}
                Items={Items}
                Categories={Categories}
              />
            </div>

            {/* Banner session */}
            <div className="banner_session pt-[10vh] md:pt-[10vh]">
              <BannerSection
                Shop={Shop}
                Categories={Categories}
                Items={Items}
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
              />
            </div>

            {/* All Products */}
            <div className="all_product_session p-1">
              <AllProducts
                Items={Items}
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                filteredItems={filteredItems}
                Categories={Categories}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Design1;
