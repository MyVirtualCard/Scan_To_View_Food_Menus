import { useEffect, useState } from "react";

export default function DomainSSLStatus({ domains }) {

    let domain=domains[0]
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    if (!domain.sslRetry?.inProgress || !domain.sslRetry.nextAttempt) return;

    const updateCountdown = () => {
      const now = new Date();
      const nextAttempt = new Date(domain.sslRetry.nextAttempt);
      const diffMs = nextAttempt - now;
      setTimeLeft(diffMs > 0 ? diffMs : 0);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [domain]);

  const formatTime = (ms) => {
    const totalSec = Math.floor(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${min}m ${sec}s`;
  };

  return (
    <div className="p-4 border rounded shadow-md">
      <h3 className="font-bold text-lg">{domain.customDomain}</h3>
      <p>Status: {domain.sslStatus}</p>
      {domain.sslRetry?.inProgress && (
        <p className="text-yellow-600">
          🔄 SSL retry in: {formatTime(timeLeft)}
          <br />
          Retry count: {domain.sslRetry.retryCount}
        </p>
      )}
      {!domain.sslRetry?.inProgress && domain.sslStatus !== "active" && (
        <p className="text-red-600">⚠️ SSL not ready yet</p>
      )}
      {domain.sslStatus === "active" && (
        <p className="text-green-600">✅ SSL Active</p>
      )}
    </div>
  );
}
