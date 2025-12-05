import React from "react";
import "./AllProducts.scss";
import HomeNavbar from "../HomePage/Navbar/HomeNavbar";
import { ProductCard } from "./ProductCard";
const AllProducts = ({ Shop, DynamicStyling, Items }) => {
  return (
    <>
      <div className="products_container w-full h-full">
        {/* navbar */}
        <HomeNavbar Shop={Shop} DynamicStyling={DynamicStyling} />
        {/* AllProducts */}

      <div className="
  grid 
  grid-cols-2
  sm:grid-cols-2 
  md:grid-cols-3 
  lg:grid-cols-4 
  xl:grid-cols-5 
  gap-3 
  sm:gap-4 
  md:gap-5 
  p-4
">
  {Items.map((item, idx) => (
    <div key={idx} className="flex justify-center">
      <ProductCard item={item} DynamicStyling={DynamicStyling} />
    </div>
  ))}
</div>

      </div>
    </>
  );
};

export default AllProducts;
