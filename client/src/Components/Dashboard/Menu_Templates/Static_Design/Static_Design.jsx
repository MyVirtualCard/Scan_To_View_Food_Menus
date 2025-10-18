import React, { useEffect } from 'react'
import './Static_Design.scss'
import Navbar from './Navbar/Navbar';
import HomePage from './Home/HomePage';
const Static_Design = () => {


  return (
    <>
    <div className="static_design_container min-h-screen">

        {/* Navbar */}
        {/* <nav className='h-[12vh]'>
            <Navbar/>
        </nav> */}
        {/* HomePage */}
        <HomePage/>
    </div>
    </>
  )
}

export default Static_Design;