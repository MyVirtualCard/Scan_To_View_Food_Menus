
import React, {
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Outlet, useLocation, Navigate } from "react-router-dom";
import axios from "axios";

import FullPageSkeleton from "./FullPageSkeleton.jsx";
import New_Template1 from "./Components/Dashboard/Menu_Templates/New_Template1/New_Template1.jsx";
import { AppContext } from "../Context/Global_Context.jsx";

const templateMap = {
  1: New_Template1,
};

const MAIN_DOMAIN = "onlineshop4u.in";

const ShopWrapper = ({ SelectedTemplate = 1 }) => {
  const { backendUrl,setShop } = useContext(AppContext);
  const location = useLocation();

  const [shopData, setShopData] = useState(null);
  const [status, setStatus] = useState("loading");
  const [cartOpen, setCartOpen] = useState(false);

  const abortRef = useRef(null);
  const currentShopRef = useRef(null);

  /* ---------------- TENANT RESOLUTION ---------------- */

  const { shopIdentifier, isCustomDomain } = useMemo(() => {
    const rawHost = window.location.hostname
      .replace(/^www\./, "")
      .split(":")[0]
      .toLowerCase();

    const pathParts = location.pathname.split("/").filter(Boolean);

    const isLocal =
      rawHost === "localhost" || rawHost.startsWith("127.");

    const isMain = rawHost === MAIN_DOMAIN;

    const custom = !isLocal && !isMain;

    return {
      shopIdentifier: custom ? rawHost : pathParts[0] || null,
      isCustomDomain: custom,
    };
  }, [location.pathname]);

  /* ---------------- FETCH STORE ---------------- */

//   useEffect(() => {
// const shouldFetch = isCustomDomain || shopIdentifier;

// if (!shouldFetch) {
//   setStatus("notfound");
//   return;
// }

//     // Prevent refetch if already loaded
//     // if (currentShopRef.current === shopIdentifier) return;
//     const currentKey = isCustomDomain ? window.location.hostname : shopIdentifier;

// if (currentShopRef.current === currentKey) return;

//     if (abortRef.current) abortRef.current.abort();

//     const controller = new AbortController();
//     abortRef.current = controller;

//     // const fetchStore = async () => {
//     //   try {
//     //     setStatus("loading");

//     //     const apiUrl = isCustomDomain
//     //       ? `${backendUrl}/api/allData/customShop/${shopIdentifier}`
//     //       : `${backendUrl}/api/allData/${shopIdentifier}`;

//     //     const { data } = await axios.get(apiUrl, {
//     //       signal: controller.signal,
//     //       timeout: 10000,
//     //     });

        

//     //     if (!data?.shop) {
//     //       setStatus("notfound");
//     //       return;
//     //     }

//     //     currentShopRef.current = shopIdentifier;

//     //     setShopData({
//     //       Shop: data.shop,
//     //       Items: data.allItems || [],
//     //       Categories: data.categories || [],
//     //     });
//     //     setShop(data?.shop)
   

//     //     setStatus("ready");
//     //   } catch (err) {
//     //     if (axios.isCancel(err)) return;

//     //     if (err.response?.status === 404) {
//     //       setStatus("notfound");
//     //     } else {
//     //       console.error("Store fetch error:", err);
//     //       setStatus("error");
//     //     }
//     //   }
//     // };
// const fetchStore = async () => {
//   try {
//     setStatus("loading");

//     const apiUrl = isCustomDomain
//       ? `${backendUrl}/api/allData`
//       : `${backendUrl}/api/allData/${shopIdentifier}`;

//     const { data } = await axios.get(apiUrl, {
//       signal: controller.signal,
//       timeout: 10000,
//     });

//     if (!data?.success || !data?.shop) {
//       setStatus("notfound");
//       return;
//     }

//     currentShopRef.current = data.shop.shopUsername;

//     setShopData({
//       Shop: data?.shop,
//       Items: data.allItems ?? [],
//       Categories: data.categories ?? [],
//       DynamicStyleArray: data.DynamicStyleArray ?? {},
//     });

//     setShop(data?.shop);

//     setStatus("ready");
//   } catch (err) {
//     if (axios.isCancel(err)) return;

//     if (err.response?.status === 404) {
//       setStatus("notfound");
//     } else {
//       console.error("Store fetch error:", err);
//       setStatus("error");
//     }
//   }
// };
//     fetchStore();

//     return () => controller.abort();
//   }, [shopIdentifier, isCustomDomain, backendUrl]);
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
        ? `${backendUrl}/api/allData`
        : `${backendUrl}/api/allData/${shopIdentifier}`;

      const { data } = await axios.get(apiUrl, {
        signal: controller.signal,
        timeout: 10000,
      });

      if (!data?.success || !data?.shop) {
        setStatus("notfound");
        return;
      }

      currentShopRef.current = currentKey;

      setShopData({
        Shop: data.shop,
        Items: data.allItems ?? [],
        Categories: data.categories ?? [],
        DynamicStyleArray: data.DynamicStyleArray ?? {},
      });

      setShop(data.shop);
      setStatus("ready");
    } catch (err) {
      if (axios.isCancel(err)) return;

      if (err.response?.status === 404) {
        setStatus("notfound");
      } else {
        console.error(err);
        setStatus("error");
      }
    }
  };

  fetchStore();

  return () => controller.abort();
}, [shopIdentifier, isCustomDomain, backendUrl]);
  /* ---------------- ROUTE GUARD ---------------- */

  const hostname = window.location.hostname
    .replace(/^www\./, "")
    .toLowerCase();

  if (!shopIdentifier && hostname === MAIN_DOMAIN) {
    return <Navigate to="/" replace />;
  }

  /* ---------------- ERROR STATES ---------------- */

  if (status === "notfound") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Store Not Found</h1>
          <p className="text-gray-500 mt-2">
            The requested store does not exist.
          </p>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Something Went Wrong</h1>
          <p className="text-gray-500 mt-2">
            Please try again later.
          </p>
        </div>
      </div>
    );
  }

  if (status === "loading" || !shopData) {
    return <FullPageSkeleton Shop={shopData?.Shop}/>;
  }

  /* ---------------- TEMPLATE ---------------- */

  const pathParts = location.pathname.split("/").filter(Boolean);

  const isShopBasePage = isCustomDomain
    ? pathParts.length === 0
    : pathParts.length === 1;

  const SelectedComponent =
    templateMap[SelectedTemplate] || templateMap[1];

  const pathname = location.pathname.replace(/\/+$/, "") || "/";

  const isShopHomePage =
    pathname === "/" || (shopData?.Shop?.shopUsername && pathname === `/${shopData?.Shop?.shopUsername}`);

  const navbarTheme = shopData?.Shop?.theme?.navbar || {};
  const coreTheme = shopData?.Shop?.theme?.core || {};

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
    borderBottomLeftRadius: isShopHomePage ? "20px" : "0px",
    borderBottomRightRadius: isShopHomePage ? "20px" : "0px",
  };

  return (
    <SelectedComponent
      Shop={shopData?.Shop}
      Items={shopData?.Items}
      Categories={shopData?.Categories}
      isShopBasePage={isShopBasePage}
      cartOpen={cartOpen}
      setCartOpen={setCartOpen}
    >
      <Outlet
        context={{
          Shop: shopData?.Shop,
          Items: shopData?.Items,
          Categories: shopData?.Categories,
          isShopBasePage,
          cartOpen,
          setCartOpen,
          mobileNavbarStyle
          
        }}
      />
    </SelectedComponent>
  );
};

export default ShopWrapper;
