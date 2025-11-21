// import { useState } from "react";
// import { CiSearch } from "react-icons/ci";
// import { AiOutlineHeart, AiOutlineShoppingCart, AiOutlineUser, AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
// import logo from "../../../../../../assets/logo/logo.png";

// export default function HomeNavbar({Shop,DynamicStyling}) {
//   const [open, setOpen] = useState(false);
//   const [navbarStyling,setNavbarStyling]=useState(DynamicStyling?.topNavbar?.navbarStyle)

//   return (
//     <header className={`w-full ${navbarStyling?.backgroundColor !=null
//  ?  navbarStyling?.backgroundColor :  'bg-white'}  h-[10vh] shadow-sm sticky top-0 z-50`}>
//       <div className="max-w-7xl mx-auto px-4 py-4 h-[100%] flex items-center justify-between">

//         {/* LEFT — MENU */}
//         <div className="hidden lg:flex items-center gap-3 text-[14px]">
//           <span className="text-[#8aa27a] cursor-pointer">Home</span>
//           <span className="text-gray-900">|</span>

//           <span className="hover:text-[#8aa27a] cursor-pointer">Categories</span>
//           <span className="text-gray-900">|</span>

//           <span className="hover:text-[#8aa27a] cursor-pointer">Best Selling</span>
//           <span className="text-gray-900">|</span>

//           <span className="hover:text-[#8aa27a] cursor-pointer">Famous Collection</span>
          
//         </div>

//         {/* MOBILE HAMBURGER */}
//         <button
//           onClick={() => setOpen(!open)}
//           className="lg:hidden text-3xl"
//         >
//           {open ? <AiOutlineClose /> : <AiOutlineMenu />}
//         </button>

//         {/* CENTER — LOGO */}
//         <div className="absolute left-1/2 -translate-x-1/2 h-[100%]">
//           <img src={Shop?.logo?.url} alt="logo" className="h-[100%] object-contain" />
//         </div>

//         {/* RIGHT — ACTIONS */}
//         <div className="flex items-center gap-6 text-[15px]">

//           {/* Search */}
//           <CiSearch className="text-xl cursor-pointer" />

//           {/* Wishlist */}
//           <div className="flex items-center gap-1 cursor-pointer relative">
//             <AiOutlineHeart className="text-xl" />
//             <div className="count absolute -top-2 -right-2 bg-amber-700  rounded-full text-[10px] w-4 h-4 flex justify-center place-items-center text-white">
//               0
//             </div>
         
//           </div>
//       {/* Cart */}
//           <div className="flex items-center gap-1 cursor-pointer relative">
//             <AiOutlineShoppingCart className="text-xl" />
//                 <div className="count absolute -top-2 -right-2 bg-amber-700  rounded-full text-[10px] w-4 h-4 flex justify-center place-items-center text-white">
//               0
//             </div>
//           </div>
//           {/* My Account */}
//           <div className="flex items-center gap-1 cursor-pointer">
//             <AiOutlineUser className="text-xl" />
//             <span className="hidden sm:block text-sm">Sign In</span>
//           </div>

    
//         </div>
//       </div>

//       {/* MOBILE MENU DROPDOWN */}
//       {open && (
//         <div className="lg:hidden bg-white px-6 pb-4 space-y-4 text-[16px] font-medium border-t">
//           <span className="block py-1">Home</span>
//           <span className="block py-1">Shop</span>
//           <span className="block py-1">Products</span>
//           <span className="block py-1">Blog</span>
//           <span className="block py-1">Pages</span>
//         </div>
//       )}
//     </header>
//   );
// }


import { useState, useMemo } from "react";
import {
  CiSearch
} from "react-icons/ci";
import {
  AiOutlineHeart,
  AiOutlineShoppingCart,
  AiOutlineUser,
  AiOutlineMenu,
  AiOutlineClose,
} from "react-icons/ai";
import { hover } from "framer-motion";

