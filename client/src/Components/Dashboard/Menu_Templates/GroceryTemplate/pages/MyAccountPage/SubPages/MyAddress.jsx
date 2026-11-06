import React, { useContext, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import emptyAddress from "../../../../../../../assets/Lottie_Animation/empty_wishlist.json";
import emptyProfileImage from "../../../../../../../assets/Lottie_Animation/empty_wishlist.json";
import { FaPlus } from "react-icons/fa";
import { AppContext } from "../../../../../../../../Context/Global_Context";
import { FiLogIn, FiUserPlus } from "react-icons/fi";
import { Delete, Edit, Menu, Plus } from "lucide-react";

const EmptyProfile = ({ Shop }) => {
  const navigate = useNavigate();
  const { client, fetchClient, setSidebarOpen, lastSegment } =
    useOutletContext();
  let { backendUrl, signUpToggle, setSignUpToggle } = useContext(AppContext);
  const buildPath = (path) => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

    return isMain ? `/${Shop?.shopUsername}${path}` : path;
  };

  return (
    <div className="w-full min-h-[75vh] flex items-center justify-center px-2 sm:px-4 bg-gray-50 relative">
      <button
        onClick={() => setSidebarOpen(true)}
        className="bg-white border text-gray-700 border-gray-200 fixed top-20 left-2
   p-2 rounded-sm
      hover:bg-gray-100 active:scale-95 transition flex place-items-center justify-start gap-2"
      >
        <Menu size={20} /> <span>My {lastSegment}</span>
      </button>
      <div className="sm:max-w-xl w-full  border border-gray-100 p-2  sm:p-8 text-center flex flex-col items-center ">
        {/* Animation */}
        <div className="w-56 sm:w-72 mb-6">
          <Lottie animationData={emptyProfileImage} loop autoplay />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          You’re Not Signed In
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-8 max-w-md">
          Create an account to manage orders, save addresses, track deliveries,
          and enjoy a faster checkout experience.
        </p>

        {/* CTA Section */}
        <div className="flex flex-row gap-4 w-full justify-center">
          {/* Primary Signup */}
          <button
            onClick={() => setSignUpToggle(true)}
            className="group flex items-center justify-center gap-2
              bg-gradient-to-r from-[#80AB5E] to-[#63854a]
              hover:from-[#6f964f] hover:to-[#55753e]
              text-white px-4 sm:px-8 py-3 rounded-sm text-sm font-semibold
              shadow-md transition-all duration-300 active:scale-[0.98]"
          >
            <FiUserPlus size={16} />
            Create Account
          </button>

          {/* Secondary Login */}
          <button
            onClick={() => setSignUpToggle(true)}
            className="flex items-center justify-center gap-2
              px-8 py-3 rounded-sm text-sm font-medium
              border border-gray-300 text-gray-700
              hover:bg-gray-100 transition"
          >
            <FiLogIn size={16} />
            Login
          </button>
        </div>
      </div>
    </div>
  );
};
const EmptyAddress = ({ Shop, setAddressModalOpen }) => {
  const navigate = useNavigate();
  const { setSidebarOpen, lastSegment } = useOutletContext();

  const buildPath = (path) => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

    return isMain ? `/${Shop?.shopUsername}${path}` : path;
  };

  return (
    <div className="w-full min-h-[70vh] flex items-center justify-center p-2 sm:px-4 bg-gray-50 relative">
      <button
        onClick={() => setSidebarOpen(true)}
        className="bg-white border text-gray-700 border-gray-200 fixed top-20 left-2
            p-2 rounded-sm
               hover:bg-gray-100 active:scale-95 transition flex place-items-center justify-start gap-2"
      >
        <Menu size={20} /> <span>My {lastSegment}</span>
      </button>
      <div className="max-w-lg w-full bg-white rounded-sm my-2 border border-gray-100 p-2 sm:p-10 text-center flex flex-col items-center">
        {/* Illustration */}
        <div className="w-52 sm:w-72 mb-6">
          <Lottie animationData={emptyAddress} loop autoplay />
        </div>

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3">
          No Address Added Yet!
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-8 max-w-sm">
          Looks like you haven’t added any delivery address. Add one now to
          enjoy a smooth checkout experience.
        </p>

        {/* CTA Button */}
        <button
          onClick={() => setAddressModalOpen(true)}
          className="flex items-center justify-center gap-2
    bg-gradient-to-r from-blue-600 to-blue-700
    hover:from-blue-700 hover:to-blue-800
    text-white px-7 py-2.5 rounded-md text-sm font-semibold
    shadow-md transition-all duration-300 active:scale-[0.98]"
        >
          <FaPlus size={14} />
          Add New Address
        </button>
      </div>
    </div>
  );
};

import { X } from "lucide-react";
import { useEffect } from "react";
import AddAddressForm from "./AddAddressForm";
import axios from "axios";
import toast from "react-hot-toast";
const AddressModal = ({ open, onClose, title, children }) => {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed min-h-screen inset-0 z-[999] flex items-center justify-center">
      {/* Overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />

      {/* Modal */}
      <div className="relative w-full max-w-4xl bg-white rounded-sm shadow-2xl h-screen md:h-auto md:max-h-[90vh] overflow-y-auto animate-fadeIn">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-300 px-3 sm:px-6 py-2 sm:py-4 z-999 flex justify-between items-center">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-red-700 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-3 sm:p-6">{children}</div>
      </div>
    </div>
  );
};

