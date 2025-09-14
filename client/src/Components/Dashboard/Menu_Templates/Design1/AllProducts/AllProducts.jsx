import React, { useState, useEffect } from "react";
import "./AllProducts.scss";
import { useNavigate } from "react-router-dom";


const ProductCard = ({ item, onAddToCart }) => {
  const navigate = useNavigate();

  const hasSizes = item.productType === "Clothing" && item.sizes?.length > 0;
  const [selectedSize, setSelectedSize] = useState(
    hasSizes ? item.sizes[0] : null
  );

  const displayPrice = hasSizes
    ? selectedSize?.offerPrice || selectedSize?.price
    : item.offerPrice || item.price;

  const originalPrice = hasSizes ? selectedSize?.price : item.price;

  const discount = hasSizes
    ? selectedSize?.discount ||
      (selectedSize?.price && selectedSize?.offerPrice
        ? Math.round(
            ((selectedSize.price - selectedSize.offerPrice) /
              selectedSize.price) *
              100
          )
        : 0)
    : item.price && item.offerPrice
    ? Math.round(((item.price - item.offerPrice) / item.price) * 100)
    : 0;

  const isOutOfStock = hasSizes ? selectedSize?.stock === 0 : item.stock === 0;

  return (
    <div
      className="relative product_card bg-white shadow-sm rounded-xl overflow-hidden hover:shadow-md transition cursor-pointer"
      onClick={() =>
        navigate(`/${item.shopUsername}/product/${item.slug || item._id}`)
      } // ✅ navigate on click
    >
      {/* 🔹 Discount Badge */}
      {discount > 0 && (
        <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded">
          Save {discount}%
        </div>
      )}

      {/* Product Image */}
      <div className="h-36 md:h-48 w-full flex items-center justify-center bg-gray-50">
        {item.ImageType === "Upload_Image" && item?.image?.url && (
          <img
            src={item.image.url}
            alt={item.itemName}
            className="w-auto h-full object-contain"
          />
        )}
        {item.ImageType === "Paste_Image_Address" && item?.ImageAddress && (
          <img
            src={item.ImageAddress}
            alt={item.itemName}
            className="w-auto h-full object-contain"
          />
        )}
        {item.ImageType === "Icon_Link" && item?.IconLink && (
          <img
            src={item.IconLink}
            alt={item.itemName}
            className="w-auto h-full object-contain"
          />
        )}
      </div>

      {/* Product Details */}
      <div className="p-3">
        <h4 className="text-sm md:text-base font-medium text-gray-800 truncate">
          {item.itemName}
        </h4>

        {/* ✅ Size Selector */}
        {hasSizes && (
          <div
            className="flex gap-2 mt-2 flex-wrap"
            onClick={(e) => e.stopPropagation()} // prevent card navigation
          >
            {item.sizes.map((sz) => (
              <button
                key={sz.size}
                disabled={sz.stock === 0}
                onClick={() => setSelectedSize(sz)}
                className={`px-3 py-1 border rounded text-xs font-medium transition 
                  ${
                    selectedSize?.size === sz.size
                      ? "bg-blue-500 text-white border-blue-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                  }
                  ${sz.stock === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {sz.size}
              </button>
            ))}
          </div>
        )}

        {/* Price */}
        <div className="mt-2 flex items-center gap-2">
          <span className="text-orange-600 font-semibold">₹{displayPrice}</span>
          {discount > 0 && (
            <span className="text-xs text-gray-400 line-through">
              ₹{originalPrice}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          disabled={isOutOfStock}
          onClick={(e) => {
            e.stopPropagation(); // prevent navigation when clicking cart
            onAddToCart({
              ...item,
              selectedSize: hasSizes ? selectedSize?.size : null,
              finalPrice: displayPrice,
            });
          }}
          className={`w-full mt-3 py-2 rounded-md text-sm font-medium transition 
            ${
              isOutOfStock
                ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
        >
          {isOutOfStock ? "Out of Stock" : "Add to cart"}
        </button>
      </div>
    </div>
  );
};


const AllProducts = ({
  Categories,
  Items,
  onAddToCart,
  activeCategory,
  setActiveCategory,
  CategoryName,
}) => {
  const [displayItems, setDisplayItems] = useState([]);

  // ✅ Find category name from ID
  const getCategoryName = (id, item) => {
    const category = Categories.find((cat) => cat._id === id);
    if (category) return category.categoryName;

    // fallback to names already in item
    if (item?.subCategoryName) return item.subCategoryName;
    if (item?.parentCategoryName) return item.parentCategoryName;

    return "Unknown";
  };

  useEffect(() => {
    if (activeCategory) {
      const filtered = Items.filter(
        (item) =>
          item.parentCategory === activeCategory ||
          item.subCategory === activeCategory
      );
      setDisplayItems(filtered);
    } else {
      setDisplayItems([...Items].sort(() => Math.random() - 0.5));
    }
  }, [Items, activeCategory]);

  const handleClearFilter = () => {
    setActiveCategory(null); // ✅ Reset category in parent
  };

  return (
    <div className="all_product_container my-6 md:my-4 px-2 md:px-6">
      {/* Header */}
      <div className="header mb-4 flex items-center justify-between">
        <h3 className="md:text-3xl font-semibold text-lg text-gray-800">
          {CategoryName ? `Products in ${CategoryName}` : "All Products"}
        </h3>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {displayItems.length > 0 ? (
          displayItems.map((item, idx) => (
            <ProductCard key={idx} item={item} onAddToCart={onAddToCart} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products found
          </p>
        )}
      </div>
    </div>
  );
};

export default AllProducts;
