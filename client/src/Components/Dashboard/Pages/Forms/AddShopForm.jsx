import React, { useState } from "react";
import { IoCloseSharp } from "react-icons/io5";
import "./AddShopForm.scss";
import CropImageModal from "./CropImageModal";
const AddShopForm = ({ setOpenForm }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    shopName: "",
    type: "",
    themeColor: "#5fbe83",
    description: "",
    currency: "INR (₹)",
    gst: "",
    upi: "",
    // Step 2 (Location)
    address1: "",
    address2: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    phone: "",
    locationUrl: "",

    // Step 3: Social
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
    zomato: "",
    swiggy: "",

    //step:4 login

    shopUsername: "",
    acceptDelivery: false,
    acceptTakeaway: false,
    logo: null,
   deliveryFee: "",
takeawayFee: "",

  });
 const [imageSrc, setImageSrc] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);
  const [showCropModal, setShowCropModal] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result);
      setShowCropModal(true);
    };
    reader.readAsDataURL(file);
  };

  const handleCropDone = (croppedImg) => {
    setCroppedImage(croppedImg);
    setShowCropModal(false);
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleClick = () => {
    if (!FormData.shopTitle || !FormData.type) {
      alert("Please enter shop title and type first.");
      return;
    }

    // Mock generated text — can replace with API
    const generated = `Welcome to ${FormData.shopTitle}, your go-to ${FormData.shopType.toLowerCase()} destination offering premium quality and exceptional service. Visit us today!`;
    FormData.description;
  };
  return (
    <>
    <div className="shop_form_container">
       <div className="bg-white   w-full max-w-3xl  mx-auto p-6 addshop_container shadow-gray-500 m-1  overflow-y-scroll addshop_container">
      <h2 className="text-xl font-semibold mb-4">Add Shop</h2>
      <div className="close absolute top-5 right-5 text-2xl text-red-500 cursor-pointer">
        <IoCloseSharp onClick={() => setOpenForm(false)} />
      </div>

      {/* Stepper */}
      <div className="flex justify-center gap-1 w-full items-center mb-6">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex-1 text-center">
            <div
              className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center font-bold ${
                step === s ? "bg-green-600 text-white" : "bg-gray-200"
              }`}
            >
              {s}
            </div>
            <div className="text-xs mt-1">
              {["Details", "Location", "Social", "Logo & Info"][s - 1]}
            </div>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-2">
          <label
            htmlFor="shopname"
            className="text-gray-500 text-1xl font-medium"
          >
            Shop Name*
          </label>
          <input
            type="text"
            name="shopName"
            placeholder=""
            value={formData.shopName}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />
          <label htmlFor="type" className="text-gray-500 text-1xl font-medium">
            Type*
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          >
            <option value="">Select Type</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Non-Vegetarian">Non-Vegetarian</option>
            <option value="Both">Both</option>
          </select>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <div
                className="w-5 h-5 rounded"
                style={{ backgroundColor: formData.themeColor }}
              />
              <input
                type="color"
                name="themeColor"
                value={formData.themeColor}
                onChange={handleChange}
              />
              <span className="text-gray-600 font-medium ml-2 cursor-pointer">
                Choose Color
              </span>
            </label>
          </div>

          <div>
            <label
              htmlFor="description"
              className="text-gray-500 text-1xl font-medium"
            >
              Description*
            </label>
            <textarea
              name="description"
              placeholder="Description*"
              value={formData.description}
              onChange={handleChange}
              className="w-full border rounded p-2.5 border-gray-400 outline-0"
              rows={4}
            />
            <button className="text-green-600 text-sm mt-1 underline" onClick={()=>handleClick()}>
              🎯 Generate with ZapDine AI
            </button>
          </div>
          <label
            htmlFor="currency"
            className="text-gray-500 text-1xl font-medium"
          >
            Currency*
          </label>
          <select
            name="currency"
            value={formData.currency}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          >
            <option>INR (₹)</option>
            <option>USD ($)</option>
            <option>EUR (€)</option>
          </select>
          <label htmlFor="gst" className="text-gray-500 text-1xl font-medium">
            GST (In %) (Optional)
          </label>
          <input
            type="text"
            name="gst"
            placeholder=""
            value={formData.gst}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />
          <label htmlFor="UPID" className="text-gray-500 text-1xl font-medium">
            UPI ID (Optional)
          </label>
          <input
            type="text"
            name="upi"
            placeholder=""
            value={formData.upi}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />
        </div>
      )}
      {step === 2 && (
        <div className="space-y-2">
          <label htmlFor="address1" className="text-gray-500 text-1xl">
            Address Line 1*
          </label>
          <input
            type="text"
            name="address1"
            placeholder=""
            value={formData.address1}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />
          <label htmlFor="address1" className="text-gray-500 text-1xl">
            Address Line 2*
          </label>
          <input
            type="text"
            name="address2"
            placeholder=""
            value={formData.address2}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />

          <div className="flex gap-4 w-full">
            <div className="form_group w-100 ">
              <label htmlFor="address1" className="text-gray-500 text-1xl">
                City*
              </label>
              <input
                type="text"
                name="city"
                placeholder=""
                value={formData.city}
                onChange={handleChange}
                className="w-full border rounded p-2.5 border-gray-400 outline-0"
              />
            </div>
            <div className="form_group w-100">
              <label htmlFor="address1" className="text-gray-500 text-1xl">
                State*
              </label>
              <input
                type="text"
                name="state"
                placeholder=""
                value={formData.state}
                onChange={handleChange}
                className="w-full border rounded p-2.5 border-gray-400 outline-0"
              />
            </div>
          </div>
          <label htmlFor="Pincode" className="text-gray-500 text-1xl">
            Pincode*
          </label>
          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />

          <div className="flex gap-4">
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full border rounded p-2.5 border-gray-400 outline-0"
            >
              <option value="India">India</option>
              <option value="United States">United States</option>
              <option value="UK">UK</option>
              <option value="Australia">Australia</option>
            </select>

            <input
              type="text"
              name="phone"
              placeholder="Phone*"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border rounded p-2.5 border-gray-400 outline-0"
            />
          </div>

          <input
            type="text"
            name="locationUrl"
            placeholder="Map Location URL"
            value={formData.locationUrl}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />
        </div>
      )}
      {step === 3 && (
        <div className="space-y-2">
          <label
            htmlFor="insta"
            className="text-gray-500 text-0.55xl font-medium"
          >
            Instagram Link (Optional)
          </label>
          <input
            type="text"
            name="instagram"
            placeholder=""
            value={formData.instagram}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />
          <label
            htmlFor="facebook"
            className="text-gray-500 text-0.55xl font-medium"
          >
            Facebook Link (Optional)
          </label>
          <input
            type="text"
            name="facebook"
            placeholder=""
            value={formData.facebook}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />
          <label
            htmlFor="linkedin"
            className="text-gray-500 text-0.55xl font-medium"
          >
            LinkedIn Link (Optional)
          </label>
          <input
            type="text"
            name="linkedin"
            placeholder=""
            value={formData.linkedin}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />
          <label
            htmlFor="youtube"
            className="text-gray-500 text-0.55xl font-medium"
          >
            YouTube Channel Link (Optional)
          </label>
          <input
            type="text"
            name="youtube"
            placeholder=""
            value={formData.youtube}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />
          <label
            htmlFor="zomato"
            className="text-gray-500 text-0.55xl font-medium"
          >
            Zomato Page Link (Optional)
          </label>
          <input
            type="text"
            name="zomato"
            placeholder=""
            value={formData.zomato}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />
          <label
            htmlFor="swiggy"
            className="text-gray-500 text-0.55xl font-medium"
          >
            Swiggy Page Link (Optional)
          </label>
          <input
            type="text"
            name="swiggy"
            placeholder=""
            value={formData.swiggy}
            onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
          />
        </div>
      )}
      {step === 4 && (
  <div className="space-y-4">
       <label
            htmlFor="shop"
            className="text-gray-500 text-0.55xl font-medium"
          >
            Shop Username*
          </label>
    <input
      type="text"
      name="shopUsername"
      placeholder=""
      value={formData.shopUsername}
      onChange={handleChange}
            className="w-full border rounded p-2.5 border-gray-400 outline-0"
    />

    <p className="text-gray-600 text-sm">
      Shop URL: <span className="text-blue-500">https://www.zapdine.com/shop/{formData.shopUsername}</span>
    </p>

    <div className="space-y-2">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          name="acceptDelivery"
          checked={formData.acceptDelivery}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              acceptDelivery: e.target.checked
            }))
          }
        />
        Accept Home Delivery Orders
      </label>
            {/* Delivery Fee input shown only if checked */}
      {formData.acceptDelivery && (
        <div>
          <label className="block text-sm text-gray-700 mb-1">Delivery Charge</label>
          <div className="flex items-center border border-green-500 rounded px-2">
            <span className="text-gray-700">₹</span>
            <input
              type="number"
              name="deliveryFee"
              value={formData.deliveryFee}
              onChange={handleChange}
              className="w-full p-2 outline-none"
              placeholder=""
              min="0"
            />
          </div>
        </div>
      )}

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          name="acceptTakeaway"
          checked={formData.acceptTakeaway}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              acceptTakeaway: e.target.checked
            }))
          }
        />
        Accept Take Away Orders
      </label>
        {formData.acceptTakeaway && (
    <div>
      <label className="block text-sm text-gray-700 mb-1">Take Away Charge</label>
      <div className="flex items-center border border-green-500 rounded px-2">
        <span className="text-gray-700">₹</span>
        <input
          type="number"
          name="takeawayFee"
          value={formData.takeawayFee}
          onChange={handleChange}
          className="w-full p-2 outline-none"
          placeholder=""
          min="0"
        />
      </div>
    </div>
  )}

    </div>

    {/* Logo Upload */}
    <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-500 p-6 rounded-md">
      {/* {formData.logo ? (
        <img
          src={URL.createObjectURL(formData.logo)}
          alt="Logo Preview"
          className="w-20 h-20 object-contain mb-2"
        />
      ) : (
        <div className="w-12 h-12 bg-green-600 rounded mb-2 flex items-center justify-center text-white text-2xl">
          🖼️
        </div>
      )} */}
      <label className="bg-green-600 text-white px-4 py-2 rounded cursor-pointer">
        Upload Logo
        <input
          type="file"
          accept="image/*"
        //   onChange={(e) =>
        //     setFormData((prev) => ({ ...prev, logo: e.target.files[0] }))
        //   }
          onChange={handleFileChange}
          className="hidden"
        />
      </label>
    {croppedImage && (
        <div style={{ marginTop: 20 }}>
          <h4>Preview:</h4>
          <img src={croppedImage} alt="Cropped" style={{ width: 200 }} />
        </div>
      )}

      {showCropModal && imageSrc && (
        <CropImageModal
          imageSrc={imageSrc}
          onClose={() => setShowCropModal(false)}
          onCropDone={handleCropDone}
        />
      )}
  
    </div>
  </div>
)}


         {/* Navigation Buttons */}
      <div className={`flex ${step >1 ? 'justify-between' : 'justify-end'} mt-6 actions`}>
        {step > 1 && (
          <button
            onClick={prevStep}
            className="bg-gray-200 text-black px-4 py-2 rounded cursor-pointer hover:bg-red-500 hover:text-white"
          >
            Previous
          </button>
        )}
        <button
          onClick={nextStep}
          className="bg-green-600 text-white px-6 py-2 rounded cursor-pointer hover:bg-green-800 next"
        >
          {step === 4 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
 
    </div>

    </>
 
  );
};

export default AddShopForm;
