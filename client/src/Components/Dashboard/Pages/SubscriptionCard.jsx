// import {
//   FileText,
//   Calendar,
//   CreditCard,
//   Receipt,
//   BadgeCheck,
//   Timer,
//   AlertTriangle,
//   RefreshCw,
// } from "lucide-react";
// import { NavLink } from "react-router-dom";
// import { motion } from "framer-motion";
// import { MdOutlineCancel } from "react-icons/md";
// import { FaCrown } from "react-icons/fa";
// import { GiEarthAmerica } from "react-icons/gi";
// import { useContext } from "react";
// import { AppContext } from "../../../../Context/Global_Context";
// const SubscriptionCard = ({ subscription,shop }) => {
//   let{SelectedTemplate}=useContext(AppContext)
//   if (!subscription) {
//     return (
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//         className="p-6 bg-gradient-to-r  from-pink-100 via-red-50 to-yellow-50 text-center rounded-md relative overflow-hidden border border-gray-300"
//       >
//         {/* Animated Icon */}
//         <motion.div
//           initial={{ y: -20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ delay: 0.3, duration: 0.6 }}
//           className="flex justify-center mb-0"
//         >
//           <MdOutlineCancel className="text-red-500 text-5xl animate-pulse" />
//         </motion.div>

//         {/* Message */}
//         <h2 className="text-xl font-bold text-gray-800">
//           Oops! No Active Plan Found
//         </h2>
//         <p className="text-gray-600 mt-1">
//           Unlock premium features and grow your store 🚀
//         </p>

//         {/* CTA Button */}
//         <motion.div
//           initial={{ y: 20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ delay: 0.5, duration: 0.6 }}
//           className="mt-5"
//         >
//           <NavLink
//             to="/client/My-Shop"
//             className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold  hover:scale-105 transition-transform duration-300"
//           >
//             <FaCrown className="text-yellow-300 text-lg" />
//             Buy a Plan
//           </NavLink>
//         </motion.div>

//         {/* Decorative floating elements */}
//         <motion.div
//           animate={{ y: [0, -6, 0] }}
//           transition={{ repeat: Infinity, duration: 2 }}
//           className="absolute top-2 right-6 text-3xl text-yellow-400"
//         >
//           ✨
//         </motion.div>
//         <motion.div
//           animate={{ y: [0, 6, 0] }}
//           transition={{ repeat: Infinity, duration: 3 }}
//           className="absolute bottom-2 left-6 text-2xl text-pink-400"
//         >
//           💎
//         </motion.div>
//       </motion.div>
//     );
//   }

//   // 🔄 Calculate days
//   const start = new Date(subscription.startDate);
//   const end = new Date(subscription.endDate);
//   const today = new Date();
//   const totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
//   const usedDays = Math.ceil((today - start) / (1000 * 60 * 60 * 24));
//   const remainingDays = Math.max(totalDays - usedDays, 0);
//   const isExpired = today > end;
//   const progress = Math.min((usedDays / totalDays) * 100, 100);

//   // 🎨 Progress color logic
//   let progressColor = "bg-green-500"; // default
//   if (progress >= 50 && progress < 80) {
//     progressColor = "bg-yellow-500";
//   } else if (progress >= 80) {
//     progressColor = "bg-red-500";
//   }

//   return (
//     <>
//       {subscription?.planName === "Free Plan" ? (
//         <>
//          <div className="py-6 px-1 bg-white rounded-xl border border-gray-200 shadow-sm w-full my-2">
//   {/* Plan Header */}
//   <div className="flex items-center gap-3 mb-4 flex-wrap">
//     <BadgeCheck className="w-6 h-6 text-green-500" />
//     <h2 className="text-xl md:text-2xl font-bold text-indigo-600">
//       {subscription?.planName}
//     </h2>
//   </div>

//   {/* Info Grid */}
//   <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-700 text-sm">
//     <div className="flex items-center gap-2 p-2 ">
//       <Calendar className="w-5 h-5 text-purple-500" />
//       <span>Duration: {subscription.duration}</span>
//     </div>

