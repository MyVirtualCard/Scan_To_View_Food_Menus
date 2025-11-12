import React, { useState, useContext } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { useOutletContext } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import toast from "react-hot-toast";
import {
  Save,
  Eye,
  AlignLeft,
  AlignCenter,
  AlignRight,
  MapPin,
  Plus,
  Trash2,
} from "lucide-react";
import Select from "react-select";

const fontOptions = [
  { label: "Poppins", value: "Poppins" },
  { label: "Roboto", value: "Roboto" },
  { label: "Montserrat", value: "Montserrat" },
  { label: "Lato", value: "Lato" },
  { label: "Open Sans", value: "Open Sans" },
  { label: "Raleway", value: "Raleway" },
  { label: "Playfair Display", value: "Playfair Display" },
  { label: "Merriweather", value: "Merriweather" },
  { label: "Nunito", value: "Nunito" },
  { label: "Inter", value: "Inter" },
  { label: "Oswald", value: "Oswald" },
  { label: "Quicksand", value: "Quicksand" },
  { label: "Kanit", value: "Kanit" },
  { label: "Josefin Sans", value: "Josefin Sans" },
  { label: "Rubik", value: "Rubik" },
  { label: "Ubuntu", value: "Ubuntu" },
  { label: "PT Sans", value: "PT Sans" },
  { label: "Heebo", value: "Heebo" },
  { label: "DM Sans", value: "DM Sans" },
  { label: "Exo 2", value: "Exo 2" },
];

const inputClass =
  "w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-yellow-300 outline-none transition-all";

