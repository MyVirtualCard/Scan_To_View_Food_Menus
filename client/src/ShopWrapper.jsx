// import React, {
//   Suspense,
//   useContext,
//   useEffect,
//   useMemo,
//   useState,
// } from "react";

// import { Outlet, useLocation, useRoutes } from "react-router-dom";

// import { AppContext } from "../Context/Global_Context";

// import { getStoreTemplate } from "./Routes/StoreRoutes/storeTemplates";
// import { getTemplateRoutes } from "./Routes/StoreRoutes/storeRoutes";

// import FullPageSkeleton from "./FullPageSkeleton";

// const MAIN_DOMAIN = "onlineshop4u.in";

// const ShopWrapper = () => {
//   const { backendUrl, setShop, setPlan, setPageLoading } =
//     useContext(AppContext);

//   const location = useLocation();

//   const [shopData, setShopData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [cartOpen, setCartOpen] = useState(false);

//   // --------------------------------------------------
//   // 1. Resolve tenant from hostname or pathname
//   // --------------------------------------------------

//   const tenant = useMemo(() => {
//     const hostname = window.location.hostname.toLowerCase();
//     const pathParts = location.pathname.split("/").filter(Boolean);

//     const isLocalhost =
//       hostname === "localhost" ||
//       hostname === "127.0.0.1" ||
//       hostname.startsWith("127.");

//     const isMainDomain =
//       hostname === MAIN_DOMAIN || hostname === `www.${MAIN_DOMAIN}`;

//     const isPlatformSubdomain =
//       hostname.endsWith(`.${MAIN_DOMAIN}`) && !isMainDomain;

//     if (isLocalhost || isMainDomain) {
//       return {
//         type: "path",
//         identifier: pathParts[0] || "",
//       };
//     }

//     if (isPlatformSubdomain) {
//       return {
//         type: "subdomain",
//         identifier: hostname.replace(`.${MAIN_DOMAIN}`, ""),
//       };
//     }

//     return {
//       type: "custom",
//       identifier: hostname,
//     };
//   }, [location.pathname]);

//   const shopIdentifier = tenant.identifier;

//   // --------------------------------------------------
//   // 2. Fetch store data
//   // --------------------------------------------------

//   useEffect(() => {
//     const controller = new AbortController();

//     const fetchStore = async () => {
//       try {
//         setLoading(true);
//         setError("");
//         setShopData(null);

//         setPageLoading?.(true);

//         if (!shopIdentifier && tenant.type !== "custom") {
//           throw new Error("Store username is missing.");
//         }

//         if (tenant.type !== "custom" && !backendUrl) {
//           throw new Error("Backend URL is not configured.");
//         }

//         const apiUrl =
//           tenant.type === "custom"
//             ? `${window.location.origin}/api/allData`
//             : `${backendUrl}/api/allData/${encodeURIComponent(shopIdentifier)}`;

//         const response = await fetch(apiUrl, {
//           method: "GET",
//           credentials: "include",
//           signal: controller.signal,
//           headers: {
//             Accept: "application/json",
//           },
//         });

//         if (!response.ok) {
//           throw new Error(
//             `Unable to load store. Server returned ${response.status}.`,
//           );
//         }

//         const data = await response.json();

//         const shop = data?.Shop ?? data?.shop;

//         if (!shop) {
//           throw new Error("Store information was not found.");
//         }

//         const categories = Array.isArray(data?.Categories)
//           ? data.Categories
//           : Array.isArray(data?.categories)
//             ? data.categories
//             : [];

//         const items = Array.isArray(data?.Items)
//           ? data.Items
//           : Array.isArray(data?.allItems)
//             ? data.allItems
//             : categories.flatMap((category) =>
//                 Array.isArray(category.items) ? category.items : [],
//               );

//         // Your uploaded response has no template object.
//         // Use Shop.type as a fallback.
//         const templateValue =
//           data?.template?.SelectedTemplate ??
//           data?.Template?.SelectedTemplate ??
//           shop?.type;

//         const selectedTemplate = getStoreTemplate(templateValue);

//         if (!selectedTemplate?.layout) {
//           throw new Error(`Invalid store template: ${templateValue}`);
//         }

