import React, { createContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { io } from "socket.io-client";
import { motion } from "framer-motion";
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
        if (!shopData) throw new Error("Shop data not yet Created!");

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
            safeFetch(`${backendUrl}/api/orders/shop/${shopData._id}`),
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

// 🧠 Smart Item Comparator
const isSameItem = (item, id, selectedSize, selectedVariant) => {
  // 🎽 Clothing (size-based)
  if (selectedSize) {
    return item._id === id && item.selectedSize?.size === selectedSize?.size;
  }

  // 🍎 Grocery (variant-based)
  if (selectedVariant) {
    return item._id === id && item.selectedVariant?._id === selectedVariant?._id;
  }

  // 🧍 Default product
  return item._id === id;
};

// ➕ Add to Cart
// const addToCart = (item, selectedSize = null, selectedVariant = null) => {
//   console.log(selectedSize)
//     console.log(selectedVariant)
//   setCart((prev) => {
//     const existing = prev.find((i) =>
//       isSameItem(i, item._id, selectedSize, selectedVariant)
//     );

//     const finalPrice =
//       item.productType === "Clothing"
//         ? Number(selectedSize?.offerPrice ?? selectedSize?.price ?? 0)
//         : item.productType === "Grocery"
//         ? Number(selectedVariant?.offerPrice ?? selectedVariant?.price ?? 0)
//         : Number(item.offerPrice ?? item.price ?? 0);

//     if (existing) {
//       toast("Quantity increased", {
//         icon: "🛒",
//         id: `qty-${item._id}-${selectedSize?._id || selectedVariant?._id || "default"}`,
//       });
//       return prev.map((i) =>
//         isSameItem(i, item._id, selectedSize, selectedVariant)
//           ? { ...i, quantity: i.quantity + 1 }
//           : i
//       );
//     } else {
//       toast.success(
//         `${item.itemName}${
//           selectedSize
//             ? ` (${selectedSize.label || selectedSize.size})`
//             : selectedVariant
//             ? ` (${selectedVariant.label})`
//             : ""
//         } added to cart`,
//         {
//           icon: "✅",
//           id: `add-${item._id}-${selectedSize?._id || selectedVariant?._id || "default"}`,
//         }
//       );
//       return [
//         ...prev,
//         {
//           ...item,
//           selectedSize,
//           selectedVariant,
//           finalPrice,
//           quantity: 1,
//         },
//       ];
//     }
//   });
// };


// const addToCart = (product, selection, type) => {
//   console.log(selection)
//   setCart((prev) => {
//     const updatedCart = [...prev];
//     let message = "";

//     if (type === "size") {
//       // 👕 Clothing: each size separate
//       const existingIndex = updatedCart.findIndex(
//         (p) => p._id === product._id && p.selectedSize?._id === selection?._id
//       );

//       if (existingIndex >= 0) {
//         updatedCart[existingIndex].quantity += 1;
//         message = `Added another (${selection?.size}) Size - ${product.itemName}`;
//       } else {
//         updatedCart.push({
//           ...product,
//           selectedSize: selection,
//           quantity: 1,
//         });
//         message = `🛍️ Added (${selection?.size}) Size - ${product.itemName} to cart`;
//       }
//     } 
    
//     else if (type === "variant") {
//       // 🧂 Grocery: treat each variant separately
//       const existingIndex = updatedCart.findIndex(
//         (p) => p._id === product._id && p.selectedVariant?._id === selection?._id
//       );

//       if (existingIndex >= 0) {
//         updatedCart[existingIndex].quantity += 1;
//         message = `Added another ${selection?.label || selection?.variantName} - ${product.itemName}`;
//       } else {
//         updatedCart.push({
//           ...product,
//           selectedVariant: selection,
//           quantity: 1,
//         });
//         message = `🧂 Added ${selection?.label || selection?.variantName} - ${product.itemName} to cart`;
//       }
//     } 
    
//     else {
//       // Default products
//       const existingIndex = updatedCart.findIndex((p) => p._id === product._id);
//       if (existingIndex >= 0) {
//         updatedCart[existingIndex].quantity += 1;
//         message = `Added another ${product.itemName}`;
//       } else {
//         updatedCart.push({ ...product, quantity: 1 });
//         message = `🛒 Added ${product.itemName} to cart`;
//       }
//     }

//     // ✅ Show toast only once after update
//     if (message) toast.success(message, { duration: 1800 });

//     return updatedCart;
//   });
// };

const addToCart = (product, selection, type) => {
  setCart((prev) => {
    const updatedCart = [...prev];
    let message = "";
    let icon = "🛒";

    if (type === "size") {
      const existingIndex = updatedCart.findIndex(
        (p) => p._id === product._id && p.selectedSize?._id === selection?._id
      );

      if (existingIndex >= 0) {
        updatedCart[existingIndex].quantity += 1;
        message = `Added another (${selection?.size}) Size - ${product.itemName}`;
        icon = "👕";
      } else {
        updatedCart.push({ ...product, selectedSize: selection, quantity: 1 });
        message = `🛍️ Added (${selection?.size}) Size - ${product.itemName} to cart`;
        icon = "👕";
      }
    } 
    else if (type === "variant") {
      const existingIndex = updatedCart.findIndex(
        (p) => p._id === product._id && p.selectedVariant?._id === selection?._id
      );

      if (existingIndex >= 0) {
        updatedCart[existingIndex].quantity += 1;
        message = `Added another ${selection?.label || selection?.variantName} - ${product.itemName}`;
        icon = "🧂";
      } else {
        updatedCart.push({ ...product, selectedVariant: selection, quantity: 1 });
        message = `🛍️Added ${selection?.label || selection?.variantName} - ${product.itemName} to cart`;
        icon = "🧂";
      }
    } 
    else {
      const existingIndex = updatedCart.findIndex((p) => p._id === product._id);
      if (existingIndex >= 0) {
        updatedCart[existingIndex].quantity += 1;
        message = `Added another ${product.itemName}`;
      } else {
        updatedCart.push({ ...product, quantity: 1 });
        message = `🛒 Added ${product.itemName} to cart`;
      }
    }

    // 🎨 Beautiful animated toast
    if (message) {
      toast.custom((t) => (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3, type: "spring" }}
          className={`max-w-sm w-[320px] bg-white shadow-2xl border border-gray-100 rounded-xl p-4 flex items-center gap-3
          ${t.visible ? "opacity-100" : "opacity-0"} 
          backdrop-blur-md`}
        >
          <span className="text-2xl">{icon}</span>
          <div className="flex-1">
            <p className="font-semibold text-gray-800 text-sm leading-tight">
              {message}
            </p>
      
          </div>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="text-gray-400 hover:text-gray-600 text-lg"
          >
            ✕
          </button>
        </motion.div>
      ), { duration: 2500 });
    }

    return updatedCart;
  });
};
// ➕ / ➖ Handle Quantity Change
const handleQuantityChange = (id, action, selectedSize = null, selectedVariant = null) => {
  setCart((prev) =>
    prev.map((item) => {
      if (isSameItem(item, id, selectedSize, selectedVariant)) {
        let newQty = action === "inc" ? item.quantity + 1 : item.quantity - 1;
        return { ...item, quantity: Math.max(newQty, 1) }; // never below 1
      }
      return item;
    })
  );
};

