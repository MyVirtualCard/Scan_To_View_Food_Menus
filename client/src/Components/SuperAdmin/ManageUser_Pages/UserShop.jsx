import React from "react";
import Lottie from "lottie-react";
import shopAnime from "../../../assets/Lottie_Animation/shop.json";
import { motion } from "framer-motion";
import { FaSquarePhone, FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa6";
import { MdLocationOn } from "react-icons/md";
import { IoLogoWhatsapp } from "react-icons/io";
import Slider from "react-slick";
// Dummy Banner Fallback
const dummyBanner =
  "https://via.placeholder.com/400x200.png?text=No+Banner+Available";

const UserShop = ({shop }) => {
  // Slider settings
  const sliderSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 3,
    arrows: true,
    adaptiveHeight: true,
  };

  // Handle Contact Button
  const handleContact = () => {
    const phone = shop[0]?.phone;
    if (!phone) return;

    // WhatsApp link if phone exists
    const whatsappUrl = `https://wa.me/+91${phone}`;
    const callUrl = `tel:${phone}`;

    // If WhatsApp number valid, open WhatsApp
    window.open(whatsappUrl, "_blank") ||
      window.open(callUrl, "_self"); // fallback to call
  };

  console.log(shop)
  return (
    <>
      {/* If No Shop Found Display Add Shop Note */}
      {shop?.length <= 0 && (
        <div className="shop_container">
          <div className="icon">
            <Lottie
              animationData={shopAnime}
              background="transparent"
              speed="1"
              style={
                window.innerWidth > 776 ? { width: "25%" } : { width: "50%" }
              }
              loop
              autoplay
            ></Lottie>
          </div>
          {/* Note */}
          <motion.div
            className="note mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <p className="text-gray-700 text-lg md:text-xl font-medium text-center">
              Not yet created their Shop 🛍 <br />
              <span className="text-purple-600 font-semibold text-center text-sm">
                Ready to add your first Shop?
              </span>
            </p>
          </motion.div>
        </div>
      )}

      {/* If Shop Found */}
      {shop?.length > 0 && (
        <motion.div
          className="p-6 max-w-5xl mx-auto bg-gradient-to-r from-purple-50 to-pink-50 shadow-xl rounded-md space-y-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header Section */}
          <div className="flex items-center space-x-4">
            <img
              src={shop[0]?.logo?.url}
              alt="Shop Logo"
              className="w-16 h-16 rounded-full border-2 border-purple-300 shadow-md"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {shop[0]?.shopName}
              </h2>
              <p className="text-sm text-gray-500">{shop[0]?.shopUsername}</p>
            </div>
          </div>

  
                    {/* Banner Slider */}
          <Slider {...sliderSettings} className="rounded-lg py-3  overflow-hidden">
            {(shop[0]?.banner?.length > 0
              ? shop[0]?.banner
              : [{ url: dummyBanner }]
            ).map((item, index) => (
              <motion.img
                key={index}
                src={item.url || dummyBanner}
                alt={`banner-${index}`}
                className="w-50 h-30 md:h-34 px-1 object-cover rounded-md"
                whileHover={{ scale: 1.02 }}
              />
            ))}
          </Slider>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
            <p className="text-gray-700">
              <MdLocationOn className="inline text-red-500 mr-2" />
              {shop[0]?.addressLine1},
           {shop[0]?.city}, <br/>{shop[0]?.state} - {shop[0]?.pincode}
            </p>
            <p className="text-gray-700">
              <FaSquarePhone className="inline text-green-600 mr-2" />
              {shop[0]?.phone}
            </p>
            <p className="text-gray-600 text-sm">
              <span className="font-semibold">Category:</span>{" "}
              {shop[0]?.type || "Grocery & Essentials"}
            </p>
            <p className="text-gray-600 text-sm">
              <span className="font-semibold">GST:</span>{" "}
              {shop[0]?.gst + '%' || "N/A"}
            </p>
          </div>

          {/* Description */}
          <motion.div
            className="bg-white p-0 rounded-lg shadow-inner"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="title">
                <h4>Description</h4>
            </div>
            <p className="text-gray-700 text-sm">{shop[0]?.description}</p>
          </motion.div>

          {/* Social Links */}
          <div className="flex space-x-4 mt-4 justify-center">
            {shop[0]?.facebook && (
              <a
                href={shop[0]?.facebook}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 text-xl hover:scale-110 transition"
              >
                <FaFacebook />
              </a>
            )}
            {shop[0]?.instagram && (
              <a
                href={shop[0]?.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-pink-500 text-xl hover:scale-110 transition"
              >
                <FaInstagram />
              </a>
            )}
            {shop[0]?.linkedin && (
              <a
                href={shop[0]?.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-blue-700 text-xl hover:scale-110 transition"
              >
                <FaLinkedin />
              </a>
            )}
            {shop[0]?.youtube && (
              <a
                href={shop[0]?.youtube}
                target="_blank"
                rel="noreferrer"
                className="text-red-600 text-xl hover:scale-110 transition"
              >
                <FaYoutube />
              </a>
            )}
          </div>

              {/* Footer */}
          <div className="flex justify-between items-center mt-6">
            <p className="text-xs text-gray-500">
              Created: {new Date(shop[0]?.createdAt).toLocaleDateString()}
            </p>
            <motion.button
              className="flex items-center bg-purple-600 text-white px-5 py-2 rounded-full shadow-md hover:bg-purple-700"
              whileTap={{ scale: 0.9 }}
              onClick={handleContact}
            >
              <IoLogoWhatsapp className="mr-2" /> Contact Shop
            </motion.button>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default UserShop;
