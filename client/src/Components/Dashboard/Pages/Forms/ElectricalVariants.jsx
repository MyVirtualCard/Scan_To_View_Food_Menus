import {motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
export default function ElectronicsFields({ formik }) {
  const models = formik.values.electronicsVariants || [];

  const generateSku = (itemName, label) =>
    `${itemName || "PRODUCT"}-${label || "VARIANT"}`
      .toUpperCase()
      .replace(/\s+/g, "-")
      .replace(/[^A-Z0-9-]/g, "");


  useEffect(() => {
    const updated = formik.values.electronicsVariants.map((v) => {
      if (v.skuMode === "auto") {
        return {
          ...v,
          sku: generateSku(formik.values.itemName, v.label),
        };
      }
      return v;
    });

    formik.setFieldValue("electronicsVariants", updated);
  }, [formik.values.itemName]);

  useEffect(() => {
    const itemName = formik.values.itemName || "";

    const updated = formik.values.electronicsVariants.map((v) => {
      if (v.skuMode !== "auto") return v;

      const label = `${v.qty || ""}${v.unit || ""}`;

      return {
        ...v,
        label,
        sku: generateSku(itemName, label),
      };
    });

    formik.setFieldValue("electronicsVariants", updated);
  }, [
    formik.values.itemName,
    formik.values.electronicsVariants.map((v) => v.qty).join(","),
    formik.values.electronicsVariants.map((v) => v.unit).join(","),
  ]);

  const addModel = () => {
    formik.setFieldValue("electronicsVariants", [
      ...models,
      {
        brand: "",
        model: "",
        warranty: "",
        features: [],
        variants: [
          {
            color: "",
            ram: "",
            storage: "",
            voltage: "",
            price: "",
            offerPrice: "",
            stock: "",
            sku: generateSku(formik.values.itemName, ""),
            ImageType: "Upload_Image",
            ImageAddress: [],
            images: [],
          },
        ],
      },
    ]);
  };

  return (
    <div className="mt-6 space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center border p-4 rounded-lg bg-slate-50">
        <div>
          <h3 className="text-lg font-semibold">Electronics Variants</h3>
          <p className="text-xs text-gray-500">
            Model → Variant → Inventory
          </p>
        </div>

        <button
          type="button"
          onClick={addModel}
          className="px-4 py-2 bg-indigo-600 text-white rounded-sm text-sm"
        >
          ➕ Add Model
        </button>
      </div>

      <AnimatePresence>
        {models.map((model, i) => (
          <ElectronicsModelBlock
            key={i}
            index={i}
            model={model}
            formik={formik}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
function ElectronicsModelBlock({ model, index, formik }) {
  const variants = model.variants || [];

  const addVariant = () => {
    const updated = [...formik.values.electronicsVariants];
    updated[index].variants.push({
      color: "",
      ram: "",
      storage: "",
      voltage: "",
      price: "",
      stock: "",
      sku: "",
      ImageType: "Upload_Image",
      images: [],
    });
    formik.setFieldValue("electronicsVariants", updated);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="border rounded-lg p-4 bg-white"
    >
      {/* MODEL INFO */}
      <div className="grid grid-cols-3 gap-3">
        <input
          placeholder="Brand"
          value={model.brand}
          onChange={(e) =>
            formik.setFieldValue(
              `electronicsVariants[${index}].brand`,
              e.target.value
            )
          }
          className="border px-3 py-2 text-sm"
        />

        <input
          placeholder="Model"
          value={model.model}
          onChange={(e) =>
            formik.setFieldValue(
              `electronicsVariants[${index}].model`,
              e.target.value
            )
          }
          className="border px-3 py-2 text-sm"
        />

        <input
          placeholder="Warranty"
          value={model.warranty}
          onChange={(e) =>
            formik.setFieldValue(
              `electronicsVariants[${index}].warranty`,
              e.target.value
            )
          }
          className="border px-3 py-2 text-sm"
        />
      </div>

      {/* VARIANTS */}
      <div className="mt-4 space-y-3">
        {variants.map((v, j) => (
          <ElectronicsVariantBlock
            key={j}
            modelIndex={index}
            variantIndex={j}
            variant={v}
            formik={formik}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={addVariant}
        className="mt-3 text-sm text-blue-600"
      >
        ➕ Add Variant
      </button>
    </motion.div>
  );
}
