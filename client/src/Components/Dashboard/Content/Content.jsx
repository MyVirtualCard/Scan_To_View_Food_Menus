import React from 'react'
import './Content.scss'
import { FaCaretDown } from "react-icons/fa6";
import {Link,Outlet,useLocation} from 'react-router-dom'
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import Dashboard from '../Pages/Dashboard';
import Shop from '../Pages/Shop'

const Content = () => {
   let location=useLocation();
  return (
   <>
   <div className="content_container">
<div className="top_nav">
    <div className="left_side">
       <h3><Link to={'/'}>Home</Link> <MdKeyboardDoubleArrowRight className='icon'/> <span>{location.pathname.split('/')[2].charAt(0).toUpperCase() +location.pathname.split('/')[2].slice(1,30)}
        </span></h3>
    </div>
    <div className="right_side">
        <div className="logo">
           K
        </div>
        <div className="user_details">
         <h5>Kodiyarasu</h5>
         <small>kodiyarasu01@gmail.com</small>
        </div>
        <div className="icon">
          <FaCaretDown/>
        </div>
    </div>
</div>
<div className="page_container">

  {/* Dashboard page */}
  {/* {window.location.pathname === '/uadmin/dashboard' ? <Dashboard/> : ''} */}

  {/* Shop Page */}
   {/* {window.location.pathname === '/uadmin/My-Shop' ? <Shop/> : ''} */}
       <Outlet/>
</div>
   </div>
   </>
  )
}

export default Content;