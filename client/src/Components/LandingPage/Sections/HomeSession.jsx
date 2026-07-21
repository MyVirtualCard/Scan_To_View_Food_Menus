import { motion } from "framer-motion";
import { ShieldCheck, Globe, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";
import Lottie from "lottie-react";
import backAnime from '../../../assets/Lottie_Animation/Gradient_Back7.json'
import session1_right from "../../../assets/Landingpage/session1_right.webp";
import rightAnime from '../../../assets/Lottie_Animation/Online shopping  Black Friday.json'
// 🔹 Letter Animation for Title
const textVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const AnimatedText = ({ text }) => {
  return (
    <motion.span className="inline-block">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          custom={i}
          variants={textVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.6 }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
};

// 🔹 Variants for feature row
const featureContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const featureItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
;



const Ticker = () => {
  const items = [
    "🚀 Create Your Online Store in 2 Minutes",
    "💳 Accept UPI, Cards & Online Payments",
    "📦 Unlimited Products & Categories",
    "🌐 Custom Domain Support",
    "📈 Real-Time Order Management",
    "🎉 Start Free Today",
    "🔥 Grow Your Business Online",
  ];

  return (
    <div
      className="
      relative
      w-full
      overflow-hidden
      bg-gradient-to-r
      from-[#559e83]
      via-[#559e83]
      to-[#559e83]
      border-b
      border-white/10
      "
    >
      
      {/* Top Shine */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/80" />

      {/* Left Fade */}
      <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-[#559e83] to-transparent z-10" />

      {/* Right Fade */}
      <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-[#559e83] to-transparent z-10" />

      <motion.div
        className="flex whitespace-nowrap py-3"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...items, ...items].map((item, index) => (
          <div
            key={index}
            className="
            flex
            items-center
            gap-4
            mx-8
            text-white
            font-medium
            text-sm
            md:text-base
            "
          >
            <span>{item}</span>

            <span className="text-white/40">•</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
export default function HomeSection({
  user,
  refs,
  handleScrollTo,
  homeRef,
  ShoopingAnime,
  mobileanimations,
  mobileindex,
}) {
  return (
    <motion.section
      key="home"
      ref={homeRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="relative overflow-hidden pt-0 sm:pt-0 md:pt-0   "
    >
 
<div className="absolute top-10 left-0 bg-gradient-to-r from-white via-purple-100 to-purple-500 z-1"></div>



      {/* 🔹 Background */}
      {window.innerWidth > 767 && 
      <div className="absolute right-0 top-12 w-[100vw] min-w-[100vw] h-full   z-1 ">
         <Lottie
              animationData={backAnime}
              background="transparent"
              speed={1}
              // style={{ width: "100%", height: "100%",  }}
              loop
              autoplay
            />
      
      </div>}


      {/* 🔹 Smooth Sliding Ticker */}
      <div className="overflow-hidden whitespace-nowrap  ">
         <Ticker/>
      </div>
     

      {/* 🔹 Content Grid */}
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center sm:min-h-screen h-full">
        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center md:text-left h-full flex flex-col pt-5 md:pt-35 z-10"
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
            <AnimatedText text="Your Ecom Store" />
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#559e83] to-[#427a66]">
              <AnimatedText text="All in One Platform" />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: false, amount: 0.4 }}
            className="mt-4 text-gray-600 text-sm sm:text-base md:text-lg"
          >
            Sell your products online in a single click. Accept payments, manage
            products and receive direct WhatsApp orders.
          </motion.p>

    
          {typeof window !== "undefined" && window.innerWidth < 756 &&    <div className="image my-5 mx-auto">
                  <img src={session1_right} alt="image" className="w-[100%] h-auto" />
          </div>}
       

          {/* 🔹 Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: false, amount: 0.4 }}
            className="my-6 md:mt-6 md:my-0 flex  items-center gap-5 md:gap-10 justify-center  md:justify-start "
          >
            {!user ? (
              <Link
                to="/register"
                className="px-4 py-2 md:px-6 md:py-3 rounded-sm bg-[#559e83] text-white shadow-lg hover:scale-105 transition-transform"
              >
                Get Started
              </Link>
            ) : (
              <button
                onClick={() => handleScrollTo(refs.pricing)}
                className="px-4 py-2 md:px-6 md:py-3 rounded-sm bg-[#559e83] text-white shadow-lg hover:scale-105 transition-transform"
              >
                Explore Plans
              </button>
            )}
            <button
              onClick={() => handleScrollTo(refs.features)}
              className="px-4 py-2 md:px-6 md:py-3 rounded-md border border-gray-300  hover:bg-gray-200  transition"
            >
              Explore Features
            </button>
          </motion.div>

          {/* 🔹 Features Row */}
          <motion.div
            variants={featureContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.4 }}
            className="mt-2 md:mt-6 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500 justify-center md:justify-start"
          >
            <motion.div variants={featureItem} className="flex items-center gap-1">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              >
                <ShieldCheck className="w-4 h-4 text-purple-600" />
              </motion.div>
              Secure Checkout
            </motion.div>

            <motion.div variants={featureItem} className="flex items-center gap-1">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
              >
                <Globe className="w-4 h-4 text-blue-600" />
              </motion.div>
              Custom Domain
            </motion.div>

            <motion.div variants={featureItem} className="flex items-center gap-1">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
              >
                <CreditCard className="w-4 h-4 text-green-600" />
              </motion.div>
              Multiple Payments
            </motion.div>
          </motion.div>

          {/* 🔹 Cache Note */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            viewport={{ once: false }}
            className="mt-4 text-xs sm:text-sm text-gray-500 text-center md:text-left"
          >
            🚀 Trusted by{" "}
            <span className="font-semibold text-purple-600">05+</span> small
            businesses worldwide
          </motion.div>
        </motion.div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
          className="relative hidden sm:flex justify-start items-start h-full z-5"
        >
          {/* Pulsing background glow */}
          <div className="absolute -inset-20 bg-gradient-to-r from-purple-300/30 to-blue-300/30 blur-3xl animate-pulse"></div>

          <div className="aspect-square w-full  flex justify-center place-items-center h-full relative bottom-0 right-0">
        
            {/* <img src={session1_right} alt="image" className="w-[100%] h-auto" /> */}
              <Lottie
              animationData={rightAnime}
              background="transparent"
              speed={1}
              // style={{ width: "100%", height: "100%",  }}
              loop
              autoplay
            />
      
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
