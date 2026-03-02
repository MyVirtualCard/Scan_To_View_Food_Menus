


// import React, {
//   Suspense,
//   useContext,
//   useEffect,
//   useMemo,
//   useState,
// } from "react";
// import { Outlet, useLocation, Navigate } from "react-router-dom";
// import axios from "axios";
// import { AppContext } from "../Context/Global_Context.jsx";
// import TemplateLoader from "./Components/Dashboard/Menu_Templates/New_Template1/Loader/TemplateLoader.jsx";

// const templateMap = {
//   1: React.lazy(() =>
//     import("./Components/Dashboard/Menu_Templates/New_Template1/New_Template1.jsx")
//   ),
// };

// const MAIN_DOMAIN = "onlineshop4u.in";

// const ShopWrapper = ({ SelectedTemplate = 1 }) => {
//   const { backendUrl } = useContext(AppContext);
//   const location = useLocation();

//   const [shopData, setShopData] = useState({
//     Shop: null,
//     Items: [],
//     Categories: [],
//   });

//   const [status, setStatus] = useState("loading"); 
//   // loading | ready | notfound | error

//   const [cartOpen, setCartOpen] = useState(false);

//   /* ---------------- DOMAIN RESOLUTION ---------------- */

//   const { shopIdentifier, isCustomDomain } = useMemo(() => {
//     const hostname =
//       typeof window !== "undefined"
//         ? window.location.hostname.replace(/^www\./, "").split(":")[0]
//         : "";

//     const pathParts = location.pathname.split("/").filter(Boolean);

//     const isLocalhost =
//       hostname === "localhost" || hostname.startsWith("127.0.0.1");

//     const isMainDomain = hostname === MAIN_DOMAIN;

//     const custom = !isLocalhost && !isMainDomain;

//     const identifier = custom ? hostname : pathParts[0] || null;

//     return { shopIdentifier: identifier, isCustomDomain: custom };
//   }, [location.pathname]);

//   /* ---------------- FETCH STORE ---------------- */

//   useEffect(() => {
//     if (!shopIdentifier) {
//       setStatus("notfound");
//       return;
//     }

//     const controller = new AbortController();

//     const fetchStore = async () => {
//       try {
//         setStatus("loading");

//         const apiUrl = isCustomDomain
//           ? `${backendUrl}/api/allData/customShop/${shopIdentifier}`
//           : `${backendUrl}/api/allData/${shopIdentifier}`;

//         const { data } = await axios.get(apiUrl, {
//           signal: controller.signal,
//           timeout: 10000,
//         });

//         if (!data?.shop) {
//           setStatus("notfound");
//           return;
//         }

   
//         setShopData({
//           Shop: data.shop,
//           Items: data.allItems || [],
//           Categories: data.categories || [],
//         });

//         setStatus("ready");
//       } catch (err) {
//         if (axios.isCancel(err)) return;

//         if (err.response?.status === 404) {
//           setStatus("notfound");
//         } else {
//           console.error("Store fetch error:", err.message);
//           setStatus("error");
//         }
//       }
//     };

//     fetchStore();

//     return () => controller.abort();
//   }, [shopIdentifier, isCustomDomain, backendUrl]);

//   /* ---------------- ROUTING GUARD ---------------- */

//   if (!shopIdentifier && window.location.hostname === MAIN_DOMAIN) {
//     return <Navigate to="/" replace />;
//   }

//   /* ---------------- STATUS HANDLING ---------------- */

//   // if (status === "loading") return <TemplateLoader  templateLoading={true} />;

// /* ---------------- STATUS HANDLING ---------------- */

// if (status === "notfound") {
//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center gap-4">
//       <h1 className="text-3xl font-bold">Store Not Found</h1>
//       <p className="text-gray-500 text-center max-w-md">
//         The store you're looking for does not exist or may have been removed.
//       </p>
//     </div>
//   );
// }

// if (status === "error") {
//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center gap-4">
//       <h1 className="text-3xl font-bold">Something Went Wrong</h1>
//       <p className="text-gray-500 text-center max-w-md">
//         We couldn't load this store. Please try again later.
//       </p>
//     </div>
//   );
// }


