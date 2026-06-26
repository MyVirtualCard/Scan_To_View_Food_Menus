import React, { useContext } from "react";
import { AppContext } from "../../../../../../Context/Global_Context";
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
import signinImage from "../../../../../assets/undraw/signin.svg";
import { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import ClientSignup from "../HomePage/ClientAuth/SignUp";
import toast from "react-hot-toast";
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
    saveCartItemToWishlist
  } = useContext(AppContext);
  let navigate = useNavigate();
  let { Shop, Items, Categories } = useOutletContext();
  const FREE_LIMIT = Shop?.freeDeliveryLimit || 0;
  const DELIVERY_CHARGE = Shop?.deliveryPrice || 0;
  let [signUpToggle, setSignUpToggle] = useState(false);
  const [loading, setLoading] = useState(false);

  console.log(cart);

  // const cartTotals = cart.reduce(
  //   (acc, item) => {
  //     const activeOption = item.selectedOption || null;

  //     const mrp = Number(activeOption?.price ?? item.price ?? 0);

  //     const offerPrice = Number(
  //       activeOption?.offerPrice ?? item.offerPrice ?? mrp,
  //     );

  //     const gstPercent = Number(activeOption?.gst ?? item.gst ?? 0);

  //     const gstType = activeOption?.gstType ?? item.gstType ?? "exclusive";

  //     const qty = Number(item.quantity ?? 1);

  //     const itemMRPTotal = mrp * qty;
  //     const itemOfferTotal = offerPrice * qty;
  //     const itemSavings = (mrp - offerPrice) * qty;

  //     let gstAmount = 0;
  //     let totalPrice = 0;

  //     if (gstType === "exclusive") {
  //       gstAmount = ((offerPrice * gstPercent) / 100) * qty;
  //       totalPrice = itemOfferTotal + gstAmount;
  //       acc.exclusiveGST += gstAmount;
  //     } else if (gstType === "inclusive") {
  //       gstAmount = ((offerPrice * gstPercent) / (100 + gstPercent)) * qty;
  //       totalPrice = itemOfferTotal;
  //       acc.inclusiveGST += gstAmount;
  //     } else {
  //       totalPrice = itemOfferTotal;
  //     }

  //     acc.totalMRP += itemMRPTotal;
  //     acc.subTotal += itemOfferTotal;
  //     acc.totalSavings += itemSavings;
  //     acc.totalGST += gstAmount;
  //     acc.totalItems += qty;
  //     acc.grandTotal += totalPrice;

  //     return acc;
  //   },
  //   {
  //     totalMRP: 0,
  //     subTotal: 0,
  //     totalSavings: 0,
  //     totalGST: 0,
  //     grandTotal: 0,
  //     totalItems: 0,
  //     inclusiveGST: 0,
  //     exclusiveGST: 0,
  //   },
  // );
const cartTotals = cart.reduce(
  (acc, item) => {
    const activeOption = item.selectedOption || {};

    const mrp = Number(
      activeOption.originalPrice ??
      item.originalPrice ??
      activeOption.price ??
      item.price ??
      0
    );

    const offerPrice = Number(
      activeOption.offerPrice ??
      item.offerPrice ??
      activeOption.price ??
      item.price ??
      0
    );

    const gstPercent = Number(
      activeOption.gst ??
      item.gst ??
      0
    );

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
        gstAmount =
          (itemOfferTotal * gstPercent) /
          (100 + gstPercent);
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
  }
);
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  const isMainDomain =
    hostname === "onlineshop4u.in" || hostname === "localhost";
  const productsPath = isMainDomain ? `/${Shop?.shopUsername}` : `/`;

// const calculateDeliveryCharge = (cartItems, shop) => {
//   let hasFree = false;
//   let maxCustomCharge = 0;
//   let hasCustom = false;

//   // 🔹 STEP 1: CHECK VARIANTS ONLY
//   for (const item of cartItems) {
//     const v = item;

//     if (v.deliveryType === "custom") {
//       hasCustom = true;
//       maxCustomCharge = Math.max(maxCustomCharge, v.deliveryCharge || 0);
//     }

//     if (v.deliveryType === "free") {
//       hasFree = true;
//     }
//   }

//   // 🔥 STEP 2: APPLY PRIORITY

//   // ✅ 1. CUSTOM (strongest)
//   if (hasCustom) return maxCustomCharge;

//   // ✅ 2. FREE
//   if (hasFree) return 0;

//   // ✅ 3. SHOP RULE (only if no variant override)
//   if (shop?.deliveryType === "free") return 0;

