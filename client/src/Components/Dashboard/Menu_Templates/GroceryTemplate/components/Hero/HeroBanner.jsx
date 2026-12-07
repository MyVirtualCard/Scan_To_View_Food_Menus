// import React from "react";
// import { ArrowRight, Leaf } from "lucide-react";
// import { Link } from "react-router-dom";

// const HeroBanner = ({ Shop }) => {
//   const bannerUrl = Shop?.banner?.[0]?.url;
//   const primaryColor = Shop?.theme?.core?.primary || "#087443";
//   const shopName = Shop?.shopName || "FreshKart";
//   const shopType = Shop?.type || "FRESH & HEALTHY";

//   const description =
//     Shop?.description || "Quality groceries for a healthier tomorrow.";

//   const productsLink = Shop?.shopUsername
//     ? `/${Shop.shopUsername}/products`
//     : "/products";

//   return (
//     <section className="w-full">
//       <div
//         className="
//           relative isolate
//           w-full
//           min-h-[91vh]
//           sm:min-h-[87vh]
//           lg:min-h-[87vh]
//           overflow-hidden
//           bg-[#edf7df]
//         "
//       >
//         {/* FULL BACKGROUND IMAGE */}
//         {bannerUrl && (
//           <img
//             src={bannerUrl}
//             alt={`${shopName} fresh grocery products`}
//             loading="eager"
//             fetchPriority="high"
//             className="
//               absolute inset-0 -z-10
//               h-full w-full
//               object-cover
//               object-center
//             "
//           />
//         )}

//         {/* BOTTOM BLENDING */}
//         <div
//           className="
//           absolute inset-0 -z-10
//           bg-gradient-to-t
//           from-[#edf7df]/35
//           via-transparent
//           to-transparent
//         "
//         />

//         {/* DECORATIVE ELEMENTS */}
//         <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
//           <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
//           <div className="absolute right-10 top-10 h-64 w-64 rounded-full bg-green-200/10 blur-3xl" />
//         </div>

//         {/* CONTENT */}
//         <div
//           className="
//             relative z-800
//             flex min-h-[420px]
//             items-center
//             sm:min-h-[480px]
//             lg:min-h-[550px]
//             px-5
//             sm:px-10
//             lg:px-16
//             xl:px-24
//           "
//         >
//           <div className="w-full max-w-[580px] py-12 sm:py-16">
//             {/* EYEBROW */}
//             <div className="mb-5 flex items-center gap-3">
//               <span
//                 className="
//                   text-[10px]
//                   font-extrabold
//                   uppercase
//                   tracking-[0.3em]
//                   text-[#496b4c]
//                   sm:text-xs
//                 "
//               >
//                 {shopType}
//               </span>

//               <span className="h-px w-12 bg-[#9bbd7d]" />
//             </div>

//             {/* HEADING */}
//             <h1
//               className="
//                 max-w-[550px]
//                 font-serif
//                 font-bold
//                 text-[clamp(2.7rem,6vw,5rem)]
//                 leading-[1.02]
//                 tracking-[-0.045em]
//                 text-[#1b3325]
//               "
//             >
//               Fresh,
//               <br />
//               <span style={{ color: primaryColor }}>every day.</span>
//             </h1>

//             {/* DESCRIPTION */}
//             <p
//               className="
//                 mt-5
//                 max-w-[610px]
//                 text-sm
//                 leading-7
//                 text-[#121312]
//                 sm:text-base
//                 lg:text-lg
//               "
//             >
//               {description}
//             </p>

//             {/* BUTTON */}
//             <div className="mt-8">
//               <Link
//                 to={productsLink}
//                 style={{ backgroundColor: primaryColor }}
//                 className="
//                   group
//                   inline-flex
//                   items-center
//                   justify-center
//                   gap-3
//                   rounded-md
//                   px-7
//                   py-4
//                   text-sm
//                   font-bold
//                   text-white
//                   shadow-xl
//                   transition-all
//                   duration-300
//                   hover:-translate-y-1
//                   hover:shadow-2xl
//                   active:scale-95
//                 "
//               >
//                 Shop now
//                 <ArrowRight
//                   size={18}
//                   className="transition-transform group-hover:translate-x-1"
//                 />
//               </Link>
//             </div>

//             {/* TRUST MESSAGE */}
//             <div className="mt-8 flex items-center gap-2 text-xs font-medium text-[#658067] sm:text-sm">
//               <Leaf size={17} style={{ color: primaryColor }} />
//               Fresh choices for a healthier lifestyle
//             </div>
//           </div>
//         </div>

//         {/* FRESH BADGE */}
//         <div
//           className="
//             absolute
//             right-5
//             top-5
//             z-10
//             flex
//             h-[76px]
//             w-[76px]
//             flex-col
//             items-center
//             justify-center
//             rounded-full
//             border-[3px]
//             border-white/80
//             text-center
//             text-white
//             shadow-xl
//             sm:right-10
//             sm:top-10
//             sm:h-[90px]
//             sm:w-[90px]
//           "
//           style={{ backgroundColor: primaryColor }}
//         >
//           <Leaf size={16} className="mb-1" />

