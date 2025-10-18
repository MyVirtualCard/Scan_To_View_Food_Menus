import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { Star } from "lucide-react";

const TestimonialsCarousel = ({ testimonials }) => {
  const controls = useAnimation();

  // Auto-scroll horizontally
  useEffect(() => {
    controls.start({
      x: ["0%", "-100%"],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 25,
          ease: "linear",
        },
      },
    });
  }, [controls]);

  return (
    <section className="py-14 bg-gray-50 dark:bg-gray-900 text-center overflow-hidden">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900 dark:text-white">
        What Our Customers Say
      </h2>

      <motion.div
        animate={controls}
        className="flex gap-6 px-4 sm:px-16 w-max"
      >
        {testimonials.concat(testimonials).map((t, i) => (
          <motion.div
            key={i}
            className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-300 p-6 flex flex-col items-center min-w-[250px] w-full transition-transform hover:scale-105"
            whileHover={{ scale: 1.05 }}
          >
            {/* Avatar */}
            <div className="w-20 h-20 mb-4">
              <img
                src={t.avatar || "https://via.placeholder.com/150"}
                alt={t.name}
                className="w-full h-full object-cover rounded-full border-2 border-orange-500"
              />
            </div>

            {/* Rating */}
            <div className="flex mb-3">
              {Array.from({ length: t.rating }).map((_, idx) => (
                <Star key={idx} className="text-yellow-400" size={18} />
              ))}
            </div>

            {/* Review */}
            <p className="italic text-gray-600 dark:text-gray-300 mb-4 px-2">
              "{t.review}"
            </p>

            {/* Name */}
            <h4 className="font-semibold text-gray-900 dark:text-white">
              {t.name}
            </h4>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default TestimonialsCarousel;
