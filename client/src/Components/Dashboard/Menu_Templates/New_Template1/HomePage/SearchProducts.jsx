import { Search, X, Loader2, HomeIcon } from "lucide-react";
import { useState, useEffect, useRef, useContext } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../../../../../Context/Global_Context";
import { OffersProductCard } from "../ProductCardDesigns/OffersProductCard";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { House } from "lucide-react";
import { BsBack } from "react-icons/bs";
import { HiHomeModern } from "react-icons/hi2";
import { BiHomeAlt } from "react-icons/bi";

export default function SearchProducts() {
  const { backendUrl, shop } = useContext(AppContext);
  const { Shop, Items, Categories } = useOutletContext();
  const { shopUsername } = useParams();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [openVariantId, setOpenVariantId] = useState(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setProducts([]);
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `${backendUrl}/api/item/search/${shopUsername}?q=${search}`,
        );

        const uniqueProducts = Array.from(
          new Map(
            (res.data.items || []).map((item) => [item._id, item]),
          ).values(),
        );

        setProducts(uniqueProducts);

        setSuggestions(
          uniqueProducts
            .slice(0, 6)
            .map((item) => item.itemName || item.productName),
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [search, backendUrl, shopUsername]);
  const [recentSearches, setRecentSearches] = useState(
    JSON.parse(localStorage.getItem("recentSearches")) || [],
  );
  const saveRecentSearch = (term) => {
    const updated = [term, ...recentSearches.filter((s) => s !== term)].slice(
      0,
      8,
    );

    setRecentSearches(updated);

    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };
  const removeRecentSearch = (term) => {
    const updated = recentSearches.filter((item) => item !== term);

    setRecentSearches(updated);

    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };
  return (
    <div className="min-h-screen bg-gray-50 pt-[10vh] max-w-6xl mx-auto">
      {/* Search Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-300 px-2 py-2">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="px-0 pt-0 pb-2 flex flex-col justify-start place-items-start">
            <h1 className="text-lg font-bold text-gray-900">
              Discover Products
            </h1>

            <p className="text-xs text-gray-500 mt-1">
              Search from thousands of products across categories
            </p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-gray-100 cursor-pointer sm:hidden"
          >
            <BiHomeAlt size={30} />
          </button>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 relative">
            {/* Search Input */}
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              ref={inputRef}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Search products..."
              className="w-full h-12 rounded-full border border-gray-300 pl-10 pr-12 text-sm focus:outline-none  focus:border-green-600"
            />

            {loading ? (
              <Loader2
                size={18}
                className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-gray-500"
              />
            ) : (
              search && (
                <button
                  onClick={() => {
                    setSearch("");
                    setProducts([]);
                    setSuggestions([]);
                    setShowSuggestions(false);
                    inputRef.current?.focus();
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <X size={18} className="text-gray-500" />
                </button>
              )
            )}
          </div>
        </div>

        <div className="relative"></div>

        {/* Suggestions */}
        {showSuggestions && search && suggestions.length > 0 && (
          <div className="mt-2 bg-white rounded-sm overflow-hidden">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => {
                  setSearch(suggestion);
                  setShowSuggestions(false);
                  saveRecentSearch(suggestion);
                }}
                className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 border-b border-gray-200 last:border-b-0"
              >
                <div className="flex items-center gap-2">
                  <Search size={14} className="text-gray-400" />
                  {suggestion.slice(0, 40)}
                </div>
              </button>
            ))}
          </div>
        )}

        {recentSearches.length > 0 && (
          <div className="mt-4 w-full max-w-md">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-gray-400">
                RECENT SEARCHES
              </p>

              <button
                onClick={() => {
                  setRecentSearches([]);
                  localStorage.removeItem("recentSearches");
                }}
                className="text-xs text-red-500 hover:text-red-600"
              >
                Clear All
              </button>
            </div>

            <div className="flex flex-wrap justify-start gap-2">
              {recentSearches.map((item) => (
                <div
                  key={item}
                  className="flex items-center bg-gray-200 rounded-full overflow-hidden"
                >
                  <button
                    onClick={() => {
                      setSearch(item);
                      setShowSuggestions(false);
                    }}
                    className="px-3 py-2 text-sm hover:bg-gray-300"
                  >
                    {item.slice(0,50)}
                  </button>

                  <button
                    onClick={() => removeRecentSearch(item)}
                    className="px-2 hover:bg-red-100"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="px-3 py-4">
        {!search ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="relative">
              <Search size={80} className="text-green-600 animate-pulse" />

              <div className="absolute inset-0 rounded-full border-2 border-green-200 animate-ping" />
            </div>

            <h2 className="mt-6 text-lg font-semibold text-gray-800">
              Search Products
            </h2>

            <p className="mt-2 max-w-xs text-sm text-gray-500">
              Find {shop[0]?.type || shop?.type} based products from this store.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-3 text-sm text-gray-500">
              {products.length} products found
            </div>

            {loading && (
              <div className="grid grid-cols-2 gap-3">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="h-60 rounded-xl bg-gray-200 animate-pulse"
                  />
                ))}
              </div>
            )}

            {!loading && products.length === 0 && (
              <div className="text-center py-16">
                <Search size={50} className="mx-auto text-gray-300" />

                <h3 className="mt-4 font-medium text-gray-700">
                  No products found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Try searching with a different keyword
                </p>
              </div>
            )}

            {!loading && products.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {products.map((item) => (
                  <OffersProductCard
                    key={item._id}
                    item={item}
                    Categories={Categories}
                    openVariantId={openVariantId}
                    setOpenVariantId={setOpenVariantId}
                    Shop={Shop}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
