import React, { useState, useRef } from "react";
import "./styles/Template13.scss";
import { GiBeachBag } from "react-icons/gi";
import Slider from "react-slick";
import { useEffect } from "react";
import axios from "axios";
import { useContext } from "react";
import { IoCartOutline } from "react-icons/io5";
import { AppContext } from "../../../../Context/Global_Context";
import { Search } from "lucide-react"; // or any icon from react-icons
import { GoArrowRight } from "react-icons/go";
import { BsEmojiDizzy, BsEmojiFrown } from "react-icons/bs";
import { IoMdHeartEmpty } from "react-icons/io";
import { IoMdHeart } from "react-icons/io";
import { GiLockedHeart } from "react-icons/gi";
import { BsEmojiAstonished } from "react-icons/bs";
import { FaWindowClose } from "react-icons/fa";
import {
  FaArrowDown,
  FaArrowLeft,
  FaArrowRight,
  FaBan,
  FaCartPlus,
  FaCheck,
  FaHandPointDown,
  FaHandPointLeft,
  FaHandPointRight,
  FaL,
  FaWhatsapp,
} from "react-icons/fa6";
import CartDrawer from "./Cart/CartDrawer";
import { BsCartCheck } from "react-icons/bs";
import { useFormik } from "formik";
import * as Yup from "yup";
import TemplateLoader from "./Loader/TemplateLoader";
import { PiCookingPotFill } from "react-icons/pi";
import { useReactToPrint } from "react-to-print";
import { IoMdArrowDropleft, IoMdArrowDropright } from "react-icons/io";
import Bill from "./Bill";
import CartSideBar from "./Cart/CartSideBar";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import BannerSlideshow from "./BannerSlideShow";
import { FcShop } from "react-icons/fc";
import { FiSearch } from "react-icons/fi";
import MenuCard from "./Helmet/helmet";
import SingleProduct from "./Template_Containers/SingleProduct";
import { NavLink } from "react-router-dom";

