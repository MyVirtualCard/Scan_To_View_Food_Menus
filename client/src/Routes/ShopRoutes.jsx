import React from "react";
import { Routes, Route } from "react-router-dom";
import ShopWrapper from "../ShopWrapper.jsx";
import CategoryProductPage from "../Components/Dashboard/Menu_Templates/New_Template1/CategoryProduct/CategoryProductPage.jsx";
import ProductPage from "../Components/Dashboard/Menu_Templates/New_Template1/ProductPage/ProductPage.jsx";
import ViewCartPage from "../Components/Dashboard/Menu_Templates/New_Template1/ViewCartPage/ViewCartPage.jsx";
import CheckOutPage from "../Components/Dashboard/Menu_Templates/New_Template1/CheckOutPage/CheckOutPage.jsx";
import WishListPage from "../Components/Dashboard/Menu_Templates/New_Template1/WishListPage/WishListPage.jsx";
import CheckoutGuard from "./CheckoutGuard.jsx";
import MyAccountPage from "../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/MyAccountPage.jsx";
import MyProfile from "../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/SubPages/MyProfile.jsx";
import MyOrders from "../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/SubPages/MyOrders.jsx";
import MyWishList from "../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/SubPages/MyWishList.jsx";
import MyAddress from "../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/SubPages/MyAddress.jsx";
import Top_Picks from "../Components/Dashboard/Menu_Templates/New_Template1/TopPicks/Top_Picks.jsx";
import SubCategoryProductPage from "../Components/Dashboard/Menu_Templates/New_Template1/Sub_CategoryProduct/SubCategoryProductPage.jsx";
import SearchProducts from "../Components/Dashboard/Menu_Templates/New_Template1/HomePage/SearchProducts.jsx";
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
                <Route path="search" element={<SearchProducts />} />
        <Route path="categories" element={<AllCategoryPage />} />
        <Route path="top-picks" element={<Top_Picks />} />
        <Route path="products" element={<AllProductsPage />} />
   <Route path="category/:slug" element={<CategoryProductPage />} />
<Route path="category/:parentSlug/:subSlug" element={<SubCategoryProductPage />} />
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
        <Route path="categories" element={<AllCategoryPage />} />
        <Route path="products" element={<AllProductsPage />} />
        <Route path="category/:slug" element={<CategoryProductPage />} />
<Route path="category/:parentSlug/:subSlug" element={<SubCategoryProductPage />} />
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

///...........................................................................................

// import React, { lazy, Suspense } from "react";
// import { Routes, Route } from "react-router-dom";
// import ShopWrapper from "../ShopWrapper.jsx";
// import CheckoutGuard from "./CheckoutGuard.jsx";

// // Lazy Pages
// const AllCategoryPage = lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/AllCategoryPage/AllCategoryPage.jsx")
// );
// const AllProductsPage = lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/AllProductsPage/AllProductPage.jsx")
// );
// const CategoryProductPage = lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/CategoryProduct/CategoryProductPage.jsx")
// );
// const ProductPage = lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/ProductPage/ProductPage.jsx")
// );
// const ViewCartPage = lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/ViewCartPage/ViewCartPage.jsx")
// );
// const CheckOutPage = lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/CheckOutPage/CheckOutPage.jsx")
// );
// const WishListPage = lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/WishListPage/WishListPage.jsx")
// );
// const MyAccountPage = lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/MyAccountPage.jsx")
// );
// const MyProfile = lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/SubPages/MyProfile.jsx")
// );
// const MyOrders = lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/SubPages/MyOrders.jsx")
// );
// const MyWishList = lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/SubPages/MyWishList.jsx")
// );
// const MyAddress = lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/SubPages/MyAddress.jsx")
// );

// const PageLoader = () => (
//   <div className="min-h-[100vh] flex items-center justify-center">
//     <div className="flex flex-col items-center gap-3">
//       <div className="w-8 h-8 border-4 border-gray-300 border-t-violet-600 rounded-full animate-spin" />
//       <p className="text-sm text-gray-500">Loading...</p>
//     </div>
//   </div>
// );

// const ShopRoutes = () => {
//   return (
//     <Suspense fallback={<PageLoader />}>
//       <Routes>

//         {/* MAIN DOMAIN: /:shopUsername/* */}
//         <Route path=":shopUsername/*" element={<ShopWrapper />}>
//           <Route index element={<AllProductsPage />} />
//           <Route path="categories" element={<AllCategoryPage />} />
//           <Route path="products" element={<AllProductsPage />} />
//           <Route path="category/:slug" element={<CategoryProductPage />} />
//           <Route
//             path="collections/:categorySlug/products/:productSlug"
//             element={<ProductPage />}
//           />
//           <Route path="view-cart" element={<ViewCartPage />} />
//           <Route
//             path="checkout"
//             element={
//               <CheckoutGuard>
//                 <CheckOutPage />
//               </CheckoutGuard>
//             }
//           />
//           <Route path="view-wishlist" element={<WishListPage />} />

//           <Route path="my-account" element={<MyAccountPage />}>
//             <Route path="profile" element={<MyProfile />} />
//             <Route path="orders" element={<MyOrders />} />
//             <Route path="wishlist" element={<MyWishList />} />
//             <Route path="address" element={<MyAddress />} />
//           </Route>
//         </Route>

//         {/* CUSTOM DOMAIN: /* */}
//         <Route path="/*" element={<ShopWrapper />}>
//           <Route index element={<AllProductsPage />} />
//           <Route path="categories" element={<AllCategoryPage />} />
//           <Route path="products" element={<AllProductsPage />} />
//           <Route path="category/:slug" element={<CategoryProductPage />} />
//           <Route
//             path="collections/:categorySlug/products/:productSlug"
//             element={<ProductPage />}
//           />
//           <Route path="view-cart" element={<ViewCartPage />} />
//           <Route
//             path="checkout"
//             element={
//               <CheckoutGuard>
//                 <CheckOutPage />
//               </CheckoutGuard>
//             }
//           />
//           <Route path="view-wishlist" element={<WishListPage />} />

//           <Route path="my-account" element={<MyAccountPage />}>
//             <Route path="profile" element={<MyProfile />} />
//             <Route path="orders" element={<MyOrders />} />
//             <Route path="wishlist" element={<MyWishList />} />
//             <Route path="address" element={<MyAddress />} />
//           </Route>
//         </Route>

//       </Routes>
//     </Suspense>
//   );
// };
// export default ShopRoutes;
