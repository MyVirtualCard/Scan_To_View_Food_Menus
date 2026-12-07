import FreshKartLayout from "../../Components/Dashboard/Menu_Templates/GroceryTemplate/components/FreshKartLayout.jsx";

import WomenFashionLayout from "../../Components/Dashboard/Menu_Templates/WomenFashionTemplate/components/WomenFashionLayout.jsx";

import FootwearLayout from "../../Components/Dashboard/Menu_Templates/FootwearTemplate/components/FootwearLayout.jsx";

// All available store templates
export const storeTemplates = {
  grocery: {
    id: "grocery",
    templateId: 1,
    name: "Grocery",
    layout: FreshKartLayout,
  },

  fashion: {
    id: "fashion",
    templateId: 2,
    name: "Fashion",
    layout: WomenFashionLayout,
  },

  footwear: {
    id: "footwear",
    templateId: 3,
    name: "Footwear",
    layout: FootwearLayout,
  },
};

// Backend numeric ID mapping
const templateIdMap = {
  1: "grocery",
  2: "fashion",
  3: "footwear",
};

// Normalize template IDs, slugs and names
export const normalizeTemplateId = (value) => {
  if (value === null || value === undefined || String(value).trim() === "") {
    return "grocery";
  }

  const normalizedValue = String(value).trim().toLowerCase();

  // Numeric backend ID
  if (templateIdMap[normalizedValue]) {
    return templateIdMap[normalizedValue];
  }

  // Template slug or name
  const matchedTemplate = Object.values(storeTemplates).find(
    (template) =>
      template.id === normalizedValue ||
      template.name.toLowerCase() === normalizedValue,
  );

  if (matchedTemplate) {
    return matchedTemplate.id;
  }

  console.error("Unknown store template:", value);

  return null;
};

// Return selected template configuration
export const getStoreTemplate = (value) => {
  const normalizedId = normalizeTemplateId(value);

  if (!normalizedId) {
    return null;
  }

  return storeTemplates[normalizedId] || null;
};
