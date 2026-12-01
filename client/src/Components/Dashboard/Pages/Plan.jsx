import { useContext, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Dialog } from "@headlessui/react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Gift,
  Info,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { AppContext } from "../../../../Context/Global_Context";
import InstallmentPaymentView from "./PlanSystem/InstallmentPaymentView";
import RenewalPlanView from "./PlanSystem/RenewalPlanView";
const PLAN_MAP = {
  "Welcome Plan": {
    monthly: { price: 499, duration: "1M" },
    yearly: {
      price: 3999,
      duration: "1Y",
      emiMonthly: 667,
      emiMonths: 6,
    },
  },
  "Starter Plan": {
    monthly: { price: 999, duration: "1M" },
    yearly: {
      price: 5999,
      duration: "1Y",
      emiMonthly: 1000,
      emiMonths: 6,
    },
  },
  "Business Plan": {
    monthly: { price: 1999, duration: "1M" },
    yearly: {
      price: 9999,
      duration: "1Y",
      emiMonthly: 1667,
      emiMonths: 6,
    },
  },
  "Premium Plan": {
    monthly: { price: 2999, duration: "1M" },
    yearly: {
      price: 14999,
      duration: "1Y",
      emiMonthly: 2500,
      emiMonths: 6,
    },
  },
};

const BASE_PLANS = [
  {
    name: "Welcome Plan",
    description: "A simple start for your online store.",
    note: "Great for growing brands",
    accent: "orange",
    features: [
      "Sub Domain",
      "1 Online Store",
      "30 Products",
      "5 Categories",
      "Email / WhatsApp Enquiry",
      "Product Management",
      "Categories & Filters",
      "Shopping Cart",
      "Customer Registration & Login",
      "Wishlist",
      "SEO Features",
      "Analytics & Reports",
      "Mobile Responsive Design",
      "Pre-built templates",
      "Seller panel",
      "WhatsApp chat integration",
    ],
  },
  {
    name: "Starter Plan",
    description: "Everything you need to launch and sell.",
    note: "Great for startups",
    accent: "violet",
    features: [
      "Custom Domain",
      "1 Online Store",
      "75 Products",
      "10 Categories",
      "Product Management",
      "Categories & Filters",
      "Shopping Cart",
      "Customer Registration & Login",
      "Wishlist",
      "Coupon Management",
      "Payment Gateway Integration",
      "Order Management & Tracking",
      "SEO Features",
      "Analytics & Reports",
      "Mobile Responsive Design",
      "Pre-built templates",
      "With Android app",
      "Seller panel",
      "WhatsApp chat integration",
      "App publishing support",
      "Dynamic Theme setup",
      "Custom Domain & Sub-Domain Management",
      "Easy to handle Orders",
      "Secure delivery with OTP for Out Of Delivery",
      "Razorpay Payment Gateway",
      "Android App Integration",
    ],
  },
  {
    name: "Business Plan",
    description: "More tools to grow your business faster.",
    note: "Best for small businesses",
    accent: "emerald",
    label: "MOST POPULAR",
    features: [
      "Custom Domain",
      "1 Online Store",
      "150 Products",
      "15 Categories",
      "Product Management",
      "Categories & Filters",
      "Shopping Cart",
      "Customer Registration & Login",
      "Wishlist",
      "Coupon Management",
      "Payment Gateway Integration",
      "Order Management & Tracking",
      "SEO Features",
      "Analytics & Reports",
      "Mobile Responsive Design",
      "Pre-built templates",
      "With Android app",
      "Seller panel",
      "WhatsApp chat integration",
      "App publishing support",
      "Dynamic Theme setup",
      "Custom Domain & Sub-Domain Management",
      "Easy to handle Orders",
      "Secure delivery with OTP for Out Of Delivery",
      "Razorpay Payment Gateway",
      "Android App Integration",
    ],
  },
  {
    name: "Premium Plan",
    description: "Maximum capacity for scaling businesses.",
    note: "Built for scaling businesses",
    accent: "blue",
    label: "ADVANCED",
    features: [
      "Custom Domain",
      "1 Online Store",
      "300 Products",
      "25 Categories",
      "Product Management",
      "Categories & Filters",
      "Shopping Cart",
      "Customer Registration & Login",
      "Wishlist",
      "Coupon Management",
      "Payment Gateway Integration",
      "Order Management & Tracking",
      "SEO Features",
      "Analytics & Reports",
      "Mobile Responsive Design",
      "Pre-built templates",
      "With Android app",
      "Seller panel",
      "WhatsApp chat integration",
      "App publishing support",
      "Dynamic Theme setup",
      "Custom Domain & Sub-Domain Management",
      "Easy to handle Orders",
      "Secure delivery with OTP for Out Of Delivery",
      "Razorpay Payment Gateway",
      "Android App Integration",
    ],
  },
];

