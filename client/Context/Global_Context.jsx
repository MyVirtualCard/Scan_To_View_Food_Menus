import React, { createContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { io } from "socket.io-client";
export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const location = useLocation();
  const backendUrl = import.meta.env.VITE_APP_BACKEND_API_URL;
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io(backendUrl, {
      withCredentials: true,
    });
    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [backendUrl]);
  // -----------------------------
  // Auth & User
  // -----------------------------
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // const checkAuth = async () => {
  //   try {
  //     const res = await axios.get(`${backendUrl}/api/protected`, {
  //       withCredentials: true,
  //     });
  //     setUser(res.data.user);
  //   } catch (err) {
  //     setUser(null);
  //     console.error(err.response?.data?.message || err.message);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
const checkAuth = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    const res = await axios.get(`${backendUrl}/api/protected`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setUser(res.data.user);
  } catch (err) {
    setUser(null);
    console.error(err.response?.data?.message || err.message);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    checkAuth();
  }, [location.pathname]);

  // -----------------------------
  // Shop & dependent data
  // -----------------------------
  const [shop, setShop] = useState([]);
  const [reload, setReload] = useState(false);
  const [CurrentShopData, setCurrentShopData] = useState([]);
  const [shopUsername, setShopUsername] = useState();
  const [category, setCategory] = useState([]);
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [plan, setPlan] = useState([]);
  const [InvoiceData, setInvoiceData] = useState();
  const [SelectedTemplate, setSelectedTemplate] = useState(null);

  //client

  let [client, setClient] = useState([]);

  const fetchClient = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/clientAuth/me`, {
        withCredentials: true, // important if using cookies
      });
      if (res.data.success) {
        setClient(res.data.client);
      } else {
        setClient(null);
      }
    } catch (err) {
      setClient(null);
    }
  };

  useEffect(() => {
    fetchClient();
  }, []);
  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        // Fetch shop first
        const shopRes = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true,
          signal: controller.signal,
        });

        const shopData = shopRes?.data?.data?.[0];
        if (!shopData) throw new Error("Shop data not found");

        if (isMounted) {
          setShop(shopRes.data.data);
          setShopUsername(shopData.shopUsername);
        }

        // Safe fetch wrapper (returns [] if 404 or error)
        const safeFetch = async (url) => {
          try {
            const res = await axios.get(url, {
              withCredentials: true,
              signal: controller.signal,
            });
            return res.data;
          } catch (err) {
            if (err.response?.status === 404) {
              return {}; // fallback if not found
            }
            if (!axios.isCancel(err)) {
              console.error("Error fetching:", url, err.message);
            }
            return {};
          }
        };

        // Fetch in parallel
        const [categoryRes, itemRes, orderRes, enquiryRes, planRes] =
          await Promise.all([
            safeFetch(`${backendUrl}/api/category/${shopData.shopUsername}`),
            safeFetch(`${backendUrl}/api/item/shop/${shopData.shopUsername}`),
            safeFetch(`${backendUrl}/api/orders/${shopData._id}`),
            safeFetch(
              `${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`
            ),
            safeFetch(`${backendUrl}/api/subscription/check`),
          ]);

        if (isMounted) {
          setCategory(categoryRes?.data || []);
          setItems(itemRes?.data || []);
          setOrders(orderRes?.order || []); // empty if 404
          setEnquiries(enquiryRes?.data || []);
          setPlan(planRes || []);
        }
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error(err.response?.data?.message || err.message);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    if (!loading && user?.role === "user") fetchData();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [user, loading, location.pathname, reload]);

  // -----------------------------
  // Cart
  // -----------------------------
  const [cart, setCart] = useState(() => {
    const saved = sessionStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    sessionStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Utility: compare items (supports clothing variants)
  const isSameItem = (i, id, selectedSize) =>
    i._id === id &&
    (i.productType === "Clothing"
      ? i.selectedSize?._id === selectedSize?._id
      : true);

  const addToCart = (item, selectedSize = null) => {
    setCart((prev) => {
      const existing = prev.find((i) => isSameItem(i, item._id, selectedSize));

      const finalPrice =
        item.productType === "Clothing"
          ? Number(selectedSize?.offerPrice ?? selectedSize?.price ?? 0)
          : Number(item.offerPrice ?? item.price ?? 0);

      if (existing) {
        toast("Quantity increased", {
          icon: "🛒",
          id: `qty-${item._id}-${selectedSize?._id || "default"}`,
        });
        return prev.map((i) =>
          isSameItem(i, item._id, selectedSize)
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      } else {
        toast.success(
          `${item.itemName}${
            selectedSize ? " (" + selectedSize.size + ")" : ""
          } added to cart`,
          {
            icon: "✅",
            id: `add-${item._id}-${selectedSize?._id || "default"}`,
          }
        );
        return [
          ...prev,
          {
            ...item,
            selectedSize,
            finalPrice,
            quantity: 1,
          },
        ];
      }
    });
  };

  const removeFromCart = (id, selectedSize = null) => {
    setCart((prev) => {
      const removedItem = prev.find((i) => isSameItem(i, id, selectedSize));
      if (removedItem) {
        toast(`${removedItem.itemName} removed from cart`, {
          icon: "🗑️",
          id: `remove-${id}-${selectedSize?._id || "default"}`,
        });
      }
      return prev.filter((i) => !isSameItem(i, id, selectedSize));
    });
  };

  const updateQuantity = (id, newQty, selectedSize = null) => {
    setCart((prev) =>
      prev.map((i) =>
        isSameItem(i, id, selectedSize) ? { ...i, quantity: newQty } : i
      )
    );
  };

  const handleQuantityChange = (id, action, selectedSize = null) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (isSameItem(i, id, selectedSize)) {
            const newQty = action === "inc" ? i.quantity + 1 : i.quantity - 1;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean)
    );
  };

  const getItemQuantity = (id, selectedSize = null) => {
    const item = cart.find((i) => isSameItem(i, id, selectedSize));
    return item ? item.quantity : 0;
  };

  const isInCart = (id, selectedSize = null) =>
    !!cart.find((i) => isSameItem(i, id, selectedSize));

  const [addedItemId, setAddedItemId] = useState(null);
  const handleAdd = (item, selectedSize = null) => {
    addToCart(item, selectedSize);
    setAddedItemId(`${item._id}-${selectedSize?._id || "default"}`);
    setTimeout(() => setAddedItemId(null), 1000);
  };

  // -----------------------------
  // Totals
  // -----------------------------
  const totalItems = cart.reduce((sum, i) => sum + (i.quantity ?? 0), 0);
  const totalAmount = cart.reduce(
    (sum, i) => sum + (i.quantity ?? 0) * (i.finalPrice ?? 0),
    0
  );
  const offerAmount = cart.reduce((sum, i) => {
    const basePrice =
      i.productType === "Clothing" ? i.selectedSize?.price ?? 0 : i.price ?? 0;
    const sellingPrice = i.finalPrice ?? 0;
    return sum + (i.quantity ?? 0) * (basePrice - sellingPrice);
  }, 0);

  //WishList
  const [wishlist, setWishlist] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const storedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(storedWishlist);
  }, []);

  // Update localStorage whenever wishlist changes
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId); // Remove
      } else {
        return [...prev, productId]; // Add
      }
    });
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  // -----------------------------
  // Expose context
  // -----------------------------
  const value = {
    backendUrl,
    socket,
    user,
    setUser,
    isAuthenticated: !!user,
    loading,
    checkAuth,

    shop,
    setShop,
    CurrentShopData,
    setCurrentShopData,
    reload,
    setReload,
    shopUsername,
    setShopUsername,

    category,
    setCategory,
    items,
    setItems,
    orders,
    setOrders,
    enquiries,
    setEnquiries,
    plan,
    setPlan,
    InvoiceData,
    setInvoiceData,
    SelectedTemplate,
    setSelectedTemplate,

    cart,
    setCart,
    addToCart,
    handleAdd,
    removeFromCart,
    updateQuantity,
    handleQuantityChange,
    getItemQuantity,
    isInCart,
    totalItems,
    totalAmount,
    offerAmount,
    addedItemId,
    setAddedItemId,
    client,
    setClient,

    // wishlist
    wishlist,
    toggleWishlist,
    isInWishlist,
    count: wishlist.length,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
