import { groceryRoutes } from "../../config/GroceryRoutes.jsx";
import { fashionRoutes } from "../../config/FashionRoutes.jsx";
import { footwearRoutes } from "../../config/FootwearRoutes.jsx";

import { normalizeTemplateId } from "./storeTemplates.js";

// Template route collections
export const templateRoutes = {
  grocery: groceryRoutes,
  fashion: fashionRoutes,
  footwear: footwearRoutes,
};

// Get routes based on backend template ID or slug
export const getTemplateRoutes = (templateValue) => {
  const normalizedId = normalizeTemplateId(templateValue);
  if (!normalizedId) {
    console.error("Invalid template. Cannot resolve routes:", templateValue);

    return [];
  }

  const routes = templateRoutes[normalizedId];

  if (!routes) {
    console.error("Template routes not found:", normalizedId);

    return [];
  }

  console.log("SELECTED TEMPLATE ROUTES:", {
    templateId: templateValue,
    normalizedId,
    routeCount: routes.length,
  });

  return routes;
};
