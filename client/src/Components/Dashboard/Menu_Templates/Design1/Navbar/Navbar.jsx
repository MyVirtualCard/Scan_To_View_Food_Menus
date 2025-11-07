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
    <div className="navbar1_container max-w-[1500px] bg-white shadow-sm border-b border-gray-300">
  <nav className="max-w-[1500px] mx-auto flex items-center justify-between px-2 sm:px-6 py-2 md:py-3 gap-3">
    
    {/* LEFT — Logo & Shop Name */}
    {loading ? (
      <div className="flex items-center space-x-3 animate-pulse">
        <div className="w-12 h-12 rounded-full bg-gray-200" />
        <div className="flex flex-col gap-1">
          <div className="w-24 h-4 bg-gray-200 rounded" />
          <div className="w-16 h-3 bg-gray-200 rounded" />
        </div>
      </div>
    ) : (
      <div
        className="flex items-center space-x-3 cursor-pointer"
        onClick={() => navigate(homePath)}
      >
        <img
          src={Shop?.logo?.url || ""}
          alt="Logo"
          className="w-12 h-12 md:w-15 md:h-15 rounded-full object-cover"
        />
        <div className="leading-tight block sm:block">
          <h1 className="font-semibold text-sm sm:text-lg text-gray-800">
            {Shop?.shopName}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">{Shop?.type}</p>
        </div>
      </div>
    )}

    {/* CENTER — Search Bar */}
    <div className="flex-1 hidden md:flex justify-center">
      {loading ? (
        <div className="w-full max-w-2xl h-10 bg-gray-200 rounded-md animate-pulse" />
      ) : (
        <div className="w-full max-w-2xl flex border border-gray-300 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-[#80AB5E] transition-all">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 border-r border-gray-200 bg-gray-50 text-sm outline-none text-gray-700 hover:bg-gray-100"
          >
            <option value="all">All</option>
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
            placeholder="Search for products..."
            className="flex-1 px-4 py-2 outline-none text-sm text-gray-700 placeholder:text-gray-400"
          />
          <button className="bg-[#80AB5E] px-5 flex items-center justify-center hover:bg-[#6c964e] transition">
            <Search className="h-5 w-5 text-white" />
          </button>
        </div>
      )}
    </div>

    {/* RIGHT — Icons */}
    <div className="flex items-center gap-3 sm:gap-4">
      {loading ? (
        <div className="flex gap-2 animate-pulse">
          <div className="w-6 h-6 rounded-full bg-gray-200" />
          <div className="w-6 h-6 rounded-full bg-gray-200" />
          <div className="w-6 h-6 rounded-full bg-gray-200" />
        </div>
      ) : (
        <>
          {/* Wishlist */}
          <div
            className="relative bg-orange-100 p-2 rounded-md cursor-pointer hover:bg-orange-200 transition"
            onClick={() => navigate(`/${Shop?.shopUsername}/wishlist`)}
          >
            <Heart className="w-5 h-5 text-orange-500" />
            <span className="absolute -top-1.5 -right-1.5 bg-white w-4 h-4 rounded-full flex justify-center items-center text-[10px] font-medium text-orange-500 shadow-sm">
              {count || 0}
            </span>
          </div>

          {/* Cart */}
          <div
            className="relative bg-green-100 p-2 rounded-md cursor-pointer hover:bg-green-200 transition"
            onClick={() => setshowBillModal(!showBillModal)}
          >
            <ShoppingCart className="w-5 h-5 text-green-600" />
            <span className="absolute -top-1.5 -right-1.5 bg-white w-4 h-4 rounded-full flex justify-center items-center text-[10px] font-medium text-green-600 shadow-sm">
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
  </nav>

  {/* MOBILE SEARCH BAR */}
  <div className=" hidden md:hidden px-3 pb-2">
    {!loading && (
      <div className="w-full flex border border-gray-300 rounded-md overflow-hidden">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products..."
          className="flex-1 px-3 py-2 text-sm outline-none"
        />
        <button className="bg-[#80AB5E] px-4 flex items-center justify-center">
          <Search className="h-5 w-5 text-white" />
        </button>
      </div>
    )}
  </div>
</div>

  );
};

export default Navbar;
