// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import ShopWrapper from "../ShopWrapper.jsx";

// // ✅ Lazy imports for shop templates/pages
// const Template1 = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/Design1/Design1.jsx")
// );
// const PrintPage = React.lazy(() =>
//   import("../Components/Dashboard/Menu_Templates/Print/PrintPage.jsx")
// );
// const SingleProduct = React.lazy(() =>
//   import(
//     "../Components/Dashboard/Menu_Templates/Template_Containers/SingleProduct.jsx"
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

// const ShopRoutes = ({ shopUsername, SelectedTemplate, isMainDomain }) => (
//   <Routes>
//     <Route path="bill" element={<PrintPage />} />

//     {/* Root path for custom domain */}
//     {!isMainDomain && (
//       <Route
//         path="/"
//         element={
//           <ShopWrapper
//             shopUsername={shopUsername}
//             SelectedTemplate={SelectedTemplate}
//           />
//         }
//       >
//         <Route path=":id/:productName" element={<SingleProduct />} />
//         <Route path="category/:categorySlug" element={<CategoryPage />} />
//         <Route path="category/:categorySlug/:subSlug" element={<SubCategoryPage />} />
//         <Route path="product/:productSlug" element={<ProductPage />} />
//       </Route>
//     )}

//     {/* Path with shopUsername (main domain or multi-shop) */}
//     <Route
//       path="/:shopUsername"
//       element={
//         <ShopWrapper
//           shopUsername={shopUsername}
//           SelectedTemplate={SelectedTemplate}
//         />
//       }
//     >
//       <Route path="signup" element={<Signup />} />
//       <Route path="login" element={<ClientLogin />} />
//       <Route path="profile" element={<ProfilePage />} />
//       <Route path="orders" element={<OrdersPage />} />
//       <Route path=":id/:productName" element={<SingleProduct />} />
//       <Route path="category/:categorySlug" element={<CategoryPage />} />
//       <Route path="category/:categorySlug/:subSlug" element={<SubCategoryPage />} />
//       <Route path="product/:productSlug" element={<ProductPage />} />
//     </Route>
//   </Routes>
// );

// export default ShopRoutes;


import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ShopWrapper from "../ShopWrapper.jsx";
import PageLoader from "../PageLoad/PageLoader.jsx";

// ✅ Lazy imports for shop templates/pages
const Template1 = React.lazy(() =>
  import("../Components/Dashboard/Menu_Templates/Design1/Design1.jsx")
);
const PrintPage = React.lazy(() =>
  import("../Components/Dashboard/Menu_Templates/Print/PrintPage.jsx")
);
const SingleProduct = React.lazy(() =>
  import(
    "../Components/Dashboard/Menu_Templates/Template_Containers/SingleProduct.jsx"
  )
);
const CategoryPage = React.lazy(() =>
  import(
    "../Components/Dashboard/Menu_Templates/Design1/CategoryPage/Category.jsx"
  )
);
const SubCategoryPage = React.lazy(() =>
  import(
    "../Components/Dashboard/Menu_Templates/Design1/SubCategory/SubCategory.jsx"
  )
);
const ProductPage = React.lazy(() =>
  import(
    "../Components/Dashboard/Menu_Templates/Design1/ProductPage/ProductPage.jsx"
  )
);
const Signup = React.lazy(() =>
  import("../Components/Dashboard/Menu_Templates/Design1/ClientAuth/SignUp.jsx")
);
const ClientLogin = React.lazy(() =>
  import("../Components/Dashboard/Menu_Templates/Design1/ClientAuth/Login.jsx")
);
const ProfilePage = React.lazy(() =>
  import(
    "../Components/Dashboard/Menu_Templates/Design1/ClientPages/ProfilePage.jsx"
  )
);
const OrdersPage = React.lazy(() =>
  import(
    "../Components/Dashboard/Menu_Templates/Design1/ClientPages/OrdersPage.jsx"
  )
);

const ShopRoutes = ({ shopUsername, SelectedTemplate, isMainDomain ,plan}) => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Bill Page (global) */}
        <Route path="bill" element={<PrintPage />} />

        {/* If main domain: use /:shopUsername */}
        {isMainDomain ? (
          <Route
            path="/:shopUsername/*"
            element={
              <ShopWrapper
                shopUsername={shopUsername}
                SelectedTemplate={SelectedTemplate}
                plan={plan}
              />
            }
          >
            <Route path="signup" element={<Signup />} />
            <Route path="login" element={<ClientLogin />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path=":id/:productName" element={<SingleProduct />} />
            <Route path="category/:categorySlug" element={<CategoryPage />} />
            <Route
              path="category/:categorySlug/:subSlug"
              element={<SubCategoryPage />}
            />
            <Route path="product/:productSlug" element={<ProductPage />} />
          </Route>
        ) : (
          // Custom domain: render shop at root "/"
          <Route
            path="/*"
            element={
              <ShopWrapper
                shopUsername={shopUsername}
                SelectedTemplate={SelectedTemplate}
              />
            }
          >
            <Route path="signup" element={<Signup />} />
            <Route path="login" element={<ClientLogin />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path=":id/:productName" element={<SingleProduct />} />
            <Route path="category/:categorySlug" element={<CategoryPage />} />
            <Route
              path="category/:categorySlug/:subSlug"
              element={<SubCategoryPage />}
            />
            <Route path="product/:productSlug" element={<ProductPage />} />
          </Route>
        )}
      </Routes>
    </Suspense>
  );
};

export default ShopRoutes;
