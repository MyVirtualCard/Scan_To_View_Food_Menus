import React, {
  createContext,
  useState,
  useEffect,
  useMemo,
  useRef,
} from "react";
import Cookies from "js-cookie";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { io } from "socket.io-client";
import { motion } from "framer-motion";
import { showCartToast } from "./showCartToast";
import { getStoreTemplate } from "../src/Routes/StoreRoutes/storeTemplates";
export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const location = useLocation();
  const backendUrl = import.meta.env.VITE_APP_BACKEND_API_URL;
  let navigate = useNavigate();

  // -----------------------------
  // Auth & User
  // -----------------------------
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [templateData, setTemplateData] = useState(null);
  // Context
  const [pageLoading, setPageLoading] = useState(false);
  const checkAuth = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setUser(null);
        return;
      }

      const res = await axios.get(`${backendUrl}/api/protected`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUser(res.data.user);
    } catch (err) {
      if (err.response?.status === 401) {
        setUser(null);
        localStorage.removeItem("token"); // cleanup
      } else {
        console.error("Auth check failed:", err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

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
  const [shopData, setShopData] = useState(null);
  /* ---------------- ROUTE GUARD ---------------- */

  const MAIN_DOMAIN = "onlineshop4u.in";

  const abortRef = useRef(null);
  const currentShopRef = useRef(null);

  const MAIN_DOMAINS = ["localhost", "onlineshop4u.in"];

  const { shopIdentifier, isCustomDomain } = useMemo(() => {
    const rawHost = window.location.hostname
      .replace(/^www\./, "")
      .split(":")[0]
      .toLowerCase();

    const pathParts = location.pathname.split("/").filter(Boolean);

    const isLocal = rawHost === "localhost" || rawHost.startsWith("127.");

    const isMain = MAIN_DOMAINS.includes(rawHost);

    const custom = !isLocal && !isMain;

    return {
      shopIdentifier: custom ? rawHost : pathParts[0] || null,
      isCustomDomain: custom,
    };
  }, [location.pathname, location.hostname]);
  useEffect(() => {
    if (!shopIdentifier) return; // 🔥 guard

    if (currentShopRef.current === shopIdentifier) return;

    if (abortRef.current) abortRef.current.abort();

    const controller = new AbortController();
    abortRef.current = controller;

    const fetchStore = async () => {
      try {
        const apiUrl = isCustomDomain
          ? `${backendUrl}/api/allData/customShop/${shopIdentifier}`
          : `${backendUrl}/api/allData/${shopIdentifier}`;

        const { data } = await axios.get(apiUrl, {
          signal: controller.signal,
          timeout: 10000,
        });

        currentShopRef.current = shopIdentifier;

        setShopData({
          Shop: data?.shop || null,
          Items: data?.allItems || [],
          Categories: data?.categories || [],
        });
      } catch (err) {
        if (axios.isCancel(err)) return;

        console.error("Shop fetch failed:", err);

        setShopData({
          Shop: null,
          Items: [],
          Categories: [],
        });
      }
    };

    fetchStore();

    return () => controller.abort();
  }, [shopIdentifier, isCustomDomain, backendUrl]);

  const buildPath = (path) => {
    if (!path) return "/";

    if (isCustomDomain) {
      return path;
    }

    if (!shopData?.Shop?.shopUsername) {
      return path;
    }

    return `/${shopData?.Shop?.shopUsername}${path}`;
  };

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
  const [hasActivePlan, setHasActivePlan] = useState(false);
  const [hasActiveDemo, setHasActiveDemo] = useState(false);
  const [demoExpired, setDemoExpired] = useState(false);
  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const safeFetch = async (url) => {
      try {
        const res = await axios.get(url, {
          withCredentials: true,
          signal: controller.signal,
        });
        return res.data;
      } catch (err) {
        if (err.response?.status === 404) return {};
        if (!axios.isCancel(err)) {
          console.error(`Error fetching ${url}:`, err.message);
        }
        return {};
      }
    };

    const fetchData = async () => {
      try {
        // 1️⃣ Check subscription/demo first
        const planRes = await safeFetch(`${backendUrl}/api/subscription/check`);
        if (!isMounted) return;

        setPlan(planRes || {});
        setHasActivePlan(!!planRes?.hasActivePlan);
        setHasActiveDemo(!!planRes?.hasActiveDemo);
        setDemoExpired(!!planRes?.demoExpired);

        const canAccessStore = planRes?.hasActivePlan || planRes?.hasActiveDemo;

        if (!canAccessStore) {
          setShop([]);
          setCurrentShopData(null);
          setLoading(false);
          return;
        }

        // 2️⃣ Fetch shop
        const shopRes = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true,
          signal: controller.signal,
        });

        const shopData = shopRes?.data?.data?.[0];

        setShop(shopRes?.data?.data || []);

        if (!shopData) {
          setShopUsername("");
          return;
        }

        setShopUsername(shopData.shopUsername);

        // 3️⃣ Fetch remaining data in parallel
        const [categoryRes, itemRes, orderRes, enquiryRes] = await Promise.all([
          safeFetch(`${backendUrl}/api/category/${shopData.shopUsername}`),
          safeFetch(`${backendUrl}/api/item/shop/${shopData.shopUsername}`),
          safeFetch(`${backendUrl}/api/orders/shop/${shopData._id}`),
          safeFetch(
            `${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`,
          ),
        ]);

        if (!isMounted) return;

        setCategory(categoryRes?.data || []);
        setItems(itemRes?.data || []);
        setOrders(orderRes?.order || []);
        setEnquiries(enquiryRes?.data || []);
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error(err.response?.data?.message || err.message);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    if (!loading && user?.role === "user") {
      fetchData();
    }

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

  const buildCartKey = (item, selectedOption = null) => {
    const itemId = item?._id || item?.id || item?.slug;

    if (!itemId) {
      console.error("Missing item id for cart key", item, selectedOption);
      return "";
    }

    if (!selectedOption) {
      return `${itemId}-base`;
    }

    if (selectedOption.type === "Footwear") {
      const sizeId = selectedOption.sizeId || "nosize";
      const colorId = selectedOption.colorId || "nocolor";
      return `${itemId}-footwear-${sizeId}-${colorId}`;
    }

    if (selectedOption.variantId) {
      return `${itemId}-${selectedOption.type || "variant"}-${selectedOption.variantId}`;
    }

    return `${itemId}-base`;
  };

  const getItemQuantity = (cartKey) => {
    if (!cartKey || !Array.isArray(cart)) return 0;
    return cart.find((item) => item.cartKey === cartKey)?.quantity ?? 0;
  };
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  const cartDrawerTimer = useRef(null);

  const openCartDrawerWithDelay = () => {
    if (cartDrawerTimer.current) {
      clearTimeout(cartDrawerTimer.current);
    }

    cartDrawerTimer.current = setTimeout(() => {
      setIsCartDrawerOpen(true);
    }, 200); // 0.2 seconds
  };
  // let shopUsername = shop[0]?.shopUsername;
  let customDomain = shop[0]?.customDomain;
  let isCustomDomainEnabled = shop[0]?.isCustomDomainEnabled;
  const isCustomDomainActive = Boolean(customDomain) && isCustomDomainEnabled;

  const basePath = isCustomDomainActive ? "/" : `/${shopUsername}`;
  const cleanBasePath = basePath === "/" ? "" : basePath;

  const navbarTheme = shop[0]?.theme?.navbar || {};
  const coreTheme = shop[0]?.theme?.core || {};

  const themeColors = {
    background: navbarTheme.background || "#0b5d5b",
    text: navbarTheme.text || "#ffffff",
    hoverText: navbarTheme.hoverText || coreTheme.primary || "#f97316",
    iconColor: navbarTheme.iconColor || "#ffffff",
    searchBg: "#ffffff",
    searchText: "#1f2937",
    searchPlaceholder: "#9ca3af",
    badgeBg: coreTheme.primary || "#ef4444",
    badgeText: coreTheme.buttonText || "#ffffff",
  };

  const mobileNavbarStyle = {
    backgroundColor: themeColors.background,
    color: themeColors.text,
    iconColor: themeColors.iconColor,
  };

  const addToCart = (product, selectedOption = null, quantity = 1) => {
    if (!product?._id) return;

    const productHasVariants =
      (product.variants?.length ?? 0) > 0 ||
      (product.sizes?.length ?? 0) > 0 ||
      (product.footwearVariants?.length ?? 0) > 0 ||
      (product.electronicVariants?.length ?? 0) > 0;

    if (productHasVariants && !selectedOption) {
      toast.error("Please select a variant");
      return;
    }

    const qty = Math.max(1, Number(quantity) || 1);

    // Resolve variant prices.
    const originalPrice = Number(
      selectedOption?.originalPrice ??
        selectedOption?.price ??
        product?.price ??
        0,
    );

    const sellingPrice = Number(
      selectedOption?.offerPrice ??
        selectedOption?.sellingPrice ??
        selectedOption?.price ??
        product?.offerPrice ??
        product?.price ??
        0,
    );

    const availableStock = Number(selectedOption?.stock ?? product?.stock ?? 0);

    const variantId =
      selectedOption?.variantId ??
      selectedOption?._id ??
      selectedOption?.id ??
      null;

    const cartOption = selectedOption
      ? {
          ...selectedOption,
          variantId,
          price: originalPrice,
          originalPrice,
          offerPrice: sellingPrice,
        }
      : null;

    const cartKey = buildCartKey(product, cartOption);

    if (!cartKey) {
      toast.error("Unable to add item");
      return;
    }

    if (availableStock <= 0) {
      toast.error("Out of stock");
      return;
    }

    setCart((prev) => {
      const cartItems = Array.isArray(prev) ? prev : [];

      const existingIndex = cartItems.findIndex(
        (item) => item.cartKey === cartKey,
      );

      if (existingIndex !== -1) {
        const updated = [...cartItems];
        const existingItem = updated[existingIndex];
        const newQuantity = Number(existingItem.quantity || 0) + qty;

        if (newQuantity > availableStock) {
          toast.error(`Only ${availableStock} item(s) available`);
          return prev;
        }

        updated[existingIndex] = {
          ...existingItem,
          quantity: newQuantity,
          stock: availableStock,
        };

        const image = existingItem.image;

        showCartToast({
          image,
          name: product.itemName,
          label: cartOption?.label,
          quantity: qty,
          navigate,
          cleanBasePath,
          mobileNavbarStyle,
        });

        openCartDrawerWithDelay();
        return updated;
      }

      if (qty > availableStock) {
        toast.error(`Only ${availableStock} item(s) available`);
        return prev;
      }

      const image =
        cartOption?.ImageAddress?.[0] ||
        cartOption?.images?.[0]?.url ||
        product?.ImageAddress?.[0] ||
        product?.images?.[0]?.url ||
        product?.image?.url ||
        null;

      const newCartItem = {
        cartKey,

        productId: product._id,
        variantId,
        sizeId: cartOption?.sizeId ?? null,
        colorId: cartOption?.colorId ?? null,

        shopId: product.shopId,
        productType: product.productType,
        variantType: cartOption?.type ?? null,

        name: product.itemName,
        slug: product.slug,
        image,

        // PRICE STRUCTURE
        price: sellingPrice,
        offerPrice: sellingPrice,
        originalPrice,
        discount: Number(
          cartOption?.discount ??
            (originalPrice > 0
              ? Math.round(
                  ((originalPrice - sellingPrice) / originalPrice) * 100,
                )
              : 0),
        ),

        quantity: qty,
        label: cartOption?.label ?? null,

        // GROCERY VARIANT DETAILS
        qty: cartOption?.qty ?? null,
        unit: cartOption?.unit ?? null,

        // TAX DETAILS
        gst: Number(cartOption?.gst ?? product?.gst ?? 0),
        gstType: cartOption?.gstType ?? product?.gstType ?? "exclusive",

        colorCode: cartOption?.colorCode ?? null,
        colorName: cartOption?.colorName ?? null,

        stock: availableStock,

        // DELIVERY
        deliveryType: cartOption?.deliveryType ?? "default",
        deliveryCharge:
          cartOption?.deliveryType === "custom"
            ? Number(cartOption?.deliveryCharge || 0)
            : 0,
        deliveryNote: cartOption?.deliveryNote ?? "",

        shopDeliveryType: product?.shopDeliveryType ?? null,
        shopDeliveryCharge: product?.shopDeliveryPrice ?? 0,
        freeDeliveryLimit: product?.freeDeliveryLimit ?? 0,
      };

      showCartToast({
        image,
        name: product.itemName,
        label: cartOption?.label,
        quantity: qty,
        navigate,
        cleanBasePath,
        mobileNavbarStyle,
      });

      openCartDrawerWithDelay();

      return [...cartItems, newCartItem];
    });
  };

  const updateQuantity = (cartKey, newQty) => {
    if (!cartKey) return;

    setCart((prev) => {
      const item = prev.find((i) => i.cartKey === cartKey);
      if (!item) return prev;

      if (newQty <= 0) {
        toast.success(`${item.name} removed from cart!`, {
          icon: "🗑️",
        });

        return prev.filter((i) => i.cartKey !== cartKey);
      }

      if (newQty > item.stock) {
        toast.error(`Only ${item.stock} available`);
        return prev;
      }

      return prev.map((i) =>
        i.cartKey === cartKey ? { ...i, quantity: newQty } : i,
      );
    });
  };
  // const removeFromCart = (cartKey) => {
  //   if (!cartKey) return;
  //   setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  // };
  const removeFromCart = (cartKey) => {
    if (!cartKey) return;

    const item = cart.find((i) => i.cartKey === cartKey);

    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));

    toast.success(`${item?.name || "Item"} removed from cart!`, {
      icon: "🗑️",
    });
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
  const normalizeWishlist = (wishlistData) => {
    return wishlistData.map((item) => {
      const productId = String(item.productId?._id || item.productId);
      const variantId = item.variantId ? String(item.variantId) : null;

      const wishlistKey = variantId
        ? `${productId}_${variantId}`
        : `${productId}_base`;

      return {
        ...item,
        productId: item.productId,
        variantId,
        wishlistKey,
      };
    });
  };
  // const fetchWishlist = async () => {
  //   try {
  //     const res = await axios.get(`${backendUrl}/api/clientAuth/wishlist`, {
  //       headers: { "Content-Type": "application/json" },
  //       withCredentials: true,
  //     });

  //     if (res.data.success) {
  //       const normalized = normalizeWishlist(res.data.wishlist);

  //       setWishlist(normalized);
  //       // setWishlist(res.data.wishlist || []);
  //     }
  //   } catch (error) {
  //     console.error("Fetch wishlist failed:", error);
  //   }
  // };
  const fetchWishlist = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/clientAuth/wishlist`, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (res.data?.success) {
        const normalized = normalizeWishlist(res.data.wishlist || []);

        setWishlist(normalized);
      } else {
        setWishlist([]);
      }
    } catch (error) {
      console.error(
        "Fetch wishlist failed:",
        error.response?.data?.message || error.message,
      );

      // Avoid clearing existing wishlist data on temporary API failure.
    }
  };

  useEffect(() => {
    if (!client) {
      setWishlist([]);
      return;
    }

    fetchWishlist();
  }, [client]);

  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [wishlistLoadingKey, setWishlistLoadingKey] = useState(null);
  const buildWishlistIdentity = (product, selectedOption = null) => {
    const productId = product?._id || product?.productId || product?.id;

    if (!productId) return null;

    const normalizedProductId = String(productId);

    let variantId = null;

    if (selectedOption) {
      if (selectedOption.type === "Footwear") {
        const sizeId = selectedOption.sizeId
          ? String(selectedOption.sizeId)
          : "nosize";
        const colorId = selectedOption.colorId
          ? String(selectedOption.colorId)
          : "nocolor";

        variantId = `${sizeId}_${colorId}`;
      } else if (selectedOption.variantId) {
        variantId = String(selectedOption.variantId);
      } else if (selectedOption._id) {
        variantId = String(selectedOption._id);
      }
    }

    const wishlistKey = variantId
      ? `${normalizedProductId}_${variantId}`
      : `${normalizedProductId}_base`;

    return {
      productId: normalizedProductId,
      variantId,
      wishlistKey,
    };
  };

  // const toggleWishlist = async (product, selectedOption = null) => {
  //   const identity = buildWishlistIdentity(product, selectedOption);
  //   if (!identity) return false;

  //   const { productId, variantId, wishlistKey } = identity;

  //   if (!client) {
  //     toast.error("Please login to save items");
  //     setTimeout(() => setSignUpToggle(true), 1200);
  //     return false;
  //   }

  //   if (wishlistLoadingKey === wishlistKey) return false;

  //   setWishlistLoadingKey(wishlistKey);

  //   const currentlyExists = wishlist.some(
  //     (item) => item.wishlistKey === wishlistKey
  //   );

  //   const optimisticItem = {
  //     _id: `temp-${wishlistKey}`,
  //     productId: product, // keep full product for temporary UI render
  //     variantId: variantId || null,
  //     wishlistKey,
  //   };
  // console.log("TOGGLE identity", { product, selectedOption, identity });
  //   setWishlist((prev) => {
  //     if (currentlyExists) {
  //       return prev.filter((item) => item.wishlistKey !== wishlistKey);
  //     }

  //     return [...prev, optimisticItem];
  //   });

  //   const toastId = toast.loading(
  //     currentlyExists ? "Removing..." : "Saving..."
  //   );

  //   try {
  //     const url = currentlyExists
  //       ? `${backendUrl}/api/clientAuth/wishlist/remove`
  //       : `${backendUrl}/api/clientAuth/wishlist/add`;

  //     await axios.post(
  //       url,
  //       { productId, variantId },
  //       { withCredentials: true }
  //     );

  //     await fetchWishlist(); // critical fix

  //     toast.dismiss(toastId);
  //     toast.success(
  //       currentlyExists ? "Removed from wishlist" : "Added to wishlist"
  //     );

  //     return true;
  //   } catch (error) {
  //     setWishlist((prev) => {
  //       if (currentlyExists) {
  //         const alreadyBack = prev.some(
  //           (item) => item.wishlistKey === wishlistKey
  //         );
  //         return alreadyBack ? prev : [...prev, optimisticItem];
  //       }

  //       return prev.filter((item) => item.wishlistKey !== wishlistKey);
  //     });

  //     toast.dismiss(toastId);
  //     toast.error(
  //       error?.response?.data?.message || "Wishlist update failed"
  //     );

  //     return false;
  //   } finally {
  //     setWishlistLoadingKey(null);
  //   }
  // };
  // const removeFromWishlist = async (productId, variantId = null) => {
  //   if (!productId) return false;

  //   try {
  //     const toastId = toast.loading("Removing from wishlist...");

  //     await axios.post(
  //       `${backendUrl}/api/clientAuth/wishlist/remove`,
  //       { productId, variantId },
  //       { withCredentials: true },
  //     );

  //     await fetchWishlist();

  //     toast.dismiss(toastId);
  //     toast.success("Removed from wishlist");

  //     return true;
  //   } catch (error) {
  //     toast.error(
  //       error?.response?.data?.message || "Failed to remove from wishlist",
  //     );

  //     console.error("Remove wishlist failed:", error);
  //     return false;
  //   }
  // };
  const toggleWishlist = async (product, selectedOption = null) => {
    const identity = buildWishlistIdentity(product, selectedOption);
    if (!identity) return false;

    const { productId, variantId, wishlistKey } = identity;

    if (!client) {
      toast.error("Please login to save items");
      setTimeout(() => setSignUpToggle(true), 1200);
      return false;
    }

    if (wishlistLoadingKey === wishlistKey) return false;

    setWishlistLoadingKey(wishlistKey);

    const currentlyExists = wishlist.some(
      (item) => item.wishlistKey === wishlistKey,
    );

    const optimisticItem = {
      _id: `temp-${wishlistKey}`,
      productId: product,
      variantId,
      wishlistKey,
    };

    setWishlist((prev) => {
      if (currentlyExists) {
        return prev.filter((item) => item.wishlistKey !== wishlistKey);
      }
      return [...prev, optimisticItem];
    });

    // try {
    //   const url = currentlyExists
    //     ? `${backendUrl}/api/clientAuth/wishlist/remove`
    //     : `${backendUrl}/api/clientAuth/wishlist/add`;

    //   await axios.post(
    //     url,
    //     { productId, variantId },
    //     { withCredentials: true },
    //   );

    //   // fetch only after successful server update
    //   await fetchWishlist();

    //   return true;
    // } catch (error) {
    //   await fetchWishlist(); // rollback from backend truth
    //   toast.error(error?.response?.data?.message || "Wishlist update failed");
    //   return false;
    // } finally {
    //   setWishlistLoadingKey(null);
    // }

    try {
      const url = currentlyExists
        ? `${backendUrl}/api/clientAuth/wishlist/remove`
        : `${backendUrl}/api/clientAuth/wishlist/add`;

      await axios.post(
        url,
        { productId, variantId },
        { withCredentials: true },
      );

      await fetchWishlist();

      if (currentlyExists) {
        toast.success("Removed from wishlist", {
          icon: "💔",
        });
      } else {
        toast.success("Added to wishlist", {
          icon: "❤️",
        });
      }

      return true;
    } catch (error) {
      await fetchWishlist();

      toast.error(error?.response?.data?.message || "Wishlist update failed");

      return false;
    } finally {
      setWishlistLoadingKey(null);
    }
  };
  const removeFromWishlist = async (productId, variantId = null) => {
    if (!productId) return false;

    const normalizedProductId = String(productId);
    const normalizedVariantId = variantId ? String(variantId) : null;

    const wishlistKey = normalizedVariantId
      ? `${normalizedProductId}_${normalizedVariantId}`
      : `${normalizedProductId}_base`;

    const previousWishlist = wishlist;

    // optimistic remove
    setWishlist((prev) =>
      prev.filter((item) => item.wishlistKey !== wishlistKey),
    );

    const toastId = toast.loading("Removing from wishlist...");

    try {
      await axios.post(
        `${backendUrl}/api/clientAuth/wishlist/remove`,
        { productId: normalizedProductId, variantId: normalizedVariantId },
        { withCredentials: true },
      );

      await fetchWishlist(); // critical fix

      toast.dismiss(toastId);
      toast.success("Removed from wishlist");

      return true;
    } catch (error) {
      // rollback immediately
      setWishlist(previousWishlist);

      toast.dismiss(toastId);
      toast.error(
        error?.response?.data?.message || "Failed to remove from wishlist",
      );

      console.error("Remove wishlist failed:", error);
      return false;
    }
  };
  //   const isInWishlist = (productId, variantId = null) => {
  //   if (!productId) return false;

  //   // 🔥 Normalize productId
  //   const normalizedProductId =
  //     typeof productId === "object"
  //       ? productId.toString()
  //       : String(productId);

  //   // 🔥 Normalize variantId
  //   const normalizedVariantId =
  //     variantId && typeof variantId === "object"
  //       ? variantId.toString()
  //       : variantId
  //       ? String(variantId)
  //       : null;

  //   const key = normalizedVariantId
  //     ? `${normalizedProductId}_${normalizedVariantId}`
  //     : `${normalizedProductId}_base`;

  //   return wishlist.some((w) => w.wishlistKey === key);
  // };

  const isInWishlist = (product, selectedOption = null) => {
    const identity = buildWishlistIdentity(product, selectedOption);
    if (!identity) return false;

    return wishlist.some((item) => {
      const productId = String(item.productId?._id || item.productId);
      const variantId = item.variantId ? String(item.variantId) : null;

      return (
        productId === identity.productId && variantId === identity.variantId
      );
    });
  };
  const isInWishlistBySelection = (product, selectedOption = null) => {
    const identity = buildWishlistIdentity(product, selectedOption);
    if (!identity) return false;

    return wishlist.some((item) => item.wishlistKey === identity.wishlistKey);
  };

  // const saveCartItemToWishlist = async (cartItem) => {
  //   if (!client) {
  //     toast.error("Please login to save items");
  //     setTimeout(() => setSignUpToggle(true), 1200);
  //     return false;
  //   }

  //   const { productId, variantId } = cartItem;

  //   const wishlistKey = `${productId}_${variantId || "base"}`;

  //   const alreadyExists = wishlist.some(
  //     (item) => item.wishlistKey === wishlistKey
  //   );

  //   if (alreadyExists) {
  //     toast.error("Item already in wishlist");
  //     return false;
  //   }

  //   // Optimistic update
  //   setWishlist((prev) => [
  //     ...prev,
  //     { productId, variantId, wishlistKey },
  //   ]);

  //   const toastId = toast.loading("Saving...");

  //   try {
  //     await axios.post(
  //       `${backendUrl}/api/clientAuth/wishlist/add`,
  //       { productId, variantId },
  //       { withCredentials: true }
  //     );

  //     toast.dismiss(toastId);
  //     toast.success("Added to wishlist");

  //     return true;
  //   } catch (error) {
  //     // Rollback
  //     setWishlist((prev) =>
  //       prev.filter((item) => item.wishlistKey !== wishlistKey)
  //     );

  //     toast.dismiss(toastId);
  //     toast.error(
  //       error?.response?.data?.message || "Wishlist update failed"
  //     );

  //     return false;
  //   }
  // };
  const saveCartItemToWishlist = async (cartItem) => {
    if (!client) {
      toast.error("Please login to save items");
      setTimeout(() => setSignUpToggle(true), 1200);
      return false;
    }

    const productId = cartItem?.productId ? String(cartItem.productId) : null;
    const variantId = cartItem?.variantId ? String(cartItem.variantId) : null;

    if (!productId) return false;

    const wishlistKey = variantId
      ? `${productId}_${variantId}`
      : `${productId}_base`;

    const alreadyExists = wishlist.some(
      (item) => item.wishlistKey === wishlistKey,
    );

    if (alreadyExists) {
      toast.error("Item already in wishlist");
      return false;
    }

    const optimisticItem = { productId, variantId, wishlistKey };

    setWishlist((prev) => [...prev, optimisticItem]);

    const toastId = toast.loading("Saving...");

    try {
      await axios.post(
        `${backendUrl}/api/clientAuth/wishlist/add`,
        { productId, variantId },
        { withCredentials: true },
      );

      toast.dismiss(toastId);
      toast.success("Added to wishlist");

      return true;
    } catch (error) {
      setWishlist((prev) =>
        prev.filter((item) => item.wishlistKey !== wishlistKey),
      );

      toast.dismiss(toastId);
      toast.error(error?.response?.data?.message || "Wishlist update failed");

      return false;
    }
  };
  const [isVariantSheetOpen, setIsVariantSheetOpen] = useState(false);
  const [activePopupProduct, setActivePopupProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [cartOpen, setCartOpen] = useState(false);

  /* ---------------- TENANT RESOLUTION ---------------- */
  // const { shopIdentifier, isCustomDomain } = useMemo(() => {
  //   const rawHost = window.location.hostname
  //     .replace(/^www\./, "")
  //     .split(":")[0]
  //     .toLowerCase();

  //   const pathParts = location.pathname.split("/").filter(Boolean);
  //   const isLocal = rawHost === "localhost" || rawHost.startsWith("127.");
  //   const isMain = rawHost === MAIN_DOMAIN;
  //   const custom = !isLocal && !isMain;

  //   return {
  //     shopIdentifier: custom ? rawHost : pathParts[0] || null,
  //     isCustomDomain: custom,
  //   };
  // }, [location.pathname]);

  /* ---------------- FETCH STORE ---------------- */
  useEffect(() => {
    const currentKey = isCustomDomain
      ? window.location.hostname
      : shopIdentifier;

    if (!currentKey) {
      setStatus("notfound");
      return;
    }

    if (currentShopRef.current === currentKey) return;
    if (abortRef.current) abortRef.current.abort();

    const controller = new AbortController();
    abortRef.current = controller;

    const fetchStore = async () => {
      try {
        setStatus("loading");

        const apiUrl = isCustomDomain
          ? `${window.location.origin}/api/allData`
          : `${backendUrl}/api/allData/${encodeURIComponent(shopIdentifier)}`;

        const { data } = await axios.get(apiUrl, {
          signal: controller.signal,
          timeout: 10000,
        });

        console.log("STORE API RESPONSE:", data);

        // Support both uppercase and lowercase response fields
        const shop = data?.shop ?? data?.Shop;

        if (!shop) {
          setStatus("notfound");
          return;
        }

        // Resolve template
        const templateValue =
          data?.template?.SelectedTemplate ??
          data?.Template?.SelectedTemplate ??
          shop?.type;

        const selectedTemplate = getStoreTemplate(templateValue);
        console.log(selectedTemplate, "SELECTED TEMPLATE");
        if (!selectedTemplate?.layout) {
          console.error("INVALID STORE TEMPLATE:", {
            templateValue,
            shop,
          });

          setStatus("error");
          return;
        }

        const items = data?.allItems ?? data?.Items ?? data?.items ?? [];

        const categories = data?.categories ?? data?.Categories ?? [];

        const subscription = data?.subscription ?? data?.Subscription ?? null;

        const formattedData = {
          Shop: shop,
          Items: items,
          Categories: categories,
          DynamicStyleArray:
            data?.DynamicStyleArray ?? data?.dynamicStyleArray ?? {},
          Subscription: subscription,

          // Required for dynamic template routing
          templateId: selectedTemplate.id,
          template: selectedTemplate,
        };

        setTemplateData(formattedData);
        currentShopRef.current = currentKey;

        setPlan(subscription);
        setShop(shop);
        setShopData(formattedData);

        setStatus("ready");
      } catch (err) {
        if (
          axios.isCancel(err) ||
          err.code === "ERR_CANCELED" ||
          err.name === "AbortError"
        ) {
          return;
        }

        if (err.response?.status === 404) {
          setStatus("notfound");
        } else {
          console.error("STORE FETCH ERROR:", err);
          setStatus("error");
        }
      }
    };

    fetchStore();
    return () => controller.abort();
  }, [shopIdentifier, isCustomDomain, backendUrl]);

  /* ---------------- ROUTE GUARD & ERRORS ---------------- */
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  useEffect(() => {
    const timer = setTimeout(() => {
      setPageLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);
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
    buildCartKey,
    // handleQuantityChange,
    getItemQuantity,
    isInCart,
    totalItems,
    totalAmount,
    offerAmount,
    addedItemId,
    setAddedItemId,
    client,
    setClient,
    isVariantSheetOpen,
    setIsVariantSheetOpen,
    activePopupProduct,
    setActivePopupProduct,
    // wishlist
    wishlist,
    toggleWishlist,
    isInWishlist,
    count: wishlist.length,
    fetchWishlist,
    removeFromWishlist,
    signUpToggle,
    setSignUpToggle,
    fetchClient,
    buildWishlistIdentity,
    wishlistLoadingKey,
    setWishlistLoadingKey,
    saveCartItemToWishlist,
    isInWishlistBySelection,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    pageLoading,
    setPageLoading,
    hasActivePlan,
    setHasActiveDemo,
    hasActiveDemo,
    setHasActivePlan,
    demoExpired,
    setDemoExpired,

    templateData,
    setTemplateData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
