// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import {
//   Home,
//   Layers,
//   DollarSign,
//   Layout,
//   Menu,
//   X,
//   LogIn,
//   UserPlus,
// } from "lucide-react";
// import { MdOutlineDashboard } from "react-icons/md";
// import logo from "../../../assets/logo/Shop4u.png";
// import "./Navbar.scss";

// export default function Navbar({
//   user,
//   refs,
//   handleScrollTo,
//   handleDashboard,
// }) {
//   const [open, setOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 40);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const navLinks = [
//     { label: "Home", icon: <Home size={18} />, ref: refs?.home },
//     { label: "Features", icon: <Layers size={18} />, ref: refs?.features },
//     { label: "Pricing", icon: <DollarSign size={18} />, ref: refs?.pricing },
//     { label: "Templates", icon: <Layout size={18} />, ref: refs?.templates },
//   ];

//   return (
//     <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
//       <div className="nav_container">
//         {/* Left: Logo */}
//         <div className="left" onClick={() => handleScrollTo(refs?.home)}>
//           <div className="logo">
//             <img src={logo} alt="Shop4u" />
//           </div>
//         </div>

//         {/* Right: Nav Links + Actions */}
//         <div className="right">
//           <div className={`menu_list ${open ? "open" : ""}`}>
//             <ul>
//               {navLinks.map(({ label, icon, ref }) => (
//                 <li key={label} onClick={() => handleScrollTo(ref)}>
//                   {icon} {label}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="actions">
//             {!user ? (
//               <>
//                 <div className="login">
//                   <Link to="/login">
//                     <LogIn size={16} /> Login
//                   </Link>
//                 </div>
//                 <div className="register">
//                   <Link to="/register">
//                     <UserPlus size={16} /> Register
//                   </Link>
//                 </div>
//               </>
//             ) : (
//               <div className="login">
//                 <button onClick={handleDashboard}>
//                   <MdOutlineDashboard size={18} />
//                   {user?.firstname || "Dashboard"}
//                 </button>
//               </div>
//             )}
//           </div>

//           {user && (
//             <button
//               onClick={handleDashboard}
//               className="flex items-center gap-1 text-gray-600 hover:text-gray-700 hover:border-gray-400 font-semibold border border-gray-300 rounded-sm px-5 py-2 mobile_button"
//             >
//               <MdOutlineDashboard />
//               {user?.firstname.slice(0, 11)}
//             </button>
//           )}

//           {/* Mobile Menu Button */}
//           <button
//             className="mobile_menu_btn"
//             onClick={() => setOpen(!open)}
//             aria-label="Menu Toggle"
//           >
//             {open ? <X size={22} /> : <Menu size={22} />}
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }



import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  LayoutTemplate,
  DollarSign,
  Sparkles,
  Menu,
  X,
  LogIn,
  UserPlus,
} from "lucide-react";
import { MdOutlineDashboard } from "react-icons/md";
import logo from "../../../assets/logo/Shop4u.png";

export default function Navbar({
  user,
  refs,
  handleScrollTo,
  handleDashboard,
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const navLinks = [
    {
      label: "Home",
      icon: <Home size={18} />,
      ref: refs?.home,
    },
    {
      label: "Features",
      icon: <Sparkles size={18} />,
      ref: refs?.features,
    },
    {
      label: "Pricing",
      icon: <DollarSign size={18} />,
      ref: refs?.pricing,
    },
    {
      label: "Templates",
      icon: <LayoutTemplate size={18} />,
      ref: refs?.templates,
    },
  ];

  return (
    <header
      className={`
      fixed top-0 left-0 w-full z-50
      transition-all duration-300
      ${
        scrolled
          ? "bg-white/90 backdrop-blur-lg shadow-lg"
          : "bg-transparent"
      }
      `}
    >
      <div
        className="
        max-w-8xl
        mx-auto
        px-4
        sm:px-6
        lg:px-8
        h-20
        flex
        items-center
        justify-between
      "
      >
        {/* LOGO */}
        <div
          className="cursor-pointer flex items-center"
          onClick={() => handleScrollTo(refs?.home)}
        >
          <img
            src={logo}
            alt="OnlineShop4U"
            className="h-12 object-contain"
          />
        </div>

        {/* DESKTOP MENU */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <button
              key={item.label}
              onClick={() => handleScrollTo(item.ref)}
              className="
              flex items-center gap-2
              text-gray-700
              font-medium
              hover:text-violet-600
              transition-all
              duration-300
              "
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* RIGHT SIDE */}
        <div className="hidden lg:flex items-center gap-3">
          {!user ? (
            <>
              <Link
                to="/login"
                className="
                flex items-center gap-2
                px-5 py-2.5
                rounded-sm
                border
                border-gray-300
                text-gray-700
                hover:border-violet-500
                hover:text-violet-600
                transition
                "
              >
                <LogIn size={18} />
                Login
              </Link>

              <Link
                to="/register"
                className="
                flex items-center gap-2
                px-6 py-2.5
                rounded-sm
                bg-gradient-to-r
                from-violet-600
                to-indigo-600
                text-white
                shadow-lg
                hover:scale-105
                transition-all
                "
              >
                <UserPlus size={18} />
                Start Free
              </Link>
            </>
          ) : (
            <button
              onClick={handleDashboard}
              className="
              flex items-center gap-2
              px-5 py-2.5
              rounded-sm
              bg-gradient-to-r
              from-violet-600
              to-indigo-600
              text-white
              font-semibold
              shadow-lg
              "
            >
              <MdOutlineDashboard size={20} />
              {user?.firstname}
            </button>
          )}
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="
          lg:hidden
          p-2
          rounded-lg
          border
          border-gray-200
          "
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
        lg:hidden
        overflow-hidden
        transition-all
        duration-300
        ${
          open
            ? "max-h-screen h-[100vh] opacity-100 absolute top-[10vh] left-0 w-full"
            : "max-h-0 opacity-0"
        }
        `}
      >
        <div
          className="
          bg-white
          shadow-xl
          px-5
          py-5
          space-y-4
          h-full
          "
        >
          {navLinks.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                handleScrollTo(item.ref);
                setOpen(false);
              }}
              className="
              flex
              items-center
              gap-3
              w-full
              py-3
              text-gray-700
              font-medium
              "
            >
              {item.icon}
              {item.label}
            </button>
          ))}

          <div className="border-t border-gray-300 pt-4 flex flex-col gap-3">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="
                  text-center
                  py-3
                  rounded-sm
                  border
                  border-gray-400
                  "
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="
                  text-center
                  py-3
                  rounded-sm
                  bg-violet-600
                  text-white
                  "
                >
                  Start Free
                </Link>
              </>
            ) : (
              <button
                onClick={handleDashboard}
                className="
                py-3
                rounded-sm
                bg-violet-600
                text-white
                flex
                justify-center
                items-center
                gap-2
                "
              >
                <MdOutlineDashboard />
                Dashboard
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}