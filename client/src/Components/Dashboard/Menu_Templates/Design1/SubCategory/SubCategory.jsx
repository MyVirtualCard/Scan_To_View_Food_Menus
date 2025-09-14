import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../../../../../Context/Global_Context";
import Navbar from "../Navbar/Navbar";
import AllProducts from "../AllProducts/AllProducts";

const SubCategoryPage = () => {
  const { backendUrl } = useContext(AppContext);
  const { shopUsername, categorySlug, subSlug } = useParams();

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
        const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
        let apiUrl = "";

        if (hostname === "localhost" || hostname === "onlineshop4u.in") {
          const pathSegment = window.location.pathname.split("/").filter(Boolean)[0];
          if (!pathSegment) throw new Error("Shop path not provided");
          apiUrl = `${backendUrl}/api/alldata/${pathSegment}`;
        } else {
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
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
          `${backendUrl}/api/alldata/${shopUsername}/category/${categorySlug}/${subSlug}`
        );

        if (data.success) {
          setSubCategory(data.subCategory);
          setItems(data.items || []);
          setActiveCategory(data.subCategory?._id || null);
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
  }, [backendUrl, shopUsername, categorySlug, subSlug]);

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

  if (!subCategory || Items.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-[70vh]">
        <p className="text-gray-500 text-lg mb-2">No products found in this subcategory.</p>
      </div>
    );
  }

  return (
    <>
      <Navbar Shop={Shop} className="max-w-[1300px]" />
      <div className="max-w-[1300px] mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">
          {subCategory?.name || subCategory?.categoryName}
        </h2>

        <AllProducts
          Categories={Categories}
          Items={Items}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          onAddToCart={(item) => console.log("Add to cart:", item)}
        />
      </div>
    </>
  );
};

export default SubCategoryPage;
