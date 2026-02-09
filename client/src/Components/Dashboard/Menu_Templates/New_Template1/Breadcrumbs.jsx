import { Link, useParams, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useMemo } from "react";

const Breadcrumbs = ({ Shop, Categories = [], Items = [] }) => {

  const { categorySlug, subSlug, productSlug } = useParams();
  const location = useLocation();

  const hostname = window.location.hostname
    .replace(/^www\./, "")
    .toLowerCase();

  const isMainDomain =
    hostname === "onlineshop4u.in" || hostname === "localhost";

  const basePath = isMainDomain
    ? `/${Shop?.shopUsername}`
    : "";

  /* ---------- Find Category ---------- */
  const currentCategory = useMemo(() => {
    return Categories.find(c => c.slug === categorySlug);
  }, [Categories, categorySlug]);

  /* ---------- Find SubCategory ---------- */
  const currentSubCategory = useMemo(() => {
    if (!currentCategory?.subCategories) return null;

    return currentCategory.subCategories.find(
      sub => sub.slug === subSlug
    );
  }, [currentCategory, subSlug]);

  /* ---------- Find Product ---------- */
  const currentProduct = useMemo(() => {
    if (!productSlug) return null;

    return Items.find(
      item => item.slug === productSlug
    );
  }, [Items, productSlug]);

  /* ---------- Build Breadcrumb ---------- */
  const crumbs = [
    {
      label: "Home",
      path: `${basePath}/`,
    },
  ];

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

  return (
    <nav className="text-sm text-gray-500 mb-6">

      <div className="flex items-center flex-wrap gap-1">

        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;

          return (
            <div key={index} className="flex items-center gap-1">

              {crumb.path && !isLast ? (
                <Link
                  to={crumb.path}
                  className="hover:text-violet-600 transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gray-900 font-medium truncate max-w-[200px]">
                  {crumb.label}
                </span>
              )}

              {!isLast && (
                <ChevronRight size={14} className="text-gray-400" />
              )}

            </div>
          );
        })}

      </div>

    </nav>
  );
};

export default Breadcrumbs;
