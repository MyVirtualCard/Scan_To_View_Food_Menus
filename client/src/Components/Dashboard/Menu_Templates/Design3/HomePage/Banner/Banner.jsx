import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Banner.scss";

const banners = [
  {
    id: 1,
    image:
      "https://res.cloudinary.com/dzhpz3jok/image/upload/v1758087384/banners/dksyiueuypoagf2nwv6g.jpg",
    sale: "Sale up to 20% Off",
    title: "Dunlon Car Tires & Wheels",
    buttonText: "Shop Now",
  },
  {
    id: 2,
    image:
      "https://res.cloudinary.com/dzhpz3jok/image/upload/v1758087374/banners/zwfbybx2zqn6u4ld0bkr.jpg",
    sale: "New Arrivals",
    title: "Premium Motorcycle Helmets",
    buttonText: "Shop Collection",
  },
  {
    id: 3,
    image:
      "https://res.cloudinary.com/dzhpz3jok/image/upload/v1758087362/banners/obl8znzflsomef7jcb1g.jpg",
    sale: "Flat 15% Off",
    title: "Car Accessories & Tools",
    buttonText: "Discover More",
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="banner-container">
      <AnimatePresence mode="wait">
        <motion.div
          key={banners[current].id}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="banner-slide"
          style={{
            backgroundImage: `url(${banners[current].image})`,
          }}
        >
          {/* <div className="banner-content">
            <p className="sale">{banners[current].sale}</p>
            <h2 className="title">{banners[current].title}</h2>
            <button className="banner-btn">{banners[current].buttonText}</button>
          </div> */}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
