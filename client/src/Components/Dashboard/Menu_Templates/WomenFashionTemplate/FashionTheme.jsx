// import React, { createContext, useContext, useEffect, useMemo } from "react";

// export const FASHION_THEME = {
//   primary: "#B84C68",
//   primaryHover: "#963B55",
//   pageBackground: "#FFF5F7",
//   surface: "#FFFFFF",
//   surfaceSoft: "#FCE7EC",
//   text: "#272126",
//   textMuted: "#8A6D78",
//   textSoft: "#A58B94",
//   border: "#F2DCE3",
//   badge: "#C93652",
//   badgeText: "#FFFFFF",
//   activeBackground: "#FCE7EC",
//   activeIndicator: "#B84C68",
//   navbarShadow: "0 -8px 30px rgba(91, 36, 55, 0.12)",
//   navbarBlur: "blur(18px)",

//   product: {
//     cardBackground: "#FFFFFF",
//     imageBackground: "#F8F1F3",
//     border: "#EADDE2",
//     title: "#292431",
//     muted: "#817680",
//     price: "#B94B70",
//     accent: "#B94B70",
//     accentSoft: "#F9EAF0",
//     badgeBackground: "#B94B70",
//     badgeText: "#FFFFFF",
//     stockBackground: "#F2F5F0",
//     stockText: "#62745E",
//     radius: 16,
//   },
// };

// const FashionThemeContext = createContext(FASHION_THEME);

// const EMPTY_THEME_OVERRIDES = Object.freeze({});

// const cssVariableMap = {
//   primary: "--fashion-primary",
//   primaryHover: "--fashion-primary-hover",
//   pageBackground: "--fashion-page-bg",
//   surface: "--fashion-surface",
//   surfaceSoft: "--fashion-surface-soft",
//   text: "--fashion-text",
//   textMuted: "--fashion-text-muted",
//   textSoft: "--fashion-text-soft",
//   border: "--fashion-border",
//   badge: "--fashion-badge",
//   badgeText: "--fashion-badge-text",
//   activeBackground: "--fashion-active-bg",
//   activeIndicator: "--fashion-active-indicator",
//   navbarShadow: "--fashion-navbar-shadow",
//   navbarBlur: "--fashion-navbar-blur",
// };

// export const FashionThemeProvider = ({
//   children,
//   themeOverrides = EMPTY_THEME_OVERRIDES,
// }) => {
//   const theme = useMemo(
//     () => ({
//       ...FASHION_THEME,
//       ...themeOverrides,
//     }),
//     [themeOverrides],
//   );

//   useEffect(() => {
//     const root = document.documentElement;
//     const previousValues = {};

//     const previousStoreTheme = root.dataset.storeTheme;

//     Object.entries(cssVariableMap).forEach(([themeKey, cssName]) => {
//       previousValues[cssName] = root.style.getPropertyValue(cssName);

//       const value = theme[themeKey];

//       if (value != null) {
//         root.style.setProperty(cssName, value);
//       }
//     });

//     root.dataset.storeTheme = "women-fashion";

//     return () => {
//       Object.entries(cssVariableMap).forEach(([themeKey, cssName]) => {
//         const previous = previousValues[cssName];

//         if (previous) {
//           root.style.setProperty(cssName, previous);
//         } else {
//           root.style.removeProperty(cssName);
//         }
//       });

//       if (previousStoreTheme) {
//         root.dataset.storeTheme = previousStoreTheme;
//       } else {
//         delete root.dataset.storeTheme;
//       }
//     };
//   }, [theme]);

//   return (
//     <FashionThemeContext.Provider value={theme}>
//       {children}
//     </FashionThemeContext.Provider>
//   );
// };

// export const useFashionTheme = () => useContext(FashionThemeContext);

// export default FashionThemeProvider;

import React, { createContext, useContext, useEffect, useMemo } from "react";

export const FASHION_THEME = {
  name: "women-fashion",

  // Brand palette
  primary: "#B84C68",
  primaryHover: "#963B55",
  primarySoft: "#FCE7EC",

  // Page and surfaces
  pageBackground: "#FFF7F8",
  surface: "#FFFFFF",
  surfaceSoft: "#FCECEF",
  surfaceMuted: "#F8F0F3",

  // Typography
  text: "#272126",
  textMuted: "#806B74",
  textSoft: "#A58B94",

  // Borders and status
  border: "#EEDDE3",
  badge: "#C93652",
  badgeText: "#FFFFFF",

  success: "#557B61",
  successSoft: "#EDF5EF",
  warning: "#A66A32",
  warningSoft: "#FFF4E7",
  danger: "#C93652",
  dangerSoft: "#FDECEF",

  // Interactive states
  activeBackground: "#FCE7EC",
  activeIndicator: "#B84C68",

  // Navigation
  navbarBackground: "rgba(255, 255, 255, 0.92)",
  navbarShadow: "0 -8px 30px rgba(91, 36, 55, 0.10)",
  navbarBlur: "blur(18px)",

  // Shared design tokens
  radius: {
    sm: 8,
    md: 12,
    lg: 18,
    xl: 24,
    pill: 999,
  },

  shadow: {
    card: "0 4px 18px rgba(91, 36, 55, 0.05)",
    cardHover: "0 14px 35px rgba(91, 36, 55, 0.12)",
    floating: "0 18px 55px rgba(91, 36, 55, 0.18)",
  },

  // Product card theme
  product: {
    cardBackground: "#FFFFFF",
    imageBackground: "#F8F1F3",
    border: "#EADDE2",

    title: "#292431",
    muted: "#817680",
    price: "#B94B70",

    accent: "#B94B70",
    accentHover: "#963B55",
    accentSoft: "#F9EAF0",

    badgeBackground: "#B94B70",
    badgeText: "#FFFFFF",

    stockBackground: "#F2F5F0",
    stockText: "#62745E",

    unavailableBackground: "#F1ECEF",
    unavailableText: "#8A7F85",

    radius: 18,
    imageRadius: 14,

    shadow: "0 3px 14px rgba(91, 36, 55, 0.05)",
    hoverShadow: "0 12px 28px rgba(91, 36, 55, 0.11)",
  },
};

