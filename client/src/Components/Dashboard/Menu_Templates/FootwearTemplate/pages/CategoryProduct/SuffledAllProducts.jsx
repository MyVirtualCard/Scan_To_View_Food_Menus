import React, { useContext, useEffect, useMemo, useRef, useState } from "react";

import { Link } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";
import ProductCard from "../ProductCardDesign/ProductCard";

/* ---------- Main Component ---------- */

const SuffledAllProducts = ({
  Items = [],
  DynamicStyling,
  Shop,
  Categories,
}) => {
  const navbarStyling =
    DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};

  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  const isMainDomain =
    hostname === "onlineshop4u.in" || hostname === "localhost";

  const productsPath = isMainDomain
    ? `/${Shop?.shopUsername}/products`
    : `/products`;

  const shuffleProducts = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  /* ---------- Filter + Shuffle ---------- */
  const randomProducts = useMemo(() => {
    if (!Items?.length) return [];

    const shuffled = shuffleProducts(Items);

    return shuffled.slice(0, 8); // limit grid size
  }, [Items]);

  if (!randomProducts.length) return null;

  return (
    <section className="px-0 sm:px-0 py-10">
      {/* HEADER */}
      <div className="flex w-full flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Explore More Products
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Handpicked selections across all categories
          </p>
        </div>

        <div className="flex flex-1  justify-end w-full items-end gap-4">
          <Link
            to={productsPath}
            className="flex items-center gap-1 text-sm font-semibold text-violet-600 hover:underline"
          >
            View All
            <IoIosArrowForward />
          </Link>
        </div>
      </div>

      {/* GRID */}
      <div
        className="
        grid
        grid-cols-2
        sm:grid-cols-3
        md:grid-cols-4
        lg:grid-cols-4
        gap-4
      "
      >
        {randomProducts?.map((item) => (
          <ProductCard
            key={item._id}
            item={item}
            navbarStyling={navbarStyling}
            Categories={Categories}
            Shop={Shop}
          />
        ))}
      </div>
    </section>
  );
};

export default SuffledAllProducts;