//     <div className="flex items-center gap-2 p-2 ">
//       <CreditCard className="w-5 h-5 text-pink-500" />
//       <span>Payment: {subscription.paymentMethod}</span>
//     </div>

//     <div className="flex items-center gap-2 p-2 ">
//       <FileText className="w-5 h-5 text-blue-500" />
//       <span>Amount: ₹{subscription.amount}</span>
//     </div>

//     <div className="flex items-center gap-2 p-2  col-span-1 sm:col-span-2">
//       <Calendar className="w-5 h-5 text-gray-500" />
//       <span>
//         {new Date(subscription.startDate).toLocaleDateString()} → Life-Time
//       </span>
//     </div>
//   </div>

//   {/* Visit Store Button */}
//   {shop?.length > 0 && SelectedTemplate !=null && (
//     <div className="mt-4 ml-2 flex justify-start">
//       <a
//         className="flex items-center gap-2 px-3 py-1 rounded-sm text-white text-sm font-medium bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 shadow-md shadow-purple-400/50 transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:animate-pulse"
//         href={
//           shop[0]?.customDomain
//             ? shop[0]?.customDomain.startsWith("http")
//               ? shop[0]?.customDomain
//               : `https://${shop[0]?.customDomain}`
//             : `${import.meta.env.VITE_APP_FRONTEND_API_URL}/${shop[0]?.shopUsername}`
//         }
//         target="_blank"
//         rel="noopener noreferrer"
//       >
//         <GiEarthAmerica className="w-4 h-4 animate-bounce" />
//         <span>Visit Store</span>
//       </a>
//     </div>
//   )}
// </div>

//         </>
//       ) : (
//    <div className="py-6 px-1 bg-white rounded-md border border-gray-200 shadow-sm w-full my-2 transition-all duration-300 hover:shadow-md">
//   {/* Plan Header */}
//   <div className="flex items-center gap-1 mb-4 flex-wrap">

//     <h2 className="text-xl md:text-2xl font-bold  text-[#289144]">
//       {subscription.planName}
//     </h2>
//     <BadgeCheck className="w-6 h-6 text-green-800" />
//   </div>

//   {/* Progress Bar */}
//   <div className="mt-4">
//     <div className="flex justify-between text-xs text-gray-600 mb-1">
//       <span>{usedDays} days used</span>
//       <span>{remainingDays} days left</span>
//     </div>
//     <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
//       <div
//         className={`${progressColor} h-3 rounded-full transition-all duration-1000 ease-in-out`}
//         style={{ width: `${progress}%` }}
//       ></div>
//     </div>
//   </div>

//   {/* Expiry Warning */}
//   {!isExpired && remainingDays <= 7 && (
//     <div className="mt-3 flex items-center gap-2 text-red-600 text-sm font-semibold animate-pulse">
//       <AlertTriangle className="w-4 h-4" />
//       Your plan is expiring in {remainingDays} day{remainingDays > 1 ? "s" : ""}!
//     </div>
//   )}

//   {/* Expired Renewal */}
//   {isExpired && (
//     <div className="mt-4 text-center">
//       <div className="text-red-600 font-semibold mb-2 text-lg flex items-center justify-center gap-2">
//         ❌ Plan Expired
//       </div>
//       <NavLink
//         to="/client/My-Shop"
//         className="inline-flex items-center gap-2 px-5 py-2 bg-purple-600 text-white rounded-lg shadow-md hover:bg-[#289144] hover:scale-105 transition-transform duration-300 text-sm md:text-base"
//       >
//         <RefreshCw className="w-5 h-5" /> Renew Now
//       </NavLink>
//     </div>
//   )}

//   {/* Info Grid */}
//   <div className="grid grid-cols-2 md:grid-cols-2 place-items-start place-content-start gap-2 mt-6 text-gray-700 text-sm">
//     {/** Info Cards with hover effect */}
//     <div className="flex items-center gap-2 py-3  transform transition-all duration-300">
//       <Calendar className="w-5 h-5 text-[#289144]" />
//       <span>Duration: {subscription.duration}</span>
//     </div>