const FashionThemeContext = createContext(FASHION_THEME);

const EMPTY_THEME_OVERRIDES = Object.freeze({});

const cssVariableMap = {
  primary: "--fashion-primary",
  primaryHover: "--fashion-primary-hover",
  primarySoft: "--fashion-primary-soft",

  pageBackground: "--fashion-page-bg",
  surface: "--fashion-surface",
  surfaceSoft: "--fashion-surface-soft",
  surfaceMuted: "--fashion-surface-muted",

  text: "--fashion-text",
  textMuted: "--fashion-text-muted",
  textSoft: "--fashion-text-soft",

  border: "--fashion-border",
  badge: "--fashion-badge",
  badgeText: "--fashion-badge-text",

  success: "--fashion-success",
  successSoft: "--fashion-success-soft",
  danger: "--fashion-danger",
  dangerSoft: "--fashion-danger-soft",

  activeBackground: "--fashion-active-bg",
  activeIndicator: "--fashion-active-indicator",

  navbarBackground: "--fashion-navbar-bg",
  navbarShadow: "--fashion-navbar-shadow",
  navbarBlur: "--fashion-navbar-blur",

  "product.cardBackground": "--fashion-product-card-bg",
  "product.imageBackground": "--fashion-product-image-bg",
  "product.border": "--fashion-product-border",

  "product.title": "--fashion-product-title",
  "product.muted": "--fashion-product-muted",
  "product.price": "--fashion-product-price",

  "product.accent": "--fashion-product-accent",
  "product.accentHover": "--fashion-product-accent-hover",
  "product.accentSoft": "--fashion-product-accent-soft",

  "product.badgeBackground": "--fashion-product-badge-bg",
  "product.badgeText": "--fashion-product-badge-text",

  "product.stockBackground": "--fashion-product-stock-bg",
  "product.stockText": "--fashion-product-stock-text",

  "product.unavailableBackground": "--fashion-product-unavailable-bg",
  "product.unavailableText": "--fashion-product-unavailable-text",
};

const getNestedValue = (object, path) => {
  return path.split(".").reduce((value, key) => value?.[key], object);
};

const setNestedValue = (object, path, value) => {
  const keys = path.split(".");
  const lastKey = keys.pop();

  const target = keys.reduce((current, key) => {
    if (!current[key]) current[key] = {};
    return current[key];
  }, object);

  target[lastKey] = value;
};

const buildTheme = (overrides = {}) => {
  return {
    ...FASHION_THEME,
    ...overrides,

    // Nested objects must be merged separately.
    radius: {
      ...FASHION_THEME.radius,
      ...(overrides.radius || {}),
    },

    shadow: {
      ...FASHION_THEME.shadow,
      ...(overrides.shadow || {}),
    },

    product: {
      ...FASHION_THEME.product,
      ...(overrides.product || {}),
    },
  };
};

export const FashionThemeProvider = ({
  children,
  themeOverrides = EMPTY_THEME_OVERRIDES,
}) => {
  const theme = useMemo(() => buildTheme(themeOverrides), [themeOverrides]);

  useEffect(() => {
    if (typeof document === "undefined") return;

    const root = document.documentElement;
    const previousValues = {};

    const previousStoreTheme = root.dataset.storeTheme;

    Object.entries(cssVariableMap).forEach(([themeKey, cssName]) => {
      previousValues[cssName] = root.style.getPropertyValue(cssName);

      const value = getNestedValue(theme, themeKey);

      if (value !== undefined && value !== null) {
        root.style.setProperty(cssName, String(value));
      }
    });

    root.dataset.storeTheme = theme.name || "women-fashion";

    return () => {
      Object.entries(cssVariableMap).forEach(([, cssName]) => {
        const previousValue = previousValues[cssName];

        if (previousValue) {
          root.style.setProperty(cssName, previousValue);
        } else {
          root.style.removeProperty(cssName);
        }
      });

      if (previousStoreTheme) {
        root.dataset.storeTheme = previousStoreTheme;
      } else {
        delete root.dataset.storeTheme;
      }
    };
  }, [theme]);

  return (
    <FashionThemeContext.Provider value={theme}>
      {children}
    </FashionThemeContext.Provider>
  );
};

export const useFashionTheme = () => useContext(FashionThemeContext);

export default FashionThemeProvider;
