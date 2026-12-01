import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Crown,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";

import {
  useCurrentSubscription,
  formatCurrency,
  formatDate,
  statusClasses,
} from "../../../../hooks/useCurrentSubscription";

const SubscriptionRenewal = () => {
  const navigate = useNavigate();
  const { subscription, loading, error } = useCurrentSubscription();

  if (loading) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1150px] space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#26123f] via-violet-950 to-indigo-950 p-6 text-white sm:p-9">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-indigo-400/10 blur-3xl" />

        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-fuchsia-200">
            <Sparkles size={13} />
            Subscription renewal
          </span>

          <h1 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
            Keep your business running.
            <span className="block text-fuchsia-300">
              Renew without interruption.
            </span>
          </h1>

          <p className="mt-4 text-sm leading-6 text-slate-300 sm:text-base">
            Choose a subscription plan and continue managing your online store
            with uninterrupted access.
          </p>

          <button
            onClick={() => navigate("/client/My-Shop")}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-violet-950 shadow-lg transition hover:bg-fuchsia-50 active:scale-95"
          >
            Explore renewal plans
            <ArrowRight size={17} />
          </button>
        </div>
      </section>

      {error && !subscription && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          {error} You can still explore the available plans.
        </div>
      )}

      {subscription && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                <Crown size={21} />
              </div>
              <div>
                <h2 className="font-extrabold text-slate-900">
                  Current subscription
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Your existing subscription record
                </p>
              </div>
            </div>

            <span
              className={`rounded-full border px-3 py-1.5 text-xs font-bold capitalize ${statusClasses(subscription.status)}`}
            >
              {subscription.status || "Unknown"}
            </span>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs text-slate-500">Current plan</p>
              <p className="mt-1 text-lg font-black text-slate-900">
                {subscription.planName || "—"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Plan amount</p>
              <p className="mt-1 text-lg font-black text-slate-900">
                {formatCurrency(subscription.amount)}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Access until</p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {formatDate(subscription.accessEndDate || subscription.endDate)}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Payment mode</p>
              <p className="mt-1 text-sm font-bold capitalize text-slate-900">
                {subscription.paymentMode || "full"}
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            icon: CalendarDays,
            title: "Manual renewal",
            description: "Choose when to purchase your next subscription.",
          },
          {
            icon: ShieldCheck,
            title: "Payment security",
            description: "Complete payment through your configured checkout.",
          },
          {
            icon: Wallet,
            title: "Flexible payment",
            description:
              "Use the payment options available for the selected plan.",
          },
        ].map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
              <Icon size={19} />
            </div>
            <h3 className="mt-4 text-sm font-extrabold text-slate-900">
              {title}
            </h3>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              {description}
            </p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <RefreshCw size={18} />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-amber-950">
              Important renewal information
            </h3>
            <p className="mt-1 text-xs leading-5 text-amber-900/80">
              Renewal is a new purchase, not an automatic charge. Your previous
              subscription and payment history should remain unchanged. The
              backend must calculate the new subscription start date based on
              the existing access period.
            </p>
          </div>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          onClick={() => navigate("/client/My-Shop")}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-800 sm:w-auto"
        >
          Choose a renewal plan
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
};

export default SubscriptionRenewal;
