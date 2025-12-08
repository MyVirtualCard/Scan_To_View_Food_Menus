import { useContext, useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import axios from "axios";
import { AppContext } from "../../../../../../Context/Global_Context";

export default function FilterSidebar({ Shop, Categories = [],setProducts,Items }) {
  let { backendUrl } = useContext(AppContext);
  const [open, setOpen] = useState({
    category: true,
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
  });

  const toggle = (key) => {
    setOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };
 let filterCategoryProduct = async () => {
  try {
    // ✅ If no categories selected → show all products
    if (!selected?.categories || selected.categories.length === 0) {
      setProducts(Items);
      return;
    }

    // ✅ Else call API to filter
    const res = await axios.post(
      `${backendUrl}/api/item/filter-by-categories`,
      {
        categories: selected.categories,
        shopId: Shop._id,
      }
    );

    setProducts(res.data.data);
    console.log(res.data.data)
  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  filterCategoryProduct();
}, [selected?.categories, Items]);


  const handleCheckbox = (type, value) => {
    setSelected((prev) => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter((v) => v !== value)
        : [...prev[type], value],
    }));
  };
  return (
    <div className="w-full h-full bg-white p-3 border-r border-gray-200 sticky top-0">
      <h2 className="text-xl font-semibold mb-4">Filters</h2>

      {/* CATEGORY */}
      <div className="border-b border-gray-400  py-3">
        <button
          onClick={() => toggle("category")}
          className="w-full flex justify-between items-center text-sm font-semibold"
        >
          Category
          {open.category ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {open.category && (
          <div className="mt-3 space-y-4">
            {Categories.map((cat, idx) => (
              <label
                key={idx}
                className="flex items-center gap-2 text-sm font-normal cursor-pointer hover:text-black"
              >
                <input
                  type="checkbox"
                  className="accent-black"
                  checked={selected.categories.includes(cat._id)}
                  onChange={() =>
                    handleCheckbox("categories", cat._id)
                  }
                />
                {cat.categoryName}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* SIZE */}
      <div className="border-b border-gray-400  py-3">
        <button
          onClick={() => toggle("size")}
          className="w-full flex justify-between items-center text-sm font-semibold"
        >
          Size
          {open.size ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {open.size && (
          <div className="mt-3 flex flex-wrap gap-2">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <button
                key={size}
                onClick={() => handleCheckbox("sizes", size)}
                className={`px-3 py-1 border text-xs rounded-full ${
                  selected.sizes.includes(size)
                    ? "bg-black text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* PRICE */}
      <div className="border-b border-gray-400  py-3">
        <button
          onClick={() => toggle("price")}
          className="w-full flex justify-between items-center text-sm font-semibold"
        >
          Price
          {open.price ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {open.price && (
          <div className="mt-3 space-y-2 text-sm">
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
          </div>
        )}
      </div>

      {/* COLOR */}
      <div className="border-b border-gray-400  py-3">
        <button
          onClick={() => toggle("color")}
          className="w-full flex justify-between items-center text-sm font-semibold"
        >
          Color
          {open.color ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {open.color && (
          <div className="mt-3 flex gap-2 flex-wrap">
            {["#000000", "#ffffff", "#ef4444", "#3b82f6", "#22c55e"].map(
              (color) => (
                <div
                  key={color}
                  onClick={() => handleCheckbox("colors", color)}
                  className={`w-6 h-6 rounded-full border cursor-pointer ${
                    selected.colors.includes(color) ? "ring-2 ring-black" : ""
                  }`}
                  style={{ backgroundColor: color }}
                ></div>
              )
            )}
          </div>
        )}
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

        {open.discount && (
          <div className="mt-3 space-y-2 text-sm">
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
          </div>
        )}
      </div>
    </div>
  );
}
