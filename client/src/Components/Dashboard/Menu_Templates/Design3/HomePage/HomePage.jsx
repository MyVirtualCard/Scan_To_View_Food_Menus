import React from "react";
import "./HomePage.scss";
import { CiSearch } from "react-icons/ci";
import HomeNavbar from "./Navbar/HomeNavbar";
import Banner from "./Banner/Banner";
import ShopCategories from "./Categories/ShopCategories";
import BestSeller from "./BestSeller/BestSeller";

const HomePage = () => {
  return (
    <>
      <div className="home_page_container">
        {/* navbar */}
        <HomeNavbar />
        {/* banner */}
        <Banner/>
        {/* categories */}
        <ShopCategories/>
        {/* bestseller */}
        <BestSeller/>
      </div>
    </>
  );
};
export default HomePage;
