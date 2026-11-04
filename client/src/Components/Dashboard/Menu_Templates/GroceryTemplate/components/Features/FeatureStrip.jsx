import React from "react";
import { Truck, Leaf, ShieldCheck, RefreshCcw } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    desc: "On orders above ₹499",
  },
  {
    icon: Leaf,
    title: "Fresh Products",
    desc: "Sourced daily",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    desc: "100% safe checkout",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    desc: "Hassle-free shopping",
  },
];

const FeatureStrip = ({ Shop }) => {
  const primaryColor = Shop?.theme?.core?.primary || "#087443";

  return (
    <section className="w-full">
      <div
        className="
          mx-auto grid max-w-7xl
          grid-cols-2
          overflow-hidden rounded-none
          border border-gray-100
          bg-white
          shadow-sm
          md:grid-cols-4
        "
      >
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`
                group flex items-center gap-3
                px-3 py-5
                sm:gap-4 sm:px-5 sm:py-6
                lg:justify-center lg:px-6
                ${index < 2 ? "border-b border-gray-100 md:border-b-0" : ""}
                ${
                  index % 2 === 0
                    ? "border-r border-gray-100 md:border-r-0"
                    : ""
                }
                ${index !== 0 ? "md:border-l md:border-gray-100" : ""}
              `}
            >
              <div
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-xl bg-green-50
                  transition-all duration-300
                  group-hover:scale-110
                "
              >
                <Icon
                  size={21}
                  strokeWidth={1.8}
                  style={{ color: primaryColor }}
                />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-xs font-bold text-gray-800 sm:text-sm">
                  {item.title}
                </h3>

                <p className="mt-1 text-[10px] leading-relaxed text-gray-500 sm:text-xs">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FeatureStrip;
