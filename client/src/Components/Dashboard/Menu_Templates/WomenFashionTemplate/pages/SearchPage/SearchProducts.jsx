// import { Search, X, Loader2, HomeIcon } from "lucide-react";
// import { useState, useEffect, useRef, useContext } from "react";
// import { useOutletContext, useParams } from "react-router-dom";
// import axios from "axios";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import ProductCard from "../ProductCardDesign/ProductCard";
// import { ArrowLeft } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { House } from "lucide-react";
// import { BsBack } from "react-icons/bs";
// import { HiHomeModern } from "react-icons/hi2";
// import { BiHomeAlt } from "react-icons/bi";

// export default function SearchProducts() {
//   const { backendUrl, shop } = useContext(AppContext);
//   const { Shop, Items, Categories } = useOutletContext();
//   const { shopUsername } = useParams();
//   const navigate = useNavigate();
//   const inputRef = useRef(null);
//   const [search, setSearch] = useState("");
//   const [products, setProducts] = useState([]);
//   const [suggestions, setSuggestions] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [showSuggestions, setShowSuggestions] = useState(false);

//   const [openVariantId, setOpenVariantId] = useState(null);
//   useEffect(() => {
//     inputRef.current?.focus();
//   }, []);

//   useEffect(() => {
//     if (!search.trim()) {
//       setProducts([]);
//       setSuggestions([]);
//       return;
//     }

//     const timer = setTimeout(async () => {
//       try {
//         setLoading(true);

//         const res = await axios.get(
//           `${backendUrl}/api/item/search/${shopUsername}?q=${search}`,
//         );

//         const uniqueProducts = Array.from(
//           new Map(
//             (res.data.items || []).map((item) => [item._id, item]),
//           ).values(),
//         );

//         setProducts(uniqueProducts);

//         setSuggestions(
//           uniqueProducts
//             .slice(0, 6)
//             .map((item) => item.itemName || item.productName),
//         );
//       } catch (error) {
//         console.error(error);
//       } finally {
//         setLoading(false);
//       }
//     }, 250);

//     return () => clearTimeout(timer);
//   }, [search, backendUrl, shopUsername]);
//   const [recentSearches, setRecentSearches] = useState(
//     JSON.parse(localStorage.getItem("recentSearches")) || [],
//   );
//   const saveRecentSearch = (term) => {
//     const updated = [term, ...recentSearches.filter((s) => s !== term)].slice(
//       0,
//       8,
//     );

//     setRecentSearches(updated);

//     localStorage.setItem("recentSearches", JSON.stringify(updated));
//   };
//   const removeRecentSearch = (term) => {
//     const updated = recentSearches.filter((item) => item !== term);

//     setRecentSearches(updated);

//     localStorage.setItem("recentSearches", JSON.stringify(updated));
//   };
//   return (
//     <div className="min-h-screen bg-gray-50 max-w-8xl mx-auto">
//       {/* Search Header */}
//       <div className="sticky top-0 z-50 bg-white border-b border-gray-300 px-2 py-2">
//         <div className="flex items-start justify-between gap-2 mb-3">
//           <div className="px-0 pt-0 pb-2 flex flex-col justify-start place-items-start">
//             <h1 className="text-lg font-bold text-gray-900">
//               Discover Products
//             </h1>

//             <p className="text-xs text-gray-500 mt-1">
//               Search from thousands of products across categories
//             </p>
//           </div>

//           <button
//             onClick={() => navigate(-1)}
//             className="p-2 rounded-full hover:bg-gray-100 cursor-pointer sm:hidden"
//           >
//             <BiHomeAlt size={30} />
//           </button>
//         </div>

//         <div className="flex items-center gap-2 mb-3">
//           <div className="flex-1 relative">
//             {/* Search Input */}
//             <Search
//               size={18}
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//             />

//             <input
//               ref={inputRef}
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 setShowSuggestions(true);
//               }}
//               placeholder="Search products..."
//               className="w-full h-12 rounded-full border border-gray-300 pl-10 pr-12 text-sm focus:outline-none  focus:border-green-600"
//             />

