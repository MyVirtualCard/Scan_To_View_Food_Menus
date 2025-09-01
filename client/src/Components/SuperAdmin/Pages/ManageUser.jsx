import { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Orders from "../../Dashboard/Pages/Orders";
import Enquiry from "../../Dashboard/Pages/Enquiry";

import axios from "axios";
import { useParams } from "react-router-dom";
import { AppContext } from "../../../../Context/Global_Context";
import {
  FaUser,
  FaUserTag,
  FaEnvelope,
  FaPhone,
  FaUserShield,
  FaCalendarAlt,
} from "react-icons/fa";

import {
  User,
  LayoutDashboard,
  Store,
  Tags,
  Package,
  ShoppingBag,
  MessageSquare,
  Palette, // 🎨 Theme icon
} from "lucide-react";
import UserDashboard from "../ManageUser_Pages/UserDashboard";
import UserShop from "../ManageUser_Pages/UserShop";
import UserCategory from "../ManageUser_Pages/UserCategory";
import UserItems from "../ManageUser_Pages/UserItems";
import UserTheme from "../ManageUser_Pages/UserTheme";
import UserCheckoutPage from "../ManageUser_Pages/UserCheckOutPage";
const ManageUser = () => {
  let { backendUrl } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState("user");
  const [user, setUser] = useState(null);
  const { username } = useParams();
  const [userData, setUserData] = useState(null);
  let [userDetails, setUserDetails] = useState();
  let [shop, setShop] = useState([]);
  let [category, setCategory] = useState([]);
  let [items, setItems] = useState([]);
  let [theme, setTheme] = useState([]);
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/super-admin/manage/${username}`
        );
        console.log(data?.shops);
        setUserDetails(data.user);
        setShop(data?.shops);
        setCategory(data?.categories);
        setItems(data?.items);
        setTheme(data?.templates);
        setUserData(data);
      } catch (error) {
        console.error("Error fetching user data", error);
      }
    };
    fetchUserData();
  }, [username]);

  useEffect(() => {
    const storedUser = localStorage.getItem("impersonateUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user)
    return <p className="text-center text-gray-500">No user selected</p>;
  if (!userData) return <p className="text-center text-gray-500">Loading...</p>;

  const tabs = [
    { id: "user", label: "User Details", icon: <User size={16} /> },
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={16} />,
    },
    { id: "shop", label: "Shop", icon: <Store size={16} /> },
    { id: "categories", label: "Categories", icon: <Tags size={16} /> },
    { id: "items", label: "Items", icon: <Package size={16} /> },
    { id: "theme", label: "Theme", icon: <Palette size={16} /> },
    { id: "orders", label: "Orders", icon: <ShoppingBag size={16} /> },
    { id: "enquiries", label: "Enquiries", icon: <MessageSquare size={16} /> },
  ];
  const info = [
    {
      label: "Full Name",
      value: userDetails?.firstname,
      icon: <FaUser className="text-blue-500" />,
    },
    {
      label: "Username",
      value: userDetails?.username,
      icon: <FaUserTag className="text-indigo-500" />,
    },
    {
      label: "Email",
      value: userDetails?.email,
      icon: <FaEnvelope className="text-pink-500" />,
    },
    {
      label: "Mobile",
      value: userDetails?.mobilenumber,
      icon: <FaPhone className="text-green-500" />,
    },
    {
      label: "Role",
      value: (
        <span className="px-3 py-1 text-sm font-medium bg-purple-100 text-purple-700 rounded-full">
          {userDetails?.role}
        </span>
      ),
      icon: <FaUserShield className="text-purple-500" />,
    },
    {
      label: "Joined",
      value: new Date(userDetails?.createdAt).toLocaleDateString(),
      icon: <FaCalendarAlt className="text-orange-500" />,
    },
  ];

  return (
    <div className="py-4 px-2 w-full mx-auto">
      {/* Horizontal Scrollable Menu */}
      <div className="sticky top-3 z-50 flex justify-center w-full">
        <div className="flex overflow-x-auto items-center gap-3 bg-white/80 backdrop-blur-md border border-gray-200 p-2 px-7 rounded-md shadow-lg">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "text-white"
                  : "text-gray-700 hover:text-purple-600"
              }`}
            >
              {tab.icon}
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-purple-600 rounded-full -z-10 shadow-md shadow-purple-400/40"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>
      {/* Tab Content with animation */}
      <div className="mt-4  shadow-lg rounded-md  p-4 min-h-screen bg-white  border border-gray-300">
        <AnimatePresence mode="wait">
          {activeTab === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <UserDashboard
                userId={user._id}
                user={user}
                userData={userData}
                shop={shop}
                category={category}
                items={items}
                userDetails={userDetails}
              />
            </motion.div>
          )}
          {activeTab === "checkout" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <UserCheckoutPage
                userId={user._id}
                user={user}
                userData={userData}
                shop={shop}
                category={category}
                items={items}
                userDetails={userDetails}
              />
            </motion.div>
          )}
          {activeTab === "shop" && (
            <motion.div
              key="shop"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <UserShop userId={user._id} userData={userData} shop={shop} />
            </motion.div>
          )}

          {activeTab === "categories" && (
            <motion.div
              key="categories"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <UserCategory userId={user._id} category={category} shop={shop} />
            </motion.div>
          )}

          {activeTab === "items" && (
            <motion.div
              key="items"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <UserItems
                userId={user._id}
                category={category}
                shop={shop}
                items={items}
              />
            </motion.div>
          )}
          {activeTab === "theme" && (
            <motion.div
              key="theme"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <UserTheme
                userId={user._id}
                category={category}
                shop={shop}
                items={items}
                theme={theme}
              />
            </motion.div>
          )}
          {activeTab === "orders" && (
            <motion.div
              key="orders"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Orders userId={user._id} />
            </motion.div>
          )}

          {activeTab === "enquiries" && (
            <motion.div
              key="enquiries"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Enquiry userId={user._id} />
            </motion.div>
          )}

          {/* ✅ New User Details Tab */}
          {activeTab === "user" && (
            <motion.div
              key="user"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-8 "
            >
              {/* Greeting */}
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-600">
                  <span className="text-gray-600">
                    {userDetails?.firstname || userDetails?.username}
                  </span>{" "}
                  Info
                </h2>
              </div>

              {/* User Info Section */}
              <div className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {info.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.15 }}
                      whileHover={{ scale: 1.05 }}
                      className="p-5 bg-gradient-to-br from-white to-gray-50 rounded-sm shadow-md hover:shadow-lg transition flex items-start gap-4"
                    >
                      <div className="text-2xl">{item.icon}</div>
                      <div>
                        <p className="text-gray-500 text-sm">{item.label}</p>
                        <p className="text-lg font-semibold text-gray-800">
                          {item.value}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ManageUser;
