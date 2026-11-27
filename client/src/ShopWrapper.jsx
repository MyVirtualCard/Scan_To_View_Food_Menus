// import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
// import { Outlet, useLocation, Navigate } from "react-router-dom";
// import axios from "axios";

// import FullPageSkeleton from "./FullPageSkeleton.jsx";
// import FreshKartLayout from "./Components/Dashboard/Menu_Templates/GroceryTemplate/components/FreshKartLayout.jsx";
// import WomenFashionLayout from "./Components/Dashboard/Menu_Templates/WomenFashionTemplate/components/WomenFashionLayout.jsx";
// import { AppContext } from "../Context/Global_Context.jsx";

// // Add the new template to your map (e.g., Template ID 2)
// const templateMap = {
//   1: FreshKartLayout,
//   2: WomenFashionLayout,
// };

// const MAIN_DOMAIN = "onlineshop4u.in";

// const ShopWrapper = ({ SelectedTemplate = 1 }) => {
//   // Set to 2 to use the new design
//   const { backendUrl, setShop, setPlan } = useContext(AppContext);
//   const location = useLocation();

//   const [shopData, setShopData] = useState(null);
//   const [status, setStatus] = useState("loading");
//   const [cartOpen, setCartOpen] = useState(false);

//   const abortRef = useRef(null);
//   const currentShopRef = useRef(null);

//   /* ---------------- TENANT RESOLUTION ---------------- */
//   const { shopIdentifier, isCustomDomain } = useMemo(() => {
//     const rawHost = window.location.hostname
//       .replace(/^www\./, "")
//       .split(":")[0]
//       .toLowerCase();

//     const pathParts = location.pathname.split("/").filter(Boolean);
//     const isLocal = rawHost === "localhost" || rawHost.startsWith("127.");
//     const isMain = rawHost === MAIN_DOMAIN;
//     const custom = !isLocal && !isMain;

//     return {
//       shopIdentifier: custom ? rawHost : pathParts[0] || null,
//       isCustomDomain: custom,
//     };
//   }, [location.pathname]);

//   /* ---------------- FETCH STORE ---------------- */
//   useEffect(() => {
//     const currentKey = isCustomDomain
//       ? window.location.hostname
//       : shopIdentifier;

//     if (!currentKey) {
//       setStatus("notfound");
//       return;
//     }

//     if (currentShopRef.current === currentKey) return;
//     if (abortRef.current) abortRef.current.abort();

//     const controller = new AbortController();
//     abortRef.current = controller;

//     const fetchStore = async () => {
//       try {
//         setStatus("loading");
//         const apiUrl = isCustomDomain
//           ? `${window.location.origin}/api/allData`
//           : `${backendUrl}/api/allData/${shopIdentifier}`;

//         const { data } = await axios.get(apiUrl, {
//           signal: controller.signal,
//           timeout: 10000,
//         });

//         if (!data?.success || !data?.shop) {
//           setStatus("notfound");
//           return;
//         }
//         console.log(data);
//         currentShopRef.current = currentKey;
//         setPlan(data?.subscription);
//         setShopData({
//           Shop: data.shop,
//           Items: data.allItems ?? [],
//           Categories: data.categories ?? [],
//           DynamicStyleArray: data.DynamicStyleArray ?? {},
//           Subscription: data?.subscription,
//         });

//         setShop(data.shop);
//         setStatus("ready");
//       } catch (err) {
//         if (axios.isCancel(err)) return;
//         if (err.response?.status === 404) {
//           setStatus("notfound");
//         } else {
//           console.error(err);
//           setStatus("error");
//         }
//       }
//     };

//     fetchStore();
//     return () => controller.abort();
//   }, [shopIdentifier, isCustomDomain, backendUrl]);

//   /* ---------------- ROUTE GUARD & ERRORS ---------------- */
//   const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

//   if (!shopIdentifier && hostname === MAIN_DOMAIN) {
//     return <Navigate to="/" replace />;
//   }

//   if (status === "notfound")
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <h1 className="text-2xl font-bold">Store Not Found</h1>
//       </div>
//     );
//   if (status === "error")
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <h1 className="text-2xl font-bold">Something Went Wrong</h1>
//       </div>
//     );
//   if (status === "loading" || !shopData)
//     return <FullPageSkeleton Shop={shopData?.Shop} />;

//   /* ---------------- TEMPLATE RENDER ---------------- */
//   const pathParts = location.pathname.split("/").filter(Boolean);
//   const isShopBasePage = isCustomDomain
//     ? pathParts.length === 0
//     : pathParts.length === 1;

//   // Render whichever template is selected
//   const SelectedComponent = templateMap[SelectedTemplate] || templateMap[1];

//   return (
//     <SelectedComponent
//       Shop={shopData?.Shop}
//       Items={shopData?.Items}
//       Categories={shopData?.Categories}
//       isShopBasePage={isShopBasePage}
//       cartOpen={cartOpen}
//       setCartOpen={setCartOpen}
//       Subscription={shopData?.subscription}
//     >
//       <Outlet
//         context={{
//           Shop: shopData?.Shop,
//           Items: shopData?.Items,
//           Categories: shopData?.Categories,
//           Subscription: shopData?.subscription,
//           isShopBasePage,
//           cartOpen,
//           setCartOpen,
//         }}
//       />
//     </SelectedComponent>
//   );
// };

