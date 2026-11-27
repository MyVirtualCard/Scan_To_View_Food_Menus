import React from "react";
import AllCategories from "./AllCategories";
import { useOutletContext } from "react-router-dom";
import SuffledAllProducts from "./SuffledAllProducts";
import PromoBanners from "../../components/Promos/PromoBanners";

const AllCategory = () => {
  const { Shop, Items, Categories } = useOutletContext();

  return (
    <div className="w-full max-w-8xl  h-full p-2">
      <AllCategories Categories={Categories} Shop={Shop} Items={Items} />

      {/* PROMOTIONAL BANNERS */}
      <section className="w-full py-2 sm:py-4">
        <PromoBanners Shop={Shop} Categories={Categories} />
      </section>

      <SuffledAllProducts Items={Items} Shop={Shop} Categories={Categories} />
    </div>
  );
};

export default AllCategory;
