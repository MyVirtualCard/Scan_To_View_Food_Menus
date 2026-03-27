import { motion } from "framer-motion";
import { Mail, CheckCircle } from "lucide-react";

const DUMMY_NEWSLETTER_CONFIG = {
  enabled: true,
  title: "Get Deals & Updates",
  subtitle: "Subscribe to receive special offers, price drops, and new arrivals.",
  perks: [
    "Exclusive subscriber discounts",
    "Early access to sales",
    "New product alerts",
  ],
  ctaText: "Subscribe",
};

export default function NewsletterSection({ config,mobileNavbarStyle }) {
  // 🔑 Decide final config
  const finalConfig =
    config === undefined || config === null
      ? DUMMY_NEWSLETTER_CONFIG
      : config;

  // ❌ Explicitly disabled by admin
  if (finalConfig?.enabled === false) return null;

  return (
    <div className="w-full bg-gray-50 pb-16 sm:py-16 sm:px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="
          w-full sm:max-w-9xl mx-auto
          bg-white
          border border-gray-200
          rounded-none
          shadow-sm
          p-4 md:p-12
          grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10
        "
      >
        {/* LEFT – VALUE */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
            {finalConfig.title}
          </h3>

          <p className="text-gray-600 mt-3 max-w-md">
            {finalConfig.subtitle}
          </p>

          <ul className="mt-5 space-y-2">
            {finalConfig.perks.map((perk, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-sm text-gray-700"
              >
                <CheckCircle size={16}  style={{
    color:`${mobileNavbarStyle?.backgroundColor || '#000'}`
  }}/>
                {perk}
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT – ACTION */}
        <div className="flex flex-col justify-center">
          <form
            className="
              flex flex-col sm:flex-row
              gap-3
              bg-gray-100
              p-2
              rounded-xl
            "
          >
            <div className="flex items-center gap-2 sm:px-3 bg-white rounded-lg flex-1 relative">
              <Mail size={18} className="text-gray-400 absolute left-2 sm:left-5" />
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full py-3 px-8 text-sm text-gray-700 focus:outline-none border border-gray-300"
              />
            </div>

          <p className="text-xs text-gray-500 sm:mt-3 pl-1 sm:pl-5 block sm:hidden">
            No spam. Unsubscribe anytime.
          </p>
            <button
              type="submit"
              className="
                px-6 py-3
                rounded-sm
                bg-gray-900 text-white
                text-sm font-semibold
                hover:bg-black
                transition
              "
                style={{
    background:`${mobileNavbarStyle?.backgroundColor || '#000'}`,
        color:`${mobileNavbarStyle?.color || '#000'}`,
  }}
            >
              {finalConfig.ctaText} Now
            </button>
          </form>

          <p className="text-xs text-gray-500 sm:mt-3 pl-3 sm:pl-5 hidden sm:block">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
