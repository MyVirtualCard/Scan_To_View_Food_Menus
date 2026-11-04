// import React from "react";
// import { ArrowRight, Leaf, Sparkles } from "lucide-react";
// import { Link } from "react-router-dom";

// const HeroBanner = ({ Shop }) => {
//   const bannerUrl = Shop?.banner?.[0]?.url;
//   const primaryColor = Shop?.theme?.core?.primary || "#087443";

//   const shopName = Shop?.shopName || "FreshKart";

//   const description =
//     Shop?.description || "We provide best product and reasonable price";

//   return (
//     <section className="w-full px-0 sm:px-0 xl:px-0 mt-0 sm:mt-0">
//       <div
//         className="
//           relative isolate mx-auto w-full max-w-8xl
//           min-h-[500px] md:min-h-[480px] lg:min-h-[500px]
//           overflow-hidden rounded-none sm:rounded-none
//           bg-gradient-to-br from-[#f5fae9] via-[#eff8df] to-[#e7f3d8]
//         "
//       >
//         {/* Background decorations */}
//         <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
//           {/* Large right circle */}
//           <div
//             className="
//             absolute -right-[90px] -top-[120px]
//             w-[320px] h-[320px] lg:w-[410px] lg:h-[410px]
//             rounded-full bg-[#dcedc2]/65
//           "
//           />

//           {/* Bottom decorative glow */}
//           <div
//             className="
//             absolute right-[25%] -bottom-[200px]
//             w-[400px] h-[400px]
//             rounded-full bg-white/35
//           "
//           />

//           {/* Center divider */}
//           <div
//             className="
//             hidden md:block absolute left-[42%] top-0 bottom-0
//             w-px bg-white/40
//           "
//           />
//         </div>

//         {/* LEFT CONTENT */}
//         <div
//           className="
//           relative z-20
//           w-full md:w-[66%] lg:w-[84%]
//           min-h-[285px] md:min-h-[430px] lg:min-h-[470px]
//           flex flex-col justify-center
//           px-6 pt-9 pb-5
//           sm:px-10 sm:py-10
//           lg:px-16 xl:px-[64px]
//         "
//         >
//           {/* Eyebrow */}
//           <div className="flex items-center gap-3 mb-5 sm:mb-6">
//             <span
//               className="
//               text-[10px] sm:text-xs
//               font-semibold tracking-[0.28em]
//               uppercase text-[#365d43]
//             "
//             >
//               {Shop?.type || "GROCERY & ESSENTIALS"}
//             </span>

//             <span className="w-9 sm:w-12 h-px bg-[#91b76b]" />
//           </div>

//           {/* Main heading */}
//           <h1
//             className="
//             font-serif font-bold
//             text-[43px] sm:text-[54px]
//             lg:text-[62px] xl:text-[66px]
//             leading-[1.04] tracking-tight
//             text-[#172e23]
//           "
//           >
//             Fresh,
//             <br />
//             <span style={{ color: primaryColor }}>every day.</span>
//           </h1>

//           {/* Description */}
//           <p
//             className="
//             mt-5 max-w-[360px]
//             text-[15px] sm:text-base lg:text-lg
//             leading-relaxed text-[#43574a]
//           "
//           >
//             {description}
//           </p>

//           {/* Shop button */}
//           <div className="mt-7 sm:mt-8">
//             <Link
//               to={`/${Shop?.shopUsername}/products`}
//               style={{ backgroundColor: primaryColor }}
//               className="
//                 group inline-flex items-center justify-center gap-3
//                 min-w-[145px]
//                 px-6 py-3.5
//                 rounded-xl
//                 text-white text-sm font-semibold
//                 shadow-lg shadow-green-900/10
//                 transition-all duration-300
//                 hover:-translate-y-1 hover:shadow-xl
//                 active:scale-95
//               "
//             >
//               Shop now
//               <ArrowRight
//                 size={18}
//                 className="transition-transform duration-300 group-hover:translate-x-1"
//               />
//             </Link>
//           </div>

//           {/* Trust message */}
//           <div
//             className="
//             flex items-center gap-2
//             mt-7 sm:mt-8
//             text-[11px] sm:text-xs
//             text-[#607d61]
//           "
//           >
//             <Leaf size={15} />
//             <span>Fresh choices for a healthier lifestyle</span>
//           </div>
//         </div>

//         {/* RIGHT IMAGE SECTION */}
//         {bannerUrl ? (
//           <div
//             className="
//             relative md:absolute
//             right-0 bottom-0
//             w-full md:w-[62%]
//             h-[195px] sm:h-[230px]
//             md:h-[52%] lg:h-[100%]
//             overflow-hidden
//             z-10
//           "
//           >
//             <img
//               src={bannerUrl}
//               alt={`${shopName} - Grocery and fresh products`}
//               loading="eager"
//               fetchPriority="high"
//               className="
//                 absolute inset-0
//                 w-full h-full
//                 object-cover object-center
//                 md:object-right-bottom
//               "
//             />

//             {/* Blend image with background */}
//             <div
//               className="
//               absolute inset-y-0 left-0
//               w-[25%] sm:w-[20%]
//               bg-gradient-to-r
//               from-[#eff8df] via-[#eff8df]/70 to-transparent
//               pointer-events-none
//             "
//             />

