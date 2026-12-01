import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  Crown,
  FileText,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import {
  useCurrentSubscription,
  formatCurrency,
  formatDate,
  statusClasses,
} from "../../../../hooks/useCurrentSubscription";

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-bold capitalize ${statusClasses(status)}`}
  >
    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />
    {String(status || "Unknown").replaceAll("_", " ")}
  </span>
);

const InfoCard = ({ icon: Icon, label, value, color = "violet" }) => {
  const colors = {
    violet: "bg-violet-50 text-violet-700",
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    blue: "bg-blue-50 text-blue-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colors[color]}`}
        >
          <Icon size={20} />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p className="mt-1 break-words text-base font-extrabold text-slate-900">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
};

const SubscriptionDetails = () => {
  const navigate = useNavigate();
  const { subscription, loading, error } = useCurrentSubscription();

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
        <Crown size={40} className="mx-auto text-violet-500" />
        <h2 className="mt-4 text-xl font-black text-slate-900">
          No subscription found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          {error || "Choose a subscription plan to get started."}
        </p>
        <button
          onClick={() => navigate("/client/My-Shop")}
          className="mt-5 rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white hover:bg-violet-800"
        >
          Explore plans
        </button>
      </div>
    );
  }

  const total = Number(subscription.amount || 0);
  const paid = Number(subscription.paidAmount || 0);
  const balance = Number(
    subscription.balanceAmount ?? Math.max(0, total - paid),
  );
  const progress = total > 0 ? Math.min(100, (paid / total) * 100) : 0;

  return (
    <div className="mx-auto w-full max-w-[1250px] space-y-6 pb-10">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950 p-6 text-white sm:p-8">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-violet-200">
              <Crown size={13} />
              My subscription
            </span>

            <h1 className="mt-4 text-2xl font-black sm:text-3xl">
              Subscription Details
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
              View your current plan, payment status, access period and billing
              information.
            </p>
          </div>

          <StatusBadge status={subscription.status} />
        </div>

        <div className="relative mt-7 rounded-2xl border border-white/10 bg-white/[0.07] p-5">
          <p className="text-xs font-semibold text-violet-200">CURRENT PLAN</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-3xl font-black">
              {subscription.planName || "Subscription"}
            </h2>
            <p className="text-xl font-extrabold">{formatCurrency(total)}</p>
          </div>
          <p className="mt-2 text-xs text-slate-300">
            {subscription.billingCycle || "yearly"} billing ·{" "}
            {subscription.duration || "—"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <InfoCard
          icon={CreditCard}
          label="Total plan amount"
          value={formatCurrency(total)}
          color="violet"
        />
        <InfoCard
          icon={Wallet}
          label="Amount paid"
          value={formatCurrency(paid)}
          color="emerald"
        />
        <InfoCard
          icon={FileText}
          label="Outstanding balance"
          value={formatCurrency(balance)}
          color="amber"
        />
        <InfoCard
          icon={CheckCircle2}
          label="Payment progress"
          value={`${Math.round(progress)}%`}
          color="blue"
        />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-extrabold text-slate-900">Payment progress</h2>
            <p className="mt-1 text-xs text-slate-500">
              Your subscription payment completion
            </p>
          </div>
          <span className="text-lg font-black text-emerald-700">
            {Math.round(progress)}%
          </span>
        </div>

        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-400 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-extrabold text-slate-900">
          Subscription information
        </h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {[
            ["Purchase type", subscription.purchaseType || "base"],
            ["Payment mode", subscription.paymentMode || "full"],
            ["Payment method", subscription.paymentMethod || "—"],
            ["Start date", formatDate(subscription.startDate)],
            [
              "Contract end date",
              formatDate(subscription.contractEndDate || subscription.endDate),
            ],
            [
              "Access until",
              formatDate(subscription.accessEndDate || subscription.endDate),
            ],
            ["Next due date", formatDate(subscription.nextDueDate)],
            ["Last payment", formatDate(subscription.lastPaymentDate)],
            ["Invoice number", subscription.invoiceNumber || "—"],
          ].map(([label, value]) => (
            <div key={label} className="min-w-0 border-b border-slate-100 pb-3">
              <p className="text-xs font-medium text-slate-500">{label}</p>
              <p className="mt-1 break-words text-sm font-bold capitalize text-slate-800">
                {value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={() => navigate("/client/subscription-installments")}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-800"
        >
          <CreditCard size={17} />
          View installments
          <ArrowRight size={16} />
        </button>

        <button
          onClick={() => navigate("/client/subscription-renewal")}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
        >
          <RefreshCw size={17} />
          Renew subscription
        </button>
      </div>
    </div>
  );
};

export default SubscriptionDetails;
