import React, { useContext, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { IoIosArrowUp } from "react-icons/io";
import { AppContext } from "../../../../../../../Context/Global_Context";
import axios from "axios";

export default function HomeFooter({Shop,DynamicStyling,Categories}) {
    const navbarStyling = DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};
let{backendUrl}=useContext(AppContext);
let category=Categories.map((data)=>{
    return data.categoryName
});

  const footerLinks = [
    {
      title: "Menu",
      links: ["Home", "Categories", "Best Selling", "Discount Products"],
    },
    {
      title: "Catalog",
      links: category?.slice(0,5),
    },
  ];
    const shopUsername = Shop?.shopUsername;
    const banners = useMemo(() => Shop?.banner || [], [Shop]);
    const bannerStyling = useMemo(() => DynamicStyling?.banners || {}, [DynamicStyling]);
      const [selectedBanner, setSelectedBanner] = useState(null);
        const [current, setCurrent] = useState(0);
/** Fetch selected banner */
  useEffect(() => {
    if (!shopUsername) return;
    const fetchBanner = async () => {
      try {
        const res = await axios.get(
          `${backendUrl}/api/theme/banner/${shopUsername}`
        );
        if (res.data.success && res.data.data.length > 0) {
          setSelectedBanner(res.data.data[current] || null);
        } else {
          setSelectedBanner(null);
        }
      } catch (err) {
        console.error("Banner fetch error:", err);
        setSelectedBanner(null);
      }
    };
    fetchBanner();
  }, [shopUsername, current, backendUrl]);
  return (
    <footer className="w-full bg-[#646464] text-white pt-16 pb-10 px-6 md:px-12 lg:px-10">
      <div className="max-w-[100%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">

        {/* LOGO + DESCRIPTION */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="col-span-3"
        >
          <div className="flex items-center gap-2">
            <div className="w-40 h-8 rounded-sm">
                <img src={Shop?.logo?.url} alt="" />
            </div>
            {/* <h1 className="text-2xl font-bold">{Shop?.shopName}</h1> */}
          </div>

          <p className="mt-4 text-sm font-semibold">
           {selectedBanner?.description || ''}
          </p>

          <p className="mt-4 text-white text-sm leading-relaxed">
       {Shop?.description}
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6 text-xl text-white">
            <FaTwitter className="hover:text-black transition" />
            <FaFacebookF className="hover:text-black transition" />
            <FaYoutube className="hover:text-black transition" />
            <FaInstagram className="hover:text-black transition" />
          </div>
        </motion.div>

        {/* FOOTER LINK SECTIONS */}
        {footerLinks.map((section, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-lg mb-4">{section.title}</h3>
            <ul className="space-y-3">
              {section.links.map((link, i) => (
                <li
                  key={i}
                  className="text-white hover:text-black transition cursor-pointer"
                >
                  {link}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-300 mt-10 pt-6 text-center text-sm text-white">
        © {new Date().getFullYear()} <span className="font-bold">{Shop?.shopUsername} Inc.</span> All Rights Reserved.
      </div>

      {/* Scroll To Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 bg-gray-500 hover:bg-gray-600 outline-none text-white p-3 rounded-sm border-none z-999 flex justify-center items-center transition"
      >
        <IoIosArrowUp size={20} />
      </button>
    </footer>
  );
}
