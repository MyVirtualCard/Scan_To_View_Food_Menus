import React, { useMemo } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  Wallet,
  AlertTriangle,
  ReceiptText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const dateFormat = (value) => {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};

const statusStyles = {
  active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  suspended: "bg-red-50 text-red-700 border-red-200",
  expired: "bg-slate-100 text-slate-600 border-slate-200",
  failed: "bg-red-50 text-red-700 border-red-200",
  cancelled: "bg-slate-100 text-slate-600 border-slate-200",
};

const formatStatus = (value) =>
  String(value || "unknown")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

const InfoItem = ({ label, value, icon: Icon }) => (
  <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
      {Icon && <Icon size={14} />}
      {label}
    </div>
    <p className="mt-2 break-words text-sm font-bold text-slate-900">{value}</p>
  </div>
);

const SubscriptionTracker = ({ subscription, onRenew, onManage }) => {
  let navigate = useNavigate();
  const data = subscription || {};

  const installments = useMemo(
    () =>
      [...(data.installments || [])].sort(
        (a, b) => Number(a.number) - Number(b.number),
      ),
    [data.installments],
  );

  const payments = useMemo(
    () =>
      [...(data.payments || [])].sort(
        (a, b) => new Date(b.paidAt || 0) - new Date(a.paidAt || 0),
      ),
    [data.payments],
  );

  //   const paidInstallments = installments.filter(
  //     (item) => item.status === "paid",
  //   );

  //   const nextInstallment = installments.find((item) => item.status !== "paid");
  // const isPaid = (item) =>
  //   ["paid", "success", "captured"].includes(
  //     String(item?.status || "").toLowerCase(),
  //   );

  const isPaid = (item) =>
    ["paid", "success", "captured"].includes(
      String(item?.status || "").toLowerCase(),
    );

  const paidInstallments = installments.filter(isPaid);

  const nextInstallment = installments.find((item) => !isPaid(item));

  const paidAmount = Number(data.paidAmount) || 0;

  // Your subscription schema should use totalAmount.
  const totalAmount = Number(data.totalAmount ?? data.amount) || 0;

  const balanceAmount =
    data.balanceAmount !== undefined
      ? Math.max(0, Number(data.balanceAmount) || 0)
      : Math.max(0, totalAmount - paidAmount);

  const progress =
    totalAmount > 0
      ? Math.min(100, (paidAmount / totalAmount) * 100)
      : installments.length
        ? (paidInstallments.length / installments.length) * 100
        : 0;

  const status = String(data.status || "pending").toLowerCase();

  const isInstallment = data.paymentMode === "installment";

  const purchaseType =
    data.purchaseType === "renewal" ? "Renewal" : "Base purchase";

  const nextDueDate = nextInstallment?.dueDate || data.nextDueDate;

  const accessEndDate = data.accessEndDate || data.endDate;

  const contractEndDate = data.contractEndDate;

  const isOverdue = installments.some(
    (item) => String(item.status).toLowerCase() === "overdue",
  );

  const hasOutstandingBalance =
    balanceAmount > 0 && data.paymentStatus !== "cancelled";

  const showPaymentAction =
    isInstallment &&
    hasOutstandingBalance &&
    !["cancelled", "failed"].includes(status) &&
    Boolean(nextInstallment);

  const dueDate = nextInstallment?.dueDate
    ? new Date(nextInstallment.dueDate)
    : null;

  const isPaymentLocked =
    !dueDate || Number.isNaN(dueDate.getTime()) || new Date() < dueDate;
  // Allow advance payment of the next unpaid installment.
  const canPayNextInstallment = Boolean(
    nextInstallment && hasOutstandingBalance,
  );
  return (
    <div className="space-y-4">
      {/* Main subscription card */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 p-5 text-white sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                  Subscription overview
                </span>

                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/80">
                  {purchaseType}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                {data.planName || "No plan selected"}
              </h2>

              <p className="mt-1 text-sm text-slate-300">
                {data.billingCycle === "yearly"
                  ? "Annual subscription · 12-month contract"
                  : data.billingCycle || "Subscription plan"}
                {isInstallment
                  ? " · 6 monthly installments"
                  : " · Full payment"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold ${
                  statusStyles[status] ||
                  "border-slate-200 bg-slate-100 text-slate-700"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {formatStatus(status)}
              </span>

              {isOverdue && (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-500/15 px-3 py-1.5 text-xs font-bold text-red-200">
                  <AlertTriangle size={13} />
                  Payment overdue
                </span>
              )}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3">
              <p className="text-xs text-slate-300">Total contract</p>
              <p className="mt-1 text-lg font-extrabold">
                {currency(totalAmount)}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3">
              <p className="text-xs text-slate-300">Amount paid</p>
              <p className="mt-1 text-lg font-extrabold text-emerald-300">
                {currency(paidAmount)}
              </p>
            </div>

            <div className="col-span-2 rounded-xl border border-white/10 bg-white/[0.06] p-3 sm:col-span-1">
              <p className="text-xs text-slate-300">Outstanding balance</p>
              <p className="mt-1 text-lg font-extrabold text-amber-300">
                {currency(balanceAmount)}
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {/* Payment progress */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                Payment progress
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {isInstallment
                  ? `${paidInstallments.length} of ${installments.length || 6} installments completed`
                  : data.paymentStatus === "paid"
                    ? "Full payment completed"
                    : formatStatus(data.paymentStatus)}
              </p>
            </div>

            <span className="text-lg font-black text-emerald-700">
              {Math.round(progress)}%
            </span>
          </div>

          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-400 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Dates */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <InfoItem
              label="Subscription started"
              value={dateFormat(data.startDate)}
              icon={CalendarDays}
            />

            <InfoItem
              label="Paid access until"
              value={dateFormat(accessEndDate)}
              icon={ShieldCheck}
            />

            <InfoItem
              label="Contract ends"
              value={dateFormat(contractEndDate)}
              icon={Clock3}
            />

            <InfoItem
              label="Next installment due"
              value={isInstallment ? dateFormat(nextDueDate) : "Not applicable"}
              icon={CreditCard}
            />
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            {/* {showPaymentAction && nextInstallment && (
              <div>
                <button
                  type="button"
                  disabled={isPaymentLocked}
                  onClick={() => {
                    if (isPaymentLocked) return;

                    navigate("/client/subscription-payment", {
                      state: {
                        checkoutType: "installment",
                        subscriptionId: data._id,
                        installmentNumber: Number(nextInstallment.number),
                      },
                    });
                  }}
                  className={`inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-bold transition-all duration-300 ${
                    isPaymentLocked
                      ? "cursor-not-allowed bg-slate-200 text-slate-400 blur-[1px] opacity-70"
                      : "bg-emerald-700 text-white hover:bg-emerald-800"
                  }`}
                >
                  <Wallet size={16} />
                  {isPaymentLocked
                    ? `Available ${dateFormat(nextInstallment.dueDate)}`
                    : `Pay Installment ${nextInstallment.number}`}
                </button>

                {isPaymentLocked && (
                  <p className="mt-2 text-xs text-slate-500">
                    <CalendarDays size={13} className="mr-1 inline" />
                    Payment unlocks on {dateFormat(nextInstallment.dueDate)}.
                  </p>
                )}
              </div>
            )} */}
            {showPaymentAction && nextInstallment && (
              <div>
                <button
                  type="button"
                  disabled={!canPayNextInstallment}
                  onClick={() => {
                    if (!canPayNextInstallment) return;

                    navigate("/client/subscription-payment", {
                      state: {
                        checkoutType: "installment",
                        subscriptionId: data._id,
                        installmentNumber: Number(nextInstallment.number),
                      },
                    });
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Wallet size={16} />
                  Pay Installment {nextInstallment.number}
                </button>

                <p className="mt-2 text-xs text-emerald-700">
                  <CheckCircle2 size={13} className="mr-1 inline" />
                  You can pay this installment in advance.
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={onManage}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
            >
              <RefreshCw size={15} />
              Manage plan / renewal
            </button>
          </div>
        </div>
      </section>

      {/* Installment schedule */}
      {isInstallment && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Installment schedule
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Monthly payments · Each successful payment grants two months of
                access
              </p>
            </div>

            <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
              {paidInstallments.length}/6 paid
            </span>
          </div>

          {installments.length === 0 ? (
            <div className="mt-5 rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
              Installment schedule is not available.
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {installments.map((item) => {
                const itemStatus = String(
                  item.status || "pending",
                ).toLowerCase();

                const paid = itemStatus === "paid";
                const overdue = itemStatus === "overdue";

                return (
                  <div
                    key={item.number}
                    className={`rounded-xl border p-3 sm:p-4 ${
                      paid
                        ? "border-emerald-100 bg-emerald-50/40"
                        : overdue
                          ? "border-red-200 bg-red-50/50"
                          : "border-slate-100 bg-slate-50/70"
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                            paid
                              ? "bg-emerald-100 text-emerald-700"
                              : overdue
                                ? "bg-red-100 text-red-700"
                                : "bg-white text-slate-500"
                          }`}
                        >
                          {paid ? (
                            <CheckCircle2 size={19} />
                          ) : overdue ? (
                            <AlertTriangle size={19} />
                          ) : (
                            <CreditCard size={19} />
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-extrabold text-slate-900">
                            Installment {item.number}
                          </p>

                          <p className="mt-0.5 text-xs text-slate-500">
                            Due {dateFormat(item.dueDate)}
                          </p>

                          {paid && (
                            <p className="mt-1 text-[11px] font-medium text-emerald-700">
                              Access: {dateFormat(item.accessStartDate)} –{" "}
                              {dateFormat(item.accessEndDate)}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <div className="sm:text-right">
                          <p className="text-sm font-extrabold text-slate-900">
                            {currency(item.totalAmount)}
                          </p>
                          {paid && (
                            <p className="mt-0.5 text-[11px] text-slate-500">
                              Paid {dateFormat(item.paidAt)}
                            </p>
                          )}
                        </div>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                            paid
                              ? "bg-emerald-100 text-emerald-700"
                              : overdue
                                ? "bg-red-100 text-red-700"
                                : itemStatus === "order_created"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-slate-200 text-slate-600"
                          }`}
                        >
                          {formatStatus(itemStatus)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Payment history */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
            <ReceiptText size={18} />
          </div>

          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Payment history
            </h3>
            <p className="text-xs text-slate-500">
              Verified payments recorded for this subscription
            </p>
          </div>
        </div>

        {payments.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
            No verified payments recorded yet.
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="pb-3 pr-4 font-bold">Payment date</th>
                  <th className="pb-3 pr-4 font-bold">Installment</th>
                  <th className="pb-3 pr-4 font-bold">Payment ID</th>
                  <th className="pb-3 text-right font-bold">Amount</th>
                </tr>
              </thead>

              <tbody>
                {payments.map((payment, index) => (
                  <tr
                    key={payment.paymentId || index}
                    className="border-b border-slate-50 last:border-0"
                  >
                    <td className="py-3 pr-4 text-xs font-medium text-slate-600">
                      {dateFormat(payment.paidAt)}
                    </td>

                    <td className="py-3 pr-4 text-xs font-semibold text-slate-700">
                      {payment.installmentNumber
                        ? `Installment ${payment.installmentNumber}`
                        : "Full payment"}
                    </td>

                    <td className="max-w-[170px] truncate py-3 pr-4 text-xs text-slate-500">
                      {payment.paymentId || "—"}
                    </td>

                    <td className="py-3 text-right text-sm font-extrabold text-slate-900">
                      {currency(payment.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Renewal information */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
            <RefreshCw size={19} />
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-slate-900">
              Renewal management
            </h3>

            <p className="mt-1 max-w-xl text-xs leading-5 text-slate-600">
              Your next subscription can be purchased as a renewal. The new
              contract should begin after your existing paid access ends.
            </p>

            {data.renewalOf && (
              <p className="mt-2 break-all text-[11px] text-slate-500">
                Renewed from subscription:{" "}
                {typeof data.renewalOf === "object"
                  ? data.renewalOf._id
                  : data.renewalOf}
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onManage}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-xs font-bold text-white transition hover:bg-emerald-800"
        >
          Manage renewal
          <ExternalLink size={14} />
        </button>
      </section>
    </div>
  );
};

export default SubscriptionTracker;
