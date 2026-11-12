import { motion } from "framer-motion";
import { Layers3, AlertCircle, CheckCircle2 } from "lucide-react";

export const Usage = ({ usage = 0, limit = 0, title = "Category" }) => {
  const current = Math.max(0, Number(usage) || 0);
  const maximum = Math.max(0, Number(limit) || 0);
  const percent = maximum > 0 ? Math.min((current / maximum) * 100, 100) : 0;

  const isReached = maximum > 0 && current >= maximum;
  const isWarning = percent >= 80;

  const status = isReached
    ? {
        text: "Limit reached",
        color: "text-red-600",
        bar: "bg-red-500",
        icon: AlertCircle,
      }
    : isWarning
      ? {
          text: "Almost full",
          color: "text-amber-600",
          bar: "bg-amber-500",
          icon: AlertCircle,
        }
      : {
          text: "Available",
          color: "text-emerald-600",
          bar: "bg-emerald-500",
          icon: CheckCircle2,
        };

  const StatusIcon = status.icon;

  return (
    <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white px-3 py-3 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <Layers3 size={16} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-slate-800">
              {title} Usage
            </h3>
            <p className="text-[10px] text-slate-400">Plan allocation</p>
          </div>
        </div>

        <span
          className={`flex shrink-0 items-center gap-1 text-[11px] font-semibold ${status.color}`}
        >
          <StatusIcon size={13} />
          {status.text}
        </span>
      </div>

      {/* Count and percentage */}
      <div className="mt-3 flex items-center justify-between">
        <p className="text-sm font-bold text-slate-800">
          {current}
          <span className="ml-1 font-medium text-slate-400">
            / {maximum > 0 ? maximum : "∞"}
          </span>
        </p>

        <span className="text-xs font-bold tabular-nums text-slate-600">
          {maximum > 0 ? `${Math.round(percent)}%` : "Unlimited"}
        </span>
      </div>

      {/* Progress */}
      {maximum > 0 && (
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <motion.div
            className={`h-full rounded-full ${status.bar}`}
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      )}

      {/* Remaining */}
      <div className="mt-2 flex items-center justify-between">
        <span className="text-[10px] text-slate-400">
          {maximum > 0
            ? `${Math.max(maximum - current, 0)} remaining`
            : "No usage limit"}
        </span>

        <span className="text-[10px] font-medium text-slate-400">
          {maximum > 0 ? "PLAN USAGE" : "UNLIMITED"}
        </span>
      </div>
    </div>
  );
};
