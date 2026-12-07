// import React from "react";
// import { ArrowRight, Leaf, Sparkles } from "lucide-react";
// import { Link } from "react-router-dom";

// const HeroBanner = ({ Shop }) => {
//   const bannerUrl = Shop?.banner?.[0]?.url;

//   const primaryColor = Shop?.theme?.core?.primary || "#087443";
//   const shopName = Shop?.shopName || "FreshKart";
//   const shopType = Shop?.shopType || "Grocery & Essentials";
//   const description =
//     Shop?.description ||
//     "Fresh groceries, everyday essentials, and quality products delivered to your doorstep.";

//   const productsLink = "/products";

//   return (
//     <section className="w-full">
//       <div
//         className="
//           relative isolate
//           min-h-[680px]
//           overflow-hidden
//           bg-[#edf7df]
//           sm:min-h-[650px]
//           lg:min-h-[680px]
//         "
//       >
//         {/* Background image */}
//         {bannerUrl && (
//           <img
//             src={bannerUrl}
//             alt=""
//             aria-hidden="true"
//             loading="eager"
//             fetchPriority="high"
//             decoding="async"
//             className="
//               pointer-events-none
//               absolute inset-0 z-0
//               h-full w-full
//               object-cover
//               object-[68%_center]
//               opacity-35
//               sm:opacity-60
//               lg:opacity-100
//             "
//           />
//         )}

//         {/* Readability overlay */}
//         <div
//           aria-hidden="true"
//           className="
//             pointer-events-none
//             absolute inset-0 z-0
//             bg-gradient-to-r
//             from-[#edf7df]/95
//             via-[#edf7df]/80
//             to-[#edf7df]/10
//             sm:from-[#edf7df]/90
//             sm:via-[#edf7df]/55
//             sm:to-transparent
//             lg:from-[#edf7df]/75
//             lg:via-transparent
//             lg:to-transparent
//           "
//         />

//         {/* Bottom image blend */}
//         <div
//           aria-hidden="true"
//           className="
//             pointer-events-none
//             absolute inset-0 z-0
//             bg-gradient-to-t
//             from-[#edf7df]/70
//             via-transparent
//             to-transparent
//           "
//         />

//         {/* Decorative soft shapes */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
//         >
//           <div className="absolute -left-28 top-20 h-64 w-64 rounded-full bg-white/30 blur-3xl sm:h-80 sm:w-80" />
//           <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-lime-200/20 blur-3xl" />
//         </div>

//         {/* Main content */}
//         <div
//           className="
//             relative z-10
//             mx-auto
//             flex min-h-[680px]
//             w-full max-w-[1600px]
//             items-start
//             px-5
//             py-10
//             sm:py-15

//             sm:min-h-[650px]
//             sm:px-10
//             lg:min-h-[680px]
//             lg:px-16
//             xl:px-24
//           "
//         >
//           <div className="w-full max-w-[590px]">
//             {/* Eyebrow */}
//             <div className="mb-5 flex items-center gap-3">
//               <span
//                 className="
//                   text-[10px]
//                   font-extrabold
//                   uppercase
//                   tracking-[0.25em]
//                   text-[#496b4c]
//                   sm:text-xs
//                 "
//               >
//                 {shopType}
//               </span>

//               <span className="h-px w-10 bg-[#9bbd7d] sm:w-14" />
//             </div>

//             {/* Heading */}
//             <h1
//               className="
//                 max-w-[550px]
//                 font-serif
//                 text-[clamp(2.8rem,7vw,5.5rem)]
//                 font-bold
//                 leading-[0.98]
//                 tracking-[-0.045em]
//                 text-[#1b3325]
//               "
//             >
//               Fresh,
//               <br />
//               <span style={{ color: primaryColor }}>every day.</span>
//             </h1>

//             {/* Description */}
//             <p
//               className="
//                 mt-5
//                 max-w-[450px]
//                 text-sm
//                 leading-7
//                 text-[#1b241b]
//                 sm:text-base
//                 sm:leading-8
//                 lg:text-lg
//               "
//             >
//               {description}
//             </p>

