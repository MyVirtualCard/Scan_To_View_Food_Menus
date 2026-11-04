import React from "react";
import TopBar from "./Header/TopBar";
import Navbar from "./Header/Navbar";
import Footer from "./Footer";
// Import other layout items like CartSidebars, Footers, etc.

const FreshKartLayout = ({
  Shop,
  Categories,
  Items,
  cartOpen,
  setCartOpen,
  children,
}) => {
  console.log("FreshKartLayout received props:", {
    Shop,
    Categories,
    Items,
    cartOpen,
  });
  return (
    <div className="w-full min-h-screen bg-white font-sans text-gray-800 flex flex-col relative overflow-x-hidden max-w-8xl">
      {/* 1. Global Headers */}
      <TopBar Shop={Shop} />
      <Navbar Shop={Shop} Categories={Categories} setCartOpen={setCartOpen} />

      {/* 2. Main Dynamic Content (The Outlet) */}
      <main className="flex-1 max-w-8xl mx-auto px-0 sm:px-0 lg:px-0 space-y-10  w-full">
        {children}
      </main>

      {/* 3. Global Footer (Add your static/dynamic footer here) */}
      {/* <Footer Shop={Shop} /> */}

      <Footer
        Shop={Shop}
        // DynamicStyling={DynamicStyling}
        Categories={Categories}
      />
      {/* 4. Cart Sidebar Overlay */}
      {/* <CartSideBar cartOpen={cartOpen} setCartOpen={setCartOpen} /> */}
    </div>
  );
};

export default FreshKartLayout;
