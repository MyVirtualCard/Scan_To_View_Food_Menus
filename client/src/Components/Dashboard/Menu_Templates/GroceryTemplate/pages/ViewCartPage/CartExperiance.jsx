import React from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";

const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const getCartImage = (item) => {
  const source = item?.selectedOption || item;

  if (source?.ImageType === "Upload_Image") {
    return source?.images?.[0]?.url || item?.image || "/placeholder.png";
  }

  if (source?.ImageType === "Paste_Image_Address") {
    return source?.ImageAddress?.[0] || item?.image || "/placeholder.png";
  }

  return item?.image || source?.images?.[0]?.url || "/placeholder.png";
};

const CartSummary = ({
  cartTotals,
  deliveryCharge,
  freeDeliveryEligible,
  finalGrandTotal,
  freeDeliveryLimit,
}) => {
  const subtotal = Number(cartTotals?.subTotal || 0);
  const remainingForFreeDelivery = Math.max(
    0,
    Number(freeDeliveryLimit || 0) - subtotal,
  );
  const progress =
    freeDeliveryLimit > 0
      ? Math.min(100, (subtotal / Number(freeDeliveryLimit)) * 100)
      : 100;
  const freeDeliveryUnlocked = Boolean(
    freeDeliveryEligible || Number(deliveryCharge) === 0,
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:p-5">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-base font-extrabold tracking-tight text-slate-900">
          Order summary
        </h2>
        <span className="rounded-full bg-[#80AB5E]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#55743e]">
          Your order
        </span>
      </div>

      {Number(freeDeliveryLimit) > 0 && (
        <div className="mb-5 rounded-xl bg-[#f5f9f1] p-3.5">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#456437]">
            <Truck size={15} />
            {freeDeliveryUnlocked
              ? "Free delivery unlocked!"
              : `Add ${formatINR(remainingForFreeDelivery)} for free delivery`}
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[#dce8d3]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="h-full rounded-full bg-[#63854a]"
            />
          </div>
        </div>
      )}

      <div className="space-y-3 text-[13px]">
        <div className="flex items-center justify-between gap-3 text-slate-500">
          <span>MRP total</span>
          <span className="font-medium tabular-nums text-slate-700">
            {formatINR(cartTotals?.totalMRP)}
          </span>
        </div>

        {Number(cartTotals?.totalSavings) > 0 && (
          <div className="flex items-center justify-between gap-3 text-emerald-700">
            <span className="flex items-center gap-1.5">
              <Tag size={13} /> Discount applied
            </span>
            <span className="font-semibold tabular-nums">
              − {formatINR(cartTotals.totalSavings)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 text-slate-500">
          <span>Subtotal</span>
          <span className="font-medium tabular-nums text-slate-700">
            {formatINR(cartTotals?.subTotal)}
          </span>
        </div>

        {Number(cartTotals?.totalGST) > 0 && (
          <div className="flex items-center justify-between gap-3 text-slate-500">
            <span>GST</span>
            <span className="font-medium tabular-nums text-slate-700">
              {formatINR(cartTotals.totalGST)}
            </span>
          </div>
        )}

        <div className="flex items-start justify-between gap-3 text-slate-500">
          <span>Delivery</span>
          <div className="text-right">
            {freeDeliveryUnlocked ? (
              <span className="font-bold text-emerald-600">FREE</span>
            ) : (
              <span className="font-semibold tabular-nums text-slate-700">
                {formatINR(deliveryCharge)}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="my-5 border-t border-dashed border-slate-200" />

      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-500">Total payable</p>
          <p className="mt-1 text-[10px] text-slate-400">
            Inclusive of applicable taxes
          </p>
        </div>
        <motion.span
          key={Number(finalGrandTotal || 0).toFixed(2)}
          initial={{ opacity: 0.5, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-black tracking-tight text-[#456437] tabular-nums"
        >
          {formatINR(finalGrandTotal)}
        </motion.span>
      </div>

      {Number(cartTotals?.totalSavings) > 0 && (
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-emerald-700">
          <Check size={15} /> You save {formatINR(cartTotals.totalSavings)} on
          this order
        </div>
      )}

      <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-slate-400">
        <ShieldCheck size={14} className="text-[#63854a]" /> Secure checkout
        experience
      </div>
    </div>
  );
};

const CartExperience = ({
  Shop,
  cart = [],
  cartTotals = {},
  deliveryCharge = 0,
  freeDeliveryEligible = false,
  finalGrandTotal = 0,
  updateQuantity,
  removeFromCart,
  saveCartItemToWishlist,
  client,
  setSignUpToggle,
}) => {
  const navigate = useNavigate();
  const itemCount = cart.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0,
  );

  const handleCheckout = () => {
    if (!client) {
      setSignUpToggle?.(true);
      return;
    }

    const checkoutPath = Shop?.customDomain
      ? "/checkout"
      : `/${Shop?.shopUsername || ""}/checkout`;

    navigate({
      pathname: checkoutPath,
      search: `?init=true&domain=physical&view=${encodeURIComponent(Shop?.shopName || "")}`,
    });
  };

  return (
    <section className="min-h-[70vh] bg-[#f7f9f6] px-3 py-5 pb-28 sm:px-5 sm:py-8 sm:pb-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-6 flex flex-wrap items-end justify-between gap-3"
        >
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#63854a]">
              <ShoppingBag size={14} /> Shopping bag
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              Your cart
            </h1>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              {itemCount} {itemCount === 1 ? "item" : "items"} ready for
              checkout
            </p>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-[#e2eadc] bg-white px-3 py-2 text-xs font-semibold text-slate-500 sm:flex">
            <ShieldCheck size={15} className="text-[#63854a]" /> Safe and secure
            shopping
          </div>
        </motion.div>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_350px] xl:grid-cols-[minmax(0,1fr)_380px]">
          {/* Product list */}
          <div className="min-w-0">
            <div className="mb-3 flex items-center justify-between px-1">
              <h2 className="text-sm font-extrabold text-slate-800">
                Cart items{" "}
                <span className="ml-1 text-slate-400">({cart.length})</span>
              </h2>
              <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                Price in INR
              </span>
            </div>

            <div className="space-y-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {cart.map((item, index) => {
                  const price = Number(item.price || 0);
                  const originalPrice = Number(item.originalPrice || 0);
                  const quantity = Math.max(1, Number(item.quantity || 1));
                  const lineTotal = price * quantity;
                  const lineMRP =
                    originalPrice > price ? originalPrice * quantity : 0;
                  const discountPercent =
                    originalPrice > price
                      ? Math.round(
                          ((originalPrice - price) / originalPrice) * 100,
                        )
                      : 0;
                  const variants = [
                    item.size && { label: "Size", value: item.size },
                    item.colorName && { label: "Color", value: item.colorName },
                    item.label && { label: "Variant", value: item.label },
                  ].filter(Boolean);

                  return (
                    <motion.article
                      key={item.cartKey || item._id || `${item.name}-${index}`}
                      layout
                      initial={{ opacity: 0, y: 18, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{
                        opacity: 0,
                        x: 35,
                        scale: 0.96,
                        transition: { duration: 0.2 },
                      }}
                      transition={{
                        layout: { duration: 0.28, ease: "easeInOut" },
                        duration: 0.3,
                        delay: Math.min(index * 0.045, 0.2),
                      }}
                      className="group rounded-2xl border border-slate-200/80 bg-white p-3 shadow-[0_3px_15px_rgba(15,23,42,0.025)] transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(15,23,42,0.07)] sm:p-4"
                    >
                      <div className="flex gap-3 sm:gap-5">
                        {/* Product image */}
                        <div className="relative flex h-[104px] w-[104px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f7f9f6] p-2 sm:h-32 sm:w-32 sm:p-3">
                          {discountPercent > 0 && (
                            <span className="absolute left-1.5 top-1.5 z-10 rounded-md bg-[#63854a] px-1.5 py-1 text-[9px] font-extrabold text-white">
                              {discountPercent}% OFF
                            </span>
                          )}
                          <img
                            src={getCartImage(item)}
                            alt={item.name || "Cart product"}
                            loading="lazy"
                            onError={(event) => {
                              event.currentTarget.src = "/placeholder.png";
                            }}
                            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </div>

                        {/* Product information */}
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              {item.productType && (
                                <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.13em] text-[#789466]">
                                  {item.productType}
                                </p>
                              )}
                              <h3 className="line-clamp-2 text-[13px] font-bold leading-5 text-slate-800 sm:text-[15px] sm:leading-6">
                                {item.name || "Product"}
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.cartKey)}
                              aria-label={`Remove ${item.name || "product"} from cart`}
                              className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>

                          {variants.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {variants.map((variant) => (
                                <span
                                  key={variant.label}
                                  className="rounded-md border border-slate-100 bg-slate-50 px-2 py-1 text-[10px] text-slate-500"
                                >
                                  <span className="font-semibold text-slate-600">
                                    {variant.label}:
                                  </span>{" "}
                                  {variant.value}
                                </span>
                              ))}
                            </div>
                          )}

                          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-2">
                                <motion.span
                                  key={lineTotal}
                                  initial={{ opacity: 0.55, y: 4 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="text-base font-black tracking-tight text-slate-900 tabular-nums sm:text-lg"
                                >
                                  {formatINR(lineTotal)}
                                </motion.span>
                                {lineMRP > 0 && (
                                  <span className="text-[11px] text-slate-400 line-through">
                                    {formatINR(lineMRP)}
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-[10px] text-slate-400">
                                {formatINR(price)} per item
                              </p>
                            </div>

                            {/* Quantity stepper */}
                            <div className="flex h-9 items-center rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.cartKey,
                                    Math.max(1, quantity - 1),
                                  )
                                }
                                disabled={quantity <= 1}
                                aria-label="Decrease quantity"
                                className="flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition hover:bg-[#f0f5eb] hover:text-[#55743e] disabled:cursor-not-allowed disabled:opacity-30"
                              >
                                <Minus size={13} />
                              </button>
                              <motion.span
                                key={quantity}
                                initial={{ opacity: 0.5, scale: 0.85 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="min-w-[27px] text-center text-xs font-bold tabular-nums text-slate-800"
                              >
                                {quantity}
                              </motion.span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.cartKey, quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition hover:bg-[#f0f5eb] hover:text-[#55743e]"
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                          </div>

                          <div className="mt-3 flex items-center gap-3 border-t border-slate-100 pt-2.5">
                            <button
                              type="button"
                              onClick={async () => {
                                const success =
                                  await saveCartItemToWishlist(item);
                                if (success) removeFromCart(item.cartKey);
                              }}
                              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-500 transition hover:text-[#63854a]"
                            >
                              <Heart size={13} /> Save for later
                            </button>
                            <span className="h-3 w-px bg-slate-200" />
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.cartKey)}
                              className="text-[10px] font-bold uppercase tracking-wide text-slate-400 transition hover:text-rose-600"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Mobile order summary */}
            <div className="mt-4 lg:hidden">
              <CartSummary
                cartTotals={cartTotals}
                deliveryCharge={deliveryCharge}
                freeDeliveryEligible={freeDeliveryEligible}
                finalGrandTotal={finalGrandTotal}
                freeDeliveryLimit={Shop?.freeDeliveryLimit}
              />
            </div>
          </div>

          {/* Desktop summary */}
          <aside className="hidden lg:block lg:sticky lg:top-5">
            <CartSummary
              cartTotals={cartTotals}
              deliveryCharge={deliveryCharge}
              freeDeliveryEligible={freeDeliveryEligible}
              finalGrandTotal={finalGrandTotal}
              freeDeliveryLimit={Shop?.freeDeliveryLimit}
            />
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCheckout}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-[#63854a] px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#63854a]/20 transition-colors hover:bg-[#52723d]"
            >
              {client ? "Proceed to checkout" : "Sign in to continue"}
              <ArrowRight size={17} />
            </motion.button>
            <p className="mt-3 text-center text-[10px] leading-5 text-slate-400">
              You can review your order before making payment.
            </p>
          </aside>
        </div>
      </div>

      {/* Mobile fixed checkout action */}
      {cart.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-8px_30px_rgba(15,23,42,0.08)] backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Total payable
              </p>
              <p className="truncate text-lg font-black text-[#456437] tabular-nums">
                {formatINR(finalGrandTotal)}
              </p>
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleCheckout}
              className="flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#63854a] px-5 text-xs font-extrabold text-white shadow-md shadow-[#63854a]/20 transition hover:bg-[#52723d] sm:px-7 sm:text-sm"
            >
              {client ? "Checkout" : "Sign in & checkout"}
              <ChevronRight size={16} />
            </motion.button>
          </div>
        </div>
      )}
    </section>
  );
};

export default CartExperience;