const ACCENTS = {
  orange: {
    icon: "bg-orange-50 text-orange-600",
    border: "border-orange-200",
    button: "bg-orange-600 hover:bg-orange-700",
    check: "bg-orange-50 text-orange-600",
    price: "text-orange-700",
  },
  violet: {
    icon: "bg-violet-50 text-violet-600",
    border: "border-violet-200",
    button: "bg-violet-600 hover:bg-violet-700",
    check: "bg-violet-50 text-violet-600",
    price: "text-violet-700",
  },
  emerald: {
    icon: "bg-emerald-50 text-emerald-700",
    border: "border-emerald-300",
    button: "bg-emerald-600 hover:bg-emerald-700",
    check: "bg-emerald-50 text-emerald-600",
    price: "text-emerald-700",
  },
  blue: {
    icon: "bg-blue-50 text-blue-600",
    border: "border-blue-200",
    button: "bg-blue-600 hover:bg-blue-700",
    check: "bg-blue-50 text-blue-600",
    price: "text-blue-700",
  },
};

const COMPARISON_FEATURES = [
  {
    label: "Store",
    features: [
      "1 Online Store",
      "Sub Domain",
      "Custom Domain",
      "Custom Domain & Sub-Domain Management",
    ],
  },
  {
    label: "Product management",
    features: [
      "30 Products",
      "75 Products",
      "150 Products",
      "300 Products",
      "5 Categories",
      "10 Categories",
      "15 Categories",
      "25 Categories",
      "Product Management",
      "Categories & Filters",
    ],
  },
  {
    label: "Shopping experience",
    features: [
      "Shopping Cart",
      "Customer Registration & Login",
      "Wishlist",
      "Mobile Responsive Design",
      "Pre-built templates",
    ],
  },
  {
    label: "Sales & payments",
    features: [
      "Email / WhatsApp Enquiry",
      "Coupon Management",
      "Payment Gateway Integration",
      "Order Management & Tracking",
      "Razorpay Payment Gateway",
      "Secure delivery with OTP for Out Of Delivery",
    ],
  },
  {
    label: "Growth & integrations",
    features: [
      "SEO Features",
      "Analytics & Reports",
      "With Android app",
      "Android App Integration",
      "Seller panel",
      "WhatsApp chat integration",
      "App publishing support",
      "Dynamic Theme setup",
    ],
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(price);

export default function PlanComponent() {
  const { Shop, plan, hasActivePlan, hasActiveDemo } = useContext(AppContext);

  const subscription = plan?.subscription;

  const installments = subscription?.installments || [];

  const nextInstallment = [...installments]
    .sort((a, b) => Number(a.number) - Number(b.number))
    .find((item) => item.status !== "paid");

  const isInstallmentPending =
    subscription?.paymentMode === "installment" && Boolean(nextInstallment);
  const isRenewalEligible =
    subscription?.status === "active" &&
    subscription?.paymentStatus === "paid" &&
    subscription?.endDate &&
    new Date(subscription.endDate).getTime() - Date.now() <=
      30 * 24 * 60 * 60 * 1000;
  const handlePayInstallment = async ({
    subscriptionId,
    installmentNumber,
  }) => {
    navigate("/client/checkout", {
      state: {
        checkoutType: "installment",
        subscriptionId,
        installmentNumber,
      },
    });
  };

  const handleRenewSubscription = async (payload) => {
    localStorage.setItem("checkoutPlan", JSON.stringify(payload));

    navigate("/client/checkout", {
      state: {
        checkoutType: "renewal",
      },
    });
  };
  const navigate = useNavigate();
  const location = useLocation();

  const [billingMode, setBillingMode] = useState("monthly");
  const [paymentMode, setPaymentMode] = useState("full");
  const [compareModal, setCompareModal] = useState(false);

  const isPricingPage = location.pathname.includes("/client/pricing");

  const plans = useMemo(
    () =>
      BASE_PLANS.map((plan) => ({
        ...plan,
        pricing: PLAN_MAP[plan.name][billingMode],
      })),
    [billingMode],
  );

  const handleSelectPlan = (plan) => {
    const selectedPricing = PLAN_MAP[plan.name]?.[billingMode];

    if (!selectedPricing) {
      toast.error?.("Selected plan pricing is unavailable.");
      return;
    }

    const isEmi = billingMode === "yearly" && paymentMode === "emi";
    const basePrice = selectedPricing.price;
    const gst = Math.round(basePrice * 0.18);
    const total = basePrice + gst;

    const installmentCount = isEmi ? selectedPricing.emiMonths : 1;
    const installmentAmount = isEmi ? selectedPricing.emiMonthly : null;
    const finalInstallment = isEmi
      ? basePrice - installmentAmount * (installmentCount - 1)
      : null;

    const checkoutPayload = {
      planName: plan.name,
      billingMode,
      paymentMode: isEmi ? "emi" : "full",
      duration: selectedPricing.duration,
      basePrice,
      gst,
      total,
      installmentCount,
      installmentAmount,
      finalInstallment,
      // EMI is a split of the annual subscription price.
      // GST is calculated separately for each installment at checkout.
      currency: "INR",
      pricingVersion: 2,
    };

    localStorage.setItem("checkoutPlan", JSON.stringify(checkoutPayload));
    navigate("/client/checkout");
  };

  const handleFreeDemo = () => {
    navigate("/client/free-demo");
  };

  const getFeatureValue = (plan, feature) => {
    return plan.features.some(
      (item) => item.toLowerCase() === feature.toLowerCase(),
    );
  };
  // Existing customer: pay the next installment
  if (!isPricingPage && isInstallmentPending) {
    return (
      <InstallmentPaymentView
        subscription={subscription}
        onPayInstallment={handlePayInstallment}
      />
    );
  }

  // Existing customer: annual renewal
  if (!isPricingPage && subscription && plan?.canRenew === true) {
    const annualPrice = PLAN_MAP[subscription.planName]?.yearly?.price;

    return (
      <RenewalPlanView
        subscription={subscription}
        annualBasePrice={annualPrice}
        onRenew={handleRenewSubscription}
      />
    );
  }
  return (
    <section className="relative w-full overflow-hidden bg-slate-50 px-2 py-1 sm:px-2 sm:py-1 lg:px-2">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-200/30 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-96 h-64 w-64 rounded-full bg-emerald-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Compact Pricing Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-5 rounded-sm border border-slate-200 bg-white p-1 shadow-sm sm:p-2"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Title and description */}
            <div className="min-w-0">
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1 text-[9px] font-extrabold tracking-wider text-violet-700">
                <Sparkles size={12} />
                SIMPLE & TRANSPARENT PRICING
              </div>

              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Choose Your Store Plan
              </h2>

              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                Start your online business with the right tools. Upgrade as your
                business grows.
              </p>
            </div>

            {/* Billing and demo actions */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
              {/* Billing toggle */}
              <div className="inline-flex w-full sm:w-auto  justify-center place-items-center shrink-0 items-center rounded-lg border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setBillingMode("monthly")}
                  className={`rounded-md sm:w-auto w-[50%] px-3 py-2 text-xs font-bold transition-all ${
                    billingMode === "monthly"
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Monthly
                </button>

                <button
                  type="button"
                  onClick={() => setBillingMode("yearly")}
                  className={`flex items-center  sm:w-auto w-[50%]  justify-center place-items-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold transition-all ${
                    billingMode === "yearly"
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Yearly
                  <span
                    className={`rounded px-1.5 py-0.5 text-[8px] font-extrabold ${
                      billingMode === "yearly"
                        ? "bg-white/20 text-white"
                        : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    SAVE
                  </span>
                </button>
              </div>

              {/* Yearly payment option */}
              {billingMode === "yearly" && (
                <div className="inline-flex w-full shrink-0 items-center rounded-lg border border-slate-200 bg-white p-1 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setPaymentMode("full")}
                    className={`flex-1 rounded-md px-3 py-2 text-xs font-bold transition-all sm:flex-none ${
                      paymentMode === "full"
                        ? "bg-slate-900 text-white shadow-sm"
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    Full payment
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMode("emi")}
                    className={`flex-1 rounded-md px-3 py-2 text-xs font-bold transition-all sm:flex-none ${
                      paymentMode === "emi"
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    6-month EMI
                  </button>
                </div>
              )}

              {/* Free demo */}
              {!isPricingPage && (
                <button
                  type="button"
                  onClick={handleFreeDemo}
                  className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-800 transition-all hover:border-emerald-400 hover:bg-emerald-100 active:scale-95"
                >
                  <Gift size={15} />
                  <span>30-Day Free Demo</span>
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              )}
            </div>
          </div>

          {/* Billing information */}
          <div className="mt-3 flex items-start gap-1.5 border-t border-slate-100 pt-3">
            {billingMode === "yearly" ? (
              <>
                <CheckCircle2
                  size={13}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />
                <p className="text-[10px] font-medium text-emerald-700 sm:text-xs">
                  {paymentMode === "emi"
                    ? "6-month EMI selected. EMI is calculated on the annual plan price; GST is additional."
                    : "Yearly full payment selected — better value for long-term growth."}
                </p>
              </>
            ) : (
              <>
                <Info size={13} className="mt-0.5 shrink-0 text-slate-400" />
                <p className="text-[10px] font-medium text-slate-500 sm:text-xs">
                  Monthly billing selected — pay month by month.
                </p>
              </>
            )}
          </div>
        </motion.div>

        {billingMode === "yearly" && paymentMode === "emi" && (
          <p className="mb-3 text-[10px] leading-4 text-slate-500 sm:text-xs">
            EMI amounts are rounded to the nearest rupee. The final installment
            may be adjusted to ensure the total payment matches the annual plan
            price. GST is calculated separately.
          </p>
        )}

        {/* Compact Pricing Cards */}
        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
          {plans.map((plan, index) => {
            const accent = ACCENTS[plan.accent];
            const isPopular = plan.name === "Business Plan";

            return (
              <motion.article
                key={plan.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.06 }}
                className={`group relative flex h-[490px] min-w-0 flex-col overflow-hidden rounded-xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  isPopular
                    ? "border-emerald-400 shadow-md shadow-emerald-100/60"
                    : "border-slate-300 shadow-sm hover:border-violet-200"
                }`}
              >
                {/* Top accent */}
                <div
                  className={`h-1 w-full ${
                    plan.accent === "orange"
                      ? "bg-orange-400"
                      : plan.accent === "violet"
                        ? "bg-violet-500"
                        : plan.accent === "emerald"
                          ? "bg-emerald-500"
                          : "bg-blue-500"
                  }`}
                />

                {/* Popular badge */}
                {isPopular && (
                  <div className="absolute right-3 top-3 z-10">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-extrabold tracking-wide text-emerald-700 ring-1 ring-emerald-200">
                      <Sparkles size={10} />
                      POPULAR
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="shrink-0 px-4 pb-3 pt-4">
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${accent.icon}`}
                    >
                      {isPopular ? (
                        <Zap size={16} />
                      ) : (
                        <CheckCircle2 size={16} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-extrabold text-slate-800">
                        {plan.name}
                      </h3>
                      <p className="mt-0.5 truncate text-[10px] text-slate-400">
                        {plan.note?.replace(/\*/g, "")}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mt-4">
                    <div className="flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-1">
                          <span className={`text-sm font-bold ${accent.price}`}>
                            ₹
                          </span>
                          <span
                            className={`text-3xl font-extrabold tracking-tight ${accent.price}`}
                          >
                            {formatPrice(plan.pricing.price)}
                          </span>
                        </div>

                        <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                          / {billingMode === "yearly" ? "year" : "month"}
                        </p>
                      </div>

                      <span className="mb-1 rounded-md bg-slate-50 px-2 py-1 text-[9px] font-semibold text-slate-500">
                        +18% GST
                      </span>
                    </div>

                    {billingMode === "yearly" && paymentMode === "emi" && (
                      <div className="mt-2 rounded-lg border border-emerald-100 bg-emerald-50/70 px-2.5 py-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                          <span className="text-[10px] font-bold text-emerald-800">
                            6-month EMI
                          </span>
                          <span className="text-sm font-extrabold text-emerald-700">
                            ₹{formatPrice(plan.pricing.emiMonthly)}/mo
                          </span>
                        </div>
                        <p className="mt-1 text-[9px] leading-4 text-emerald-800/80">
                          First 5 installments: ₹
                          {formatPrice(plan.pricing.emiMonthly)}
                        </p>
                        <p className="text-[9px] leading-4 text-emerald-800/80">
                          Final installment: ₹
                          {formatPrice(
                            plan.pricing.price -
                              plan.pricing.emiMonthly *
                                (plan.pricing.emiMonths - 1),
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Choose Plan */}
                <div className="shrink-0 px-4 pb-3">
                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan)}
                    className={`group/btn flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:shadow-md active:scale-[0.98] ${accent.button}`}
                  >
                    Choose Plan
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover/btn:translate-x-1"
                    />
                  </button>
                </div>

                {/* Feature Header */}
                <div className="mx-4 flex shrink-0 items-center justify-between border-t border-slate-100 py-2.5">
                  <span className="text-[11px] font-extrabold text-slate-700">
                    Included features
                  </span>

                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-bold text-slate-500">
                    {plan.features.length}
                  </span>
                </div>

                {/* Scrollable Features Only */}
                <div className="pricing-feature-scroll mx-3 mb-3 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-lg bg-slate-50/70 px-2.5 py-2">
                  <ul className="space-y-1.5">
                    {plan.features.map((feature, featureIndex) => (
                      <li
                        key={`${plan.name}-${featureIndex}`}
                        className="flex items-start gap-2 rounded-md px-1 py-1 text-[11px] leading-4 text-slate-600 transition-colors hover:bg-white hover:text-slate-900"
                      >
                        <span
                          className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full ${accent.check}`}
                        >
                          <Check size={9} strokeWidth={3} />
                        </span>

                        <span className="min-w-0 break-words">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom note */}
                <div className="shrink-0 border-t border-slate-100 bg-white px-3 py-2 text-center">
                  <p className="text-[9px] font-semibold text-slate-400">
                    {plan.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Free demo banner */}
        {!isPricingPage && (
          <div className="mt-7 overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-green-50 p-4 sm:p-5">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Gift size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
                    Not ready to purchase?
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Explore your online store with 30 days of free demo access.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleFreeDemo}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-emerald-700 sm:w-auto"
              >
                Activate Free Demo
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* Compare plans */}
        <div className="mt-7 flex flex-col items-center justify-center gap-2 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Still deciding which plan is right for you?
          </p>

          <button
            type="button"
            onClick={() => setCompareModal(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-violet-700 shadow-sm transition hover:border-violet-300 hover:bg-violet-50"
          >
            <Info size={15} />
            Compare all plans
          </button>
        </div>
      </div>

      {/* Compare modal */}

      {/* Premium Responsive Compare Modal */}
      <Dialog
        open={compareModal}
        onClose={() => setCompareModal(false)}
        className="relative z-50"
      >
        {/* Backdrop */}
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity" />

        {/* Modal wrapper */}
        <div className="fixed inset-0 flex items-center justify-center p-2 sm:p-4">
          <Dialog.Panel className="flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl">
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <Info size={18} />
                </div>

                <div className="min-w-0">
                  <Dialog.Title className="truncate text-sm font-extrabold text-slate-900 sm:text-base">
                    Compare Pricing Plans
                  </Dialog.Title>
                  <p className="mt-0.5 text-[10px] text-slate-500 sm:text-xs">
                    Find the right features for your business.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCompareModal(false)}
                aria-label="Close comparison"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
              >
                <X size={16} />
              </button>
            </div>

            {/* Table info */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-4 py-2 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-semibold text-slate-600 sm:text-xs">
                  Feature comparison
                </span>
              </div>

              <div className="flex items-center gap-3 text-[9px] font-medium text-slate-500 sm:text-[10px]">
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-emerald-600" />
                  Included
                </span>
                <span className="flex items-center gap-1">
                  <X size={11} className="text-slate-300" />
                  Not included
                </span>
              </div>
            </div>

            {/* Scrollable comparison */}
            <div className="min-h-0 flex-1 overflow-auto overscroll-contain">
              <table className="w-full min-w-[650px] border-collapse text-[11px] sm:text-xs">
                {/* Sticky plan header */}
                <thead className="sticky top-0 z-20">
                  <tr className="bg-white shadow-sm">
                    <th className="sticky left-0 z-30 w-[30%] min-w-[175px] border-b border-r border-slate-200 bg-slate-50 px-3 py-3 text-left sm:px-5">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                        Features
                      </span>
                    </th>

                    {BASE_PLANS.map((plan) => {
                      const isPopular = plan.name === "Business Plan";

                      return (
                        <th
                          key={plan.name}
                          className={`min-w-[115px] border-b border-slate-200 px-2 py-3 text-center sm:px-3 ${
                            isPopular
                              ? "bg-emerald-50 text-emerald-800"
                              : "bg-white text-slate-700"
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            <span className="font-extrabold leading-tight">
                              {plan.name}
                            </span>

                            {isPopular ? (
                              <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[8px] font-extrabold text-white">
                                POPULAR
                              </span>
                            ) : (
                              <span className="h-[17px]" />
                            )}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>

                <tbody>
                  {COMPARISON_FEATURES.map((group) => (
                    <>
                      {/* Category heading */}
                      <tr key={`${group.label}-heading`}>
                        <td
                          colSpan={5}
                          className="border-y border-slate-100 bg-slate-100/80 px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-700 sm:px-5"
                        >
                          {group.label}
                        </td>
                      </tr>

                      {/* Feature rows */}
                      {group.features.map((feature) => (
                        <tr
                          key={`${group.label}-${feature}`}
                          className="group border-b border-slate-100 transition-colors hover:bg-violet-50/40"
                        >
                          <td className="sticky left-0 z-10 border-r border-slate-100 bg-white px-3 py-2.5 text-left font-medium text-slate-600 group-hover:bg-violet-50/40 sm:px-5">
                            {feature}
                          </td>

                          {BASE_PLANS.map((plan) => {
                            const included = getFeatureValue(plan, feature);
                            const isPopular = plan.name === "Business Plan";

                            return (
                              <td
                                key={plan.name}
                                className={`px-2 py-2.5 text-center ${
                                  isPopular ? "bg-emerald-50/50" : ""
                                }`}
                              >
                                <span
                                  className={`mx-auto flex h-5 w-5 items-center justify-center rounded-full ${
                                    included
                                      ? "bg-emerald-50 text-emerald-600"
                                      : "bg-slate-50 text-slate-300"
                                  }`}
                                >
                                  {included ? (
                                    <Check size={12} strokeWidth={3} />
                                  ) : (
                                    <X size={11} />
                                  )}
                                </span>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-100 bg-white px-4 py-3 sm:px-5">
              <p className="hidden text-[10px] text-slate-400 sm:block">
                Choose a plan based on your business requirements.
              </p>

              <button
                type="button"
                onClick={() => setCompareModal(false)}
                className="ml-auto inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-slate-700 active:scale-95"
              >
                Done
                <Check size={14} />
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </section>
  );
}