//         const formattedData = {
//           Shop: shop,
//           Items: items,
//           Categories: categories,
//           DynamicStyleArray:
//             data?.DynamicStyleArray ?? data?.dynamicStyleArray ?? {},
//           Subscription: data?.Subscription ?? data?.subscription ?? null,
//           templateId: selectedTemplate.id,
//           template: selectedTemplate,
//         };

//         setShopData(formattedData);
//         setShop?.(formattedData.Shop);
//         setPlan?.(formattedData.Subscription);
//       } catch (err) {
//         if (err.name !== "AbortError") {
//           console.error("STORE FETCH ERROR:", err);
//           setError(err.message || "Unable to load this store.");
//         }
//       } finally {
//         if (!controller.signal.aborted) {
//           setLoading(false);
//           setPageLoading?.(false);
//         }
//       }
//     };

//     fetchStore();

//     return () => {
//       controller.abort();
//     };
//   }, [
//     backendUrl,
//     shopIdentifier,
//     tenant.type,
//     setShop,
//     setPlan,
//     setPageLoading,
//   ]);

//   // --------------------------------------------------
//   // 3. Resolve store data
//   // --------------------------------------------------

//   const {
//     Shop,
//     Items,
//     Categories,
//     DynamicStyleArray,
//     Subscription,
//     templateId,
//     template,
//   } = shopData ?? {};

//   const SelectedLayout = template?.layout;

//   // --------------------------------------------------
//   // 4. Provide data to template routes
//   // --------------------------------------------------
//   const templateRoutes = useMemo(
//     () => getTemplateRoutes(templateId),
//     [templateId],
//   );

//   // --------------------------------------------------
//   // 6. Determine store base page
//   // --------------------------------------------------

//   const pathParts = location.pathname.split("/").filter(Boolean);

//   const isPathBasedTenant =
//     tenant.type === "path" && pathParts[0] === Shop?.shopUsername;

//   const routePath = isPathBasedTenant
//     ? `/${pathParts.slice(1).join("/")}`
//     : location.pathname;
//   const isShopBasePage = routePath === "/" || routePath === "";
//   const storeContext = useMemo(
//     () => ({
//       Shop: Shop ?? {},
//       Items: Items ?? [],
//       Categories: Categories ?? [],
//       DynamicStyleArray: DynamicStyleArray ?? {},
//       Subscription: Subscription ?? null,
//       templateId: templateId ?? null,
//       template: template ?? null,
//       isShopBasePage,
//       cartOpen,
//       setCartOpen,
//     }),
//     [
//       Shop,
//       Items,
//       Categories,
//       DynamicStyleArray,
//       Subscription,
//       templateId,
//       template,
//       isShopBasePage,
//       cartOpen,
//     ],
//   );
//   const routes = useMemo(
//     () => [
//       {
//         element: <Outlet context={storeContext} />,
//         children: templateRoutes,
//       },
//     ],
//     [storeContext, templateRoutes],
//   );

//   const selectedRoutes = useRoutes(routes);
//   // --------------------------------------------------
//   // 5. Resolve template-specific routes
//   // --------------------------------------------------

//   // --------------------------------------------------
//   // 7. Loading
//   // --------------------------------------------------

//   if (loading) {
//     return <FullPageSkeleton Shop={Shop} />;
//   }

//   // --------------------------------------------------
//   // 8. Error
//   // --------------------------------------------------

//   if (error) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-white px-5">
//         <div className="max-w-md text-center">
//           <h1 className="text-2xl font-bold text-slate-800">
//             Store unavailable
//           </h1>

//           <p className="mt-3 text-sm text-slate-500">{error}</p>

//           <button
//             type="button"
//             onClick={() => window.location.reload()}
//             className="mt-6 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
//           >
//             Try again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // --------------------------------------------------
//   // 9. Validate template
//   // --------------------------------------------------

//   if (!Shop || !SelectedLayout) {
//     return (
//       <div className="flex min-h-screen items-center justify-center">
//         <p className="text-sm text-slate-500">
//           Store template is not available.
//         </p>
//       </div>
//     );
//   }

//   // --------------------------------------------------
//   // 10. Render selected layout and route
//   // --------------------------------------------------

