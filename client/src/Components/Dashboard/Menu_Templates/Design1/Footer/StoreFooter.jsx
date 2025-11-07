import { useState, useEffect, useContext } from "react";
import {
  FaArrowUp,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { AppContext } from "../../../../../../Context/Global_Context";

const StoreFooter = ({ Shop }) => {
  let { cart } = useContext(AppContext);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Show button when user scrolls down
  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const loading = !Shop; // ✅ If Shop is null/undefined → show skeleton

  return (
    <footer className="relative mt-12 max-w-[1600px]">
      <div className="bg-[#80AB5E] text-white">
        <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row md:justify-between md:items-start">
          {/* Store Info */}
          <div className="mb-6 md:mb-0 flex flex-col items-center md:items-start">
            {loading ? (
              <div className="animate-pulse flex flex-col items-center md:items-start w-full">
                <div className="w-32 h-24 bg-gray-200 rounded-md mb-3" />
                <div className="w-28 h-5 bg-gray-200 rounded mb-2" />
                <div className="w-40 h-4 bg-gray-200 rounded" />
              </div>
            ) : (
              <>
                {Shop?.logo && (
                  <img
                    src={Shop?.logo.url}
                    alt={Shop?.shopName}
                    className="w-auto h-32 mb-2 object-contain rounded-md"
                  />
                )}
                <h3 className="font-bold text-lg">{Shop?.shopName}</h3>
                <p className="text-sm mt-1 text-gray-100 text-center md:text-left">
                  {Shop?.description}
                </p>
              </>
            )}
          </div>

          {/* Social Icons */}
          {loading ? (
            <div className="flex gap-3 justify-center md:justify-start mt-4 md:mt-0 animate-pulse">
              <div className="w-10 h-10 bg-gray-200 rounded-full" />
              <div className="w-10 h-10 bg-gray-200 rounded-full" />
              <div className="w-10 h-10 bg-gray-200 rounded-full" />
              <div className="w-10 h-10 bg-gray-200 rounded-full" />
            </div>
          ) : (
            <div className="flex gap-3 justify-center md:justify-start mt-4 md:mt-0">
              <a
                href={Shop?.facebook || "#"}
                className="p-3 bg-white text-[#80AB5E] rounded-full shadow hover:bg-gray-200 transition"
              >
                <FaFacebookF className="text-[#80AB5E]" />
              </a>
              <a
                href={Shop?.instagram || "#"}
                className="p-3 bg-white text-[#80AB5E] rounded-full shadow hover:bg-gray-200 transition"
              >
                <FaInstagram className="text-[#80AB5E]" />
              </a>
              <a
                href={Shop?.twitter || "#"}
                className="p-3 bg-white text-[#80AB5E] rounded-full shadow hover:bg-gray-200 transition"
              >
                <FaTwitter className="text-[#80AB5E]" />
              </a>
              <a
                href={Shop?.linkedin || "#"}
                className="p-3 bg-white text-[#80AB5E] rounded-full shadow hover:bg-gray-200 transition"
              >
                <FaLinkedinIn className="text-[#80AB5E]" />
              </a>
            </div>
          )}
        </div>

        {/* Copyright */}
        <div className="bg-[#6F9C52] text-center text-sm py-3">
          {loading ? (
            <div className="animate-pulse w-40 h-4 bg-gray-200 mx-auto rounded" />
          ) : (
            <>© {new Date().getFullYear()} {Shop?.shopName}. All rights reserved.</>
          )}
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className={`fixed ${
            cart?.length > 0 ? "bottom-18 sm:bottom-2 right-1" : "bottom-2 right-1"
          } p-3 rounded-full bg-[#ff8b3e] text-white shadow-lg hover:bg-[#ff9946] transition z-500`}
        >
          <FaArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
};

export default StoreFooter;
