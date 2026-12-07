import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, ShoppingBag } from "lucide-react";

import ProductCard from "../ProductCardDesign/ProductCard";

const FASHION_COLORS = {
  burgundy: "#702F40",
  deepBurgundy: "#542333",
  rose: "#B76E79",
  blush: "#FFF6F5",
  softBlush: "#FFFCFB",
  border: "#F0E3E1",
  title: "#49343A",
  text: "#8A7479",
};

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

  // Main domain and custom domain routing.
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

    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.slice(0, 25);
  }, [Items, currentProductId]);

  if (!randomProducts.length) return null;

  return (
    <section className="relative isolate w-full overflow-hidden px-2 py-4 sm:px-4 sm:py-6 lg:px-6">
      {/* Soft fashion-editorial background accents */}
      <div className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-[#FCEDEF]/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-[#F8E8E8]/60 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1440px]">
        <div className="overflow-hidden rounded-2xl border border-[#F0E3E1] bg-white shadow-[0_12px_40px_rgba(73,52,58,0.055)] sm:rounded-[26px]">
          {/* Header */}
          <div className="relative flex flex-col gap-4 border-b border-[#F0E3E1] bg-gradient-to-r from-white via-[#FFFCFB] to-[#FFF6F5] px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-6 lg:px-8">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#702F40] text-white shadow-[0_7px_18px_rgba(112,47,64,0.20)] sm:h-12 sm:w-12">
                <Sparkles size={21} strokeWidth={1.9} />
              </div>

              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#B76E79]">
                    Curated for you
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#D9B9BE]" />
                  <span className="text-[10px] font-medium text-[#A58B90]">
                    {randomProducts.length} products
                  </span>
                </div>

                <h2 className="font-serif text-xl font-semibold tracking-[-0.025em] text-[#49343A] sm:text-2xl">
                  You May Also Like
                </h2>

                <p className="mt-1 text-xs leading-relaxed text-[#8A7479] sm:text-sm">
                  Discover more pieces selected from this collection.
                </p>
              </div>
            </div>

            <Link
              to={productsPath}
              className="group inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full border border-[#702F40] bg-[#702F40] px-4 py-2.5 text-xs font-bold text-white shadow-[0_5px_14px_rgba(112,47,64,0.13)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#542333] hover:bg-[#542333] hover:shadow-[0_8px_20px_rgba(84,35,51,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] focus-visible:ring-offset-2 sm:px-5 sm:py-3 sm:text-sm"
            >
              <ShoppingBag size={15} />
              <span>Explore Collection</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Product grid */}
          <div className="bg-gradient-to-b from-[#FFFCFB] to-white px-3 py-4 sm:px-5 sm:py-6 lg:px-7">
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
          <div className="flex items-center justify-center border-t border-[#F0E3E1] bg-[#FFFCFB] px-4 py-4 sm:py-5">
            <Link
              to={productsPath}
              className="group inline-flex items-center gap-2 text-xs font-bold text-[#8A7479] transition-colors duration-200 hover:text-[#702F40] sm:text-sm"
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
