import React from "react";
import ProductCard from "./ProductCard";
import { useFashionTheme } from "../../FashionTheme";

const FashionProductCard = ({ item, Shop, Categories = [] }) => {
  const theme = useFashionTheme();
  const product = theme?.product || {};

  const visualTheme = {
    cardBackground: product.cardBackground || theme.surface,
    imageBackground: product.imageBackground,
    border: product.border,
    title: product.title || theme.text,
    muted: product.muted || theme.textMuted,
    price: product.price || theme.primary,
    accent: product.accent || theme.primary,
    accentHover: product.accentHover || theme.primaryHover,
    accentSoft: product.accentSoft || theme.surfaceSoft,
    badgeBackground: product.badgeBackground || theme.badge,
    badgeText: product.badgeText || theme.badgeText,
    stockBackground: product.stockBackground,
    stockText: product.stockText,
    unavailableBackground: product.unavailableBackground,
    unavailableText: product.unavailableText,
    radius: product.radius ?? 18,
    shadow: product.shadow,
    hoverShadow: product.hoverShadow,
  };

  return (
    <ProductCard
      item={item}
      Shop={Shop}
      Categories={Categories}
      visualTheme={visualTheme}
    />
  );
};

export default FashionProductCard;