//             {loading ? (
//               <Loader2
//                 size={18}
//                 className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-gray-500"
//               />
//             ) : (
//               search && (
//                 <button
//                   onClick={() => {
//                     setSearch("");
//                     setProducts([]);
//                     setSuggestions([]);
//                     setShowSuggestions(false);
//                     inputRef.current?.focus();
//                   }}
//                   className="absolute right-4 top-1/2 -translate-y-1/2"
//                 >
//                   <X size={18} className="text-gray-500" />
//                 </button>
//               )
//             )}
//           </div>
//         </div>

//         <div className="relative"></div>

//         {/* Suggestions */}
//         {showSuggestions && search && suggestions.length > 0 && (
//           <div className="mt-2 bg-white rounded-sm overflow-hidden">
//             {suggestions.map((suggestion, index) => (
//               <button
//                 key={index}
//                 onClick={() => {
//                   setSearch(suggestion);
//                   setShowSuggestions(false);
//                   saveRecentSearch(suggestion);
//                 }}
//                 className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 border-b border-gray-200 last:border-b-0"
//               >
//                 <div className="flex items-center gap-2">
//                   <Search size={14} className="text-gray-400" />
//                   {suggestion.slice(0, 40)}
//                 </div>
//               </button>
//             ))}
//           </div>
//         )}

//         {recentSearches.length > 0 && (
//           <div className="mt-4 w-full max-w-md">
//             <div className="flex items-center justify-between mb-3">
//               <p className="text-xs font-medium text-gray-400">
//                 RECENT SEARCHES
//               </p>

//               <button
//                 onClick={() => {
//                   setRecentSearches([]);
//                   localStorage.removeItem("recentSearches");
//                 }}
//                 className="text-xs text-red-500 hover:text-red-600"
//               >
//                 Clear All
//               </button>
//             </div>

//             <div className="flex flex-wrap justify-start gap-2">
//               {recentSearches.map((item) => (
//                 <div
//                   key={item}
//                   className="flex items-center bg-gray-200 rounded-full overflow-hidden"
//                 >
//                   <button
//                     onClick={() => {
//                       setSearch(item);
//                       setShowSuggestions(false);
//                     }}
//                     className="px-3 py-2 text-sm hover:bg-gray-300"
//                   >
//                     {item.slice(0, 50)}
//                   </button>

//                   <button
//                     onClick={() => removeRecentSearch(item)}
//                     className="px-2 hover:bg-red-100"
//                   >
//                     <X size={14} />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       <div className="px-3 py-4">
//         {!search ? (
//           <div className="flex flex-col items-center justify-center py-20 text-center">
//             <div className="relative">
//               <Search size={80} className="text-green-600 animate-pulse" />

//               <div className="absolute inset-0 rounded-full border-2 border-green-200 animate-ping" />
//             </div>

//             <h2 className="mt-6 text-lg font-semibold text-gray-800">
//               Search Products
//             </h2>

//             <p className="mt-2 max-w-xs text-sm text-gray-500">
//               Find {shop[0]?.type || shop?.type} based products from this store.
//             </p>
//           </div>
//         ) : (
//           <>
//             <div className="mb-3 text-sm text-gray-500">
//               {products.length} products found
//             </div>

//             {loading && (
//               <div className="grid grid-cols-2 gap-3">
//                 {[...Array(6)].map((_, i) => (
//                   <div
//                     key={i}
//                     className="h-60 rounded-xl bg-gray-200 animate-pulse"
//                   />
//                 ))}
//               </div>
//             )}

//             {!loading && products.length === 0 && (
//               <div className="text-center py-16">
//                 <Search size={50} className="mx-auto text-gray-300" />

//                 <h3 className="mt-4 font-medium text-gray-700">
//                   No products found
//                 </h3>

//                 <p className="mt-2 text-sm text-gray-500">
//                   Try searching with a different keyword
//                 </p>
//               </div>
//             )}

//             {!loading && products.length > 0 && (
//               <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
//                 {products.map((item) => (
//                   <ProductCard
//                     key={item._id}
//                     item={item}
//                     Categories={Categories}
//                     openVariantId={openVariantId}
//                     setOpenVariantId={setOpenVariantId}
//                     Shop={Shop}
//                   />
//                 ))}
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