//             {/* CTA */}
//             <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-9">
//               <Link
//                 to={productsLink}
//                 style={{ backgroundColor: primaryColor }}
//                 className="
//                   group
//                   inline-flex
//                   min-h-12
//                   items-center
//                   justify-center
//                   gap-3
//                   rounded-lg
//                   px-6
//                   py-3
//                   text-sm
//                   font-bold
//                   text-white
//                   shadow-lg
//                   shadow-green-900/15
//                   transition-all
//                   duration-300
//                   hover:-translate-y-1
//                   hover:shadow-xl
//                   active:scale-[0.98]
//                   focus-visible:outline
//                   focus-visible:outline-2
//                   focus-visible:outline-offset-4
//                 "
//               >
//                 Shop now
//                 <ArrowRight
//                   size={18}
//                   className="transition-transform duration-300 group-hover:translate-x-1"
//                 />
//               </Link>
//             </div>

//             {/* Trust message */}
//             <div className="mt-7 flex items-center gap-2 text-xs font-medium text-[#45744d] sm:mt-9 sm:text-sm">
//               <Leaf size={17} style={{ color: primaryColor }} />
//               <span>Fresh choices for a healthier lifestyle</span>
//             </div>
//           </div>
//         </div>

//         {/* Fresh badge - positioned away from mobile heading */}
//         <div
//           className="
//             absolute
//             right-4
//             top-4
//             z-20
//             flex
//             h-[68px]
//             w-[68px]
//             flex-col
//             items-center
//             justify-center
//             rounded-full
//             border-2
//             border-white/80
//             text-center
//             text-white
//             shadow-lg
//             sm:right-8
//             sm:top-8
//             sm:h-[86px]
//             sm:w-[86px]
//             sm:border-[3px]
//             lg:right-5
//             lg:top-5
//           "
//           style={{ backgroundColor: primaryColor }}
//         >
//           <Leaf size={14} className="mb-1" />

//           <span className="text-base font-extrabold leading-none sm:text-lg">
//             100%
//           </span>

//           <span className="mt-1 text-[8px] font-semibold leading-tight sm:text-[9px]">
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
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useFashionTheme } from "../../FashionTheme";

