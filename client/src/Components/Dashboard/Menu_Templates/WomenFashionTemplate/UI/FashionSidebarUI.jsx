import React from "react";
import { SlidersHorizontal, RotateCcw, Sparkles } from "lucide-react";

const FashionSidebarUI = ({ children, activeFilters = 0, onReset }) => {
  return (
    <aside className="w-full overflow-hidden rounded-2xl border border-[#F0E5E2] bg-[#FFFDFC] shadow-[0_8px_30px_rgba(112,47,64,0.05)]">
      {/* Sidebar Header */}
      <div className="border-b border-[#F0E5E2] bg-gradient-to-br from-[#FFF9F7] to-[#FCEDEF] px-5 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#702F40] text-white shadow-sm">
              <SlidersHorizontal size={18} />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-sm font-extrabold tracking-wide text-[#49343A]">
                  Refine Your Style
                </h2>
                <Sparkles size={13} className="text-[#B76E79]" />
              </div>

              <p className="mt-0.5 text-[11px] text-[#9A777D]">
                Find your perfect look
              </p>
            </div>
          </div>

          {activeFilters > 0 && (
            <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-[#702F40] px-2 text-[11px] font-bold text-white">
              {activeFilters}
            </span>
          )}
        </div>

        {activeFilters > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="mt-4 flex items-center gap-1.5 text-[11px] font-bold text-[#702F40] transition hover:text-[#B76E79]"
          >
            <RotateCcw size={12} />
            Clear all filters
          </button>
        )}
      </div>

      {/* Filter Content */}
      <div className="fashion-sidebar-content px-4 py-3 sm:px-5">
        {children}
      </div>

      {/* Bottom Branding */}
      <div className="border-t border-[#F0E5E2] bg-[#FFF9F7] px-4 py-3 text-center">
        <p className="text-[10px] font-medium tracking-wide text-[#A8898D]">
          CURATED FOR YOUR STYLE ✨
        </p>
      </div>

      <style>{`
        .fashion-sidebar-content button {
          transition: background-color 180ms ease,
                      border-color 180ms ease,
                      color 180ms ease;
        }

        .fashion-sidebar-content input[type="range"] {
          accent-color: #B76E79;
        }

        .fashion-sidebar-content {
          color: #49343A;
        }

        .fashion-sidebar-content > div > .border-t {
          border-color: #F0E5E2;
        }
      `}</style>
    </aside>
  );
};

export default FashionSidebarUI;