//   return (
//     <SelectedLayout
//       Shop={Shop}
//       Items={Items}
//       Categories={Categories}
//       DynamicStyleArray={DynamicStyleArray}
//       Subscription={Subscription}
//       templateId={templateId}
//       isShopBasePage={isShopBasePage}
//       cartOpen={cartOpen}
//       setCartOpen={setCartOpen}
//     >
//       <Suspense fallback={<FullPageSkeleton Shop={Shop} />}>
//         {selectedRoutes}
//       </Suspense>
//     </SelectedLayout>
//   );
// };

// export default ShopWrapper;

import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Outlet, useLocation, Navigate } from "react-router-dom";
import axios from "axios";

import FullPageSkeleton from "./FullPageSkeleton.jsx";
import New_Template1 from "./Components/Dashboard/Menu_Templates/New_Template1/New_Template1.jsx";
import FreshKartLayout from "./Components/Dashboard/Menu_Templates/GroceryTemplate/components/FreshKartLayout.jsx";
import WomenFashionLayout from "./Components/Dashboard/Menu_Templates/WomenFashionTemplate/components/WomenFashionLayout.jsx";

import { AppContext } from "../Context/Global_Context.jsx";
import { getStoreTemplate } from "./Routes/StoreRoutes/storeTemplates";
import FootwearLayout from "./Components/Dashboard/Menu_Templates/FootwearTemplate/components/FootwearLayout.jsx";
import GA4Tracker from "./Components/Analytics/GA4Tracker.jsx";
// Add the new template to your map (e.g., Template ID 2)
const templateMap = {
  1: FreshKartLayout,
  2: WomenFashionLayout,
  3: FootwearLayout,
};

const MAIN_DOMAIN = "onlineshop4u.in";

const ShopWrapper = ({ SelectedTemplate }) => {
  // Set to 2 to use the new design
  const { backendUrl, setShop, setPlan, setTemplateData } =
    useContext(AppContext);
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
    const isLocal = rawHost === "localhost" || rawHost.startsWith("127.");
    const isMain = rawHost === MAIN_DOMAIN;
    const custom = !isLocal && !isMain;

    return {
      shopIdentifier: custom ? rawHost : pathParts[0] || null,
      isCustomDomain: custom,
    };
  }, [location.pathname]);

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

  if (!shopIdentifier && hostname === MAIN_DOMAIN) {
    return <Navigate to="/" replace />;
  }

  if (status === "notfound")
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Store Not Found</h1>
      </div>
    );
  if (status === "error")
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Something Went Wrong</h1>
      </div>
    );
  if (status === "loading" || !shopData)
    return <FullPageSkeleton Shop={shopData?.Shop} />;

  /* ---------------- TEMPLATE RENDER ---------------- */
  const pathParts = location.pathname.split("/").filter(Boolean);
  const isShopBasePage = isCustomDomain
    ? pathParts.length === 0
    : pathParts.length === 1;

  // Render whichever template is selected
  const SelectedComponent = templateMap[SelectedTemplate] || templateMap[1];
  console.log(shopData?.Shop?.googleAnalyticsId, "GA4 ID");

  return (
    <>
      {/* GA4 Tracking - Independent of Store Template */}
      <GA4Tracker
        measurementId={shopData?.Shop?.googleAnalyticsId}
        enabled={shopData?.Shop?.googleAnalyticsEnabled === true}
      />

      {/* Selected Store Template */}
      <SelectedComponent
        Shop={shopData?.Shop}
        Items={shopData?.Items ?? []}
        Categories={shopData?.Categories ?? []}
        DynamicStyleArray={shopData?.DynamicStyleArray ?? {}}
        Subscription={shopData?.Subscription ?? null}
        templateId={shopData?.templateId ?? null}
        template={shopData?.template ?? null}
        isShopBasePage={isShopBasePage}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
      >
        <Outlet
          context={{
            Shop: shopData?.Shop,
            Items: shopData?.Items ?? [],
            Categories: shopData?.Categories ?? [],
            DynamicStyleArray: shopData?.DynamicStyleArray ?? {},
            Subscription: shopData?.Subscription ?? null,
            templateId: shopData?.templateId ?? null,
            template: shopData?.template ?? null,
            isShopBasePage,
            cartOpen,
            setCartOpen,
          }}
        />
      </SelectedComponent>
    </>
  );
};

export default ShopWrapper;