//             <div
//               className="
//               absolute inset-x-0 top-0 h-8
//               bg-gradient-to-b from-[#eff8df]/20 to-transparent
//               pointer-events-none
//             "
//             />
//           </div>
//         ) : (
//           <div
//             className="
//             relative md:absolute right-0 bottom-0
//             w-full md:w-[52%]
//             h-[195px] sm:h-[230px] md:h-[52%]
//             flex items-center justify-center
//             text-[#64845c]
//           "
//           >
//             <Sparkles size={45} />
//             <span className="ml-3 font-semibold">Fresh products</span>
//           </div>
//         )}

//         {/* 100% FRESH BADGE */}
//         <div
//           className="
//           absolute z-30
//           top-5 right-5
//           sm:top-7 sm:right-7
//           lg:top-2 lg:right-4
//           w-[72px] h-[72px]
//           sm:w-[82px] sm:h-[82px]
//           rounded-full
//           bg-[#087443] text-white
//           border-[3px] border-white/70
//           shadow-lg shadow-green-900/15
//           flex flex-col items-center justify-center
//           text-center
//         "
//         >
//           <Leaf size={16} className="mb-0.5" />

//           <span className="text-sm sm:text-base font-bold leading-none">
//             100%
//           </span>

//           <span className="text-[9px] sm:text-[10px] font-medium mt-1 leading-tight">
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
import { ArrowRight, Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const HeroBanner = ({ Shop }) => {
  const bannerUrl = Shop?.banner?.[0]?.url;
  const primaryColor = Shop?.theme?.core?.primary || "#087443";
  const shopName = Shop?.shopName || "FreshKart";
  const shopType = Shop?.type || "FRESH & HEALTHY";

  const description =
    Shop?.description || "Quality groceries for a healthier tomorrow.";

  const productsLink = Shop?.shopUsername
    ? `/${Shop.shopUsername}/products`
    : "/products";

  return (
    <section className="w-full">
      <div
        className="
          relative isolate
          w-full
          min-h-[91vh]
          sm:min-h-[87vh]
          lg:min-h-[87vh]
          overflow-hidden
          bg-[#edf7df]
        "
      >
        {/* FULL BACKGROUND IMAGE */}
        {bannerUrl && (
          <img
            src={bannerUrl}
            alt={`${shopName} fresh grocery products`}
            loading="eager"
            fetchPriority="high"
            className="
              absolute inset-0 -z-10
              h-full w-full
              object-cover
              object-center
            "
          />
        )}

        {/* LEFT DARK/LIGHT GRADIENT OVERLAY */}
        {/* <div
          className="
            absolute inset-0 -z-10
            bg-gradient-to-r
            from-[#f5faeb]
            via-[#f5faeb]/95
            via-45%
            to-[#f5faeb]/10
            sm:via-55%
            md:via-60%
            md:to-transparent
          "
        /> */}

        {/* BOTTOM BLENDING */}
        <div
          className="
          absolute inset-0 -z-10
          bg-gradient-to-t
          from-[#edf7df]/35
          via-transparent
          to-transparent
        "
        />

        {/* DECORATIVE ELEMENTS */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute right-10 top-10 h-64 w-64 rounded-full bg-green-200/10 blur-3xl" />
        </div>

        {/* CONTENT */}
        <div
          className="
            relative z-800
            flex min-h-[420px]
            items-center
            sm:min-h-[480px]
            lg:min-h-[550px]
            px-5
            sm:px-10
            lg:px-16
            xl:px-24
          "
        >
          <div className="w-full max-w-[580px] py-12 sm:py-16">
            {/* EYEBROW */}
            <div className="mb-5 flex items-center gap-3">
              <span
                className="
                  text-[10px]
                  font-extrabold
                  uppercase
                  tracking-[0.3em]
                  text-[#496b4c]
                  sm:text-xs
                "
              >
                {shopType}
              </span>

              <span className="h-px w-12 bg-[#9bbd7d]" />
            </div>

            {/* HEADING */}
            <h1
              className="
                max-w-[550px]
                font-serif
                font-bold
                text-[clamp(2.7rem,6vw,5rem)]
                leading-[1.02]
                tracking-[-0.045em]
                text-[#1b3325]
              "
            >
              Fresh,
              <br />
              <span style={{ color: primaryColor }}>every day.</span>
            </h1>

            {/* DESCRIPTION */}
            <p
              className="
                mt-5
                max-w-[410px]
                text-sm
                leading-7
                text-[#526451]
                sm:text-base
                lg:text-lg
              "
            >
              {description}
            </p>

            {/* BUTTON */}
            <div className="mt-8">
              <Link
                to={productsLink}
                style={{ backgroundColor: primaryColor }}
                className="
                  group
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  rounded-md
                  px-7
                  py-4
                  text-sm
                  font-bold
                  text-white
                  shadow-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-2xl
                  active:scale-95
                "
              >
                Shop now
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* TRUST MESSAGE */}
            <div className="mt-8 flex items-center gap-2 text-xs font-medium text-[#658067] sm:text-sm">
              <Leaf size={17} style={{ color: primaryColor }} />
              Fresh choices for a healthier lifestyle
            </div>
          </div>
        </div>

        {/* FRESH BADGE */}
        <div
          className="
            absolute
            right-5
            top-5
            z-10
            flex
            h-[76px]
            w-[76px]
            flex-col
            items-center
            justify-center
            rounded-full
            border-[3px]
            border-white/80
            text-center
            text-white
            shadow-xl
            sm:right-10
            sm:top-10
            sm:h-[90px]
            sm:w-[90px]
          "
          style={{ backgroundColor: primaryColor }}
        >
          <Leaf size={16} className="mb-1" />

          <span className="text-lg font-extrabold leading-none">100%</span>

          <span className="mt-1 text-[9px] font-semibold leading-tight">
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
