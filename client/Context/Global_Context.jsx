import React, { createContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { io } from "socket.io-client";
import { motion } from "framer-motion";
export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const location = useLocation();
  const backendUrl = import.meta.env.VITE_APP_BACKEND_API_URL;
  const [socket, setSocket] = useState(null);
  let navigate = useNavigate();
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
  const [signUpToggle, setSignUpToggle] = useState(false);

  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
  console.log(shop);
  // Compute paths safely
  const homePath =
    hostname === "localhost" || hostname === "onlineshop4u.in"
      ? shop[0]?.shopUsername
        ? `/${shop[0].shopUsername}`
        : "/"
      : "/";
  //client

  let [client, setClient] = useState([]);

  const fetchClient = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/clientAuth/clientFullData`,
        {
          withCredentials: true, // important if using cookies
        },
      );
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
              `${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`,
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

  // const addToCart = (product, selectedOption = null) => {
  //   setCart((prev) => {
  //     const updatedCart = [...prev];

  //     const existingIndex = updatedCart.findIndex(
  //       (p) =>
  //         p._id === product._id &&
  //         (p.selectedOption?._id || null) === (selectedOption?._id || null)
  //     );

  //     if (existingIndex >= 0) {
  //       updatedCart[existingIndex].quantity += 1;
  //     } else {
  //       updatedCart.push({
  //         ...product,
  //         selectedOption: selectedOption || null,
  //         quantity: 1,
  //       });
  //     }

  //     return updatedCart;
  //   });
  // };
  const addToCart = (product, selectedOption = null) => {
    setCart((prev) => {
      const updatedCart = [...prev];

      const existingIndex = updatedCart.findIndex(
        (p) =>
          p._id === product._id &&
          (p.selectedOption?._id || null) === (selectedOption?._id || null),
      );

      const variantLabel =
        selectedOption?.size ||
        selectedOption?.colorName ||
        selectedOption?.label ||
        "";

      if (existingIndex >= 0) {
        updatedCart[existingIndex].quantity += 1;

        // toast.success(
        //   `${product.itemName} ${variantLabel ? `(${variantLabel})` : ""} quantity updated`
        // );

        toast.custom((t) => (
          <div className="bg-white shadow-lg rounded-xl px-4 py-3 flex items-center gap-3 border border-gray-100">
            <img
              src={
                selectedOption?.ImageAddress?.[0] || product?.ImageAddress?.[0]
              }
              alt=""
              className="w-12 h-12 object-contain rounded-md"
            />
            <div>
              <p className="text-xs text-gray-500">
                {product.itemName}-{variantLabel && variantLabel}
              </p>
              <p className="text-xs font-medium text-gray-800">Added to cart</p>
            </div>
            <button
              onClick={() => {
           
                                        navigate({
  pathname: `${homePath}/view-cart`,
  search: `?marketplace=${encodeURIComponent(shop[0]?.shopName || "")}`,
})
                toast.dismiss(t.id);
              }}
              className="text-indigo-600 text-xs font-semibold"
            >
              View Cart
            </button>
          </div>
        ));
      } else {
        updatedCart.push({
          ...product,
          selectedOption: selectedOption || null,
          quantity: 1,
        });

        // toast.success(
        //   `${product.itemName} ${variantLabel ? `(${variantLabel})` : ""} added to cart`
        // );
        toast.custom((t) => (
          <div className="bg-white shadow-lg rounded-xl px-4 py-3 flex items-center gap-3 border border-gray-100">
            <img
              src={
                selectedOption?.ImageAddress?.[0] || product?.ImageAddress?.[0]
              }
              alt=""
              className="w-12 h-12 object-contain rounded-md"
            />
            <div>
              <p className="text-sm font-medium text-gray-800">Added to cart</p>
              <p className="text-xs text-gray-500">{product.itemName}</p>
            </div>
            <button
              onClick={() => {
            
                                                        navigate({
  pathname: `${homePath}/view-cart`,
  search: `?marketplace=${encodeURIComponent(shop[0]?.shopName || "")}`,
})
                toast.dismiss(t.id);
              }}
              className="text-indigo-600 text-xs font-semibold"
            >
              View Cart
            </button>
          </div>
        ));
      }

      return updatedCart;
    });
  };

  const isSameItem = (item, id, selectedOption = null) => {
    return (
      item._id === id &&
      (item.selectedOption?._id || null) === (selectedOption?._id || null)
    );
  };

  // ➕ / ➖ Handle Quantity Change
  const handleQuantityChange = (
    id,
    action,
    selectedSize = null,
    selectedVariant = null,
  ) => {
    setCart((prev) =>
      prev.map((item) => {
        if (isSameItem(item, id, selectedSize, selectedVariant)) {
          let newQty = action === "inc" ? item.quantity + 1 : item.quantity - 1;
          return { ...item, quantity: Math.max(newQty, 1) }; // never below 1
        }
        return item;
      }),
    );
  };

  const updateQuantity = (id, newQty, selectedOption = null) => {
    if (newQty <= 0) {
      removeFromCart(id, selectedOption);
      return;
    }

    setCart((prev) =>
      prev.map((item) =>
        isSameItem(item, id, selectedOption)
          ? { ...item, quantity: newQty }
          : item,
      ),
    );
  };

  const removeFromCart = (id, selectedOption = null) => {
    setCart((prev) =>
      prev.filter((item) => !isSameItem(item, id, selectedOption)),
    );
  };
  const getItemQuantity = (id, selectedOption = null) => {
    const item = cart.find((i) => isSameItem(i, id, selectedOption));
    return item ? item.quantity : 0;
  };

  // ✅ Check if Item is in Cart
  const isInCart = (id, selectedSize = null, selectedVariant = null) =>
    !!cart.find((i) => isSameItem(i, id, selectedSize, selectedVariant));

  // ✳️ Handle Add Animation
  const [addedItemId, setAddedItemId] = useState(null);
  const handleAdd = (item, selectedSize = null, selectedVariant = null) => {
    addToCart(item, selectedSize, selectedVariant);
    setAddedItemId(
      `${item._id}-${selectedSize?._id || selectedVariant?._id || "default"}`,
    );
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

  const fetchWishlist = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/clientAuth/wishlist`, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });

      if (res.data.success) {
        setWishlist(res.data.wishlist || []);
      }
    } catch (error) {
      console.error("Fetch wishlist failed:", error);
    }
  };

  // Update localStorage whenever wishlist changes
  useEffect(() => {
    if (client) {
      fetchWishlist();
    }
  }, [client]);

  // const toggleWishlist = async (item, selectedOption) => {
  //   if (!item?._id) return;

  //   const productId = item._id.toString();
  //   const variantId = selectedOption?._id?.toString() || null;

  //   const exists = isInWishlist(productId, variantId);

  //   try {
  //     const url = exists
  //       ? `${backendUrl}/api/clientAuth/wishlist/remove`
  //       : `${backendUrl}/api/clientAuth/wishlist/add`;

  //     await axios.post(
  //       url,
  //       { productId, variantId },
  //       { withCredentials: true }
  //     );

  //     await fetchWishlist(); // single source of truth
  //   } catch (error) {
  //     console.error("Wishlist toggle failed:", error);
  //   }
  // };
  const toggleWishlist = async (item, selectedOption) => {
    if (!item?._id) return;

    // 🔥 BLOCK IF NOT LOGGED IN
    if (!client) {
      toast.error("Please Register (Or) Login to continue!");
      setTimeout(() => {
        setSignUpToggle(true); // open auth modal
      }, 3000);

      return;
    }

    const productId = item._id.toString();
    const variantId = selectedOption?._id?.toString() || null;

    const exists = isInWishlist(productId, variantId);

    try {
      const url = exists
        ? `${backendUrl}/api/clientAuth/wishlist/remove`
        : `${backendUrl}/api/clientAuth/wishlist/add`;

      await axios.post(
        url,
        { productId, variantId },
        { withCredentials: true },
      );

      await fetchWishlist();
    } catch (error) {
      console.error("Wishlist toggle failed:", error);
    }
  };

  const removeFromWishlist = async (productId, variantId) => {
    try {
      await axios.post(
        `${backendUrl}/api/clientAuth/wishlist/remove`,
        { productId, variantId },
        { withCredentials: true },
      );

      await fetchWishlist(); // don't manually filter
    } catch (error) {
      console.error("Remove wishlist failed:", error);
    }
  };

  const isInWishlist = (productId, variantId = null) => {
    return wishlist.some((item) => {
      const storedProductId =
        typeof item.productId === "object"
          ? item.productId._id
          : item.productId;

      return (
        storedProductId === productId &&
        (item.variantId || null) === (variantId || null)
      );
    });
  };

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
    fetchWishlist,
    removeFromWishlist,
    signUpToggle,
    setSignUpToggle,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
