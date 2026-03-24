import React from "react";
import { Link } from "react-router-dom";

const MobileCategoryStrip = ({ Categories = [], Shop }) => {
  const basePath =
    Shop?.customDomain && Shop?.isCustomDomainEnabled
      ? ""
      : `/${Shop?.shopUsername}`;

  return (
    <section className="sm:hidden bg-white">
      <div className="px-3 pt-3 pb-3">
        <div
          className="
            overflow-x-auto no-scrollbar
            scroll-smooth
            [-webkit-overflow-scrolling:touch]
          "
        >
          <div className="flex gap-3.5 snap-x snap-mandatory min-w-max pr-2">
            {Categories.map((cat) => {
              const image =
                cat?.ImageType === "Upload_Image"
                  ? cat?.image?.url
                  : cat?.ImageType === "Paste_Image_Address"
                  ? cat?.ImageAddress
                  : cat?.IconLink || "/placeholder.png";

              return (
                <Link
                  key={cat._id}
                  to={`${basePath}/category/${cat.slug}?view=collection`}
                  className="snap-start shrink-0 w-[92px]"
                >
                  <div className="flex flex-col items-center text-center">
                    <div
                      className="
                        w-[74px] h-[74px]
                        rounded-[18px]
                        bg-[#D8EEFD]
                        border border-[#D8EEFD]
                        shadow-[0_2px_10px_rgba(15,23,42,0.05)]
                        flex items-center justify-center
                        overflow-hidden
                        transition-all duration-200
                        active:scale-95
                      "
                    >
                      <img
                        src={image}
                        alt={cat.categoryName}
                        className="w-[58px] h-[58px] object-contain"
                        loading="lazy"
                      />
                    </div>

                    <p
                      className="
                        mt-2 px-1
                        text-[10px] font-semibold text-[#1f2937]
                        leading-[1.2]
                        text-center
                        break-words
                        line-clamp-2
                        min-h-[32px]
                        max-h-[32px]
                        overflow-hidden
                      "
                      title={cat.categoryName}
                    >
                      {cat.categoryName}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileCategoryStrip;