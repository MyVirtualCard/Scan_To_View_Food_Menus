import React, { useContext, useState, useEffect } from "react";
import { Search, ShoppingCart, Heart, Menu, X } from "lucide-react";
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
  showBillModal,
  searchTerm,
  setSearchTerm,
}) => {
  const navigate = useNavigate();
  const { categorySlug } = useParams();
  const { totalItems, backendUrl, client, setClient, count } =
    useContext(AppContext);

  const [category, setCategory] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const loading = !Shop || !Categories;

  useEffect(() => {
    if (categorySlug) setCategory(categorySlug);
    else setCategory("all");
  }, [categorySlug]);

  useEffect(() => {
    axios
      .get(`${backendUrl}/api/clientAuth/me`, { withCredentials: true })
      .then((res) => setClient(res.data.client))
      .catch(() => setClient(null));
  }, []);

  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
  const homePath =
    hostname === "localhost" || hostname === "onlineshop4u.in"
      ? Shop?.shopUsername
        ? `/${Shop.shopUsername}`
        : "/"
      : "/";

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <nav className="max-w-[1500px] mx-auto flex items-center justify-between px-3 sm:px-6 py-2">
        {/* Left: Logo & Name */}
        {loading ? (
          <div className="flex items-center gap-3 animate-pulse">
            <div className="w-10 h-10 bg-gray-200 rounded-full" />
            <div className="flex flex-col gap-1">
              <div className="w-20 h-3 bg-gray-200 rounded" />
              <div className="w-12 h-3 bg-gray-200 rounded" />
            </div>
          </div>
        ) : (
          <div
            onClick={() => navigate(homePath)}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer"
          >
            <img
              src={Shop?.logo?.url || ""}
              alt="logo"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-contain border border-gray-100"
            />
            <div>
              <h1 className="font-semibold text-gray-800 text-base sm:text-lg">
                {Shop?.shopName}
              </h1>
              <p className="text-xs text-gray-500">{Shop?.type}</p>
            </div>
          </div>
        )}

        {/* Middle: Search + Category (Desktop Only) */}
        <div className="hidden md:flex flex-1 justify-center px-4">
          {loading ? (
            <div className="w-full max-w-xl h-10 bg-gray-200 rounded-md animate-pulse" />
          ) : (
            <div className="flex items-center w-full max-w-xl border border-gray-300 rounded-lg overflow-hidden bg-white">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-3 py-2 border-r border-gray-200 bg-gray-50 text-sm text-gray-600 outline-none"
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
                className="flex-1 px-4 py-2 text-sm outline-none"
              />
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 flex items-center justify-center">
                <Search className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-3 sm:gap-4">
          {loading ? (
            <div className="flex gap-3 animate-pulse">
              <div className="w-6 h-6 bg-gray-200 rounded-full" />
              <div className="w-6 h-6 bg-gray-200 rounded-full" />
              <div className="w-6 h-6 bg-gray-200 rounded-full" />
            </div>
          ) : (
            <>
              {/* Wishlist */}
              <div
                onClick={() => navigate(`/${Shop?.shopUsername}/wishlist`)}
                className="relative p-2 rounded-md hover:bg-orange-100 transition cursor-pointer"
              >
                <Heart className="w-5 h-5 text-orange-500" />
                {count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                    {count}
                  </span>
                )}
              </div>

              {/* Cart */}
              <div
                onClick={() => setshowBillModal(!showBillModal)}
                className="relative p-2 rounded-md hover:bg-green-100 transition cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5 text-green-600" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-green-600 text-white text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>

              {/* User */}
              <div className="hidden sm:block">
                {client ? (
                  <UserDetail client={client} Shop={Shop} />
                ) : (
                  <GuestDropdown Shop={Shop} />
                )}
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="block md:hidden p-2 rounded-md hover:bg-gray-100 transition"
              >
                {menuOpen ? (
                  <X className="h-6 w-6 text-gray-700" />
                ) : (
                  <Menu className="h-6 w-6 text-gray-700" />
                )}
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && !loading && (
        <div className="md:hidden bg-white border-t border-gray-100 p-3 animate-slideDown">
          {/* Search */}
          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden mb-3">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="flex-1 px-3 py-2 text-sm outline-none"
            />
            <button className="bg-green-600 px-3 py-2 text-white">
              <Search className="h-5 w-5" />
            </button>
          </div>

          {/* Categories */}
          <div className="mb-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-gray-50"
            >
              <option value="all">All Categories</option>
              {Categories?.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.categoryName}
                </option>
              ))}
            </select>
          </div>

          {/* User Section */}
          <div className="mt-2">
            {client ? (
              <UserDetail client={client} Shop={Shop} />
            ) : (
              <GuestDropdown Shop={Shop} />
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