//           <span className="text-lg font-extrabold leading-none">100%</span>

//           <span className="mt-1 text-[9px] font-semibold leading-tight">
//             Fresh
//             <br />
//             Products
//           </span>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroBanner;

import React from "react";
import { ArrowRight, Leaf, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const HeroBanner = ({ Shop }) => {
  const bannerUrl = Shop?.banner?.[0]?.url;

  const primaryColor = Shop?.theme?.core?.primary || "#087443";
  const shopName = Shop?.shopName || "FreshKart";
  const shopType = Shop?.shopType || "Grocery & Essentials";
  const description =
    Shop?.description ||
    "Fresh groceries, everyday essentials, and quality products delivered to your doorstep.";

  const productsLink = `/${Shop?.shopUsername}/products`;

  return (
    <section className="w-full">
      <div
        className="
          relative isolate
          min-h-[680px]
          overflow-hidden
          bg-[#edf7df]
          sm:min-h-[650px]
          lg:min-h-[680px]
        "
      >
        {/* Background image */}
        {bannerUrl && (
          <img
            src={bannerUrl}
            alt=""
            aria-hidden="true"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="
              pointer-events-none
              absolute inset-0 z-0
              h-full w-full
              object-cover
              object-[68%_center]
              opacity-35
              sm:opacity-60
              lg:opacity-100
            "
          />
        )}

        {/* Readability overlay */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0 z-0
            bg-gradient-to-r
            from-[#edf7df]/95
            via-[#edf7df]/80
            to-[#edf7df]/10
            sm:from-[#edf7df]/90
            sm:via-[#edf7df]/55
            sm:to-transparent
            lg:from-[#edf7df]/75
            lg:via-transparent
            lg:to-transparent
          "
        />

        {/* Bottom image blend */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0 z-0
            bg-gradient-to-t
            from-[#edf7df]/70
            via-transparent
            to-transparent
          "
        />

        {/* Decorative soft shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -left-28 top-20 h-64 w-64 rounded-full bg-white/30 blur-3xl sm:h-80 sm:w-80" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-lime-200/20 blur-3xl" />
        </div>

        {/* Main content */}
        <div
          className="
            relative z-10
            mx-auto
            flex min-h-[680px]
            w-full max-w-[1600px]
            items-start
            px-5
            py-10
            sm:py-15
           
            sm:min-h-[650px]
            sm:px-10
            lg:min-h-[680px]
            lg:px-16
            xl:px-24
          "
        >
          <div className="w-full max-w-[590px]">
            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3">
              <span
                className="
                  text-[10px]
                  font-extrabold
                  uppercase
                  tracking-[0.25em]
                  text-[#496b4c]
                  sm:text-xs
                "
              >
                {shopType}
              </span>

              <span className="h-px w-10 bg-[#9bbd7d] sm:w-14" />
            </div>

            {/* Heading */}
            <h1
              className="
                max-w-[550px]
                font-serif
                text-[clamp(2.8rem,7vw,5.5rem)]
                font-bold
                leading-[0.98]
                tracking-[-0.045em]
                text-[#1b3325]
              "
            >
              Fresh,
              <br />
              <span style={{ color: primaryColor }}>every day.</span>
            </h1>

            {/* Description */}
            <p
              className="
                mt-5
                max-w-[450px]
                text-sm
                leading-7
                text-[#1b241b]
                sm:text-base
                sm:leading-8
                lg:text-lg
              "
            >
              {description}
            </p>

            {/* CTA */}
            <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-9">
              <Link
                to={productsLink}
                style={{ backgroundColor: primaryColor }}
                className="
                  group
                  inline-flex
                  min-h-12
                  items-center
                  justify-center
                  gap-3
                  rounded-lg
                  px-6
                  py-3
                  text-sm
                  font-bold
                  text-white
                  shadow-lg
                  shadow-green-900/15
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                  active:scale-[0.98]
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                "
              >
                Shop now
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Trust message */}
            <div className="mt-7 flex items-center gap-2 text-xs font-medium text-[#45744d] sm:mt-9 sm:text-sm">
              <Leaf size={17} style={{ color: primaryColor }} />
              <span>Fresh choices for a healthier lifestyle</span>
            </div>
          </div>
        </div>

        {/* Fresh badge - positioned away from mobile heading */}
        <div
          className="
            absolute
            right-4
            top-4
            z-20
            flex
            h-[68px]
            w-[68px]
            flex-col
            items-center
            justify-center
            rounded-full
            border-2
            border-white/80
            text-center
            text-white
            shadow-lg
            sm:right-8
            sm:top-8
            sm:h-[86px]
            sm:w-[86px]
            sm:border-[3px]
            lg:right-5
            lg:top-5
          "
          style={{ backgroundColor: primaryColor }}
        >
          <Leaf size={14} className="mb-1" />

          <span className="text-base font-extrabold leading-none sm:text-lg">
            100%
          </span>

          <span className="mt-1 text-[8px] font-semibold leading-tight sm:text-[9px]">
            Fresh
            <br />
            Products
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
