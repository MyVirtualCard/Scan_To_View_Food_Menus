import React, { useState } from "react";
import "./AllProducts.scss";
import HomeNavbar from "../HomePage/Navbar/HomeNavbar";
import ProductCard from './ProductCard'
import HomeFooter from "../HomePage/HomeFooter/HomeFooter";
import FilterSidebar from "./FilterSidebar";
const AllProducts = ({ Shop, DynamicStyling, Items,Categories }) => {

  let[Products,setProducts]=useState(Items)
  return (
    <>
      <div className="products_container w-full h-full">
        {/* navbar */}
        <HomeNavbar Shop={Shop} DynamicStyling={DynamicStyling} />
    <div className="grid grid-cols-12 min-h-[100vh]">
  {/* LEFT SIDENAV – SMALL WIDTH */}
  <div className="left_sidenav col-span-2 md:col-span-2 lg:col-span-2 py-0">
    <FilterSidebar Categories={Categories} Shop={Shop} Products={Products} setProducts={setProducts} Items={Items}/>
  </div>

  {/* RIGHT PRODUCTS – TAKE REMAINING SPACE */}
  <div className="right_products col-span-10 md:col-span-10 lg:col-span-10">
    
    {/* TITLE */}
    <div className="title pt-4 pl-4 text-2xl font-semibold">
      <h4>All Products</h4>
    </div>

    {/* PRODUCTS GRID */}
    <div
      className="
        grid 
        grid-cols-2
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        xl:grid-cols-4
        gap-1
        sm:gap-2 
        md:gap-2 
        p-4
      "
    >
      {Products.map((item, idx) => (
        <div key={idx} className="flex justify-center">
          <ProductCard item={item} DynamicStyling={DynamicStyling} />
        </div>
      ))}
    </div>
  </div>
</div>


{/* Footer */}
<HomeFooter Shop={Shop} DynamicStyling={DynamicStyling} Categories={Categories}/>
      </div>
    </>
  );
};

export default AllProducts;
