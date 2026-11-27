import FreshKartLayout from "../Components/Dashboard/Menu_Templates/GroceryTemplate/components/FreshKartLayout.jsx";

import WomenFashionLayout from "../Components/Dashboard/Menu_Templates/WomenFashionTemplate/components/WomenFashionLayout.jsx";

import GroceryHome from "../Components/Dashboard/Menu_Templates/GroceryTemplate/pages/Home.jsx";

import WomenFashionHome from "../Components/Dashboard/Menu_Templates/WomenFashionTemplate/pages/Home.jsx";

export const DEFAULT_TEMPLATE_ID = 1;

export const STORE_TEMPLATES = {
  1: {
    id: 1,
    name: "FreshKart Grocery",
    layout: FreshKartLayout,
    home: GroceryHome,
  },

  2: {
    id: 2,
    name: "Women Fashion",
    layout: WomenFashionLayout,
    home: WomenFashionHome,
  },
};

export const getStoreTemplate = (templateSelected) => {
  const templateId = Number(templateSelected);

  return STORE_TEMPLATES[templateId] || STORE_TEMPLATES[DEFAULT_TEMPLATE_ID];
};
