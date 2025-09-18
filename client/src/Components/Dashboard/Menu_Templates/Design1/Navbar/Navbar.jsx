import React, { useContext, useState, useEffect } from "react";
import { Search, X, ShoppingCart, Heart, Link2, User } from "lucide-react";
import "./Navbar.scss";
import { TbCategory } from "react-icons/tb";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import { useParams } from "react-router-dom";
const Navbar = ({
  Items,
  Shop,
  hideTitle,
  setHideTitle,
  Categories,
  setshowBillModal,
  setShowWishList,
  setOpenCart,
  showBillModal,
}) => {
  let { totalItems } = useContext(AppContext);
  let navigate = useNavigate();
  const { categorySlug } = useParams(); // 👈 get category from URL
  const [category, setCategory] = useState("All Category");
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchHistory, setSearchHistory] = useState(
    JSON.parse(localStorage.getItem("searchHistory") || "[]")
  );
  // ✅ Keep state in sync with URL param
  useEffect(() => {
    if (categorySlug) {
      setCategory(categorySlug);
    } else {
      setCategory("all");
    }
  }, [categorySlug]);
  // Real-time filter (call this in useEffect or pass to parent to filter products)
  const filteredProducts = Items?.filter((item) => {
    // ✅ Match category (skip if "All")
    const inCategory =
      category === "All" ||
      item.parentCategoryName === category ||
      item.subCategoryName === category;

    // ✅ Match search term
    const inSearch = item.itemName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return inCategory && inSearch;
  });

  // ✅ Save search term history
  const handleSearch = () => {
    if (!searchTerm.trim()) return;
    const updatedHistory = [
      searchTerm,
      ...searchHistory.filter((t) => t !== searchTerm),
    ].slice(0, 10); // keep last 10
    setSearchHistory(updatedHistory);
    localStorage.setItem("searchHistory", JSON.stringify(updatedHistory));
  };
  const goToShopHome = () => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    if (hostname === "localhost" || hostname === "onlineshop4u.in") {
      // ✅ Path-based shop (localhost or main domain)
      navigate(`/${Shop.shopUsername}`);
    } else {
      // ✅ Subdomain or custom domain → just go to root ("/")
      navigate("/");
    }
  };

  return (
    <div className="navbar_container shadow-xs bg-white  max-w-[1300px] mx-auto px-1">
      {/* ---------- Top Bar ---------- */}
      <nav className="w-full border-b border-gray-100 shadow-lg">
        <div className="container mx-auto flex items-center justify-between px-0 sm:px-3 ">
          {/* Left: Logo & Title */}
          <div
            className="flex items-center space-x-3 sm:space-x-2 cursor-pointer"
            onClick={() => {
              goToShopHome();
            }}
          >
            <img
              src={Shop?.logo?.url ? Shop?.logo?.url : null}
              alt="Logo"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-contain my-auto cursor-pointer"
            />
            <div className="leading-tight">
              <h1 className="font-semibold text-sm sm:text-lg">
                {Shop?.shopName || ""}
              </h1>
              <p className="text-xs sm:text-sm text-gray-500">
                {Shop?.type || ""}
              </p>
            </div>
          </div>

          {/* Middle: Search Bar (Desktop only) */}
          <div className="hidden md:flex flex-1 mx-6">
            <div className="flex w-full max-w-2xl border border-gray-300 rounded-md overflow-hidden shadow-sm relative bg-white">
              <select
                value={category}
                onChange={(e) => {
                  const value = e.target.value;
                  setCategory(value);

                  const hostname = window.location.hostname
                    .replace(/^www\./, "")
                    .toLowerCase();

                  if (
                    hostname === "localhost" ||
                    hostname === "onlineshop4u.in"
                  ) {
                    // ✅ Path-based shop
                    if (value === "all") {
                      navigate(`/${Shop.shopUsername}`);
                    } else {
                      navigate(`/${Shop.shopUsername}/category/${value}`);
                    }
                  } else {
                    // ✅ Subdomain or custom domain → no shopUsername in path
                    if (value === "all") {
                      navigate(`/`);
                    } else {
                      navigate(`/${Shop.shopUsername}/category/${value}`);
                    }
                  }
                }}
                className="px-3 py-3 border-r border-gray-300 bg-gray-50 text-sm outline-none text-gray-700"
              >
                <option value="all">All Products</option>
                {Categories?.map((cat, index) => (
                  <option key={index} value={cat.slug}>
                    {cat.categoryName}
                  </option>
                ))}
              </select>

              {/* Input box */}
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                onFocus={() => setHideTitle(true)}
                onBlur={() => setHideTitle(false)}
                type="text"
                placeholder="I am searching for..."
                className="flex-1 px-4 py-2 outline-none text-sm placeholder:text-gray-400"
              />

              {/* Search button */}
              <button
                onClick={handleSearch}
                className="bg-[#80AB5E] px-4 text-white flex items-center justify-center"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* 🔹 Search suggestions/history */}
              {searchTerm.length === 0 && searchHistory.length > 0 && (
                <div className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-b-md shadow-sm z-10">
                  {searchHistory.map((term, i) => (
                    <div
                      key={i}
                      onClick={() => setSearchTerm(term)}
                      className="px-4 py-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-100"
                    >
                      {term}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Icons */}
          <div className="flex items-center space-x-4 sm:space-x-6 text-xl pr-2 md:pr-0">
            {/* <div className="relative bg-purple-200 p-1.5 sm:p-2 rounded-sm">
              <Link2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500 cursor-pointer" />
            </div> */}

            <div className="relative bg-red-200 p-1.5 sm:p-2 rounded-sm">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
              <span
                className="absolute -top-1 -right-2 bg-white w-4 h-4 rounded-full flex justify-center place-items-center text-xs sm:text-sm text-red-600 cursor-pointer"
                onClick={() => setShowWishList(true)}
              >
                0
              </span>
            </div>

            <div
              className="relative bg-green-200 p-1.5 sm:p-2 rounded-sm cursor-pointer"
              onClick={() => setshowBillModal(!showBillModal)}
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
              <span className="absolute -top-1 -right-1 text-xs sm:text-sm text-green-600 -right-2 bg-white w-4 h-4 rounded-full flex justify-center place-items-center">
                {totalItems || 0}
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* ---------- Mobile Floating Search ---------- */}
      {/* <div className="md:hidden">
        {!showSearch ? (
    
          <button
            onClick={() => setShowSearch(true)}
            className="fixed top-3 right-30 bg-blue-600 text-white p-1 rounded-full shadow-lg z-50"
          >
            <Search className="h-7 w-7" />
          </button>
        ) : (
         
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t  border-gray-300 shadow-lg px-3 py-2 z-50 flex items-center space-x-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-2 py-2 border border-gray-300 rounded bg-gray-50 text-xs outline-none"
            >
              {Categories.map((cat, index) => (
                <option key={index} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              onFocus={() => setHideTitle(true)}
              onBlur={() => setHideTitle(false)}
              type="text"
              placeholder="Search..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded text-xs outline-none placeholder:text-gray-400"
            />
            <button
              onClick={() => setShowSearch(false)}
              className="bg-red-500 text-white p-2 rounded"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div> */}
    </div>
  );
};

export default Navbar;
