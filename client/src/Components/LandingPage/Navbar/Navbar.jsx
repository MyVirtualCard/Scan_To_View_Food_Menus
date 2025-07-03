import React from "react";
import "./Navbar.scss";
import logo from "../../../assets/logo/brand_logo.png";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <div className="nav_container">
      <div className="left">
        <div className="logo">
          <img src={logo} alt="logo" />
          <div className="name_one">
            <p>
              <span>Z</span>AP
            </p>
          </div>
          <div className="name_second">
            <p>
              <span>D</span>INE
            </p>
          </div>
        </div>
      </div>
      <div className="right">
        <div className="menu_list">
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Feature</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="actions">
          <div className="login">
            <Link to={'/login'}>Login</Link>
          </div>
          <div className="register">
            <Link to={'/register'}>Sign Up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
