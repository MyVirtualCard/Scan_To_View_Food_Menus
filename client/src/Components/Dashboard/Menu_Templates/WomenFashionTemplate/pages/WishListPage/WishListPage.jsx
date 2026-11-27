import React, { useContext } from "react";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { useNavigate, useOutletContext } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { IoMdClose } from "react-icons/io";
import { GoTrash } from "react-icons/go";
import EmptyWishList from "./EmptyWishList";
import "./styles/WishListPage.scss";
import SuffledAllProducts from "./SuffledAllProducts";
import { useState } from "react";
import MyWishList from "../MyAccountPage/SubPages/MyWishList";
import WishList from "./WishList";
const WishListPage = () => {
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
  } = useContext(AppContext);
  let navigate = useNavigate();
  let { Shop, Items, Categories } = useOutletContext();
  const FREE_LIMIT = Shop?.freeDeliveryLimit || 0;
  const DELIVERY_CHARGE = Shop?.deliveryPrice || 0;
  let [signUpToggle, setSignUpToggle] = useState(false);
  const cartTotals = cart.reduce(
    (acc, item) => {
      const activeOption = item.selectedOption || null;

      const mrp = Number(activeOption?.price ?? item.price ?? 0);

      const offerPrice = Number(
        activeOption?.offerPrice ?? item.offerPrice ?? mrp,
      );

      const gstPercent = Number(activeOption?.gst ?? item.gst ?? 0);

      const gstType = activeOption?.gstType ?? item.gstType ?? "exclusive";

      const qty = Number(item.quantity ?? 1);

      const itemMRPTotal = mrp * qty;
      const itemOfferTotal = offerPrice * qty;
      const itemSavings = (mrp - offerPrice) * qty;

      let gstAmount = 0;
      let totalPrice = 0;

      if (gstType === "exclusive") {
        gstAmount = ((offerPrice * gstPercent) / 100) * qty;
        totalPrice = itemOfferTotal + gstAmount;
        acc.exclusiveGST += gstAmount;
      } else if (gstType === "inclusive") {
        gstAmount = ((offerPrice * gstPercent) / (100 + gstPercent)) * qty;
        totalPrice = itemOfferTotal;
        acc.inclusiveGST += gstAmount;
      } else {
        totalPrice = itemOfferTotal;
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

  // 🚚 Delivery Charge Calculation
  const deliveryCharge =
    !FREE_LIMIT || FREE_LIMIT <= 0
      ? DELIVERY_CHARGE
      : cartTotals.grandTotal >= FREE_LIMIT
        ? 0
        : DELIVERY_CHARGE;

  const finalGrandTotal =
    cartTotals.grandTotal + cartTotals.totalGST + deliveryCharge;

  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  const isMainDomain =
    hostname === "onlineshop4u.in" || hostname === "localhost";
  const productsPath = isMainDomain ? `/${Shop?.shopUsername}` : `/`;

  return (
    <>
      <div
        className="cart_product w-full max-w-7xl mx-auto sm:mb-5 relative
     "
      >
        {/* Cart Items */}
        {/* {wishlist.length > 0 ? (
          <>
            <div className="flex justify-start flex-col md:flex-row gap-4 w-full  relative ">
              <div className="left flex-6 bg-white sm:p-1 sm:pb-4  w-full  relative ">
                <MyWishList />
              </div>
              <div className="right flex-6">
                <SuffledAllProducts
                  Items={Items}
                  Categories={Categories}
                  Shop={Shop}
                  wishlist={wishlist}
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex-1 mb-10">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gray-400 mt-0"
              >
                <EmptyWishList
                  Shop={Shop}
                  Items={Items}
                  Categories={Categories}
                />
              </motion.div>
            </div>
          </>
        )} */}

        {/* WISHLIST PAGE LAYOUT */}
        <div className="mx-auto w-full max-w-[1500px] px-2 py-3 sm:px-4 lg:px-6">
          {wishlist?.length > 0 ? (
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.65fr)] xl:gap-7">
              {/* LEFT: WISHLIST */}
              <section className="min-w-0 rounded-md border border-gray-100 bg-white p-2 sm:p-4">
                <WishList Categories={Categories} />
              </section>

              {/* RIGHT: RECOMMENDATIONS */}
              <aside className="min-w-0 rounded-md border border-gray-100 bg-white p-3 sm:p-4 lg:sticky lg:top-24">
                <SuffledAllProducts
                  Items={Items}
                  Categories={Categories}
                  Shop={Shop}
                  wishlist={wishlist}
                  cart={cart}
                />
              </aside>
            </div>
          ) : (
            <div className="space-y-5">
              {/* EMPTY WISHLIST */}
              <EmptyWishList Shop={Shop} />

              {/* RECOMMENDATIONS */}
              {/* <section className="rounded-2xl border border-gray-100 bg-white p-3 sm:p-5">
                <SuffledAllProducts
                  Items={Items}
                  Categories={Categories}
                  Shop={Shop}
                  wishlist={wishlist}
                  cart={cart}
                />
              </section> */}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default WishListPage;
