import React, { createContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import { useLocation } from "react-router-dom";
// Create context
export const AppContext = createContext();

// Context provider
export const AppContextProvider = ({ children }) => {
const location = useLocation();
  const backendUrl = import.meta.env.VITE_APP_BACKEND_API_URL;

  // Store token in state for reactive updates if needed
  const [token, setToken] = useState(() => Cookies.get("AccessToken"));

  // Optional: Sync token if cookie changes (on login/logout)
  //   useEffect(() => {
  //     const interval = setInterval(() => {
  //       const currentToken = Cookies.get("AccessToken");
  // console.log(currentToken)
  //       setToken(currentToken);
  //     }, 1000); // every 1s (you can adjust)

  //     return () => clearInterval(interval);
  //   }, []);

  const [user, setUser] = useState(null); // user info from token
  const [loading, setLoading] = useState(true); // useful for auth guard

  //Shop Details
  const [shop, setShop] = useState([]);
  const [reload, setReload] = useState(false); // <- trigger
  const [CurrentShopData, setCurrentShopData] = useState([]);

  //category
    const [category, setCategory] = useState([]);
    const [items, setItems] = useState([]);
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

   
 

  useEffect(()=>{
 checkAuth();
  },[location.pathname])

  // Expose shared values/functions
  const value = {
    backendUrl,
    user,
    setUser,
    isAuthenticated: !!user,
    loading,
    checkAuth,
    shop, setShop,
    setLoading,
    CurrentShopData, setCurrentShopData,
    reload, setReload,

    //category
    category, setCategory,
    items, setItems
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