export default function HomeNavbar({ Shop, DynamicStyling }) {
  const [open, setOpen] = useState(false);

  // Extract styling (undefined-safe)
  const navbarStyling = DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};

  // Convert dynamic values to inline styles
  const dynamicStyles = useMemo(() => {
    return {
      backgroundColor: navbarStyling.backgroundColor || "#ffffff",
      color: navbarStyling.textColor || "#000000",
      fontFamily: navbarStyling.fontFamily || "inherit",
      fontSize: navbarStyling.fontSize ? `${navbarStyling.fontSize}px` : "14px",
      fontWeight: navbarStyling.fontWeight || 400,
      padding: `${navbarStyling.paddingVertical || 5}px ${navbarStyling.paddingHorizontal || 5}px`,
    };
  }, [navbarStyling]);

  const logoStyles = useMemo(() => {
    return {
      width: navbarStyling.logoWidth
        ? `${navbarStyling.logoWidth}${navbarStyling.logoUnit || "px"}`
        : "auto",
      height: navbarStyling.logoHeight
        ? `${navbarStyling.logoHeight}${navbarStyling.logoUnit || "px"}`
        : "50px",
      borderRadius: navbarStyling.logoRadius
        ? `${navbarStyling.logoRadius}${navbarStyling.logoUnit || "px"}`
        : "0px",
    };
  }, [navbarStyling]);

  const iconColor = navbarStyling.iconColor || "#000000";
  const hoverColor = navbarStyling.hoverTextColor || "#8aa27a";

  const menuItems =
    navbarStyling.menuItems && navbarStyling.menuItems.length > 0
      ? ["Home", "Categories", "Best Selling", "Famous Collection"]
      : ["Home", "Categories", "Best Selling", "Famous Collection"];

  return (
    <header
      className="w-full h-[12vh] shadow-sm sticky top-0 z-50"
      style={{ backgroundColor: dynamicStyles.backgroundColor }}
    >
      <div
        className="w-full mx-auto flex items-center justify-between h-full"
        style={dynamicStyles}
      >
        {/* LEFT MENU — DESKTOP */}
        <div
          className="hidden lg:flex items-center gap-4"
          style={{ color: dynamicStyles.color }}
        >
          {menuItems.map((item, idx) => (
            <span
              key={idx}
              className="cursor-pointer transition"
              style={{ fontSize: dynamicStyles.fontSize }}
              onMouseEnter={(e) => (e.target.style.color = hoverColor)}
              onMouseLeave={(e) => (e.target.style.color = dynamicStyles.color)}
            >
              {item}
              {idx !== menuItems.length - 1 && (
                <span className="mx-2 text-gray-600">|</span>
              )}
            </span>
          ))}
        </div>

        {/* MOBILE HAMBURGER */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-3xl"
          style={{ color: iconColor }}
        >
          {open ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>

        {/* CENTER — LOGO */}
        <div className="absolute left-1/2 -translate-x-1/2">
          {/* <img
            src={Shop?.logo?.url}
            alt="logo"
            style={{
              ...logoStyles,
              objectFit: "contain",
            }}
          /> */}
          <img
  src={Shop?.logo?.url}
  alt="logo"
  className="object-contain md:w-[var(--logoW)] md:h-[var(--logoH)]"
  style={{
    "--logoW": `${navbarStyling.logoWidth}${navbarStyling.logoUnit}`,
    "--logoH": `${navbarStyling.logoHeight}${navbarStyling.logoUnit}`,
    height: "15px", // mobile override15
  }}
/>

        </div>

        {/* RIGHT ACTION BUTTONS */}
        <div className="flex items-center sm:gap-6 gap-3">
          {/* Search */}
          <CiSearch
            className="text-xl cursor-pointer"
            style={{ color: iconColor }}
          />

          {/* Wishlist */}
          <div className="relative cursor-pointer">
            <AiOutlineHeart className="text-xl" style={{ color: iconColor }} />
           <div
  className="count absolute sm:-top-1 sm:-right-2 -top-0 -right-1 rounded-full sm:text-[10px] text-[7px] h-3 w-3 sm:w-4 sm:h-4 flex justify-center items-center"
  style={{
    backgroundColor: navbarStyling.iconColor || "#000",
    color: navbarStyling.backgroundColor || "#fff",
  }}
>
  0
</div>

          </div>

          {/* Cart */}
          <div className="relative cursor-pointer">
            <AiOutlineShoppingCart
              className="text-xl"
              style={{ color: iconColor }}
            />
            <div  className="count absolute sm:-top-1 sm:-right-2 -top-0 -right-1 rounded-full sm:text-[10px] text-[7px] h-3 w-3 sm:w-4 sm:h-4 flex justify-center items-center"
  style={{
    backgroundColor: navbarStyling.iconColor || "#000",
    color: navbarStyling.backgroundColor || "#fff",
  }}>
              0
            </div>
          </div>

          {/* Account */}
<div
  className="flex items-center gap-1 cursor-pointer"
  style={{
    color: navbarStyling.color,
  }}
  onMouseEnter={(e) => (e.currentTarget.style.color = navbarStyling.hoverTextColor)}
  onMouseLeave={(e) => (e.currentTarget.style.color = navbarStyling.textColor)}
>
  <AiOutlineUser className="text-xl" />
  <span className="hidden sm:block text-sm">Sign In</span>
</div>


        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="lg:hidden bg-white px-6 pb-4 space-y-4 text-[16px] border-t">
          {menuItems.map((item, i) => (
            <span
              key={i}
              className="block py-1"
              style={{ color: dynamicStyles.color }}
            >
              {item}
            </span>
          ))}
        </div>
      )}
    </header>
  );
}
