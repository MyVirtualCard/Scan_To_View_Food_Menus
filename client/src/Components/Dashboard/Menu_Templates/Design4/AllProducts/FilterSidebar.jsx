import { useContext, useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import axios from "axios";
import { AppContext } from "../../../../../../Context/Global_Context";
import { motion, AnimatePresence } from "framer-motion";

export default function FilterSidebar({ Shop, Categories = [], setProducts, Items }) {
  const { backendUrl } = useContext(AppContext);

  // --- STATE ---
  const [loading, setLoading] = useState(false);
  const [productSizes, setProductSizes] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState([0, 10000]);
  const [priceRange, setPriceRange] = useState([0, 10000]);

  const [open, setOpen] = useState({
    category: true,
    categoryType: true,
    size: false,
    price: false,
    discount: false,
  });

  const [selected, setSelected] = useState({
    categories: [],
    categoryType: [],
    sizes: [],
    discounts: [],
  });

  const uniqueProductTypes = [...new Set(Items.map((item) => item.productType))];
  const [productType] = useState(uniqueProductTypes);

  // --- HELPERS ---
  const toggle = (key) => setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleCheckbox = (type, value) => {
    setSelected((prev) => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter((v) => v !== value)
        : [...prev[type], value],
    }));
  };

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // --- PRICE HELPERS ---
  const extractPrices = (items) => {
    const allPrices = [];
    items.forEach((item) => {
      const addPrices = (list) =>
        list.forEach((v) => {
          const p = Number(v.offerPrice || v.price);
          if (!isNaN(p)) allPrices.push(p);
        });

      if (item.productType === "Clothing" && item.sizes) addPrices(item.sizes);
      else if (item.productType === "Footwear" && item.footwearVariants) addPrices(item.footwearVariants);
      else if (item.productType === "Grocery" && item.variants) addPrices(item.variants);
      else {
        const p = Number(item.offerPrice || item.price);
        if (!isNaN(p)) allPrices.push(p);
      }
    });
    return allPrices;
  };

  const extractVariantPrices = (item) => {
    if (item.productType === "Clothing" && item.sizes)
      return item.sizes.map((s) => Number(s.offerPrice || s.price || 0));
    if (item.productType === "Footwear" && item.footwearVariants)
      return item.footwearVariants.map((v) => Number(v.offerPrice || v.price || 0));
    if (item.productType === "Grocery" && item.variants)
      return item.variants.map((v) => Number(v.offerPrice || v.price || 0));
    return [Number(item.offerPrice || item.price || 0)];
  };

  const extractVariantDiscounts = (item) => {
    let discounts = [];
    const calc = (p, o) => (p && o ? Math.round(((p - o) / p) * 100) : 0);

    if (item.productType === "Clothing" && item.sizes)
      discounts = item.sizes.map((s) => calc(Number(s.price), Number(s.offerPrice)));
    else if (item.productType === "Footwear" && item.footwearVariants)
      discounts = item.footwearVariants.map((v) => calc(Number(v.price), Number(v.offerPrice)));
    else if (item.productType === "Grocery" && item.variants)
      discounts = item.variants.map((v) => calc(Number(v.price), Number(v.offerPrice)));
    else discounts = [calc(Number(item.price), Number(item.offerPrice))];

    return discounts.filter((x) => x > 0);
  };

  // --- INITIALIZE PRICE RANGE ---
  useEffect(() => {
    if (!Items || !Items.length) return;
    const prices = extractPrices(Items);
    if (!prices.length) return;

    const min = Math.min(...prices);
    const max = Math.max(...prices);
    setPriceRange([min, max]);
    setSelectedPrice([min, max]);
  }, [Items, selected.categoryType]);

  // --- SAFE SLIDER HANDLERS ---
  const handleMinChange = (e) => {
    const newMin = +e.target.value;
    if (newMin <= selectedPrice[1]) setSelectedPrice([newMin, selectedPrice[1]]);
  };

  const handleMaxChange = (e) => {
    const newMax = +e.target.value;
    if (newMax >= selectedPrice[0]) setSelectedPrice([selectedPrice[0], newMax]);
  };

  // --- FILTER LOGIC ---
  useEffect(() => {
    const filterProducts = async () => {
      setLoading(true);
      let filtered = [...Items];

      // CATEGORY (Server-Based)
      if (selected.categories.length > 0) {
        try {
          const res = await axios.post(`${backendUrl}/api/item/filter-by-categories`, {
            categories: selected.categories,
            shopId: Shop._id,
          });
          filtered = res.data.data;
        } catch (err) {
          console.error("Category filter error:", err);
        }
      }

      // PRODUCT TYPE
      if (selected.categoryType.length > 0) {
        filtered = filtered.filter((item) =>
          selected.categoryType.includes(item.productType)
        );
      }

      // SIZE / UNIT
      if (selected.sizes.length > 0) {
        filtered = filtered.filter((item) => {
          if (item.productType === "Clothing" && item.sizes)
            return item.sizes.some((s) => selected.sizes.includes(s.size || s));
          if (item.productType === "Footwear" && item.footwearVariants)
            return item.footwearVariants.some((v) => selected.sizes.includes(v.size || v));
          if (item.productType === "Grocery" && item.variants)
            return item.variants.some((v) => selected.sizes.includes(v.unit || v));
          return false;
        });
      }

      // DISCOUNTS
      if (selected.discounts.length > 0) {
        const thresholds = selected.discounts.map((label) =>
          parseInt(label.replace("% and above", "").trim())
        );
        filtered = filtered.filter((item) => {
          const discounts = extractVariantDiscounts(item);
          return discounts.some((d) => thresholds.some((t) => d >= t));
        });
      }

      // PRICE RANGE
      if (selectedPrice && selectedPrice.length === 2) {
        filtered = filtered.filter((item) => {
          const prices = extractVariantPrices(item);
          return prices.some((p) => p >= selectedPrice[0] && p <= selectedPrice[1]);
        });
      }

      // FINAL: shuffle + apply
      setProducts(shuffleArray(filtered));
      setLoading(false);
    };

    filterProducts();
  }, [
    selected.categories,
    selected.categoryType,
    selected.sizes,
    selected.discounts,
    selectedPrice,
    Items,
  ]);

  // --- UPDATE AVAILABLE SIZES BASED ON PRODUCT TYPE ---
  useEffect(() => {
    if (!selected.categoryType.length) return setProductSizes([]);
    const type = selected.categoryType[0];

    const mapSizes = (arr, key) =>
      [...new Set(arr.flatMap((i) => i[key]?.map((v) => v.size || v.unit || v) || []))].filter(Boolean);

    if (type === "Clothing")
      setProductSizes(mapSizes(Items.filter((i) => i.productType === "Clothing"), "sizes"));
    else if (type === "Footwear")
      setProductSizes(mapSizes(Items.filter((i) => i.productType === "Footwear"), "footwearVariants"));
    else if (type === "Grocery")
      setProductSizes(mapSizes(Items.filter((i) => i.productType === "Grocery"), "variants"));
  }, [selected.categoryType, Items]);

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

