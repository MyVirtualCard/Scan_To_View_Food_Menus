import React, { createContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
// Create context
export const AppContext = createContext();

// Context provider
export const AppContextProvider = ({ children }) => {
  const location = useLocation();
  const backendUrl = import.meta.env.VITE_APP_BACKEND_API_URL;
  const [user, setUser] = useState(null); // user info from token
  const [loading, setLoading] = useState(true); // useful for auth guard
  //Shop Details
  const [shop, setShop] = useState([]);
  const [reload, setReload] = useState(false); // <- trigger
  const [CurrentShopData, setCurrentShopData] = useState([]);
  //category
  const [category, setCategory] = useState([]);
  const [items, setItems] = useState([]);
  const[orders,setOrders]=useState([])
  // 🔐 Run once on app load to validate token
  const checkAuth = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/protected`, {
        withCredentials: true, // ✅ sends cookie
      });
      setUser(res.data.user); // assuming backend sends decoded user info
    } catch (error) {
      setUser(null); // not authenticated
      console.error(
        "Auth error:",
        error.response?.data.message || error.message
      );
    } finally {
      setLoading(false); // finished checking
    }
  };

  useEffect(() => {
    checkAuth();
  }, [location.pathname]);

  //Cart Sesssion
  const [cart, setCart] = useState(() => {
    const saved = sessionStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    sessionStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // const addToCart = (item) => {
  //   setCart((prev) => {
  //     const existing = prev.find((i) => i._id === item._id);
  //     if (existing) {
  //       return prev.map((i) =>
  //         i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
       
  //       );
        
  //     } else {
  //       return [...prev, { ...item, quantity: 1 }];
  //     }
  //   });
  // };
const addToCart = (item) => {
  setCart((prev) => {
    const existing = prev.find((i) => i._id === item._id);
    if (existing) {
      toast("Quantity increased", { icon: "🛒" }); // ✅ fallback if toast.info fails
      return prev.map((i) =>
        i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
      );
    } else {
      toast.success(`${item.itemName} added to cart`, {
        icon: "✅",
      });
      return [...prev, { ...item, quantity: 1 }];
    }
  });
};
const [addedItemId, setAddedItemId] = useState(null);

const handleAdd = (item) => {
  addToCart(item); // from context
  setAddedItemId(item._id);
  setTimeout(() => setAddedItemId(null), 1000); // reset animation
};
  // const removeFromCart = (id) => {
  //   setCart((prev) => prev.filter((item) => item._id !== id));
  // };
const removeFromCart = (id) => {
  setCart((prev) => {
    const removedItem = prev.find((item) => item._id === id);
    if (removedItem) {
      toast.success(`${removedItem.itemName} removed from cart`, {
        icon: "🗑️",
      });
    }
    return prev.filter((item) => item._id !== id);
  });
};
  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalAmount = cart.reduce(
    (sum, i) => sum + i.quantity * (i.offerPrice || i.price),
    0
  );
    const offerAmount = cart.reduce(
    (sum, i) => sum + i.quantity * (i.offerPrice !=null ? i.price-i.offerPrice :  0),
    0
  );

  // Expose shared values/functions
  const value = {
    backendUrl,
    user,
    setUser,
    isAuthenticated: !!user,
    loading,
    checkAuth,
    shop,
    setShop,
    setLoading,
    CurrentShopData,
    setCurrentShopData,
    reload,
    setReload,

    //category
    category,
    setCategory,
    items,
    setItems,

    // Cart
    setCart,
    cart,
    addToCart,
    removeFromCart,
    totalItems,
    totalAmount,
    offerAmount,
    addedItemId, setAddedItemId,
    handleAdd,

    // orders
    orders,setOrders,

  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
