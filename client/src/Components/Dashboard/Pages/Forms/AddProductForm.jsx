import React, { useState, useEffect } from "react";
import axios from "axios";

const EnhancedProductForm = () => {
  const [categories, setCategories] = useState([]);
  const [product, setProduct] = useState({
    name: "",
    description: "",
    category: "",
    brand: "",
    sku: "",
    price: "",
    offerPrice: "",
    stock: "",
    minOrder: 1,
    maxOrder: 10,
    images: [],
    video: "",
    slug: "",
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",
    tags: "",
    showProduct: true,
    outOfStock: false,
    variants: [{ name: "", price: "", stock: "" }],
  });

  // Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await axios.get("/api/categories"); // your backend route
        setCategories(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct({
      ...product,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handle variants
  const handleVariantChange = (index, field, value) => {
    const newVariants = [...product.variants];
    newVariants[index][field] = value;
    setProduct({ ...product, variants: newVariants });
  };

  const addVariant = () => {
    setProduct({
      ...product,
      variants: [...product.variants, { name: "", price: "", stock: "" }],
    });
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setProduct({
      ...product,
      images: [...product.images, ...files],
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.entries(product).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach((item, i) => {
            if (item instanceof File) {
              formData.append(`images`, item);
            } else {
              formData.append(`${key}[${i}]`, JSON.stringify(item));
            }
          });
        } else {
          formData.append(key, value);
        }
      });

      await axios.post("/api/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Product Added Successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Error adding product");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-6">Add New Product</h2>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Basic Information</h3>
            <div className="grid grid-cols-1 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Product Name*"
                className="w-full p-3 border rounded-xl"
                value={product.name}
                onChange={handleChange}
                required
              />
              <textarea
                name="description"
                id="description"
                placeholder="Description*"
                className="w-full p-3 border rounded-xl"
                rows={4}
                value={product.description}
                onChange={handleChange}
                required
              />
              <select
                name="category"
                className="w-full p-3 border rounded-xl"
                value={product.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.categoryName}
                  </option>
                ))}
              </select>
              <input
                type="text"
                name="brand"
                placeholder="Brand Name"
                className="w-full p-3 border rounded-xl"
                value={product.brand}
                onChange={handleChange}
              />
              <input
                type="text"
                name="sku"
                placeholder="SKU / Product Code*"
                className="w-full p-3 border rounded-xl"
                value={product.sku}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Pricing & Stock */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Pricing & Stock</h3>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                name="price"
                placeholder="Price*"
                className="p-3 border rounded-xl"
                value={product.price}
                onChange={handleChange}
                required
              />
              <input
                type="number"
                name="offerPrice"
                placeholder="Offer Price"
                className="p-3 border rounded-xl"
                value={product.offerPrice}
                onChange={handleChange}
              />
              <input
                type="number"
                name="stock"
                placeholder="Stock Quantity*"
                className="p-3 border rounded-xl"
                value={product.stock}
                onChange={handleChange}
                required
              />
              <div className="flex gap-2">
                <input
                  type="number"
                  name="minOrder"
                  placeholder="Min Order"
                  className="p-3 border rounded-xl"
                  value={product.minOrder}
                  onChange={handleChange}
                />
                <input
                  type="number"
                  name="maxOrder"
                  placeholder="Max Order"
                  className="p-3 border rounded-xl"
                  value={product.maxOrder}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Variants */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Product Variants</h3>
            {product.variants.map((variant, index) => (
              <div key={index} className="grid grid-cols-3 gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Variant Name"
                  value={variant.name}
                  onChange={(e) =>
                    handleVariantChange(index, "name", e.target.value)
                  }
                  className="p-2 border rounded-xl"
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={variant.price}
                  onChange={(e) =>
                    handleVariantChange(index, "price", e.target.value)
                  }
                  className="p-2 border rounded-xl"
                />
                <input
                  type="number"
                  placeholder="Stock"
                  value={variant.stock}
                  onChange={(e) =>
                    handleVariantChange(index, "stock", e.target.value)
                  }
                  className="p-2 border rounded-xl"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={addVariant}
              className="px-4 py-2 bg-gray-200 rounded-lg"
            >
              + Add Variant
            </button>
          </div>

          {/* Media Upload */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Media Upload</h3>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="w-full p-2 border rounded-xl"
            />
            <input
              type="text"
              name="video"
              placeholder="Product Video URL (optional)"
              className="w-full p-3 border rounded-xl mt-2"
              value={product.video}
              onChange={handleChange}
            />
            <div className="flex gap-2 mt-2">
              {product.images.length > 0 &&
                product.images.map((img, idx) => (
                  <img
                    key={idx}
                    src={URL.createObjectURL(img)}
                    alt="preview"
                    className="w-16 h-16 rounded-md object-cover"
                  />
                ))}
            </div>
          </div>

          {/* SEO */}
          <div>
            <h3 className="text-lg font-semibold mb-3">SEO Details</h3>
            <input
              type="text"
              name="slug"
              placeholder="Slug"
              className="w-full p-3 border rounded-xl mb-2"
              value={product.slug}
              onChange={handleChange}
            />
            <input
              type="text"
              name="metaTitle"
              placeholder="Meta Title"
              className="w-full p-3 border rounded-xl mb-2"
              value={product.metaTitle}
              onChange={handleChange}
            />
            <textarea
              name="metaDescription"
              placeholder="Meta Description"
              className="w-full p-3 border rounded-xl mb-2"
              value={product.metaDescription}
              onChange={handleChange}
            />
            <input
              type="text"
              name="metaKeywords"
              placeholder="Meta Keywords (comma separated)"
              className="w-full p-3 border rounded-xl"
              value={product.metaKeywords}
              onChange={handleChange}
            />
          </div>

          {/* Toggles */}
          <div className="flex gap-6 items-center">
            <label className="flex gap-2 items-center">
              <input
                type="checkbox"
                name="showProduct"
                checked={product.showProduct}
                onChange={handleChange}
              />
              Show Product to Customers
            </label>
            <label className="flex gap-2 items-center">
              <input
                type="checkbox"
                name="outOfStock"
                checked={product.outOfStock}
                onChange={handleChange}
              />
              Out of Stock
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            Save Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default EnhancedProductForm;
