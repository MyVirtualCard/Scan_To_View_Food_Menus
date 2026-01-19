import { Reorder, motion, AnimatePresence } from "framer-motion";
import { GripVertical } from "lucide-react";
import { useState } from "react";

const MAX_FEATURES = 6;

const FeaturesEditor = ({ value = [], onChange }) => {
  const safeValue =
    Array.isArray(value) && value.length > 0
      ? value
      : [{ title: "", description: "" }];

  const [activeIndex, setActiveIndex] = useState(null);
  const [errors, setErrors] = useState({});

  /* ---------------- ADD ---------------- */
  const addFeature = () => {
    if (safeValue.length >= MAX_FEATURES) return;

    const updated = [...safeValue, { title: "", description: "" }];
    onChange(updated);
    setActiveIndex(updated.length - 1);
  };

  /* ---------------- UPDATE ---------------- */
  const update = (i, key, val) => {
    const copy = [...safeValue];
    copy[i] = { ...copy[i], [key]: val };

    // clear error on typing
    setErrors((e) => ({ ...e, [i]: null }));

    onChange(copy);
  };

  /* ---------------- REMOVE ---------------- */
  const remove = (i) => {
    if (safeValue.length === 1) return;

    const copy = [...safeValue];
    copy.splice(i, 1);

    onChange(copy);
    setActiveIndex(0);
  };

  /* ---------------- VALIDATE ---------------- */
  const validateFeature = (i) => {
    if (!safeValue[i].title.trim()) {
      setErrors((e) => ({
        ...e,
        [i]: "Feature title is required",
      }));
      return false;
    }
    return true;
  };

  return (
    <div className="mt-4 bg-gray-50 rounded-xl p-4 border border-gray-200">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-semibold text-gray-800">
          ⚙️ Key Features
        </span>

        <button
          type="button"
          onClick={addFeature}
          disabled={safeValue.length >= MAX_FEATURES}
          className="text-xs px-3 py-1.5 rounded-md
                     border border-indigo-400
                     bg-indigo-50 text-indigo-700
                     hover:bg-indigo-100
                     disabled:opacity-40 disabled:cursor-not-allowed"
        >
          + Add Feature
        </button>
      </div>

      {/* DRAG LIST */}
      <Reorder.Group
        axis="y"
        values={safeValue}
  
        onReorder={(newOrder) => {
  onChange(newOrder);
  setActiveIndex(null);
}}

        className="space-y-2"
      >
        {safeValue.map((f, i) => {
          const isActive = i === activeIndex;
          const isPrimary = i === 0;
          const hasError = !!errors[i];

          return (
            <Reorder.Item
              key={i}
              value={f}
              className={`rounded-sm border bg-white
                ${isActive ? "border-indigo-400" : "border-gray-300"}
              `}
            >
              {/* HEADER ROW */}
              <div
                className="flex items-center justify-between px-4 py-3 cursor-pointer"
             onClick={() =>
  setActiveIndex(activeIndex === i ? null : i)
}

              >
                <div className="flex items-center gap-3 w-[85%] relative">
                  <GripVertical
                    size={16}
                    className="text-gray-400 cursor-grab"
                  />

                  <span
                    className={`text-[9px] font-semibold px-2 py-0 rounded-sm absolute -top-4 -left-4
                      ${
                        isPrimary
                          ? "bg-green-100 text-green-700 border border-green-300"
                          : "bg-gray-100 text-gray-600 border border-gray-300"
                      }`}
                  >
                    {isPrimary ? "Primary" : `Feature ${i + 1}`}
                  </span>

                  <span className="text-sm font-medium text-gray-800 truncate">
                    {f.title || "Untitled feature"}
                  </span>
                </div>

                <span
                  className={`text-xs px-2 py-1 rounded-sm font-semibold
                    ${
                      isActive
                        ? "bg-indigo-600 text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                >
                  {isActive ? "Editing" : "Edit"}
                </span>
              </div>

              {/* EDIT PANEL */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="px-4 pb-4 space-y-3"
                  >
                    {/* TITLE */}
                    <input
                      value={f.title}
                      placeholder="Feature title (required)"
                      onChange={(e) =>
                        update(i, "title", e.target.value)
                      }
                      className={`w-full text-sm font-medium px-3 py-2 rounded-md
                        border outline-none
                        ${
                          hasError
                            ? "border-red-400 focus:ring-red-300"
                            : "border-gray-300 focus:ring-indigo-400"
                        }`}
                    />

                    {hasError && (
                      <p className="text-xs text-red-600">
                        {errors[i]}
                      </p>
                    )}

                    {/* DESCRIPTION */}
                    <textarea
                      rows={3}
                      value={f.description}
                      placeholder="Short benefit description"
                      onChange={(e) =>
                        update(i, "description", e.target.value)
                      }
                      className="w-full text-sm px-3 py-2 rounded-md
                                 border border-gray-300 resize-none
                                 focus:ring-indigo-400 outline-none"
                    />

                    {/* ACTIONS */}
                    <div
                      className={`flex items-center ${
                        safeValue.length > 1
                          ? "justify-between"
                          : "justify-end"
                      }`}
                    >
                      {!isPrimary && safeValue.length > 1 && (
                        <button
                          type="button"
                          onClick={() => remove(i)}
                          className="text-xs text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      )}

                      <button
                        type="button"
                       
                        onClick={() => {
  if (validateFeature(i)) {
    setActiveIndex(null);
  }
}}

                        className="text-xs px-3 py-1.5 rounded-sm
                                   bg-green-600 text-white
                                   hover:bg-green-700"
                      >
                        Done
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reorder.Item>
          );
        })}
      </Reorder.Group>

      {/* FOOTER */}
      <p className="mt-3 text-[11px] text-gray-500">
        Drag to reorder. First feature is highlighted on the product page.
        Maximum {MAX_FEATURES} features allowed.
      </p>
    </div>
  );
};

export default FeaturesEditor;
