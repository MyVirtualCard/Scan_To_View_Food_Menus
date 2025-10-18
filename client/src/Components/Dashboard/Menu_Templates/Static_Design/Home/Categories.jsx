import { motion } from "framer-motion";

const Categories = () => {
  const categories = [
    {
      name: "Backpack",
      count: 12,
      img: "https://astro-store-demo.myshopify.com/cdn/shop/files/coll_1.jpg?v=1657168345",
    },
    {
      name: "Tote Bag",
      count: 10,
      img: "https://astro-store-demo.myshopify.com/cdn/shop/files/coll_2.jpg?v=1657168391",
    },
    {
      name: "Cross Bag",
      count: 8,
      img: "https://astro-store-demo.myshopify.com/cdn/shop/files/coll_3.jpg?v=1657168402",
    },
    {
      name: "Body Bag",
      count: 14,
      img: "https://astro-store-demo.myshopify.com/cdn/shop/files/coll_4.jpg?v=1657168411",
    },
  ];

  return (
    <section className="py-12 px-2 sm:px-16 bg-gray-50 dark:bg-gray-900 text-center">
      <h2 className="text-3xl font-bold mb-10 text-gray-800 dark:text-white">
        Shop by Category
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-8 justify-center">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            className="flex flex-col items-center rounded-2xl bg-white dark:bg-gray-800 p-2 sm:p-6 transition-all cursor-pointer"
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <div className="w-auto h-30 md:w-70 md:h-70 rounded-2xl overflow-hidden flex items-center justify-center bg-gray-100">
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>

            <h3 className="mt-5 font-semibold text-lg md:text-xl text-gray-900 dark:text-gray-100">
              {cat.name}
            </h3>

            <span className="text-sm text-orange-500 font-medium mt-1">
              {cat.count} Items
            </span>

            <motion.button
              whileTap={{ scale: 0.95 }}
              className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-full text-sm font-medium hover:bg-orange-600 transition"
            >
              Explore
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
