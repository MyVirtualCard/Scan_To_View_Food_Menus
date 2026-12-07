import React from "react";

import Home from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/Home.jsx";

import CategoryProductPage from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/CategoryProduct/CategoryProductPage.jsx";

import ProductPage from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/ProductPage/ProductPage.jsx";

import ViewCartPage from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/ViewCartPage/ViewCartPage.jsx";

import CheckOutPage from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/CheckOutPage/CheckOutPage.jsx";

import WishListPage from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/WishListPage/WishListPage.jsx";

import MyAccountPage from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/MyAccountPage/MyAccountPage.jsx";

import MyProfile from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/MyAccountPage/SubPages/MyProfile.jsx";

import MyOrders from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/MyAccountPage/SubPages/MyOrders.jsx";

import MyWishList from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/MyAccountPage/SubPages/MyWishList.jsx";

import MyAddress from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/MyAccountPage/SubPages/MyAddress.jsx";

import Top_Picks from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/TopPicks/Top_Picks.jsx";

import SearchProducts from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/SearchPage/SearchProducts.jsx";

import SubCategoryProductPage from "../Components/Dashboard/Menu_Templates/New_Template1/Sub_CategoryProduct/SubCategoryProductPage.jsx";

import CheckoutGuard from "../Routes/CheckoutGuard.jsx";

const AllCategoryPage = React.lazy(
  () =>
    import("../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/AllCategoryPage/AllCategoryPage.jsx"),
);

const AllProductsPage = React.lazy(
  () =>
    import("../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/AllProductPage/AllProductPage.jsx"),
);

export const groceryRoutes = [
  {
    index: true,
    element: <Home />,
  },
  {
    path: "search",
    element: <SearchProducts />,
  },
  {
    path: "categories",
    element: <AllCategoryPage />,
  },
  {
    path: "top-picks",
    element: <Top_Picks />,
  },
  {
    path: "/products",
    element: <AllProductsPage />,
  },
  {
    path: "category/:slug",
    element: <CategoryProductPage />,
  },
  {
    path: "category/:parentSlug/:subSlug",
    element: <SubCategoryProductPage />,
  },
  {
    path: "collections/:categorySlug/products/:productSlug",
    element: <ProductPage />,
  },
  {
    path: "view-cart",
    element: <ViewCartPage />,
  },
  {
    path: "checkout",
    element: (
      <CheckoutGuard>
        <CheckOutPage />
      </CheckoutGuard>
    ),
  },
  {
    path: "view-wishlist",
    element: <WishListPage />,
  },
  {
    path: "my-account",
    element: <MyAccountPage />,
    children: [
      {
        path: "profile",
        element: <MyProfile />,
      },
      {
        path: "orders",
        element: <MyOrders />,
      },
      {
        path: "wishlist",
        element: <MyWishList />,
      },
      {
        path: "address",
        element: <MyAddress />,
      },
    ],
  },
];