const MyAddress = () => {
  let { backendUrl } = useContext(AppContext);
  const { client, fetchClient, Shop } = useOutletContext();
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  // const hasAddresses = client.addresses && client.addresses.length > 0;
  const activeAddresses = client?.addresses?.filter((addr) => !addr.isDeleted);

  const deletedAddresses = client?.addresses?.filter((addr) => addr.isDeleted);

  const hasAddresses = activeAddresses?.length > 0;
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

  const handleDeleteAddress = async (addressId) => {
    let loading = toast.loading("Removing Address...");
    try {
      await axios.delete(
        `${backendUrl}/api/clientAuth/client/addresses/${addressId}`,
        {
          withCredentials: true,
        },
      );

      toast.success("Address removed");
      fetchClient();
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data.message || "Failed to remove address");
    } finally {
      toast.dismiss(loading);
    }
  };
  const handleEditAddress = (address) => {
    setEditingAddress(address);
    setAddressModalOpen(true);
  };
  const handleRestoreAddress = async (addressId) => {
    let loading = toast.loading("Restoring Address...");
    try {
      await axios.patch(
        `${backendUrl}/api/clientAuth/client/addresses/${addressId}/restore`,
        {},
        { withCredentials: true },
      );

      toast.success("Address restored");
      fetchClient();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to restore address");
    } finally {
      toast.dismiss(loading);
    }
  };
  useEffect(() => {
    fetchClient();
  }, [handleRestoreAddress]);
  // 🔥 If not logged in
  if (!client) {
    return <EmptyProfile Shop={Shop} />;
  }

  return (
    <div className="relative min-h-screen sm:min-h-[70vh] bg-gray-50 p-2 sm:p-2">
      {/* If No Address */}
      {!hasAddresses && (
        <EmptyAddress Shop={Shop} setAddressModalOpen={setAddressModalOpen} />
      )}

      {/* If Addresses Exist */}
      {hasAddresses && (
        <>
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
              Delivery Address
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage your saved delivery locations for faster and smoother
              checkout.
            </p>
          </div>
          <div className="max-w-7xl mx-auto space-y-4">
            {activeAddresses.map((addr) => {
              const isDefault = addr.isDefault;

              return (
                <div
                  key={addr._id}
                  className={`relative bg-white border rounded-md p-2 sm:p-5 transition-all duration-200
        ${
          isDefault
            ? "border-blue-600 shadow-md"
            : "border-gray-300 hover:border-gray-400"
        }`}
                >
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                    {/* LEFT SIDE */}
                    <div className="flex gap-3">
                      {/* Custom Radio */}
                      <button
                        onClick={() => handleSetDefault(addr._id)}
                        className="mt-1"
                      >
                        <span
                          className={`w-5 h-5 rounded-full border flex items-center justify-center 
                ${isDefault ? "border-blue-600" : "border-gray-400"}`}
                        >
                          {isDefault && (
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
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

                          {isDefault && (
                            <span className="text-xs px-2 py-0.5 bg-green-100 text-green-500 rounded">
                              Primary
                            </span>
                          )}
                        </div>

                        <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                          {addr.line1}
                          {addr.line2 && `, ${addr.line2}`}, {addr.city},{" "}
                          {addr.state} - {addr.pincode}
                        </p>

                        <p className="text-sm text-gray-600 mt-1">
                          📞 {addr.phone}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          📧 {addr.email}
                        </p>
                      </div>
                    </div>

                    {/* RIGHT SIDE ACTIONS */}
                    <div className="flex justify-end w-full gap-3 sm:w-auto sm:justify-baseline sm: place-items-center text-sm">
                      <button
                        onClick={() => handleEditAddress(addr)}
                        className="text-blue-600 hover:underline flex place-items-center justify-center gap-2"
                      >
                        <Edit size={16} /> Edit
                      </button>

                      <button
                        onClick={() => handleDeleteAddress(addr._id)}
                        className="text-red-500 hover:underline flex place-items-center justify-center gap-2"
                      >
                        <Delete size={16} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
            {deletedAddresses.length > 0 && (
              <div className="max-w-7xl mx-auto mt-10">
                <h3 className="text-sm font-semibold text-gray-600 mb-4">
                  Recently Removed Address
                </h3>

                <div className="space-y-3">
                  {deletedAddresses.map((addr) => (
                    <div
                      key={addr._id}
                      className="bg-gray-50 border border-gray-200 rounded-md p-4 opacity-80"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-700">
                            {addr.fullName}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            {addr.line1}
                            {addr.line2 && `, ${addr.line2}`}, {addr.city},{" "}
                            {addr.state} - {addr.pincode}
                          </p>
                        </div>

                        <button
                          onClick={() => handleRestoreAddress(addr._id)}
                          className="text-xs text-blue-600 hover:underline"
                        >
                          Restore
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {/* Add New Address Button */}
            <div className="pt-6 mx-auto w-full flex place-items-center justify-center">
              <button
                onClick={() => setAddressModalOpen(true)}
                className="
      w-full sm:w-auto
      inline-flex items-center justify-center gap-2
      px-6 py-3
      rounded-none
      bg-gradient-to-r from-blue-600 to-blue-700
      hover:from-blue-700 hover:to-blue-800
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
          </div>
        </>
      )}

      {/* Address Modal */}
      <AddressModal
        open={addressModalOpen}
        title={editingAddress ? "Edit Address" : "Add New Address"}
        onClose={() => {
          setAddressModalOpen(false);
          setEditingAddress(null);
        }}
      >
        <AddAddressForm
          editingAddress={editingAddress}
          onSuccess={() => {
            setAddressModalOpen(false);
            setEditingAddress(null);
          }}
        />
      </AddressModal>
    </div>
  );
};

export default MyAddress;