// export default ShopWrapper;

import React, { useContext, useEffect, useMemo, useRef, useState } from "react";

import { Outlet, useLocation } from "react-router-dom";
import axios from "axios";

import FullPageSkeleton from "./FullPageSkeleton.jsx";

import { AppContext } from "../Context/Global_Context.jsx";

import { getStoreTemplate } from "./config/storeTemplates.js";

const MAIN_DOMAIN = "onlineshop4u.in";

const normalizeHostname = (hostname = "") => {
  return hostname
    .toLowerCase()
    .replace(/^www\./, "")
    .split(":")[0];
};

const ShopWrapper = () => {
  const { backendUrl, setShop, setPlan } = useContext(AppContext);

  const location = useLocation();

  const [shopData, setShopData] = useState(null);
  const [status, setStatus] = useState("loading");
  const [cartOpen, setCartOpen] = useState(false);

  const abortRef = useRef(null);
  const currentShopRef = useRef(null);

  // ---------------- TENANT RESOLUTION ----------------

  const { shopIdentifier, isCustomDomain, isMainDomain } = useMemo(() => {
    const hostname = normalizeHostname(window.location.hostname);

    const pathParts = location.pathname.split("/").filter(Boolean);

    const isLocal = hostname === "localhost" || hostname.startsWith("127.");

    const isMain = hostname === MAIN_DOMAIN;
    const isCustom = !isLocal && !isMain;

    return {
      shopIdentifier: isCustom ? hostname : pathParts[0] || null,

      isCustomDomain: isCustom,
      isMainDomain: isMain,
    };
  }, [location.pathname]);

  // ---------------- FETCH STORE ----------------

  useEffect(() => {
    const currentKey = isCustomDomain
      ? normalizeHostname(window.location.hostname)
      : shopIdentifier;

    if (!currentKey) {
      setStatus("notfound");
      return;
    }

    // Avoid fetching the same shop again on every route.
    if (currentShopRef.current === currentKey) {
      return;
    }

    abortRef.current?.abort();

    const controller = new AbortController();
    abortRef.current = controller;

    const fetchStore = async () => {
      try {
        setStatus("loading");

        const apiUrl = isCustomDomain
          ? `${window.location.origin}/api/allData`
          : `${backendUrl}/api/allData/${shopIdentifier}`;

        const { data } = await axios.get(apiUrl, {
          signal: controller.signal,
          timeout: 10000,
        });

        if (!data?.success || !data?.shop) {
          setStatus("notfound");
          return;
        }
        console.log(data);
        const shop = data.shop;
        const templateSelected = data?.template?.SelectedTemplate;

        // Resolve the selected template from the shop record.
        const selectedTemplate = getStoreTemplate(templateSelected);

        const formattedShopData = {
          Shop: shop,
          Items: data.allItems ?? [],
          Categories: data.categories ?? [],
          DynamicStyleArray: data.DynamicStyleArray ?? {},
          Subscription: data.subscription,
          templateId: selectedTemplate.id,
          template: selectedTemplate,
        };

        currentShopRef.current = currentKey;

        setShopData(formattedShopData);
        setShop(shop);
        setPlan(data.subscription);

        setStatus("ready");
      } catch (error) {
        if (axios.isCancel(error) || error.code === "ERR_CANCELED") {
          return;
        }

        if (error.response?.status === 404) {
          setStatus("notfound");
        } else {
          console.error("Store loading error:", error);
          setStatus("error");
        }
      }
    };

    fetchStore();

    return () => {
      controller.abort();
    };
  }, [shopIdentifier, isCustomDomain, backendUrl, setShop, setPlan]);

  // ---------------- MAIN DOMAIN GUARD ----------------

  if (isMainDomain && !shopIdentifier && location.pathname === "/") {
    return null;
  }

  // ---------------- STATUS UI ----------------

  if (status === "notfound") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-3xl font-black text-slate-900">
            Store Not Found
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            This store does not exist or is unavailable.
          </p>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Something Went Wrong
          </h1>

          <p className="mt-2 text-sm text-slate-500">Please try again later.</p>
        </div>
      </div>
    );
  }

  if (status === "loading" || !shopData) {
    return <FullPageSkeleton Shop={shopData?.Shop} />;
  }

  // ---------------- TEMPLATE SELECTION ----------------

  const {
    Shop,
    Items,
    Categories,
    DynamicStyleArray,
    Subscription,
    templateId,
    template,
  } = shopData;

  const SelectedLayout = template.layout;

  const pathParts = location.pathname.split("/").filter(Boolean);

  const isShopBasePage = isCustomDomain
    ? pathParts.length === 0
    : pathParts.length === 1;

  // ---------------- RENDER STORE ----------------

  return (
    <SelectedLayout
      Shop={Shop}
      Items={Items}
      Categories={Categories}
      DynamicStyleArray={DynamicStyleArray}
      Subscription={Subscription}
      templateId={templateId}
      isShopBasePage={isShopBasePage}
      cartOpen={cartOpen}
      setCartOpen={setCartOpen}
    >
      <Outlet
        context={{
          Shop,
          Items,
          Categories,
          DynamicStyleArray,
          Subscription,
          templateId,
          template,
          isShopBasePage,
          cartOpen,
          setCartOpen,
        }}
      />
    </SelectedLayout>
  );
};

export default ShopWrapper;
