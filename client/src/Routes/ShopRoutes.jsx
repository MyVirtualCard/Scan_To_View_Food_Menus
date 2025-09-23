import React from "react";
import { Routes, Route } from "react-router-dom";
import ShopWrapper from "../ShopWrapper.jsx";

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

const ShopRoutes = ({ shopUsername, SelectedTemplate, isMainDomain }) => (
  <Routes>
    <Route path="bill" element={<PrintPage />} />

    <Route
      path="/:shopUsername"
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
      {!isMainDomain && (
        <Route
          path="/"
          element={
            <ShopWrapper
              shopUsername={shopUsername}
              SelectedTemplate={SelectedTemplate}
            />
          }
        >
          <Route path=":id/:productName" element={<SingleProduct />} />
          <Route path="category/:categorySlug" element={<CategoryPage />} />
          <Route
            path="category/:categorySlug/:subSlug"
            element={<SubCategoryPage />}
          />
          <Route path="product/:productSlug" element={<ProductPage />} />
        </Route>
      )}
    </Route>
  </Routes>
);

export default ShopRoutes;
