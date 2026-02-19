

import React from "react";
import { Routes, Route } from "react-router-dom";
import ShopWrapper from "../ShopWrapper.jsx";
import CategoryProductPage from "../Components/Dashboard/Menu_Templates/New_Template1/CategoryProduct/CategoryProductPage.jsx";
import ProductPage from "../Components/Dashboard/Menu_Templates/New_Template1/ProductPage/ProductPage.jsx";
import ViewCartPage from "../Components/Dashboard/Menu_Templates/New_Template1/ViewCartPage/ViewCartPage.jsx";
import CheckOutPage from "../Components/Dashboard/Menu_Templates/New_Template1/CheckOutPage/CheckOutPage.jsx";
import WishListPage from "../Components/Dashboard/Menu_Templates/New_Template1/WishListPage/WishListPage.jsx";
import CheckoutGuard from "./CheckoutGuard.jsx";
// Lazy pages
const AllCategoryPage = React.lazy(
  () =>
    import("../Components/Dashboard/Menu_Templates/New_Template1/AllCategoryPage/AllCategoryPage.jsx"),
);
const AllProductsPage = React.lazy(
  () =>
    import("../Components/Dashboard/Menu_Templates/New_Template1/AllProductsPage/AllProductPage.jsx"),
);
const ShopRoutes = () => {
  return (
    <Routes>
      {/* MAIN DOMAIN: /:shopUsername/* */}
      <Route path=":shopUsername/*" element={<ShopWrapper />}>
        <Route path="categories" element={<AllCategoryPage />} />
        <Route path="products" element={<AllProductsPage />} />
        <Route path="category/:slug" element={<CategoryProductPage />} />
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
        <Route
          path="view-wishlist"
          element={
     
              <WishListPage />
        
          }
        />
      </Route>

      {/* SUBDOMAIN + CUSTOM DOMAIN: /* */}
      <Route path="/*" element={<ShopWrapper />}>
        <Route path="categories" element={<AllCategoryPage />} />
        <Route path="products" element={<AllProductsPage />} />
        <Route path="category/:slug" element={<CategoryProductPage />} />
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
           <Route
          path="view-wishlist"
          element={
        
              <WishListPage />
         
          }
        />
      </Route>
    </Routes>
  );
};

export default ShopRoutes;
