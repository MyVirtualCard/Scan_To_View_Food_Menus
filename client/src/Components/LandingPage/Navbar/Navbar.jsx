import React, { useContext } from "react";
import "./Navbar.scss";
import logo from "../../../assets/logo/brand_logo.png";
import { Link } from "react-router-dom";
import { AppContext } from "../../../../Context/Global_Context";
import { MdDashboard } from "react-icons/md";
import { CiLogin } from "react-icons/ci";
import { FaUserPlus } from "react-icons/fa6";
const Navbar = () => {
  const { user } = useContext(AppContext);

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
          {!user ? (
            <>
              <div className="login">
                <Link to={"/login"}>
                  Login <CiLogin />
                </Link>
              </div>
              <div className="register">
                <Link to={"/register"}>
                 Register <FaUserPlus />
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="login">
                <Link to={"/client/dashboard"}>
                  <MdDashboard />
                  {user?.firstname}
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
