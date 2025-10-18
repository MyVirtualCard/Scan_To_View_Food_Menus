import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import {  Star, Clock, Gift } from "lucide-react";
const TopPicks = () => {
  const [activeTab, setActiveTab] = useState("Best Seller");

  const tabs = ["New Arrival", "Best Seller", "Limited Time"];
  // Map tab names to icons
  const tabIcons = {
    "New Arrival": <Gift size={16} />,
    "Best Seller": <Star size={16} />,
    "Limited Time": <Clock size={16} />,
  };
  const products = [
    { name: "Riri Bags", price: "$3.99 /kg", img: "https://astro-store-demo.myshopify.com/cdn/shop/products/Frame1280.jpg?v=1657160386", discount: "-20%", category: "Best Seller" },
    { name: "Kipling Art Mini", price: "$2.49 /kg", img: "https://astro-store-demo.myshopify.com/cdn/shop/products/Frame1275.jpg?v=1657160434", discount: "-15%", category: "Best Seller" },
    { name: "Tasmo Bag", price: "$2.99 /kg", img: "https://astro-store-demo.myshopify.com/cdn/shop/products/Frame1278.jpg?v=1657160342", discount: "-25%", category: "New Arrival" },
    { name: "Devin 41L Trolley", price: "$4.49 /kg", img: "https://astro-store-demo.myshopify.com/cdn/shop/products/Frame1272_03b526a5-0265-4981-860a-3e3154d53cb3.jpg?v=1657160185", discount: "-10%", category: "New Arrival" },
    { name: "Milda Bag Mini", price: "$5.99 /kg", img: "https://astro-store-demo.myshopify.com/cdn/shop/products/Frame1270_4c6de462-2a36-4aa6-a874-c733b7c62c27.jpg?v=1657160146", discount: "-30%", category: "Best Seller" },
    { name: "Emelia Bag", price: "$1.99 /kg", img: "https://astro-store-demo.myshopify.com/cdn/shop/products/Frame1270.jpg?v=1657160231", discount: "-10%", category: "Best Seller" },
    { name: "Tole Green Bag", price: "$6.49 /kg", img: "https://astro-store-demo.myshopify.com/cdn/shop/products/Frame1398.jpg?v=1657160891", discount: "-20%", category: "New Arrival" },
    { name: "Kipling Backpack", price: "$2.29 /kg", img: "https://astro-store-demo.myshopify.com/cdn/shop/products/Frame1390_8a39ccb9-7909-4efb-bb14-fd466cd2d2a9.jpg?v=1657160761", discount: "-12%", category: "Limited Time" },
  ];

  const filteredProducts = products.filter((p) => p.category === activeTab);

  return (
    <section className="py-14 px-4 sm:px-16 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-white">
        Top Picks for You
      </h2>

      {/* Tabs */}
         <div className="flex justify-center mb-10">
      <div className="flex gap-4 overflow-x-auto scrollbar-hide py-1 px-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-2 flex-shrink-0 px-5 py-2 rounded-sm font-semibold transition-all duration-300 text-sm md:text-base
              ${activeTab === tab
                ? "bg-orange-500 text-white shadow-[0_0_12px_rgba(255,165,0,0.7)]"
                : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 hover:bg-orange-100 dark:hover:bg-orange-600 hover:text-orange-500"
              }`}
          >
            {tabIcons[tab]}
            <span>{tab}</span>
          </button>
        ))}
      </div>
    </div>

      {/* Products Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center"
        >
          {filteredProducts.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="relative bg-white dark:bg-gray-800   overflow-hidden flex flex-col items-center p-1 sm:p-6 w-full max-w-xs transition-all"
            >
              {/* Discount Badge */}
              <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                {item.discount}
              </span>

              {/* Product Image */}
              <div className="w-full h-64 mb-4 flex items-center justify-center overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover rounded-lg transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Product Details */}
              <p className="font-semibold text-lg text-gray-900 dark:text-white text-center">
                {item.name}
              </p>
              <p className="text-green-600 font-medium text-sm mb-4">
                {item.price}
              </p>

              {/* Add to Cart */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full text-sm font-medium transition"
              >
                <ShoppingCart size={16} /> Add to Cart
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default TopPicks;
