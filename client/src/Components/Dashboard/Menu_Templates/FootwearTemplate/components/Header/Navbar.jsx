import React, { useContext, useMemo, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import {
  Search,
  Heart,
  ShoppingCart,
  UserRound,
  MapPin,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Store,
  Sparkles,
  Shirt,
  ArrowRight,
} from "lucide-react";

import { useNavigate, useLocation, useParams } from "react-router-dom";

import { AppContext } from "../../../../../../../Context/Global_Context";

// Update this path to your actual ThemeProvider location.
import { useTheme } from "../../FootwearTheme";

const Navbar = ({
  Shop = {},
  DynamicStyling,
  themeColors,
  mobileNavbarStyle,
  open,
  setOpen,
  setSignUpToggle,
}) => {
  // -----------------------------------------
  // CONTEXT & STATE
  // -----------------------------------------

  const { totalItems = 0, client, count = 0 } = useContext(AppContext);

  const theme = useTheme();

  const navigate = useNavigate();
  const location = useLocation();
  const { shopUsername } = useParams();

  const [mobileMenu, setMobileMenu] = useState(false);

  // -----------------------------------------
  // CENTRALIZED THEME
  // -----------------------------------------

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    themeColors?.primary ||
    theme.primary;

  const primaryHover = themeColors?.primaryHover || theme.primaryHover;

  const navBg =
    mobileNavbarStyle?.backgroundColor ||
    themeColors?.navbarBg ||
    theme.navbarBackground ||
    theme.surface;

  const navText = themeColors?.text || theme.text;

  const navMuted = themeColors?.textMuted || theme.textMuted;

  const navIcon = themeColors?.iconColor || theme.textMuted;

  const navBorder = themeColors?.borderColor || theme.border;

  const softBackground =
    themeColors?.activeBackground || theme.activeBackground;

  const surfaceColor = themeColors?.surface || theme.surface;

  const navShadow =
    theme.navbarShadow ||
    theme.shadow?.card ||
    "0 4px 18px rgba(75,25,110,0.08)";

  const navBlur = theme.navbarBlur || "blur(18px)";

  const successColor = theme.success;
  const dangerColor = theme.danger;

  // -----------------------------------------
  // SHOP DETAILS
  // -----------------------------------------

  const username = Shop?.shopUsername || Shop?.username || shopUsername || "";

  const shopName = Shop?.shopName || "KICKZ";

  const rawLogo = Shop?.logo;

  const shopLogo =
    (typeof rawLogo === "string" ? rawLogo : rawLogo?.url) ||
    Shop?.shopLogo?.url ||
    "";

  // -----------------------------------------
  // SHOP ROUTING
  // -----------------------------------------

  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname.replace(/^www\./, "").toLowerCase()
      : "";

  const isMainDomain = ["localhost", "127.0.0.1", "onlineshop4u.in"].includes(
    hostname,
  );

  const buildPath = (path = "") => {
    const cleanPath = path.startsWith("/") ? path : `/${path}`;

    if (isMainDomain && username) {
      return `/${username}${cleanPath === "/" ? "" : cleanPath}`;
    }

    return cleanPath;
  };

  // -----------------------------------------
  // CUSTOMER DETAILS
  // -----------------------------------------

  const isLoggedIn = Boolean(client?._id || client?.id);

  const defaultAddress = useMemo(
    () =>
      client?.addresses?.find(
        (address) => address.isDefault && !address.isDeleted,
      ) || client?.addresses?.find((address) => !address.isDeleted),
    [client?.addresses],
  );

  const addressTitle = defaultAddress?.label
    ? `Deliver to ${defaultAddress.label}`
    : "Select Location";

  const addressSubtitle = defaultAddress
    ? [defaultAddress.line2, defaultAddress.city].filter(Boolean).join(", ")
    : "Choose delivery location";

  // -----------------------------------------
  // CURRENT PAGE
  // -----------------------------------------

  const isHomePage =
    location.pathname === "/" ||
    location.pathname === `/${username}` ||
    location.pathname === `/${username}/`;

  // -----------------------------------------
  // NAVIGATION LINKS
  // -----------------------------------------

  const navLinks = [
    {
      label: "Home",
      path: "",
      icon: Store,
    },
    {
      label: "Shop",
      path: "/products",
      icon: Shirt,
    },
    {
      label: "Collections",
      path: "/categories",
      icon: Sparkles,
    },
    {
      label: "Offers",
      path: "/top-picks",
      icon: ArrowRight,
    },
  ];

  const isActive = (path) => {
    const target = buildPath(path);

    if (!path) return isHomePage;

    return (
      location.pathname === target || location.pathname.startsWith(`${target}/`)
    );
  };

  // -----------------------------------------
  // NAVIGATION HANDLERS
  // -----------------------------------------

  const goTo = (path) => {
    navigate(buildPath(path));
    setMobileMenu(false);
  };

  const handleAccount = () => {
    if (isLoggedIn) {
      if (typeof setOpen === "function") {
        setOpen(!open);
      } else {
        navigate(buildPath("/my-account/profile"));
      }
    } else if (typeof setSignUpToggle === "function") {
      setSignUpToggle(true);
    }

    setMobileMenu(false);
  };

  const handleSearch = () => goTo("/search");

  const handleWishlist = () => {
    if (isLoggedIn) {
      goTo("/view-wishlist");
    } else if (typeof setSignUpToggle === "function") {
      setSignUpToggle(true);
      setMobileMenu(false);
    }
  };

  const handleCart = () => goTo("/view-cart");

  const handleAddress = () => goTo("/my-account/address");

  // -----------------------------------------
  // SHARED STYLES
  // -----------------------------------------

  const iconButtonClass = `
    relative flex h-9 w-9 shrink-0
    items-center justify-center rounded-full
    transition-all duration-200
    hover:bg-[var(--fashion-active-bg)]
    active:scale-95
    sm:h-10 sm:w-10
  `;

  const badgeClass = `
    absolute -right-0.5 -top-0.5
    flex h-[16px] min-w-[16px]
    items-center justify-center
    rounded-full px-1
    text-[9px] font-extrabold
    leading-none text-white
  `;

  const mobileLinkClass = `
    flex items-center gap-2.5
    rounded-xl px-3 py-3
    text-left text-xs font-semibold
    transition-all duration-200
    active:scale-[0.98]
  `;

  // -----------------------------------------
  // RENDER
  // -----------------------------------------

  return (
    <header
      className="
        fixed inset-x-0 top-[40px]
        z-[100] w-full border-b
      "
      style={{
        backgroundColor: navBg,
        borderColor: navBorder,
        boxShadow: navShadow,
        backdropFilter: navBlur,
        WebkitBackdropFilter: navBlur,
      }}
    >
      {/* =====================================
          MAIN NAVBAR
      ====================================== */}

      <div
        className="
          mx-auto flex h-[64px]
          max-w-[1440px]
          items-center justify-between
          gap-2 px-3
          sm:h-[72px] sm:px-5
          lg:px-8
        "
      >
        {/* ---------------------------------
            BRAND LOGO
        ---------------------------------- */}

        <button
          type="button"
          onClick={() => goTo("")}
          aria-label={`Go to ${shopName} home`}
          className="
            flex min-w-0 shrink-0
            items-center gap-2
            text-left sm:gap-2.5
          "
        >
          {shopLogo ? (
            <img
              src={shopLogo}
              alt={`${shopName} logo`}
              className="
                h-9 w-9 shrink-0
                rounded-lg object-contain
                sm:h-10 sm:w-10
              "
            />
          ) : (
            <span
              className="
                grid h-9 w-9 shrink-0
                place-items-center
                rounded-xl text-white
                sm:h-10 sm:w-10
              "
              style={{
                background: `linear-gradient(
                  135deg,
                  ${primaryColor},
                  ${primaryHover}
                )`,
              }}
            >
              <Store size={19} />
            </span>
          )}

          <span className="min-w-0">
            <span
              className="
                block max-w-[115px]
                truncate text-[15px]
                font-black uppercase
                tracking-[0.12em]
                sm:max-w-[190px]
                sm:text-lg
              "
              style={{ color: navText }}
            >
              {shopName}
            </span>

            <span
              className="
                hidden truncate
                text-[9px] font-semibold
                tracking-[0.16em]
                sm:block sm:text-[10px]
              "
              style={{ color: navMuted }}
            >
              PREMIUM FOOTWEAR
            </span>
          </span>
        </button>

        {/* ---------------------------------
            DESKTOP NAVIGATION
        ---------------------------------- */}

        <nav
          className="
            hidden items-center
            gap-5 lg:flex xl:gap-8
          "
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const active = isActive(link.path);

            return (
              <button
                key={link.label}
                type="button"
                onClick={() => goTo(link.path)}
                className="
                  group relative
                  whitespace-nowrap
                  py-2.5 text-[12px]
                  font-semibold
                  transition-colors
                  xl:text-[13px]
                "
                style={{
                  color: active ? primaryColor : navText,
                }}
              >
                {link.label}

                {active && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="
                      absolute -bottom-0.5
                      left-0 h-[2px] w-full
                      rounded-full
                    "
                    style={{
                      backgroundColor: primaryColor,
                    }}
                  />
                )}

                {!active && (
                  <span
                    className="
                      absolute bottom-0 left-0
                      h-[2px] w-0 rounded-full
                      transition-all duration-300
                      group-hover:w-full
                    "
                    style={{
                      backgroundColor: primaryColor,
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* ---------------------------------
            RIGHT ACTIONS
        ---------------------------------- */}

        <div
          className="
            flex shrink-0 items-center
            gap-0.5 sm:gap-1.5
          "
        >
          {/* Delivery Address */}

          {isHomePage && isLoggedIn && (
            <button
              type="button"
              onClick={handleAddress}
              className="
                hidden max-w-[170px]
                items-center gap-2
                rounded-xl px-2 py-2
                text-left transition
                hover:bg-[var(--fashion-active-bg)]
                xl:flex
              "
            >
              <MapPin size={17} style={{ color: primaryColor }} />

              <span className="min-w-0">
                <span
                  className="
                    block truncate
                    text-[10px] font-bold
                  "
                  style={{ color: navText }}
                >
                  {addressTitle}
                </span>

                <span
                  className="
                    block max-w-[130px]
                    truncate text-[9px]
                  "
                  style={{ color: navMuted }}
                >
                  {addressSubtitle}
                </span>
              </span>

              <ChevronDown size={12} style={{ color: navMuted }} />
            </button>
          )}

          {/* Search */}

          <button
            type="button"
            onClick={handleSearch}
            aria-label="Search products"
            className={iconButtonClass}
            style={{ color: navIcon }}
          >
            <Search size={19} strokeWidth={1.8} />
          </button>

          {/* Wishlist */}

          <button
            type="button"
            onClick={handleWishlist}
            aria-label="Wishlist"
            className={iconButtonClass}
            style={{ color: navIcon }}
          >
            <Heart size={19} strokeWidth={1.8} />

            <span
              className={badgeClass}
              style={{
                backgroundColor: primaryColor,
              }}
            >
              {count || 0}
            </span>
          </button>

          {/* Cart */}

          <button
            type="button"
            onClick={handleCart}
            aria-label="Shopping cart"
            className={iconButtonClass}
            style={{ color: navIcon }}
          >
            <ShoppingCart size={19} strokeWidth={1.8} />

            <span
              className={badgeClass}
              style={{
                backgroundColor: theme.text,
              }}
            >
              {totalItems || 0}
            </span>
          </button>

          {/* Account */}

          <button
            type="button"
            onClick={handleAccount}
            aria-label={isLoggedIn ? "My account" : "Sign in"}
            className="
              ml-0.5 flex h-9
              items-center gap-1.5
              rounded-full border p-1
              transition-all duration-200
              hover:bg-[var(--fashion-active-bg)]
              sm:ml-1 sm:h-10
              sm:gap-2 sm:pl-1.5 sm:pr-2.5
            "
            style={{
              borderColor: navBorder,
            }}
          >
            {client?.profileImage ? (
              <img
                src={client.profileImage}
                alt="Profile"
                className="
                  h-7 w-7 rounded-full
                  object-cover sm:h-8 sm:w-8
                "
              />
            ) : (
              <span
                className="
                  grid h-7 w-7
                  place-items-center
                  rounded-full text-white
                  sm:h-8 sm:w-8
                "
                style={{
                  backgroundColor: primaryColor,
                }}
              >
                {isLoggedIn ? (
                  <span className="text-[11px] font-bold">
                    {client?.fullName?.charAt(0)?.toUpperCase() || "U"}
                  </span>
                ) : (
                  <UserRound size={15} />
                )}
              </span>
            )}

            <span className="hidden text-left sm:block">
              <span
                className="
                  block max-w-[85px]
                  truncate text-[10px]
                  font-bold
                "
                style={{ color: navText }}
              >
                {isLoggedIn ? client?.fullName || "My Account" : "Login"}
              </span>

              <span className="block text-[9px]" style={{ color: navMuted }}>
                {isLoggedIn ? "Account" : "Sign in"}
              </span>
            </span>
          </button>

          {/* Mobile Menu Toggle */}

          <button
            type="button"
            onClick={() => setMobileMenu((value) => !value)}
            aria-label={mobileMenu ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenu}
            className="
              ml-0.5 grid h-9 w-9
              place-items-center
              rounded-full transition
              hover:bg-[var(--fashion-active-bg)]
              lg:hidden sm:ml-1
              sm:h-10 sm:w-10
            "
            style={{ color: navIcon }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileMenu ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                {mobileMenu ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* =====================================
          MOBILE MENU
      ====================================== */}

      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
              y: -8,
            }}
            animate={{
              opacity: 1,
              height: "auto",
              y: 0,
            }}
            exit={{
              opacity: 0,
              height: 0,
              y: -8,
            }}
            transition={{
              duration: 0.22,
              ease: "easeInOut",
            }}
            className="
              overflow-hidden
              border-t lg:hidden
            "
            style={{
              borderColor: navBorder,
              backgroundColor: navBg,
            }}
          >
            {/* Mobile Navigation Links */}

            <div className="grid grid-cols-2 gap-2 px-4 py-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.path);

                return (
                  <motion.button
                    key={link.label}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => goTo(link.path)}
                    className={mobileLinkClass}
                    style={{
                      color: active ? primaryColor : navText,

                      backgroundColor: active ? softBackground : surfaceColor,

                      border: `1px solid ${active ? primaryColor : navBorder}`,
                    }}
                  >
                    <Icon size={16} strokeWidth={2} />

                    <span>{link.label}</span>

                    {active && (
                      <span
                        className="
                          ml-auto h-1.5 w-1.5
                          rounded-full
                        "
                        style={{
                          backgroundColor: primaryColor,
                        }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile Address */}

            {isLoggedIn && (
              <button
                type="button"
                onClick={handleAddress}
                className="
                  mx-4 mb-3 flex
                  w-[calc(100%-2rem)]
                  items-center gap-3
                  rounded-xl border p-3
                  text-left transition
                  hover:opacity-90
                "
                style={{
                  backgroundColor: softBackground,
                  borderColor: navBorder,
                }}
              >
                <span
                  className="
                    grid h-9 w-9 shrink-0
                    place-items-center
                    rounded-lg
                  "
                  style={{
                    backgroundColor: surfaceColor,
                  }}
                >
                  <MapPin size={17} style={{ color: primaryColor }} />
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className="
                      block text-xs font-bold
                    "
                    style={{ color: navText }}
                  >
                    {addressTitle}
                  </span>

                  <span
                    className="
                      mt-0.5 block truncate
                      text-[10px]
                    "
                    style={{ color: navMuted }}
                  >
                    {addressSubtitle}
                  </span>
                </span>

                <ChevronRight size={16} style={{ color: navMuted }} />
              </button>
            )}

            {/* Mobile Account / Login */}

            <div
              className="
                mx-4 mb-4 flex
                items-center gap-3
                rounded-xl border p-3
              "
              style={{
                backgroundColor: surfaceColor,
                borderColor: navBorder,
              }}
            >
              <span
                className="
                  grid h-9 w-9 shrink-0
                  place-items-center
                  rounded-full text-white
                "
                style={{
                  backgroundColor: primaryColor,
                }}
              >
                {isLoggedIn ? (
                  <span className="text-sm font-bold">
                    {client?.fullName?.charAt(0)?.toUpperCase() || "U"}
                  </span>
                ) : (
                  <UserRound size={17} />
                )}
              </span>

              <span className="min-w-0 flex-1">
                <span
                  className="
                    block truncate text-xs
                    font-bold
                  "
                  style={{ color: navText }}
                >
                  {isLoggedIn
                    ? client?.fullName || "My Account"
                    : "Welcome to " + shopName}
                </span>

                <span className="block text-[10px]" style={{ color: navMuted }}>
                  {isLoggedIn
                    ? "Manage your account"
                    : "Sign in to continue shopping"}
                </span>
              </span>

              <button
                type="button"
                onClick={handleAccount}
                className="
                  rounded-lg px-3 py-2
                  text-[10px] font-bold
                  text-white transition
                  active:scale-95
                "
                style={{
                  backgroundColor: primaryColor,
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.backgroundColor = primaryHover;
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.backgroundColor = primaryColor;
                }}
              >
                {isLoggedIn ? "Account" : "Login"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
