import React, { useState } from "react";
import "./AddItemForm.scss";
export default function AddProductForm() {
  const [image, setImage] = useState(null);
  const [category, setCategory] = useState("");

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  return (
    <div className="max-w-[1400px] mx-auto bg-white shadow-md rounded-2xl p-6 w-[100%] h-[100%] overflow-y-scroll Item_form_container">
      <h2 className="text-2xl font-semibold mb-6">🛒 Add New Product</h2>

<form action="">

      {/* Product Code + Name */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="form_group">
          <label className="block text-sm font-medium mb-2">
            Product Code / SKU*
          </label>
          <input type="text" className="w-full border rounded-lg p-2" />
        </div>

        <div className="form_group ">
          <label className="block text-sm font-medium mb-2">
            Product Category*
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-lg p-2 select"
          >
            <option value="">Select category</option>
            <option value="grocery">Grocery</option>
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
            <option value="others">Others</option>
          </select>
        </div>
      </div>
      <div className="form_group">
        <label className="block text-sm font-medium mb-2">Product Name*</label>
        <input type="text" className="w-full border rounded-lg p-2" />
      </div>

      {/* Category + Description */}
      <div className="form_group">
        <label className="block text-sm font-medium mb-2">Description*</label>
        <textarea className="w-full border border-gray-500 rounded-lg p-2 h-24 desc" />
      </div>

      {/* 🟢 Category Specific Fields */}
      {category === "grocery" && (
        <div className="grid md:grid-cols-2 gap-6 mb-6 ">
          <div className="form_group">
            <label className="block text-sm font-medium mb-2">Weight*</label>
            <input
              type="text"
              placeholder="e.g. 1Kg"
              className="w-full border rounded-lg p-2"
            />
          </div>
          <div className="form_group">
            <label className="block text-sm font-medium mb-2">
              Expiry Date*
            </label>
            <input type="date" className="w-full border rounded-lg p-2" />
          </div>
        </div>
      )}

      {category === "electronics" && (
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="form_group">
            <label className="block text-sm font-medium mb-2">Brand*</label>
            <input
              type="text"
              placeholder="e.g. Samsung"
              className="w-full border rounded-lg p-2"
            />
          </div>
          <div className="form_group">
            <label className="block text-sm font-medium mb-2">Warranty*</label>
            <input
              type="text"
              placeholder="e.g. 1 Year"
              className="w-full border rounded-lg p-2"
            />
          </div>
        </div>
      )}

      {category === "fashion" && (
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="form_group">
            <label className="block text-sm font-medium mb-2">Size*</label>
            <select className="w-full border rounded-lg p-2">
              <option>S</option>
              <option>M</option>
              <option>L</option>
              <option>XL</option>
            </select>
          </div>
          <div className="form_group">
            <label className="block text-sm font-medium mb-2">Color*</label>
            <input
              type="text"
              placeholder="e.g. Red"
              className="w-full border rounded-lg p-2"
            />
          </div>
          <div className="form_group">
            <label className="block text-sm font-medium mb-2">Material*</label>
            <input
              type="text"
              placeholder="e.g. Cotton"
              className="w-full border rounded-lg p-2"
            />
          </div>
        </div>
      )}

      {/* Price + Offer Price */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="form_group">
          <label className="block text-sm font-medium mb-2">Price*</label>
          <input
            type="number"
            placeholder="₹0.00"
            className="w-full border rounded-lg p-2"
          />
        </div>
        <div className="form_group">
          <label className="block text-sm font-medium mb-2">
            Offer Price (optional)
          </label>
          <input
            type="number"
            placeholder="₹0.00"
            className="w-full border rounded-lg p-2"
          />
        </div>
      </div>

      {/* Quantity + Unit + Stock */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="form_group">
          <label className="block text-sm font-medium mb-2">Quantity*</label>
          <input type="number" className="w-full border rounded-lg p-2" />
        </div>
        <div className="form_group">
          <label className="block text-sm font-medium mb-2">Unit*</label>
          <select className="w-full border rounded-lg p-2">
            <option value="kg">Kg</option>
            <option value="g">g</option>
            <option value="ml">ml</option>
            <option value="ltr">Ltr</option>
            <option value="piece">Piece</option>
            <option value="pack">Pack</option>
          </select>
        </div>
        <div className="form_group">
          <label className="block text-sm font-medium mb-2">
            Stock Status*
          </label>
          <select className="w-full border rounded-lg p-2">
            <option value="in-stock">In Stock</option>
            <option value="out-of-stock">Out of Stock</option>
          </select>
        </div>
      </div>

      {/* Product Image */}
      <div className="mb-6 form_group">
        <label className="block text-sm font-medium mb-2">Product Image*</label>
        <div className="border-dashed border-2 p-4 rounded-lg flex flex-col items-center">
          {image ? (
            <img
              src={image}
              alt="Preview"
              className="h-32 object-contain mb-2"
            />
          ) : (
            <span className="text-gray-500 mb-2">Click to upload image</span>
          )}
          <input type="file" accept="image/*" onChange={handleImageUpload} />
          <p className="text-xs text-gray-500 mt-2">Max 2MB. JPG/PNG only.</p>
        </div>
      </div>

      {/* Show to Customers */}
      <div className="flex items-center gap-2 mb-6">
        <input type="checkbox" id="show" defaultChecked />
        <label htmlFor="show" className="text-sm font-medium">
          Show product to customers
        </label>
      </div>

      {/* Submit */}
      <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
        Save Product
      </button>
</form>

    </div>
  );
}