//   if (shop?.deliveryType === "custom") {
//     return shop.deliveryPrice || 0;
//   }

//   // ✅ fallback
//   return 0;
// };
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
// const deliveryCharge = calculateDeliveryCharge(cart, Shop);

// const finalGrandTotal = Number(
//   (
//     cartTotals.subTotal +
//     cartTotals.totalGST +
//     deliveryCharge
//   ).toFixed(2)
// );

const isFreeDelivery =
  Shop?.freeDeliveryLimit > 0 &&
  cartTotals.subTotal >= Shop.freeDeliveryLimit;

  console.log(Shop?.deliveryPrice)
const deliveryCharge = isFreeDelivery
  ? 0
  : Number(Shop?.deliveryPrice || 0);

const finalGrandTotal = Number(
  (
    cartTotals.subTotal +
    cartTotals.totalGST +
    deliveryCharge
  ).toFixed(2)
);
const freeDeliveryEligible =
  Shop?.freeDeliveryLimit > 0 &&
  cartTotals.subTotal >= Shop.freeDeliveryLimit;
  return (
    <>
      <div
        className="cart_product w-full max-w-7xl mx-auto sm:mb-5 relative pt-[10vh]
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
            {/* ================= BREADCRUMB ================= */}
            <nav className="text-[0.7rem] sm:text-sm text-gray-500 flex  items-center gap-1 sm:w-[80%] w-full py-4 p-1">
              <button
                onClick={() => navigate(productsPath)}
                className="text-gray-800 hover:text-gray-700 transition flex place-items-center justify-start gap-1"
              >
                <Home size={window.innerWidth > 776 ? 15 : 12} />
                Home
              </button>

              <span className="text-gray-400">
                <FaArrowRight />
              </span>
              <button
                onClick={() =>
                  navigate(
                    isMainDomain
                      ? `/${Shop?.shopUsername}/categories`
                      : `/categories`,
                  )
                }
                className="text-gray-800 hover:text-gray-700 transition capitalize"
              >
                Categories
              </button>

              <span className="text-gray-400">
                <FaArrowRight />
              </span>

              <button
                onClick={() =>
                  navigate(
                    isMainDomain
                      ? `/${Shop?.shopUsername}/products`
                      : `/products`,
                  )
                }
                className="text-gray-800 hover:text-gray-700 transition capitalize"
              >
                All Products
              </button>
            </nav>
            <div className="flex justify-between flex-col md:flex-row gap-4 w-full  min-h-[100vh] relative ">
              <div className="left flex-8 bg-white sm:p-1 sm:pb-4  w-full h-full relative ">
                <>
                  <div className="p-1 sm:p-2 shadow-sm pb-5 sm:pb-6">
                    {cart.map((item) => {
                      const selectedOption = item.selectedOption || null;

                      const imageSourceObject = selectedOption || item;

                      let imageSrc = "/placeholder.png";

                      if (imageSourceObject?.ImageType === "Upload_Image") {
                        imageSrc =
                          imageSourceObject?.images?.[0]?.url ||
                          "/placeholder.png";
                      } else if (
                        imageSourceObject?.ImageType === "Paste_Image_Address"
                      ) {
                        imageSrc =
                          imageSourceObject?.ImageAddress?.[0] ||
                          "/placeholder.png";
                      }

                      const price = Number(item.price || 0);
                      const originalPrice = Number(item.originalPrice || 0);

                      const productName =
                        item.name?.length > 100
                          ? item.name.slice(0, 100) + "..."
                          : item.name;

                      const variantData = {
                        Size: item?.size,
                        Color: item?.colorName,
                        Variant: item?.label,
                      };
                      const formattedVariants = Object.entries(variantData)
                        .filter(([_, value]) => value)
                        .map(([key, value]) => ({ key, value }));

                      return (
                        <motion.div
                          key={item.cartKey}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="flex flex-col w-full mt-4 mb-4 sm:px-3 py-2 bg-white border-b border-gray-300 hover:shadow-sm transition gap-4"
                        >
                          <div className="flex justify-between items-start gap-1 sm:gap-3">
                            {/* IMAGE + QUANTITY */}
                            <div className="flex-shrink-0 flex flex-col items-center gap-4 p-1">
                              <div className="w-20 h-20 sm:w-30 sm:h-20">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-contain shadow-md"
                                />
                              </div>

                              <div className="flex items-center px-1 py-1 text-sm gap-2">
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item.cartKey,
                                      item.quantity - 1,
                                    )
                                  }
                                  className="w-6 h-6 flex justify-center items-center text-lg rounded-full border border-gray-300"
                                >
                                  −
                                </button>

                                <span className="px-3 border border-gray-300">
                                  {item.quantity}
                                </span>

                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item.cartKey,
                                      item.quantity + 1,
                                    )
                                  }
                                  className="w-6 h-6 flex justify-center items-center text-lg rounded-full border border-gray-300"
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            {/* INFO */}
                            <div className="flex-1 min-w-0 p-1">
                              <h3 className="text-sm sm:text-md text-gray-800 line-clamp-2">
                                {productName}
                              </h3>

                              {formattedVariants.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-1">
                                  {formattedVariants.map(({ key, value }) => (
                                    <span
                                      key={key}
                                      className="text-sm text-gray-700"
                                    >
                                      <span className="font-medium">
                                        {key}:
                                      </span>{" "}
                                      {value}
                                    </span>
                                  ))}
                                </div>
                              )}

                              <p className="text-xs text-gray-400">
                                {item.productType}
                              </p>

                              <div className="mt-2 flex items-center gap-4">
                                <span className="text-lg font-semibold text-gray-800">
                                  ₹{item.quantity * price}
                                </span>

                                {originalPrice > price && (
                                  <span className="text-md text-gray-400 line-through">
                                    ₹{item.quantity * originalPrice}
                                  </span>
                                )}
                              </div>

                              <div className="flex gap-5 font-semibold mt-3">

