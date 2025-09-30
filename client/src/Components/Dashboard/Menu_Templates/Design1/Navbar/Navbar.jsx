import React, { useContext, useState, useEffect } from "react";
import { Search, ShoppingCart, Heart } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
import UserDetail from "./UserDetail";
import GuestDropdown from "./GuestDropDown";
import "./Navbar.scss";
const Navbar = ({
  Shop,
  Categories,
  setshowBillModal,
  setShowWishList,
  showBillModal,
  searchTerm,
  setSearchTerm,
}) => {
  const navigate = useNavigate();
  const { categorySlug } = useParams();
  let { totalItems, backendUrl, client, setClient, count } =
    useContext(AppContext);
  const [category, setCategory] = useState("All Category");
  const loading = !Shop || !Categories; // ✅ Skeleton condition

  useEffect(() => {
    if (categorySlug) setCategory(categorySlug);
    else setCategory("all");
  }, [categorySlug]);

  useEffect(() => {
    // ✅ Fetch client info
    axios
      .get(`${backendUrl}/api/clientAuth/me`, {
        withCredentials: true,
      })
      .then((res) => setClient(res.data.client))
      .catch(() => setClient(null));
  }, []);
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  // Compute paths safely
  const homePath =
    hostname === "localhost" || hostname === "onlineshop4u.in"
      ? Shop?.shopUsername
        ? `/${Shop.shopUsername}`
        : "/"
      : "/";
  return (
    <div className="navbar_container bg-white max-w-[1300px] mx-auto px-0">
      <nav className="w-full border-b border-gray-100 shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-2 sm:px-4 md:px-0">
          {/* Left: Logo & Title */}
          {loading ? (
            <div className="flex items-center space-x-2 sm:space-x-3 animate-pulse">
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-gray-200" />
              <div className="flex flex-col gap-1">
                <div className="w-20 sm:w-24 h-4 bg-gray-200 rounded" />
                <div className="w-14 sm:w-16 h-3 bg-gray-200 rounded" />
              </div>
            </div>
          ) : (
            <div
              className="flex items-center space-x-2 sm:space-x-3 cursor-pointer"
              onClick={() => navigate(homePath)}
            >
              <img
                src={Shop?.logo?.url || ""}
                alt="Logo"
                className="w-11 h-11 sm:w-14 sm:h-14 rounded-full object-contain cursor-pointer"
              />
              <div className="leading-tight">
                <h1 className="font-semibold text-sm sm:text-lg">
                  {Shop?.shopName}
                </h1>
                <p className="text-xs sm:text-sm text-gray-500">{Shop?.type}</p>
              </div>
            </div>
          )}

          {/* Middle: Search Bar */}
          <div className="flex-1 mx-2 sm:mx-4 md:mx-6">
            {loading ? (
              <div className="hidden md:flex w-full max-w-2xl h-10 bg-gray-200 rounded-md animate-pulse" />
            ) : (
              <div className="hidden md:flex w-full max-w-2xl border border-gray-300 rounded-md overflow-hidden">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="px-3 py-2 border-r border-gray-300 bg-gray-50 text-sm outline-none text-gray-700"
                >
                  <option value="all">All Products</option>
                  {Categories?.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.categoryName}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="I am searching for..."
                  className="flex-1 px-4 py-2 outline-none text-sm placeholder:text-gray-400"
                />
                <button className="bg-[#80AB5E] px-4 text-white flex items-center justify-center">
                  <Search className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4 sm:space-x-4">
            {loading ? (
              <div className="flex space-x-2 sm:space-x-3 animate-pulse">
                <div className="w-6 h-6 sm:w-5 sm:h-5 rounded-full bg-gray-200" />
                <div className="w-6 h-6 sm:w-5 sm:h-5 rounded-full bg-gray-200" />
                <div className="w-6 h-6 sm:w-5 sm:h-5 rounded-full bg-gray-200" />
              </div>
            ) : (
              <>
                {/* Wishlist */}
                <div
                  className="relative bg-orange-200 p-1.5 sm:p-2 rounded-sm cursor-pointer"
                  onClick={() => navigate(`/${Shop?.shopUsername}/wishlist`)}
                >
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
                  <span className="absolute -top-1 -right-2 bg-white w-4 h-4 rounded-full flex justify-center items-center text-xs sm:text-sm text-orange-500">
                    {count || 0}
                  </span>
                </div>

                {/* Cart */}
                <div
                  className="relative bg-green-200 p-1.5 sm:p-2 rounded-sm cursor-pointer"
                  onClick={() => setshowBillModal(!showBillModal)}
                >
                  <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="absolute -top-1 -right-2 bg-white w-4 h-4 rounded-full flex justify-center items-center text-xs sm:text-sm text-green-600">
                    {totalItems || 0}
                  </span>
                </div>

                {/* User */}
                <div className="relative">
                  {client ? (
                    <UserDetail client={client} Shop={Shop} />
                  ) : (
                    <GuestDropdown Shop={Shop} />
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
