import React, { useContext } from "react";

import { useNavigate, useOutletContext } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { IoMdClose } from "react-icons/io";
import { GoTrash } from "react-icons/go";
import EmptyCartPage from "./EmptyCartPage";
import WishList from "./WishList";
import { Home, ListOrdered } from "lucide-react";
import "./styles/ViewCartPage.scss";
import SuffledAllProducts from "./SuffledAllProducts";
import { FaArrowRight } from "react-icons/fa";
import signinImage from "../../../../../../assets/undraw/signin.svg";
import { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import ClientSignup from "../ClientAuth/SignUp";
import toast from "react-hot-toast";
import { AppContext } from "../../../../../../../Context/Global_Context";
import CartExperience from "./CartExperiance";
const ViewCartPage = () => {
  let {
    cart,
    updateQuantity,
    removeFromCart,
    moveToWishlist,
    toggleWishlist,
    isInWishlist,
    fetchWishlist,
    wishlist,
    client,
    saveCartItemToWishlist,
  } = useContext(AppContext);
  let navigate = useNavigate();
  let { Shop, Items, Categories } = useOutletContext();
  const FREE_LIMIT = Shop?.freeDeliveryLimit || 0;
  const DELIVERY_CHARGE = Shop?.deliveryPrice || 0;
  let [signUpToggle, setSignUpToggle] = useState(false);
  const [loading, setLoading] = useState(false);

  console.log(cart);

  const cartTotals = cart.reduce(
    (acc, item) => {
      const activeOption = item.selectedOption || {};

      const mrp = Number(
        activeOption.originalPrice ??
          item.originalPrice ??
          activeOption.price ??
          item.price ??
          0,
      );

      const offerPrice = Number(
        activeOption.offerPrice ??
          item.offerPrice ??
          activeOption.price ??
          item.price ??
          0,
      );

      const gstPercent = Number(activeOption.gst ?? item.gst ?? 0);

      const gstType = (
        activeOption.gstType ??
        item.gstType ??
        "exclusive"
      ).toLowerCase();

      const qty = Number(item.quantity ?? 1);

      const itemMRPTotal = mrp * qty;
      const itemOfferTotal = offerPrice * qty;
      const itemSavings = itemMRPTotal - itemOfferTotal;

      let gstAmount = 0;
      let totalPrice = itemOfferTotal;

      if (gstPercent > 0) {
        if (gstType === "exclusive") {
          gstAmount = (itemOfferTotal * gstPercent) / 100;
          totalPrice += gstAmount;
          acc.exclusiveGST += gstAmount;
        } else if (gstType === "inclusive") {
          gstAmount = (itemOfferTotal * gstPercent) / (100 + gstPercent);
          acc.inclusiveGST += gstAmount;
        }
      }

      acc.totalMRP += itemMRPTotal;
      acc.subTotal += itemOfferTotal;
      acc.totalSavings += itemSavings;
      acc.totalGST += gstAmount;
      acc.totalItems += qty;
      acc.grandTotal += totalPrice;

      return acc;
    },
    {
      totalMRP: 0,
      subTotal: 0,
      totalSavings: 0,
      totalGST: 0,
      grandTotal: 0,
      totalItems: 0,
      inclusiveGST: 0,
      exclusiveGST: 0,
    },
  );
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  const isMainDomain =
    hostname === "onlineshop4u.in" || hostname === "localhost";
  const productsPath = isMainDomain ? `/${Shop?.shopUsername}` : `/`;

  const calculateDeliveryCharge = (cartItems = [], shop = {}) => {
    let hasFree = false;
    let maxCustomCharge = 0;
    let hasCustom = false;

    for (const item of cartItems) {
      const deliveryType = item.deliveryType ?? "default";
      const deliveryCharge = Number(item.deliveryCharge ?? 0);

      if (deliveryType === "custom") {
        hasCustom = true;
        maxCustomCharge = Math.max(maxCustomCharge, deliveryCharge);
      }

      if (deliveryType === "free") {
        hasFree = true;
      }
    }

    // Product-level rules have highest priority
    if (hasCustom) return maxCustomCharge;
    if (hasFree) return 0;

    // Shop-level rules
    if (shop.deliveryType === "free") return 0;

    if (shop.deliveryType === "custom") {
      return Number(shop.deliveryPrice ?? 0);
    }

    // Default delivery
    return 0;
  };

  const isFreeDelivery =
    Shop?.freeDeliveryLimit > 0 &&
    cartTotals.subTotal >= Shop.freeDeliveryLimit;

  console.log(Shop?.deliveryPrice);
  const deliveryCharge = isFreeDelivery ? 0 : Number(Shop?.deliveryPrice || 0);

  const finalGrandTotal = Number(
    (cartTotals.subTotal + cartTotals.totalGST + deliveryCharge).toFixed(2),
  );
  const freeDeliveryEligible =
    Shop?.freeDeliveryLimit > 0 &&
    cartTotals.subTotal >= Shop.freeDeliveryLimit;
  return (
    <>
      <div
        className="cart_product w-full max-w-8xl mx-auto sm:mb-5 relative px-2
     "
      >
        {/* Signup  popup */}
        {signUpToggle && (
          <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/50">
            <div className="relative bg-white w-[100%] sm:max-w-6xl h-full sm:h-[550px] rounded-none shadow-md flex overflow-hidden">
              {/* CLOSE */}
              <button
                onClick={() => setSignUpToggle(false)}
                className="absolute top-0 right-0 text-white  px-2 py-1 hover:text-white hover:bg-red-600 text-2xl z-10 bg-red-500"
              >
                <IoCloseOutline />
              </button>

              {/* RIGHT : VISUAL / TRUST */}
              <div className="hidden md:flex w-1/2 bg-gradient-to-br from-violet-400 to-orange-400 text-white p-2 sm:p-10 flex-col justify-start place-items-start">
                <h3 className="text-3xl font-semibold mb-4">
                  Why Join Us {Shop?.shopName || ""} ?
                </h3>

                <ul className="space-y-3 text-sm">
                  <li>✔ Faster Checkout</li>
                  <li>✔ Order Tracking</li>
                  <li>✔ Exclusive Deals</li>
                  <li>✔ Wishlist & Saved Address</li>
                </ul>

                <img
                  src={signinImage}
                  alt="Signup"
                  className="mt-2 w-[75%] mx-auto"
                />
              </div>

              {/* LEFT : SIGNUP FORM */}
              <div className="w-full md:w-1/2 px-3 sm:px-10 py-2 flex flex-col justify-start sm:justify-center">
                <ClientSignup
                  signUpToggle={signUpToggle}
                  setSignUpToggle={setSignUpToggle}
                  loading={loading}
                  setLoading={setLoading}
                />
              </div>
            </div>
          </div>
        )}

        {/* Cart Items */}
        {cart.length > 0 ? (
          <>
            <CartExperience
              Shop={Shop}
              Items={Items}
              Categories={Categories}
              cart={cart || []}
              cartTotals={cartTotals || {}}
              deliveryCharge={deliveryCharge ?? 0}
              freeDeliveryEligible={freeDeliveryEligible ?? false}
              finalGrandTotal={finalGrandTotal ?? 0}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
              saveCartItemToWishlist={saveCartItemToWishlist}
              client={client}
              setSignUpToggle={setSignUpToggle}
            />
          </>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8"
            >
              <EmptyCartPage
                Shop={Shop}
                Items={Items}
                Categories={Categories}
              />
            </motion.div>

            {wishlist?.length > 0 && <WishList Categories={Categories} />}
          </>
        )}
      </div>
    </>
  );
};

export default ViewCartPage;
