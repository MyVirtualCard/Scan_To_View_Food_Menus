import { Link, useParams, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useMemo } from "react";
import { motion } from "framer-motion";

const Breadcrumbs = ({ Shop, Categories = [], Items = [] }) => {

  const { categorySlug, subSlug, productSlug } = useParams();
  const location = useLocation();

  const hostname = window.location.hostname
    .replace(/^www\./, "")
    .toLowerCase();

  const isMainDomain =
    hostname === "onlineshop4u.in" || hostname === "localhost";

  const basePath = isMainDomain
    ? `/${Shop?.shopUsername || ""}`
    : "";

  /* ================= CATEGORY ================= */
  const currentCategory = useMemo(() => {
    return Categories.find(c => c.slug === categorySlug);
  }, [Categories, categorySlug]);

  /* ================= SUBCATEGORY ================= */
  const currentSubCategory = useMemo(() => {
    if (!currentCategory?.subCategories) return null;

    return currentCategory.subCategories.find(
      sub => sub.slug === subSlug
    );
  }, [currentCategory, subSlug]);

  /* ================= PRODUCT ================= */
  const currentProduct = useMemo(() => {
    if (!productSlug) return null;

    return Items.find(item => item.slug === productSlug);
  }, [Items, productSlug]);

  /* ================= BUILD CRUMBS ================= */
  const crumbs = [];

  crumbs.push({
    label: "Home",
    path: `${basePath}/`,
  });

  if (currentCategory) {
    crumbs.push({
      label: currentCategory.categoryName,
      path: `${basePath}/category/${currentCategory.slug}`,
    });
  }

  if (currentSubCategory) {
    crumbs.push({
      label: currentSubCategory.categoryName,
      path: `${basePath}/category/${currentCategory.slug}/${currentSubCategory.slug}`,
    });
  }

  if (currentProduct) {
    crumbs.push({
      label: currentProduct.itemName,
      path: null,
    });
  }

  /* ================= RENDER ================= */
  return (
    <nav
      className="w-full border-b border-gray-200 bg-gray-50/60 backdrop-blur-sm"
      aria-label="Breadcrumb"
    >
      <div className="max-w-7xl mx-auto px-4 py-3">

        <div className="flex items-center flex-wrap gap-2 text-sm">

          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-center gap-2"
              >

                {crumb.path && !isLast ? (
                  <Link
                    to={crumb.path}
                    className="text-gray-500 hover:text-black transition-colors duration-200 font-medium"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gray-900 font-semibold truncate max-w-[180px] sm:max-w-none">
                    {crumb.label}
                  </span>
                )}

                {!isLast && (
                  <ChevronRight size={14} className="text-gray-400" />
                )}

              </motion.div>
            );
          })}

        </div>

      </div>
    </nav>
  );
};

export default Breadcrumbs;
