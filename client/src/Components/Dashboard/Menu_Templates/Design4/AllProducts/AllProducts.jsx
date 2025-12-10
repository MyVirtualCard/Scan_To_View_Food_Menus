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
      <div className="products_container w-full h-full relative">
        {/* navbar */}
        <HomeNavbar Shop={Shop} DynamicStyling={DynamicStyling} />
<div className="grid grid-cols-12 min-h-screen relative">
  {/* LEFT SIDENAV */}
  <div className="col-span-2 md:col-span-2 lg:col-span-2 relative">
    <div className="sticky top-20 h-[calc(120vh-2.5rem)] overflow-y-auto">
      <FilterSidebar
        Categories={Categories}
        Shop={Shop}
        Products={Products}
        setProducts={setProducts}
        Items={Items}
      />
    </div>
  </div>

  {/* RIGHT PRODUCTS */}
  <div className="col-span-10 md:col-span-10 lg:col-span-10">
    {/* TITLE */}
    <div className="pt-4 pl-4 text-2xl font-semibold">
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