//   /* ---------------- TEMPLATE ---------------- */

//   const pathParts = location.pathname.split("/").filter(Boolean);

//   const isShopBasePage = isCustomDomain
//     ? pathParts.length === 0
//     : pathParts.length === 1;

//   const SelectedComponent =
//     templateMap[SelectedTemplate] || templateMap[1];

//   return (
//     <Suspense fallback={<TemplateLoader  templateLoading={true} />}>
//       <SelectedComponent
//         Shop={shopData.Shop}
//         Items={shopData.Items}
//         Categories={shopData.Categories}
//         isShopBasePage={isShopBasePage}
//         cartOpen={cartOpen}
//         setCartOpen={setCartOpen}
//         isLoading={status === "loading"}
//       >
//         <Outlet
//           context={{
//             Shop: shopData.Shop,
//             Items: shopData.Items,
//             Categories: shopData.Categories,
//             isShopBasePage,
//             cartOpen,
//             setCartOpen,
//           }}
//         />
//       </SelectedComponent>
//     </Suspense>
//   );
// };

// export default ShopWrapper;


// import React, {
//   Suspense,
//   useContext,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import { Outlet, useLocation, Navigate } from "react-router-dom";
// import axios from "axios";
// import { AppContext } from "../Context/Global_Context.jsx";
// import FullPageSkeleton from "./FullPageSkeleton.jsx";
// import New_Template1 from "./Components/Dashboard/Menu_Templates/New_Template1/New_Template1.jsx";

// const templateMap = {
//   1:New_Template1
// };

// const MAIN_DOMAIN = "onlineshop4u.in";

// const ShopWrapper = ({ SelectedTemplate = 1 }) => {
//   const { backendUrl } = useContext(AppContext);
//   const location = useLocation();

//   const [shopData, setShopData] = useState({
//     Shop: null,
//     Items: [],
//     Categories: [],
//   });

//   const [status, setStatus] = useState("loading");
//   const [cartOpen, setCartOpen] = useState(false);

//   const abortRef = useRef(null);

//   /* ---------------- TENANT RESOLUTION ---------------- */

//   const { shopIdentifier, isCustomDomain } = useMemo(() => {
//     const hostname = window.location.hostname
//       .replace(/^www\./, "")
//       .split(":")[0]
//       .toLowerCase();

//     const pathParts = location.pathname.split("/").filter(Boolean);

//     const isLocal =
//       hostname === "localhost" || hostname.startsWith("127.");

//     const isMain = hostname === MAIN_DOMAIN;

//     const custom = !isLocal && !isMain;

//     return {
//       shopIdentifier: custom ? hostname : pathParts[0] || null,
//       isCustomDomain: custom,
//     };
//   }, [location.pathname]);

//   /* ---------------- FETCH STORE ---------------- */

//   useEffect(() => {
//     if (!shopIdentifier) {
//       setStatus("notfound");
//       return;
//     }

//     if (abortRef.current) {
//       abortRef.current.abort();
//     }

//     const controller = new AbortController();
//     abortRef.current = controller;

//     const fetchStore = async () => {
//       try {
//         setStatus("loading");

//         const apiUrl = isCustomDomain
//           ? `${backendUrl}/api/allData/customShop/${shopIdentifier}`
//           : `${backendUrl}/api/allData/${shopIdentifier}`;

//         const { data } = await axios.get(apiUrl, {
//           signal: controller.signal,
//           timeout: 8000,
//         });

//         if (!data?.shop) {
//           setStatus("notfound");
//           return;
//         }

//         setShopData({
//           Shop: data.shop,
//           Items: data.allItems || [],
//           Categories: data.categories || [],
//         });

//         setStatus("ready");
//       } catch (err) {
//         if (axios.isCancel(err)) return;

//         if (err.response?.status === 404) {
//           setStatus("notfound");
//         } else {
//           console.error("Store fetch error:", err.message);
//           setStatus("error");
//         }
//       }
//     };

//     fetchStore();

//     return () => controller.abort();
//   }, [shopIdentifier, isCustomDomain, backendUrl]);

