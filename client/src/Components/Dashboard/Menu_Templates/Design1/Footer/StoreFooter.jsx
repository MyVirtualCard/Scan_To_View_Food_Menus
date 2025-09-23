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

  return (
    <footer className="relative mt-12">
      <div className="bg-[#80AB5E] text-white">
        <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row md:justify-between md:items-start">
          {/* Store Info */}
          <div className="mb-6 md:mb-0 flex flex-col items-center md:items-start">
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
          </div>

          {/* Social Icons */}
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
        </div>

        {/* Copyright */}
        <div className="bg-[#6F9C52] text-center text-sm py-3">
          &copy; {new Date().getFullYear()} {Shop?.shopName}. All rights
          reserved.
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className={`fixed ${cart?.length > 0 ? 'bottom-18 sm:bottom-2 right-1' : 'bottom-2 right-1'} p-3 rounded-full bg-[#ff8b3e] text-white shadow-lg hover:bg-[#ff9946] transition z-500`}
        >
          <FaArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
};

export default StoreFooter;
