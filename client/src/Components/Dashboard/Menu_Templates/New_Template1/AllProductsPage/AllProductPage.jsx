import React, { useMemo, useState } from "react";
import AllProducts from "./AllProducts";
import { useOutletContext } from "react-router-dom";
import { ProductFilterSidebar } from "./ProductFilterSidebar";

const AllProductPage = () => {
  const { Shop, Items, Categories } = useOutletContext();
const [filters, setFilters] = useState({
  category: "",
  minPrice: "",
  maxPrice: "",
  rating: "",
  discount: "",
    productType: null, // 🔥 NEW
});
// const extractVariantData = (item) => {
//   const prices = [];
//   const discounts = [];

//   const pushData = (price, offer, discount, stock = 1) => {
//     if (stock > 0) {
//       const finalPrice = offer ?? price;
//       if (finalPrice) prices.push(finalPrice);

//       if (discount) discounts.push(discount);
//       else if (price && offer && offer < price) {
//         const calc = Math.round(((price - offer) / price) * 100);
//         discounts.push(calc);
//       }
//     }
//   };

//   // Simple product
//   if (item.price || item.offerPrice) {
//     pushData(item.price, item.offerPrice, item.discount, item.stock ?? 1);
//   }

//   // Clothing
//   item.sizes?.forEach((s) =>
//     pushData(s.price, s.offerPrice, s.discount, s.stock)
//   );

//   // Grocery
//   item.variants?.forEach((v) =>
//     pushData(v.price, v.offerPrice, v.discount, v.stock)
//   );

//   // Footwear
//   item.footwearVariants?.forEach((size) =>
//     size.colors?.forEach((c) =>
//       pushData(c.price, c.offerPrice, c.discount, c.stock)
//     )
//   );

//   return {
//     minPrice: prices.length ? Math.min(...prices) : 0,
//     maxPrice: prices.length ? Math.max(...prices) : 0,
//     maxDiscount: discounts.length ? Math.max(...discounts) : 0,
//   };
// };

// const filteredProducts = useMemo(() => {
//   if (!Items?.length) return [];

//   return Items.filter((item) => {
//     const { minPrice, maxDiscount } = extractVariantData(item);
//     const rating = item?.ratings?.average || 0;

//     // CATEGORY
//     if (filters.category && item.parentCategory !== filters.category) {
//       return false;
//     }

//     // PRICE
//     if (filters.minPrice && minPrice < filters.minPrice) {
//       return false;
//     }

//     if (filters.maxPrice && minPrice > filters.maxPrice) {
//       return false;
//     }

//     // RATING
//     if (filters.rating && rating < filters.rating) {
//       return false;
//     }

//     // DISCOUNT
//     if (filters.discount && maxDiscount < filters.discount) {
//       return false;
//     }

//     return true;
//   });
// }, [Items, filters]);
const extractVariantData = (item) => {
  const prices = [];
  const discounts = [];

  const pushData = (price, offer, discount, stock = 1) => {
    if (!stock || stock <= 0) return;

    const finalPrice = offer ?? price;
    if (typeof finalPrice === "number" && finalPrice > 0) {
      prices.push(finalPrice);
    }

    // Priority → explicit discount
    if (typeof discount === "number" && discount > 0) {
      discounts.push(discount);
    }
    // Calculate if missing
    else if (
      typeof price === "number" &&
      typeof offer === "number" &&
      offer < price
    ) {
      const calc = Math.round(((price - offer) / price) * 100);
      discounts.push(calc);
    }
  };

  // Simple product
  pushData(item.price, item.offerPrice, item.discount, item.stock ?? 1);

  // Clothing
  item.sizes?.forEach((s) =>
    pushData(s.price, s.offerPrice, s.discount, s.stock)
  );

  // Grocery
  item.variants?.forEach((v) =>
    pushData(v.price, v.offerPrice, v.discount, v.stock)
  );

  // Footwear
  item.footwearVariants?.forEach((size) =>
    size.colors?.forEach((c) =>
      pushData(c.price, c.offerPrice, c.discount, c.stock)
    )
  );

  return {
    minPrice: prices.length ? Math.min(...prices) : 0,
    maxPrice: prices.length ? Math.max(...prices) : 0,
    maxDiscount: discounts.length ? Math.max(...discounts) : 0,
  };
};

const filteredProducts = useMemo(() => {
  if (!Items?.length) return [];

  return Items.filter((item) => {

    const { minPrice, maxPrice, maxDiscount } =
      extractVariantData(item);

    const rating = item?.ratings?.average || 0;

    /* ---------- PRODUCT TYPE ---------- */
    if (
      filters.productType &&
      item.productType !== filters.productType
    )
      return false;

    /* ---------- CATEGORY ---------- */
    if (
      filters.category &&
      item.parentCategory !== filters.category
    )
      return false;

    /* ---------- PRICE ---------- */
    if (
      filters.minPrice &&
      maxPrice < filters.minPrice
    )
      return false;

    if (
      filters.maxPrice &&
      minPrice > filters.maxPrice
    )
      return false;

    /* ---------- RATING ---------- */
    if (
      filters.rating &&
      rating < filters.rating
    )
      return false;

    /* ---------- DISCOUNT ---------- */
    if (
      filters.discount &&
      maxDiscount < filters.discount
    )
      return false;

    return true;
  });

}, [Items, filters]);



  return (
    <div className="w-full max-w-9xl  h-full">
 <div className="flex gap-6">

  {/* LEFT SIDENAV */}
  <div className="hidden lg:block w-70 min-h-screen">
    <ProductFilterSidebar
      categories={Categories}
      Items={Items}
      filters={filters}
      setFilters={setFilters}
    />
  </div>

  {/* PRODUCTS */}
  <div className="flex-1">
    <AllProducts items={filteredProducts} />
  </div>

</div>


    </div>
  );
};

export default AllProductPage;
