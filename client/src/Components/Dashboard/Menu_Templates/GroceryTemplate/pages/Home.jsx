import React, { useContext, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";

import HeroBanner from "../components/Hero/HeroBanner";
import FeatureStrip from "../components/Features/FeatureStrip";
import CategoryCarousel from "../components/Categories/CategoryCarousel";
import PromoBanners from "../components/Promos/PromoBanners";
import ProductGrid from "../components/Products/ProductGrid";
import Dynamic_LatestProducts from "../components/LatestProduct/Dynamic_LatestProducts";
import PopularProducts from "../components/PopularProducts/PopularProducts";
import WhyShopWithUs from "../components/WhyShopWithUs";
import CustomerReviews from "../components/CustomerReviews";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import { IoCloseOutline } from "react-icons/io5";
import ClientSignup from "./ClientAuth/SignUp";
import { AppContext } from "../../../../../../Context/Global_Context";
import {
  CheckCircle2,
  Heart,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import signinImage from "../../../../../assets/undraw/client_register.png";
const Home = () => {
  const {
    backendUrl,
    setClient,
    cart,
    client,
    signUpToggle,
    setSignUpToggle,
    isVariantSheetOpen,
    setIsVariantSheetOpen,
    plan,
    setPageLoading,
    pageLoading,
  } = useContext(AppContext);
  const { Shop, Categories, Items } = useOutletContext();

  const [loading, setLoading] = useState(false);
  const heroRef = useRef(null);

  // Track hero scrolling
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Move content panel upward as hero scrolls away
  const panelY = useTransform(scrollYProgress, [0, 0.8], [0, -85]);

  // Smooth spring animation
  const smoothPanelY = useSpring(panelY, {
    stiffness: 100,
    damping: 25,
    mass: 0.6,
  });

  // Slight shadow transition while scrolling
  const shadowOpacity = useTransform(scrollYProgress, [0, 0.5], [0.04, 0.14]);

  return (
    <main className="relative w-full overflow-x-clip bg-[#f8faf7] pb-0">
      {/* HERO SECTION */}
      <section ref={heroRef} className="relative z-0 w-full">
        <HeroBanner Shop={Shop} />
      </section>

      {/* ANIMATED CONTENT PANEL */}
      <motion.div
        style={{
          y: smoothPanelY,
          boxShadow: useTransform(
            shadowOpacity,
            (value) => `0 -10px 40px rgba(0,0,0,${value})`,
          ),
        }}
        className="
          relative z-20
          w-full
          overflow-hidden
          rounded-t-[28px]
          sm:rounded-t-[40px]
          bg-white
          will-change-transform
        "
      >
        {/* FEATURES */}
        <section className="w-full">
          <FeatureStrip Shop={Shop} />
        </section>

        {/* CATEGORIES */}
        {Categories?.length > 0 && (
          <section className="w-full py-3 sm:py-2">
            <CategoryCarousel Categories={Categories} Shop={Shop} />
          </section>
        )}

        {/* PROMOTIONAL BANNERS */}
        <section className="w-full py-2 sm:py-2">
          <PromoBanners Shop={Shop} Categories={Categories} />
        </section>
        {/* POPULAR PRODUCTS */}
        {Items?.length > 0 && (
          <section className="w-full py-2 sm:py-2">
            <Dynamic_LatestProducts
              Items={Items}
              Categories={Categories}
              Shop={Shop}
              title="Latest Products"
              subtitle="Explore our newly arrived products"
            />
          </section>
        )}
        {/* POPULAR PRODUCTS */}
        {Items?.length > 0 && (
          <section className="w-full py-2 sm:py-2">
            <PopularProducts
              Items={Items}
              Categories={Categories}
              Shop={Shop}
              title="Popular Products"
              subtitle="Explore our most loved products"
            />
          </section>
        )}

        <WhyShopWithUs />

        <CustomerReviews
          // Reviews={Reviews}
          // DynamicStyling={DynamicStyling}
          title="What Our Customers Say"
          subtitle="Real experiences from customers who trust our store."
        />

        <Newsletter
        // DynamicStyling={DynamicStyling}
        // onSubscribe={handleNewsletterSubscribe}
        />
      </motion.div>
    </main>
  );
};

export default Home;
