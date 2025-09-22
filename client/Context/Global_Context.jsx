// import React, { createContext, useState, useEffect } from "react";
// import Cookies from "js-cookie";
// import axios from "axios";
// import { useLocation } from "react-router-dom";
// import toast from "react-hot-toast";
// // Create context
// export const AppContext = createContext();

// // Context provider
// export const AppContextProvider = ({ children }) => {
//   const location = useLocation();
//   const backendUrl = import.meta.env.VITE_APP_BACKEND_API_URL;
//   const [user, setUser] = useState(null); // user info from token
//   const [loading, setLoading] = useState(true); // useful for auth guard
//   let [shopUsername, setShopUsername] = useState();
//   //Shop Details
//   const [shop, setShop] = useState([]);
//   const [reload, setReload] = useState(false); // <- trigger
//   const [CurrentShopData, setCurrentShopData] = useState([]);
//   //category
//   const [category, setCategory] = useState([]);
//   const [items, setItems] = useState([]);
//   const [orders, setOrders] = useState([]);
//   const [enquiries, setEnquiries] = useState([]);
//   const [plan, setPlan] = useState([]);
//   //Invoice

//   let [InvoiceData, setInvoiceData] = useState();

//   //Template
//   const [SelectedTemplate, setSelectedTemplate] = useState(null);
//   // 🔐 Run once on app load to validate token

//   const checkAuth = async () => {
//     try {
//       const res = await axios.get(`${backendUrl}/api/protected`, {
//         withCredentials: true, // ✅ sends cookie
//       });
//       setUser(res.data.user); // assuming backend sends decoded user info
//     } catch (error) {
//       setUser(null); // not authenticated
//       console.error(
//         "Auth error:",
//         error.response?.data.message || error.message
//       );
//     } finally {
//       setLoading(false); // finished checking
//     }
//   };
// useEffect(() => {
//   let isMounted = true;
//   const controller = new AbortController(); // for request cancellation

//   const fetchData = async () => {
//     try {
//       // Step 1: Fetch Shop (needed for shopUsername)
//       const shopResponse = await axios.get(`${backendUrl}/api/shop`, {
//         withCredentials: true,
//         signal: controller.signal,
//       });

//       const shopData = shopResponse?.data?.data?.[0];
//       if (!shopData) throw new Error("Shop data not found");

//       if (isMounted) {
//         setShop(shopResponse.data.data);
//         setReload(false); // reset reload once data is fetched
//       }else{
//         setShop([])
//       }

//       // Step 2: Fetch all dependent data in parallel
//       const [categoryRes, itemRes, orderRes, enquiryRes, planRes] = await Promise.all([
//         axios.get(`${backendUrl}/api/category/${shopData.shopUsername}`, {
//           withCredentials: true,
//           signal: controller.signal,
//         }),
//         axios.get(`${backendUrl}/api/item/shop/${shopData.shopUsername}`, {
//           withCredentials: true,
//           signal: controller.signal,
//         }),
//         axios.get(`${backendUrl}/api/orders/allOrderShop/${shopData.shopUsername}`, {
//           withCredentials: true,
//           signal: controller.signal,
//         }),
//         axios.get(`${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`, {
//           withCredentials: true,
//           signal: controller.signal,
//         }),
//         axios.get(`${backendUrl}/api/subscription/check`, {
//           withCredentials: true,
//           signal: controller.signal,
//         }),
//       ]);

//       if (isMounted) {
//         setCategory(categoryRes.data?.data);
//         setItems(itemRes.data?.data);
//         setOrders(orderRes.data?.data);
//         setEnquiries(enquiryRes.data?.data);
//         setPlan(planRes.data);
//       }
//     } catch (error) {
//       if (!axios.isCancel(error)) {
//         console.error(error.response?.data?.message || "Failed to fetch data");
//       }
//     } finally {
//       if (isMounted) setLoading(false);
//     }
//   };

