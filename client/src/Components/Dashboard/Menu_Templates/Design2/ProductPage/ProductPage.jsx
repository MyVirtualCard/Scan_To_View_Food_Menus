import React, { useContext, useEffect, useState } from "react";
import "./ProductPage.scss";
import { useParams, NavLink } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../../../../../Context/Global_Context";
import Navbar from "../Navbar/Navbar";
import AllProducts from "../AllProducts/AllProducts";
import { motion, AnimatePresence } from "framer-motion";
import { FaBackward } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { IoMdHeartEmpty } from "react-icons/io";
import { CheckCheck, ScanEye, Search, TicketCheck } from "lucide-react"; // or any icon from react-icons
import ProductDetail from "./ProductDetails";
import StoreFooter from "../Footer/StoreFooter";
const ProductPage = ({setshowBillModal}) => {
  let {
    backendUrl,
    addToCart,
    totalItems,
    offerAmount,
    totalAmount,
    cart,
    setCart,
    addedItemId,
    setAddedItemId,
    handleAdd,
    getItemQuantity,
    updateQuantity,
    removeFromCart,

  } = useContext(AppContext);
  const { shopUsername, productSlug } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [CategoryName, setCategoryName] = useState();
  const [Shop, setShop] = useState(null);
  const [Categories, setCategories] = useState([]);

  // ✅ Fetch shop data
  useEffect(() => {
    const fetchShopData = async () => {
      setLoading(true);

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
      } finally {
        setLoading(false);
      }
    };

    fetchShopData();
  }, []);
  //Fetch Related Products and Single products
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        // Get product
        const { data } = await axios.get(
          `${backendUrl}/api/allData/${shopUsername}/product/${productSlug}`
        );

        if (data.success) {
          setProduct(data.product);
          setCategoryName("Related Products");
          // 🔹 Fetch related products using productSlug
          const relatedRes = await axios.get(
            `${backendUrl}/api/allData/${shopUsername}/product/${productSlug}/related`
          );

          if (relatedRes.data.success) {
            setRelatedProducts(relatedRes.data.products);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [shopUsername, productSlug]);
  //Watching
  const [watching, setWatching] = useState(
    Math.floor(Math.random() * 10) + 5 // random between 5–15
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setWatching((prev) => {
        let change = Math.random() > 0.5 ? 1 : -1;
        let newCount = prev + change;
        if (newCount < 5) newCount = 5;
        if (newCount > 20) newCount = 20;
        return newCount;
      });
    }, 5000); // update every 5 sec
    return () => clearInterval(interval);
  }, []);

  //Liked actions
  const [likedItems, setLikedItems] = useState([]);
  const toggleLike = (itemId) => {
    let updatedLikes = [...likedItems];

    if (likedItems.includes(itemId)) {
      updatedLikes = updatedLikes.filter((id) => id !== itemId);
    } else {
      updatedLikes.push(itemId);
    }

    setLikedItems(updatedLikes);
    localStorage.setItem("likedItems", JSON.stringify(updatedLikes));
  };
  useEffect(() => {
    const storedLikes = JSON.parse(localStorage.getItem("likedItems")) || [];
    setLikedItems(storedLikes);
  }, []);
  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (!product)
    return <div className="text-center py-10">Product not found</div>;

  return (
    <div className="max-w-[1300px] relative min-h-auto mx-auto">
      {/* 🔝 Sticky Navbar */}
      {/* <div className="sticky top-0 z-150">
        <Navbar Shop={Shop} Categories={Categories} />
      </div> */}

      <div className="details h-full">
        {/* 🔹 Product Details Section */}
        <ProductDetail
          product={product}
          Shop={Shop}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
          updateQuantity={updateQuantity}
          getItemQuantity={getItemQuantity}
          likedItems={likedItems}
          toggleLike={toggleLike}
          watching={watching}
          Categories={Categories}
        />
      </div>
      {/* 🔹 Category Products */}
      <div className="max-w-[1300px] mx-auto px-0 py-0">
        <AnimatePresence>
          <motion.div
            // key={categorySlug}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <AllProducts
              Categories={Categories}
              Items={relatedProducts}
              // activeCategory={activeCategory}
              // setActiveCategory={setActiveCategory}
              CategoryName={CategoryName}
              onAddToCart={(item) => console.log("Add to cart:", item)}
            />
          
            {relatedProducts.length > 0 && Categories.length > 0 ? (
              <>
                <div className="footer">
                  <StoreFooter Shop={Shop} />
                </div>
              </>
            ) : (
              ""
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProductPage;
