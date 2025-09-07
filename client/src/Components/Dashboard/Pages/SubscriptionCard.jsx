import {
  FileText,
  Calendar,
  CreditCard,
  Receipt,
  BadgeCheck,
  Timer,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { MdOutlineCancel } from "react-icons/md";
import { FaCrown } from "react-icons/fa";
const SubscriptionCard = ({ subscription }) => {
  if (!subscription) {
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="p-6 bg-gradient-to-r from-pink-100 via-red-50 to-yellow-50 shadow-lg rounded-2xl text-center relative overflow-hidden"
      >
        {/* Animated Icon */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex justify-center mb-0"
        >
          <MdOutlineCancel className="text-red-500 text-5xl animate-pulse" />
        </motion.div>

        {/* Message */}
        <h2 className="text-xl font-bold text-gray-800">
          Oops! No Active Plan Found
        </h2>
        <p className="text-gray-600 mt-1">
          Unlock premium features and grow your store 🚀
        </p>

        {/* CTA Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-5"
        >
          <NavLink
            to="/client/My-Shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <FaCrown className="text-yellow-300 text-lg" />
            Buy a Plan
          </NavLink>
        </motion.div>

        {/* Decorative floating elements */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute top-2 right-6 text-3xl text-yellow-400"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute bottom-2 left-6 text-2xl text-pink-400"
        >
          💎
        </motion.div>
      </motion.div>
    );
  }

  // 🔄 Calculate days
  const start = new Date(subscription.startDate);
  const end = new Date(subscription.endDate);
  const today = new Date();
  const totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  const usedDays = Math.ceil((today - start) / (1000 * 60 * 60 * 24));
  const remainingDays = Math.max(totalDays - usedDays, 0);
  const isExpired = today > end;
  const progress = Math.min((usedDays / totalDays) * 100, 100);

  // 🎨 Progress color logic
  let progressColor = "bg-green-500"; // default
  if (progress >= 50 && progress < 80) {
    progressColor = "bg-yellow-500";
  } else if (progress >= 80) {
    progressColor = "bg-red-500";
  }

  return (
    <>
      {subscription?.planName === "Free Plan" ? (
        <>
          <div className="py-6 px-2 bg-white shadow-xl rounded-2xl border border-gray-200 w-full my-1">
            <h2 className="text-xl md:text-2xl font-bold text-indigo-600 flex items-center gap-2 flex-wrap">
              <BadgeCheck className="w-6 h-6 text-green-500" />{" "}
              {subscription?.planName}
            </h2>
            {/* Info grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-500" />
                <span>Duration: {subscription.duration}</span>
              </div>

              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-pink-500" />
                <span>Payment: {subscription.paymentMethod}</span>
              </div>

              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-500" />
                <span>Amount: ₹{subscription.amount}</span>
              </div>

              <div className="flex items-center gap-2 col-span-1 md:col-span-2">
                <Calendar className="w-5 h-5 text-gray-500" />
                <span>
                  {new Date(subscription.startDate).toLocaleDateString()} →{" "}
                  {"Life-Time"}
                </span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="py-6 px-2 bg-white shadow-xl rounded-2xl border border-gray-200 w-full my-1">
          <h2 className="text-xl md:text-2xl font-bold text-indigo-600 flex items-center gap-2 flex-wrap">
            <BadgeCheck className="w-6 h-6 text-green-500" />{" "}
            {subscription.planName}
          </h2>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-gray-600 mb-1">
              <span>{usedDays} days used</span>
              <span>{remainingDays} days left</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`${progressColor} h-2 rounded-full transition-all duration-500`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Expiry warning */}
          {!isExpired && remainingDays <= 7 && (
            <div className="mt-2 flex items-center text-red-600 text-sm font-semibold">
              <AlertTriangle className="w-4 h-4 mr-1" />
              Your plan is expiring in {remainingDays} days!
            </div>
          )}

          {/* Expired renewal */}
          {isExpired && (
            <div className="mt-4 text-center">
              <div className="text-red-600 font-semibold mb-2">
                ❌ Plan Expired
              </div>
              <NavLink
                to="/client/My-Shop"
                className="inline-flex items-center gap-2 px-5 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 text-sm md:text-base"
              >
                <RefreshCw className="w-5 h-5" /> Renew Now
              </NavLink>
            </div>
          )}

          {/* Info grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-500" />
              <span>Duration: {subscription.duration}</span>
            </div>

            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-pink-500" />
              <span>Payment: {subscription.paymentMethod}</span>
            </div>

            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-500" />
              <span>Amount: ₹{subscription.amount}</span>
            </div>

            <div className="flex items-center gap-2">
              <Timer className="w-5 h-5 text-green-500" />
              <span>Status: {isExpired ? "Expired" : subscription.status}</span>
            </div>

            <div className="flex items-center gap-2 col-span-1 md:col-span-2">
              <Calendar className="w-5 h-5 text-gray-500" />
              <span>
                {new Date(subscription.startDate).toLocaleDateString()} →{" "}
                {new Date(subscription.endDate).toLocaleDateString()}
              </span>
            </div>

            {/* <div className="col-span-1 md:col-span-2 text-gray-600 text-xs md:text-sm">
          <p><strong>Payment ID:</strong> {subscription.paymentId}</p>
          <p><strong>Order ID:</strong> {subscription.orderId}</p>
        </div> */}
          </div>

          {/* Invoice */}
          {/* {!isExpired && subscription.receiptUrl && (
        <a
          href={subscription.receiptUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 text-sm md:text-base"
        >
          <Receipt className="w-5 h-5" /> Download Invoice
        </a>
      )} */}
        </div>
      )}
    </>
  );
};

export default SubscriptionCard;