//   if(user?.role === 'user'){
//   fetchData();
//   }

//   return () => {
//     isMounted = false;
//     controller.abort(); // cancel ongoing requests
//   };
// }, [location.pathname, reload]);

//   useEffect(() => {
//     checkAuth();
//   }, [location.pathname]);

//   //Cart Sesssion
//   const [cart, setCart] = useState(() => {
//     const saved = sessionStorage.getItem("cart");
//     return saved ? JSON.parse(saved) : [];
//   });

//   useEffect(() => {
//     sessionStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

// // Add to Cart
// const addToCart = (item, selectedSize = null) => {
//   setCart((prev) => {
//     const existing = prev.find(
//       (i) =>
//         i._id === item._id &&
//         (item.productType === "Clothing"
//           ? i.selectedSize?._id === selectedSize?._id
//           : true)
//     );

//     if (existing) {
//       toast("Quantity increased", {
//         icon: "🛒",
//         id: `qty-${item._id}-${selectedSize?._id || "default"}`,
//       });

//       return prev.map((i) =>
//         i._id === item._id &&
//         (item.productType === "Clothing"
//           ? i.selectedSize?._id === selectedSize?._id
//           : true)
//           ? { ...i, quantity: i.quantity + 1 }
//           : i
//       );
//     } else {
//       // Correctly select the price

// const finalPrice =
//   item.productType === "Clothing"
//     ? Number(selectedSize?.offerPrice || selectedSize?.price || 0)
//     : Number(item.offerPrice || item.price || 0);

//       toast.success(
//         `${item.itemName}${selectedSize ? " (" + selectedSize.size + ")" : ""} added to cart`,
//         {
//           icon: "✅",
//           id: `add-${item._id}-${selectedSize?._id || "default"}`,
//         }
//       );

//       return [
//         ...prev,
//         {
//           ...item,
//           selectedSize,
//           finalPrice,
//           quantity: 1,
//         },
//       ];
//     }
//   });
// };

// const [addedItemId, setAddedItemId] = useState(null);

// const handleAdd = (item, selectedSize = null) => {
//   addToCart(item, selectedSize); // use updated addToCart
//   setAddedItemId(`${item._id}-${selectedSize?.size || "default"}`);
//   setTimeout(() => setAddedItemId(null), 1000);
// };

// // Remove Item
// const removeFromCart = (id, selectedSize = null) => {
//   setCart((prev) => {
//     const removedItem = prev.find(
//       (item) =>
//         item._id === id &&
//         (selectedSize ? item.selectedSize?.size === selectedSize.size : true)
//     );

//     if (removedItem) {
//       const toastId = `remove-${id}-${selectedSize?.size || "default"}`;
//       toast.dismiss(toastId);
//       toast(`${removedItem.itemName} removed from cart`, {
//         icon: "🗑️",
//         id: toastId,
//       });
//     }

//     return prev.filter(
//       (item) =>
//         !(item._id === id &&
//           (selectedSize ? item.selectedSize?.size === selectedSize.size : true))
//     );
//   });
// };

// // Check if in Cart
// const isInCart = (id, selectedSize = null) => {
//   return cart.find(
//     (item) =>
//       item._id === id &&
//       (selectedSize ? item.selectedSize?.size === selectedSize.size : true)
//   );
// };

// // Update Quantity
// const handleQuantityChange = (id, action, selectedSize = null) => {
//   setCart((prevCart) =>
//     prevCart
//       .map((item) => {
//         if (
//           item._id === id &&
//           (selectedSize ? item.selectedSize?.size === selectedSize.size : true)
//         ) {
//           const newQty = action === "inc" ? item.quantity + 1 : item.quantity - 1;
//           return newQty > 0 ? { ...item, quantity: newQty } : null;
//         }
//         return item;
//       })
//       .filter(Boolean)
//   );
// };

