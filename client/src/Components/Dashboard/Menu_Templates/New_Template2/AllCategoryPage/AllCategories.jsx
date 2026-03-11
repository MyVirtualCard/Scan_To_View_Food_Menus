

import React, { useMemo } from "react";
import { Link } from "react-router-dom";

const getImage = (cat) =>
  cat?.ImageType === "Upload_Image"
    ? cat?.image?.url
    : cat?.ImageType === "Paste_Image_Address"
    ? cat?.ImageAddress
    : cat?.IconLink || cat?.image || "";

const getMeta = (meta = "") => {
  const [a = "Trending", b = "Popular"] = meta.split(",");
  return `${a.trim()} | ${b.trim()}`;
};

export default function AllCategories({ Categories = [],Shop }) {

  const sorted = useMemo(() => {
    return [...Categories].sort(
      (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
    );
  }, [Categories]);

  if (!sorted.length) return null;

  return (
    <section className="w-full bg-[#f8f9fb] py-1 sm:py-2 px-0 sm:px-2">
      <div className="max-w-9xl mx-auto">

        {/* TITLE */}
        <div className="mb-8 text-left sm:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Explore Categories
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Find products curated for every need
          </p>
        </div>

        {/* GRID */}
        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-5
            xl:grid-cols-5
            gap-4
            sm:gap-6
          "
        >
          {sorted.map((cat) => (
            <Link
              key={cat._id}
              
                to={`/${Shop?.shopUsername}/category/${cat.slug}?view=collection`}
              className="group"
            >
       <div
  className="
    group
    bg-white
    rounded-sm
    border border-gray-300
    flex flex-col
    justify-between
    h-full
    min-h-[200px]
    transition-all duration-300 ease-out
    hover:shadow-lg
    hover:-translate-y-1
  "
>
  {/* IMAGE AREA */}
  <div className="relative w-full h-[150px] bg-gray-50 rounded-t-xl overflow-hidden flex items-center justify-center">

    {/* Product Count Badge */}
    {cat.productCount && (
      <span className="absolute top-2 right-2 bg-black/70 text-white text-[10px] px-2 py-1 rounded-full">
        {cat.productCount} Items
      </span>
    )}

    <img
      src={getImage(cat)}
      alt={cat.categoryName}
      className="
        max-h-[100%]
        object-contain
        transition-transform duration-500
        sm:group-hover:scale-102
      "
      loading="lazy"
    />

    {/* Hover Overlay */}
    <div className="
      absolute inset-0
      bg-black/0
      group-hover:bg-black/5
      transition duration-300
    " />
  </div>

  {/* CONTENT AREA */}
  <div className="flex flex-col flex-grow justify-between p-2 sm:p-4 text-center">

    <div>
      <h4 className="text-md font-semibold text-gray-900 line-clamp-1">
        {cat.categoryName}
      </h4>

      {cat.metaKeywords && (
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
          {getMeta(cat.metaKeywords)}
        </p>
      )}
    </div>

    {/* CTA */}
    <span
      className="
        mt-4
        text-xs
        font-medium
        text-green-700
        sm:opacity-0 opacity-100
        group-hover:opacity-100
        transition duration-300
      "
    >
      View Collection →
    </span>
  </div>
</div>

            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