const Template13 = () => {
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
  const billRef = useRef();
  const searchRef = useRef();
  const [loading, setLoading] = useState(true); // loader state
  let [Categories, setCategories] = useState([]);
  let [Items, setItems] = useState([]);
  let [Shop, setShop] = useState([]);
  const [shuffledItems, setShuffledItems] = useState([]);
  let [SpecificCategoryItems, setSpecificCategoryItems] = useState([]);
  let [ItemsPopup, setItemPopup] = useState(false);

  //Cart
  let [OpenCart, setOpenCart] = useState(false);
  let [showModal, setshowModal] = useState(false);
  let [showAddressInput, setShowAddressInput] = useState(false);

  //Serach Bar states
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState([]);
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const pathname = window.location.pathname.split("/")[1];
  //       const res = await axios.get(`${backendUrl}/api/alldata/${pathname}`);
  //       setItems(res.data.allItems);
  //       setShop(res.data.shop);
  //       setCategories(res.data?.categories);
  //     } catch (err) {
  //       console.error("Fetch error:", err);
  //     } finally {
  //       setLoading(false); // stop loader after fetch (success or fail)
  //     }
  //   };

  //   fetchData();
  // }, []);

// useEffect(() => {
//   const fetchShopData = async () => {
//     try {
//       const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
//       const pathnameSegments = window.location.pathname.split("/").filter(Boolean);

//       let apiUrl = "";

//       // ------------------------
//       // 1️⃣ Localhost / dev
//       // ------------------------
//       if (hostname === "localhost") {
//         if (pathnameSegments.length > 0) {
//           apiUrl = `${backendUrl}/api/alldata/${pathnameSegments[0]}`;
//         } else {
//           console.error("❌ Localhost requires shop path");
//           return;
//         }
//       }
//       // ------------------------
//       // 2️⃣ Main domain path (onlineshop4u.in/arun)
//       // ------------------------
//       else if (hostname === "onlineshop4u.in") {
//         if (pathnameSegments.length > 0) {
//           apiUrl = `${backendUrl}/api/alldata/${pathnameSegments[0]}`;
//         } else {
//           // fallback: root path → resolve subdomain not applicable
//           console.error("❌ Shop path not provided on main domain");
//           return;
//         }
//       }
//       // ------------------------
//       // 3️⃣ Subdomain shop (globalkart.onlineshop4u.in)
//       // ------------------------
//       else if (hostname.endsWith(".onlineshop4u.in")) {
//         apiUrl = `${backendUrl}/api/alldata/`; // backend will detect via resolveShopUsername
//       }
//       // ------------------------
//       // 4️⃣ Custom domain (bazzaroffers.com)
//       // ------------------------
//       else {
//         apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
//       }

//       console.log("🆔 Fetching from API:", apiUrl);

//       const res = await axios.get(apiUrl);

//       setItems(res.data.allItems || []);
//       setShop(res.data.shop || null);
//       setCategories(res.data.categories || []);
//     } catch (err) {
//       console.error("❌ Fetch error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchShopData();
// }, [backendUrl]);
useEffect(() => {
  const fetchShopData = async () => {
    try {
      const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
      const pathnameSegments = window.location.pathname.split("/").filter(Boolean);

      let shopIdentifier = "";
      let apiUrl = "";

      // ------------------------
      // 1️⃣ Localhost / dev
      // ------------------------
      if (hostname === "localhost") {
        if (pathnameSegments.length > 0) {
          shopIdentifier = pathnameSegments[0];
        } else {
          console.error("❌ Localhost requires shop path");
          return;
        }
      }
      // ------------------------
      // 2️⃣ Main domain path (onlineshop4u.in/arun)
      // ------------------------
      else if (hostname === "onlineshop4u.in") {
        if (pathnameSegments.length > 0) {
          shopIdentifier = pathnameSegments[0];
        } else {
          console.error("❌ Shop path not provided on main domain");
          return;
        }
      }
      // ------------------------
      // 3️⃣ Subdomain shop (globalkart.onlineshop4u.in)
      // ------------------------
      else if (hostname.endsWith(".onlineshop4u.in")) {
        shopIdentifier = hostname.split(".")[0]; // "globalkart"
      }
      // ------------------------
      // 4️⃣ Custom domain (bazzaroffers.com)
      // ------------------------
      else {
        shopIdentifier = hostname; // custom domain
      }

      // ------------------------
      // API URL
      // ------------------------
      apiUrl = hostname.endsWith(".onlineshop4u.in") && hostname !== "onlineshop4u.in"
        ? `${backendUrl}/api/alldata/${shopIdentifier}` // subdomain
        : hostname === "onlineshop4u.in" || hostname === "localhost"
        ? `${backendUrl}/api/alldata/${shopIdentifier}` // apex / localhost
        : `${backendUrl}/api/alldata/customShop/${shopIdentifier}`; // custom domain

      console.log("🆔 Fetching from API:", apiUrl);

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
}, [backendUrl]);

  let handleCategoryOnClick = (data) => {
    setItemPopup(true);
    setSpecificCategoryItems(data);
  };
  const popupRef = useRef(null);

  useEffect(() => {
    if (ItemsPopup && popupRef.current) {
      popupRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [ItemsPopup]);

  const GST_RATE = Number(Shop?.gst || 0); // 5% GST
  const gstAmount = (GST_RATE / 100) * totalAmount;
  const grandTotal = Math.floor(totalAmount + gstAmount);

  const formik = useFormik({
    initialValues: {
      name: "",
      whatsapp: "",
      address: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required!"),
      whatsapp: Yup.string()
        .matches(/^\d{10}$/, "Enter a valid 10-digit number!")
        .required("WhatsApp number is required!"),
      address: Yup.string().required("Address is required!"),
    }),
    onSubmit: (values) => {
      cart
        .map(
          (item) =>
            `🧆 ${item.itemName}\nQty: ${item.quantity}\nPrice: ₹${
              item.offerPrice != null
                ? item.offerPrice * item.quantity
                : item.price * item.quantity
            }\n`
        )
        .join("\n");
      const message = `*🛒 New Order*
  
  👤*Name:* ${values.name}
  📞*WhatsApp:* ${values.whatsapp}
  🏠*Address:* ${values.address}
  
  🧾*Order Details:*
  ${cart
    .map(
      (item) =>
        `🍽️ ${item.itemName}\n Qty: ${item.quantity}    Price: ₹${
          item.price * item.quantity
        } | ${
          item.offerPrice != null
            ? `Offer Price: ₹ ${item.offerPrice * item.quantity}`
            : ""
        }`
    )
    .join("\n\n")}
  
  ----------------------------
  🧮 *Price (${totalItems}-Item):* ₹${totalAmount + offerAmount}
  💸 *Discount:* -₹${offerAmount}
  🧮 *Subtotal:* ₹${totalAmount}
  📊 *GST (${Shop?.gst}%):* ₹${Math.floor(gstAmount).toFixed(2)}
  
  🟩 *Grand Total: ₹${grandTotal.toFixed(0)}*`;

      const encodedMessage = encodeURIComponent(message);
      window.open(
        `https://wa.me/+91${Shop?.phone}?text=${encodedMessage}`,
        "_blank"
      );
      // ✅ Clear cart
      setCart([]);

      // ✅ Close modal
      setshowModal(false);

      // ✅ Reset form
      formik.resetForm();
    },
  });

  const [hideMenu, setHideMenu] = useState(false);
  const [hideFooter, setHideFooter] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const isBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight;
      const isTop = window.scrollY === 0;
      setHideMenu(isBottom || isTop); // hide menu at top or bottom
      setHideFooter(isTop); // hide menu at top or bottom
      // setHideMenu(isBottom);
    };

    // Delay initial scroll check until DOM is ready
    setTimeout(() => {
      handleScroll(); // run once on load
    }, 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handlePrint = useReactToPrint({
    content: () => billRef.current,
  });
  const handlePlaceOrder = () => {
    // You can also call your backend here to record the order
    handlePrint();
  };

  const [showBillModal, setshowBillModal] = useState(false);

  ///Get Local Storage Value

  let [RecentOrder, setRecentOrder] = useState([]);
  let [OrderHistory, setOrderHistory] = useState([]);

  useEffect(() => {
    let recentOrder = JSON.parse(localStorage.getItem("recentOrder"));
    setRecentOrder(recentOrder);
    let OrderHistry = JSON.parse(localStorage.getItem("orderHistory"));
    setOrderHistory(OrderHistry);
  }, [localStorage.getItem("recentOrder")]);

  const [showSuggestions, setShowSuggestions] = useState(false);
  const timerRef = useRef(null);

  // Show suggestions when typing
  useEffect(() => {
    if (searchQuery.length > 0) {
      setShowSuggestions(true);

      // Clear previous timeout
      if (timerRef.current) clearTimeout(timerRef.current);

      // Set new timeout to auto-hide after 2 seconds
      timerRef.current = setTimeout(() => {
        setShowSuggestions(false);
      }, 500); // 2000ms = 1s
    } else {
      setShowSuggestions(false);
    }
  }, [searchQuery]);
  useEffect(() => {
    if (searchQuery.length > 0) {
      setShowSuggestions(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setShowSuggestions(false);
      }, 2000);
    } else {
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  const handleSearchClick = (text) => {
    addToRecentSearches(text);
    setSearchQuery(text);
    setShowSuggestions(false);
  };

  const addToRecentSearches = (text) => {
    setRecentSearches((prev) => {
      const updated = [text, ...prev.filter((item) => item !== text)];
      return updated.slice(0, 5); // max 5 recent
    });
  };

  const removeRecentSearch = (item) => {
    setRecentSearches((prev) => prev.filter((i) => i !== item));
  };

  const filteredItems = Items?.filter((item) =>
    item.itemName
      .toLowerCase()
      .split(" ")
      .some((word) => word.startsWith(searchQuery.toLowerCase()))
  );

  useEffect(() => {
    if (Items.length > 0) {
      const uniqueIds = new Set();

      const shuffled = [...Items]
        .sort(() => Math.random() - 0.5)
        .filter((item) => {
          if (!uniqueIds.has(item._id)) {
            uniqueIds.add(item._id);
            return true;
          }
          return false;
        });

      setShuffledItems(shuffled);
    }
  }, [Items]);
  const [hideTitle, setHideTitle] = useState(false);
  const scrollRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  useEffect(() => {
    let scrollInterval;
    let direction = 1; // 1 = right, -1 = left

    const startAutoScroll = () => {
      scrollInterval = setInterval(() => {
        if (!isHovered) {
          const el = scrollRef.current;
          if (!el) return;

          // Auto scroll by 1px
          el.scrollLeft += 1 * direction;

          // Change direction at ends
          if (el.scrollLeft + el.clientWidth >= el.scrollWidth) {
            direction = -1;
          } else if (el.scrollLeft <= 0) {
            direction = 1;
          }
        }
      }, 50); // smoother
    };

    startAutoScroll();

    return () => clearInterval(scrollInterval);
  }, [isHovered]);

  // likes states
  const [likedItems, setLikedItems] = useState([]);
  const [showLikedPopup, setShowLikedPopup] = useState(false);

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
  if (!Shop) return <p>Shop not found</p>;
  return (
    <>
      {loading ? (
        <div className="loader ">
          <TemplateLoader />
        </div>
      ) : (
        <>
          <MenuCard getSpecificData={Shop} />
          <div className="Template13_container">
            {!OpenCart ? (
              <>
                {/* Fixed Nav */}
                <div
                  className="top_nav13"
                  id={`${showBillModal ? "blur" : "unblur"}`}
                >
                  <div className="left">
                    {Shop?.logo?.url ? (
                      <img src={Shop?.logo?.url} />
                    ) : (
                      <img
                        src="data:image/png;base64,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"
                        alt=""
                      />
                    )}

                    {window.innerWidth < 767 ? (
                      !hideTitle && (
                        <div className="title">
                          <h4>{Shop?.shopName}</h4>
                          <small>
                            {Shop?.type == "Both"
                              ? "Both Veg & Non-Veg Hotel"
                              : Shop?.type}
                          </small>
                        </div>
                      )
                    ) : (
                      <div className="title">
                        <h4>{Shop?.shopName}</h4>
                        <small>
                          {Shop?.type == "Both"
                            ? "Both Veg & Non-Veg Hotel"
                            : Shop?.type}
                        </small>
                      </div>
                    )}
                  </div>

                  {window.innerWidth > 767 && (
                    <div className="middle">
                      <div className="relative w-full  mx-auto">
                        <div className="flex items-center bg-white border border-gray-300 rounded-md px-4 py-2 shadow-sm transition-all focus-within:ring-1 focus-within:ring-white">
                          <Search className="text-gray-400  h-full text-2xl" />
                          <input
                            onFocus={() => setHideTitle(true)}
                            onBlur={() => setHideTitle(false)}
                            type="text"
                            value={searchQuery}
                            onChange={(e) => {
                              setSearchQuery(e.target.value);
                            }}
                            className="ml-3 w-full outline-none bg-transparent text-sm placeholder:text-gray-400 text-gray-600 space-x-1"
                            placeholder="Search Your Product...."
                          />
                        </div>

                        {/* Suggestions Dropdown (Optional) */}
                        {/* {searchQuery.length > 0 ? (
                        <div className="absolute top-12 left-0 w-full bg-white rounded-md shadow-lg border z-50 text-gray-600">
                          <ul className="divide-y divide-gray-100 text-sm">
                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                              🔍 Search "{query}"
                            </li>
                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                              Popular: Atta
                            </li>
                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                              Popular: Dal
                            </li>
                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                              Category: Pulses
                            </li>
                          </ul>
                        </div>
                      ) : (
                        ""
                      )} */}
                        {showSuggestions && (
                          <div className="absolute top-12 left-0 w-full bg-white rounded-md shadow-lg border z-50 text-gray-600">
                            <ul className="divide-y divide-gray-100 text-sm">
                              <li
                                onClick={() => handleSearchClick(searchQuery)}
                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                              >
                                🔍 Search "{searchQuery}"
                              </li>

                              <li className="px-4 py-2 text-xs text-gray-400">
                                Recent Searches
                              </li>
                              {recentSearches.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="px-4 py-2 hover:bg-gray-100 flex justify-between items-center"
                                >
                                  <span
                                    onClick={() => handleSearchClick(item)}
                                    className="cursor-pointer flex-1"
                                  >
                                    {item}
                                  </span>
                                  <span
                                    onClick={() => removeRecentSearch(item)}
                                    className="ml-2 text-gray-400 hover:text-red-500 cursor-pointer"
                                  >
                                    ❌
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {window.innerWidth < 767 && hideTitle && (
                    <>
                      <div className="middle">
                        <div className="relative w-full  mx-auto">
                          <div className="flex items-center bg-white border border-gray-300 rounded-md px-4 py-2 shadow-sm transition-all focus-within:ring-1 focus-within:ring-white">
                            <Search className="text-gray-400  h-full text-2xl" />
                            <input
                              onFocus={() => setHideTitle(true)}
                              onBlur={() => setHideTitle(false)}
                              type="text"
                              value={searchQuery}
                              onChange={(e) => {
                                setSearchQuery(e.target.value);
                              }}
                              className="ml-3 w-full outline-none bg-transparent text-sm placeholder:text-gray-400 text-gray-600 space-x-1"
                              placeholder="Search Your Product...."
                            />
                          </div>

                          {/* Suggestions Dropdown (Optional) */}
                          {/* {searchQuery.length > 0 ? (
                        <div className="absolute top-12 left-0 w-full bg-white rounded-md shadow-lg border z-50 text-gray-600">
                          <ul className="divide-y divide-gray-100 text-sm">
                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                              🔍 Search "{query}"
                            </li>
                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                              Popular: Atta
                            </li>
                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                              Popular: Dal
                            </li>
                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                              Category: Pulses
                            </li>
                          </ul>
                        </div>
                      ) : (
                        ""
                      )} */}
                          {showSuggestions && (
                            <div className="absolute top-12 left-0 w-full bg-white rounded-md shadow-lg border z-50 text-gray-600">
                              <ul className="divide-y divide-gray-100 text-sm">
                                <li
                                  onClick={() => handleSearchClick(searchQuery)}
                                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                >
                                  🔍 Search "{searchQuery}"
                                </li>

                                <li className="px-4 py-2 text-xs text-gray-400">
                                  Recent Searches
                                </li>
                                {recentSearches.map((item, idx) => (
                                  <li
                                    key={idx}
                                    className="px-4 py-2 hover:bg-gray-100 flex justify-between items-center"
                                  >
                                    <span
                                      onClick={() => handleSearchClick(item)}
                                      className="cursor-pointer flex-1"
                                    >
                                      {item}
                                    </span>
                                    <span
                                      onClick={() => removeRecentSearch(item)}
                                      className="ml-2 text-gray-400 hover:text-red-500 cursor-pointer"
                                    >
                                      ❌
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  <div className="right">
                    {window.innerWidth < 767 && !hideTitle && (
                      <Search
                        className="  h-full text-2xl"
                        onClick={() => setHideTitle(true)}
                      />
                    )}
                    {likedItems.length > 0 && (
                      <div className="liked relative">
                        <GiLockedHeart
                          onClick={() => setShowLikedPopup(!showLikedPopup)}
                        />
                        {likedItems.length > 0 && (
                          <span className="absolute top-5 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
                            {likedItems.length}
                          </span>
                        )}
                      </div>
                    )}
                    <div className="cart">
                      <button
                        className="cart_icon"
                        onClick={() => setshowBillModal(true)}
                      >
                        <IoCartOutline />
                      </button>

                      <div className="count">
                        <small>{totalItems || 0}</small>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Likes Popup */}
                {showLikedPopup && (
                  <div className="fixed top-20 right-4 w-[90vw] md:w-[70vw] overflow-y-auto z-50 bg-white shadow-2xl  p-4 liked13_container">
                    <div className="close">
                      <FaWindowClose onClick={() => setShowLikedPopup(false)} />
                    </div>
                    <h3 className="text-lg font-semibold mb-3">Liked Items</h3>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 items_container">
                      {(searchQuery.length > 0 ? filteredItems : shuffledItems)
                        .filter((data) => likedItems.includes(data._id))
                        .map((data, index) => (
                          <div key={index}>
                            {data?.showItem && (
                              <div
                                className={`item relative ${
                                  data?.outOfStock && "dullItem"
                                }`}
                              >
                                <div
                                  className="absolute top-1 left-1 text-xl cursor-pointer z-5"
                                  onClick={() => toggleLike(data._id)}
                                >
                                  {likedItems.includes(data._id) ? (
                                    <IoMdHeart className="fullheart" />
                                  ) : (
                                    <IoMdHeartEmpty className="emptyheart" />
                                  )}
                                </div>

                                {/* image */}
                                <div className="image">
                                  {data.ImageType === "Upload_Image" &&
                                    data?.image?.url && (
                                      <img
                                        src={data.image.url}
                                        alt="uploaded"
                                        className="w-auto h-100"
                                      />
                                    )}
                                  {data.ImageType === "Paste_Image_Address" &&
                                    data?.ImageAddress?.length > 0 && (
                                      <img
                                        src={data.ImageAddress}
                                        alt="pasted"
                                        className="w-auto h-100"
                                      />
                                    )}
                                  {data.ImageType === "Icon_Link" &&
                                    data?.IconLink?.length > 0 && (
                                      <img
                                        src={data.IconLink}
                                        alt="icon"
                                        className="icon"
                                      />
                                    )}
                                </div>

                                {/* content */}
                                <div className={`item_content`}>
                                  <div className="title">
                                    <h4>{data?.itemName.slice(0, 30)}</h4>
                                    {Shop?.type == "Pure Veg Hotels" ||
                                    Shop.type == "Non-Veg Specials" ||
                                    Shop.type == "Both" ? (
                                      ""
                                    ) : (
                                      <>
                                        {data.qty > 0 ? (
                                          <div className="quantity_detail">
                                            {/* <small className="text-gray-600">{data.packOf} x {data.qty} {data.unit.slice(0,1).toUpperCase()+data.unit.slice(1,40)}</small> */}
                                            <small className="text-gray-600">
                                              {data.packOf || ""} x{" "}
                                              {data.qty || ""} {data.unit || ""}
                                            </small>
                                          </div>
                                        ) : (
                                          ""
                                        )}
                                      </>
                                    )}
                                  </div>

                                  <div className="detail text-gray-700">
                                    {!data?.outOfStock && (
                                      <div className={`price`}>
                                        {data?.offerPrice ? (
                                          <small className="active">
                                            ₹ {data?.offerPrice}
                                          </small>
                                        ) : (
                                          <small className="active">
                                            ₹ {data?.price}
                                          </small>
                                        )}
                                      </div>
                                    )}

                                    <div
                                      className={`action ${
                                        data?.outOfStock ? "fullwidth" : ""
                                      }`}
                                    >
                                      {data?.outOfStock ? (
                                        <button className="outofstock">
                                          Out Of Stock{" "}
                                          <BsEmojiAstonished className="icon" />
                                        </button>
                                      ) : getItemQuantity(data._id) === 0 ? (
                                        <button
                                          onClick={() => addToCart(data)}
                                          className="add-button"
                                        >
                                          <IoCartOutline className="icon" />
                                          Add
                                        </button>
                                      ) : (
                                        <div className="qty-controls">
                                          <button
                                            onClick={() =>
                                              getItemQuantity(data._id) > 1
                                                ? updateQuantity(
                                                    data._id,
                                                    getItemQuantity(data._id) -
                                                      1
                                                  )
                                                : removeFromCart(data._id)
                                            }
                                            className="qty-btn"
                                          >
                                            –
                                          </button>
                                          <div className="qty-display">
                                            {getItemQuantity(data._id)}
                                          </div>
                                          <button
                                            onClick={() =>
                                              updateQuantity(
                                                data._id,
                                                getItemQuantity(data._id) + 1
                                              )
                                            }
                                            className="qty-btn"
                                          >
                                            +
                                          </button>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                    </div>
                  </div>
                )}
                <div
                  className={`menu_box13 `}
                  id={`${showBillModal ? "blurMenu" : "unblur"}`}
                >
                  {/* Fixed Category */}

                  {Categories.length > 0 ? (
                    <div
                      className={`category8_session ${
                        hideMenu ? "marginadd" : ""
                      }`}
                      onClick={() => setshowBillModal(false)}
                      id={ItemsPopup ? "fixed_at_bottom" : ""}
                    >
                      <div className="category_title">
                        <h4>Shop Categories</h4> &nbsp;
                        <FaArrowDown />
                      </div>
                      <div
                        className="category_lists"
                        ref={scrollRef}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                      >
                        {Categories.map((cat, i) => (
                          <div key={i}>
                            <div
                              className="cursor-pointer list"
                              onClick={() => handleCategoryOnClick(cat)}
                            >
                              <div className="image">
                                {cat.ImageType === "Upload_Image" && (
                                  <>
                                    {cat?.image?.url ? (
                                      <img src={cat?.image?.url} alt="image" />
                                    ) : (
                                      ""
                                    )}
                                  </>
                                )}
                                {cat.ImageType === "Paste_Image_Address" && (
                                  <>
                                    {cat?.ImageAddress.length > 0 ? (
                                      <img
                                        src={cat?.ImageAddress}
                                        alt="image"
                                      />
                                    ) : (
                                      ""
                                    )}
                                  </>
                                )}
                                {cat.ImageType === "Icon_Link" && (
                                  <>
                                    {cat?.IconLink.length > 0 ? (
                                      <img src={cat?.IconLink} alt="icon" />
                                    ) : (
                                      ""
                                    )}
                                  </>
                                )}
                              </div>
                              <div className="title">
                                <small>{cat.categoryName}</small>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                  {/* //Banner */}
                  {searchQuery.length <= 0 && (
                    <>
                      <div
                        className="w-full banner_row"
                        onClick={() => {
                          setshowBillModal(false);
                        }}
                      >
                        <div className="w-full banner ">
                          {/* Banner Slider */}

                          <BannerSlideshow Shop={Shop} />

                          {/* SVG Wave */}

                          {/* SVG Curve Bottom */}
                          {/* <div className="svg">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#0099ff" fill-opacity="1" d="M0,192L26.7,186.7C53.3,181,107,171,160,154.7C213.3,139,267,117,320,117.3C373.3,117,427,139,480,165.3C533.3,192,587,224,640,208C693.3,192,747,128,800,117.3C853.3,107,907,149,960,165.3C1013.3,181,1067,171,1120,170.7C1173.3,171,1227,181,1280,170.7C1333.3,160,1387,128,1413,112L1440,96L1440,0L1413.3,0C1386.7,0,1333,0,1280,0C1226.7,0,1173,0,1120,0C1066.7,0,1013,0,960,0C906.7,0,853,0,800,0C746.7,0,693,0,640,0C586.7,0,533,0,480,0C426.7,0,373,0,320,0C266.7,0,213,0,160,0C106.7,0,53,0,27,0L0,0Z"></path></svg>
                        </div> */}
                        </div>
                      </div>
                    </>
                  )}

                  {/* //checkout sticky nav */}
                  {!showBillModal && (
                    <>
                      {searchQuery.length <= 0 && grandTotal > 0 ? (
                        <div className={`checkout ${hideMenu ? "hide" : ""}`}>
                          <div className="left">
                            <div className="icon">
                              <BsCartCheck />
                            </div>
                            <div className="details">
                              <p>{totalItems} Item</p>
                              <p>₹ {grandTotal}</p>
                            </div>
                          </div>

                          <div className="right">
                            <div className="order">
                              {grandTotal > 0 && (
                                <button
                                  onClick={() => {
                                    handlePlaceOrder(), setshowBillModal(true);
                                  }}
                                >
                                  View Cart <GoArrowRight className="icon" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ) : (
                        ""
                      )}
                    </>
                  )}

                  {/* //Order FormData */}

                  {showModal && (
                    <div className="form">
                      <div
                        className="fixed inset-0 bg-gray-200 bg-opacity-40 flex flex-col justify-center items-center w-full align-middle content-center h-full z-50 min-sm:h-full gap-1.5 max-sm:justify-start p-3"
                        style={{ backgroundColor: "#3a486e" }}
                      >
                        <div className="title text-2xl text-yellow-200">
                          <h4>Place Your Order</h4>
                        </div>
                        <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
                          <h3 className="text-lg font-bold mb-4">
                            Enter Delivery Details
                          </h3>

                          <form
                            onSubmit={formik.handleSubmit}
                            className="space-y-4"
                          >
                            <div>
                              <input
                                name="name"
                                placeholder="Your Name"
                                className="w-full border px-3 py-2 rounded outline-none"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                              />
                              {formik.touched.name && formik.errors.name && (
                                <p className="text-red-500 text-sm">
                                  {formik.errors.name}
                                </p>
                              )}
                            </div>

                            <div>
                              <input
                                name="whatsapp"
                                type="tel"
                                placeholder="WhatsApp Number"
                                className="w-full border px-3 py-2 rounded outline-none"
                                value={formik.values.whatsapp}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                              />
                              {formik.touched.whatsapp &&
                                formik.errors.whatsapp && (
                                  <p className="text-red-500 text-sm">
                                    {formik.errors.whatsapp}
                                  </p>
                                )}
                            </div>

                            <div>
                              <textarea
                                name="address"
                                placeholder="Delivery Address"
                                className="w-full border px-3 py-2 rounded outline-none"
                                rows={3}
                                value={formik.values.address}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                              />
                              {formik.touched.address &&
                                formik.errors.address && (
                                  <p className="text-red-500 text-sm">
                                    {formik.errors.address}
                                  </p>
                                )}
                            </div>

                            <div className="flex justify-end gap-3">
                              <button
                                type="button"
                                onClick={() => setshowModal(false)}
                                className="px-4 py-2 border rounded"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                              >
                                Send Order
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    </div>
                  )}

                  {Items.length > 0 ? (
                    <div
                      className={`items_session ${
                        searchQuery.length > 0 ? "filtered_session" : ""
                      }`}
                      onClick={() => setshowBillModal(false)}
                    >
                      {searchQuery.length <= 0 ? (
                        <div className="item_title">
                          <h4>Choose your Product</h4>
                          <FaArrowDown />
                        </div>
                      ) : (
                        <div className="item_title result">
                          <h4>Showing results for "{searchQuery}"</h4>
                        </div>
                      )}

                      <div className="items_container w-full ">
                        {searchQuery.length > 0 &&
                          filteredItems.length === 0 && (
                            <div className="text-center text-gray-500 ">
                              No items found matching "
                              <strong>{searchQuery}</strong>"
                            </div>
                          )}

                        {(searchQuery.length > 0
                          ? filteredItems
                          : shuffledItems
                        ).map((data) => (
                          <div key={data._id}>
                            {data?.showItem && (
                              <div
                                className={`item ${
                                  data?.outOfStock && "dullItem"
                                }`}
                              >
                                <div
                                  className="absolute top-1 left-1 text-xl cursor-pointer z-5"
                                  onClick={() => toggleLike(data._id)}
                                >
                                  {likedItems.includes(data._id) ? (
                                    <IoMdHeart className="fullheart text-green-700" />
                                  ) : (
                                    <IoMdHeartEmpty className="emptyheart text-green-700" />
                                  )}
                                </div>
                                <NavLink
                                  to={`/${Shop?.shopUsername}/${
                                    data._id
                                  }/${data?.itemName.replace(/\s+/g, "_")}`}
                                  className="image"
                                >
                                  {data.ImageType === "Upload_Image" &&
                                    data?.image?.url && (
                                      <img
                                        src={data.image.url}
                                        alt="uploaded"
                                        className="w-auto h-100"
                                      />
                                    )}

                                  {data.ImageType === "Paste_Image_Address" &&
                                    data?.ImageAddress?.length > 0 && (
                                      <img
                                        src={data.ImageAddress}
                                        alt="pasted"
                                        className="w-auto h-100"
                                      />
                                    )}

                                  {data.ImageType === "Icon_Link" &&
                                    data?.IconLink?.length > 0 && (
                                      <img
                                        src={data.IconLink}
                                        alt="icon"
                                        className="icon"
                                      />
                                    )}
                                </NavLink>

                                <div className={`item_content`}>
                                  <div className="title">
                                    <h4>{data?.itemName.slice(0, 30)}...</h4>
                                    {Shop?.type == "Pure Veg Hotels" ||
                                    Shop.type == "Non-Veg Specials" ||
                                    Shop.type == "Both" ? (
                                      ""
                                    ) : (
                                      <>
                                        {data.qty > 0 ? (
                                          <div className="quantity_detail">
                                            {/* <small className="text-gray-600">{data.packOf} x {data.qty} {data.unit.slice(0,1).toUpperCase()+data.unit.slice(1,40)}</small> */}
                                            <small className="text-gray-600">
                                              {data.packOf || ""} x{" "}
                                              {data.qty || ""} {data.unit || ""}
                                            </small>
                                          </div>
                                        ) : (
                                          ""
                                        )}
                                      </>
                                    )}
                                  </div>
                                  <div className="detail">
                                    {!data?.outOfStock && (
                                      <div className={`price`}>
                                        <div className="old">
                                          {data?.offerPrice ? (
                                            // <small className="line">
                                            //   ₹ {data?.price}
                                            // </small>
                                            ""
                                          ) : (
                                            <small className="active">
                                              ₹ {data?.price}
                                            </small>
                                          )}
                                        </div>

                                        <div className="offer">
                                          {data?.offerPrice ? (
                                            <small className="active">
                                              ₹ {data?.offerPrice}
                                            </small>
                                          ) : (
                                            // <small className="line">--</small>
                                            ""
                                          )}
                                        </div>
                                      </div>
                                    )}

                                    <div
                                      className={`action ${
                                        data?.outOfStock ? "fullwidth" : ""
                                      }`}
                                    >
                                      {data?.outOfStock ? (
                                        <button className="outofstock">
                                          Out Of Stock..{" "}
                                          <BsEmojiFrown className="icon" />
                                        </button>
                                      ) : getItemQuantity(data._id) === 0 ? (
                                        <button
                                          onClick={() => addToCart(data)}
                                          className="add-button"
                                        >
                                          <IoCartOutline className="icon" />
                                          Add
                                        </button>
                                      ) : (
                                        <div className="qty-controls">
                                          <button
                                            onClick={() =>
                                              getItemQuantity(data._id) > 1
                                                ? updateQuantity(
                                                    data._id,
                                                    getItemQuantity(data._id) -
                                                      1
                                                  )
                                                : removeFromCart(data._id)
                                            }
                                            className="qty-btn"
                                          >
                                            –
                                          </button>
                                          <div className="qty-display">
                                            {getItemQuantity(data._id)}
                                          </div>
                                          <button
                                            onClick={() =>
                                              updateQuantity(
                                                data._id,
                                                getItemQuantity(data._id) + 1
                                              )
                                            }
                                            className="qty-btn"
                                          >
                                            +
                                          </button>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* //Items Container */}

                      {ItemsPopup && (
                        <div className="specific_item_container" ref={popupRef}>
                          {/* Fixed Category */}

                          {Categories.length > 0 ? (
                            <div
                              className={`category8_session ${
                                hideMenu ? "marginadd" : ""
                              }`}
                              onClick={() => setshowBillModal(false)}
                              id={ItemsPopup ? "fixed_at_bottom" : ""}
                            >
                              {/* <div className="category_title">
                            
                              <h4>Shop Categories</h4> &nbsp;
                              <FaArrowDown />
                            </div> */}
                              <div className="category_lists">
                                {Categories.map((cat, i) => (
                                  <div key={i}>
                                    <div
                                      className="cursor-pointer list"
                                      onClick={() => handleCategoryOnClick(cat)}
                                    >
                                      <div className="image">
                                        {cat.ImageType === "Upload_Image" && (
                                          <>
                                            {cat?.image?.url ? (
                                              <img
                                                src={cat?.image?.url}
                                                alt="image"
                                              />
                                            ) : (
                                              ""
                                            )}
                                          </>
                                        )}
                                        {cat.ImageType ===
                                          "Paste_Image_Address" && (
                                          <>
                                            {cat?.ImageAddress.length > 0 ? (
                                              <img
                                                src={cat?.ImageAddress}
                                                alt="image"
                                              />
                                            ) : (
                                              ""
                                            )}
                                          </>
                                        )}
                                        {cat.ImageType === "Icon_Link" && (
                                          <>
                                            {cat?.IconLink.length > 0 ? (
                                              <img
                                                src={cat?.IconLink}
                                                alt="icon"
                                              />
                                            ) : (
                                              ""
                                            )}
                                          </>
                                        )}
                                      </div>
                                      <div className="title">
                                        <small>{cat.categoryName}</small>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : (
                            ""
                          )}
                          <div className="back_btn">
                            <button onClick={() => setItemPopup(false)}>
                              <FaArrowLeft /> Back
                            </button>
                          </div>

                          {SpecificCategoryItems.items.length > 0 ? (
                            <>
                              <div className="item_title">
                                <h4>
                                  {SpecificCategoryItems?.categoryName} Items -{" "}
                                  {SpecificCategoryItems.items?.length < 10
                                    ? "0" + SpecificCategoryItems.items?.length
                                    : SpecificCategoryItems.items?.length}
                                </h4>
                              </div>
                              <div className="items_container">
                                {SpecificCategoryItems?.items?.map((data) => {
                                  return (
                                    <>
                                      {data?.showItem && (
                                        <div
                                          className={`item ${
                                            data?.outOfStock && "dullItem"
                                          }`}
                                          key={data._id}
                                        >
                                          <NavLink
                                            className="image"
                                            to={`/${Shop?.shopUsername}/${
                                              data._id
                                            }/${data?.itemName.replace(
                                              /\s+/g,
                                              "_"
                                            )}`}
                                          >
                                            {data.ImageType ===
                                              "Upload_Image" &&
                                              data?.image?.url && (
                                                <img
                                                  src={data.image.url}
                                                  alt="uploaded"
                                                  className="w-auto h-100"
                                                />
                                              )}

                                            {data.ImageType ===
                                              "Paste_Image_Address" &&
                                              data?.ImageAddress?.length >
                                                0 && (
                                                <img
                                                  src={data.ImageAddress}
                                                  alt="pasted"
                                                  className="w-auto h-100"
                                                />
                                              )}

                                            {data.ImageType === "Icon_Link" &&
                                              data?.IconLink?.length > 0 && (
                                                <img
                                                  src={data.IconLink}
                                                  alt="icon"
                                                  className="icon"
                                                />
                                              )}
                                          </NavLink>

                                          <div className={`item_content`}>
                                            <div className="title">
                                              <h4>
                                                {data?.itemName.slice(0, 30)}
                                              </h4>
                                              {Shop?.type ==
                                                "Pure Veg Hotels" ||
                                              Shop.type == "Non-Veg Specials" ||
                                              Shop.type == "Both" ? (
                                                ""
                                              ) : (
                                                <>
                                                  {data.qty > 0 ? (
                                                    <div className="quantity_detail">
                                                      {/* <small className="text-gray-600">{data.packOf} x {data.qty} {data.unit.slice(0,1).toUpperCase()+data.unit.slice(1,40)}</small> */}
                                                      <small className="text-gray-600">
                                                        {data.packOf || ""} x{" "}
                                                        {data.qty || ""}{" "}
                                                        {data.unit || ""}
                                                      </small>
                                                    </div>
                                                  ) : (
                                                    ""
                                                  )}
                                                </>
                                              )}
                                            </div>
                                            <div className="detail">
                                              {!data?.outOfStock && (
                                                <div className={`price`}>
                                                  <div className="old">
                                                    {data?.offerPrice ? (
                                                      // <small className="line">
                                                      //   ₹ {data?.price}
                                                      // </small>
                                                      ""
                                                    ) : (
                                                      <small className="active">
                                                        ₹ {data?.price}
                                                      </small>
                                                    )}
                                                  </div>

                                                  <div className="offer">
                                                    {data?.offerPrice ? (
                                                      <small className="active">
                                                        ₹ {data?.offerPrice}
                                                      </small>
                                                    ) : (
                                                      // <small className="line">--</small>
                                                      ""
                                                    )}
                                                  </div>
                                                </div>
                                              )}

                                              <div
                                                className={`action ${
                                                  data?.outOfStock
                                                    ? "fullwidth"
                                                    : ""
                                                }`}
                                              >
                                                {data?.outOfStock ? (
                                                  <button className="outofstock">
                                                    Out Of Stock..{" "}
                                                    <BsEmojiFrown className="icon" />
                                                  </button>
                                                ) : getItemQuantity(
                                                    data._id
                                                  ) === 0 ? (
                                                  <button
                                                    onClick={() =>
                                                      addToCart(data)
                                                    }
                                                    className="add-button"
                                                  >
                                                    <IoCartOutline className="icon" />
                                                    Add
                                                  </button>
                                                ) : (
                                                  <div className="qty-controls">
                                                    <button
                                                      onClick={() =>
                                                        getItemQuantity(
                                                          data._id
                                                        ) > 1
                                                          ? updateQuantity(
                                                              data._id,
                                                              getItemQuantity(
                                                                data._id
                                                              ) - 1
                                                            )
                                                          : removeFromCart(
                                                              data._id
                                                            )
                                                      }
                                                      className="qty-btn"
                                                    >
                                                      –
                                                    </button>
                                                    <div className="qty-display">
                                                      {getItemQuantity(
                                                        data._id
                                                      )}
                                                    </div>
                                                    <button
                                                      onClick={() =>
                                                        updateQuantity(
                                                          data._id,
                                                          getItemQuantity(
                                                            data._id
                                                          ) + 1
                                                        )
                                                      }
                                                      className="qty-btn"
                                                    >
                                                      +
                                                    </button>
                                                  </div>
                                                )}
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      )}
                                    </>
                                  );
                                })}
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="no-item">
                                <small>No Items Found!</small>
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    ""
                  )}

                  {/* Footer`` */}
                  {Categories.length > 0 && Items.length > 0 ? (
                    <div
                      className={`footer_session ${
                        hideFooter ? "hide" : "show"
                      }`}
                    >
                      <small>
                        &copy; Copyright 2025 onlineshop4u.in.
                        {window.innerWidth < 767 ? <br /> : ""} All Rights
                        Reserved.
                      </small>
                    </div>
                  ) : (
                    <div className="footer_session">
                      <small>
                        &copy; Copyright 2025 onlineshop4u.in.
                        {window.innerWidth < 767 ? <br /> : ""} All Rights
                        Reserved.
                      </small>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="cart_container">
                  <div className="top_nav">
                    <div className="left pl-1">
                      {Shop?.logo?.url ? (
                        <img
                          src={Shop?.logo?.url}
                          onClick={() => setOpenCart(false)}
                          className="cursor-pointer"
                        />
                      ) : (
                        <img
                          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMwAAADACAMAAAB/Pny7AAABX1BMVEX/////4AD/AAAAAAD5+fn8/Pz29vbw8PDz8/P/3gDt7e3q6urn5+fHAADNzc3b29vNAADYAADGxsbh4eH/+PjT09PrAACGhob//fFXV1cVFRUaGhogAAC0tLT/8PC/v7+qqqowMDA+Pj6dnZ3/wcHjAABoaGgjIyM3Nzf/4+P/Kyv/++eUlJRFRUX/l5f/2dm6AAB2dnb/qqr/ODj/SUn/tbX/YWH/fX02AABSAACmAAD/9Lz/8ajz1QD/zc3/GBgVAABvAAD/75j/5EH/V1f/iYn/b297AAD/+dv/52L/987/7Yz/6n2PAADccHD/5lPjlZVCAABjAAAoAADmwsLSGRns1ljgxQDtbGw/ERE3IyOBbm5tUlJqHx/Cqqqie3tYNjaSGxufX1/Dm5utk5NjMTFRQEC8Nze6Y2O4fHwzFha7TEzl0dFaISHCKiqDMzPRTU3iR0fcNDTera3Senp6zMQpAAAgAElEQVR4nL1diXvbxpWHBAwAAjAh8RBFyrxEmRQlHqFOJ5IpR1d0xbJre+u223TbdDc9vNk4yf//7XszOAbA4BAp532JJZHgzPzw7jdvQEmaiRTF+WmYpmbqsw2SbXzDsNTU64ky12zsh6rqOiHzDJRIRIUJPt/wgamIrpuqkWGy1dXVGcZXiAbja3Pd9MxkaIau63EysLq9fXVzc3SMdHp6Cv8e3QBdbWfGZRmGqmvpMvYohHOJbtvqFWI4vbs+W1hYyPm0kFtYOLu/vjs9OrrJAInEjf8ZSNFMRYvKwNXR6S2igLXHEMI6u749PbpKGd9Q4vn+yGQoqqEGsWwf3d7dv1iIhRGABIDubo+2Y8fXFMVUfiPGSBb8x9vk1eO7+7MsMAKA7u+OhXiIZML42m+ChIBzMQ3dn+zo+kzIkFyAhFecXR9FxldwfFMxfxMwhipZRHe92eptZJ105dd3x0dXrqaDWbg5vr07W4iCyuVug/aAgA0zFd36LaSMgANw/SaRbsI8yeWuTxOUQVo9Or0PA8qd3XDjq5pGJOa/5vPt6UQ08DAOU7ZPXwSWdXZ2fZxspRy6Or4+C6hYbuHYYQ8xVPBgri/+zEYAVEVlU2wfAxQfzdn16U3ah3lCQDycF8wY4PicSf68aFTHmV0dMwFjaMAuZWJJkK7ABvLChmOAxgSc5edFo6BN3j6+d1kCaO6OH8QTnm6O73wNyt0Dd0jIJn9mNMrq0Z27gFzu/vQoITpJD0RXj/wbAzbweDWs9ZnRPBQ1vf7mzvXzYLogLkmwOdkCkqsj18C9WFi4i3A5AQ0/vvLAdAEjmNXTM18smBGOnU3NOv72EeUOVcCz0zCns40/AxbfseTOPPmKmS0zFgml7cw1jQG381jjhwn5eOsryzF3A4XDPpTvR54pyJ2GhxKheej4IVr1guLcbfCdeW6ST/6tWgiJ2uPbtBtfwiIGLIiGYEgyA636QhwStSAaYs42vj/RqTvR2bHgbR4N0ZRZM97jM0/UgjcsgMaU5suot+9cL3knjiN9NEQxIE2c8dZt371w0FxfBeD4aCBz0+cq3Ny4gcd9rI90l6/oEIzOnsCjXXPgQGjBTebV01RT09Q5OONNcJcQgzmTGYqmq/Mo7I0fYJzdceGrN76uz2MQPEkW57k+EbhvhqYYs0+FtH3rh5+5+1suGSUExjfIPFmop/qpASUxdJMYc9fujhZ44nNryKaUOWTYM/+5FylskWh9QDHnr9kGwYDRuXakm+iGYswz/p1rXcKaTyKVLcUylHldAFIYDAo4ndGyFGMeGXaxBOsOhUlPprQ+sLwXFY3oj1IhuonWcnLXKMQ4xRzj3ro+zH+JqC0GpFajP6p5p76hApIMexDpdPMiyprcPfgvwDPH3Tp1RuKcvlYHDGvD6qQyGFS61U2AU7ElWh/WdO1RWHMlALOQ+w9TM8Adz8ya4xwnsZSIPQEok07RfSFfGcryZp2A/YcEXjUeIyRcFYF5kbvVlDl2OVxfyWEpVGW52wrcnXKlLcsdYAsEMszSzA0oWuvN5V68yB27QcYMQ96cRWQsvy73OJVnpDaBOZOiH2L4Dtqw8806UKH8IPGLgMm9ADAvzo7C42em7fuI7ltDud0SjGQjv4r+33S2YnNQmVSH7VqttrZenQzq2fFEwGAWCv/fX82K5pph4fIwMpF7LaECWt0gGkmtT6ptOUDt6iArnOsIZ37/4veov3ers6Fhjj/gK4tguGKMiYpobPcvpTOkfqg96dTzdrFYbg6qaMuHrWxzn0Z15vfMKLiRzcPQOF74jI9hJvKwHHc9ATTuu602eqBuE6JnFztRtOY6vDjMNrnAazIwZ27YnrkEABeuOsMFQn5QczEQOvAAbHYBfpYRyWZdcOuaIHhrtnt9EgXBcPsGubuUmlAEC1zmWPpAnFwGjYm7HqkOIAZo2eR11CxRsglOqlbPECnGYeGrA0E0MaktXsSi/lDNpyWv2zHXM2puUk0fDvTY8TttuV1PxeJnHb6AeX96gp8BDZZbneAolO5X5KEgZOXLs/ZkvV2teIhF4wPg9UIqmFUOTCgc4MxrJt6sMtMYLi1O5Gpaq4xSqPMGWqSloDjVYvTlEN0vxJLPmhCa4GxEZ4s9ZnckvHmaAUyYguMrKnyetGryJNXhCLIAD8w1N2I8Gl2l+6JOGHMXngDELBzJpKPhZoNszoQ/VTB79VQbcJ2AhjOx8Wg0WotYZflYNEsGAxDrZjKh0TVaiyh25XZqTeImXs4WONbE6A3RDEvTNNdd5qI79MUY05wNjaIZpsH60+q92EjCp2gUIGRNmDcOKMXQ0TJtO9ovGD/OaSYTcccHxji/g7tJtQFXCT0fAQ2I3hai6oZi4usslMiJCpdJ4Uwa4fhe5lYeypupnxDENC7dJzZGabqBOSn8ts0uD2+RUMJA88EoKJm6pRpcD2RFllOdzeptLJiIDgQMk2mqTo+ikykLh1e6WRyeiEwjWFcxIDFK/dBVvLMJWVrCOXOC2/usTrgtRu6QvSZPZqhbER03OQJ1G2BNPvVzgvqZEAzROL+FVRVnLsaYOJlUOhBKxkSrCZsYMH64bm+tyd1UMIEQLUDBiqSmcs7ckojJ5mIxURxjQDy68lpHuGrTLppxNTMz1J+GBL4m3QOv3mUAQ4jf+AoyoOGto38wxlzHV5Uh2+91RG/kC5Vm0RLgxD4lmCAsnWW5NkgFI23H2GduhQpdvzOXpiqm4rYqBXNTEZWr8prIpJXzm9VWuRiVQU1XsFUpwrU1uZohvdpO5YymE7+VD4y/wupdxNG4BMYA2ZB9VaPRiJ3flIetcjnMGwXraYTmCcGkrCO3m+lgpKsUA6Dj+MxxQgxj+KKuUKbmRBuwHBmQy2+2wq8W81UZ8q5yMH0jIMD++AEboWSMJ4Txs5fT0P40F5cucXtqLCe7T223mmC5PBSPmPkuvNoLoQFV1LlQNoCmko01opDTrQZKBt+fBnrJVW/vaFYndP5Baq5huTyg03qhgilzr1ngX1ZDu9x82VuXMzqtaJR2774F3lL37aRm+Z559R7LhpHWFRERrC+3m5yvUvIdtmFTyPO3Xy0GbTKHhrTghhQ1CNaLQFbC1r63n+6SrwhKYHxug5BGdi8iOZmY8t0e3Fk/7iT5OitcdssBAQxvcnOSBk5LrlW71TVaL+x2CnZsInvENUHmFvhmF8X9DPH+oUQ9VKQLh/9gYFV1LFL6BeR809lMq9iB8cPEobEqwQpur1KIzQyObh08Z3ceX/jEMlRGY4Xys6vYWmG47Fbs9JyNJiS70HXW5NY0Ysp0vEFodiqVQafTarU6lSrlayc2ydhm5z78RofA+KG5WBnjGndZMmHB3RqsMDuzW/mKA6bK9i9iS47BuoNrgHS72UE81YGoOJdpPRzdurpFYutpEbIGuHb6q5ZvueJSwbAmod1ReLcIanMTuVsVxkuZ1uMSS5dZ91X2XVbcrJ3QiBEswKYDZphPKSXFV70N3JqrVR9cBQoRy1KdwkfQrJAEs4lZAd2zIXbTVZpaJa0uFupP48/hqQW4J+30ZCeRjgMWnEeT3D9mQDxABc3ID1w5q+a560lRoASBTWMjdLdA+dYyFKTjaZX2Evl1DA4NRqUJqVe5xyqUSrm15jYI8NGBnS8IpIYfH3L24M0q1OS11kMRcOQk3P4L7vCQ75ha0pkp0mGsIUXqeQBKTe7annpahWZeZJ88ZwShrqGG3CXk55uzVRsoHYVCaw8NthEln/8qD+UJXmBQ41xDMOstL5QtdyHCEX3MHZ94OTtH4IGTyuulUtKCmP5H82WimLqeUi4noCsoVqrdATmr0TaUgSNnpDjoyWIw+C7mvBoRmYtWTa7EzjsdjTYa8QtavQ2qDCNFV001IgMRqvdoFYxYIGdrNdpSM3HkTK9DLhcLBlymZRZNC7IqbFYJpDsD3GMTf2q8tbh4sh+vxU5RNvQq3DZVU1K9TrHKioNaeeJ1BzXpp4iNkteMAaNbtm2XC/U6hDP1ZhlCZ24qqyrHuZuLRaCDfux6rhY4L8Nh0bUMKQeZyOv4U7E6bZlZtM0WXZdOHWlBFG8pVtEu1AeTanW4vrm5Pqx2Jy3b5ooI9TVZ3HQgXSKYk3Hsem4ECTPRwb9k2tQFV0N/mvmq42nWWqgIxEbX0ysIrBkwpT4Zbva4oLnWrrbsslfhAQcm2nYEGiGYxWnscpj+B/My2j+WaYO64oDRi5Was7IOLkpvIrhh1M8YdrFT7dXkEK2tTfJ5jzkQKYljzikFsxG3GtZPHtR/AxUmW/+YC0ayvPisgxagSBO2SSF8g02bdjgEqD1p5cv5Qj5fdu1NfiiLC44NCmYUZ56d0iEPRqOd4+aDOCNpRVfOOmX4JAukO4XQIFZ+EuLIcJAHU5Avo0HwylgqyJlwegbmMs44s8ohd2CBKCBgqsK6rVN3uVydAV64IQ2CUQt00fWQMTPRXPtA2kNIMO2ybUaa/EDhhJa0dI5g9mLBhP2/ZvjHysX5DUdgzdyeGNNeR7/JxIzG8/KwGXTlRsvHsrZerdSLti0WgE5NFu59lg6pOYuzzRQM1y4Ag3ORchoareuV9JUi2q8aA2MWcNmVQsDpGi1PXYbdSt22rNhO5WZbvO9RYuYsDsxVLmiZgeV8PBaXSTvkOk36e56us9cCMFahTXkUSJObDl96iMR0wnHx+Pl1WZgJkJ1EMDdhy6wHe3qT0UCk2fI+aNMUbYhlGyPfRinjRyJlZiHWJ60CVyoTjw/jijPoDQomzmtGwISP25CkmKawzomD3cKQZn0AQUqnAtYA9wZ8+15kdc8KRC+BRlghGjsOTLKjYT7TLTI7ewKZ0YAFq3cmky6l6pB583a7R73i2uYQQhWQKbTVZhPf7Nbz5cjOlEAvXY5HdKpPwezHLOeYBxMTwcTHzqDz7Yg3D1OvvV7toK1rdwr5IoViBGqr0bsFHMfSerQOw8DsxIg+Dya2hhOHRqGi094cViFYrFQ69QI6DYUwUoxioVVxfGkNdSifN2gbJ6Zxa1xPUARNq4cprGA9DMxFDBja28HAJNSjhGgIMSeRrRaiRg832S1aVa7ki6zb1iV/NzA8PnBcEda9HDAxks8aVVIPyIg/DRbU3xhUNDtfcKhctHTclfPuoFrHrtqB0UFODruDQaUKf/uNX0E0CmQWijD+6J8wzohl5TYbmLCWMu1q+Z0wqoWhIkeFQt4uWoZ/OrBZpdq13nXsHxbbNsW9gxBoDsSS5IApiffraZyZ5ehSwIKqGsb5kOA6fWiKAdmVZVqQdkHUSKnsICpbriUGZQEw/p6ZVsGdHpfn/OqAf4UUMEI0FMxZOpggGk3FDMGoODtgeIjKfUvRTQgeA2zyAjDM4Pht80EPLJxbAPHHB72qxhyX8cGIYofMYLjZVN0w8PEw1sSto4TGVTQTeFQulxlzIMB34KD6t7gLIYquTQqh8XFjrRVpH3DALHpgBGiy6ozkWztFh+QNbVaxKw9iPSrBx6BpmmFYVPDKNpU2CySNzz7LgG69kg+MDy6pasVEUQzMiG2WRS5hTSqZwLir1CEPpeMAmE6GbQMFZNIqgjHAD0EEWuXfNCDaB6PQ8dsIgFu92E7OZKfJ+ZlMpCqm97A2iJk7WY8ZENdOu9V27w0agNbA8VY6rdagiya8EntazgET8y7dAshl54xpKZriWBIIB2NKQglU7EX68OxQLt2K//T4AYFmKhHsT3M9VnlTkHU4sUz8EG1RY6M9qNYYDTtJZdRpYq3pSlxpjiEVGeNvM/fkQKcFBGOtyhBdY61aaZVN8d5OldUNBYODk8IANAlMcj6zLagBxpMVqKcV+H5LYpUHvaC4bFaadqTdTOrGgZEojsR6XUqmyQoatzHvBok+do7zZk2/Q9Est6osuYfoGWjSZSec5Oqgni8GHOAkFgyOryae+iXJNQBWarqOeTdAKngN3TD8W12X29QwWfkWPSQMslVwbqxi5esdGkw6r/tLjBUznXbyaknFx5TqzCq31ZxChooP0vIjfKUlV8t2szOYYDGzPWnZIQlRik3IZ2h42fZPqw5jwODz01RCEg/KlnYRzHlc3Yxuz+QycEYFZ+4+TI11RagDud11Tv51W3mxeEBeUKdn6EDgmH/ZFB8/A88Kd8sdPwZRiYtmRHRzlsulP7wAYhj+mZC0LkCcXob2pG6LejT9dVo2LWUO6a5aW9g9C0GFzrUmxQQWjs+M3wq8Os7yjDII/FT+fqHmGJVed1CwjAxHqImBURiecNSiThNJtYJtUGI0GylbGllJs4JHsRGNe6Q5ExHs8QRjUJOFbYB6MfhAW6G3uXgkMJHH18zwjOM6UzDxm+HdYNH4VP/34rcBM1OECUkdAjGv64PN+G7T8IcEaNwdDf7SlApylMTdTg4a1Q7rf0LdsDipio69pHXbMeq7e02Bh7XFztUQsTBuL4C4FlpebwYqrg98AkXc9ZF59516ZrbxG6ODaHgdz0eKhjYB8WeFHvpIz6Txg+8cUP8/zShWG7uLWxH3mmCxYN1l5mw4CyUWGTu2hyRx/MB7JyltAEFqnIN+pVxDyp2Ot61F9GoATNyzmgqTauauxcBkvKSByqwk+X+OSlO4aroVn5Q6wzfXIV3x0DidZhP2gq6Ln9ths57SmdD4v48Ay0rK8hiVDrZwSxrc0m58BwRQkfoK94Bik3kO5wwXPkBWaCwq4eLyA8hHs4dgdmO7ADhqOPsewJqDJA2zWd7FLnH3y1mAgg/SEvYOFZwegeoMrPH9TX93ZWVl8UMWlcG9z90pC0wvEq4LgHHueJfePUxHxM8ERFmsYj/pbC2LDprXJwBmZZR2deNiRJjyN6gxT2Ils17M8zl985ss3zRJ9OAPJaoxxVZy3SWdDhaBMelSdki1fuwoP1jzy3heFhgvEIwrZB20oSBigKZYFOBBzDVpLjBEUTZ2Uf0PElrnGO2cYMWD7J/QiLSxm9CeIjWZ9WKbAAyYRHu6DEXXYNmCsmCHAh7MBcbQL5AxiRoAagVQS5e0h6NxyFo5Nk4Wt+K46WRkaM3yrL+kh7VjVdNUU9LhlWFEyS2s8dnS7Dojoc23DgAK1ep4mh4cgkj1tyjmMajNIWC7iM+zsTWbSZbubOjVGRYFcis0DqxbtMUdUyiDLevpkm/BH06qruxv0fQ/sUIANuyiQVO4rX0azqB97h/EOlpHtlquvIGQlTtlSN4xdUOu0X2BAW+GUcu6ioX/ztgcTwx6gyEuS7ZlU+zglKgNOO9LBD6yBZza2Ior6KoVN3pxTsAUi5u1akGi3dYTBpNe0/NEqu6pzIyHvTVDU6Z7KGXRwDFApR3W9FhiVQ+s5RxINBA4EbJGZUXuvNRxhQxXOYCoo1ivg8q0C1KBFWMsSafMUfHKgtSTZ+0l1/CBBaMVmpelXIpaj/ZuzCKAPvOZDRC0PdHljqbYEsMytNDxABesbo+2z64PurRQtlnOV3s9LJHj/rpcRCmb8ZkCliKR8Xlikdmj6S7disIyLkZl8ANNGWqPKKTTWWuS5pjlgqSr9W4T+0MCtG574liEt3p4yozPl3FTJhs23dJMRWI15q30y/dZwQMjgENg0TlLGUbimi6AefkSOMOaTCYmPcZGjOAOy9pEccDBevHSro0a1nM3Y40KZwh1otQ35ap3lDDop0AVVV3v7zplmdQck3akNbwIoAQ/DksSQUGLqo3WBjAv5W4N/4Ubb4EhK9NDtLLbpNkGe1D1/SnGP5WJ08FNmWG7V8qGZHfX2akIt8XUHjT5WNXUJaIRjzHpGTla4nMUtBPISZmBY9GNwBJqvZdPgeg/dOPcUMFGVzrD9Yoqv8R2skrTz3JwfdhTV3U3O7CV3KAx9CZtr1Pc42rwSRrhqdT08RMahuQwBu1raqelm5I1IBA4L1FO7THtiTpc7Q/PPfojtb4qCN56s1wAx/P0JUtZbOQesI/e4qYnfGtUyagBr3UL2AhdMaq0r1NGsPThCeh3KwFJAwfGNjKYnKRXltA+A+7xHtgCBgq151KQcGtfevTmT0we/vP58z8grD89ff725QAf4FtFxjkN/aTOkMm15oAKE9q1GvAUMVUserpDrqAvom4W3/X7nWh5QGEVJtfxpdZLcN8DC4U7W9QWUFCEBjnhiFP72qM/f8eU9S8A7Dv4+V9v3nz5HDkzeAtsezt0dvdbMpVLEJ4yyGGFTODfqmXSbbYC6+sc6mQdm+1xfJk7+OysmxZl/Hg5pDdRLWqcoM8kNOIsUTON2rOxGIk4tb9+S+mbb775m1O1/x6AAZiPf/4d0N/hl/+mfHNaeZTO0zeI7Y+oPW9BDDdfPn1ZHVRfvnwq/49epeakIJEKQGxSMC89MI5+TAOMiaAR2IQx217H8P+QcWqL2blQZbfxw1cu/cORhnfffvXt95L0z2+Q4Je/ALhvvv7bR2eu794gtrew0ubTN287yh/fvHn+r38B856+hJTh7du3T/+l4Ymvp9RSm/DTETN3lUz7L7hIJhUNOkvGDIzVxqzm1N8LR5yNH77w6N/v2H0AYP/Uyb8pwu+lX/4KP7799p/uVN99TVGi9nz5uy+bH/8X/kV6/r+a9PwN0FvQfNJ6+uYpgrHl50+DBoBV/reCpihQaYiiKR0wdb9kzMCIe59tiAQErfHDE59YcUEHXK8av/xIAb62/vEFgvrhnfcB/PNb+LP0PUjnx39QaN98/fX3RPq/36HufYnK9R1AbOHPN7/78u/8hNMtVmAOLTeIJniQ3DRp9xOquxPPXbAIYCcUCJR+WgJ6//79k1/h5y/0Jfjlp/4rhu/1a/hnaenJT46UNRjGryDLUf/51Rdf/Uqx/fiPdzDT90z9vsVLy998+8338BpgRZn152NBWbSMGeBGoFPWgLQUE0zkwpjdBycC6AOnLjnL7oB5svRTA35+6rOXlt+/+rS0vLS8vLxE/1le+jTGD5X6y0/w+i9+hfFLv37x5MkXFPJPyLd3rrSiNjRQCRv0h8dUSXKF7CTa/Eti0CiKhg92p8WmMY3K0Gc6EcB0N9BHXPo3rO3J+/dL0wYse4k65R0EAPSJ/Vh+hb+8ajQa4x32wtLSOwXGd/7CFz5t9Kfv8a4gVymYH5aePJk2fgKkrzgR2nC0P4Il7D3dP1TdMOnmK4Y1lyWqPegzd1jNaXTCC1rpFcrY+6X3EgXzARcydsCMHUyNjWfPnr3/MHq1vAy/LP+8DOtFM44vw9+v4VW46v3ys+X3I/jnFY5Reg2f/PAB/nnP6WifCZl4ryyoKQwM0YEYMJoNwOJ22Y7uJc0+MbU58CwagHmCYF5TMAAA7+oHCuKD9AEX/wnszqdnHr3feff6NZU5qY8v776Wdp49W6H0bKP/bOUZO6o43YK/8XWuablxGHYxyQQiphvel32yCIA4ZhrjOzDv1DIEwSw9aTAwSxv4yQ389ec+rnb5A26fjD00H96BBDuP9Cbj0YcRLmx/z8EConc5Yg6kNGIAuWNLzgGTxPJS8FALSpi3EYERwG6DVg8wrHOczj4XCKCYgZy/lhwwr5BnpV/eL39Cte1P3zGJ6L/+GWRs+WL6Ucfznt74fcbi8ejnlWcXU+4VGG8Ha8kjTqI26H7M4m7SHgZfIsHDpfx5GYwALpnPvJDc7HPMRUYIBgwUJnNoppZ+brBF9kOlhlJ/PMYXdRhfUEsvNSKfgI9Mp2Nu4WPmYWLbfpD4Or1iWaFn1E+ZYWY1TmoSDke7nNdyODN2wSwl1ksU0yJali+sFRBrLUlWGN3gOGMBnND7I2bDUPUkz//6pr6EvnLpCXLmpyfOb/FkSCT9Aa0x5MwbXyiW8OCi9yuhD2sLt0TtUZnCigDWnHZcME6kB2DQ621gkYr6v1dJCzIJmfVbI5iDoT4ijhTC9YYb+OUBkf6u0gk904Haty9Nzz0w57TOo7xGdjzBOGbMApjY8o+qmZppzvblB04Ug64hllT8IklXsECWDSL48gBaAyB0Q3DfkzKWigI396lwgTWTGiwcW9roCyUBd2s0SZ3pOzAal2zOvYRCGfanaY7jVFQ8hu82kfNXOTWA0sFikJgmbmAY+eQVLnH8I+PNT6/fvYsAUuiXfToDPxCQ6yyTav6qipvBTgJIH6TozRxAg/cFfNeOEMzYB1Pa+IHFjV988eN+CIyiqdx3Ij/skfF9B0vsvgpiwe0gd9TQw9SCzzGgNYD9cx7JyQkTM8zOYPU09pdK419p8vLjr7+E9VQ3JP6LtR7SgdK/5OU6FgznYxTDCPSPBWbDCtrWVoAtJ678kneQkfzqrr3x8d0vv7z7GDU5+DWvs/XT9N2bmBiREZ0/Ea2YQcccmI3thgTJTZ9J4+NH/qMxIkSMhPETaOrY5LQWucDDTSOLCMzWPw9jEeRHKbM94LynT/sn2bBw44ufZsXP5t0gSiu0/JydhF2bCWg8Jh66MyZvXgROecY8TI1/eeckgCXJ4kcorj8tDo27tsaeM+FWchtGQIBjH6YWQLPLYVncm2bnTPxpJ/HEzvWlDXfGJL+fNH6QAmimB7xBOxmlthM4lNA/Jv6yT/ajMXJk4eQwGUv2bwYJmNP9w4O9vXNX3g42ZovlY8fnF0Y2Dh581x44m4L50v6uN838TbihB+C735HVd9kC8eDcc4hnI5qCVZXppStr5wmd6xkpYAVM9oiL0o7nCS4foQObI4WL2JwHaTW8MO3kMmulJJZ8NKqKX/YJseulZzl3Hk3EQrPpOqY7rK4ydY3m4laKej5gfJV+sX3/0LMze1kbYx9OJjFVzzI1/ABnKyn7y0LOmIYCUBo+lMCuxWMSwSO9Bv+g+kBMMC8cCXUfEnb70B8zuWFpHsKjpZIZqquMOL9zPp7LFBDI2JU+l/5tpbYrzk4KKEu0BanBu9Hd/cbseJRGf/8TByW9wW92UkxN3NS7wcM5GSKpCW8AAAHlSURBVE3F6X8alfq/fDhZWfGhzG0iE0jRpdhvSdy/5IOcvdHGQ+Wt1N8Y7bGAj0G5fEw3GSH8ihXFiDvsU9o/DCShexf7G5mtdX+6PzqnzZYOY04Ow9WDxyVF1w2+2hGhxsYokO2AnFzspAIq9ac7o8td5IkHZusi6UGSj0EWwefgJ9a7SuN9z4suOrX6g8NDgDTuN8IZZgPZcXF4eb7Hrny2iFBWMDiazySmk4o1TufceFKm2586PuLkxE/jTnYhyj44OLi8GO3s7O+PDi/hj/O93S3/kpUVJmBbo3H/oSdtHkqKTnS/VJBY7yo1Ns4ZmsUonVCKvr5CxQziSWrXH3oG6oFkk8AX1KRV7xob4bpnCqGMfdrwpOvzoiEW+wInlzLUIvs7e0LmCPm19+s0pbviMYnYQQXOVlkdjw72dnnVCIPYAm06oA/BDQUW83yvfDqFn4OUeTY0WoeXlwfn54hr6wQRUINweTja4bYKQrz4XGjEXXYJs4muB1M8nm7s7wDtQ9LNm+pHGT8rZf5egBnneqzxs0wbWyOKKyc/UEDiz2OKrcBDrw9eE78M0bIf7PLirxevLuH85lw28PPanMc7QZyNQmjm+YJ7IYU6rlL3qB8RjUGsx3Z2gdXpJPar08LX/z8R7HQC45AzuQAAAABJRU5ErkJggg=="
                          alt=""
                          onClick={() => setOpenCart(false)}
                          className="cursor-pointer"
                        />
                      )}

                      <div className="title">
                        <h4>{Shop?.shopName}</h4>
                        <small>
                          {Shop?.type == "Both"
                            ? "Both Veg & Non-Veg Hotel"
                            : Shop?.type}
                        </small>
                      </div>
                    </div>
                  </div>
                  <div className="cart_component border border-gray-300">
                    <CartDrawer
                      Shop={Shop}
                      showModal={showModal}
                      setshowModal={setshowModal}
                      RecentOrder={RecentOrder}
                      OrderHistory={OrderHistory}
                      setRecentOrder={setRecentOrder}
                      handlePlaceOrder={handlePlaceOrder}
                      setshowBillModal={setshowBillModal}
                      setOpenCart={setOpenCart}
                      billRef={billRef}
                    />
                  </div>
                </div>
              </>
            )}

            {/* //Cart Sidebar */}
            <div
              className={`cart_container ${
                showBillModal ? "cartOpen" : "cartClose"
              }`}
            >
              <CartSideBar
                setshowBillModal={setshowBillModal}
                Shop={Shop}
                showModal={showModal}
                setshowModal={setshowModal}
                RecentOrder={RecentOrder}
                OrderHistory={OrderHistory}
                setRecentOrder={setRecentOrder}
                handlePlaceOrder={handlePlaceOrder}
                setOpenCart={setOpenCart}
                billRef={billRef}
                showAddressInput={showAddressInput}
                setShowAddressInput={setShowAddressInput}
              />
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Template13;
