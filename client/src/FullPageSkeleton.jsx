import React from 'react'
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
const FullPageSkeleton = () => {
    
// const ProductCardSkeleton = () => {
//   return (
//     <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col overflow-hidden h-[290px] sm:h-[420px]">

//       {/* IMAGE */}
//       <div className="relative h-[55%] sm:h-[60%] bg-gray-100">
//         <div className="absolute inset-4 rounded-md bg-gray-200 skeleton-shimmer" />

//         {/* Discount badge */}
//         <div className="absolute top-3 left-3 w-12 h-5 rounded-sm bg-gray-300 skeleton-shimmer" />

//         {/* Wishlist */}
//         <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-300 skeleton-shimmer" />
//       </div>

//       {/* CONTENT */}
//       <div className="flex flex-col gap-3 px-4 py-4 flex-1">

//         {/* Brand */}
//         <div className="w-14 h-3 rounded bg-gray-200 skeleton-shimmer" />

//         {/* Title */}
//         <div className="space-y-2">
//           <div className="w-4/5 h-4 rounded bg-gray-200 skeleton-shimmer" />
//           <div className="w-3/5 h-4 rounded bg-gray-200 skeleton-shimmer" />
//         </div>

//         {/* Rating */}
//         <div className="flex gap-2 items-center">
//           <div className="w-10 h-5 rounded bg-gray-300 skeleton-shimmer" />
//           <div className="w-8 h-3 rounded bg-gray-200 skeleton-shimmer" />
//         </div>

//         {/* Price */}
//         <div className="flex gap-3 items-end">
//           <div className="w-16 h-6 rounded bg-gray-300 skeleton-shimmer" />
//           <div className="w-10 h-4 rounded bg-gray-200 skeleton-shimmer" />
//         </div>

//         {/* Button */}
//         <div className="mt-auto h-9 w-full rounded-md bg-gray-300 skeleton-shimmer" />
//       </div>
//     </div>
//   );
// };
const ProductCardSkeleton = React.memo(() => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm flex flex-col overflow-hidden h-[290px] sm:h-[420px]">

      <div className="relative h-[55%] sm:h-[60%] skeleton" />

      <div className="flex flex-col gap-3 px-4 py-4 flex-1">
        <div className="w-14 h-3 rounded skeleton" />
        <div className="space-y-2">
          <div className="w-4/5 h-4 rounded skeleton" />
          <div className="w-3/5 h-4 rounded skeleton" />
        </div>
        <div className="flex gap-3">
          <div className="w-16 h-6 rounded skeleton" />
          <div className="w-10 h-4 rounded skeleton" />
        </div>
        <div className="mt-auto h-9 w-full rounded-md skeleton" />
      </div>
    </div>
  );
});
// const NavbarSkeleton = () => {
//   return (
//     <div className="bg-white border-b border-gray-200 shadow-sm">
//       <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 flex items-center justify-between gap-6">

//         {/* Logo */}
//         <div className="w-10 h-10 rounded-full bg-gray-200 skeleton-shimmer" />

//         {/* Search */}
//         <div className="hidden md:block flex-1 max-w-2xl">
//           <div className="h-10 w-full rounded-md bg-gray-200 skeleton-shimmer" />
//         </div>

//         {/* Icons */}
//         <div className="flex items-center gap-6">
//           <div className="hidden sm:flex flex-col gap-1">
//             <div className="w-16 h-3 bg-gray-200 rounded skeleton-shimmer" />
//             <div className="w-20 h-3 bg-gray-200 rounded skeleton-shimmer" />
//           </div>

//           <div className="w-9 h-9 rounded-full bg-gray-200 skeleton-shimmer" />
//           <div className="w-9 h-9 rounded-full bg-gray-200 skeleton-shimmer" />
//         </div>
//       </div>
//     </div>
//   );
// };
const NavbarSkeleton = React.memo(() => (
  <div className="bg-white border-b border-gray-200 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

      <div className="w-10 h-10 rounded-full skeleton" />

      <div className="hidden md:block flex-1 max-w-2xl mx-6">
        <div className="h-10 rounded-md skeleton" />
      </div>

      <div className="flex gap-4">
        <div className="w-9 h-9 rounded-full skeleton" />
        <div className="w-9 h-9 rounded-full skeleton" />
      </div>
    </div>
  </div>
));
const HomePageSkeleton = () => {
  return (
    <div className="w-full bg-[#f7f8fa] space-y-6 pb-10">

      <NavbarSkeleton />

      {/* Banner */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="h-[180px] sm:h-[420px] rounded-2xl bg-gray-200 skeleton-shimmer" />
      </div>

      {/* Category Strip */}
      <div className="bg-white py-5">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex gap-8 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-3 min-w-[80px]">
              <div className="w-16 h-16 rounded-full bg-gray-200 skeleton-shimmer" />
              <div className="w-16 h-3 rounded bg-gray-200 skeleton-shimmer" />
            </div>
          ))}
        </div>
      </div>

      {/* Section Title */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="w-48 h-6 rounded bg-gray-300 skeleton-shimmer mb-6" />

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>

    </div>
  );
};
return (
    <div className="w-full bg-[#f7f8fa] min-h-screen">

      <NavbarSkeleton />

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">

        {/* Banner */}
        <div className="h-[180px] sm:h-[420px] rounded-2xl skeleton" />

        {/* Categories */}
        <div className="flex gap-6 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-3 min-w-[80px]">
              <div className="w-16 h-16 rounded-full skeleton" />
              <div className="w-16 h-3 rounded skeleton" />
            </div>
          ))}
        </div>

        {/* Grid */}
        <div>
          <div className="w-48 h-6 mb-6 rounded skeleton" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default FullPageSkeleton;