import { X, ShoppingBag, ArrowRight, ShoppingBasket } from "lucide-react";
import { useContext, useEffect, useMemo, useState } from "react";
import { AppContext } from "../../../../../Context/Global_Context";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
export default function CartDrawer({  mobileNavbarStyle,Shop}) {
  const {totalItems, shop, cart, isCartDrawerOpen, setIsCartDrawerOpen } =
    useContext(AppContext);
  let navigate = useNavigate();
const [cartAnimate, setCartAnimate] = useState(false);

useEffect(() => {
  if (!cart.length) return;

  setCartAnimate(true);

  const timer = setTimeout(() => {
    setCartAnimate(false);
  }, 800);

  return () => clearTimeout(timer);
}, [cart]);
  useEffect(() => {
    if (!isCartDrawerOpen) return;

    const timer = setTimeout(() => {
      setIsCartDrawerOpen(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [isCartDrawerOpen, cart]);


  const buildPath = (path = "") => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

    if (isMain) {
      return `/${Shop?.shopUsername}${path}`;
    }

    return path || "/";
  };

    const location = useLocation();
  const isCartPage = location.pathname.endsWith("/view-cart");

  if (isCartPage) return null;
  
  return (
    <>
    {cart.length > 0 &&    <aside
  className={`fixed inset-0 pointer-events-none z-[999] ${
    isCartDrawerOpen ? "opacity-100" : "opacity-0"
  } transition-opacity duration-300`}
>
  <div
    className={`
      fixed bottom-20 right-4
      pointer-events-auto
      transition-all duration-500
      ${cartAnimate ? "cart-pop" : ""}
    `}
  >
    {/* Glow Ring */}
    <div className="absolute inset-0 rounded-full blur-xl opacity-40 animate-pulse"
      style={{
        background:
          mobileNavbarStyle?.backgroundColor || "#000",
      }}
    />

    {/* Floating Cart */}
    <button
     onClick={() => navigate(buildPath("/view-cart"))}
      className={`
        relative
        flex
        items-center
        justify-center
        w-16
        h-16
        rounded-full
        shadow-2xl
        backdrop-blur-lg
        border border-white/20
        overflow-hidden
        hover:scale-110
        active:scale-95
        transition-all duration-300
        cart-float ${cartAnimate ? "cart-pop" : ""}`}
      
      style={{
        background:
          mobileNavbarStyle?.backgroundColor || "#111",
        color:
          mobileNavbarStyle?.color || "#fff",
      }}
    >
      {/* Shine Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent" />

      <ShoppingBasket
        size={30}
        className="relative z-10"
      />

      {/* Count Badge */}
      {/* <div
        className="
          absolute
          top-2
          right-2
          w-5
          h-5
         
          bg-red-500
          text-white
          rounded-full
          text-xs
          font-bold
          flex
          items-center
          justify-center
          border-2
          border-white
          shadow-lg
        "
      >
        {cart.length}
      </div> */}
      
    <span
      key={totalItems}
      className={`
        absolute
        top-2
        right-2
        w-[20px]
        h-[20px]
      
        flex
        items-center
        justify-center
        rounded-full
        text-[10px]
        font-bold
        text-white
        border-2
        border-white
        shadow-lg
        bg-gradient-to-r
        from-orange-500
        to-red-500

      `}
    >
      {totalItems > 99 ? "99+" : totalItems}
    </span>

    </button>

    {/* Cart Value */}
    <div
      className="
        absolute
        -left-12
        top-1/2
        -translate-y-1/2
        bg-white
        text-black
        text-xs
        font-semibold
        px-3
        py-1
        rounded-full
        shadow-lg
        whitespace-nowrap
      "
    >
      {totalItems} Items
    </div>
  </div>
</aside>}

    </>
  );
}
