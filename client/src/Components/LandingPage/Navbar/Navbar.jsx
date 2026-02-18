import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  Layers,
  DollarSign,
  Layout,
  Menu,
  X,
  LogIn,
  UserPlus,
} from "lucide-react";
import { MdOutlineDashboard } from "react-icons/md";
import logo from "../../../assets/logo/Shop4u.png";
import "./Navbar.scss";

export default function Navbar({
  user,
  refs,
  handleScrollTo,
  handleDashboard,
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", icon: <Home size={18} />, ref: refs?.home },
    { label: "Features", icon: <Layers size={18} />, ref: refs?.features },
    { label: "Pricing", icon: <DollarSign size={18} />, ref: refs?.pricing },
    { label: "Templates", icon: <Layout size={18} />, ref: refs?.templates },
  ];

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav_container">
        {/* Left: Logo */}
        <div className="left" onClick={() => handleScrollTo(refs?.home)}>
          <div className="logo">
            <img src={logo} alt="Shop4u" />
          </div>
        </div>

        {/* Right: Nav Links + Actions */}
        <div className="right">
          <div className={`menu_list ${open ? "open" : ""}`}>
            <ul>
              {navLinks.map(({ label, icon, ref }) => (
                <li key={label} onClick={() => handleScrollTo(ref)}>
                  {icon} {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="actions">
            {!user ? (
              <>
                <div className="login">
                  <Link to="/login">
                    <LogIn size={16} /> Login
                  </Link>
                </div>
                <div className="register">
                  <Link to="/register">
                    <UserPlus size={16} /> Register
                  </Link>
                </div>
              </>
            ) : (
              <div className="login">
                <button onClick={handleDashboard}>
                  <MdOutlineDashboard size={18} />
                  {user?.firstname || "Dashboard"}
                </button>
              </div>
            )}
          </div>

          {user && (
            <button
              onClick={handleDashboard}
              className="flex items-center gap-1 text-gray-600 hover:text-gray-700 hover:border-gray-400 font-semibold border border-gray-300 rounded-sm px-5 py-2 mobile_button"
            >
              <MdOutlineDashboard />
              {user?.firstname.slice(0, 11)}
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            className="mobile_menu_btn"
            onClick={() => setOpen(!open)}
            aria-label="Menu Toggle"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
