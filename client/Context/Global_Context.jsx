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
  let [shopUsername, setShopUsername] = useState();
  //Shop Details
  const [shop, setShop] = useState([]);
  const [reload, setReload] = useState(false); // <- trigger
  const [CurrentShopData, setCurrentShopData] = useState([]);
  //category
  const [category, setCategory] = useState([]);
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [plan, setPlan] = useState([]);
  //Invoice

  let [InvoiceData, setInvoiceData] = useState();

  //Template
  const [SelectedTemplate, setSelectedTemplate] = useState(null);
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
    let isMounted = true;

    const fetchData = async () => {
      try {
        // Step 1: Fetch Shop
        const shopResponse = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true,
        });
        const shopData = shopResponse?.data?.data[0];
        if (!shopData) throw new Error("Shop data not found");

        if (isMounted) {
          setShop(shopResponse?.data?.data);
          setReload(false);
        }

        // Step 2: Fetch Categories
        const categoryRes = await axios.get(
          `${backendUrl}/api/category/${shopData.shopUsername}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            withCredentials: true,
          }
        );

        if (isMounted) {
          setCategory(categoryRes?.data?.data);
        }

        // Step 3: Fetch Items
        const itemRes = await axios.get(
          `${backendUrl}/api/item/${shopData.shopUsername}`,
          {
       
            withCredentials: true,
          }
        );
     

        if (isMounted) {
          setItems(itemRes?.data?.data);
        }

        // Step 4: Fetch Orders
        const orderRes = await axios.get(
          `${backendUrl}/api/orders/allOrderShop/${shopData.shopUsername}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            withCredentials: true,
          }
        );

        if (isMounted) {
          setOrders(orderRes?.data?.data);
        }

        // Step 4: Fetch Enquiries
        const enquiryRes = await axios.get(
          `${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            withCredentials: true,
          }
        );

        if (isMounted) {
          setEnquiries(enquiryRes?.data?.data);
        }
        // Step 4: Fetch Plan
        const planRes = await axios.get(
          `${backendUrl}/api/subscription/check`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            withCredentials: true,
          }
        );

        if (isMounted) {
          setPlan(planRes?.data);
        }
      } catch (error) {
        console.log(error.response?.data?.message || "Failed to fetch data");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [location.pathname]); // You can also add `token` or `reload` here if needed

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
  //       toast("Quantity increased", { icon: "🛒" }); // ✅ fallback if toast.info fails
  //       return prev.map((i) =>
  //         i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
  //       );
  //     } else {
  //       toast.success(`${item.itemName} added to cart`, {
  //         icon: "✅",
  //       });
  //       return [...prev, { ...item, quantity: 1 }];
  //     }
  //   });
  // };
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i._id === item._id);
      if (existing) {
        toast("Quantity increased", {
          icon: "🛒",
          id: `qty-${item._id}`, // ✅ Prevent duplicate toasts
        });
        return prev.map((i) =>
          i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        toast.success(`${item.itemName} added to cart`, {
          icon: "✅",
          id: `add-${item._id}`, // ✅ Use a unique toast ID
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
  //   setCart((prev) => {
  //     const removedItem = prev.find((item) => item._id === id);
  //     if (removedItem) {
  //       toast.error(`${removedItem.itemName} removed from cart`, {
  //         icon: "🗑️",
  //       });
  //     }
  //     return prev.filter((item) => item._id !== id);
  //   });
  // };
  const removeFromCart = (id) => {
    setCart((prev) => {
      const removedItem = prev.find((item) => item._id === id);

      if (removedItem) {
        const toastId = `remove-${id}`;
        toast.dismiss(toastId); // dismiss any existing toast for this item

        toast(`${removedItem.itemName} removed from cart`, {
          icon: "🗑️",
          id: toastId,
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
    (sum, i) =>
      sum + i.quantity * (i.offerPrice != null ? i.price - i.offerPrice : 0),
    0
  );
  // Global_Context.jsx
  const isInCart = (id) => {
    return cart.find((item) => item._id === id);
  };

  const handleQuantityChange = (id, action) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item._id === id) {
            const newQty =
              action === "inc" ? item.quantity + 1 : item.quantity - 1;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };
  const getItemQuantity = (id) => {
    const item = cart.find((i) => i._id === id);
    return item ? item.quantity : 0;
  };
  const updateQuantity = (id, newQty) => {
    setCart((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, quantity: newQty } : item
      )
    );
  };
  // const removeFromCart = (id) => {
  //   setCart((prev) => prev.filter((item) => item._id !== id));
  // };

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
    shopUsername,
    setShopUsername,

    //category
    category,
    setCategory,
    items,
    setItems,
    plan,
    setPlan,
    // Cart
    setCart,
    cart,
    addToCart,
    removeFromCart,
    totalItems,
    totalAmount,
    offerAmount,
    addedItemId,
    setAddedItemId,
    handleAdd,
    isInCart,
    handleQuantityChange,
    getItemQuantity,
    updateQuantity,
    // orders
    orders,
    setOrders,
    enquiries,
    setEnquiries,
    //Template
    SelectedTemplate,
    setSelectedTemplate,
    //Invoice
    InvoiceData,
    setInvoiceData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
