import React from 'react'
import './New_Template.scss'
import Navbar from './NavBar/Navbar';
import CategoryList from './NavBar/CategoryList';
import Banner from './Banner/Banner';
import CategoriesRow from './Category/CategoryList';
import Static_LatestProducts from './LatestProduct/Static_LatestProducts';
import Static_Offers from './Offers/Static_Offers';
import DealOfWeek from './Offers/Static_Offers';
import NewsletterSection from './NewsletterSection/NewsletterSection';
import Static_Footer from './Footer/Static_Footer';
const New_Template1 = () => {
  return (
    <>
    <div className="new_template1_container w-full h-full max-w-9xl mx-auto">
    {/* TopNav */}
    <Navbar/>
    {/* CategoryList */}
    <CategoryList/>
    {/* Banner */}
    <Banner/>
    {/* Categories */}
    <CategoriesRow/>
    {/* LatestProduct */}
    <Static_LatestProducts/>
    {/* Offers */}
    <DealOfWeek/>
    {/* Newsletter */}
    <NewsletterSection/>
    {/* Footer */}
    <Static_Footer/>
    </div>
    </>
  )
}

export default New_Template1;