const HeroBanner = ({ Shop = {} }) => {
  const theme = useFashionTheme();

  const banner = Shop?.banner?.[0];

  const bannerUrl =
    typeof banner === "string"
      ? banner
      : typeof banner?.url === "string"
        ? banner.url
        : "";

  const shopName = Shop?.shopName || "STUDIO";
  const shopType = Shop?.shopType || Shop?.type || "Women's Fashion";

  // Use fashion-specific copy, not generic shop descriptions.
  const description =
    Shop?.heroDescription ||
    "Discover timeless silhouettes, elegant essentials, and styles made for every moment.";

  const primaryColor = theme?.primary || "#B94B70";
  const pageBackground = theme?.pageBackground || "#FFF5F7";
  const heroText = theme?.heroText || "#202638";
  const mutedText = theme?.textMuted || "#6B6470";

  return (
    <section
      aria-label={`${shopName} fashion collection`}
      className="relative isolate w-full overflow-hidden h-[86vh]"
      style={{ backgroundColor: pageBackground }}
    >
      {/* Campaign image */}
      {bannerUrl && (
        <img
          src={bannerUrl}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="
            absolute inset-0 z-0
            h-full w-full
            object-cover
            object-[68%_center]
            sm:object-[70%_center]
          "
        />
      )}

      {/* Strong left shade for readable text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: `
            linear-gradient(
              90deg,
              ${pageBackground} 0%,
              ${pageBackground}F5 24%,
              ${pageBackground}E8 42%,
              ${pageBackground}A8 58%,
              ${pageBackground}40 72%,
              transparent 88%
            )
          `,
        }}
      />

      {/* Bottom image shade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(0deg, rgba(20,20,30,0.18) 0%, transparent 35%)",
        }}
      />

      {/* Soft decorative circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        <div
          className="
            absolute -left-32 top-20
            h-72 w-72 rounded-full blur-3xl
            sm:h-96 sm:w-96
          "
          style={{
            backgroundColor: `${primaryColor}12`,
          }}
        />

        <div
          className="
            absolute right-[15%] top-[-100px]
            h-72 w-72 rounded-full blur-3xl
          "
          style={{
            backgroundColor: `${primaryColor}10`,
          }}
        />
      </div>

      {/* Main hero content */}
      <div
        className="
          relative z-10 mx-auto
          flex w-full max-w-[1600px]
          items-start
          px-5 py-4
          sm:px-10 sm:py-5
          lg:min-h-[680px]
          lg:px-10 lg:py-5
          xl:px-24
        "
      >
        <div
          className="
            w-full max-w-[650px]
            py-4
            sm:py-8
            lg:max-w-[680px]
          "
        >
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3 sm:mb-8">
            <span
              className="
                text-[10px] font-bold uppercase
                tracking-[0.22em]
                sm:text-xs sm:tracking-[0.28em]
              "
              style={{ color: mutedText }}
            >
              {shopType}
            </span>

            <span
              className="h-px w-10 sm:w-16"
              style={{ backgroundColor: primaryColor }}
            />
          </div>

          {/* Heading */}
          <h1
            className="
              max-w-[650px]
              font-serif font-semibold
              text-[clamp(2.8rem,6.5vw,6.2rem)]
              leading-[0.94]
              tracking-[-0.045em]
            "
            style={{ color: heroText }}
          >
            Wear your
            <br />
            <span style={{ color: primaryColor }}>everyday.</span>
          </h1>

          {/* Description */}
          <p
            className="
              mt-6 max-w-[460px]
              text-sm leading-7
              sm:mt-8 sm:text-base sm:leading-8
              lg:text-lg
            "
            style={{ color: heroText }}
          >
            {description}
          </p>

          {/* Actions */}
          <div
            className="
              mt-8 flex flex-col items-start
              gap-5
              sm:mt-10 sm:flex-row sm:items-center
            "
          >
            <Link
              to={`/${Shop?.shopUsername}/products`}
              className="
                group inline-flex min-h-12
                items-center justify-center
                gap-3 rounded-xl
                px-6 py-3
                text-sm font-bold text-white
                transition-all duration-300
                hover:-translate-y-1
                active:scale-[0.98]
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
              "
              style={{
                backgroundColor: primaryColor,
                outlineColor: primaryColor,
                boxShadow: `0 12px 28px ${primaryColor}30`,
              }}
            >
              Explore collection
              <ArrowRight
                size={18}
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </Link>

            <span
              className="inline-flex items-center gap-2 text-sm font-semibold"
              style={{ color: mutedText }}
            >
              <Sparkles size={16} style={{ color: primaryColor }} />
              New season styles
            </span>
          </div>

          {/* Supporting message */}
          <div
            className="
              mt-8 flex items-center gap-2
              text-xs font-medium
              sm:mt-10 sm:text-sm
            "
            style={{ color: mutedText }}
          >
            <Heart size={16} style={{ color: primaryColor }} />

            <span>Find pieces that feel like you</span>
          </div>
        </div>
      </div>

      {/* Season badge */}
      <div
        className="
          absolute right-4 top-4 z-20
          flex h-[66px] w-[66px]
          flex-col items-center justify-center
          rounded-full border-2
          text-center shadow-lg
          sm:right-8 sm:top-8
          sm:h-[86px] sm:w-[86px]
        "
        style={{
          backgroundColor: primaryColor,
          borderColor: `${pageBackground}CC`,
          color: theme?.badgeText || "#FFFFFF",
        }}
      >
        <Sparkles size={13} className="mb-1" />

        <span className="text-[10px] font-bold uppercase tracking-wider sm:text-xs">
          New
        </span>

        <span className="mt-1 text-[8px] font-semibold leading-tight sm:text-[9px]">
          Season
          <br />
          Edit
        </span>
      </div>
    </section>
  );
};

export default HeroBanner;
