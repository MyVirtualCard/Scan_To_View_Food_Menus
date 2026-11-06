// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import ShopWrapper from "../ShopWrapper.jsx";
// import CategoryProductPage from "../Components/Dashboard/Menu_Templates/New_Template1/CategoryProduct/CategoryProductPage.jsx";
// import ProductPage from "../Components/Dashboard/Menu_Templates/New_Template1/ProductPage/ProductPage.jsx";
// import ViewCartPage from "../Components/Dashboard/Menu_Templates/New_Template1/ViewCartPage/ViewCartPage.jsx";
// import CheckOutPage from "../Components/Dashboard/Menu_Templates/New_Template1/CheckOutPage/CheckOutPage.jsx";
// import WishListPage from "../Components/Dashboard/Menu_Templates/New_Template1/WishListPage/WishListPage.jsx";
// import CheckoutGuard from "./CheckoutGuard.jsx";
// import MyAccountPage from "../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/MyAccountPage.jsx";
// import MyProfile from "../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/SubPages/MyProfile.jsx";
// import MyOrders from "../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/SubPages/MyOrders.jsx";
// import MyWishList from "../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/SubPages/MyWishList.jsx";
// import MyAddress from "../Components/Dashboard/Menu_Templates/New_Template1/MyAccountPage/SubPages/MyAddress.jsx";
// import Top_Picks from "../Components/Dashboard/Menu_Templates/New_Template1/TopPicks/Top_Picks.jsx";
// import SubCategoryProductPage from "../Components/Dashboard/Menu_Templates/New_Template1/Sub_CategoryProduct/SubCategoryProductPage.jsx";
// import SearchProducts from "../Components/Dashboard/Menu_Templates/New_Template1/HomePage/SearchProducts.jsx";
// // Lazy pages
// const AllCategoryPage = React.lazy(
//   () =>
//     import("../Components/Dashboard/Menu_Templates/New_Template1/AllCategoryPage/AllCategoryPage.jsx"),
// );
// const AllProductsPage = React.lazy(
//   () =>
//     import("../Components/Dashboard/Menu_Templates/New_Template1/AllProductsPage/AllProductPage.jsx"),
// );
// const ShopRoutes = () => {
//   return (
//     <Routes>
//       {/* MAIN DOMAIN: /:shopUsername/* */}
//       <Route path=":shopUsername/*" element={<ShopWrapper />}>
//         <Route path="search" element={<SearchProducts />} />
//         <Route path="categories" element={<AllCategoryPage />} />
//         <Route path="top-picks" element={<Top_Picks />} />
//         <Route path="products" element={<AllProductsPage />} />
//         <Route path="category/:slug" element={<CategoryProductPage />} />
//         <Route
//           path="category/:parentSlug/:subSlug"
//           element={<SubCategoryProductPage />}
//         />
//         <Route
//           path="collections/:categorySlug/products/:productSlug"
//           element={<ProductPage />}
//         />
//         <Route path="view-cart" element={<ViewCartPage />} />
//         <Route
//           path="checkout"
//           element={
//             <CheckoutGuard>
//               <CheckOutPage />
//             </CheckoutGuard>
//           }
//         />
//         <Route path="view-wishlist" element={<WishListPage />} />
//         <Route path="my-account" element={<MyAccountPage />}>
//           <Route path="profile" element={<MyProfile />} />
//           <Route path="orders" element={<MyOrders />} />
//           <Route path="wishlist" element={<MyWishList />} />
//           <Route path="address" element={<MyAddress />} />
//         </Route>
//       </Route>

//       {/* SUBDOMAIN + CUSTOM DOMAIN: /* */}
//       <Route path="/*" element={<ShopWrapper />}>
//         <Route path="categories" element={<AllCategoryPage />} />
//         <Route path="products" element={<AllProductsPage />} />
//         <Route path="category/:slug" element={<CategoryProductPage />} />
//         <Route
//           path="category/:parentSlug/:subSlug"
//           element={<SubCategoryProductPage />}
//         />
//         <Route
//           path="collections/:categorySlug/products/:productSlug"
//           element={<ProductPage />}
//         />
//         <Route path="view-cart" element={<ViewCartPage />} />
//         <Route
//           path="checkout"
//           element={
//             <CheckoutGuard>
//               <CheckOutPage />
//             </CheckoutGuard>
//           }
//         />
//         <Route path="view-wishlist" element={<WishListPage />} />

//         <Route path="my-account" element={<MyAccountPage />}>
//           <Route path="profile" element={<MyProfile />} />
//           <Route path="orders" element={<MyOrders />} />
//           <Route path="wishlist" element={<MyWishList />} />
//           <Route path="address" element={<MyAddress />} />
//         </Route>
//       </Route>
//     </Routes>
//   );
// };

// export default ShopRoutes;

import React from "react";
import { Routes, Route } from "react-router-dom";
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
  return (
    <Routes>
      {/* MAIN DOMAIN: /:shopUsername/* */}
      <Route path=":shopUsername/*" element={<ShopWrapper />}>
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
