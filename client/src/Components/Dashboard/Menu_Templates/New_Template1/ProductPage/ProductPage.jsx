import React, { useMemo } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import ProductDetails from "./ProductDetails";
import CategoryAllProducts from "./CategoryAllProducts";
import { ArrowRightIcon, Home, MoveRight } from "lucide-react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import {
    ChevronRight,
  ChevronLeft,
} from "lucide-react";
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
<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-gray-100 pb-4 mb-4 px-2 py-2">
  
  {/* Breadcrumb */}
  <nav
    aria-label="Breadcrumb"
    className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 overflow-hidden"
  >
    <button
      onClick={() => navigate(productsPath)}
      className="flex items-center gap-1 hover:text-green-700 transition shrink-0"
    >
      <Home size={14} />
      <span>Home</span>
    </button>

    <ChevronRight size={14} className="text-gray-400 shrink-0" />

    <button
      onClick={() =>
        navigate(
          isMainDomain
            ? `/${Shop?.shopUsername}/category/${categorySlug}`
            : `/category/${categorySlug}`
        )
      }
      className="capitalize hover:text-green-700 transition truncate max-w-[100px] sm:max-w-[150px]"
    >
      {categorySlug}
    </button>

    <ChevronRight size={14} className="text-gray-400 shrink-0" />

    <span className="font-medium text-gray-800 truncate max-w-[150px] sm:max-w-[250px]">
      {product?.itemName}
    </span>
  </nav>

  {/* Product Navigation */}
  <div className="flex items-center justify-between sm:justify-end gap-3">
    
    {prevProduct ? (
      <button
        onClick={() =>
          navigate(
            isMainDomain
              ? `/${Shop?.shopUsername}/collections/${categorySlug}/products/${prevProduct.slug}`
              : `/collections/${categorySlug}/products/${prevProduct.slug}`
          )
        }
        className="
          flex items-center gap-1
          px-3 py-1.5
          rounded-full
          border border-gray-200
          hover:border-green-700
          hover:text-green-700
          transition
        "
      >
        <ChevronLeft size={16} />
        <span className="hidden sm:block">Previous</span>
      </button>
    ) : (
      <div className="px-3 py-1.5 rounded-full border border-gray-100 text-gray-300">
        <ChevronLeft size={16} />
      </div>
    )}

    {/* Position */}
    <div className="px-3 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-700">
      {currentIndex + 1} / {totalProducts}
    </div>

    {nextProduct ? (
      <button
        onClick={() =>
          navigate(
            isMainDomain
              ? `/${Shop?.shopUsername}/collections/${categorySlug}/products/${nextProduct.slug}`
              : `/collections/${categorySlug}/products/${nextProduct.slug}`
          )
        }
        className="
          flex items-center gap-1
          px-3 py-1.5
          rounded-full
          border border-gray-200
          hover:border-green-700
          hover:text-green-700
          transition
        "
      >
        <span className="hidden sm:block">Next</span>
        <ChevronRight size={16} />
      </button>
    ) : (
      <div className="px-3 py-1.5 rounded-full border border-gray-100 text-gray-300">
        <ChevronRight size={16} />
      </div>
    )}
  </div>
</div>


  <ProductDetails product={product} Shop={Shop} setCartOpen={setCartOpen}/>
  <CategoryAllProducts Items={relatedProducts} Shop={Shop} Categories={Categories} categorySlug={categorySlug}/>
  </div>
  );
};

export default ProductPage;
