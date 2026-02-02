import React from "react";
import { Menu } from "lucide-react"; // optional icon
const categories = [
  { id: "all", name: "All", hasMenu: false },
  { id: "clothing", name: "Clothing", hasMenu: true },
  { id: "home", name: "Home & Kitchen", hasMenu: true },
  { id: "footwear", name: "Footwear", hasMenu: true },
  { id: "beauty", name: "Beauty & Personal Care", hasMenu: true },
  { id: "jewellery", name: "Fashion Jewellery", hasMenu: true },
  { id: "bags", name: "Bags & Luggages", hasMenu: true },
  { id: "toys", name: "Toys & Games", hasMenu: true },
];

const CategoryList = () => {
  return (
    <nav className="w-full border-b border-gray-300 bg-white">
      {/* DESKTOP */}
      <div className="hidden lg:flex max-w-9xl mx-auto px-10 h-[7vh] items-center gap-12">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className="flex items-center gap-1 text-sm font-medium
                       text-gray-800 hover:text-black
                       relative group"
          >
            {cat.id === "all" && <Menu size={16} />}
            <span>{cat.name}</span>

            {cat.hasMenu && (
              <span className="text-xs mt-[2px]">▾</span>
            )}

            {/* underline hover */}
            {/* <span
              className="absolute left-0 -bottom-3 h-[2px] w-0 bg-black
                         transition-all group-hover:w-full"
            /> */}
          </button>
        ))}
      </div>

      {/* MOBILE */}
      <div className="lg:hidden flex gap-3 px-4 py-3 overflow-x-auto scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className="text-xs font-medium px-3 py-2 rounded-full
                       bg-gray-100 whitespace-nowrap"
          >
            {cat.name}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default CategoryList;
