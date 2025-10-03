

// import React, { Suspense } from "react";
// import { Routes, Route } from "react-router-dom";
// import ShopWrapper from "../ShopWrapper.jsx";
// import PageLoader from "../PageLoad/PageLoader.jsx";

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

// // ✅ Reusable function that returns child <Route>s
// const getShopChildRoutes = () => (
//   <>
//     <Route path="signup" element={<Signup />} />
//     <Route path="login" element={<ClientLogin />} />
//     <Route path="profile" element={<ProfilePage />} />
//     <Route path="orders" element={<OrdersPage />} />
//      <Route path="wishlist" element={<WishListPage />} />
//     <Route path="category/:categorySlug" element={<CategoryPage />} />
//     <Route
//       path="category/:categorySlug/:subSlug"
//       element={<SubCategoryPage />}
//     />
//     <Route path="product/:productSlug" element={<ProductPage />} />
//   </>
// );
// const getCustomChildRoutes = () => (
//   <>
//     <Route path=":shopUsername/signup" element={<Signup />} />
//     <Route path=":shopUsername/login" element={<ClientLogin />} />
//     <Route path=":shopUsername/profile" element={<ProfilePage />} />
//     <Route path=":shopUsername/orders" element={<OrdersPage />} />
//      <Route path=":shopUsername/wishlist" element={<WishListPage />} />
//     <Route path=":shopUsername/category/:categorySlug" element={<CategoryPage />} />
//     <Route
//       path=":shopUsername/category/:categorySlug/:subSlug"
//       element={<SubCategoryPage />}
//     />
//     <Route path=":shopUsername/product/:productSlug" element={<ProductPage />} />
//   </>
// );
// const ShopRoutes = ({ shopUsername, SelectedTemplate, isMainDomain, plan }) => (
//   <Routes>
//     {/* ✅ Main domain → shop under /:shopUsername */}
//     {isMainDomain && (
//       <Route
//         path=":shopUsername/*"
//         element={
//           <ShopWrapper
//             shopUsername={shopUsername}
//             SelectedTemplate={SelectedTemplate}
//             plan={plan}
//           />
//         }
//       >
//         {getShopChildRoutes()}
//       </Route>
//     )}

//     {/* ✅ Custom domain → shop at root "/*" */}
//     {!isMainDomain && (
//       <Route
//         path="/*"
//         element={
//           <ShopWrapper
//             shopUsername={shopUsername}
//             SelectedTemplate={SelectedTemplate}
//             plan={plan}
//           />
//         }
//       >
//         {/* children mounted inside root */}
//         {getCustomChildRoutes()}
//       </Route>
//     )}
//   </Routes>
// );

// export default ShopRoutes;


import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ShopWrapper from "../ShopWrapper.jsx";
import PageLoader from "../PageLoad/PageLoader.jsx";

// Lazy-loaded pages
const Signup = React.lazy(() =>
  import("../Components/Dashboard/Menu_Templates/Design1/ClientAuth/SignUp.jsx")
);
const ClientLogin = React.lazy(() =>
  import("../Components/Dashboard/Menu_Templates/Design1/ClientAuth/Login.jsx")
);
const ProfilePage = React.lazy(() =>
  import("../Components/Dashboard/Menu_Templates/Design1/ClientPages/ProfilePage.jsx")
);
const OrdersPage = React.lazy(() =>
  import("../Components/Dashboard/Menu_Templates/Design1/ClientPages/OrdersPage.jsx")
);
const WishListPage = React.lazy(() =>
  import("../Components/Dashboard/Menu_Templates/Design1/ClientPages/WishListPage.jsx")
);
const CategoryPage = React.lazy(() =>
  import("../Components/Dashboard/Menu_Templates/Design1/CategoryPage/Category.jsx")
);
const SubCategoryPage = React.lazy(() =>
  import("../Components/Dashboard/Menu_Templates/Design1/SubCategory/SubCategory.jsx")
);
const ProductPage = React.lazy(() =>
  import("../Components/Dashboard/Menu_Templates/Design1/ProductPage/ProductPage.jsx")
);

// ✅ Reusable shop child routes
const getChildRoutes = () => (
  <>
    <Route path="signup" element={<Signup />} />
    <Route path="login" element={<ClientLogin />} />
    <Route path="profile" element={<ProfilePage />} />
    <Route path="orders" element={<OrdersPage />} />
    <Route path="wishlist" element={<WishListPage />} />
    <Route path="category/:categorySlug" element={<CategoryPage />} />
    <Route
      path="category/:categorySlug/:subSlug"
      element={<SubCategoryPage />}
    />
    <Route path="product/:productSlug" element={<ProductPage />} />
  </>
);

const ShopRoutes = ({ shopUsername, SelectedTemplate, isMainDomain, plan }) => (
  <Routes>
    {/* ✅ Main domain → /:shopUsername/... */}
    {isMainDomain && (
      <Route
        path=":shopUsername/*"
        element={
          <ShopWrapper
            shopUsername={shopUsername}
            SelectedTemplate={SelectedTemplate}
            plan={plan}
          />
        }
      >
        {getChildRoutes()}
      </Route>
    )}

    {/* ✅ Custom domain → all routes mounted at root */}
    {!isMainDomain && (
      <Route
        path="/*"
        element={
          <ShopWrapper
            shopUsername={shopUsername}
            SelectedTemplate={SelectedTemplate}
            plan={plan}
          />
        }
      >
        {getChildRoutes()}
      </Route>
    )}
  </Routes>
);

export default ShopRoutes;
