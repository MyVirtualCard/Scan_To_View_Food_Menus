import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  X,
  Search,
  Store,
  Package,
  Download,
  Check,
  Loader2,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

const ImportProductsModal = ({
  backendUrl,
  shop,
  category = [],
  onClose,
  onImportSuccess,
}) => {
  const [shops, setShops] = useState([]);
  const [sourceShop, setSourceShop] = useState("");
  const [products, setProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loadingShops, setLoadingShops] = useState(false);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [importing, setImporting] = useState(false);

  const currentShopId = shop?.[0]?._id;

  // Fetch available shops
  const fetchShops = async () => {
    setLoadingShops(true);

    try {
      const res = await axios.get(`${backendUrl}/api/item/import/shops`, {
        withCredentials: true,
      });

      if (res.data.success) {
        setShops(
          (res.data.data || []).filter((item) => item._id !== currentShopId),
        );
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to fetch shops");
    } finally {
      setLoadingShops(false);
    }
  };

  // Fetch source shop products
  const fetchProducts = async (shopId) => {
    if (!shopId) return;

    setLoadingProducts(true);
    setProducts([]);
    setSelectedProducts([]);

    try {
      const res = await axios.get(
        `${backendUrl}/api/item/import/products/${shopId}`,
        { withCredentials: true },
      );

      if (res.data.success) {
        setProducts(res.data.data || []);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to fetch products");
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    fetchShops();
  }, []);

  const categories = useMemo(() => {
    return [
      "all",
      ...new Set(
        products
          .map((item) => item.category?.categoryName || item.categoryName)
          .filter(Boolean),
      ),
    ];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchesSearch = (item.productName || item.name || "")
        .toLowerCase()
        .includes(search.toLowerCase());

      const itemCategory = item.category?.categoryName || item.categoryName;

      const matchesCategory =
        selectedCategory === "all" || itemCategory === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  const toggleProduct = (id) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleAll = () => {
    const visibleIds = filteredProducts.map((item) => item._id);

    const allSelected = visibleIds.every((id) => selectedProducts.includes(id));

    setSelectedProducts((prev) =>
      allSelected
        ? prev.filter((id) => !visibleIds.includes(id))
        : [...new Set([...prev, ...visibleIds])],
    );
  };

  // Import selected products
  const handleImport = async () => {
    if (!selectedProducts.length) {
      toast.error("Please select products");
      return;
    }

    setImporting(true);

    const toastId = toast.loading("Importing products...");

    try {
      const res = await axios.post(
        `${backendUrl}/api/item/import/bulk`,
        {
          sourceShopId: sourceShop,
          destinationShopId: currentShopId,
          productIds: selectedProducts,
        },
        { withCredentials: true },
      );

      toast.dismiss(toastId);

      if (res.data.success) {
        toast.success(res.data.message || "Products imported successfully");

        onImportSuccess?.();
      } else {
        toast.error(res.data.message || "Import failed");
      }
    } catch (error) {
      toast.dismiss(toastId);

      toast.error(error.response?.data?.message || "Product import failed");
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5">
      <div className="bg-white w-full max-w-6xl max-h-[95vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b">
          <div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Download className="text-green-600" />
              Import Products
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Import existing products from another store
            </p>
          </div>

          <button
            onClick={onClose}
            disabled={importing}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        {/* Shop Selection */}
        <div className="p-4 sm:px-6 border-b bg-gray-50">
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            Select Source Shop
          </label>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Store
                className="absolute left-3 top-3 text-gray-400"
                size={19}
              />

              <select
                value={sourceShop}
                onChange={(e) => {
                  setSourceShop(e.target.value);
                  fetchProducts(e.target.value);
                }}
                disabled={loadingShops || importing}
                className="w-full pl-10 pr-4 py-3 border rounded-xl bg-white outline-none focus:border-green-500"
              >
                <option value="">
                  {loadingShops ? "Loading shops..." : "Choose a shop"}
                </option>

                {shops.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.shopName || item.shopUsername}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <ArrowRight size={18} />
              <span>Current Shop</span>
            </div>

            <div className="flex-1 border rounded-xl px-4 py-3 bg-white flex items-center gap-2">
              <ShoppingBag className="text-green-600" size={19} />

              <span className="font-semibold text-gray-700">
                {shop?.[0]?.shopName || "Current Shop"}
              </span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="p-4 sm:px-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-gray-400" size={19} />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-xl pl-10 pr-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border rounded-xl px-4 py-3 bg-white outline-none"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All Categories" : item}
              </option>
            ))}
          </select>
        </div>

        {/* Product Count */}
        <div className="px-4 sm:px-6 pb-3 flex justify-between items-center">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <input
              type="checkbox"
              checked={
                filteredProducts.length > 0 &&
                filteredProducts.every((item) =>
                  selectedProducts.includes(item._id),
                )
              }
              onChange={toggleAll}
              disabled={!filteredProducts.length || importing}
              className="accent-green-600 w-4 h-4"
            />
            Select All
          </label>

          <span className="text-sm text-gray-500">
            {selectedProducts.length} / {products.length} selected
          </span>
        </div>

        {/* Products */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 pb-5">
          {loadingProducts ? (
            <div className="h-60 flex items-center justify-center">
              <Loader2 className="animate-spin text-green-600" size={35} />
            </div>
          ) : !sourceShop ? (
            <div className="h-60 flex flex-col items-center justify-center text-gray-400">
              <Store size={45} />
              <p className="mt-3">Select a source shop to view products</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="h-60 flex flex-col items-center justify-center text-gray-400">
              <Package size={45} />
              <p className="mt-3">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredProducts.map((product) => {
                const isSelected = selectedProducts.includes(product._id);

                const image =
                  product.images?.[0]?.url ||
                  product.image?.url ||
                  product.image ||
                  product.productImage;

                return (
                  <div
                    key={product._id}
                    onClick={() => !importing && toggleProduct(product._id)}
                    className={`
                      relative cursor-pointer
                      border rounded-xl p-3
                      flex gap-3
                      transition-all
                      ${
                        isSelected
                          ? "border-green-500 bg-green-50"
                          : "border-gray-200 hover:border-green-300"
                      }
                    `}
                  >
                    <div className="w-20 h-20 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                      {image ? (
                        <img
                          src={image}
                          alt={product.productName || "Product"}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="text-gray-400" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm text-gray-800 truncate">
                        {product.productName || product.name}
                      </h4>

                      <p className="text-xs text-gray-500 mt-1">
                        {product.category?.categoryName ||
                          product.categoryName ||
                          "Uncategorized"}
                      </p>

                      <p className="text-green-700 font-bold mt-2">
                        ₹{product.price || 0}
                      </p>
                    </div>

                    <div
                      className={`
                      absolute top-3 right-3
                      w-5 h-5 rounded-full
                      flex items-center justify-center
                      ${
                        isSelected
                          ? "bg-green-600 text-white"
                          : "border border-gray-300 bg-white"
                      }
                    `}
                    >
                      {isSelected && <Check size={13} />}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t p-4 sm:px-6 flex flex-col sm:flex-row justify-between gap-3 items-center bg-gray-50">
          <p className="text-sm text-gray-500">
            <span className="font-bold text-green-700">
              {selectedProducts.length}
            </span>{" "}
            products selected for import
          </p>

          <div className="flex gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              disabled={importing}
              className="flex-1 sm:flex-none px-5 py-3 border rounded-xl font-semibold text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              onClick={handleImport}
              disabled={!selectedProducts.length || importing || !sourceShop}
              className="flex-1 sm:flex-none px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white rounded-xl font-bold flex items-center justify-center gap-2"
            >
              {importing ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Importing...
                </>
              ) : (
                <>
                  <Download size={18} />
                  Import Products
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImportProductsModal;