// const getItemQuantity = (id, selectedSize = null) => {
//   const item = cart.find(
//     (i) =>
//       i._id === id &&
//       (selectedSize ? i.selectedSize?.size === selectedSize.size : true)
//   );
//   return item ? item.quantity : 0;
// };

// const updateQuantity = (id, newQty, selectedSize = null) => {
//   setCart((prev) =>
//     prev.map((item) =>
//       item._id === id &&
//       (selectedSize ? item.selectedSize?.size === selectedSize.size : true)
//         ? { ...item, quantity: newQty }
//         : item
//     )
//   );
// };

// // ======================
// // ✅ Totals (Safe Numbers)
// // ======================
// const totalItems = cart.reduce((sum, i) => sum + (i.quantity ?? 0), 0);

// const totalAmount = cart.reduce(
//   (sum, i) => sum + (i.quantity ?? 0) * (i.finalPrice ?? i.offerPrice ?? i.price ?? 0),
//   0
// );

// const offerAmount = cart.reduce(
//   (sum, i) => {
//     const basePrice =
//       i.productType === "Clothing"
//         ? i.selectedSize?.price ?? 0
//         : i.price ?? 0;
//     const sellingPrice = i.finalPrice ?? i.offerPrice ?? i.price ?? 0;
//     return sum + (i.quantity ?? 0) * (basePrice - sellingPrice);
//   },
//   0
// );

//   // Expose shared values/functions
//   const value = {
//     backendUrl,
//     user,
//     setUser,
//     isAuthenticated: !!user,
//     loading,
//     checkAuth,
//     shop,
//     setShop,
//     setLoading,
//     CurrentShopData,
//     setCurrentShopData,
//     reload,
//     setReload,
//     shopUsername,
//     setShopUsername,

//     //category
//     category,
//     setCategory,
//     items,
//     setItems,
//     plan,
//     setPlan,
//     // Cart
//     setCart,
//     cart,
//     addToCart,
//     removeFromCart,
//     totalItems,
//     totalAmount,
//     offerAmount,
//     addedItemId,
//     setAddedItemId,
//     handleAdd,
//     isInCart,
//     handleQuantityChange,
//     getItemQuantity,
//     updateQuantity,
//     // orders
//     orders,
//     setOrders,
//     enquiries,
//     setEnquiries,
//     //Template
//     SelectedTemplate,
//     setSelectedTemplate,
//     //Invoice
//     InvoiceData,
//     setInvoiceData,
//   };

//   return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
// };
import React, { createContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const location = useLocation();
  const backendUrl = import.meta.env.VITE_APP_BACKEND_API_URL;

  // -----------------------------
  // Auth & User
  // -----------------------------
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/protected`, {
        withCredentials: true,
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

        // Fetch other data in parallel
        const [categoryRes, itemRes, orderRes, enquiryRes, planRes] =
          await Promise.all([
            axios.get(`${backendUrl}/api/category/${shopData.shopUsername}`, {
              withCredentials: true,
              signal: controller.signal,
            }),
            axios.get(`${backendUrl}/api/item/shop/${shopData.shopUsername}`, {
              withCredentials: true,
              signal: controller.signal,
            }),
            axios.get(
              `${backendUrl}/api/orders/allOrderShop/${shopData.shopUsername}`,
              { withCredentials: true, signal: controller.signal }
            ),
            axios.get(
              `${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`,
              { withCredentials: true, signal: controller.signal }
            ),
            axios.get(`${backendUrl}/api/subscription/check`, {
              withCredentials: true,
              signal: controller.signal,
            }),
          ]);

        if (isMounted) {
          setCategory(categoryRes.data?.data || []);
          setItems(itemRes.data?.data || []);
          setOrders(orderRes.data?.data || []);
          setEnquiries(enquiryRes.data?.data || []);
          setPlan(planRes.data || []);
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
    console.log(selectedSize);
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

  // -----------------------------
  // Expose context
  // -----------------------------
  const value = {
    backendUrl,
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
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
