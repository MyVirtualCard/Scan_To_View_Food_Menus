import FreshKartLayout from "../Components/Dashboard/Menu_Templates/GroceryTemplate/components/FreshKartLayout.jsx";

import WomenFashionLayout from "../Components/Dashboard/Menu_Templates/WomenFashionTemplate/components/WomenFashionLayout.jsx";
import FootwearLayout from "../Components/Dashboard/Menu_Templates/FootwearTemplate/components/FootwearLayout.jsx";

import GroceryHome from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/Home.jsx";

import WomenFashionHome from "../Components/Dashboard/Menu_Templates/WomenFashionTemplate/pages/Home.jsx";
import FootwearHome from "../Components/Dashboard/Menu_Templates/FootwearTemplate/pages/Home.jsx";
import React from "react";

const AllProductsPage = React.lazy(
  () =>
    import("../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/AllProductPage/AllProductPage.jsx"),
);

export const DEFAULT_TEMPLATE_ID = 1;

export const STORE_TEMPLATES = {
  1: {
    id: 1,
    name: "FreshKart Grocery",
    layout: FreshKartLayout,
    home: GroceryHome,
    allProducts: AllProductsPage,
  },

  2: {
    id: 2,
    name: "Women Fashion",
    layout: WomenFashionLayout,
    home: WomenFashionHome,
  },
  3: {
    id: 3,
    name: "Footwear",
    layout: FootwearLayout,
    home: FootwearHome,
  },
};

export const getStoreTemplate = (templateSelected) => {
  const templateId = Number(templateSelected);

  return STORE_TEMPLATES[templateId] || STORE_TEMPLATES[DEFAULT_TEMPLATE_ID];
};
