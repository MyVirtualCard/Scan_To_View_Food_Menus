import React, { useContext, useMemo } from "react";
import { Link, useOutletContext } from "react-router-dom";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { AppContext } from "../../../../../../../Context/Global_Context";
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

export default function AllCategories({ Categories = [], Shop, Items }) {
  let { setPageLoading } = useContext(AppContext);
  let { mobileNavbarStyle } = useOutletContext();
  const validCategories = useMemo(() => {
    if (!Categories?.length || !Items?.length) return [];

    return Categories.filter((cat) => {
      // ✅ Direct products in category
      const hasDirectProducts = Items.some(
        (item) => String(item?.parentCategory) === String(cat._id),
      );

      // ✅ Products inside subcategories
      const hasSubProducts = cat.subCategories?.some((sub) =>
        Items.some((item) => String(item?.subCategory) === String(sub._id)),
      );

      return hasDirectProducts || hasSubProducts;
    });
  }, [Categories, Items]);
  const sorted = useMemo(() => {
    return [...validCategories].sort(
      (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
    );
  }, [validCategories]);
  const getProductCount = (cat) => {
    const uniqueIds = new Set();

    Items.forEach((item) => {
      const isDirect = String(item.parentCategory) === String(cat._id);

      const isSub = cat.subCategories?.some(
        (sub) => String(item.subCategory) === String(sub._id),
      );

      if (isDirect || isSub) {
        uniqueIds.add(String(item._id)); // 🔥 avoid duplicates
      }
    });

    return uniqueIds.size;
  };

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
          {sorted.map((cat) => {
            const count = getProductCount(cat);

            if (!count) return null;

            const validSubs = cat.subCategories?.filter((sub) =>
              Items.some(
                (item) => String(item.subCategory) === String(sub._id),
              ),
            );

            return (
              <Link
                key={cat._id}
                to={`/${Shop?.shopUsername}/category/${cat.slug}?view=collection`}
                onClick={() => {
                  (NProgress.start(), setPageLoading(true));
                }}
                className="group"
              >
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  {/* IMAGE */}
                  <div className="relative h-[140px] bg-gray-50 flex items-center justify-center">
                    {/* COUNT BADGE */}
                    <span className="absolute top-2 right-2 bg-black/70 text-white text-[10px] px-2 py-1 rounded-full z-[50]">
                      {count} items
                    </span>

                    <img
                      src={getImage(cat)}
                      alt={cat.categoryName}
                      className="max-h-full object-contain transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="p-3 space-y-2">
                    {/* TITLE */}
                    <h4 className="text-sm font-semibold text-gray-900 line-clamp-1">
                      {cat.categoryName}
                    </h4>

                    {/* META */}
                    {cat.metaKeywords && (
                      <p className="text-[11px] text-gray-500 line-clamp-1">
                        {getMeta(cat.metaKeywords)}
                      </p>
                    )}

                    {/* 🔥 SUBCATEGORY PREVIEW (KEY UPGRADE) */}
                    {validSubs?.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {validSubs.slice(0, 3).map((sub) => (
                          <span
                            key={sub._id}
                            className="text-[10px] bg-gray-100 px-2 py-[2px] rounded"
                          >
                            {sub.categoryName}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* CTA */}
                    <div
                      className="text-[11px] font-medium pt-2 opacity-80 group-hover:opacity-100"
                      style={{ color: mobileNavbarStyle?.backgroundColor }}
                    >
                      Explore →
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
