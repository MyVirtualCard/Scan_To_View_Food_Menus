import React, { useContext } from "react";
import { useOutletContext } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import emptyAddress from "../../../../../../assets/Lottie_Animation/empty_wishlist.json";
import emptyProfileImage from "../../../../../../assets/Lottie_Animation/empty_wishlist.json";
import { FaPlus } from "react-icons/fa";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { FiLogIn, FiUserPlus } from "react-icons/fi";
import { Menu } from "lucide-react";

const EmptyAddress = ({ Shop }) => {
  const navigate = useNavigate();
  const {setSidebarOpen,lastSegment } = useOutletContext();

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
        disabled
          onClick={() => navigate(buildPath("/my-account/addresses/add"))}
          className="flex items-center justify-center gap-2 cursor-not-allowed
            bg-gradient-to-r from-blue-600 to-blue-700
            hover:from-blue-700 hover:to-blue-800
            text-white px-7 py-2.5 rounded-sm text-sm font-semibold
            shadow-md transition-all duration-300 active:scale-[0.98]"
        >
          <FaPlus size={14} />
          Add New Address
        </button>
      </div>
    </div>
  );
};

const EmptyProfile = ({ Shop }) => {
  const navigate = useNavigate();
  const { client, fetchClient,setSidebarOpen,lastSegment } = useOutletContext();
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

const MyAddress = () => {
  let { client, fetchClient, Shop, Items, Categories } = useOutletContext();

  if (!client) {
    return <EmptyProfile Shop={Shop}/>;
  }

  if (!client?.addresses || client?.addresses?.length === 0) {
    return <EmptyAddress Shop={Shop}/>;
  }

  return <></>;
};

export default MyAddress;
