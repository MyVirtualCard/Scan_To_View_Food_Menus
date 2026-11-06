import { useContext, useState } from "react";
import { AppContext } from "../../../../../../../Context/Global_Context";
import axios from "axios";
import toast from "react-hot-toast";

import { Edit, LocateIcon, LocationEdit, Map, X } from "lucide-react";
import { useEffect } from "react";
import AddAddressForm from "./AddAddressForm";
import { Link, useOutletContext } from "react-router-dom";

//Main
const AddressSelection = ({
  selectedId,
  setSelectedId,
  setAddressModalOpen,
}) => {
  const { backendUrl, fetchClient, client } = useContext(AppContext);
  let { Shop, Items, Categories } = useOutletContext();
  const activeAddresses = client?.addresses?.filter((a) => !a.isDeleted) || [];

  const handleSetDefault = async (addressId) => {
    let loading = toast.loading("Adding to Primary Address...");
    try {
      await axios.patch(
        `${backendUrl}/api/clientAuth/client/addresses/${addressId}/default`,
        {},
        { withCredentials: true },
      );

      toast.success("Primary address Selected!");
      fetchClient();
    } catch (err) {
      toast.error("Failed to update default address");
    } finally {
      toast.dismiss(loading);
    }
  };
  useEffect(() => {
    if (!selectedId && activeAddresses.length > 0) {
      const defaultAddress = activeAddresses.find((a) => a.isDefault);

      setSelectedId(defaultAddress?._id || activeAddresses[0]._id);
    }
  }, [activeAddresses]);

  const buildPath = (path) => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

    return isMain ? `/${Shop?.shopUsername}${path}` : path;
  };

  if (activeAddresses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-8 px-4 bg-gradient-to-b from-blue-50 to-white  animate-fadeIn">
        {/* Icon */}
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-100 mb-6 animate-bounce">
          {/* <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8 text-blue-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 10l9-6 9 6-9 6-9-6z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 22V12h6v10"
          />
        </svg> */}
          <Map size={25} className="text-blue-600" />
        </div>

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
          No Delivery Address Found!
        </h2>

        {/* Supporting Note */}
        <p className="text-sm text-gray-500 mt-2 max-w-md">
          Add your delivery address to enjoy faster and hassle-free checkout.
          We’ll securely save it for your future orders.
        </p>

        {/* CTA Button */}
        <button
          type="button"
          onClick={() => setAddressModalOpen(true)}
          className="mt-8 inline-flex items-center gap-2 px-8 py-3 rounded-none bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300 active:scale-95"
        >
          <span className="flex items-center justify-center w-6 h-6 bg-white/20 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v16m8-8H4"
              />
            </svg>
          </span>
          Add Delivery Address
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-between">
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
            Delivery Address
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage your saved delivery locations for faster and smoother
            checkout.
          </p>
        </div>
        <div className="text-orange-600">
          <Link
            to={buildPath("/my-account/address")}
            className="flex place-items-center justify-center gap-1 text-sm hover:underline"
          >
            <Edit size={18} /> Edit
          </Link>
        </div>
      </div>

      {activeAddresses.map((addr, index) => {
        const isDefault = addr.isDefault;
        const isSelected = selectedId === addr._id;
        return (
          <div
            key={addr._id}
            className={`relative bg-white border rounded-md p-2 sm:p-5 transition-all duration-200
        ${
          isSelected
            ? "border-green-600 shadow-md"
            : "border-gray-300 hover:border-gray-400"
        }`}
          >
            <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
              {/* LEFT SIDE */}
              <div className="flex gap-3">
                {/* Custom Radio */}
                <button
                  type="button"
                  // onClick={() => handleSetDefault(addr._id)}
                  onClick={() => setSelectedId(addr._id)}
                  className="mt-1"
                >
                  <span
                    className={`w-5 h-5 rounded-full border flex items-center justify-center 
                ${isSelected ? "border-green-600" : "border-gray-400"}`}
                  >
                    {isSelected && (
                      <span className="w-2.5 h-2.5 rounded-full bg-green-600" />
                    )}
                  </span>
                </button>

                {/* Address Info */}
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-800 text-sm">
                      {addr.fullName}
                    </h3>

                    <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                      {addr.label}
                    </span>

                    {isSelected && (
                      <span className="text-xs px-2 py-0.5 bg-green-100 text-green-500 rounded">
                        Primary
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                    {addr.line1}
                    {addr.line2 && `, ${addr.line2}`}, {addr.city}, {addr.state}{" "}
                    - {addr.pincode}
                  </p>

                  <p className="text-sm text-gray-600 mt-1">📞 {addr.phone}</p>
                  <p className="text-sm text-gray-600 mt-1">📧 {addr.email}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
      {/* Add New Address Button */}
      <div className="pt-6 mx-auto w-full flex place-items-center justify-center">
        <button
          type="button"
          onClick={() => setAddressModalOpen(true)}
          className="
      w-full sm:w-auto
      inline-flex items-center justify-center gap-2
      px-6 py-3
      rounded-none
      bg-gradient-to-r from-green-600 to-green-700
      hover:from-green-700 hover:to-green-800
      text-white text-sm font-semibold
      shadow-md hover:shadow-lg
      transition-all duration-200
      active:scale-[0.98]
    "
        >
          <span className="flex items-center justify-center w-5 h-5 bg-white/20 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v16m8-8H4"
              />
            </svg>
          </span>
          Add New Address
        </button>
      </div>
      <div></div>
    </div>
  );
};

export default AddressSelection;