const DynamicBanner = () => {
  const { shop } = useOutletContext();
  const { backendUrl } = useContext(AppContext);

  const [selectedBannerIndex, setSelectedBannerIndex] = useState(null);
  const [banners, setBanners] = useState(shop?.[0]?.banner || []);
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    offerQuote: "",
    offerFontSize: 18,
    offerFontWeight: 600,
    offerFontFamily: "Poppins",
    offerColor: "#EAB308",
    offerPosition: "top-left",
    offerTextAlign: "left",

    title: "",
    titleFontSize: 24,
    titleFontWeight: 700,
    titleFontFamily: "Poppins",
    titleColor: "#000000",
    titlePosition: "center",
    titleTextAlign: "center",

    description: "",
    descFontSize: 16,
    descFontWeight: 400,
    descFontFamily: "Poppins",
    descColor: "#444444",
    descPosition: "bottom-left",
    descTextAlign: "left",

    buttons: [],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectBanner = (index) => {
    setSelectedBannerIndex(index);
    const selected = banners[index];
    setFormData((prev) => ({
      ...prev,
      ...selected,
      buttons: selected?.buttons || [],
    }));
    setShowPreview(true); // ✅ auto show preview when banner is selected
  };

  const handleSave = async () => {
    if (selectedBannerIndex === null)
      return toast.error("Please select a banner first!");

    try {
      setLoading(true);
      const updatedBanners = [...banners];
      updatedBanners[selectedBannerIndex] = {
        ...updatedBanners[selectedBannerIndex],
        ...formData,
      };
      setBanners(updatedBanners);

      await axios.put(
        `${backendUrl}/api/banner/update/${shop?.[0]?._id}`,
        { banners: updatedBanners },
        { withCredentials: true }
      );

      toast.success("Banner updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update banner!");
    } finally {
      setLoading(false);
    }
  };

  const positionOptions = [
    { label: "Top Left", value: "top-left" },
    { label: "Top Right", value: "top-right" },
    { label: "Bottom Left", value: "bottom-left" },
    { label: "Bottom Right", value: "bottom-right" },
    { label: "Center", value: "center" },
  ];

  const renderTextControls = (prefix, label, icon) => (
    <div className="space-y-3 bg-gray-50 p-4 rounded-lg shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 text-gray-700 font-semibold">
        {icon} {label}
      </div>
      <input
        name={prefix}
        value={formData[prefix] || ""}
        onChange={handleChange}
        placeholder={`Enter ${label}`}
        className={inputClass}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Select
          options={positionOptions}
          value={positionOptions.find(
            (p) => p.value === formData[`${prefix}Position`]
          )}
          onChange={(opt) =>
            setFormData((p) => ({ ...p, [`${prefix}Position`]: opt.value }))
          }
        />
        <div className="flex justify-between items-center bg-white rounded-md border border-gray-200 px-3">
          <AlignLeft
            className={`cursor-pointer ${
              formData[`${prefix}TextAlign`] === "left"
                ? "text-yellow-500"
                : "text-gray-400"
            }`}
            onClick={() =>
              setFormData((p) => ({ ...p, [`${prefix}TextAlign`]: "left" }))
            }
          />
          <AlignCenter
            className={`cursor-pointer ${
              formData[`${prefix}TextAlign`] === "center"
                ? "text-yellow-500"
                : "text-gray-400"
            }`}
            onClick={() =>
              setFormData((p) => ({ ...p, [`${prefix}TextAlign`]: "center" }))
            }
          />
          <AlignRight
            className={`cursor-pointer ${
              formData[`${prefix}TextAlign`] === "right"
                ? "text-yellow-500"
                : "text-gray-400"
            }`}
            onClick={() =>
              setFormData((p) => ({ ...p, [`${prefix}TextAlign`]: "right" }))
            }
          />
        </div>
        <input
          type="color"
          name={`${prefix}Color`}
          value={formData[`${prefix}Color`] || "#000000"}
          onChange={handleChange}
          className="h-10 w-full rounded-md border border-gray-200"
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <input
          type="number"
          name={`${prefix}FontSize`}
          value={formData[`${prefix}FontSize`] || ""}
          onChange={handleChange}
          placeholder="Font Size"
          className={inputClass}
        />
        <input
          type="number"
          name={`${prefix}FontWeight`}
          value={formData[`${prefix}FontWeight`] || ""}
          onChange={handleChange}
          placeholder="Font Weight"
          className={inputClass}
        />
        <Select
          options={fontOptions}
          value={fontOptions.find(
            (f) => f.value === formData[`${prefix}FontFamily`]
          )}
          onChange={(opt) =>
            setFormData((p) => ({ ...p, [`${prefix}FontFamily`]: opt.value }))
          }
        />
      </div>
    </div>
  );

  const handleAddButton = () => {
    const newButton = {
      text: "New Button",
      link: "",
      bgColor: "#EAB308",
      textColor: "#ffffff",
      borderRadius: 8,
    };
    setFormData((prev) => ({
      ...prev,
      buttons: [...(prev.buttons || []), newButton],
    }));
  };

  const handleButtonChange = (index, field, value) => {
    const updated = [...formData.buttons];
    updated[index][field] = value;
    setFormData((prev) => ({ ...prev, buttons: updated }));
  };

  const handleRemoveButton = (index) => {
    const updated = formData.buttons.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, buttons: updated }));
  };

  return (
    <div className="p-5 bg-white rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold text-gray-800">
          🎨 Advanced Banner Customizer
        </h2>
        {selectedBannerIndex !== null && (
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm transition"
          >
            <Eye size={16} /> {showPreview ? "Hide Preview" : "Show Preview"}
          </button>
        )}
      </div>

      {/* ✅ Banner Selection Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {banners.map((data, index) => (
          <label
            key={index}
            className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition ${
              selectedBannerIndex === index
                ? "border-yellow-400 ring-2 ring-yellow-200"
                : "border-gray-200 hover:border-yellow-300"
            }`}
          >
            <input
              type="radio"
              name="banner"
              className="absolute top-2 left-2 z-10 scale-125 cursor-pointer"
              checked={selectedBannerIndex === index}
              onChange={() => handleSelectBanner(index)}
            />
            <img
              src={data?.url}
              alt=""
              className="w-full h-[140px] object-cover rounded-md"
            />
          </label>
        ))}
      </div>

      {/* ✅ Preview Image ABOVE all input fields */}
     {showPreview && (
  <div className="relative mt-10 rounded-xl overflow-hidden border border-gray-200">
    {/* Banner Background */}
    <img
      src={banners[selectedBannerIndex]?.url}
      alt="preview"
      className="w-full h-[400px] object-cover rounded-lg"
    />

    {/* Offer Text */}
    {formData.offerQuote && (
      <div
        style={{
          position: "absolute",
          color: formData.offerColor,
          fontFamily: formData.offerFontFamily,
          fontSize: `${formData.offerFontSize}px`,
          fontWeight: formData.offerFontWeight,
          textAlign: formData.offerTextAlign,
          top: `${formData.offerTop || 10}%`,
          left: `${formData.offerLeft || 10}%`,
          transform:
            formData.offerPosition === "center"
              ? "translate(-50%, -50%)"
              : "none",
          ...(formData.offerPosition === "center"
            ? { top: "50%", left: "50%" }
            : {}),
        }}
      >
        {formData.offerQuote}
      </div>
    )}

    {/* Title */}
    {formData.title && (
      <div
        style={{
          position: "absolute",
          color: formData.titleColor,
          fontFamily: formData.titleFontFamily,
          fontSize: `${formData.titleFontSize}px`,
          fontWeight: formData.titleFontWeight,
          textAlign: formData.titleTextAlign,
          top: `${formData.titleTop || 40}%`,
          left: `${formData.titleLeft || 10}%`,
          transform:
            formData.titlePosition === "center"
              ? "translate(-50%, -50%)"
              : "none",
          ...(formData.titlePosition === "center"
            ? { top: "50%", left: "50%" }
            : {}),
        }}
      >
        {formData.title}
      </div>
    )}

    {/* Description */}
    {formData.description && (
      <div
        style={{
          position: "absolute",
          color: formData.descColor,
          fontFamily: formData.descFontFamily,
          fontSize: `${formData.descFontSize}px`,
          fontWeight: formData.descFontWeight,
          textAlign: formData.descTextAlign,
          top: `${formData.descTop || 70}%`,
          left: `${formData.descLeft || 10}%`,
          transform:
            formData.descPosition === "center"
              ? "translate(-50%, -50%)"
              : "none",
          ...(formData.descPosition === "center"
            ? { top: "70%", left: "50%" }
            : {}),
          maxWidth: "80%",
        }}
      >
        {formData.description}
      </div>
    )}

    {/* Dynamic Buttons */}
    {formData.buttons?.length > 0 &&
      formData.buttons.map((btn, idx) => (
        <a
          key={idx}
          href={btn.link}
          target="_blank"
          rel="noreferrer"
          style={{
            position: "absolute",
            top: `${btn.top || 80}%`,
            left: `${btn.left || 10}%`,
            backgroundColor: btn.backgroundColor || "#FACC15",
            color: btn.textColor || "#000",
            borderRadius: `${btn.borderRadius || 6}px`,
            padding: "8px 16px",
            textDecoration: "none",
            fontFamily: formData.titleFontFamily,
            fontWeight: 600,
            fontSize: "14px",
          }}
        >
          {btn.text || "Shop Now"}
        </a>
      ))}
  </div>
)}


      {/* ✅ Input fields BELOW preview */}
      <AnimatePresence mode="wait">
        {selectedBannerIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="mt-6 border-t border-gray-200 pt-6 space-y-6"
            layout={false}
          >
            {renderTextControls("offerQuote", "Offer Text", <MapPin size={18} />)}
            {renderTextControls("title", "Title", <MapPin size={18} />)}
            {renderTextControls("description", "Description", <MapPin size={18} />)}

            {/* ✅ Buttons */}
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-gray-700 font-semibold flex items-center gap-2">
                  🎯 Banner Buttons
                </h3>
                <button
                  onClick={handleAddButton}
                  className="flex items-center gap-1 bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1.5 rounded-lg text-sm"
                >
                  <Plus size={14} /> Add Button
                </button>
              </div>

              {formData.buttons?.length > 0 ? (
                <div className="space-y-4">
                  {formData.buttons.map((btn, index) => (
                    <div
                      key={index}
                      className="grid md:grid-cols-6 gap-3 items-center bg-white p-3 rounded-md border border-gray-200"
                    >
                      <input
                        type="text"
                        value={btn.text}
                        onChange={(e) =>
                          handleButtonChange(index, "text", e.target.value)
                        }
                        placeholder="Button Text"
                        className={inputClass}
                      />
                      <input
                        type="text"
                        value={btn.link}
                        onChange={(e) =>
                          handleButtonChange(index, "link", e.target.value)
                        }
                        placeholder="Button Link"
                        className={inputClass}
                      />
                      <input
                        type="color"
                        value={btn.bgColor}
                        onChange={(e) =>
                          handleButtonChange(index, "bgColor", e.target.value)
                        }
                        title="Background Color"
                        className="h-10 w-full rounded-md border border-gray-200"
                      />
                      <input
                        type="color"
                        value={btn.textColor}
                        onChange={(e) =>
                          handleButtonChange(index, "textColor", e.target.value)
                        }
                        title="Text Color"
                        className="h-10 w-full rounded-md border border-gray-200"
                      />
                      <input
                        type="number"
                        min="0"
                        value={btn.borderRadius}
                        onChange={(e) =>
                          handleButtonChange(
                            index,
                            "borderRadius",
                            Number(e.target.value)
                          )
                        }
                        placeholder="Radius"
                        className={inputClass}
                      />
                      <button
                        onClick={() => handleRemoveButton(index)}
                        className="text-red-500 hover:text-red-600 flex justify-center"
                        title="Remove"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No buttons added yet.</p>
              )}
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleSave}
                disabled={loading}
                className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-white px-6 py-2.5 rounded-lg shadow-md transition disabled:opacity-60"
              >
                <Save size={18} />
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DynamicBanner;
