import { useContext, useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import axios from "axios";
import { AppContext } from "../../../../../../Context/Global_Context";
import { motion, AnimatePresence } from "framer-motion";

export default function FilterSidebar({ Shop, Categories = [], setProducts, Items }) {
  const { backendUrl } = useContext(AppContext);
const uniqueProductTypes = [
  ...new Set(Items.map((item) => item.productType)),
];
  const[productType,setProductType]=useState(uniqueProductTypes);
const [loading, setLoading] = useState(false);

// → ["Clothing", "Footwear", "Accessories"]

  const [open, setOpen] = useState({
    category: true,
    categoryType:true,
    size: false,
    price: false,
    color: false,
    discount: false,
  });


  const [selected, setSelected] = useState({
  categories: [],
  sizes: [],
  colors: [],
  discounts: [],
  categoryType: [],
});
console.log(selected)

// useEffect(() => {
//   setLoading(true);

//   if (!selected.categoryType || selected.categoryType.length === 0) {
//     setProducts(Items);
//     setLoading(false);
//     return;
//   }

//   const filtered = Items.filter((item) =>
//     selected.categoryType.includes(item.productType)
//   );

//   setProducts(filtered);
//   setLoading(false);
// }, [selected.categoryType, Items]);

  const toggle = (key) => setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleCheckbox = (type, value) => {
    setSelected((prev) => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter((v) => v !== value)
        : [...prev[type], value],
    }));
  };


const filterCategoryProduct = async () => {
  try {
    setLoading(true);

    if (!selected?.categories || selected.categories.length === 0) {
      setProducts(Items);
      setLoading(false);
      return;
    }

    const res = await axios.post(`${backendUrl}/api/item/filter-by-categories`, {
      categories: selected.categories,
      shopId: Shop._id,
    });

    setProducts(res.data.data);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    filterCategoryProduct();
  }, [selected?.categories, Items]);
  useEffect(() => {
  const filterProducts = async () => {
    setLoading(true);

    let filtered = [...Items];

    // --- CATEGORY (server-based) ---
    if (selected.categories.length > 0) {
      try {
        const res = await axios.post(`${backendUrl}/api/item/filter-by-categories`, {
          categories: selected.categories,
          shopId: Shop._id,
        });
        filtered = res.data.data;
      } catch (err) {
        console.error(err);
      }
    }

    // --- PRODUCT TYPE (local filter) ---
    if (selected.categoryType.length > 0) {
      filtered = filtered.filter((item) =>
        selected.categoryType.includes(item.productType)
      );
    }

    // --- SIZE / VARIANT FILTER ---
    if (selected.sizes.length > 0) {
      filtered = filtered.filter((item) => {
        if (item.productType === "Clothing" && item.sizes) {
          // clothing → match if any size matches
          return item.sizes.some((s) =>
            selected.sizes.includes(s.size || s)
          );
        }

        if (item.productType === "Footwear" && item.footwearVariants) {
          // footwear → match if any footwearVariants size matches
          return item.footwearVariants.some((v) =>
            selected.sizes.includes(v.size || v)
          );
        }

        if (item.productType === "Grocery" && item.variants) {
          // grocery → match if any variant unit matches
          return item.variants.some((v) =>
            selected.sizes.includes(v.unit || v)
          );
        }

        return false;
      });
    }

    // --- DONE ---
    setProducts(filtered);
    setLoading(false);
  };

  filterProducts();
}, [selected.categories, selected.categoryType, selected.sizes, Items]);

