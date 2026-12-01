import React from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  ReceiptText,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import {
  useCurrentSubscription,
  formatCurrency,
  formatDate,
  isPaid,
  statusClasses,
} from "../../../../hooks/useCurrentSubscription";

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[10px] font-bold capitalize ${statusClasses(status)}`}
  >
    <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
    {String(status || "Pending").replaceAll("_", " ")}
  </span>
);

const SubscriptionInstallments = () => {
  const navigate = useNavigate();

  const { subscription, loading, error, refreshSubscription } =
    useCurrentSubscription();

  if (loading) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />
      </div>
    );
  }

  if (!subscription) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 text-center">
        <CreditCard size={40} className="mx-auto text-violet-500" />
        <h2 className="mt-4 text-xl font-black text-slate-900">
          No installment details
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          {error || "No subscription information is available."}
        </p>
        <button
          onClick={() => navigate("/client/subscription-details")}
          className="mt-5 rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white"
        >
          View subscription
        </button>
      </div>
    );
  }

  const installments = [...(subscription.installments || [])].sort(
    (a, b) => Number(a.number) - Number(b.number),
  );

  const payments = [...(subscription.payments || [])].sort(
    (a, b) => new Date(b.paidAt || 0) - new Date(a.paidAt || 0),
  );

  const paidInstallments = installments.filter(isPaid);
  const nextInstallment = installments.find((item) => !isPaid(item));

  const canPayNextInstallment =
    subscription.paymentMode === "installment" &&
    Boolean(nextInstallment) &&
    ["pending", "overdue", "failed"].includes(
      String(nextInstallment?.status || "pending").toLowerCase(),
    );

  const total = Number(subscription.amount || 0);
  const paid = Number(subscription.paidAmount || 0);
  const balance = Number(
    subscription.balanceAmount ?? Math.max(0, total - paid),
  );

  const handlePayment = () => {
    if (!canPayNextInstallment || !nextInstallment) return;

    navigate("/client/subscription-payment", {
      state: {
        checkoutType: "installment",
        subscriptionId: subscription._id,
        installmentNumber: Number(nextInstallment.number),
      },
    });
  };

  return (
    <div className="mx-auto w-full max-w-[1250px] space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950 p-6 text-white sm:p-8">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative">
          <button
            onClick={() => navigate("/client/subscription-details")}
            className="mb-5 inline-flex items-center gap-2 text-xs font-bold text-violet-200 transition hover:text-white"
          >
            <ArrowLeft size={15} />
            Subscription details
          </button>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-violet-200">
                <CreditCard size={13} />
                Payment management
              </span>

              <h1 className="mt-4 text-2xl font-black sm:text-3xl">
                Installment Payments
              </h1>

              <p className="mt-2 text-sm text-slate-300">
                {subscription.planName} · Six monthly installments
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 sm:min-w-[190px]">
              <p className="text-xs text-slate-300">Total plan amount</p>
              <p className="mt-1 text-2xl font-black">
                {formatCurrency(total)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 size={19} />
            <p className="text-xs font-bold">Paid installments</p>
          </div>
          <p className="mt-3 text-2xl font-black text-slate-900">
            {paidInstallments.length}/{installments.length || 6}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-violet-700">
            <Wallet size={19} />
            <p className="text-xs font-bold">Total paid</p>
          </div>
          <p className="mt-3 text-2xl font-black text-slate-900">
            {formatCurrency(paid)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-amber-700">
            <ReceiptText size={19} />
            <p className="text-xs font-bold">Remaining balance</p>
          </div>
          <p className="mt-3 text-2xl font-black text-slate-900">
            {formatCurrency(balance)}
          </p>
        </div>
      </div>

      {subscription.paymentMode !== "installment" && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
          This subscription uses full payment. Installment payments are not
          enabled.
        </div>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div>
            <h2 className="font-extrabold text-slate-900">Payment schedule</h2>
            <p className="mt-1 text-xs text-slate-500">
              Pay the next installment whenever you are ready.
            </p>
          </div>

          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
            {paidInstallments.length} Completed
          </span>
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          {installments.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">
              No installment schedule is available.
            </p>
          ) : (
            installments.map((item) => {
              const paidItem = isPaid(item);
              const isNext =
                !paidItem &&
                Number(item.number) === Number(nextInstallment?.number);

              const canPay = isNext && canPayNextInstallment;

              return (
                <div
                  key={item.number}
                  className={`flex flex-col justify-between gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center ${
                    paidItem
                      ? "border-emerald-200 bg-emerald-50/40"
                      : isNext
                        ? "border-amber-200 bg-amber-50/40"
                        : "border-slate-200 bg-slate-50/60"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        paidItem
                          ? "bg-emerald-100 text-emerald-700"
                          : isNext
                            ? "bg-amber-100 text-amber-700"
                            : "bg-white text-slate-500"
                      }`}
                    >
                      {paidItem ? (
                        <CheckCircle2 size={21} />
                      ) : isNext ? (
                        <AlertCircle size={21} />
                      ) : (
                        <CalendarDays size={20} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-extrabold text-slate-900">
                          Installment {item.number}
                        </h3>

                        {isNext && (
                          <span className="rounded-full bg-amber-100 px-2 py-1 text-[9px] font-extrabold text-amber-800">
                            NEXT PAYMENT
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-xs text-slate-500">
                        Due date: {formatDate(item.dueDate)}
                      </p>

                      {paidItem && (
                        <p className="mt-1 text-[11px] font-medium text-emerald-700">
                          Paid on {formatDate(item.paidAt)}
                        </p>
                      )}

                      {canPay && (
                        <p className="mt-1 text-[11px] text-amber-700">
                          Advance payment is available.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                    <div className="sm:text-right">
                      <p className="text-base font-black text-slate-900">
                        {formatCurrency(item.totalAmount)}
                      </p>
                      <div className="mt-1">
                        <StatusBadge status={item.status} />
                      </div>
                    </div>

                    {canPay && (
                      <button
                        onClick={handlePayment}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
                      >
                        <CreditCard size={15} />
                        Pay in Advance
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {nextInstallment && (
          <div className="border-t border-slate-100 bg-slate-50 p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-extrabold text-slate-900">
                  {canPayNextInstallment
                    ? `Installment ${nextInstallment.number} is ready for payment`
                    : `Installment ${nextInstallment.number} is not currently payable`}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatCurrency(nextInstallment.totalAmount)} · Due{" "}
                  {formatDate(nextInstallment.dueDate)}
                </p>
              </div>

              {canPayNextInstallment && (
                <button
                  onClick={handlePayment}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white hover:bg-violet-800"
                >
                  Pay next installment
                  <CreditCard size={16} />
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-extrabold text-slate-900">Payment history</h2>
          <p className="mt-1 text-xs text-slate-500">
            Verified subscription transactions
          </p>
        </div>

        {payments.length === 0 ? (
          <div className="p-8 text-center">
            <ReceiptText size={30} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-semibold text-slate-600">
              No payment history available
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3">Payment date</th>
                  <th className="px-5 py-3">Installment</th>
                  <th className="px-5 py-3">Payment ID</th>
                  <th className="px-5 py-3 text-right">Amount</th>
                </tr>
              </thead>

              <tbody>
                {payments.map((payment, index) => (
                  <tr
                    key={payment.paymentId || index}
                    className="border-t border-slate-100 text-xs"
                  >
                    <td className="px-5 py-4 font-medium text-slate-600">
                      {formatDate(payment.paidAt)}
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-700">
                      {payment.installmentNumber
                        ? `Installment ${payment.installmentNumber}`
                        : "Full payment"}
                    </td>

                    <td className="max-w-[200px] truncate px-5 py-4 text-slate-500">
                      {payment.paymentId || "—"}
                    </td>

                    <td className="px-5 py-4 text-right font-extrabold text-slate-900">
                      {formatCurrency(payment.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-4">
        <ShieldCheck size={20} className="mt-0.5 shrink-0 text-blue-700" />
        <p className="text-xs leading-5 text-blue-800">
          Only the next unpaid installment can be paid. Successful payment
          verification is required before the next installment becomes
          available. Original due dates remain unchanged when you pay early.
        </p>
      </div>
    </div>
  );
};

export default SubscriptionInstallments;