{/* SIZE / UNIT FILTER */}
<div className="border-b border-gray-300 py-3">
  <button
    onClick={() => toggle("size")}
    className="w-full flex justify-between items-center text-sm font-semibold"
  >
    {selected.categoryType[0] === "Grocery"
      ? "Unit"
      : selected.categoryType[0] === "Footwear"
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
        {productSizes.length > 0 ? (
          productSizes.map((size) => (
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
          ))
        ) : (
          <p className="text-xs text-gray-400">
            {selected.categoryType.length === 0
              ? "Select a Product Type first"
              : "No sizes or units available"}
          </p>
        )}
      </motion.div>
    )}
  </AnimatePresence>
</div>

{/* PRICE FILTER */}
<div className="border-b border-gray-200 py-4">
  <button
    onClick={() => toggle("price")}
    className="w-full flex justify-between items-center text-sm font-semibold text-gray-800 hover:text-black transition-colors"
  >
    <div className="flex items-center gap-2">
      <span className="text-[15px]">Price Range </span>
    </div>
    {open.price ? (
      <ChevronUp size={18} className="text-gray-500 group-hover:text-black" />
    ) : (
      <ChevronDown size={18} className="text-gray-500 group-hover:text-black" />
    )}
  </button>

  <AnimatePresence>
    {open.price && (
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="mt-4 overflow-hidden"
      >
        {/* Price Labels */}
        <div className="flex justify-between text-xs text-gray-800 font-medium mb-2">
          <span className="px-2 py-[2px] bg-gray-300 rounded-sm border border-gray-300">
            ₹{selectedPrice[0]}
          </span>
          <span className="px-2 py-[2px] bg-gray-300 rounded-sm border border-gray-300">
            ₹{selectedPrice[1]}
          </span>
        </div>

        {/* Dual Range Slider */}
<div className="relative flex flex-col space-y-2">
  <input
    type="range"
    min={priceRange[0]}
    max={priceRange[1]}
    step="1"
    value={selectedPrice[0]}
    onChange={handleMinChange}
    className="range-input"
    style={{
      background: `linear-gradient(to right, 
        #e5e7eb ${((selectedPrice[0] - priceRange[0]) / (priceRange[1] - priceRange[0])) * 100}%,
        #222 ${((selectedPrice[0] - priceRange[0]) / (priceRange[1] - priceRange[0])) * 100}%,
        #222 ${((selectedPrice[1] - priceRange[0]) / (priceRange[1] - priceRange[0])) * 100}%,
        #e5e7eb ${((selectedPrice[1] - priceRange[0]) / (priceRange[1] - priceRange[0])) * 100}%)`,
    }}
  />
  <input
    type="range"
    min={priceRange[0]}
    max={priceRange[1]}
    step="1"
    value={selectedPrice[1]}
    onChange={handleMaxChange}
    className="range-input"
    style={{
      background: `linear-gradient(to right, 
        #e5e7eb ${((selectedPrice[0] - priceRange[0]) / (priceRange[1] - priceRange[0])) * 100}%,
        #222 ${((selectedPrice[0] - priceRange[0]) / (priceRange[1] - priceRange[0])) * 100}%,
        #222 ${((selectedPrice[1] - priceRange[0]) / (priceRange[1] - priceRange[0])) * 100}%,
        #e5e7eb ${((selectedPrice[1] - priceRange[0]) / (priceRange[1] - priceRange[0])) * 100}%)`,
    }}
  />
</div>


        {/* Reset + Active Range */}
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={() => setSelectedPrice(priceRange)}
            className="text-xs text-gray-500 hover:text-black underline underline-offset-2 transition-colors"
          >
            Reset
          </button>
          <span className="text-[13px] font-semibold text-gray-700 bg-gray-100 px-2 py-[2px] rounded-md border border-gray-200">
            ₹{selectedPrice[0]} – ₹{selectedPrice[1]}
          </span>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
</div>

   {/* DISCOUNT FILTER */}
<div className="border-b border-gray-200 py-4">
  <button
    onClick={() => toggle("discount")}
    className="w-full flex justify-between items-center text-sm font-semibold text-gray-800 hover:text-black transition-colors"
  >
    <div className="flex items-center gap-2">
      <span>Discounts</span>
    </div>
    {open.discount ? (
      <ChevronUp size={18} className="text-gray-500 group-hover:text-black" />
    ) : (
      <ChevronDown size={18} className="text-gray-500 group-hover:text-black" />
    )}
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
        {["10% and above", "20% and above", "30% and above", "50% and above"].map((d) => (
          <label
            key={d}
            className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-black transition-colors"
          >
            <input
              type="checkbox"
              className="accent-black"
              checked={selected.discounts.includes(d)}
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