//     <div className="flex items-center gap-2 py-3 transform transition-all duration-300">
//       <CreditCard className="w-5 h-5 text-[#289144]" />
//       <span>Payment: {subscription.paymentMethod}</span>
//     </div>

//     <div className="flex items-center gap-2 py-3  transform transition-all duration-300">
//       <FileText className="w-5 h-5 text-[#289144]" />
//       <span>Amount: ₹{subscription.amount}</span>
//     </div>

//     <div className="flex items-center gap-2 py-3   transform transition-all duration-300">
//       <Timer className="w-5 h-5 text-[#289144]" />
//       <span>Status: {isExpired ? "Expired" : subscription.status}</span>
//     </div>

//     <div className="flex items-center gap-2 py-3  col-span-2 md:col-span-2  transform transition-all duration-300">
//       <Calendar className="text-[#289144]" />
//       <span className="flex justify-start place-items-center">
//         {new Date(subscription.startDate).toLocaleDateString()} →{" "}
//         {new Date(subscription.endDate).toLocaleDateString()}
//       </span>
//     </div>
//   </div>

//   {/* Visit Store Button */}
//   {shop?.length > 0 && SelectedTemplate !=null && (
//     <div className="mt-4 ml-2 flex justify-start">
//       <a
//         className="flex items-center gap-2 px-3 py-1 rounded-sm text-white text-sm font-medium  bg-gradient-to-r from-[#35A853] to-[#289144] shadow-lg shadow-purple-400/50 transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:animate-pulse"
//         href={
//           shop[0]?.customDomain
//             ? shop[0]?.customDomain.startsWith("http")
//               ? shop[0]?.customDomain
//               : `https://${shop[0]?.customDomain}`
//             : `${import.meta.env.VITE_APP_FRONTEND_API_URL}/${shop[0]?.shopUsername}`
//         }
//         target="_blank"
//         rel="noopener noreferrer"
//       >
//         <GiEarthAmerica className="w-4 h-4 animate-bounce" />
//         <span>Visit Store</span>
//       </a>
//     </div>
//   )}
// </div>

//       )}
//     </>
//   );
// };

// export default SubscriptionCard;

import React, { useContext, useMemo } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import {
  AppWindow,
  CalendarDays,
  CreditCard,
  IndianRupee,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Crown,
  Globe,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  CalendarCheck,
  XCircle,
} from "lucide-react";

import { AppContext } from "../../../../Context/Global_Context";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const formatDate = (date) => {
  if (!date) return "Not available";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Not available";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatAmount = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
};

// --------------------------------------------------
// Information Item
// --------------------------------------------------

const InfoItem = ({ icon: Icon, label, value }) => (
  <div className="flex min-w-0 items-start gap-3 rounded-md border border-slate-300 bg-slate-50/80 p-2 transition-colors hover:bg-slate-100/80">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-700 shadow-sm">
      <Icon size={17} />
    </div>

    <div className="min-w-0">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-1 break-words text-sm font-bold text-slate-800">
        {value || "—"}
      </p>
    </div>
  </div>
);

// --------------------------------------------------
// Status Badge
// --------------------------------------------------