// You can extract from Items if you want it dynamic later.
const clothingSizes = ["S", "M", "L", "XL", "2XL", "3XL"];
const footwearSizes = ["6", "7", "8", "9", "10", "11"];
const groceryUnits = ["250g", "500g", "1kg", "2kg"];
const currentProductType = selected.categoryType[0] || null;

  return (
    <div
      className="
        sticky top-0
        h-[calc(100vh-2.5rem)]
        overflow-y-auto
        bg-white
        border-r border-gray-200
        p-4
        scrollbar-thin
        scrollbar-thumb-gray-400
        scrollbar-track-gray-100
      "
    >
      <h2 className="text-xl font-semibold mb-4">Filters</h2>
{loading && (
  <div className="flex justify-center py-2">
    <div className="w-5 h-5 border-2 border-gray-400 border-t-black rounded-full animate-spin"></div>
  </div>
)}

      {/* CATEGORY */}
      <div className="border-b border-gray-300 py-3">
        <button
          onClick={() => toggle("category")}
          className="w-full flex justify-between items-center text-sm font-semibold"
        >
          Category
          {open.category ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        <AnimatePresence>
          {open.category && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-3 space-y-4 overflow-hidden"
            >
              {Categories.map((cat, idx) => (
                <label
                  key={idx}
                  className="flex items-center gap-2 text-gray-700 text-sm cursor-pointer hover:text-black"
                >
                  <input
                    type="checkbox"
                    className="accent-black"
                    checked={selected.categories.includes(cat._id)}
                    onChange={() => handleCheckbox("categories", cat._id)}
                  />
                  {cat.categoryName}
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
  {/* ProductType */}
   {/* Product Type */}
<div className="border-b border-gray-300 py-3">
  <button
    onClick={() => toggle("categoryType")}
    className="w-full flex justify-between items-center text-sm font-semibold"
  >
    Product Type
    {open.categoryType ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
  </button>
  <AnimatePresence>
    {open.categoryType && (
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="mt-3 space-y-4 overflow-hidden"
      >
        {productType.map((type, idx) => (
          <label
            key={idx}
            className="flex items-center gap-2 text-gray-700 text-sm cursor-pointer hover:text-black"
          >
            <input
              type="checkbox"
              className="accent-black"
              checked={selected.categoryType.includes(type)}
              onChange={() => handleCheckbox("categoryType", type)}
            />
            {type}
          </label>
        ))}
      </motion.div>
    )}
  </AnimatePresence>
</div>

{/* SIZE / VARIANT / UNIT Section */}
<div className="border-b border-gray-300 py-3">
  <button
    onClick={() => toggle("size")}
    className="w-full flex justify-between items-center text-sm font-semibold"
  >
    {currentProductType === "Grocery"
      ? "Unit"
      : currentProductType === "Footwear"
      ? "Footwear Size"
      : "Size"}
    {open.size ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
  </button>

  <AnimatePresence>
    {open.size && (
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="mt-3 flex flex-wrap gap-2 overflow-hidden"
      >
        {/* Clothing */}
        {currentProductType === "Clothing" &&
          clothingSizes.map((size) => (
            <button
              key={size}
              onClick={() => handleCheckbox("sizes", size)}
              className={`px-3 py-1 border text-xs rounded-full transition-colors ${
                selected.sizes.includes(size)
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {size}
            </button>
          ))}

        {/* Footwear */}
        {currentProductType === "Footwear" &&
          footwearSizes.map((size) => (
            <button
              key={size}
              onClick={() => handleCheckbox("sizes", size)}
              className={`px-3 py-1 border text-xs rounded-full transition-colors ${
                selected.sizes.includes(size)
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {size}
            </button>
          ))}

        {/* Grocery */}
        {currentProductType === "Grocery" &&
          groceryUnits.map((unit) => (
            <button
              key={unit}
              onClick={() => handleCheckbox("sizes", unit)}
              className={`px-3 py-1 border text-xs rounded-full transition-colors ${
                selected.sizes.includes(unit)
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {unit}
            </button>
          ))}

        {/* Default fallback */}
        {!currentProductType && (
          <p className="text-gray-500 text-xs">Select a Product Type first</p>
        )}
      </motion.div>
    )}
  </AnimatePresence>
</div>

      {/* PRICE */}
      <div className="border-b border-gray-300 py-3">
        <button
          onClick={() => toggle("price")}
          className="w-full flex justify-between items-center text-sm font-semibold"
        >
          Price
          {open.price ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        <AnimatePresence>
          {open.price && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-3 space-y-2 text-sm overflow-hidden"
            >
              {["Under ₹500", "₹500 - ₹1000", "Above ₹1000"].map((p) => (
                <label key={p} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="accent-black"
                    onChange={() => handleCheckbox("price", p)}
                  />
                  {p}
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* COLOR */}
      <div className="border-b border-gray-300 py-3">
        <button
          onClick={() => toggle("color")}
          className="w-full flex justify-between items-center text-sm font-semibold"
        >
          Color
          {open.color ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        <AnimatePresence>
          {open.color && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-3 flex gap-2 flex-wrap overflow-hidden"
            >
              {["#000000", "#ffffff", "#ef4444", "#3b82f6", "#22c55e"].map((color) => (
                <div
                  key={color}
                  onClick={() => handleCheckbox("colors", color)}
                  className={`w-6 h-6 rounded-full border cursor-pointer ${
                    selected.colors.includes(color) ? "ring-2 ring-black" : ""
                  }`}
                  style={{ backgroundColor: color }}
                ></div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* DISCOUNT */}
      <div className="py-3">
        <button
          onClick={() => toggle("discount")}
          className="w-full flex justify-between items-center text-sm font-semibold"
        >
          Discounts
          {open.discount ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        <AnimatePresence>
          {open.discount && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-3 space-y-2 text-sm overflow-hidden"
            >
              {["10% and above", "20% and above", "30% and above"].map((d) => (
                <label key={d} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="accent-black"
                    onChange={() => handleCheckbox("discounts", d)}
                  />
                  {d}
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
