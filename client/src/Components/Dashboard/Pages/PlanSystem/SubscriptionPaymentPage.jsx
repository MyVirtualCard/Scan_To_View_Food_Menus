import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
  Wallet,
  AlertCircle,
} from "lucide-react";
import { AppContext } from "../../../../../Context/Global_Context";
const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(Number(value) || 0);

const dateFormat = (value) => {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const isPaid = (item) =>
  ["paid", "success", "captured"].includes(
    String(item?.status || "").toLowerCase(),
  );

const PLAN_PRICES = {
  Welcome: 3999,
  Starter: 5999,
  Business: 9999,
  Premium: 14999,
};

const SummaryRow = ({ label, value, strong = false }) => (
  <div className="flex items-center justify-between gap-4 py-2.5">
    <span className="text-sm text-slate-500">{label}</span>
    <span
      className={`text-sm ${
        strong
          ? "font-extrabold text-slate-950"
          : "font-semibold text-slate-700"
      }`}
    >
      {value}
    </span>
  </div>
);

const SubscriptionPaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { plan } = useContext(AppContext);

  const subscription = plan?.subscription || {};

  const [paymentMode, setPaymentMode] = useState("full");
  const [loading, setLoading] = useState(false);

  const checkoutType = location.state?.checkoutType || "renewal";

  const subscriptionId = location.state?.subscriptionId || subscription?._id;

  const installmentNumber = Number(location.state?.installmentNumber || 0);

  const installments = useMemo(
    () =>
      [...(subscription.installments || [])].sort(
        (a, b) => Number(a.number) - Number(b.number),
      ),
    [subscription.installments],
  );

  const selectedInstallment = installments.find(
    (item) => Number(item.number) === installmentNumber,
  );

  const nextInstallment = installments.find((item) => !isPaid(item));

  const isInstallmentPayment = checkoutType === "installment";

  const basePrice = Number(PLAN_PRICES[subscription.planName]) || 0;

  const gstAmount = Math.round(basePrice * 18) / 100;
  const renewalTotal = basePrice + gstAmount;

  const installmentIsValid =
    Boolean(subscriptionId) &&
    Boolean(selectedInstallment) &&
    !isPaid(selectedInstallment) &&
    Number(nextInstallment?.number) === installmentNumber;

  const handleInstallmentCheckout = () => {
    if (!installmentIsValid) {
      window.alert(
        "This installment is not available for payment. Please refresh your subscription.",
      );
      return;
    }

    navigate("/client/checkout", {
      state: {
        checkoutType: "installment",
        subscriptionId,
        installmentNumber,
      },
    });
  };

  const handleRenewalCheckout = () => {
    if (!subscription?._id || !plan?.canRenew) {
      window.alert("Renewal is not currently available for this subscription.");
      return;
    }

    if (nextInstallment) {
      window.alert(
        "Please complete your pending installments before renewing.",
      );
      return;
    }

    const payload = {
      purchaseType: "renewal",
      renewalOf: subscription._id,
      planName: subscription.planName,
      billingCycle: "yearly",
      paymentMode: paymentMode === "installment" ? "installment" : "full",
      currency: "INR",
      basePrice,
      gstAmount,
      totalAmount: renewalTotal,
      installmentCount: paymentMode === "installment" ? 6 : 1,
      pricingVersion: 2,
    };

    localStorage.setItem("checkoutPlan", JSON.stringify(payload));

    navigate("/client/checkout", {
      state: {
        checkoutType: "renewal",
        renewalOf: subscription._id,
      },
    });
  };

  const handleContinue = () => {
    if (loading) return;

    setLoading(true);

    try {
      if (isInstallmentPayment) {
        handleInstallmentCheckout();
      } else {
        handleRenewalCheckout();
      }
    } finally {
      setLoading(false);
    }
  };

  const paymentAmount = isInstallmentPayment
    ? Number(selectedInstallment?.totalAmount) || 0
    : paymentMode === "installment"
      ? Math.ceil(renewalTotal / 6)
      : renewalTotal;

  if (isInstallmentPayment && !selectedInstallment) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-xl rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm">
          <AlertCircle className="mx-auto text-red-500" size={34} />
          <h1 className="mt-4 text-xl font-extrabold text-slate-900">
            Installment not found
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            The selected installment could not be found. Return to your
            subscription dashboard and try again.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="mt-5 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white"
          >
            Go back
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-900"
        >
          <ArrowLeft size={17} />
          Back to subscription
        </button>

        <div className="grid gap-6 lg:grid-cols-[1fr_370px]">
          {/* Main panel */}
          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-6 text-white sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
                {isInstallmentPayment ? (
                  <CreditCard size={23} />
                ) : (
                  <RefreshCw size={23} />
                )}
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
                Subscription billing
              </p>

              <h1 className="mt-2 text-2xl font-black sm:text-3xl">
                {isInstallmentPayment
                  ? `Pay installment ${installmentNumber}`
                  : "Renew your subscription"}
              </h1>

              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-300">
                {isInstallmentPayment
                  ? "Review your pending installment and continue securely to payment."
                  : "Continue your current plan for another annual subscription period."}
              </p>
            </div>

            <div className="space-y-6 p-5 sm:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Selected plan
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                  {subscription.planName || "Subscription plan"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {subscription.billingCycle === "yearly"
                    ? "Annual plan · 12 months"
                    : subscription.billingCycle || "Subscription"}
                </p>
              </div>

              {isInstallmentPayment ? (
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        Installment {selectedInstallment.number}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Due date: {dateFormat(selectedInstallment.dueDate)}
                      </p>
                    </div>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                      {selectedInstallment.status || "Pending"}
                    </span>
                  </div>

                  <div className="mt-5 border-t border-emerald-100 pt-4">
                    <p className="text-xs font-semibold text-slate-500">
                      Amount to pay
                    </p>
                    <p className="mt-1 text-3xl font-black text-emerald-800">
                      {currency(selectedInstallment.totalAmount)}
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="mb-3 text-sm font-extrabold text-slate-900">
                    Choose your renewal payment method
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMode("full")}
                      className={`rounded-2xl border p-4 text-left transition ${
                        paymentMode === "full"
                          ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-100"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <Wallet className="text-emerald-700" size={20} />
                      <p className="mt-3 text-sm font-extrabold text-slate-900">
                        Full payment
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Pay the full annual amount now
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMode("installment")}
                      className={`rounded-2xl border p-4 text-left transition ${
                        paymentMode === "installment"
                          ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-100"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <CalendarDays className="text-emerald-700" size={20} />
                      <p className="mt-3 text-sm font-extrabold text-slate-900">
                        6 installments
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Pay monthly over six payments
                      </p>
                    </button>
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="text-emerald-700" size={18} />
                  <p className="text-sm font-bold text-slate-800">
                    Secure payment
                  </p>
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Your payment will be processed through the secure checkout
                  flow. Subscription access is updated only after the server
                  verifies the payment.
                </p>
              </div>
            </div>
          </section>

          {/* Payment summary */}
          <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-extrabold text-slate-900">
              Payment summary
            </h2>

            <div className="mt-4 divide-y divide-slate-100">
              <SummaryRow label="Plan" value={subscription.planName || "—"} />

              {isInstallmentPayment ? (
                <>
                  <SummaryRow
                    label="Installment"
                    value={`#${installmentNumber} of 6`}
                  />
                  <SummaryRow
                    label="Due date"
                    value={dateFormat(selectedInstallment?.dueDate)}
                  />
                </>
              ) : (
                <>
                  <SummaryRow label="Billing" value="Annual" />
                  <SummaryRow label="Base price" value={currency(basePrice)} />
                  <SummaryRow label="GST (18%)" value={currency(gstAmount)} />
                  <SummaryRow
                    label="Payment method"
                    value={
                      paymentMode === "installment"
                        ? "6 installments"
                        : "Full payment"
                    }
                  />
                </>
              )}
            </div>

            <div className="mt-4 rounded-2xl bg-slate-950 p-5 text-white">
              <p className="text-xs font-semibold text-slate-400">
                Amount payable now
              </p>
              <p className="mt-2 text-3xl font-black">
                {currency(paymentAmount)}
              </p>
              {!isInstallmentPayment && paymentMode === "installment" && (
                <p className="mt-2 text-xs text-slate-400">
                  Indicative first installment. The server calculates the exact
                  installment schedule.
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={
                loading ||
                (isInstallmentPayment && !installmentIsValid) ||
                (!isInstallmentPayment && (!plan?.canRenew || !basePrice))
              }
              onClick={handleContinue}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {isInstallmentPayment
                ? "Continue to payment"
                : "Continue to renewal"}
              <ArrowRight size={17} />
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-400">
              <LockKeyhole size={12} />
              Secure checkout · Payment verification required
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default SubscriptionPaymentPage;
