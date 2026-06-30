import React, { useState, useEffect, useContext } from "react";
import { SketchPicker } from "react-color";
import Select from "react-select";
import { Heart, ShoppingCart, Eye, X, Save } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useOutletContext } from "react-router-dom";
import { RxUpdate } from "react-icons/rx";

// ✅ Font imports
import "@fontsource/poppins";
import "@fontsource/roboto";
import "@fontsource/montserrat";
import "@fontsource/lato";
import "@fontsource/open-sans";
import "@fontsource/playfair-display";
import "@fontsource/merriweather";
import "@fontsource/raleway";
import { AppContext } from "../../../../../../Context/Global_Context";
import toast from "react-hot-toast";
import PreviewProductCard from "./PreviewProductCard";

const DynamicProduct = () => {
  const { shop } = useOutletContext();
  let { backendUrl } = useContext(AppContext);
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  let [toggleUpdateButton, setToggleUpdateButton] = useState(false);

  const formik = useFormik({
    initialValues: {
      background: shop[0]?.theme?.productCard?.background ?? "#ffffff",
      subTitleColor: shop[0]?.theme?.productCard?.subTitleColor ?? "#111827",
      titleColor: shop[0]?.theme?.productCard?.titleColor ?? "#111827",

      priceColor: shop[0]?.theme?.productCard?.priceColor ?? "#16a34a",

      ratingColor: shop[0]?.theme?.productCard?.ratingColor ?? "#16a34a",

      offerBadgeBackground:
        shop[0]?.theme?.productCard?.offerBadgeBackground ?? "#4f7c00",

      offerBadgeText: shop[0]?.theme?.productCard?.offerBadgeText ?? "#ffffff",

      /* NEW */
      buttonBackground:
        shop[0]?.theme?.productCard?.buttonBackground ?? "#476F00",
      buttontextColor:
        shop[0]?.theme?.productCard?.buttontextColor ?? "#476F00",
      buttonHoverBackground:
        shop[0]?.theme?.productCard?.buttonHoverBackground ?? "#5f9404",
      buttonHovertextColor:
        shop[0]?.theme?.productCard?.buttonHovertextColor ?? "#5f9404",
      savedPriceColor:
        shop[0]?.theme?.productCard?.savedPriceColor ?? "#476F00",

      borderRadius: shop[0]?.theme?.productCard?.borderRadius ?? 12,

      shadow: shop[0]?.theme?.productCard?.shadow ?? true,
    },

    validationSchema: Yup.object({
      borderRadius: Yup.number().min(0).max(50),
    }),

    onSubmit: async (values) => {
      setLoading(true);
      try {
        await axios.put(
          `${backendUrl}/api/shop/${shop[0]?._id}/theme/product-card`,
          { productCard: values },
          { withCredentials: true },
        );

        toast.success("Product card theme updated!");
      } catch (error) {
        console.error(error);
        toast.error("Failed to update product card theme");
      } finally {
        setLoading(false);
      }
    },
  });

  const values = formik.values;
  const mapProductCardTheme = (t = {}) => ({
    background: t.background ?? "#ffffff",
    subTitleColor: t.subTitleColor ?? "#111827",
    titleColor: t.titleColor ?? "#111827",
    priceColor: t.priceColor ?? "#16a34a",
    ratingColor: t.ratingColor ?? "#16a34a",
    offerBadgeBackground: t.offerBadgeBackground ?? "#4f7c00",
    offerBadgeText: t.offerBadgeText ?? "#ffffff",

    buttonBackground: t.buttonBackground ?? "#476F00",
    buttontextColor: t.buttontextColor ?? "#000",
    buttonHoverBackground: t.buttonHoverBackground ?? "#5f9404",
    buttonHovertextColor: t.buttonHovertextColor ?? "#000",
    savedPriceColor: t.savedPriceColor ?? "#476F00",

    borderRadius: t.borderRadius ?? 12,
    shadow: t.shadow ?? true,
  });
  // ✅ Fetch saved theme once shopId is available
  useEffect(() => {
    const fetchShop = async () => {
      try {
        const res = await axios.get(`${backendUrl}/api/shop/${shop[0]?._id}`, {
          withCredentials: true,
        });

        // ⚠️ FIX THIS — don't assume array unless backend returns array
        const savedProductCard = res.data?.data[0]?.theme?.productCard;

        if (savedProductCard) {
          formik.setValues(mapProductCardTheme(savedProductCard));
          setToggleUpdateButton(true);
        } else {
          setToggleUpdateButton(false);
        }
      } catch (err) {
        console.error("Failed to fetch product card theme", err);
        setToggleUpdateButton(false);
      }
    };

    if (shop[0]?._id) {
      fetchShop();
    }
  }, [shop]);

  return (
    <div className="p-0 h-full mx-auto font-sans relative">
      {/* --- Customization Form --- */}
      {!showPreview && (
        <>
          {/* Header */}
          <div className="flex justify-between items-center mb-0">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              🎨 Advanced Product Card Customizer
            </h2>
            <div className="flex fixed mt-15 right-5 gap-3 z-50">
              <button
                onClick={() => setShowPreview(true)}
                className="flex items-center text-xs gap-2 bg-white text-indigo-600  px-2 sm:px-5 py-2 rounded-sm shadow hover:text-indigo-700 transition-all"
              >
                <Eye size={18} /> Preview
              </button>
            </div>
          </div>
          <form className="bg-white px-1 sm:px-2 py-6 flex flex-col gap-10 pb-20 sm:pb-0">
            {/* COLOR CONTROLS */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:mx-0 mx-auto">
              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">
                  Card Background
                </label>
                <SketchPicker
                  color={values.background}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("background", c.hex)
                  }
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">
                  Sub-Title Color
                </label>
                <SketchPicker
                  color={values.subTitleColor}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("subTitleColor", c.hex)
                  }
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">Title Color</label>
                <SketchPicker
                  color={values.titleColor}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("titleColor", c.hex)
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">Price Color</label>
                <SketchPicker
                  color={values.priceColor}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("priceColor", c.hex)
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">
                  Rating Color
                </label>
                <SketchPicker
                  color={values.ratingColor}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("ratingColor", c.hex)
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">
                  Offer Badge Background
                </label>
                <SketchPicker
                  color={values.offerBadgeBackground}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("offerBadgeBackground", c.hex)
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">
                  Offer Badge Text Color
                </label>
                <SketchPicker
                  color={values.offerBadgeText}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("offerBadgeText", c.hex)
                  }
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-medium">Button Background</label>
                <SketchPicker
                  color={values.buttonBackground}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("buttonBackground", c.hex)
                  }
                />
              </div>
       <div className="flex flex-col gap-1">
                <label className="font-medium">Button Text Color</label>
                <SketchPicker
                  color={values.buttontextColor}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("buttontextColor", c.hex)
                  }
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-medium">Button Hover Background</label>
                <SketchPicker
                  color={values.buttonHoverBackground}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("buttonHoverBackground", c.hex)
                  }
                />
              </div>
    <div className="flex flex-col gap-1">
                <label className="font-medium">Button Hover Text Color</label>
                <SketchPicker
                  color={values.buttonHovertextColor}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("buttonHovertextColor", c.hex)
                  }
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-medium">Saved Price Text Color</label>
                <SketchPicker
                  color={values.savedPriceColor}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("savedPriceColor", c.hex)
                  }
                />
              </div>
            </div>

            {/* STYLE CONTROLS */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-gray-700 font-medium">
                  Card Border Radius
                </label>
                <input
                  type="range"
                  min="0"
                  max="40"
                  value={values.borderRadius}
                  onChange={(e) =>
                    formik.setFieldValue(
                      "borderRadius",
                      parseInt(e.target.value),
                    )
                  }
                  className="w-full accent-blue-500"
                />
                <p className="text-sm text-gray-500">{values.borderRadius}px</p>
              </div>

              <div className="flex items-center justify-between border border-gray-200 rounded-lg px-4 py-3 hover:bg-gray-50 transition">
                <label className="text-gray-700 font-medium">
                  Enable Shadow
                </label>
                <input
                  type="checkbox"
                  checked={values.shadow}
                  onChange={(e) =>
                    formik.setFieldValue("shadow", e.target.checked)
                  }
                  className="w-5 h-5 accent-blue-600 cursor-pointer"
                />
              </div>
            </div>

            {/* SAVE BUTTON */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={formik.handleSubmit}
                disabled={loading}
                className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-md shadow hover:bg-green-700 transition-all"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </>
      )}

      {/* --- Preview Modal --- */}
      <AnimatePresence>
        {showPreview && (
          <motion.div
            className="absolute  inset-0 flex justify-center place-items-center items-center bg-orange-100 z-50 h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPreview(false)}
          >
            {/* Close */}
            <button
              onClick={() => setShowPreview(false)}
              className="absolute top-0 right-0 bg-red-400 hover:bg-gray-200 hover:text-red-400 text-white rounded-none p-1 shadow transition"
            >
              <X size={18} />
            </button>
            {/* Navbar Preview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-6">
              <PreviewProductCard theme={{ productCard: formik.values }} />
              <PreviewProductCard theme={{ productCard: formik.values }} />
              <PreviewProductCard theme={{ productCard: formik.values }} />
                      <PreviewProductCard theme={{ productCard: formik.values }} />
                              <PreviewProductCard theme={{ productCard: formik.values }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DynamicProduct;
