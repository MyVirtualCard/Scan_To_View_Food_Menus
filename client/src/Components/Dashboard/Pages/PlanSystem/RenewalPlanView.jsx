import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Crown,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from "lucide-react";

const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value || 0));

const formatDate = (value) => {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function RenewalPlanView({
  subscription,
  annualBasePrice,
  onRenew,
  loading = false,
}) {
  const [paymentMode, setPaymentMode] = useState("full");
  const [submitting, setSubmitting] = useState(false);

  const basePrice = Number(annualBasePrice || 0);
  const gstRate = 0.18;

  const pricing = useMemo(() => {
    const totalGST = Math.round(basePrice * gstRate * 100) / 100;
    const totalAmount = Math.round((basePrice + totalGST) * 100) / 100;

    const firstBase = Math.ceil(basePrice / 6);
    const baseInstallments = Array.from({ length: 6 }, (_, index) =>
      index === 5
        ? Math.round((basePrice - firstBase * 5) * 100) / 100
        : firstBase,
    );

    const gstInstallments = baseInstallments.map((amount, index) =>
      index === 5 ? 0 : Math.round(amount * gstRate * 100) / 100,
    );

    gstInstallments[5] =
      Math.round(
        (totalGST -
          gstInstallments.slice(0, 5).reduce((sum, value) => sum + value, 0)) *
          100,
      ) / 100;

    const installments = baseInstallments.map((amount, index) => ({
      number: index + 1,
      baseAmount: amount,
      gstAmount: gstInstallments[index],
      totalAmount: Math.round((amount + gstInstallments[index]) * 100) / 100,
    }));

    return {
      totalGST,
      totalAmount,
      installments,
      firstInstallment: installments[0],
      lastInstallment: installments[5],
    };
  }, [basePrice]);

  const previousEndDate =
    subscription?.contractEndDate ||
    subscription?.accessEndDate ||
    subscription?.endDate;

  const handleRenew = async () => {
    if (!onRenew || submitting || basePrice <= 0) return;

    const payload = {
      purchaseType: "renewal",
      renewalOf: subscription?._id,
      planName: subscription?.planName,
      billingCycle: "yearly",
      paymentMode: paymentMode === "installment" ? "installment" : "full",
      currency: "INR",
      basePrice,
      gstAmount: pricing.totalGST,
      totalAmount: pricing.totalAmount,
      installmentCount: paymentMode === "installment" ? 6 : 1,
      installments: paymentMode === "installment" ? pricing.installments : [],
      pricingVersion: 2,
    };

    try {
      setSubmitting(true);
      await onRenew(payload);
    } finally {
      setSubmitting(false);
    }
  };

  if (!subscription || basePrice <= 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
        <p className="font-bold text-slate-800">
          Renewal pricing is unavailable
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Check the current subscription and annual plan price.
        </p>
      </div>
    );
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-5">
      {/* Renewal heading */}
      <div className="relative overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-white via-violet-50 to-emerald-50 p-5 shadow-sm sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-200/40 blur-3xl" />

        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-violet-700">
              <RefreshCw size={13} />
              Annual renewal
            </span>

            <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              Continue growing your business
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
              Renew your existing plan and continue using your store, products
              and business features.
            </p>
          </div>

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-violet-700 shadow-sm">
            <Crown size={27} />
          </div>
        </div>
      </div>

      {/* Current plan details */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Current subscription
            </p>
            <h3 className="mt-1 text-xl font-black text-slate-900">
              {subscription.planName}
            </h3>
          </div>

          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
            Renewal available
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="flex items-center gap-2 text-slate-400">
              <CalendarDays size={15} />
              <span className="text-[10px] font-bold uppercase">
                Current contract end
              </span>
            </div>
            <p className="mt-2 text-sm font-extrabold text-slate-800">
              {formatDate(previousEndDate)}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3">
            <div className="flex items-center gap-2 text-slate-400">
              <RefreshCw size={15} />
              <span className="text-[10px] font-bold uppercase">
                Renewal duration
              </span>
            </div>
            <p className="mt-2 text-sm font-extrabold text-slate-800">
              12 months
            </p>
          </div>
        </div>
      </div>

      {/* Renewal payment selection */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div>
          <h3 className="text-base font-extrabold text-slate-900">
            Choose your renewal payment
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Select full payment or divide your annual plan into six
            installments.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {/* Full payment */}
          <button
            type="button"
            onClick={() => setPaymentMode("full")}
            className={`rounded-xl border p-4 text-left transition ${
              paymentMode === "full"
                ? "border-violet-500 bg-violet-50 ring-2 ring-violet-100"
                : "border-slate-200 bg-white hover:border-violet-200"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wallet size={18} className="text-violet-700" />
                <span className="text-sm font-extrabold text-slate-800">
                  Full payment
                </span>
              </div>

              {paymentMode === "full" && (
                <CheckCircle2 size={19} className="text-violet-600" />
              )}
            </div>

            <p className="mt-4 text-2xl font-black text-slate-900">
              {currency(pricing.totalAmount)}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              One-time annual payment, including GST.
            </p>
          </button>

          {/* Installments */}
          <button
            type="button"
            onClick={() => setPaymentMode("installment")}
            className={`rounded-xl border p-4 text-left transition ${
              paymentMode === "installment"
                ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-100"
                : "border-slate-200 bg-white hover:border-emerald-200"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock3 size={18} className="text-emerald-700" />
                <span className="text-sm font-extrabold text-slate-800">
                  6 installments
                </span>
              </div>

              {paymentMode === "installment" && (
                <CheckCircle2 size={19} className="text-emerald-600" />
              )}
            </div>

            <p className="mt-4 text-2xl font-black text-slate-900">
              {currency(pricing.firstInstallment.totalAmount)}
              <span className="text-xs font-semibold text-slate-400">
                {" "}
                / first payment
              </span>
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              Five regular payments and one adjusted final payment.
            </p>
          </button>
        </div>

        {/* Price breakdown */}
        <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4">
          <h4 className="text-xs font-extrabold text-slate-800">
            Renewal price breakdown
          </h4>

          <div className="mt-3 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Annual plan price</span>
              <span className="font-bold text-slate-800">
                {currency(basePrice)}
              </span>
            </div>

            <div className="flex justify-between text-xs">
              <span className="text-slate-500">GST (18%)</span>
              <span className="font-bold text-slate-800">
                {currency(pricing.totalGST)}
              </span>
            </div>

            <div className="flex justify-between border-t border-slate-200 pt-3">
              <span className="text-sm font-extrabold text-slate-900">
                Total renewal amount
              </span>
              <span className="text-lg font-black text-emerald-700">
                {currency(pricing.totalAmount)}
              </span>
            </div>
          </div>
        </div>

        {/* Installment schedule */}
        {paymentMode === "installment" && (
          <div className="mt-5">
            <h4 className="mb-3 text-xs font-extrabold text-slate-800">
              Six-installment schedule
            </h4>

            <div className="space-y-2">
              {pricing.installments.map((item) => (
                <div
                  key={item.number}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-white px-3 py-3"
                >
                  <div>
                    <p className="text-xs font-extrabold text-slate-800">
                      Installment {item.number}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Base {currency(item.baseAmount)} + GST{" "}
                      {currency(item.gstAmount)}
                    </p>
                  </div>

                  <p className="text-sm font-black text-slate-900">
                    {currency(item.totalAmount)}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-3 text-[10px] leading-5 text-slate-500">
              GST is allocated across installments. The final payment is
              adjusted for rounding so the six payments equal the annual total.
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={handleRenew}
          disabled={loading || submitting || !onRenew}
          className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-violet-100 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading || submitting ? (
            "Preparing renewal..."
          ) : (
            <>
              <RefreshCw size={16} />
              Renew {subscription.planName}
              <ArrowRight size={16} />
            </>
          )}
        </button>

        <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-slate-400">
          <ShieldCheck size={13} />
          Secure payment · Renewal history preserved
        </div>
      </div>
    </section>
  );
}