//   /* ---------------- ROUTE GUARD ---------------- */

//   const hostname = window.location.hostname
//     .replace(/^www\./, "")
//     .toLowerCase();

//   if (!shopIdentifier && hostname === MAIN_DOMAIN) {
//     return <Navigate to="/" replace />;
//   }

//   /* ---------------- ERROR STATES ---------------- */

//   if (status === "notfound") {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center">
//         <h1 className="text-2xl font-bold">Store Not Found</h1>
//         <p className="text-gray-500 mt-2 text-center max-w-md">
//           The store you’re looking for does not exist.
//         </p>
//       </div>
//     );
//   }

//   if (status === "error") {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center">
//         <h1 className="text-2xl font-bold">Something Went Wrong</h1>
//         <p className="text-gray-500 mt-2 text-center max-w-md">
//           Please try again later.
//         </p>
//       </div>
//     );
//   }

//   /* ---------------- TEMPLATE ---------------- */

//   const pathParts = location.pathname.split("/").filter(Boolean);

//   const isShopBasePage = isCustomDomain
//     ? pathParts.length === 0
//     : pathParts.length === 1;

//   const SelectedComponent =
//     templateMap[SelectedTemplate] || templateMap[1];

//   return (
//   <>
//     {status === "loading" && <FullPageSkeleton />}

//     {status === "ready" && (

//   <SelectedComponent
//         Shop={shopData?.Shop}
//         Items={shopData?.Items}
//         Categories={shopData?.Categories}
//         isLoading={status === "loading"}
//         isShopBasePage={isShopBasePage}
//         cartOpen={cartOpen}
//         setCartOpen={setCartOpen}
//       >
//                  <Outlet
//           context={{
//             Shop: shopData.Shop,
//             Items: shopData.Items,
//             Categories: shopData.Categories,
//             isShopBasePage,
//             cartOpen,
//             setCartOpen,
//           }}
//         />
//         </SelectedComponent>
 
//     )}
//   </>
// );

// };

// export default ShopWrapper;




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
  const { backendUrl } = useContext(AppContext);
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

  useEffect(() => {
    if (!shopIdentifier) {
      setStatus("notfound");
      return;
    }

    // Prevent refetch if already loaded
    if (currentShopRef.current === shopIdentifier) return;

    if (abortRef.current) abortRef.current.abort();

    const controller = new AbortController();
    abortRef.current = controller;

    const fetchStore = async () => {
      try {
        setStatus("loading");

        const apiUrl = isCustomDomain
          ? `${backendUrl}/api/allData/customShop/${shopIdentifier}`
          : `${backendUrl}/api/allData/${shopIdentifier}`;

        const { data } = await axios.get(apiUrl, {
          signal: controller.signal,
          timeout: 10000,
        });

        if (!data?.shop) {
          setStatus("notfound");
          return;
        }

        currentShopRef.current = shopIdentifier;

        setShopData({
          Shop: data.shop,
          Items: data.allItems || [],
          Categories: data.categories || [],
        });

        setStatus("ready");
      } catch (err) {
        if (axios.isCancel(err)) return;

        if (err.response?.status === 404) {
          setStatus("notfound");
        } else {
          console.error("Store fetch error:", err);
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
    return <FullPageSkeleton />;
  }

  /* ---------------- TEMPLATE ---------------- */

  const pathParts = location.pathname.split("/").filter(Boolean);

  const isShopBasePage = isCustomDomain
    ? pathParts.length === 0
    : pathParts.length === 1;

  const SelectedComponent =
    templateMap[SelectedTemplate] || templateMap[1];

  return (
    <SelectedComponent
      Shop={shopData.Shop}
      Items={shopData.Items}
      Categories={shopData.Categories}
      isShopBasePage={isShopBasePage}
      cartOpen={cartOpen}
      setCartOpen={setCartOpen}
    >
      <Outlet
        context={{
          Shop: shopData.Shop,
          Items: shopData.Items,
          Categories: shopData.Categories,
          isShopBasePage,
          cartOpen,
          setCartOpen,
        }}
      />
    </SelectedComponent>
  );
};

export default ShopWrapper;
