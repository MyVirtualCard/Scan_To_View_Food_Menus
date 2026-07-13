import React from "react";
import { NavLink } from "react-router-dom";
import { Home, Grid2x2, BadgePercent, Store, User, ShoppingBag, Search } from "lucide-react";

const BottomNavbar = ({
  shopUsername,
  customDomain,
  isCustomDomainEnabled,
}) => {
  const isCustomDomainActive =
    Boolean(customDomain) && isCustomDomainEnabled;

  const basePath = isCustomDomainActive ? "/" : `/${shopUsername}`;
  const cleanBasePath = basePath === "/" ? "" : basePath;

  // const navItems = [
  //   {
  //     label: "Home",
  //     to: cleanBasePath || "/",
  //     icon: Home,
  //     end: true,
  //   },
  //   {
  //     label: "Categories",
  //     to: `${cleanBasePath}/categories`,
  //     icon: Grid2x2,
  //   },
  //   {
  //     label: "Top picks",
  //     to: `${cleanBasePath}/top-picks`,
  //     icon: BadgePercent,
  //   },
  // ];

  const navItems = [
    {
      label: "Home",
      to: cleanBasePath || "/",
      icon: Home,
      end: true,
    },
    {
      label: "Shop",
      to: `${cleanBasePath}/products`,
      icon: Store,
    },
    {
      label: "Search",
      to: `${cleanBasePath}/search`,
      icon: Search,
    },
       {
      label: "My Account",
      to: `${cleanBasePath}/my-account/profile`,
      icon: User,
    },
         {
      label: "Cart",
      to: `${cleanBasePath}/view-cart`,
      icon: ShoppingBag,
    },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 z-50 w-[100%] max-w-full -translate-x-1/2">
      <div className=" rounded-t-2xl bg-white/95 backdrop-blur-md border border-[#e8e8e8] shadow-[0_10px_30px_rgba(0,0,0,0.14)] px-2 py-2">
        <div className="grid grid-cols-5 items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center rounded-md py-2 transition-all duration-200 ${
                    isActive
                      ? "bg-[#d3ffea] text-[#13814c] shadow-sm"
                      : "text-[#2f3b35] hover:bg-[#f5f7f6]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={18}
                      strokeWidth={2.1}
                      className={isActive ? "text-[#13814c]" : "text-[#23312b]"}
                    />
                    <span
                      className={`mt-1 text-[11px] leading-none font-medium ${
                        isActive ? "text-[#13814c]" : "text-[#4b5563]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const FullPageSkeleton = ({Shop}) => {
  const CategorySkeleton = () => (
    <div className="flex flex-col items-center gap-2 min-w-[58px]">
      <div className="w-[58px] h-[58px] rounded-xl skeleton-base skeleton-wave" />
      <div className="w-12 h-1 rounded skeleton-base skeleton-wave" />
    </div>
  );

  const ProductSkeleton = () => (
    <div className="flex flex-col gap-2">
      <div className="w-full aspect-square rounded-md skeleton-base skeleton-wave" />
      <div className="w-4/5 h-1 rounded skeleton-base skeleton-wave" />
      <div className="w-3/5 h-1 rounded skeleton-base skeleton-wave" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f3f3f3] flex justify-center">

        <div className="relative w-full max-w-[1400px] mx-auto min-h-screen bg-white overflow-hidden">
          
        {/* Header */}
        <div className="px-4 pt-4 pb-4 bg-[#dcdcdc] sm:mt-4 sm:rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <div className="w-16 h-3 rounded-full skeleton-base skeleton-wave" />
            <div className="flex gap-2">
              <div className="w-4 h-4 rounded-full skeleton-base skeleton-wave" />
              <div className="w-4 h-4 rounded-full skeleton-base skeleton-wave" />
              <div className="w-4 h-4 rounded-full skeleton-base skeleton-wave" />
            </div>
          </div>

          <div className="w-44 h-4 rounded-full skeleton-base skeleton-wave mb-2" />
          <div className="w-36 h-3 rounded-full skeleton-base skeleton-wave mb-4" />

          <div className="flex gap-3 items-center">
            <div className="flex-1 h-[42px] rounded-full skeleton-base skeleton-wave" />
            <div className="w-[42px] h-[42px] rounded-full skeleton-base skeleton-wave" />
          </div>

          <div className="mt-3 flex gap-3 items-center">
            <div className="flex-1 h-[42px] rounded-full skeleton-base skeleton-wave" />
            <div className="w-[42px] h-[42px] rounded-full skeleton-base skeleton-wave" />
          </div>
        </div>

        {/* Categories */}
     <div className="px-4 pt-6">
  <div className="flex overflow-x-auto gap-3 md:grid md:grid-cols-8 md:gap-4 md:overflow-visible">
    {Array.from({ length: 8 }).map((_, i) => (
      <div key={i} className="min-w-[16.66%] md:min-w-0">
        <CategorySkeleton />
      </div>
    ))}
  </div>
</div>
        {/* Banner */}
        <div className="px-2 pt-6 mb-4">
          {/* <div className="w-full h-[150px] rounded-sm skeleton-base skeleton-wave" /> */}
          <div className="w-full h-[150px] md:h-[220px] lg:h-[280px] rounded-sm skeleton-base skeleton-wave" />
        </div>

        {/* Title lines */}
        {/* <div className="px-4 pt-4"> */}
          <div className="px-4 pt-4 pb-4 bg-[#dcdcdc] md:px-8 md:pt-6 md:pb-6">
          <div className="w-40 h-2 rounded skeleton-base skeleton-wave mb-2" />
          <div className="w-20 h-2 rounded skeleton-base skeleton-wave" />
        </div>

        {/* Product Grid */}
        <div className="px-4 pt-5 pb-28">
          {/* <div className="grid grid-cols-3 gap-3"> */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        </div>

        {/* Bottom nav */}

    
              {/* <BottomNavbar shopUsername={Shop?.shopUsername} customDomain={Shop?.customDomain} isCustomDomainEnabled={Shop?.isCustomDomainEnabled} /> */}
      <div className="block md:hidden">
  <BottomNavbar 
    shopUsername={Shop?.shopUsername} 
    customDomain={Shop?.customDomain} 
    isCustomDomainEnabled={Shop?.isCustomDomainEnabled} 
  />
 
</div>
      </div>

      <style>{`
        .skeleton-base {
          background-color: #d1d5db;
          position: relative;
          overflow: hidden;
        }

        .skeleton-wave::after {
          content: "";
          position: absolute;
          top: 0;
          left: -150%;
          width: 150%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.55),
            transparent
          );
          animation: shimmer 1.4s infinite;
        }

        @keyframes shimmer {
          100% {
            left: 150%;
          }
        }
      `}</style>
    </div>
  );
};

export default FullPageSkeleton;