<button
  type="button"
  onClick={async (e) => {
    e.stopPropagation();

    const success = await saveCartItemToWishlist(item);

    if (!success) return;

    removeFromCart(item.cartKey);
  }}
  className="text-green-600 hover:text-green-700 transition"
>
  SAVE FOR LATER
</button>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.cartKey)}
                                  className="text-red-600"
                                >
                                  REMOVE
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}

                    {/* Bill Summary */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white block sm:hidden p-2 mt-0 text-sm shadow-sm border border-gray-100 space-y-3"
                    >
                      <h4 className="font-semibold text-gray-800 text-base">
                        Price Details
                      </h4>

                      {/* MRP */}
                      <div className="flex justify-between text-gray-600">
                        <span>MRP Total</span>
                        <span>₹{cartTotals.totalMRP.toFixed(2)}</span>
                      </div>

                      {/* Discount */}
                      {cartTotals.totalSavings > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>Discount Applied</span>
                          <span>- ₹{cartTotals.totalSavings.toFixed(2)}</span>
                        </div>
                      )}

                      {/* Subtotal */}
                      <div className="flex justify-between text-gray-700">
                        <span>Subtotal</span>
                        <span>₹{cartTotals.subTotal.toFixed(2)}</span>
                      </div>

                      {/* GST */}
                      {cartTotals.totalGST > 0 && (
                        <div className="flex justify-between text-gray-600">
                          <span>GST</span>
                          <span>₹{cartTotals.totalGST.toFixed(2)}</span>
                        </div>
                      )}

                      {/* Delivery */}
                      {/* <div className="flex justify-between text-gray-700">
                        <span>Delivery Charges</span>
                        <span>
                          {deliveryCharge === 0 ? (
                            <span className="text-green-600 font-medium">
                              Free
                            </span>
                          ) : (
                            `₹${deliveryCharge}`
                          )}
                        </span>
                      </div> */}


<div className="flex justify-between items-start text-gray-700">
  <span>Delivery Charges</span>

  <div className="text-right">
    {freeDeliveryEligible || deliveryCharge === 0 ? (
      <>
        <span className="text-green-600 font-semibold">
          Free
        </span>

        {Shop?.freeDeliveryLimit > 0 && (
          <div className="text-[10px] text-green-600">
            Free delivery unlocked 🎉
          </div>
        )}
      </>
    ) : (
      <>
        <span className="font-medium">
          ₹{deliveryCharge}
        </span>

        {Shop?.freeDeliveryLimit > 0 && (
          <div className="text-[10px] text-gray-500">
            Add ₹
            {Math.max(
              0,
              Shop.freeDeliveryLimit - cartTotals.subTotal
            ).toFixed(0)}{" "}
            more for free delivery
          </div>
        )}
      </>
    )}
  </div>
