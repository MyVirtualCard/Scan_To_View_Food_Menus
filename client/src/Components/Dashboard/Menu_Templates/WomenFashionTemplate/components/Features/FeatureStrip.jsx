import React from "react";
import { Truck, Sparkles, ShieldCheck, RefreshCcw } from "lucide-react";
import { useFashionTheme } from "../../FashionTheme";

const features = [
  {
    icon: Truck,
    title: "Complimentary Delivery",
    description: "On orders above ₹499",
  },
  {
    icon: Sparkles,
    title: "Curated Collections",
    description: "Styles chosen with care",
  },
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    description: "Shop with confidence",
  },
  {
    icon: RefreshCcw,
    title: "Easy Exchanges",
    description: "A better fit, made simple",
  },
];

const FeatureStrip = ({ Shop = {} }) => {
  const theme = useFashionTheme();

  const primary = theme?.primary || "#B94B70";
  const surface = theme?.surface || "#FFFFFF";
  const pageBackground = theme?.pageBackground || "#FFF5F7";
  const textColor = theme?.heroText || "#292431";
  const mutedColor = theme?.textMuted || "#77717A";

  return (
    <section
      aria-label={`${Shop?.shopName || "Fashion store"} shopping benefits`}
      className="relative z-20 w-full"
      style={{ backgroundColor: pageBackground }}
    >
      <div
        className="
          mx-auto w-full max-w-8xl          px-2 py-5
          sm:px-2 sm:py-7
          lg:px-10 lg:py-8
          xl:px-14
        "
      >
        <div
          className="
            grid grid-cols-2
            overflow-hidden
            border-y
            md:grid-cols-4
          "
          style={{
            backgroundColor: surface,
            borderColor: `${primary}20`,
          }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className={`
                  group flex min-w-0
                  items-center gap-3
                  px-3 py-5
                  sm:gap-4 sm:px-5 sm:py-6
                  lg:justify-center lg:px-6
                  ${index < 2 ? "border-b md:border-b-0" : ""}
                  ${index % 2 === 0 ? "border-r" : ""}
                  ${index !== 0 ? "md:border-l" : ""}
                `}
                style={{
                  borderColor: `${primary}18`,
                }}
              >
                {/* Fashion-style icon */}
                <div
                  className="
                    flex h-10 w-10 shrink-0
                    items-center justify-center
                    rounded-full
                    transition-all duration-300
                    group-hover:-translate-y-0.5
                    sm:h-12 sm:w-12
                  "
                  style={{
                    backgroundColor: `${primary}0D`,
                    color: primary,
                  }}
                >
                  <Icon
                    size={21}
                    strokeWidth={1.5}
                    className="sm:h-[23px] sm:w-[23px]"
                  />
                </div>

                {/* Feature text */}
                <div className="min-w-0">
                  <h3
                    className="
                      text-[11px] font-semibold
                      tracking-[-0.01em]
                      sm:text-sm
                    "
                    style={{ color: textColor }}
                  >
                    {feature.title}
                  </h3>

                  <p
                    className="
                      mt-1 text-[10px]
                      leading-relaxed
                      sm:text-xs
                    "
                    style={{ color: mutedColor }}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeatureStrip;
