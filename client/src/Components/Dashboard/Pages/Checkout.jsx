import { useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { AppContext } from "../../../../Context/Global_Context";

import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  LockKeyhole,
  ShieldCheck,
  Tag,
  TicketPercent,
  UserRound,
  Phone,
  Mail,
  MapPin,
  Info,
  LoaderCircle,
} from "lucide-react";

const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const getInstallmentSchedule = (basePrice, emiMonthly, count = 6) => {
  const schedule = Array.from({ length: count }, (_, index) => ({
    installmentNumber: index + 1,
    baseAmount:
      index === count - 1 ? basePrice - emiMonthly * (count - 1) : emiMonthly,
  }));

  // Keep installment GST totals aligned with GST rounded on the full annual price.
  const annualGst = Math.round(basePrice * 0.18);
  const firstFiveGst = schedule
    .slice(0, -1)
    .reduce((sum, item) => sum + Math.round(item.baseAmount * 0.18), 0);

  return schedule.map((item, index) => {
    const gst =
      index === count - 1
        ? annualGst - firstFiveGst
        : Math.round(item.baseAmount * 0.18);

    return {
      ...item,
      gst,
      total: item.baseAmount + gst,
    };
  });
};

const safeParseCheckout = () => {
  try {
    const raw = localStorage.getItem("checkoutPlan");
    if (!raw) return null;

    const parsed = JSON.parse(raw);

    const billingMode = parsed.billingMode || parsed.billingCycle;

    const paymentMode = ["emi", "installment"].includes(parsed.paymentMode)
      ? "installment"
      : parsed.paymentMode;

    if (
      !parsed?.planName ||
      !["monthly", "yearly"].includes(billingMode) ||
      !["full", "installment"].includes(paymentMode) ||
      !Number.isFinite(Number(parsed.basePrice)) ||
      Number(parsed.basePrice) <= 0
    ) {
      return null;
    }

    if (paymentMode === "installment" && billingMode !== "yearly") {
      return null;
    }

    return {
      ...parsed,
      billingMode,
      billingCycle: billingMode,
      paymentMode,
      installmentCount: Number(parsed.installmentCount || 6),
      installmentAmount: Number(
        parsed.installmentAmount ||
          parsed.emiMonthly ||
          Math.ceil(Number(parsed.basePrice) / 6),
      ),
    };
  } catch {
    return null;
  }
};
export default function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, backendUrl, plan } = useContext(AppContext);

  const subscription = plan?.subscription || {};
  const [checkoutData, setCheckoutData] = useState(null);
  const [checkoutIntent, setCheckoutIntent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    let intent = location.state || {};

    // Supports page refresh after navigation.
    if (!intent.checkoutType) {
      try {
        intent = JSON.parse(
          sessionStorage.getItem("subscriptionCheckout") || "{}",
        );
      } catch {
        intent = {};
      }
    }

    const type = intent.checkoutType || "plan";

    setCheckoutIntent({
      ...intent,
      checkoutType: type,
    });

    // Existing subscription installment payment.
    if (type === "installment") {
      const subscriptionId = intent.subscriptionId || subscription?._id;

      const installmentNumber = Number(intent.installmentNumber);

      const selectedInstallment = (subscription?.installments || []).find(
        (item) => Number(item.number) === installmentNumber,
      );

      if (!subscriptionId || !installmentNumber || !selectedInstallment) {
        toast.error(
          "Installment details are unavailable. Please refresh your subscription.",
        );
        navigate("/client/My-Shop", { replace: true });
        return;
      }

      setCheckoutData({
        planName: subscription.planName,
        billingMode: subscription.billingCycle || "yearly",
        billingCycle: subscription.billingCycle || "yearly",
        paymentMode: "installment",
        basePrice: Number(subscription.basePrice || 0),
        duration: "1Y",
        selectedInstallment,
        installmentCount: 6,
      });

      return;
    }

    // New plan or renewal purchase.
    const parsed = safeParseCheckout();

    if (!parsed) {
      toast.error(
        "Your plan selection is missing. Please select a plan again.",
      );
      navigate("/client/pricing", { replace: true });
      return;
    }

    if (type === "renewal" && !parsed.renewalOf) {
      toast.error("Renewal subscription details are missing.");
      navigate("/client/My-Shop", { replace: true });
      return;
    }

    setCheckoutData(parsed);
  }, [
    location.state,
    navigate,
    subscription?._id,
    subscription?.planName,
    subscription?.billingCycle,
    subscription?.installments,
  ]);

  const checkoutType = checkoutIntent?.checkoutType || "plan";

  const isExistingInstallment = checkoutType === "installment";
  const isRenewal = checkoutType === "renewal";

  const isEmi =
    !isExistingInstallment && checkoutData?.paymentMode === "installment";

  const isInstallmentPayment = isExistingInstallment || isEmi;

  const schedule = useMemo(() => {
    if (!checkoutData || !isEmi) return [];

    return getInstallmentSchedule(
      Number(checkoutData.basePrice),
      Number(checkoutData.installmentAmount),
      Number(checkoutData.installmentCount || 6),
    );
  }, [checkoutData, isEmi]);

  const basePrice = Number(checkoutData?.basePrice || 0);

  const fullGst = Math.round(basePrice * 0.18);
  const fullTotal = basePrice + fullGst;

  const firstInstallment = schedule[0];

  const selectedInstallment = checkoutData?.selectedInstallment;

  const amountDueBeforeDiscount = isExistingInstallment
    ? Number(selectedInstallment?.totalAmount || 0)
    : isEmi
      ? Number(firstInstallment?.total || 0)
      : fullTotal;

  const amountDueNow = Math.max(0, amountDueBeforeDiscount - discount);
  const handleApplyCoupon = async () => {
    if (isEmi) {
      setCouponError(
        "Coupons are temporarily unavailable for installment payments. Please contact support.",
      );
      return;
    }

    if (!coupon.trim()) {
      setCouponError("Enter a coupon code.");
      return;
    }

    try {
      setApplying(true);
      setCouponError("");

      const { data } = await axios.post(
        `${backendUrl}/api/subscription/apply-coupon`,
        {
          code: coupon.trim(),
          totalAmount: fullTotal,
          userId: user?.id,
        },
        { withCredentials: true },
      );

      if (!data?.success) {
        throw new Error(data?.message || "Invalid coupon.");
      }

      const nextDiscount = Math.min(Number(data.discount || 0), fullTotal);
      setDiscount(nextDiscount);
      setAppliedCoupon(coupon.trim().toUpperCase());
      toast.success(`Coupon applied. You saved ${formatINR(nextDiscount)}.`);
    } catch (error) {
      setDiscount(0);
      setAppliedCoupon(null);
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unable to apply coupon.";
      setCouponError(message);
      toast.error(message);
    } finally {
      setApplying(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setDiscount(0);
    setCoupon("");
    setCouponError("");
  };

  const handlePayment = async () => {
    if (!checkoutData || loading || verifying) return;

    if (!user) {
      toast.error("Please sign in before purchasing a plan.");
      return;
    }

    try {
      setLoading(true);

      const isInstallment = isInstallmentPayment;

      let createOrderUrl = "";
      let orderPayload = {};

      if (isExistingInstallment) {
        // Pay an existing subscription installment.
        createOrderUrl = `${backendUrl}/api/subscription/installments/create-order`;

        orderPayload = {
          subscriptionId: checkoutIntent?.subscriptionId || subscription?._id,
          installmentNumber: Number(checkoutIntent?.installmentNumber),
        };
      } else if (isInstallment) {
        // First installment of a new subscription or renewal.
        createOrderUrl = `${backendUrl}/api/subscription/installments/create-order`;

        orderPayload = {
          planName: checkoutData.planName,
          billingMode: "yearly",
          billingCycle: "yearly",
          paymentMode: "installment",
          duration: checkoutData.duration || "1Y",
          currency: "INR",
          purchaseType: isRenewal
            ? "renewal"
            : checkoutData.purchaseType || "base",
          renewalOf: isRenewal
            ? checkoutData.renewalOf
            : checkoutData.renewalOf || undefined,
          installmentNumber: 1,
        };
      } else {
        // Full payment for a new subscription or renewal.
        createOrderUrl = `${backendUrl}/api/subscription/create-order`;

        orderPayload = {
          planName: checkoutData.planName,
          billingMode: checkoutData.billingMode,
          billingCycle: checkoutData.billingMode,
          paymentMode: "full",
          duration: checkoutData.duration,
          currency: "INR",
          purchaseType: isRenewal
            ? "renewal"
            : checkoutData.purchaseType || "base",
          renewalOf: isRenewal
            ? checkoutData.renewalOf
            : checkoutData.renewalOf || undefined,
          basePrice,
          gst: fullGst,
          amount: amountDueNow,
          coupon: appliedCoupon || null,
          discount,
        };
      }

      const { data } = await axios.post(createOrderUrl, orderPayload, {
        withCredentials: true,
      });

      if (!data?.success || !data?.order?.id) {
        throw new Error(data?.message || "Could not create payment order.");
      }

      const subscriptionId =
        data.subscriptionId || checkoutIntent?.subscriptionId;

      const installmentNumber = Number(
        data.installment?.number || checkoutIntent?.installmentNumber || 1,
      );

      if (isInstallment && !subscriptionId) {
        throw new Error("Subscription ID missing from server response.");
      }

      if (!window.Razorpay) {
        throw new Error(
          "Razorpay checkout is not loaded. Please refresh and try again.",
        );
      }

      const order = data.order;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "Online Shop 4U",
        image: "https://onlineshop4u.in/shop4ufav.png",

        description: isExistingInstallment
          ? `${checkoutData.planName} - Installment ${installmentNumber} of 6`
          : isInstallment
            ? `${checkoutData.planName} - Installment 1 of 6`
            : `${checkoutData.planName} Subscription`,

        order_id: order.id,

        prefill: {
          name: user?.firstname || "",
          email: user?.email || "",
          contact: user?.mobilenumber || "",
        },

        theme: { color: "#0f766e" },

        modal: {
          ondismiss: () => setLoading(false),
        },

        handler: async (response) => {
          try {
            setVerifying(true);

            const verifyUrl = isInstallment
              ? `${backendUrl}/api/subscription/installments/verify-payment`
              : `${backendUrl}/api/subscription/verify-payment`;

            const verifyPayload = isInstallment
              ? {
                  subscriptionId,
                  installmentNumber,
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }
              : {
                  ...response,
                  planName: checkoutData.planName,
                  basePrice,
                  gst: fullGst,
                  amount: amountDueNow,
                  duration: checkoutData.duration,
                  billingMode: checkoutData.billingMode,
                  paymentMode: "full",
                  purchaseType: isRenewal
                    ? "renewal"
                    : checkoutData.purchaseType || "base",
                  renewalOf: checkoutData.renewalOf || undefined,
                  coupon: appliedCoupon || null,
                  discount,
                };

            const verified = await axios.post(verifyUrl, verifyPayload, {
              withCredentials: true,
            });

            if (!verified.data?.success) {
              throw new Error(
                verified.data?.message || "Payment verification failed.",
              );
            }

            // Clear checkout data only after successful verification.
            localStorage.removeItem("checkoutPlan");
            sessionStorage.removeItem("subscriptionCheckout");

            toast.success(
              isExistingInstallment
                ? `Installment ${installmentNumber} paid successfully!`
                : isInstallment
                  ? "First installment paid successfully!"
                  : isRenewal
                    ? "Subscription renewed successfully!"
                    : "Payment verified successfully!",
            );

            navigate("/client/My-Shop", { replace: true });
          } catch (error) {
            console.error(
              "Payment verification error:",
              error.response?.data || error,
            );

            toast.error(
              error?.response?.data?.message ||
                error?.message ||
                "Payment verification failed. Contact support before retrying.",
            );
          } finally {
            setVerifying(false);
            setLoading(false);
          }
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response) => {
        console.error("Razorpay payment failed:", response.error);

        toast.error(
          response?.error?.description || "Payment failed. Please try again.",
        );

        setLoading(false);
      });

      razorpay.open();
    } catch (error) {
      console.error("Checkout payment error:", error.response?.data || error);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to start payment.",
      );

      setLoading(false);
    }
  };

  if (!checkoutData) {
    return (
      <div className="grid min-h-[60vh] place-items-center bg-slate-50 px-4">
        <div className="text-center">
          <LoaderCircle className="mx-auto mb-3 h-7 w-7 animate-spin text-teal-600" />
          <p className="text-sm text-slate-500">Preparing your checkout…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-3 py-4 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <NavLink
          to={
            isExistingInstallment || isRenewal
              ? "/client/My-Shop"
              : "/client/pricing"
          }
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-teal-700"
        >
          <ArrowLeft size={16} />
          {isExistingInstallment
            ? `Installment ${checkoutIntent?.installmentNumber}`
            : isEmi
              ? "6 monthly installments"
              : isRenewal
                ? "Annual renewal"
                : "Full payment"}
        </NavLink>

        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
            Online Shop 4U
          </p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Secure checkout
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review your subscription and payment details before continuing.
          </p>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="bg-gradient-to-r from-teal-700 to-emerald-600 px-5 py-5 text-white sm:px-7">
              <div className="flex items-center gap-2">
                <ShieldCheck size={20} />
                <span className="text-xs font-bold uppercase tracking-wider text-white/80">
                  Billing information
                </span>
              </div>
              <h2 className="mt-2 text-xl font-extrabold">
                Your account details
              </h2>
              <p className="mt-1 text-sm text-white/80">
                Confirm the account that will own this subscription.
              </p>
            </div>

            <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-7">
              {[
                { label: "Full name", value: user?.firstname, Icon: UserRound },
                {
                  label: "Mobile number",
                  value: user?.mobilenumber,
                  Icon: Phone,
                },
                { label: "Email address", value: user?.email, Icon: Mail },
                { label: "Billing state", value: "Tamil Nadu", Icon: MapPin },
              ].map(({ label, value, Icon }) => (
                <div key={label}>
                  <label className="mb-1.5 block text-xs font-bold text-slate-600">
                    {label}
                  </label>
                  <div className="flex min-h-11 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3">
                    <Icon size={15} className="shrink-0 text-slate-400" />
                    <span className="truncate text-sm font-medium text-slate-700">
                      {value || "Not available"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mx-5 mb-5 flex gap-3 rounded-xl border border-teal-100 bg-teal-50 p-4 sm:mx-7 sm:mb-7">
              <LockKeyhole
                className="mt-0.5 shrink-0 text-teal-700"
                size={18}
              />
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Secure payment
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Payment details are handled by Razorpay. Online Shop 4U does
                  not store your card or UPI credentials.
                </p>
              </div>
            </div>
          </motion.section>

          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-5"
          >
            <div className="border-b border-slate-100 px-5 py-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Order summary
              </p>
              <div className="mt-3 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-black text-slate-900">
                    {checkoutData.planName}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {checkoutData.billingMode === "yearly"
                      ? "12-month subscription"
                      : "Monthly subscription"}
                  </p>
                </div>
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                  {isEmi ? "6-month EMI" : "Full payment"}
                </span>
              </div>
            </div>

            <div className="space-y-4 p-5">
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-3 text-slate-600">
                  <span>Plan price</span>
                  <span className="font-semibold text-slate-900">
                    {formatINR(basePrice)}
                  </span>
                </div>
                <div className="flex justify-between gap-3 text-slate-600">
                  <span>GST (18%)</span>
                  <span className="font-semibold text-slate-900">
                    {formatINR(fullGst)}
                  </span>
                </div>
                <div className="flex justify-between gap-3 border-t border-slate-100 pt-3 font-bold text-slate-900">
                  <span>Annual total including GST</span>
                  <span>{formatINR(fullTotal)}</span>
                </div>
              </div>

              {isEmi && !isExistingInstallment && (
                <div className="rounded-xl border border-teal-100 bg-teal-50/70 p-4">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-teal-900">
                    <CalendarClock size={17} />
                    Your 6-installment schedule
                  </div>
                  <p className="mt-1 text-xs leading-5 text-teal-800/80">
                    The annual plan price is split into six base installments.
                    GST is added to each installment.
                  </p>

                  <div className="mt-3 space-y-2">
                    {schedule.map((item) => (
                      <div
                        key={item.installmentNumber}
                        className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-xs ${
                          item.installmentNumber === 1
                            ? "bg-white ring-1 ring-teal-200"
                            : "bg-white/60"
                        }`}
                      >
                        <div>
                          <p className="font-bold text-slate-800">
                            Installment {item.installmentNumber}
                            {item.installmentNumber === 1 ? " · Due today" : ""}
                          </p>
                          <p className="mt-0.5 text-[10px] text-slate-500">
                            {formatINR(item.baseAmount)} + GST{" "}
                            {formatINR(item.gst)}
                          </p>
                        </div>
                        <span className="font-extrabold text-slate-900">
                          {formatINR(item.total)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-[10px] leading-4 text-teal-900/70">
                    EMI amounts are rounded to the nearest rupee. The final
                    installment is adjusted so the six base installments equal
                    the annual plan price.
                  </p>
                </div>
              )}

              {!isEmi && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-xs leading-5 text-slate-600">
                    Your full subscription amount, including GST, is payable in
                    one payment.
                  </p>
                </div>
              )}
              {isExistingInstallment && (
                <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                  <p className="text-sm font-extrabold text-emerald-900">
                    Installment {checkoutIntent?.installmentNumber} of 6
                  </p>

                  <p className="mt-1 text-xs text-emerald-800">
                    Due date:{" "}
                    {checkoutData.selectedInstallment?.dueDate
                      ? new Date(
                          checkoutData.selectedInstallment.dueDate,
                        ).toLocaleDateString("en-IN")
                      : "Not available"}
                  </p>

                  <p className="mt-3 text-2xl font-black text-emerald-800">
                    {formatINR(amountDueNow)}
                  </p>

                  <p className="mt-1 text-xs text-emerald-700">
                    Payment for your existing subscription.
                  </p>
                </div>
              )}
              {isEmi ? (
                <div className="rounded-xl bg-slate-900 p-4 text-white">
                  <p className="text-xs font-semibold text-slate-300">
                    Due today · Installment 1 of 6
                  </p>
                  <p className="mt-1 text-3xl font-black">
                    {formatINR(amountDueNow)}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    Includes first installment GST of{" "}
                    {formatINR(firstInstallment?.gst)}.
                  </p>
                </div>
              ) : (
                <div className="rounded-xl bg-slate-900 p-4 text-white">
                  <p className="text-xs font-semibold text-slate-300">
                    Pay today
                  </p>
                  <p className="mt-1 text-3xl font-black">
                    {formatINR(amountDueNow)}
                  </p>
                </div>
              )}

              {!isInstallmentPayment && (
                <div>
                  <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
                    <TicketPercent size={15} /> Coupon code
                  </label>
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                      <div>
                        <p className="text-xs font-bold text-emerald-800">
                          {appliedCoupon} applied
                        </p>
                        <p className="mt-0.5 text-xs text-emerald-700">
                          You saved {formatINR(discount)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleRemoveCoupon}
                        className="text-xs font-bold text-rose-600"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        value={coupon}
                        onChange={(event) => setCoupon(event.target.value)}
                        placeholder="Enter coupon"
                        className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                      />
                      <button
                        type="button"
                        disabled={applying}
                        onClick={handleApplyCoupon}
                        className="rounded-xl bg-slate-900 px-4 text-xs font-bold text-white disabled:opacity-50"
                      >
                        {applying ? "Applying…" : "Apply"}
                      </button>
                    </div>
                  )}
                  {couponError && (
                    <p className="mt-2 text-xs text-rose-600">{couponError}</p>
                  )}
                </div>
              )}

              {isEmi && !isExistingInstallment && (
                <div className="flex gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3">
                  <Info size={16} className="mt-0.5 shrink-0 text-amber-700" />
                  <p className="text-[11px] leading-5 text-amber-900">
                    This is a six-payment installment arrangement, not an
                    automatic bank EMI. Future installments must be collected
                    and recorded by your subscription system.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={handlePayment}
                disabled={loading || verifying}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading || verifying ? (
                  <LoaderCircle size={17} className="animate-spin" />
                ) : (
                  <CreditCard size={17} />
                )}
                {verifying
                  ? "Verifying payment…"
                  : loading
                    ? "Opening secure payment…"
                    : `Pay ${formatINR(amountDueNow)}`}
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400">
                <BadgeCheck size={13} />
                Secure checkout powered by Razorpay
              </div>
            </div>
          </motion.aside>
        </div>
      </div>

      {verifying && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-7 text-center shadow-2xl">
            <LoaderCircle className="mx-auto h-10 w-10 animate-spin text-teal-600" />
            <h3 className="mt-4 text-lg font-extrabold text-slate-900">
              Verifying payment
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Please keep this window open while we confirm your transaction.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
