// import React, { Suspense } from "react";
// import { Routes, Route } from "react-router-dom";
// import ShopWrapper from "../ShopWrapper.jsx";
// import AllProducts from "../Components/Dashboard/Menu_Templates/Design4/AllProducts/AllProducts.jsx";

// // Lazy-loaded pages
// const Signup = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/Design1/ClientAuth/SignUp.jsx")
// );
// const ClientLogin = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/Design1/ClientAuth/Login.jsx")
// );
// const ProfilePage = React.lazy(() =>
//   import(
//     "../Components/Dashboard/Menu_Templates/Design1/ClientPages/ProfilePage.jsx"
//   )
// );
// const OrdersPage = React.lazy(() =>
//   import(
//     "../Components/Dashboard/Menu_Templates/Design1/ClientPages/OrdersPage.jsx"
//   )
// );
// const WishListPage = React.lazy(() =>
//   import(
//     "../Components/Dashboard/Menu_Templates/Design1/ClientPages/WishListPage.jsx"
//   )
// );
// const CategoryPage = React.lazy(() =>
//   import(
//     "../Components/Dashboard/Menu_Templates/Design1/CategoryPage/Category.jsx"
//   )
// );
// const SubCategoryPage = React.lazy(() =>
//   import(
//     "../Components/Dashboard/Menu_Templates/Design1/SubCategory/SubCategory.jsx"
//   )
// );
// const ProductPage = React.lazy(() =>
//   import(
//     "../Components/Dashboard/Menu_Templates/Design1/ProductPage/ProductPage.jsx"
//   )
// );

// //New Template Pages :

// const AllCategoryPage = React.lazy(() =>
//   import(
//     "../Components/Dashboard/Menu_Templates/New_Template1/AllCategoryPage/AllCategory.jsx"
//   )
// );

// // ✅ Reusable function that returns child <Route>s
// const getShopChildRoutes = () => (
//   <>
//     <Route path="signup" element={<Signup />} />
//     <Route path="login" element={<ClientLogin />} />
//     <Route path="allProducts" element={<AllProducts />} />

//     <Route path="profile" element={<ProfilePage />} />
//     <Route path="orders" element={<OrdersPage />} />
//      <Route path="wishlist" element={<WishListPage />} />
//     <Route path="category/:categorySlug" element={<CategoryPage />} />
//     <Route
//       path="category/:categorySlug/:subSlug"
//       element={<SubCategoryPage />}
//     />
//     <Route path="product/:productSlug" element={<ProductPage />} />

//     {/* nEWtEMPLATE pAGES */}
//     <Route path="all-category" element={<AllCategoryPage />} />
//   </>
// );

// const ShopRoutes = ({
//   shopUsername,
//   SelectedTemplate,
//   isMainDomain,
//   plan,
// }) => {
//   return (
//     <Routes>
//       {/* Main domain → /:shopUsername/* */}
//       {isMainDomain && (
//         <Route
//           path=":shopUsername/*"
//           element={
//             <ShopWrapper
//               shopUsername={shopUsername}
//               SelectedTemplate={SelectedTemplate}
//               plan={plan}
//             />
//           }
//         >
//           {getShopChildRoutes()}
//         </Route>
//       )}

//       {/* Custom domain → /* */}
//       {!isMainDomain && (
//         <Route
//           path="/*"
//           element={
//             <ShopWrapper
//               shopUsername={shopUsername}
//               SelectedTemplate={SelectedTemplate}
//               plan={plan}
//             />
//           }
//         >
//           {getShopChildRoutes()}
//         </Route>
//       )}
//     </Routes>
//   );
// };

// export default ShopRoutes;

//....................................................................................

// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import ShopWrapper from "../ShopWrapper.jsx";

// // Lazy pages
// const Signup = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/Design1/ClientAuth/SignUp.jsx")
// );
// const ClientLogin = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/Design1/ClientAuth/Login.jsx")
// );
// const ProfilePage = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/Design1/ClientPages/ProfilePage.jsx")
// );
// const OrdersPage = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/Design1/ClientPages/OrdersPage.jsx")
// );
// const WishListPage = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/Design1/ClientPages/WishListPage.jsx")
// );
// const CategoryPage = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/Design1/CategoryPage/Category.jsx")
// );
// const SubCategoryPage = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/Design1/SubCategory/SubCategory.jsx")
// );
// const ProductPage = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/Design1/ProductPage/ProductPage.jsx")
// );
// const AllCategoryPage = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/New_Template1/AllCategoryPage/AllCategory.jsx")
// );

// const ShopRoutes = () => {
//   return (
//     <Routes>

//       {/* MAIN DOMAIN: /:shopUsername/* */}
//       <Route path=":shopUsername/*" element={<ShopWrapper />}>
//         <Route path="signup" element={<Signup />} />
//         <Route path="login" element={<ClientLogin />} />
//         <Route path="profile" element={<ProfilePage />} />
//         <Route path="orders" element={<OrdersPage />} />
//         <Route path="wishlist" element={<WishListPage />} />
//         <Route path="allProducts" element={<AllProducts />} />
//         <Route path="category/:categorySlug" element={<CategoryPage />} />
//         <Route
//           path="category/:categorySlug/:subSlug"
//           element={<SubCategoryPage />}
//         />
//         <Route path="product/:productSlug" element={<ProductPage />} />
//         <Route path="all-category" element={<AllCategoryPage />} />
//       </Route>

//       {/* SUBDOMAIN + CUSTOM DOMAIN: /* */}
//       <Route path="/*" element={<ShopWrapper />}>
//         <Route path="signup" element={<Signup />} />
//         <Route path="login" element={<ClientLogin />} />
//         <Route path="profile" element={<ProfilePage />} />
//         <Route path="orders" element={<OrdersPage />} />
//         <Route path="wishlist" element={<WishListPage />} />
//         <Route path="allProducts" element={<AllProducts />} />
//         <Route path="category/:categorySlug" element={<CategoryPage />} />
//         <Route
//           path="category/:categorySlug/:subSlug"
//           element={<SubCategoryPage />}
//         />
//         <Route path="product/:productSlug" element={<ProductPage />} />
//         <Route path="all-category" element={<AllCategoryPage />} />
//       </Route>

//     </Routes>
//   );
// };

// export default ShopRoutes;

//................................................................

import React from "react";
import { Routes, Route } from "react-router-dom";
import ShopWrapper from "../ShopWrapper.jsx";
import CategoryProductPage from "../Components/Dashboard/Menu_Templates/New_Template1/CategoryProduct/CategoryProductPage.jsx";
import ProductPage from "../Components/Dashboard/Menu_Templates/New_Template1/ProductPage/ProductPage.jsx";
import ViewCartPage from "../Components/Dashboard/Menu_Templates/New_Template1/ViewCartPage/ViewCartPage.jsx";
import CheckOutPage from "../Components/Dashboard/Menu_Templates/New_Template1/CheckOutPage/CheckOutPage.jsx";
import CheckoutGuard from "./CheckOutGuard.jsx";
import WishListPage from "../Components/Dashboard/Menu_Templates/New_Template1/WishListPage/WishListPage.jsx";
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
            <CheckoutGuard>
              <WishListPage />
            </CheckoutGuard>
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
            <CheckoutGuard>
              <WishListPage />
            </CheckoutGuard>
          }
        />
      </Route>
    </Routes>
  );
};

export default ShopRoutes;