// 🔁 Update Quantity directly
const updateQuantity = (id, newQty, selectedSize = null, selectedVariant = null) => {
  if (newQty <= 0) {
    removeFromCart(id, selectedSize, selectedVariant);
    return;
  }

  setCart((prev) =>
    prev.map((item) =>
      isSameItem(item, id, selectedSize, selectedVariant)
        ? { ...item, quantity: newQty }
        : item
    )
  );
};

// ❌ Remove from Cart
const removeFromCart = (id, selectedSize = null, selectedVariant = null) => {
  setCart((prev) =>
    prev.filter((item) => !isSameItem(item, id, selectedSize, selectedVariant))
  );
};

// 🔍 Get Item Quantity
const getItemQuantity = (id, selectedSize = null, selectedVariant = null) => {
  const item = cart.find((i) => isSameItem(i, id, selectedSize, selectedVariant));
  return item ? item.quantity : 0;
};

// ✅ Check if Item is in Cart
const isInCart = (id, selectedSize = null, selectedVariant = null) =>
  !!cart.find((i) => isSameItem(i, id, selectedSize, selectedVariant));






// ✳️ Handle Add Animation
const [addedItemId, setAddedItemId] = useState(null);
const handleAdd = (item, selectedSize = null, selectedVariant = null) => {
  addToCart(item, selectedSize, selectedVariant);
  setAddedItemId(`${item._id}-${selectedSize?._id || selectedVariant?._id || "default"}`);
  setTimeout(() => setAddedItemId(null), 1000);
};


  // Totals
  // -----------------------------
// 🛒 Calculate total items
const totalItems = cart.reduce((sum, item) => sum + (item.quantity ?? 0), 0);

// 💰 Calculate total amount
const totalAmount = cart.reduce((sum, item) => {
  let price = 0;

  if (item.productType === "Clothing") {
    // Use selected size offer price if exists
    price =
      item.selectedSize?.offerPrice ??
      item.selectedSize?.price ??
      item.offerPrice ??
      item.price ??
      0;
  } else if (item.productType === "Grocery") {
    // Use selected variant offer price if exists
    price =
      item.selectedSize?.offerPrice ??
      item.selectedSize?.price ??
      item.offerPrice ??
      item.price ??
      0;
  } else {
    // Default for other product types
    price = item.finalPrice ?? item.offerPrice ?? item.price ?? 0;
  }

  return sum + (item.quantity ?? 0) * price;
}, 0);

// 🎁 Calculate offer discount (difference between MRP and selling price)
const offerAmount = cart.reduce((sum, item) => {
  let basePrice = 0;
  let offerPrice = 0;

  if (item.productType === "Clothing") {
    basePrice = item.selectedSize?.price ?? item.price ?? 0;
    offerPrice =
      item.selectedSize?.offerPrice ??
      item.selectedSize?.price ??
      item.offerPrice ??
      item.price ??
      0;
  } else if (item.productType === "Grocery") {
    basePrice = item.selectedSize?.price ?? item.price ?? 0;
    offerPrice =
      item.selectedSize?.offerPrice ??
      item.selectedSize?.price ??
      item.offerPrice ??
      item.price ??
      0;
  } else {
    basePrice = item.price ?? 0;
    offerPrice = item.offerPrice ?? item.price ?? 0;
  }

  const discount = basePrice - offerPrice;
  return sum + (item.quantity ?? 0) * Math.max(discount, 0);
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
