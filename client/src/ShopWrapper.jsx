// import React, { Suspense, useContext, useEffect, useMemo, useState } from "react";
// import { Outlet, useLocation, useNavigate } from "react-router-dom";
// import PageLoader from "./PageLoad/PageLoader.jsx";
// import { AppContext } from "../Context/Global_Context.jsx";
// import axios from "axios";

// // Template registry
// const templateMap = {
//   1: React.lazy(() =>
//     import("./Components/Dashboard/Menu_Templates/New_Template1/New_Template1.jsx")
//   ),
// };

// const DefaultTemplate = templateMap[1]; // fallback

// const ShopWrapper = ({
//   shopUsername,
//   SelectedTemplate,
//   plan,
//   isMainDomain,
// }) => {
//   let{backendUrl}=useContext(AppContext)
//   const [isReady, setIsReady] = useState(false);

//   const SelectedComponent =
//     templateMap[SelectedTemplate] || DefaultTemplate;

//   useEffect(() => {
//     if (shopUsername && SelectedComponent) {
//       setIsReady(true);
//     }
//   }, [shopUsername, SelectedComponent]);

//     let navigate = useNavigate();

//   //Route based upon domain
//   const useShopIdentifier = () => {
//     return useMemo(() => {
//       const { hostname, pathname } = window.location;

//       const cleanHostname = hostname
//         .replace(/^www\./, "")
//         .toLowerCase()
//         .split(":")[0]; // remove port

//       const pathParts = pathname.split("/").filter(Boolean);

//       const MAIN_DOMAIN = "onlineshop4u.in";

//       const isLocalhost =
//         cleanHostname === "localhost" || cleanHostname.startsWith("127.0.0.1");

//       const isMainDomain = cleanHostname === MAIN_DOMAIN;

//       const isCustomDomain = !isLocalhost && !isMainDomain;

//       const shopIdentifier = isCustomDomain
//         ? cleanHostname
//         : pathParts[0] || null;

//       return {
//         shopIdentifier,
//         isCustomDomain,
//         isMainDomain,
//       };
//     }, []);
//   };
//   const { shopIdentifier, isCustomDomain } = useShopIdentifier();
//   const location = useLocation();
//   const pathParts = location.pathname.split("/").filter(Boolean);
//   // SHOP BASE PAGE LOGIC
//   const isShopBasePage = isCustomDomain
//     ? pathParts.length === 0
//     : pathParts.length === 1 && pathParts[0] === shopIdentifier;
//   // Detect domain & shop identifier
//   const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
//   const [Shop, setShop] = useState([]);
//   const [Items, setItems] = useState([]);
//   const [Categories, setCategories] = useState([]);
//   const [templateLoading, setTemplateLoading] = useState(true);

//   useEffect(() => {
//   if (!shopIdentifier) return;

//   const fetchStoreData = async () => {
//     try {
//       const apiUrl = isCustomDomain
//         ? `${backendUrl}/api/alldata/customShop/${shopIdentifier}`
//         : `${backendUrl}/api/alldata/${shopIdentifier}`;

//       const res = await axios.get(apiUrl);

//       setItems(res.data?.allItems || []);
//       setShop(res.data?.shop || null);
//       setCategories(res.data?.categories || []);
//     } catch (err) {
//       console.error("❌ Fetch error:", err);
//     } finally {
//       setTemplateLoading(false);
//     }
//   };

//   fetchStoreData();
// }, [shopIdentifier, isCustomDomain]);

//   if (!isReady) {
//     return <PageLoader />;
//   }

//   return (
//     <Suspense fallback={<PageLoader />}>
//       <SelectedComponent shopUsername={shopUsername} />
//       {/* <Outlet context={{ shopUsername, SelectedTemplate, plan }} /> */}
//     </Suspense>
//   );
// };

// export default ShopWrapper;

import React, {
  Suspense,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Outlet, useLocation, Navigate } from "react-router-dom";
import { AppContext } from "../Context/Global_Context.jsx";
import axios from "axios";
import TemplateLoader from "./Components/Dashboard/Menu_Templates/New_Template1/Loader/TemplateLoader.jsx";

const templateMap = {
  1: React.lazy(
    () =>
      import("./Components/Dashboard/Menu_Templates/New_Template1/New_Template1.jsx"),
  ),
};

const DefaultTemplate = templateMap[1];

const MAIN_DOMAIN = "onlineshop4u.in";

