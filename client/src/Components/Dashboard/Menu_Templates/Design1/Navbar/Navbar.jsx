import React, { useContext, useState, useEffect } from "react";
import {
  Search,
  X,
  ShoppingCart,
  Heart,
  Link2,
  User,
  User2,
} from "lucide-react";
import "./Navbar.scss";
import { TbCategory } from "react-icons/tb";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import { useParams } from "react-router-dom";
import Cookies from "js-cookie";
import axios from "axios";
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
  let { totalItems, backendUrl, client, setClient } = useContext(AppContext);
  let navigate = useNavigate();
  const { categorySlug } = useParams(); // 👈 get category from URL
  const [category, setCategory] = useState("All Category");
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchHistory, setSearchHistory] = useState(
    JSON.parse(localStorage.getItem("searchHistory") || "[]")
  );
  const handleNavigateSignup = () => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    if (hostname === "localhost" || hostname === "onlineshop4u.in") {
      // 👉 Subpath model: /shopUsername/signup
      navigate(`/${Shop?.shopUsername}/signup`);
    } else {
      // 👉 Custom domain model: /signup
      navigate(`/${Shop?.shopUsername}/signup`);
    }
  };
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

  const [showMenu, setShowMenu] = useState(false);

  // ✅ On load check clientToken
  useEffect(() => {
    axios
      .get(`${backendUrl}/api/clientAuth/me`, {
        withCredentials: true,
      })
      .then((res) => {
        console.log(res), setClient(res.data.client);
      })
      .catch((err) => {
        console.log(err), setClient(null);
      });
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post(
        `${backendUrl}/api/clientAuth/logout`,
        {},
        { withCredentials: true }
      );
      Cookies.remove("clientToken");
      setClient(null);
      setShowMenu(false);
      navigate(`/${Shop?.shopUsername}`); // back home
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <div className="navbar_container shadow-xs bg-white  max-w-[1300px] mx-auto px-1">
      {/* ---------- Top Bar ---------- */}
      <nav className="w-full border-b border-gray-100 shadow-sm">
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

          {/* Right Section */}
          <div className="flex items-center space-x-4 sm:space-x-6 text-xl pr-2 md:pr-0">
            {/* Wishlist */}
            <div className="relative bg-red-200 p-1.5 sm:p-2 rounded-sm">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
              <span
                className="absolute -top-1 -right-2 bg-white w-4 h-4 rounded-full flex justify-center place-items-center text-xs sm:text-sm text-red-600 cursor-pointer"
                onClick={() => setShowWishList(true)}
              >
                0
              </span>
            </div>

            {/* Cart */}
            <div
              className="relative bg-green-200 p-1.5 sm:p-2 rounded-sm cursor-pointer"
              onClick={() => setshowBillModal(!showBillModal)}
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
              <span className="absolute -top-1 text-xs sm:text-sm text-green-600 -right-2 bg-white w-4 h-4 rounded-full flex justify-center place-items-center">
                {totalItems || 0}
              </span>
            </div>

            {/* User / Client */}
            <div className="relative">
              {!client ? (
                <div
                  className="bg-gray-200 p-1.5 sm:p-2 rounded-full cursor-pointer"
                  onClick={ handleNavigateSignup}
                >
                  <User2 className="w-7 h-7 sm:w-8 sm:h-8 text-gray-500" />
                </div>
              ) : (
                <div>
                  <div
                    className="h-full  cursor-pointer flex justify-center items-center place-items-center space-x-1"
                    onClick={() => navigate(`/${Shop?.shopUsername}/orders`)}
                  >
                    <img
                      src="https://img.freepik.com/premium-photo/color-user-icon-white-background_961147-8.jpg?uid=R128523969&ga=GA1.1.797873182.1752061799&semt=ais_incoming&w=740&q=80"
                      alt="logo"
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex place-items-center justify-center"
                    />

                    <div className="hidden sm:block details h-full">
                      <span className="hidden sm:inline text-gray-700 font-medium text-[0.9rem]">
                        {client?.name?.split(" ")[0]}
                      </span>
                      <div className="span text-[0.9rem]  text-gray-700 font-medium">
                        {client?.phone?.split(" ")[0]}
                      </div>
                    </div>
                  </div>

                  {showMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg border border-gray-200 z-50">
                      <div className="px-4 py-2 text-gray-700 border-b">
                        Hi, {client.name.split(" ")[0]}
                      </div>
                      <button
                        onClick={() => navigate("/account")}
                        className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-100"
                      >
                        My Account
                      </button>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
