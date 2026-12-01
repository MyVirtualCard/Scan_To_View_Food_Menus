import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  CreditCard,
  LockKeyhole,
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
  if (!value) return "Not scheduled";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not scheduled";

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

export default function InstallmentPaymentView({
  subscription,
  onPayInstallment,
  loading = false,
}) {
  const [submitting, setSubmitting] = useState(false);

  const installments = useMemo(
    () =>
      [...(subscription?.installments || [])].sort(
        (a, b) => Number(a.number) - Number(b.number),
      ),
    [subscription],
  );

  const paidInstallments = installments.filter(isPaid);
  const nextInstallment = installments.find((item) => !isPaid(item));

  const totalAmount =
    Number(subscription?.totalAmount) ||
    installments.reduce((sum, item) => sum + Number(item.totalAmount || 0), 0);

  const paidAmount =
    Number(subscription?.paidAmount) ||
    paidInstallments.reduce(
      (sum, item) => sum + Number(item.totalAmount || 0),
      0,
    );

  const balanceAmount = Math.max(0, totalAmount - paidAmount);

  const progress = installments.length
    ? (paidInstallments.length / installments.length) * 100
    : 0;

  const overdue =
    nextInstallment?.dueDate &&
    new Date() >
      new Date(
        new Date(nextInstallment.dueDate).getTime() + 3 * 24 * 60 * 60 * 1000,
      );

  const handlePayment = async () => {
    if (!nextInstallment || !onPayInstallment || submitting) return;

    try {
      setSubmitting(true);

      await onPayInstallment({
        subscriptionId: subscription._id,
        installmentNumber: nextInstallment.number,
        installment: nextInstallment,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!subscription) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
        <p className="font-bold text-slate-800">
          Subscription information unavailable
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Refresh the page and try again.
        </p>
      </div>
    );
  }

  const allPaid = installments.length > 0 && !nextInstallment;

  return (
    <section className="mx-auto w-full max-w-6xl space-y-5">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-emerald-50/50 to-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
              <Wallet size={13} />
              Installment subscription
            </div>

            <h2 className="mt-3 text-xl font-black text-slate-900 sm:text-2xl">
              {subscription.planName || "Your subscription"}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Continue your existing annual subscription.
            </p>
          </div>

          <span
            className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${
              overdue
                ? "bg-orange-100 text-orange-700"
                : allPaid
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
            }`}
          >
            {allPaid
              ? "Fully paid"
              : overdue
                ? "Payment overdue"
                : "In progress"}
          </span>
        </div>

        {/* Payment progress */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-600">
              Payment progress
            </span>
            <span className="text-xs font-extrabold text-emerald-700">
              {paidInstallments.length}/{installments.length} paid
            </span>
          </div>

          <div className="h-2.5 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-white p-3">
            <p className="text-[10px] font-bold uppercase text-slate-400">
              Annual amount
            </p>
            <p className="mt-1 text-lg font-black text-slate-900">
              {currency(totalAmount)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-3">
            <p className="text-[10px] font-bold uppercase text-slate-400">
              Amount paid
            </p>
            <p className="mt-1 text-lg font-black text-emerald-700">
              {currency(paidAmount)}
            </p>
          </div>

          <div className="col-span-2 rounded-xl border border-slate-100 bg-white p-3 lg:col-span-1">
            <p className="text-[10px] font-bold uppercase text-slate-400">
              Balance remaining
            </p>
            <p className="mt-1 text-lg font-black text-orange-600">
              {currency(balanceAmount)}
            </p>
          </div>
        </div>
      </div>

      {/* Next payment */}
      {nextInstallment && (
        <div
          className={`overflow-hidden rounded-2xl border bg-white shadow-sm ${
            overdue ? "border-orange-200" : "border-emerald-200"
          }`}
        >
          <div
            className={`p-4 sm:p-6 ${
              overdue
                ? "bg-gradient-to-r from-orange-50 to-white"
                : "bg-gradient-to-r from-emerald-50 to-white"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-500">
                  {overdue ? "Outstanding installment" : "Next installment"}
                </p>
                <h3 className="mt-1 text-3xl font-black text-slate-900">
                  {currency(nextInstallment.totalAmount)}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Installment {nextInstallment.number} of {installments.length}
                </p>
              </div>

              <div className="rounded-xl bg-white p-3 shadow-sm">
                <CreditCard
                  size={25}
                  className={overdue ? "text-orange-600" : "text-emerald-600"}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white/80 p-3">
                <p className="text-[10px] font-bold text-slate-400">Due date</p>
                <p className="mt-1 text-xs font-extrabold text-slate-800">
                  {formatDate(nextInstallment.dueDate)}
                </p>
              </div>

              <div className="rounded-lg bg-white/80 p-3">
                <p className="text-[10px] font-bold text-slate-400">
                  Access period
                </p>
                <p className="mt-1 text-xs font-extrabold text-slate-800">
                  {formatDate(nextInstallment.accessStartDate)} –{" "}
                  {formatDate(nextInstallment.accessEndDate)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePayment}
              disabled={loading || submitting || !onPayInstallment || allPaid}
              className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading || submitting ? (
                "Preparing payment..."
              ) : (
                <>
                  <LockKeyhole size={16} />
                  Pay installment {nextInstallment.number}
                  <ArrowRight size={16} />
                </>
              )}
            </button>

            <p className="mt-3 text-center text-[10px] text-slate-500">
              Secure payment · Existing subscription · INR
            </p>
          </div>
        </div>
      )}

      {allPaid && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
          <CheckCircle2 className="mx-auto text-emerald-600" size={32} />
          <h3 className="mt-2 font-extrabold text-emerald-900">
            All installments completed!
          </h3>
          <p className="mt-1 text-sm text-emerald-700">
            Your annual subscription has been fully paid.
          </p>
        </div>
      )}

      {/* Installment schedule */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-slate-900">
              Installment schedule
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Your six scheduled payments
            </p>
          </div>
          <CalendarDays className="text-slate-400" size={20} />
        </div>

        <div className="space-y-3">
          {installments.map((item) => {
            const paid = isPaid(item);
            const current = item.number === nextInstallment?.number;

            return (
              <div
                key={item._id || item.number}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 ${
                  current
                    ? "border-emerald-200 bg-emerald-50/60"
                    : "border-slate-100 bg-white"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      paid
                        ? "bg-emerald-100 text-emerald-700"
                        : current
                          ? "bg-amber-100 text-amber-700"
                          : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {paid ? (
                      <Check size={17} />
                    ) : (
                      <span className="text-xs font-black">{item.number}</span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-800">
                      Installment {item.number}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      Due {formatDate(item.dueDate)}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm font-extrabold text-slate-900">
                    {currency(item.totalAmount)}
                  </p>
                  <span
                    className={`mt-1 inline-flex rounded-full px-2 py-1 text-[9px] font-bold ${
                      paid
                        ? "bg-emerald-100 text-emerald-700"
                        : String(item.status).toLowerCase() === "overdue"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {paid ? "Paid" : item.status || "Pending"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Security note */}
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <ShieldCheck className="mt-0.5 shrink-0 text-emerald-600" size={19} />
        <div>
          <p className="text-xs font-extrabold text-slate-800">
            Secure subscription payments
          </p>
          <p className="mt-1 text-[11px] leading-5 text-slate-500">
            Each payment is recorded against this subscription. A successful
            payment updates your installment history and applicable access
            period.
          </p>
        </div>
      </div>
    </section>
  );
}
