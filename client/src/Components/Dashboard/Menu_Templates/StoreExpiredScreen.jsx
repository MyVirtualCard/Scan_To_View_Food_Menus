import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  Crown,
  Leaf,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Store,
  Wallet,
} from "lucide-react";

const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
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

const StoreExpiredScreen = ({ Shop, subscriptionInfo, onRefresh }) => {
  const [refreshing, setRefreshing] = useState(false);

  const info = subscriptionInfo || Shop?.subscriptionInfo || {};

  const isInstallment =
    String(info.paymentMode || "").toLowerCase() === "installment";

  const isFree =
    info.accessType === "demo" ||
    info.paymentMode === "free" ||
    info.purchaseType === "demo";

  const isOverdue = info.installmentStatus === "overdue";

  const nextInstallment = info.nextInstallment;

  const paid = Number(info.paidInstallments || 0);
  const total = Number(info.totalInstallments || 0);

  const progress = total ? Math.min((paid / total) * 100, 100) : 0;

  const paymentLabel = isFree
    ? "Free Demo"
    : isInstallment
      ? "Installment Plan"
      : "Full Payment";

  const handleRefresh = async () => {
    if (!onRefresh || refreshing) return;

    setRefreshing(true);

    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071b17] px-4 py-3 sm:px-6">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, -40, 0],
            y: [0, -70, 40, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-emerald-500/20 blur-[120px]"
        />

        <motion.div
          animate={{
            x: [0, -80, 50, 0],
            y: [0, 70, -30, 0],
            scale: [1, 0.8, 1.2, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-48 -right-32 h-[550px] w-[550px] rounded-full bg-teal-400/15 blur-[130px]"
        />

        <motion.div
          animate={{ opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-300/10 blur-[120px]"
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,#071b17_85%)]" />

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:45px_45px]" />
      </div>

      {/* Main content */}
      <motion.section
        initial={{ opacity: 0, y: 35, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 w-full max-w-3xl"
      >
        {/* Brand */}
        <div className="mb-3 flex items-center justify-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-emerald-300 backdrop-blur-xl">
            <Store size={18} />
          </div>

          <span className="text-sm font-bold tracking-wide text-white">
            {Shop?.shopName || "Our Online Store"}
          </span>
        </div>

        {/* Main card */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.075] shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
          {/* Top gradient */}
          <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-lime-300 to-teal-400" />

          <div className="p-6 sm:p-9 lg:p-11">
            {/* Status */}
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200 sm:text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-300" />
                </span>
                Temporarily unavailable
              </span>
            </div>

            {/* Animated icon */}
            <div className="relative mx-auto mt-9 flex h-28 w-28 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full border border-dashed border-emerald-300/30"
              />

              <motion.div
                animate={{ scale: [1, 1.07, 1] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-20 w-20 items-center justify-center rounded-[25px] border border-emerald-300/20 bg-gradient-to-br from-emerald-400/25 to-teal-400/10 text-emerald-200 shadow-[0_0_50px_rgba(16,185,129,0.12)]"
              >
                <LockKeyhole size={34} strokeWidth={1.5} />
              </motion.div>

              <motion.div
                animate={{ y: [-3, 3, -3] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-1 top-2 flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-[#153a2e] text-lime-300"
              >
                <Sparkles size={15} />
              </motion.div>
            </div>

            {/* Heading */}
            <div className="mt-8 text-center">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl"
              >
                We'll be back
                <span className="mt-1 block bg-gradient-to-r from-emerald-300 via-lime-200 to-teal-300 bg-clip-text text-transparent">
                  shortly.
                </span>
              </motion.h1>

              <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-300/75 sm:text-base">
                We're currently working to restore this store. Our team is on
                it, and we appreciate your patience. Please check back shortly
                for a fresh shopping experience.
              </p>
            </div>

            {/* Customer reassurance */}
            <div className="mt-8 rounded-2xl border border-emerald-300/15 bg-emerald-300/[0.07] p-5 sm:p-6">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-300/10 text-emerald-300">
                  <Leaf size={20} />
                </div>

                <div>
                  <p className="text-sm font-bold text-emerald-100">
                    A little patience, a better experience.
                  </p>

                  <p className="mt-2 text-sm italic leading-7 text-slate-300/75">
                    "Your favourite store isn't going anywhere. We're working
                    behind the scenes to bring it back online as soon as
                    possible. Thank you for shopping with us!"
                  </p>

                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.15em] text-emerald-300/70">
                    — The Store Team
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={13} className="text-emerald-300" />
                Secure experience
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-300" />
                We appreciate your patience
              </span>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-white/10 bg-black/10 px-5 py-4 text-center">
            <p className="text-[11px] text-slate-400">
              Thank you for being part of our shopping community.
            </p>
          </div>
        </div>
      </motion.section>
    </main>
  );
};

const Detail = ({ label, value }) => (
  <div className="min-w-0 p-4">
    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
      {label}
    </p>

    <p className="mt-2 break-words text-base font-extrabold text-white">
      {value}
    </p>
  </div>
);

export default StoreExpiredScreen;
