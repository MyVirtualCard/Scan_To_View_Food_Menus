import React, { createContext, useContext, useEffect, useMemo } from "react";

export const FOOTWEAR_THEME = {
  name: "footwear",

  primary: "#5B0A8B",
  primaryHover: "#430568",
  primarySoft: "#F0E7FA",

  pageBackground: "#FAF8FF",
  surface: "#FFFFFF",
  surfaceSoft: "#F5F0FC",
  surfaceMuted: "#EEE9F6",

  text: "#21182B",
  textMuted: "#756B80",
  textSoft: "#A39AAE",

  border: "#E7DDF0",
  badge: "#5B0A8B",
  badgeText: "#FFFFFF",

  success: "#39805A",
  successSoft: "#EAF5EE",
  warning: "#B77928",
  warningSoft: "#FFF5E5",
  danger: "#D13D54",
  dangerSoft: "#FDECEF",

  activeBackground: "#F0E7FA",
  activeIndicator: "#5B0A8B",

  navbarBackground: "rgba(255,255,255,0.94)",
  navbarShadow: "0 -8px 30px rgba(75,25,110,0.10)",
  navbarBlur: "blur(18px)",

  radius: {
    sm: 8,
    md: 12,
    lg: 18,
    xl: 24,
    pill: 999,
  },

  shadow: {
    card: "0 4px 18px rgba(75,25,110,0.05)",
    cardHover: "0 14px 35px rgba(75,25,110,0.12)",
    floating: "0 18px 55px rgba(75,25,110,0.18)",
  },

  product: {
    cardBackground: "#FFFFFF",
    imageBackground: "#F5F1FA",
    border: "#E8E0EF",
    title: "#21182B",
    muted: "#81778A",
    price: "#5B0A8B",
    accent: "#5B0A8B",
    accentHover: "#430568",
    accentSoft: "#F0E7FA",
    badgeBackground: "#5B0A8B",
    badgeText: "#FFFFFF",
    stockBackground: "#EAF5EE",
    stockText: "#39805A",
    unavailableBackground: "#F0EDF2",
    unavailableText: "#918996",
    radius: 18,
    imageRadius: 14,
    shadow: "0 3px 14px rgba(75,25,110,0.05)",
    hoverShadow: "0 12px 28px rgba(75,25,110,0.11)",
  },
};

const FootwearThemeContext = createContext(FOOTWEAR_THEME);

const EMPTY_OVERRIDES = Object.freeze({});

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
  warning: "--fashion-warning",
  warningSoft: "--fashion-warning-soft",
  danger: "--fashion-danger",
  dangerSoft: "--fashion-danger-soft",

  activeBackground: "--fashion-active-bg",
  activeIndicator: "--fashion-active-indicator",

  navbarBackground: "--fashion-navbar-bg",
  navbarShadow: "--fashion-navbar-shadow",
  navbarBlur: "--fashion-navbar-blur",

  "radius.sm": "--fashion-radius-sm",
  "radius.md": "--fashion-radius-md",
  "radius.lg": "--fashion-radius-lg",
  "radius.xl": "--fashion-radius-xl",
  "radius.pill": "--fashion-radius-pill",

  "shadow.card": "--fashion-shadow-card",
  "shadow.cardHover": "--fashion-shadow-card-hover",
  "shadow.floating": "--fashion-shadow-floating",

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
  "product.radius": "--fashion-product-radius",
  "product.imageRadius": "--fashion-product-image-radius",
  "product.shadow": "--fashion-product-shadow",
  "product.hoverShadow": "--fashion-product-hover-shadow",
};

const getNestedValue = (object, path) =>
  path.split(".").reduce((value, key) => value?.[key], object);

const buildTheme = (overrides = {}) => ({
  ...FOOTWEAR_THEME,
  ...overrides,

  radius: {
    ...FOOTWEAR_THEME.radius,
    ...(overrides.radius || {}),
  },

  shadow: {
    ...FOOTWEAR_THEME.shadow,
    ...(overrides.shadow || {}),
  },

  product: {
    ...FOOTWEAR_THEME.product,
    ...(overrides.product || {}),
  },
});

export const ThemeProvider = ({
  children,
  themeOverrides = EMPTY_OVERRIDES,
}) => {
  const theme = useMemo(() => buildTheme(themeOverrides), [themeOverrides]);

  useEffect(() => {
    if (typeof document === "undefined") return;

    const root = document.documentElement;
    const previousValues = {};
    const previousStoreTheme = root.dataset.storeTheme;

    Object.entries(cssVariableMap).forEach(([key, cssName]) => {
      previousValues[cssName] = root.style.getPropertyValue(cssName);

      const value = getNestedValue(theme, key);

      if (value !== undefined && value !== null) {
        root.style.setProperty(cssName, String(value));
      }
    });

    root.dataset.storeTheme = theme.name || "footwear";

    return () => {
      Object.entries(previousValues).forEach(([cssName, value]) => {
        if (value) {
          root.style.setProperty(cssName, value);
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
    <FootwearThemeContext.Provider value={theme}>
      {children}
    </FootwearThemeContext.Provider>
  );
};

export const useTheme = () => useContext(FootwearThemeContext);

export default ThemeProvider;
