import React from "react";
import { AlertTriangle, RefreshCw, Store } from "lucide-react";

const StoreExpiredScreen = ({ Shop, plan, onRenew }) => {
  const shopName = Shop?.shopName || "Your Store";

  const endDate = plan?.accessEndDate || plan?.endDate;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl sm:p-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
          <AlertTriangle size={38} />
        </div>

        <h1 className="mt-6 text-2xl font-extrabold text-slate-900">
          Store Temporarily Unavailable
        </h1>

        <p className="mt-3 text-sm leading-7 text-slate-500">
          The subscription or free demo for <strong>{shopName}</strong> has
          expired. Please contact the store owner or renew the subscription to
          restore access.
        </p>

        {endDate && (
          <p className="mt-4 text-xs text-slate-400">
            Access ended: {new Date(endDate).toLocaleDateString("en-IN")}
          </p>
        )}

        <div className="mt-7 flex flex-col gap-3">
          {onRenew && (
            <button
              onClick={() => onRenew(plan)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
            >
              <RefreshCw size={17} />
              Renew Subscription
            </button>
          )}

          <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
            <Store size={15} />
            {shopName}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreExpiredScreen;
