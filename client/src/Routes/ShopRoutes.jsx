// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import ShopWrapper from "../ShopWrapper.jsx";

// const ShopRoutes = () => {
//   return (
//     <Routes>
//       <Route path="/:shopUsername/*" element={<ShopWrapper />} />
//       <Route path="/*" element={<ShopWrapper />} />
//     </Routes>
//   );
// };

// export default ShopRoutes;

import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import ShopWrapper from "../ShopWrapper.jsx";

// IMPORT YOUR HOME COMPONENT HERE (Adjust path as needed)
import Home from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/Home.jsx";

import CategoryProductPage from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/CategoryProduct/CategoryProductPage.jsx";
import ProductPage from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/ProductPage/ProductPage.jsx";
import ViewCartPage from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/ViewCartPage/ViewCartPage.jsx";
import CheckOutPage from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/CheckOutPage/CheckOutPage.jsx";
import WishListPage from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/WishListPage/WishListPage.jsx";
import CheckoutGuard from "./CheckoutGuard.jsx";
import MyAccountPage from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/MyAccountPage/MyAccountPage.jsx";
import MyProfile from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/MyAccountPage/SubPages/MyProfile.jsx";
import MyOrders from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/MyAccountPage/SubPages/MyOrders.jsx";
import MyWishList from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/MyAccountPage/SubPages/MyWishList.jsx";
import MyAddress from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/MyAccountPage/SubPages/MyAddress.jsx";
import Top_Picks from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/TopPicks/Top_Picks.jsx";
import SubCategoryProductPage from "../Components/Dashboard/Menu_Templates/New_Template1/Sub_CategoryProduct/SubCategoryProductPage.jsx";
import SearchProducts from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/SearchPage/SearchProducts.jsx";
import { AppContext } from "../../Context/Global_Context.jsx";
import axios from "axios";
import { getStoreTemplate } from "./StoreRoutes/storeTemplates.js";
// Lazy pages
const AllCategoryPage = React.lazy(
  () =>
    import("../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/AllCategoryPage/AllCategoryPage.jsx"),
);
const AllProductsPage = React.lazy(
  () =>
    import("../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/AllProductPage/AllProductPage.jsx"),
);

const ShopRoutes = () => {
  // Set to 2 to use the new design
  const { backendUrl, setShop, setPlan, templateData, setTemplateData } =
    useContext(AppContext);
  const location = useLocation();

  const MAIN_DOMAIN = "onlineshop4u.in";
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
  console.log(shopData?.template?.templateId);
  return (
    <Routes>
      {/* MAIN DOMAIN: /:shopUsername/* */}
      <Route
        path=":shopUsername/*"
        element={
          <ShopWrapper SelectedTemplate={shopData?.template?.templateId} />
        }
      >
        {/* ADDED THIS: Renders Home.jsx on the base shop URL */}
        <Route index element={<Home />} />

        <Route path="search" element={<SearchProducts />} />
        <Route path="categories" element={<AllCategoryPage />} />
        <Route path="top-picks" element={<Top_Picks />} />
        <Route path="products" element={<AllProductsPage />} />
        <Route path="category/:slug" element={<CategoryProductPage />} />
        <Route
          path="category/:parentSlug/:subSlug"
          element={<SubCategoryProductPage />}
        />
        <Route
          path="collections/:categorySlug/products/:productSlug"
          element={<ProductPage />}
        />
        <Route path="view-cart" element={<ViewCartPage />} />
        <Route
          path="checkout"
          element={
            <CheckoutGuard>
              <CheckOutPage />
            </CheckoutGuard>
          }
        />
        <Route path="view-wishlist" element={<WishListPage />} />
        <Route path="my-account" element={<MyAccountPage />}>
          <Route path="profile" element={<MyProfile />} />
          <Route path="orders" element={<MyOrders />} />
          <Route path="wishlist" element={<MyWishList />} />
          <Route path="address" element={<MyAddress />} />
        </Route>
      </Route>

      {/* SUBDOMAIN + CUSTOM DOMAIN: /* */}
      <Route path="/*" element={<ShopWrapper />}>
        {/* ADDED THIS: Renders Home.jsx on the base custom domain URL */}
        <Route index element={<Home />} />

        <Route path="search" element={<SearchProducts />} />
        <Route path="categories" element={<AllCategoryPage />} />
        <Route path="top-picks" element={<Top_Picks />} />
        <Route path="products" element={<AllProductsPage />} />
        <Route path="category/:slug" element={<CategoryProductPage />} />
        <Route
          path="category/:parentSlug/:subSlug"
          element={<SubCategoryProductPage />}
        />
        <Route
          path="collections/:categorySlug/products/:productSlug"
          element={<ProductPage />}
        />
        <Route path="view-cart" element={<ViewCartPage />} />
        <Route
          path="checkout"
          element={
            <CheckoutGuard>
              <CheckOutPage />
            </CheckoutGuard>
          }
        />
        <Route path="view-wishlist" element={<WishListPage />} />

        <Route path="my-account" element={<MyAccountPage />}>
          <Route path="profile" element={<MyProfile />} />
          <Route path="orders" element={<MyOrders />} />
          <Route path="wishlist" element={<MyWishList />} />
          <Route path="address" element={<MyAddress />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default ShopRoutes;
