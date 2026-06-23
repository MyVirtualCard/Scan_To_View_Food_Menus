import React, { useMemo } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import ProductDetails from "./ProductDetails";
import CategoryAllProducts from "./CategoryAllProducts";
import { ArrowRightIcon, Home, MoveRight } from "lucide-react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const ProductPage = () => {
  let navigate=useNavigate()
  const { Shop, Items, Categories,setCartOpen } = useOutletContext();

  const { categorySlug, productSlug } = useParams();

  // 🔥 Find product instantly
  const product = useMemo(() => {
    return Items?.find((item) => item.slug === productSlug);
  }, [Items, productSlug]);

const relatedProducts = useMemo(() => {
  if (!product) return [];

  let related = [];

  // 1️⃣ Match by productType first
  if (product.productType) {
    related = Items.filter(
      (item) =>
        item.productType === product.productType &&
        item.slug !== product.slug
    );
  }

  // 2️⃣ If less than 6 → fallback to parentCategory
  if (related.length < 6) {
    const parentMatches = Items.filter(
      (item) =>
        item.parentCategory?.toString() ===
          product.parentCategory?.toString() &&
        item.slug !== product.slug
    );

    related = [...new Map(
      [...related, ...parentMatches].map(item => [item._id, item])
    ).values()];
  }

  return related.slice(0, 20);

}, [Items, product]);

const categoryProducts = Items.filter(
  (item) =>
    item.parentCategory?.toString() ===
    product.parentCategory?.toString()
);

const currentIndex = categoryProducts.findIndex(
  (item) => item._id === product._id
);

const totalProducts = categoryProducts.length;

const prevProduct =
  currentIndex > 0 ? categoryProducts[currentIndex - 1] : null;

const nextProduct =
  currentIndex < totalProducts - 1
    ? categoryProducts[currentIndex + 1]
    : null;

   const hostname = window.location.hostname
  .replace(/^www\./, "")
  .toLowerCase();
 
const isMainDomain = hostname === "onlineshop4u.in" || hostname === "localhost";
const productsPath = isMainDomain
  ? `/${Shop?.shopUsername}`
  : `/`;
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold">Product Not Found</h2>
      </div>
    );
  }

  return (
  <div className="relative pt-[10vh] sm:pt-[0vh]">
{/* ================= PRODUCT TOP NAVIGATION ================= */}
<div className="w-full mb-0 sm:mb-0 sm:border-b sm:border-gray-200 sm:pb-4 sm:px-5 sm:pt-2  sm:h-[7vh] sticky top-[10vh] z-10 py-2 sm:py-3 bg-white px-2">

  <div className="flex flex-col place-items-start sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:gap-2 ">

    {/* ================= BREADCRUMB ================= */}
    <nav className="text-[0.7rem] sm:text-sm text-gray-500 flex  items-center gap-1 sm:w-[80%] w-full">

      <button
        onClick={() => navigate(productsPath)}
        className="text-gray-800 hover:text-gray-700 transition flex place-items-center justify-start gap-1"
      >
        <Home size={window.innerWidth>776 ? 15: 12}/>
        Home
      </button>

      <span className="text-gray-400"><FaArrowRight/></span>
      <button
        onClick={() =>
          navigate(
            isMainDomain
              ? `/${Shop?.shopUsername}/category/${categorySlug}`
              : `/category/${categorySlug}`
          )
        }
        className="text-gray-800 hover:text-gray-700 transition capitalize"
      >
        
               {categorySlug?.length>15 ? categorySlug?.slice(0,15):categorySlug }
      </button>

      <span className="text-gray-400"><FaArrowRight/></span>

      <span className="text-gray-700  truncate max-w-[180px] sm:max-w-none line-clamp-1">
        {product?.itemName?.length>30 ? product?.itemName?.slice(0,30)+'...' :product?.itemName }
      </span>

    </nav>

    {/* ================= PREV / NEXT ================= */}
    <div className="flex sm:items-center justify-end w-full place-items-center gap-6 text-sm pr-2">

      {/* PREVIOUS */}
      {prevProduct ? (
        <button
          onClick={() =>
            navigate(
              isMainDomain
                ? `/${Shop?.shopUsername}/collections/${categorySlug}/products/${prevProduct.slug}`
                : `/collections/${categorySlug}/products/${prevProduct.slug}`
            )
          }
          className="flex items-center gap-1 text-gray-600 hover:text-black transition"
        >
          <span className="text-lg">←</span>
          <span className="hidden sm:inline">Previous</span>
        </button>
      ) : (
        <span className="flex items-center gap-1 text-gray-300 cursor-not-allowed">
          <span className="text-lg">←</span>
          <span className="hidden sm:inline">Previous</span>
        </span>
      )}

      {/* POSITION */}
      <span className="text-gray-400 text-xs sm:text-sm">
        {currentIndex + 1} of {totalProducts}
      </span>

      {/* NEXT */}
      {nextProduct ? (
        <button
          onClick={() =>
            navigate(
              isMainDomain
                ? `/${Shop?.shopUsername}/collections/${categorySlug}/products/${nextProduct.slug}`
                : `/collections/${categorySlug}/products/${nextProduct.slug}`
            )
          }
          className="flex items-center gap-1 text-gray-600 hover:text-black transition"
        >
          <span className="hidden sm:inline">Next</span>
          <span className="text-lg">→</span>
        </button>
      ) : (
        <span className="flex items-center gap-1 text-gray-300 cursor-not-allowed">
          <span className="hidden sm:inline">Next</span>
          <span className="text-lg">→</span>
        </span>
      )}

    </div>
  </div>
</div>


  <ProductDetails product={product} Shop={Shop} setCartOpen={setCartOpen}/>
  <CategoryAllProducts Items={relatedProducts} Shop={Shop} Categories={Categories} categorySlug={categorySlug}/>
  </div>
  );
};

export default ProductPage;