</div>
                      <div className="border-t border-gray-400 pt-3 flex justify-between font-bold text-gray-900 text-lg">
                        <span>Total Payable</span>
                        <span className="text-green-700">
                          ₹{finalGrandTotal.toFixed(2)}
                        </span>
                      </div>

                      {cartTotals.totalSavings > 0 && (
                        <div className="bg-green-50 text-green-700 text-xs p-2 rounded text-center">
                          🎉 You saved ₹{cartTotals.totalSavings.toFixed(2)} on
                          this order
                        </div>
                      )}
                      {/* <p className="text-center text-gray-600 my-3">
                    Shipping, taxes, and discounts will be calculated at
                    checkout.
                  </p> */}
                    </motion.div>

                    <div className="order w-full flex place-items-center justify-end mt-8 px-4">
                      {/* <button
                      type="button"
                      onClick={() =>
                        navigate({
                          pathname: `/${Shop.shopUsername}/checkout`,
                          search: `?init=true&domain=physical&view=${encodeURIComponent(Shop?.shopName)}`,
                        })
                      }
                      className="py-2 px-6 bg-orange-600 text-white font-semibold hover:bg-orange-700"
                    >
                      PLACE ORDER
                    </button> */}
                      <button
                        type="button"
                        onClick={() => {
                          if (client) {
                            navigate({
                              pathname: `/${Shop.shopUsername}/checkout`,
                              search: `?init=true&domain=physical&view=${encodeURIComponent(
                                Shop?.shopName,
                              )}`,
                            });
                          } else {
                            setSignUpToggle(true); // open modal or toggle form
                          }
                        }}
                        className="py-2 px-6 bg-orange-600 text-white font-semibold hover:bg-orange-700"
                      >
                        PLACE ORDER
                      </button>
                    </div>
                  </div>
                  {wishlist.length > 0 ? (
                    <div className="wishlist">
                      <WishList Categories={Categories} />
                    </div>
                  ) : (
                    <div className="hidden sm:block">
                      <SuffledAllProducts
                        Items={Items}
                        Categories={Categories}
                        Shop={Shop}
                        wishlist={wishlist}
                        cart={cart}
                      />
                    </div>
                  )}
                </>
              </div>
              <div className="right flex-4 p-2 relative hidden sm:block">
                {/* Bill Summary */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-0 mt-0 text-sm shadow-sm border border-gray-100 space-y-3"
                >
                  <h4 className="font-semibold text-gray-800 text-base">
                    Price Details
                  </h4>

                  {/* MRP */}
                  <div className="flex justify-between text-gray-600">
                    <span>MRP Total</span>
                    <span>₹{cartTotals.totalMRP.toFixed(2)}</span>
                  </div>

                  {/* Discount */}
                  {cartTotals.totalSavings > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount Applied</span>
                      <span>- ₹{cartTotals.totalSavings.toFixed(2)}</span>
                    </div>
                  )}

                  {/* Subtotal */}
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span>₹{cartTotals.subTotal.toFixed(2)}</span>
                  </div>

                  {/* GST */}
                  {cartTotals.totalGST > 0 && (
                    <div className="flex justify-between text-gray-600">
                      <span>GST</span>
                      <span>₹{cartTotals.totalGST.toFixed(2)}</span>
                    </div>
                  )}

                  {/* Delivery */}
               
<div className="flex justify-between items-start text-gray-700">
  <span>Delivery Charges</span>

  <div className="text-right">
    {freeDeliveryEligible || deliveryCharge === 0 ? (
      <>
        <span className="text-green-600 font-semibold">
          Free
        </span>

        {Shop?.freeDeliveryLimit > 0 && (
          <div className="text-[10px] text-green-600">
            Free delivery unlocked 🎉
          </div>
        )}
      </>
    ) : (
      <>
        <span className="font-medium">
          ₹{deliveryCharge}
        </span>

        {Shop?.freeDeliveryLimit > 0 && (
          <div className="text-[10px] text-gray-500">
            Add ₹
            {Math.max(
              0,
              Shop.freeDeliveryLimit - cartTotals.subTotal
            ).toFixed(0)}{" "}
            more for free delivery
          </div>
        )}
      </>
    )}
  </div>
</div>
                  <div className="border-t border-gray-400 pt-3 flex justify-between font-bold text-gray-900 text-lg">
                    <span>Total Payable</span>
                    <span className="text-green-700">
                      ₹{finalGrandTotal.toFixed(2)}
                    </span>
                  </div>

                  {cartTotals.totalSavings > 0 && (
                    <div className="bg-green-50 text-green-700 text-xs p-2 rounded text-center">
                      🎉 You saved ₹{cartTotals.totalSavings.toFixed(2)} on this
                      order
                    </div>
                  )}
                </motion.div>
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
                <EmptyCartPage
                  Shop={Shop}
                  Items={Items}
                  Categories={Categories}
                />
                {/* {wishlist?.length > 0 && <WishList Categories={Categories} />} */}
              </motion.div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default ViewCartPage;
