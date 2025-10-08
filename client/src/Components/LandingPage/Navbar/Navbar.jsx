// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { Home, Layers, DollarSign, Layout, LogIn, UserPlus, Menu, X } from "lucide-react";
// import { motion } from "framer-motion";
// import logo from "../../../assets/logo/Shop4u.png";
// import { MdOutlineDashboard } from "react-icons/md";
// export default function Navbar({ user, refs, handleScrollTo, handleDashboard }) {
//   const [open, setOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 30);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header
//       className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 
//       ${scrolled ? "backdrop-blur-md bg-white/80 shadow-md py-2" : "bg-transparent py-4"}`}
//     >
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-2 sm:px-6">
//         {/* Logo */}
//         <motion.div
//           whileHover={{ scale: 1.05 }}
//           className="flex items-center gap-2 cursor-pointer"
//           onClick={() => handleScrollTo(refs.home)}
//         >
//           <img src={logo} alt="logo" className="w-36 sm:w-44 object-contain" />
//         </motion.div>

//         {/* Desktop Nav */}
//         <nav className="hidden md:flex items-center gap-8 font-medium text-gray-700">
//           {[
//             { icon: Home, label: "Home", ref: refs.home },
//             { icon: Layers, label: "Features", ref: refs.features },
//             { icon: DollarSign, label: "Pricing", ref: refs.pricing },
//             { icon: Layout, label: "Templates", ref: refs.templates },
//           ].map(({ icon: Icon, label, ref }) => (
//             <motion.button
//               key={label}
//               onClick={() => handleScrollTo(ref)}
//               whileHover={{ scale: 1.1 }}
//               className="relative flex items-center gap-1 hover:text-purple-600 transition"
//             >
//               <Icon size={16} />
//               {label}
//               <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-purple-600 transition-all group-hover:w-full"></span>
//             </motion.button>
//           ))}
//         </nav>

// {user &&   
// <div className="flex md:hidden dash">
//      <button
//               onClick={handleDashboard}
//               className="flex items-center gap-2 text-gray-600 hover:text-gray-700 hover:border-gray-400 font-semibold border border-gray-300 rounded-sm px-5 py-2 text-xs"
//             >
//              <MdOutlineDashboard />
//               {user?.firstname?.slice(0,12)}
//             </button>
//         </div>}
      

//         {/* Desktop Buttons */}
//         <div className="hidden md:flex items-center gap-4">
//           {!user ? (
//             <>
//               <Link
//                 to="/login"
//                 className="flex items-center gap-1 px-5 py-2 rounded-md border border-purple-400 text-purple-700 hover:bg-purple-50 transition"
//               >
//                 <LogIn size={16} /> Login
//               </Link>
//               <Link
//                 to="/register"
//                 className="flex items-center gap-1 px-5 py-2 rounded-md bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:opacity-90 transition"
//               >
//                 <UserPlus size={16} /> Register
//               </Link>
//             </>
//           ) : (
//             <button
//               onClick={handleDashboard}
//               className="flex items-center gap-2 text-gray-600 hover:text-gray-700 hover:border-gray-400 font-semibold border border-gray-300 rounded-sm px-5 py-2"
//             >
//              <MdOutlineDashboard />
//               {user?.firstname}
//             </button>
//           )}
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden p-0 rounded-md hover:bg-purple-50"
//           onClick={() => setOpen(!open)}
//         >
//           {open ? <X size={20} /> : <Menu size={20} />}
//         </button>
//       </div>

//       {/* Mobile Nav */}
//       {open && (
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="md:hidden bg-white/95 shadow-lg border-t border-gray-400 px-6 py-4 space-y-6"
//         >
//           {[
//             { icon: Home, label: "Home", ref: refs.home },
//             { icon: Layers, label: "Features", ref: refs.features },
//             { icon: DollarSign, label: "Pricing", ref: refs.pricing },
//             { icon: Layout, label: "Templates", ref: refs.templates },
//           ].map(({ icon: Icon, label, ref }) => (
//             <button
//               key={label}
//               onClick={() => handleScrollTo(ref)}
//               className="flex items-center gap-2 text-gray-700 hover:text-purple-600 w-full text-left"
//             >
//               <Icon size={18} /> {label}
//             </button>
//           ))}

//           {!user ? (
//             <div className="pt-4 border-t flex flex-col gap-3">
//               <Link
//                 to="/login"
//                 className="flex items-center gap-2 px-4 py-2 rounded-md border border-purple-400 text-purple-700 hover:bg-purple-50 justify-center"
//               >
//                 <LogIn size={18} /> Login
//               </Link>
//               <Link
//                 to="/register"
//                 className="flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:opacity-90 justify-center"
//               >
//                 <UserPlus size={18} /> Register
//               </Link>
//             </div>
//           ) : (
         
//                <button
//               onClick={handleDashboard}
//               className="flex items-center gap-2 text-gray-600 hover:text-gray-700 hover:border-gray-400 font-semibold border border-gray-300 rounded-sm px-5 py-2"
//             >
//              <MdOutlineDashboard />
//               {user?.firstname}
//             </button>
//           )}
//         </motion.div>
//       )}
//     </header>
//   );
// }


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

export default function Navbar({ user, refs, handleScrollTo, handleDashboard }) {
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

          {user &&     <button
              onClick={handleDashboard}
              className="flex items-center gap-1 text-gray-600 hover:text-gray-700 hover:border-gray-400 font-semibold border border-gray-300 rounded-sm px-5 py-2 mobile_button"
            >
             <MdOutlineDashboard />
              {user?.firstname.slice(0,11)}
            </button> }
         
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
