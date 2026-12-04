import React from "react";
import { useOutletContext } from "react-router-dom";

export const TemplateHome = () => {
  const { template, Shop, Categories, Items } = useOutletContext();

  const HomePage = template?.home;

  if (!HomePage) return null;

  return <HomePage Shop={Shop} Categories={Categories} Items={Items} />;
};

export const TemplateProduct = () => {
  const { template, Shop, Categories, Items } = useOutletContext();

  const ProductPage = template?.allProducts;

  if (!ProductPage) return null;

  return <ProductPage Shop={Shop} Categories={Categories} Items={Items} />;
};