const ShopWrapper = ({ SelectedTemplate }) => {
  const { backendUrl } = useContext(AppContext);
  const location = useLocation();

  const [Shop, setShop] = useState(null);
  const [Items, setItems] = useState([]);
  const [Categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shopNotFound, setShopNotFound] = useState(false);

  // 🔥 DOMAIN + SHOP IDENTIFIER
  const { shopIdentifier, isCustomDomain } = useMemo(() => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase()
      .split(":")[0];

    const pathParts = location.pathname.split("/").filter(Boolean);

    const isLocalhost =
      hostname === "localhost" || hostname.startsWith("127.0.0.1");

    const isMainDomain = hostname === MAIN_DOMAIN;

    const isCustomDomain = !isLocalhost && !isMainDomain;

    // If custom domain → hostname is shop
    // If main domain → first path segment is shop
    const shopIdentifier = isCustomDomain ? hostname : pathParts[0] || null;

    return { shopIdentifier, isCustomDomain };
  }, [location.pathname]);

  // 🔥 FETCH STORE DATA
  // useEffect(() => {
  //   if (!shopIdentifier) {
  //     setLoading(false);
  //     return;
  //   }

  //   let mounted = true;
  //   setLoading(true);
  //   setShopNotFound(false);

  //   const fetchStore = async () => {
  //     try {
  //       const apiUrl = isCustomDomain
  //         ? `${backendUrl}/api/alldata/customShop/${shopIdentifier}`
  //         : `${backendUrl}/api/alldata/${shopIdentifier}`;

  //       const res = await axios.get(apiUrl);

  //       if (!mounted) return;

  //       if (!res.data?.shop) {
  //         setShopNotFound(true);
  //         return;
  //       }

  //       setShop(res.data.shop);
  //       setItems(res.data?.allItems || []);
  //       setCategories(res.data?.categories || []);
  //     } catch (err) {
  //       if (mounted) setShopNotFound(true);
  //     } finally {
  //       if (mounted) setLoading(false);
  //     }
  //   };

  //   fetchStore();

  //   return () => {
  //     mounted = false;
  //   };
  // }, [shopIdentifier, isCustomDomain, backendUrl]);
useEffect(() => {
  if (!shopIdentifier) {
    setLoading(false);
    return;
  }

  const controller = new AbortController();

  const fetchStore = async () => {
    try {
      setLoading(true);
      setShopNotFound(false);

      const apiUrl = isCustomDomain
        ? `${backendUrl}/api/alldata/customShop/${shopIdentifier}`
        : `${backendUrl}/api/alldata/${shopIdentifier}`;

      const res = await axios.get(apiUrl, {
        signal: controller.signal,
        timeout: 10000, // 10s safety timeout
      });
      console.log(res.data)

      if (!res?.data?.shop) {
        setShopNotFound(true);
        return;
      }
      

      setShop(res.data.shop);
      setItems(res.data.allItems || []);
      setCategories(res.data.categories || []);

    } catch (err) {

      if (axios.isCancel(err)) return;

      if (err.response?.status === 404) {
        setShopNotFound(true);
      } else {
        console.error("Store fetch error:", err.message);
        setShopNotFound(true);
      }

    } finally {
      setLoading(false);
    }
  };

  fetchStore();

  return () => {
    controller.abort();
  };

}, [shopIdentifier, isCustomDomain, backendUrl]);

  // 🔥 HANDLE MAIN DOMAIN ROOT
  if (!shopIdentifier && window.location.hostname === MAIN_DOMAIN) {
    return <Navigate to="/" replace />;
  }

  if (loading) return <TemplateLoader />;

  if (shopNotFound) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl font-bold">Store Not Found</h1>
        <p className="text-gray-500">
          The store you’re looking for doesn’t exist or was removed.
        </p>
      </div>
    );
  }

  const pathParts = location.pathname.split("/").filter(Boolean);

  const isShopBasePage = isCustomDomain
    ? pathParts.length === 0
    : pathParts.length === 1;

  const SelectedComponent = templateMap[SelectedTemplate] || DefaultTemplate;

  return (
    <Suspense fallback={<TemplateLoader />}>
      <SelectedComponent
        Shop={Shop}
        Items={Items}
        Categories={Categories}
        isShopBasePage={isShopBasePage}
      >
        <Outlet
        context={{Shop,Categories,Items,isShopBasePage}}
        
        />
      </SelectedComponent>
    </Suspense>
  );
};

export default ShopWrapper;
