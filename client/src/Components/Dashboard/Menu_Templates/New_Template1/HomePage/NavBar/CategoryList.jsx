
import React, { useRef, useState } from "react";
import { ArrowBigRight, Menu } from "lucide-react"; // optional icon
import { useNavigate } from "react-router-dom";
import { AnimatePresence,motion } from "framer-motion";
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

const CategoryList = ({Categories,Shop}) => {
  let navigate=useNavigate()
  const [activeCategory, setActiveCategory] = useState(null);

const renderSubCategories = (subs, parentCat) => (
  <ul className="space-y-3">
    {subs.map((sub) => (
      <li key={sub._id}>
        {/* SUB CATEGORY */}
        <button
          onClick={() => {
            navigate(
              `/${Shop.shopUsername}/category/${parentCat.slug}/${sub.slug}`
            );
            setActiveCategory(null);
          }}
          className="block text-sm font-semibold text-gray-800
                     hover:text-black"
        >
          {sub.categoryName}
        </button>

        {/* CHILD SUB CATEGORIES */}
        {sub.subCategories?.length > 0 && (
          <ul className="mt-2 ml-2 space-y-1">
            {sub.subCategories.map((child) => (
              <li key={child._id}>
                <button
                  onClick={() => {
                    navigate(
                      `/${Shop.shopUsername}/category/${parentCat.slug}/${child.slug}`
                    );
                    setActiveCategory(null);
                  }}
                  className="block text-sm text-gray-600 hover:text-black"
                >
                  {child.categoryName}
                </button>
              </li>
            ))}
          </ul>
        )}
      </li>
    ))}
  </ul>
);

const [showAllMenu, setShowAllMenu] = useState(false);


const AllCategoriesMegaMenu = ({ Categories, Shop, closeMenu }) => {
  const [hoveredCatId, setHoveredCatId] = useState(null);

  return (
    <div
      className="w-full max-h-[70vh] overflow-y-auto
                 grid grid-cols-1 gap-y-2 px-2 py-2"
    >
      {Categories
        .slice()
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
        .map((cat) => {
          const hasSubs =
            cat.subCategories && cat.subCategories.length > 0;
          const isHovered = hoveredCatId === cat._id;

          return (
            <div
              key={cat._id}
              onMouseEnter={() => setHoveredCatId(cat._id)}
              onMouseLeave={() => setHoveredCatId(null)}
              className="space-y-1"
            >
              {/* 🔹 PARENT CATEGORY */}
              <button
                onClick={() => {
                  navigate(`/${Shop.shopUsername}/category/${cat.slug}`);
                  closeMenu();
                }}
                className={`group flex items-center gap-2
                            w-full text-left
                            text-sm font-semibold relative
                            px-2 py-1
                            transition
                            ${
                              isHovered
                                ? "bg-violet-200 text-gray-900"
                                : "text-gray-700"
                            }`}
              >
                <img
                  src={
                    cat.ImageType === "Upload_Image"
                      ? cat?.image?.url
                      : cat.ImageType === "Paste_Image_Address"
                      ? cat?.ImageAddress
                      : cat?.IconLink || ""
                  }
                  alt={cat.categoryName}
                  className="w-12 h-12 object-cover rounded"
                />

                {hasSubs && (
                  <span
                    className={`transition ${
                      isHovered ? "text-black" : "text-gray-400"
                    }`}
                  >
                    →
                  </span>
                )}

                <span>{cat.categoryName}</span>

{hasSubs &&   <div className="absolute right-0 top-1/2">
  
                 <span className="text-xs">▾</span>
                </div>}
              
              </button>

              {/* 🔸 SUB CATEGORIES (HOVER ONLY) */}
              {hasSubs && isHovered && (
                <ul className="space-y-1 pl-3 border-l border-gray-200">
                  {cat.subCategories.map((sub) => (
                    <li key={sub._id}>
                      <button
                        onClick={() => {
                          navigate(
                            `/${Shop.shopUsername}/category/${cat.slug}/${sub.slug}`
                          );
                          closeMenu();
                        }}
                        className="group flex items-center gap-2
                                   w-full text-left
                                   text-sm text-gray-600
                                   px-2 py-1
                                   hover:bg-orange-200 hover:text-orange-600
                                   transition"
                      >
                        <img
                          src={
                            sub.ImageType === "Upload_Image"
                              ? sub?.image?.url
                              : sub.ImageType === "Paste_Image_Address"
                              ? sub?.ImageAddress
                              : ""
                          }
                          alt={sub.categoryName}
                          className="w-10 h-10 object-cover rounded border"
                        />

                        <span className="text-gray-400 group-hover:text-orange-500">
                          ▸
                        </span>

                        <span>{sub.categoryName}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
    </div>
  );
};

  return (
    <>
    {Categories.length === 0 ?     
     <nav className="w-full border-b border-gray-300 bg-white hidden sm:block">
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
    </nav>:     
<nav className="sticky top-[10vh] z-[100] w-full bg-white border-b border-gray-200">
  <div className="max-w-9xl mx-auto px-6 h-[10%] flex items-center gap-10">

  
  {/* ALL MENU */}
<div
  className="relative flex-shrink-0 "
  onMouseEnter={() => setShowAllMenu(true)}
  // onMouseLeave={() => setShowAllMenu(false)}
>
  <button className="flex items-center gap-2 px-3 py-2
                     text-[1rem] font-normal text-gray-800
                     hover:bg-gray-100 rounded-md">
    <Menu size={25} fontWeight={700} />
    All
  </button>

  {/* ALL CATEGORIES DROPDOWN */}
  <div
    className={`
      absolute left-0 top-full mt-2
      w-[320px]
      bg-white border border-gray-300
      shadow-2xl
      transition duration-200 ease-out
      ${
        showAllMenu
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-2 pointer-events-none"
      }
    `}
      onMouseEnter={() => setShowAllMenu(true)}
  onMouseLeave={() => setShowAllMenu(false)}
  >
    <div className="px-4 py-2 font-semibold border-b border-gray-300 bg-gray-50">
      All Categories
    </div>

    <div className="max-h-[70vh] overflow-y-auto">
      <AllCategoriesMegaMenu
        Categories={Categories}
        Shop={Shop}
        closeMenu={() => setShowAllMenu(false)}
      />
    </div>
  </div>
</div>




{/* REAL CATEGORIES */}
{Categories
  .slice(0,7)
  .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
  .map((cat) => {
    const hasChildren = cat.subCategories?.length > 0;

    return (
      <div
        key={cat._id}
        className="relative h-full flex items-center justify-center  "
        onMouseEnter={() => {setActiveCategory(cat),setShowAllMenu(false)}}
        onMouseLeave={() => setActiveCategory(null)}

      >
        {/* TOP CATEGORY */}
        <button
          onClick={() =>
            navigate(`/${Shop.shopUsername}/category/${cat.slug}`)
          }
          className="flex items-center gap-1 text-[1rem] font-[400]
                     text-gray-800 hover:text-black py-4 hover:font-semibold"
        >
          {cat.categoryName}
          {hasChildren && <span className="text-xs">▾</span>}
        </button>

        {/* MEGA MENU */}
 
        <AnimatePresence>
  {activeCategory?._id === cat._id && hasChildren && (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="absolute left-0 top-full w-[300px]
                 bg-white border shadow-2xl z-50 border-gray-300"
    >
     <div className="px-2 py-3">

              {/* Parent heading */}
              <h4 className="text-sm font-semibold text-green-900 mb-4">
                {cat.categoryName}
              </h4>

              {/* Sub categories grid */}
              <div className="grid grid-cols-1 gap-2">
                {cat.subCategories
                  .slice()
                  .sort(
                    (a, b) =>
                      (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
                  )
                  .map((sub) => (
                    <button
                      key={sub._id}
                      onClick={() =>
                        navigate(
                          `/${Shop.shopUsername}/category/${cat.slug}/${sub.slug}`
                        )
                      }
                      className="group flex items-center gap-3
                                 p-3 
                                 hover:bg-gray-200 transition group"
                    >
                      {/* IMAGE */}
                      <img
                        src={
                          sub.ImageType === "Upload_Image"
                            ? sub?.image?.url
                            : sub.ImageType === "Paste_Image_Address"
                            ? sub?.ImageAddress
                            : ""
                        }
                        alt={sub.categoryName}
                        className="w-12 h-12 object-cover rounded border border-gray-300 group-hover:scale-105"
                      />

                      {/* NAME */}
                      <span className="text-sm font-medium text-gray-700
                                       group-hover:text-black">
                        {sub.categoryName}
                      </span>
                    </button>
                  ))}
              </div>
            </div>
    </motion.div>
  )}
</AnimatePresence>
      </div>
    );
  })}

  </div>
</nav>




    }

    </>
  );
};

export default CategoryList;
