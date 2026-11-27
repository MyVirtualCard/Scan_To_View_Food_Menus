import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, ShoppingBag } from "lucide-react";

import ProductCard from "../ProductCardDesign/ProductCard";

const CategoryAllProducts = ({
  Items = [],
  DynamicStyling,
  Shop,
  Categories,
  categorySlug,
  currentProductId,
}) => {
  const [openVariantId, setOpenVariantId] = useState(null);

  const navbarStyling =
    DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};

  // Main domain and custom domain routing
  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname.replace(/^www\./, "").toLowerCase()
      : "";

  const isMainDomain =
    hostname === "onlineshop4u.in" || hostname === "localhost";

  const productsPath = isMainDomain
    ? `/${Shop?.shopUsername || ""}/category/${categorySlug || ""}?view=collection`
    : "/products";

  // Shuffle once when the product collection changes.
  const randomProducts = useMemo(() => {
    if (!Array.isArray(Items) || Items.length === 0) return [];

    const availableProducts = Items.filter(
      (item) =>
        item?._id && item._id !== currentProductId && item.showItem !== false,
    );

    const shuffled = [...availableProducts];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.slice(0, 10);
  }, [Items, currentProductId]);

  if (!randomProducts.length) return null;

  const accentColor =
    navbarStyling?.primary || navbarStyling?.primaryColor || "#16a34a";

  return (
    <section className="relative w-full overflow-hidden px-2 py-2 sm:px-2 sm:py-2 lg:px-2">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-emerald-100/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-blue-100/30 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Main section container */}
        <div className="overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm sm:rounded-md">
          {/* Header */}
          <div className="relative flex flex-col gap-4 border-b border-gray-100 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-6 lg:px-8">
            <div className="flex min-w-0 items-start gap-3">
              {/* Icon */}
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm sm:h-12 sm:w-12"
                style={{ backgroundColor: accentColor }}
              >
                <Sparkles size={21} strokeWidth={2} />
              </div>

              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
                    Just for you
                  </span>

                  <span className="h-1 w-1 rounded-full bg-gray-300" />

                  <span className="text-[10px] font-medium text-gray-400">
                    {randomProducts.length} products
                  </span>
                </div>

                <h2 className="text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl">
                  You May Also Like
                </h2>

                <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
                  Discover more products selected from this collection.
                </p>
              </div>
            </div>

            {/* View all */}
            <Link
              to={productsPath}
              className="group inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-bold text-gray-800 transition-all duration-300 hover:border-gray-900 hover:bg-gray-900 hover:text-white sm:px-5 sm:py-3 sm:text-sm"
            >
              <ShoppingBag size={15} />

              <span>Explore Collection</span>

              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Product area */}
          <div className="bg-gradient-to-b from-gray-50/70 to-white px-3 py-4 sm:px-5 sm:py-6 lg:px-7">
            {/* Product grid */}
            <div
              className="
                grid grid-cols-2
                gap-x-2.5 gap-y-4
                sm:grid-cols-3 sm:gap-x-4 sm:gap-y-5
                lg:grid-cols-5
                2xl:grid-cols-5
              "
            >
              {randomProducts.map((item) => (
                <div key={item._id} className="group min-w-0">
                  <div className="h-full transition-transform duration-300 ease-out sm:group-hover:-translate-y-1">
                    <ProductCard
                      item={item}
                      navbarStyling={navbarStyling}
                      Categories={Categories}
                      openVariantId={openVariantId}
                      setOpenVariantId={setOpenVariantId}
                      Shop={Shop}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom collection link */}
          <div className="flex items-center justify-center border-t border-gray-100 px-4 py-4 sm:py-5">
            <Link
              to={productsPath}
              className="group inline-flex items-center gap-2 text-xs font-bold text-gray-600 transition-colors hover:text-emerald-700 sm:text-sm"
            >
              Discover the complete collection
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryAllProducts;
