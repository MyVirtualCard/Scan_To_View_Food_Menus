import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../../../../../Context/Global_Context";
import Navbar from "../Navbar/Navbar";
import AllProducts from "../AllProducts/AllProducts";

const CategoryPage = () => {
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

  // Fetch general shop data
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
        setCategories(res.data?.categories || []);
      } catch (err) {
        console.error("❌ Fetch error:", err);
        setError("Failed to load shop data.");
      } finally {
        setLoading(false);
      }
    };

    fetchShopData();
  }, [backendUrl]);

  // Fetch category-specific items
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
          setCategoryName(data?.category?.categoryName)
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
  }, [backendUrl, shopUsername, categorySlug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <p className="text-gray-500 text-lg animate-pulse">Loading products...</p>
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

  if (!category || Items.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-[70vh]">
        <p className="text-gray-500 text-lg mb-2">No products found in this category.</p>
        <p className="text-gray-400">Try selecting a different category.</p>
      </div>
    );
  }

  return (
    <>
      <Navbar Shop={Shop}   Categories={Categories} className="max-w-[1300px]" />
      <div className="max-w-[1300px] mx-auto px-4 py-8">
        <h1 className="text-2xl font-semibold mb-6">{category?.name}</h1>
        <AllProducts
          Categories={Categories}
          Items={Items}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          CategoryName={CategoryName}
          onAddToCart={(item) => console.log("Add to cart:", item)}
        />
      </div>
    </>
  );
};

export default CategoryPage;
