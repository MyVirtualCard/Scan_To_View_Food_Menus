// import { useEffect, useState } from "react";

// export default function DomainSSLStatus({ domains }) {

//     let domain=domains[0]
//   const [timeLeft, setTimeLeft] = useState(null);

//   useEffect(() => {
//     if (!domain.sslRetry?.inProgress || !domain.sslRetry.nextAttempt) return;

//     const updateCountdown = () => {
//       const now = new Date();
//       const nextAttempt = new Date(domain.sslRetry.nextAttempt);
//       const diffMs = nextAttempt - now;
//       setTimeLeft(diffMs > 0 ? diffMs : 0);
//     };

//     updateCountdown();
//     const interval = setInterval(updateCountdown, 1000);

//     return () => clearInterval(interval);
//   }, [domain]);

//   const formatTime = (ms) => {
//     const totalSec = Math.floor(ms / 1000);
//     const min = Math.floor(totalSec / 60);
//     const sec = totalSec % 60;
//     return `${min}m ${sec}s`;
//   };

//   return (
//     <div className="p-4 w-[95%] mx-start border border-gray-400 rounded shadow-md">
//       <h3 className="font-bold text-lg">{domain.customDomain}</h3>
//       <p>Status: {domain.sslStatus}</p>
//       {domain.sslRetry?.inProgress && (
//         <p className="text-yellow-600">
//           🔄 SSL retry in: {formatTime(timeLeft)}
//           <br />
//           Retry count: {domain.sslRetry.retryCount}
//         </p>
//       )}
//       {!domain.sslRetry?.inProgress && domain.sslStatus !== "active" && (
//         <p className="text-red-600">⚠️ SSL not ready yet</p>
//       )}
//       {domain.sslStatus === "active" && (
//         <p className="text-green-600">✅ SSL Active</p>
//       )}
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DomainSSLStatus({ domains }) {
  const domain = domains?.[0];
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!domain?.sslRetry?.inProgress || !domain.sslRetry.nextAttempt) return;

    const tick = () => {
      const diff =
        new Date(domain.sslRetry.nextAttempt).getTime() - Date.now();
      setTimeLeft(diff > 0 ? diff : 0);
    };

    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, [domain]);

  const format = (ms) => {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };

  const statusColor =
    domain.sslStatus === "active"
      ? "emerald"
      : domain.sslRetry?.inProgress
      ? "amber"
      : "red";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`w-full max-w-xl border rounded-xl p-4 shadow-sm bg-white`}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-gray-800 truncate">
            {domain.customDomain}
          </h3>
          <p className="text-xs text-gray-500">Domain SSL Status</p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-medium
            ${
              statusColor === "emerald"
                ? "bg-emerald-100 text-emerald-700"
                : statusColor === "amber"
                ? "bg-amber-100 text-amber-700"
                : "bg-red-100 text-red-700"
            }`}
        >
          {domain.sslStatus}
        </span>
      </div>

      {/* BODY */}
      <div className="mt-4 space-y-3">
        {/* ACTIVE */}
        {domain.sslStatus === "active" && (
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex items-center gap-2 text-emerald-600 font-medium"
          >
            ✅ SSL is active and secure
          </motion.div>
        )}

        {/* RETRYING */}
        <AnimatePresence>
          {domain.sslRetry?.inProgress && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between text-sm text-amber-700">
                <span>🔄 SSL provisioning in progress</span>
                <span className="font-mono bg-amber-100 px-2 py-0.5 rounded">
                  {format(timeLeft)}
                </span>
              </div>

              {/* PROGRESS BAR */}
              <div className="w-full h-2 bg-amber-100 rounded overflow-hidden">
                <motion.div
                  className="h-full bg-amber-400"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "linear",
                  }}
                />
              </div>

              <p className="text-xs text-gray-500">
                Retry attempt: {domain.sslRetry.retryCount}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FAILED / PENDING */}
        {!domain.sslRetry?.inProgress && domain.sslStatus !== "active" && (
          <div className="text-red-600 text-sm flex items-center gap-2">
            ⚠️ SSL is not ready yet. DNS may still be propagating.
          </div>
        )}
      </div>
    </motion.div>
  );
}
