// components/ProductSections/ElectronicsFields.jsx
import React, { useMemo } from "react";

export default function ElectronicsFields({ formik }) {
  const e = formik.values.electronics || {};

  // 🔹 Derived discount (UI only, NEVER sent to backend)
  const discount = useMemo(() => {
    if (e.price && e.offerPrice) {
      return Math.round(((e.price - e.offerPrice) / e.price) * 100);
    }
    return 0;
  }, [e.price, e.offerPrice]);

  // 🔹 Helpers
  const setNumber = (path, value, fallback = "") => {
    const num = Number(value);
    formik.setFieldValue(path, Number.isFinite(num) ? num : fallback);
  };

  const setStock = (value) => {
    const stock = Number(value);
    formik.setFieldValue("electronics.stock", stock > 0 ? stock : 0);
    formik.setFieldValue("electronics.outOfStock", stock <= 0);
  };

  return (
    <div className="space-y-6 mt-2">
      {/* ================= DETAILS ================= */}
      <Card title="⚙️ Electronics Details">
        <Grid>
          <Field label="Brand" icon="🏷️">
            <TextInput formik={formik} name="electronics.brand" />
          </Field>

          <Field label="Model" icon="📝">
            <TextInput formik={formik} name="electronics.model" />
          </Field>

          <Field label="Warranty" icon="⏱️">
            <TextInput formik={formik} name="electronics.warranty" />
          </Field>
        </Grid>

        <Grid className="mt-4">
          <Field label="SKU / Code" icon="🔑">
            <TextInput formik={formik} name="electronics.sku" />
          </Field>

          <Field label="Color" icon="🎨">
            <TextInput formik={formik} name="electronics.color" />
          </Field>

          <Field label="Features" icon="✨">
            <TextInput formik={formik} name="electronics.features" />
          </Field>
        </Grid>
      </Card>

      {/* ================= PRICING ================= */}
      <Card title="💰 Pricing & Stock">
        <Grid>
          <Field label="MRP (₹)" icon="💲">
            <NumberInput
              value={e.price}
              onChange={(ev) =>
                setNumber("electronics.price", ev.target.value)
              }
            />
          </Field>

          <Field label="Offer Price (₹)" icon="🏷️">
            <NumberInput
              value={e.offerPrice}
              onChange={(ev) =>
                setNumber("electronics.offerPrice", ev.target.value)
              }
            />
          </Field>

          <Field label="Stock Quantity" icon="📦">
            <NumberInput value={e.stock} onChange={(ev) => setStock(ev.target.value)} />
          </Field>
        </Grid>

        {discount > 0 && (
          <span className="inline-block mt-3 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-medium">
            {discount}% OFF
          </span>
        )}
      </Card>

      {/* ================= LIVE PREVIEW ================= */}
      {(e.price || e.offerPrice) && (
        <div className="bg-gradient-to-r from-gray-50 to-green-50 border rounded-2xl p-4 flex justify-between items-center">
          <div>
            <h4 className="font-semibold text-gray-800">
              {e.brand || "—"} {e.model || ""}
            </h4>
            <p className="text-xs text-gray-500">{e.features}</p>
          </div>

          {e.outOfStock ? (
            <Badge red>Out of Stock</Badge>
          ) : e.offerPrice ? (
            <div className="flex items-center gap-2">
              <span className="line-through text-gray-400 text-sm">
                ₹{e.price}
              </span>
              <span className="text-green-700 font-bold">
                ₹{e.offerPrice}
              </span>
              {discount > 0 && <Badge red>{discount}% Off</Badge>}
            </div>
          ) : (
            <span className="font-semibold text-gray-700">₹{e.price}</span>
          )}
        </div>
      )}
    </div>
  );
}

/* ================= UI HELPERS ================= */

const Card = ({ title, children }) => (
  <div className="bg-white border rounded-2xl p-4 shadow-sm">
    <h3 className="text-sm font-semibold text-gray-600 mb-4 border-b pb-2">
      {title}
    </h3>
    {children}
  </div>
);

const Grid = ({ children, className = "" }) => (
  <div
    className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 ${className}`}
  >
    {children}
  </div>
);

const Field = ({ label, icon, children }) => (
  <div>
    <label className="block text-sm font-medium text-gray-600 mb-1">
      {label}
    </label>
    <div className="relative">
      <span className="absolute left-3 top-2.5 text-gray-400">{icon}</span>
      {children}
    </div>
  </div>
);

const TextInput = ({ formik, name }) => (
  <input
    type="text"
    name={name}
    value={formik.values?.electronics?.[name.split(".")[1]] || ""}
    onChange={formik.handleChange}
    className="w-full border rounded-lg p-2 pl-9 focus:ring-1 focus:ring-green-400"
  />
);

const NumberInput = ({ value, onChange }) => (
  <input
    type="number"
    value={value ?? ""}
    onChange={onChange}
    className="w-full border rounded-lg p-2 pl-9 focus:ring-1 focus:ring-green-400"
  />
);

const Badge = ({ children, red }) => (
  <span
    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
      red
        ? "bg-red-100 text-red-600"
        : "bg-green-100 text-green-700"
    }`}
  >
    {children}
  </span>
);
