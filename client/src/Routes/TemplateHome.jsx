import React from "react";
import { useOutletContext } from "react-router-dom";

const TemplateHome = () => {
  const { template, Shop, Categories, Items } = useOutletContext();

  const HomePage = template?.home;

  if (!HomePage) return null;

  return <HomePage Shop={Shop} Categories={Categories} Items={Items} />;
};

export default TemplateHome;
