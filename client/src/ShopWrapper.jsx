
// import React, {
//   Suspense,
//   useContext,
//   useEffect,
//   useMemo,
//   useState,
// } from "react";
// import { Outlet, useLocation, Navigate } from "react-router-dom";
// import { AppContext } from "../Context/Global_Context.jsx";
// import axios from "axios";
// import TemplateLoader from "./Components/Dashboard/Menu_Templates/New_Template1/Loader/TemplateLoader.jsx";

// const templateMap = {
//   1: React.lazy(
//     () =>
//       import("./Components/Dashboard/Menu_Templates/New_Template1/New_Template1.jsx"),
//   ),
// };

// const DefaultTemplate = templateMap[1];

// const MAIN_DOMAIN = "onlineshop4u.in";

// const ShopWrapper = ({ SelectedTemplate }) => {
//   const { backendUrl } = useContext(AppContext);
//   const location = useLocation();

//   const [Shop, setShop] = useState(null);
//   const [Items, setItems] = useState([]);
//   const [Categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [shopNotFound, setShopNotFound] = useState(false);
//   let[cartOpen,setCartOpen]=useState(false);
//   // 🔥 DOMAIN + SHOP IDENTIFIER
//   const { shopIdentifier, isCustomDomain } = useMemo(() => {
//     const hostname = window.location.hostname
//       .replace(/^www\./, "")
//       .toLowerCase()
//       .split(":")[0];

//     const pathParts = location.pathname.split("/").filter(Boolean);

//     const isLocalhost =
//       hostname === "localhost" || hostname.startsWith("127.0.0.1");

//     const isMainDomain = hostname === MAIN_DOMAIN;

//     const isCustomDomain = !isLocalhost && !isMainDomain;

//     // If custom domain → hostname is shop
//     // If main domain → first path segment is shop
//     const shopIdentifier = isCustomDomain ? hostname : pathParts[0] || null;

//     return { shopIdentifier, isCustomDomain };
//   }, [location.pathname]);

// useEffect(() => {
//   if (!shopIdentifier) {
//     setLoading(false);
//     return;
//   }

//   const controller = new AbortController();

//   const fetchStore = async () => {
//     try {
//       setLoading(true);
//       setShopNotFound(false);

//       const apiUrl = isCustomDomain
//         ? `${backendUrl}/api/allData/customShop/${shopIdentifier}`
//         : `${backendUrl}/api/allData/${shopIdentifier}`;

//       const res = await axios.get(apiUrl, {
//         signal: controller.signal,
//         timeout: 10000, // 10s safety timeout
//       });


//       if (!res?.data?.shop) {
//         setShopNotFound(true);
//         return;
//       }
//       setShop(res.data.shop);
//       setItems(res.data.allItems || []);
//       setCategories(res.data.categories || []);

//     } catch (err) {

//       if (axios.isCancel(err)) return;

//       if (err.response?.status === 404) {
//         setShopNotFound(true);
//       } else {
//         console.error("Store fetch error:", err.message);
//         setShopNotFound(true);
//       }

//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchStore();

//   return () => {
//     controller.abort();
//   };

// }, [shopIdentifier, isCustomDomain, backendUrl]);

//   // 🔥 HANDLE MAIN DOMAIN ROOT
//   if (!shopIdentifier && window.location.hostname === MAIN_DOMAIN) {
//     return <Navigate to="/" replace />;
//   }

//   if (loading) return <TemplateLoader />;

//   if (shopNotFound) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center gap-4">
//         <h1 className="text-3xl font-bold">Store Not Found</h1>
//         <p className="text-gray-500">
//           The store you’re looking for doesn’t exist or was removed.
//         </p>
//       </div>
//     );
//   }

//   const pathParts = location.pathname.split("/").filter(Boolean);

//   const isShopBasePage = isCustomDomain
//     ? pathParts.length === 0
//     : pathParts.length === 1;

//   const SelectedComponent = templateMap[SelectedTemplate] || DefaultTemplate;

//   return (
//     <Suspense fallback={<TemplateLoader />}>
//       <SelectedComponent
//         Shop={Shop}
//         Items={Items}
//         Categories={Categories}
//         isShopBasePage={isShopBasePage}
//         cartOpen={cartOpen}
//         setCartOpen={setCartOpen}
//       >
//         <Outlet
//         context={{Shop,Categories,Items,isShopBasePage,cartOpen,setCartOpen}}
        
//         />
//       </SelectedComponent>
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
import axios from "axios";
import { AppContext } from "../Context/Global_Context.jsx";
import TemplateLoader from "./Components/Dashboard/Menu_Templates/New_Template1/Loader/TemplateLoader.jsx";

const templateMap = {
  1: React.lazy(() =>
    import("./Components/Dashboard/Menu_Templates/New_Template1/New_Template1.jsx")
  ),
};

const MAIN_DOMAIN = "onlineshop4u.in";

const ShopWrapper = ({ SelectedTemplate = 1 }) => {
  const { backendUrl } = useContext(AppContext);
  const location = useLocation();

  const [shopData, setShopData] = useState({
    Shop: null,
    Items: [],
    Categories: [],
  });

  const [status, setStatus] = useState("loading"); 
  // loading | ready | notfound | error

  const [cartOpen, setCartOpen] = useState(false);

  /* ---------------- DOMAIN RESOLUTION ---------------- */

  const { shopIdentifier, isCustomDomain } = useMemo(() => {
    const hostname =
      typeof window !== "undefined"
        ? window.location.hostname.replace(/^www\./, "").split(":")[0]
        : "";

    const pathParts = location.pathname.split("/").filter(Boolean);

    const isLocalhost =
      hostname === "localhost" || hostname.startsWith("127.0.0.1");

    const isMainDomain = hostname === MAIN_DOMAIN;

    const custom = !isLocalhost && !isMainDomain;

    const identifier = custom ? hostname : pathParts[0] || null;

    return { shopIdentifier: identifier, isCustomDomain: custom };
  }, [location.pathname]);

  /* ---------------- FETCH STORE ---------------- */

  useEffect(() => {
    if (!shopIdentifier) {
      setStatus("notfound");
      return;
    }

    const controller = new AbortController();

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
          console.error("Store fetch error:", err.message);
          setStatus("error");
        }
      }
    };

    fetchStore();

    return () => controller.abort();
  }, [shopIdentifier, isCustomDomain, backendUrl]);

  /* ---------------- ROUTING GUARD ---------------- */

  if (!shopIdentifier && window.location.hostname === MAIN_DOMAIN) {
    return <Navigate to="/" replace />;
  }

  /* ---------------- STATUS HANDLING ---------------- */

  if (status === "loading") return <TemplateLoader  templateLoading={true} />;

  if (status === "notfound") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl font-bold">Store Not Found</h1>
        <p className="text-gray-500 text-center max-w-md">
          The store you're looking for does not exist or may have been removed.
        </p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl font-bold">Something Went Wrong</h1>
        <p className="text-gray-500 text-center max-w-md">
          We couldn't load this store. Please try again later.
        </p>
      </div>
    );
  }

  /* ---------------- TEMPLATE ---------------- */

  const pathParts = location.pathname.split("/").filter(Boolean);

  const isShopBasePage = isCustomDomain
    ? pathParts.length === 0
    : pathParts.length === 1;

  const SelectedComponent =
    templateMap[SelectedTemplate] || templateMap[1];

  return (
    <Suspense fallback={<TemplateLoader  templateLoading={true} />}>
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
    </Suspense>
  );
};

export default ShopWrapper;