import {
  Search,
  X,
  Loader2,
  Clock3,
  ArrowUpRight,
  TrendingUp,
  Sparkles,
  ShoppingBag,
  AlertCircle,
  History,
} from "lucide-react";
import { useState, useEffect, useRef, useContext } from "react";
import { useOutletContext, useParams, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import axios from "axios";

import { AppContext } from "../../../../../../../Context/Global_Context";
import ProductCard from "../ProductCardDesign/ProductCard";

const MAX_RECENT_SEARCHES = 8;

const getProductName = (item) =>
  item?.itemName || item?.productName || item?.name || "Product";

const SearchProducts = () => {
  const { backendUrl, shop } = useContext(AppContext);
  const { Shop, Categories } = useOutletContext();
  const { shopUsername } = useParams();
  const navigate = useNavigate();

  const inputRef = useRef(null);
  const searchContainerRef = useRef(null);

  const storageKey = `recentSearches_${shopUsername || "default"}`;

  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [openVariantId, setOpenVariantId] = useState(null);

  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "[]");
    } catch {
      return [];
    }
  });

  const shopType = Array.isArray(shop) ? shop[0]?.type : shop?.type;

  // Focus search input when page opens
  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 150);
    return () => clearTimeout(timer);
  }, []);

  // Load recent searches separately for each shop
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      setRecentSearches(Array.isArray(saved) ? saved : []);
    } catch {
      setRecentSearches([]);
    }
  }, [storageKey]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Live search with debounce and request cancellation
  useEffect(() => {
    const query = search.trim();

    if (!query) {
      setProducts([]);
      setSuggestions([]);
      setLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();

    setLoading(true);
    setError("");
    setProducts([]);
    setSuggestions([]);

    const timer = setTimeout(async () => {
      try {
        const res = await axios.get(
          `${backendUrl}/api/item/search/${encodeURIComponent(shopUsername)}`,
          {
            params: { q: query },
            signal: controller.signal,
          },
        );

        if (controller.signal.aborted) return;

        const uniqueProducts = Array.from(
          new Map(
            (res.data?.items || [])
              .filter((item) => item?._id)
              .map((item) => [item._id, item]),
          ).values(),
        );

        setProducts(uniqueProducts);

        setSuggestions(
          uniqueProducts.slice(0, 6).map((item) => getProductName(item)),
        );
      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          console.error("Product search failed:", err);
          setError("Unable to search products. Please try again.");
          setProducts([]);
          setSuggestions([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, backendUrl, shopUsername]);

  const saveRecentSearch = (term) => {
    const value = term.trim();
    if (!value) return;

    const updated = [
      value,
      ...recentSearches.filter(
        (item) => item.toLowerCase() !== value.toLowerCase(),
      ),
    ].slice(0, MAX_RECENT_SEARCHES);

    setRecentSearches(updated);

    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch (err) {
      console.error("Unable to save recent searches:", err);
    }
  };

  const removeRecentSearch = (term) => {
    const updated = recentSearches.filter((item) => item !== term);

    setRecentSearches(updated);

    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch (err) {
      console.error("Unable to update recent searches:", err);
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);

    try {
      localStorage.removeItem(storageKey);
    } catch (err) {
      console.error("Unable to clear recent searches:", err);
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();

    if (!search.trim()) return;

    saveRecentSearch(search);
    setShowSuggestions(false);
    inputRef.current?.blur();
  };

  const handleSuggestionClick = (value) => {
    setSearch(value);
    saveRecentSearch(value);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const handleClearSearch = () => {
    setSearch("");
    setProducts([]);
    setSuggestions([]);
    setError("");
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const showRecentSearches = !search.trim() && recentSearches.length > 0;
  const showSuggestionPanel =
    showSuggestions && search.trim() && suggestions.length > 0;

  return (
    <div className="min-h-screen bg-[#f7f9f6] text-slate-800">
      {/* Search Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto w-full max-w-[1600px] px-3 py-3 sm:px-5 lg:px-8">
          {/* Heading */}
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#edf4e8] text-[#63854a]">
                  <ShoppingBag size={17} />
                </div>

                <h1 className="truncate text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                  Discover Products
                </h1>
              </div>

              <p className="ml-10 mt-0.5 text-[11px] text-slate-500 sm:text-xs">
                Find exactly what you are looking for
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-[#63854a] hover:bg-[#edf4e8] hover:text-[#63854a] active:scale-95"
            >
              <ArrowUpRight size={18} className="rotate-[-135deg]" />
            </button>
          </div>

          {/* Search Input */}
          <div ref={searchContainerRef} className="relative">
            <form
              onSubmit={handleSearchSubmit}
              className={`relative flex gap-4 h-12 items-center rounded-md border bg-[#f8faf7] transition-all duration-200 ${
                showSuggestions && search
                  ? "border-[#63854a] shadow-[0_0_0_3px_rgba(99,133,74,0.10)]"
                  : "border-slate-300 hover:border-slate-300"
              }`}
            >
              <Search size={19} className="ml-4 shrink-0 text-[#63854a]" />

              <input
                ref={inputRef}
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setShowSuggestions(false);
                    inputRef.current?.blur();
                  }
                }}
                placeholder="Search products, brands..."
                autoComplete="off"
                className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm font-medium text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400"
              />

              {search && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="mr-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
                >
                  <X size={17} />
                </button>
              )}

              <button
                type="submit"
                disabled={!search.trim()}
                className="mr-1.5 flex h-9 shrink-0 items-center gap-1.5 rounded-md bg-[#63854a] px-3 text-xs font-bold text-white transition hover:bg-[#506f3b] disabled:cursor-not-allowed disabled:opacity-40 sm:px-5 sm:text-sm"
              >
                {loading ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Search size={15} />
                )}
                <span className="hidden sm:inline">Search</span>
              </button>
            </form>

            {/* Live Suggestions */}
            <AnimatePresence>
              {showSuggestionPanel && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
                >
                  <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                    Matching products
                  </div>

                  {suggestions.map((suggestion, index) => (
                    <button
                      key={`${suggestion}-${index}`}
                      type="button"
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-sm text-slate-700 transition hover:bg-[#f1f6ed] hover:text-[#506f3b]"
                    >
                      <Search size={15} className="shrink-0 text-slate-400" />

                      <span className="min-w-0 flex-1 truncate font-medium">
                        {suggestion}
                      </span>

                      <ArrowUpRight
                        size={15}
                        className="shrink-0 text-slate-400"
                      />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1600px] px-2 py-2 sm:px-5 sm:py-6 lg:px-8">
        {/* Empty Search State */}
        {!search.trim() && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#e3ebdc] bg-white px-5 py-10 text-center shadow-sm sm:px-10 sm:py-14">
              <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#edf4e8] blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-[#f1f6ed] blur-3xl" />

              <div className="relative">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-[28px] bg-[#edf4e8] text-[#63854a] shadow-inner sm:h-24 sm:w-24"
                >
                  <Search size={38} strokeWidth={1.7} />
                </motion.div>

                <div className="mt-6 flex items-center justify-center gap-2">
                  <Sparkles size={15} className="text-[#80ab5e]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#63854a]">
                    Find something you love
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  What are you looking for?
                </h2>

                <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-slate-500 sm:text-sm">
                  Search through our collection of products and discover
                  something perfect for you.
                </p>

                {shopType && (
                  <p className="mt-3 text-xs font-medium text-[#63854a]">
                    Explore {shopType} products
                  </p>
                )}
              </div>
            </div>

            {/* Recent Searches */}
            {showRecentSearches && (
              <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <History size={16} className="text-[#63854a]" />
                    <h3 className="text-sm font-bold text-slate-800">
                      Recent searches
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={clearRecentSearches}
                    className="text-[11px] font-semibold text-rose-500 transition hover:text-rose-700"
                  >
                    Clear all
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((item) => (
                    <div
                      key={item}
                      className="flex max-w-full items-center overflow-hidden rounded-full border border-slate-200 bg-slate-50 transition hover:border-[#b8cda9] hover:bg-[#f1f6ed]"
                    >
                      <button
                        type="button"
                        onClick={() => handleSuggestionClick(item)}
                        className="flex min-w-0 items-center gap-2 py-2 pl-3 pr-2 text-xs font-medium text-slate-600"
                      >
                        <Clock3 size={13} className="shrink-0 text-slate-400" />
                        <span className="max-w-[150px] truncate sm:max-w-[220px]">
                          {item}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => removeRecentSearch(item)}
                        aria-label={`Remove ${item}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center text-slate-400 transition hover:bg-rose-50 hover:text-rose-500"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Search Tips */}
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-dashed border-slate-200 p-4">
              <TrendingUp
                size={17}
                className="mt-0.5 shrink-0 text-[#63854a]"
              />
              <div>
                <p className="text-xs font-bold text-slate-700">Search tip</p>
                <p className="mt-1 text-[11px] leading-5 text-slate-500">
                  Try a product name, brand, or keyword to find matching
                  products faster.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Search Results */}
        {search.trim() && (
          <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#63854a]">
                  Search results
                </p>

                <h2 className="mt-1 truncate text-base font-extrabold text-slate-900 sm:text-lg">
                  Results for "{search.trim()}"
                </h2>

                {!loading && !error && (
                  <p className="mt-1 text-xs text-slate-500">
                    {products.length}{" "}
                    {products.length === 1 ? "product" : "products"} found
                  </p>
                )}
              </div>

              {!loading && products.length > 0 && (
                <span className="rounded-full bg-[#edf4e8] px-3 py-1.5 text-[10px] font-bold text-[#63854a]">
                  {products.length} RESULTS
                </span>
              )}
            </div>

            {/* Loading Skeleton */}
            {loading && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                {Array.from({ length: 10 }).map((_, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-sm"
                  >
                    <div className="aspect-square animate-pulse rounded-xl bg-slate-100" />
                    <div className="mt-3 h-3 w-4/5 animate-pulse rounded-full bg-slate-100" />
                    <div className="mt-2 h-3 w-2/5 animate-pulse rounded-full bg-slate-100" />
                    <div className="mt-4 h-9 animate-pulse rounded-xl bg-slate-100" />
                  </div>
                ))}
              </div>
            )}

            {/* Error State */}
            {!loading && error && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-rose-100 bg-white px-5 py-12 text-center"
              >
                <AlertCircle size={36} className="mx-auto text-rose-400" />
                <h3 className="mt-4 text-sm font-bold text-slate-800">
                  Something went wrong
                </h3>
                <p className="mt-2 text-xs text-slate-500">{error}</p>

                <button
                  type="button"
                  onClick={() => setSearch((value) => `${value} `)}
                  className="mt-5 rounded-md bg-[#63854a] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#506f3b]"
                >
                  Try again
                </button>
              </motion.div>
            )}

            {/* No Results */}
            {!loading && !error && products.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center shadow-sm"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <Search size={29} />
                </div>

                <h3 className="mt-5 text-base font-bold text-slate-800">
                  No products found
                </h3>

                <p className="mx-auto mt-2 max-w-xs text-xs leading-5 text-slate-500">
                  We couldn't find any products matching "{search}". Try another
                  keyword or check your spelling.
                </p>

                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="mt-5 rounded-md bg-[#63854a] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#506f3b]"
                >
                  Clear search
                </button>
              </motion.div>
            )}

            {/* Product Grid */}
            {!loading && !error && products.length > 0 && (
              <motion.div
                layout
                className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
              >
                <AnimatePresence>
                  {products.map((item, index) => (
                    <motion.div
                      key={item._id}
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{
                        duration: 0.22,
                        delay: Math.min(index * 0.025, 0.2),
                      }}
                      className="min-w-0"
                    >
                      <ProductCard
                        item={item}
                        Categories={Categories}
                        openVariantId={openVariantId}
                        setOpenVariantId={setOpenVariantId}
                        Shop={Shop}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </section>
        )}
      </main>
    </div>
  );
};

export default SearchProducts;
