import React, { useContext, useState, useEffect, useRef } from "react";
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
import { FaChevronDown } from "react-icons/fa";
import UserDetail from "./UserDetail";
import { FaUser, FaBell, FaShoppingCart } from "react-icons/fa";
import GuestDropdown from "./GuestDropDown";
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

  const [searchTerm, setSearchTerm] = useState("");
  const [guestDropdown, setGuestDropdown] = useState(false);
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
        console.log(res.data), setClient(res.data.client);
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
    <div className="navbar_container bg-white  max-w-[1300px] mx-auto px-0">
      {/* ---------- Top Bar ---------- */}
      <nav className="w-full border-b border-gray-100 shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-0 sm:px-0 ">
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
          <div className="flex items-center space-x-4 sm:space-x-6 text-xl pr-0 md:pr-0">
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
              {client ? (
                <UserDetail client={client} Shop={Shop} />
              ) : (
        <GuestDropdown Shop={Shop}/>
              )}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
