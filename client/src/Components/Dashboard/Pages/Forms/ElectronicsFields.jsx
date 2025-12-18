import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CiSquarePlus } from "react-icons/ci";

export default function ElectronicsVariants({ formik }) {
  const handleAddVariant = () => {
  const newVariant = {
  brand: "",
  model: "",
  color: "",
  warranty: "",

  features: [
    // {
    //   title: "",
    //   description: "",
    // }
  ],

  price: "",
  offerPrice: "",
  discount: 0,

  gst: 0,
  gstType: "exclusive",
  stock: 0,

  sku: "",
  barcode: "",
};



    formik.setFieldValue("electronicsVariants", [
      newVariant,
      ...formik.values.electronicsVariants,
    ]);
  };

  const handleRemove = (index) => {
    const updated = [...formik.values.electronicsVariants];
    updated.splice(index, 1);
    formik.setFieldValue("electronicsVariants", updated);
  };

  return (
    <motion.div layout className="space-y-6  pt-1">
      {/* HEADER */}
      <div className="flex justify-between items-center flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-gray-800">
          ⚡ Electronics Variants
        </h3>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddVariant}
          className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-sm text-sm shadow-md"
        >
          <CiSquarePlus className="text-xl" />
          Add Variant
        </motion.button>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* FORM */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence initial={false}>
            {formik.values.electronicsVariants.map((v, index) => {
              const label = `${v.brand} ${v.model}${
                v.color ? " - " + v.color : ""
              }`;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="relative bg-white border border-gray-300 rounded-sm p-4 hover:shadow-md"
                >
                  {formik.values.electronicsVariants.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemove(index)}
                      className="absolute top-2 right-2 text-red-500 text-xs font-bold"
                    >
                      ✕
                    </button>
                  )}

                  {/* BASIC INFO */}
                  <div className="grid sm:grid-cols-3 gap-4">
                    <Input
                      label="Brand *"
                      value={v.brand}
                      onChange={(e) =>
                        formik.setFieldValue(
                          `electronicsVariants[${index}].brand`,
                          e.target.value
                        )
                      }
                    />

                    <Input
                      label="Model *"
                      value={v.model}
                      onChange={(e) =>
                        formik.setFieldValue(
                          `electronicsVariants[${index}].model`,
                          e.target.value
                        )
                      }
                    />

                    <Input
                      label="Color"
                      value={v.color}
                      onChange={(e) =>
                        formik.setFieldValue(
                          `electronicsVariants[${index}].color`,
                          e.target.value
                        )
                      }
                    />
                  </div>
<Select
  label="Warranty"
  icon={() => <span>🛡️</span>}
  value={v.warranty}
  options={[
    "No Warranty",
    "3 Months",
    "6 Months",
    "8 Months",
    "1 Year",
    "2 Years",
  ]}
  onChange={(e) =>
    formik.setFieldValue(
      `electronicsVariants[${index}].warranty`,
      e.target.value
    )
  }
/>

<FeaturesEditor
  value={v.features}
  onChange={(features) =>
    formik.setFieldValue(
      `electronicsVariants[${index}].features`,
      features
    )
  }
/>



                  {/* PRICE */}
                  <div className="grid sm:grid-cols-3 gap-4 mt-3">
                    <NumberInput
                      label="MRP (₹)"
                      value={v.price}
                      onChange={(e) => {
                        const price = Number(e.target.value);
                        const offer = Number(v.offerPrice);

                        let discount =
                          offer && offer < price
                            ? Math.round(((price - offer) / price) * 100)
                            : 0;

                        formik.setFieldValue(
                          `electronicsVariants[${index}].price`,
                          price
                        );
                        formik.setFieldValue(
                          `electronicsVariants[${index}].discount`,
                          discount
                        );
                      }}
                    />

                    <NumberInput
                      label="Offer Price (₹)"
                      value={v.offerPrice}
                      onChange={(e) => {
                        const offer = Number(e.target.value);
                        const price = Number(v.price);

                        let discount =
                          price && offer < price
                            ? Math.round(((price - offer) / price) * 100)
                            : 0;

                        formik.setFieldValue(
                          `electronicsVariants[${index}].offerPrice`,
                          offer
                        );
                        formik.setFieldValue(
                          `electronicsVariants[${index}].discount`,
                          discount
                        );
                      }}
                    />

                    <NumberInput
                      label="Stock"
                      value={v.stock}
                      onChange={(e) =>
                        formik.setFieldValue(
                          `electronicsVariants[${index}].stock`,
                          Number(e.target.value)
                        )
                      }
                    />
                  </div>

                  {/* GST */}
                  <div className="grid sm:grid-cols-2 gap-4 mt-3">
                    <Select
                      label="GST (%)"
                      value={v.gst}
                      options={[0,2,4, 5,6,8,10, 12,14,16, 18, 28]}
                      onChange={(e) =>
                        formik.setFieldValue(
                          `electronicsVariants[${index}].gst`,
                          Number(e.target.value)
                        )
                      }
                    />

                    <Select
                      label="GST Type"
                      value={v.gstType}
                      options={["exclusive", "inclusive"]}
                      onChange={(e) =>
                        formik.setFieldValue(
                          `electronicsVariants[${index}].gstType`,
                          e.target.value
                        )
                      }
                    />
                  </div>

                  {v.discount > 0 && (
                    <span className="inline-block mt-3 text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                      {v.discount}% OFF
                    </span>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* PREVIEW */}
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 border border-gray-300 rounded-sm p-3 max-h-[500px] overflow-y-auto">
          <h4 className="font-semibold mb-2">🧾 Live Preview</h4>

          <div className="grid grid-cols-1 gap-3">
            {formik.values.electronicsVariants.map((v, i) => {
              const base = Number(v.offerPrice || v.price || 0);
              const gst = Number(v.gst || 0);
              const final =
                v.gstType === "exclusive"
                  ? base + (base * gst) / 100
                  : base;

              const label = `${v.brand} ${v.model}`;

              return (
                <div
                  key={i}
                  className="bg-white border border-blue-200 rounded-md p-3 shadow-sm"
                >
                  <p className="font-semibold text-sm">{label}</p>
                  <p className="text-xs text-gray-600">
                    ₹{final.toFixed(2)}
                    {v.discount > 0 && (
                      <span className="text-red-500 ml-1">
                        ({v.discount}% OFF)
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-gray-500">
                    Stock: {v.stock}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ===== UI HELPERS ===== */

const Input = ({ label, icon: Icon, ...props }) => (
  <div className="space-y-1">
    <label className="text-[11px] uppercase tracking-wide text-gray-600">
      {label}
    </label>
    <div className="flex items-center gap-2 border border-gray-400 rounded-sm px-3 py-2 focus-within:ring-2 ring-indigo-400 transition">
      {Icon && <Icon className="text-gray-400 text-sm" />}
      <input
        {...props}
        className="bg-transparent outline-none w-full text-sm"
      />
    </div>
  </div>
);


const NumberInput = Input;

const Select = ({ label, options, icon: Icon, ...props }) => (
  <div className="space-y-1">
    <label className="text-[11px] uppercase tracking-wide text-gray-600">
      {label}
    </label>
    <div className="flex items-center gap-2 border border-gray-400 rounded-sm px-3 py-2 focus-within:ring-2 ring-indigo-400">
      {Icon && <Icon className="text-gray-400 text-sm" />}
      <select
        {...props}
        className="bg-transparent outline-none w-full text-sm"
      >
        {options.map(o => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  </div>
);



const FeaturesEditor = ({ value = [], onChange }) => {
  const addFeature = () =>
    onChange([...value, { title: "", description: "" }]);

  const update = (i, k, v) => {
    const copy = [...value];
    copy[i][k] = v;
    onChange(copy);
  };

  const remove = (i) => {
    const copy = [...value];
    copy.splice(i, 1);
    onChange(copy);
  };

  return (
    <div className="mt-4 bg-gray-50 rounded-xl p-0">
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-semibold text-gray-700 flex items-center gap-2">
          ⚙️ Key Features
        </span>
        <button
          type="button"
          onClick={addFeature}
          className="text-xs px-3 py-1 rounded-sm border border-gray-400 bg-indigo-100 text-indigo-600 hover:bg-indigo-200"
        >
          + Add
        </button>
      </div>

      <div className="space-y-2">
        {value.map((f, i) => (
          <div key={i} className=" rounded-sm p-3 py-3 shadow-sm relative flex flex-col gap-3 ">
            <button
              onClick={() => remove(i)}
              className="absolute top-0 right-1 flex place-items-center justify-center text-white bg-red-500 w-5 h-5 rounded-full text-[0.6rem] hover:bg-red-400"
            >
              ✕
            </button>

            <input
              placeholder="Feature title (e.g. Bluetooth 5.3)"
              value={f.title}
              onChange={(e) => update(i, "title", e.target.value)}
              className="w-full text-sm border border-gray-400 font-normal outline-none mb-1 p-3"
            />

            <textarea
              placeholder="Short description"
              value={f.description}
              onChange={(e) => update(i, "description", e.target.value)}
              rows={4}
              className="w-full text-sm border border-gray-400 text-gray-700 outline-none resize-none p-3"
            />
          </div>
        ))}
      </div>
    </div>
  );
};


