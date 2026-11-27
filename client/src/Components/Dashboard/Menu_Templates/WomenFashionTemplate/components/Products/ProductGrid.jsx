import React from "react";
import ProductCard from "./ProductCard";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ProductGrid = ({ Items, Shop }) => {
  if (!Items || Items.length === 0) return null;

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Popular Products</h2>
        <Link
          to={`/${Shop?.shopUsername}/products`}
          className="font-medium flex items-center hover:underline"
          style={{ color: Shop?.theme?.core?.primary || "#4f7c00" }}
        >
          View all <ArrowRight size={16} className="ml-1" />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {Items.slice(0, 8).map((item) => (
          <ProductCard key={item._id} item={item} Shop={Shop} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
