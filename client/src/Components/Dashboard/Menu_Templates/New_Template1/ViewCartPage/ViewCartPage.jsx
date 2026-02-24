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
    client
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

    
   const hostname = window.location.hostname
  .replace(/^www\./, "")
  .toLowerCase();
 
const isMainDomain = hostname === "onlineshop4u.in" || hostname === "localhost";
const productsPath = isMainDomain
  ? `/${Shop?.shopUsername}`
  : `/`;
console.log(cart)
  return (
    <>
      <div
        className="cart_product w-full max-w-7xl mx-auto sm:mb-5 relative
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
        <Home size={window.innerWidth>776 ? 15: 12}/>
        Home
      </button>

      <span className="text-gray-400"><FaArrowRight/></span>
      <button
        onClick={() =>
          navigate(
            isMainDomain
              ? `/${Shop?.shopUsername}/categories`
              : `/categories`
          )
        }
        className="text-gray-800 hover:text-gray-700 transition capitalize"
      >
        
               Categories
      </button>

      <span className="text-gray-400"><FaArrowRight/></span>

        <button
        onClick={() =>
          navigate(
            isMainDomain
              ? `/${Shop?.shopUsername}/products`
              : `/products`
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
                    const activeOption = item.selectedOption || null;
                    const imageSourceObject = activeOption || item;

                    let imageSrc = "/placeholder.png";

                    if (imageSourceObject?.ImageType === "Upload_Image") {
                      imageSrc =
                        imageSourceObject?.images?.[0]?.url ||
                        imageSourceObject?.image?.url ||
                        "/placeholder.png";
                    } else if (
                      imageSourceObject?.ImageType === "Paste_Image_Address"
                    ) {
                      imageSrc =
                        imageSourceObject?.ImageAddress?.[0] ||
                        imageSourceObject?.ImageAddress ||
                        "/placeholder.png";
                    } else if (imageSourceObject?.ImageType === "Icon_Link") {
                      imageSrc =
                        imageSourceObject?.IconLink || "/placeholder.png";
                    }

                    const selectedOption = item.selectedOption || null;

                    const price = Number(
                      selectedOption?.offerPrice ??
                        selectedOption?.price ??
                        item.offerPrice ??
                        item.price ??
                        0,
                    );

                    const originalPrice = Number(
                      selectedOption?.price ?? item.price ?? 0,
                    );

                    const total = price * item.quantity;

                    // 🔥 Slice product name (production safe)
                    const productName =
                      item.itemName?.length > 100
                        ? item.itemName.slice(0, 100) + "..."
                        : item.itemName;

                    // 🔥 Variant label builder
                    const variantDetails = [
                      selectedOption?.size,
                      selectedOption?.label,
                      selectedOption?.variantName,
                      selectedOption?.color,
                    ]
                      .filter(Boolean)
                      .join(" • ");

                    const variantData = {
                      Size: selectedOption?.size,
                      Color: selectedOption?.color,
                      Variant:
                        selectedOption?.label || selectedOption?.variantName,
                    };
                    const formattedVariants = Object.entries(variantData)
                      .filter(([_, value]) => value)
                      .map(([key, value]) => ({ key, value }));

                    return (
                      <motion.div
                        key={`${item._id}-${selectedOption?._id || "base"}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex flex-col w-full mt-4 mb-4 sm:px-3 py-2 bg-white border-b border-gray-300 hover:shadow-sm  transition gap-4"
                      >
                        <div className="flex justify-between items-start gap-1 sm:gap-3">
                          {/* 🖼 Image */}
                          <div className=" flex-shrink-0 rounded-lg  flex flex-col items-center gap-4 justify-center p-1">
                            <div className="image w-20 h-20 sm:w-30 sm:h-20">
                              <img
                                src={imageSrc}
                                alt={item.itemName}
                                className="h-full w-full max-w-full max-h-full object-contain shadow-md"
                              />
                            </div>
                            <div className="count">
                              <div className="flex items-center px-1 py-1 text-sm gap-2">
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item._id,
                                      item.quantity - 1,
                                      selectedOption,
                                    )
                                  }
                                  className="w-6 h-6 flex place-items-center justify-center text-lg rounded-full border border-gray-300 text-gray-700"
                                >
                                  −
                                </button>

                                <span className="px-3  border border-gray-300 rounded-none">
                                  {item.quantity}
                                </span>

                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item._id,
                                      item.quantity + 1,
                                      selectedOption,
                                    )
                                  }
                                  className="w-6 h-6 flex place-items-center justify-center text-lg rounded-full border border-gray-300 text-gray-700"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* 📦 Product Info */}
                          <div className="flex-1 min-w-0  p-1">
                            <h3
                              onClick={() => {
                                const category = Categories.find(
                                  (cat) => cat._id === item.parentCategory,
                                );

                                if (!category) return;

                                navigate(
                                  `/${item.shopUsername}/collections/${category.slug}/products/${item.slug}`,
                                );
                              }}
                              className="text-sm sm:text-md text-gray-800 line-clamp-1 sm:line-clamp-2 text-start hover:text-blue-500 cursor-pointer hover:underline"
                            >
                              {productName}
                            </h3>

                            {formattedVariants.length > 0 && (
                              <div className="flex flex-wrap gap-2 mt-0">
                                {formattedVariants.map(({ key, value }) => (
                                  <span
                                    key={key}
                                    className="text-md  text-gray-700 py-1 "
                                  >
                                    <span className="font-medium">{key}:</span>{" "}
                                    {value}
                                  </span>
                                ))}
                              </div>
                            )}

                            <p className="text-xs text-gray-400">
                              {item.productType}
                            </p>

                            {/* 💰 Price display */}
                            <div className="mt-2 flex items-center gap-4">
                              <span className="text-lg font-semibold text-gray-800">
                                ₹{Number(item.quantity) * price}
                              </span>

                              {originalPrice > price && (
                                <span className="text-md text-gray-400 line-through">
                                  ₹{Number(item.quantity) * originalPrice}
                                </span>
                              )}
                            </div>

                            <div className="actions flex place-items-start gap-5 font-semibold mt-3 ">
                              <button
                              type="button"
                                onClick={async (e) => {
                                  e.stopPropagation();

                                  // 1️⃣ Add to wishlist
                                  await toggleWishlist(
                                    item,
                                    selectedOption || null,
                                  );

                                  // 2️⃣ Remove from cart
                                  removeFromCart(
                                    item._id,
                                    selectedOption || null,
                                  );
                                }}
                                 className=" py-2.5 text-sm font-medium rounded-md
      text-green-600
      active:scale-[0.97]
      transition-all duration-150
     hover:text-green-700"
                              >
                                SAVE FOR LATER
                              </button>
                              <button
                              type="button"
                                onClick={() =>
                                  removeFromCart(item._id, selectedOption)
                                }
                            className=" py-2.5 text-sm font-medium rounded-md
       text-red-600 
      active:scale-[0.97]
      transition-all duration-150
      hover:text-red-700"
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
                    <div className="flex justify-between text-gray-700">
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
          Shop?.shopName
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
                ):<div className="hidden sm:block">
                  <SuffledAllProducts Items={Items} Categories={Categories} Shop={Shop} wishlist={wishlist} cart={cart}/>
                  </div>}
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
                <div className="flex justify-between text-gray-700">
                  <span>Delivery Charges</span>
                  <span>
                    {deliveryCharge === 0 ? (
                      <span className="text-green-600 font-medium">Free</span>
                    ) : (
                      `₹${deliveryCharge}`
                    )}
                  </span>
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
                <EmptyCartPage Shop={Shop} Items={Items} Categories={Categories} />
                {wishlist.length > 0 && <WishList Categories={Categories} />}
              </motion.div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default ViewCartPage;