const StatusBadge = ({ expired, isExpiring, status }) => {
  const config = expired
    ? {
        label: "Expired",
        icon: XCircle,
        style: "bg-red-50 text-red-700 border-red-100",
      }
    : isExpiring
      ? {
          label: "Expiring Soon",
          icon: AlertTriangle,
          style: "bg-amber-50 text-amber-700 border-amber-100",
        }
      : {
          label: status || "Active",
          icon: CheckCircle2,
          style: "bg-emerald-50 text-emerald-700 border-emerald-100",
        };

  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-extrabold ${config.style}`}
    >
      <Icon size={13} />
      {config.label}
    </span>
  );
};

// --------------------------------------------------
// Subscription Card
// --------------------------------------------------

const SubscriptionCard = ({ subscription, shop = [] }) => {
  const { SelectedTemplate } = useContext(AppContext);

  const isFreePlan = subscription?.planName === "Free Plan";

  // --------------------------------------------------
  // Subscription Date Calculation
  // --------------------------------------------------

  const subscriptionInfo = useMemo(() => {
    if (!subscription) return null;

    const now = new Date();
    const start = subscription.startDate
      ? new Date(subscription.startDate)
      : null;

    const end = subscription.endDate ? new Date(subscription.endDate) : null;

    const validStart = start && !Number.isNaN(start.getTime());

    const validEnd = end && !Number.isNaN(end.getTime());

    // Free Plan is treated as lifetime in this UI.
    if (isFreePlan) {
      return {
        totalDays: null,
        usedDays: null,
        remainingDays: null,
        progress: 100,
        expired: false,
        isExpiring: false,
        lifetime: true,
        startDate: validStart ? formatDate(start) : "Not available",
        endDate: "Lifetime",
      };
    }

    if (!validStart || !validEnd) {
      return {
        totalDays: 0,
        usedDays: 0,
        remainingDays: 0,
        progress: 0,
        expired: false,
        isExpiring: false,
        lifetime: false,
        startDate: formatDate(subscription.startDate),
        endDate: formatDate(subscription.endDate),
      };
    }

    const millisecondsPerDay = 1000 * 60 * 60 * 24;

    const totalDays = Math.max(
      0,
      Math.ceil((end - start) / millisecondsPerDay),
    );

    const usedDays = Math.max(0, Math.ceil((now - start) / millisecondsPerDay));

    const remainingDays = Math.max(
      0,
      Math.ceil((end - now) / millisecondsPerDay),
    );

    const expired = now > end;

    const progress =
      totalDays > 0
        ? Math.min(100, Math.max(0, ((now - start) / (end - start)) * 100))
        : 0;

    return {
      totalDays,
      usedDays: Math.min(usedDays, totalDays),
      remainingDays,
      progress,
      expired,
      isExpiring: !expired && remainingDays <= 7,
      lifetime: false,
      startDate: formatDate(start),
      endDate: formatDate(end),
    };
  }, [subscription, isFreePlan]);

  // --------------------------------------------------
  // Store URL
  // --------------------------------------------------

  const activeShop = shop?.[0];

  const storeUrl = useMemo(() => {
    if (!activeShop) return null;

    const customDomain = activeShop.customDomain?.trim();

    if (customDomain) {
      return /^https?:\/\//i.test(customDomain)
        ? customDomain
        : `https://${customDomain}`;
    }

    const frontendUrl = import.meta.env.VITE_APP_FRONTEND_API_URL;

    if (!frontendUrl || !activeShop.shopUsername) return null;

    return `${frontendUrl.replace(/\/$/, "")}/${activeShop.shopUsername}`;
  }, [activeShop]);

  // --------------------------------------------------
  // No Subscription
  // --------------------------------------------------

  if (!subscription) {
    return (
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm"
      >
        <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-amber-100/60 blur-3xl" />

        <div className="relative flex flex-col items-start justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <Crown size={24} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-extrabold text-slate-900">
                  No Active Subscription
                </h3>

                <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-700">
                  Action Required
                </span>
              </div>

              <p className="mt-1 max-w-lg text-sm leading-6 text-slate-500">
                Choose a subscription plan to unlock your store management
                features and continue growing your online business.
              </p>
            </div>
          </div>

          <NavLink
            to="/client/My-Shop"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800 sm:w-auto"
          >
            <Crown size={17} />
            Explore Plans
            <ArrowUpRight size={16} />
          </NavLink>
        </div>
      </motion.section>
    );
  }

  const info = subscriptionInfo;

  const expired = info?.expired || false;
  const isExpiring = info?.isExpiring || false;

  const progressColor = expired
    ? "bg-red-500"
    : isExpiring
      ? "bg-amber-500"
      : "bg-emerald-500";

  // --------------------------------------------------
  // Render
  // --------------------------------------------------

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="relative overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm"
    >
      {/* Top accent */}
      <div
        className={`h-1 w-full ${
          expired
            ? "bg-red-500"
            : isExpiring
              ? "bg-amber-500"
              : "bg-gradient-to-r from-emerald-600 via-green-500 to-teal-400"
        }`}
      />

      <div className="p-2 sm:p-3">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              {isFreePlan ? <ShieldCheck size={24} /> : <Crown size={24} />}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="break-words text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                  {subscription.planName || "Subscription Plan"}
                </h3>

                <StatusBadge
                  expired={expired}
                  isExpiring={isExpiring}
                  status={subscription.status}
                />
              </div>

              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                {isFreePlan
                  ? "Your lifetime access plan"
                  : "Manage your current subscription"}
              </p>
            </div>
          </div>

          {/* Amount */}
          <div className="rounded-xl bg-slate-50 px-4 py-3 sm:min-w-[150px] sm:text-right">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Plan Amount
            </p>

            <p className="mt-1 text-xl font-black text-slate-900">
              {formatAmount(subscription.amount)}
            </p>

            <p className="text-[10px] font-medium text-slate-400">
              {subscription.duration || "Subscription"}
            </p>
          </div>
        </div>

        {/* Expiry Alert */}
        {!isFreePlan && (
          <div
            className={`mt-5 flex items-start gap-3 rounded-xl border p-3 ${
              expired
                ? "border-red-100 bg-red-50 text-red-700"
                : isExpiring
                  ? "border-amber-100 bg-amber-50 text-amber-800"
                  : "border-emerald-100 bg-emerald-50/70 text-emerald-800"
            }`}
          >
            {expired ? (
              <XCircle size={18} className="mt-0.5 shrink-0" />
            ) : isExpiring ? (
              <AlertTriangle size={18} className="mt-0.5 shrink-0" />
            ) : (
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            )}

            <div>
              <p className="text-sm font-bold">
                {expired
                  ? "Your subscription has expired"
                  : isExpiring
                    ? `Your plan expires in ${info.remainingDays} day${
                        info.remainingDays === 1 ? "" : "s"
                      }`
                    : "Your subscription is active"}
              </p>

              <p className="mt-0.5 text-xs opacity-80">
                {expired
                  ? "Renew your subscription to continue accessing paid features."
                  : isExpiring
                    ? "Renew your plan soon to avoid interruption to your store."
                    : info.remainingDays !== null
                      ? `${info.remainingDays} days remaining in your subscription.`
                      : "You have lifetime access to your plan."}
              </p>
            </div>
          </div>
        )}

        {/* Progress */}
        {!isFreePlan && (
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-700">
                  Subscription Usage
                </p>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  {info.usedDays} of {info.totalDays} days used
                </p>
              </div>

              <span className="text-sm font-black text-slate-800">
                {Math.round(info.progress)}%
              </span>
            </div>

            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${info.progress}%` }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className={`h-full rounded-full ${progressColor}`}
              />
            </div>
          </div>
        )}

        {/* Free plan lifetime indicator */}
        {isFreePlan && (
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-700">
              <Sparkles size={19} />
            </div>

            <div>
              <p className="text-sm font-bold text-emerald-900">
                Lifetime Plan
              </p>
              <p className="text-xs text-emerald-700">
                No subscription expiry date is displayed.
              </p>
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="my-5 border-t border-slate-100" />

        {/* Information */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <InfoItem
            icon={CalendarDays}
            label="Start Date"
            value={info.startDate}
          />

          <InfoItem
            icon={CalendarCheck}
            label="Expiry Date"
            value={info.endDate}
          />

          <InfoItem
            icon={CreditCard}
            label="Payment Method"
            value={subscription.paymentMethod}
          />

          <InfoItem
            icon={IndianRupee}
            label="Amount Paid"
            value={formatAmount(subscription.amount)}
          />
        </div>

        {/* Footer */}
        <div className="mt-5 flex flex-col justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <CheckCircle2 size={15} className="text-emerald-600" />
            <span>
              {isFreePlan
                ? "Lifetime subscription"
                : expired
                  ? "Subscription expired"
                  : `Plan duration: ${subscription.duration || "—"}`}
            </span>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            {expired && (
              <NavLink
                to="/client/My-Shop"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800"
              >
                <RefreshCw size={15} />
                Renew Plan
              </NavLink>
            )}

            {activeShop && SelectedTemplate != null && storeUrl && (
              <a
                href={storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
              >
                <Globe size={15} />
                Visit Store
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default SubscriptionCard;
