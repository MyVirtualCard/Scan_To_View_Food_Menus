import { useCallback, useContext, useEffect, useState } from "react";
import axios from "axios";
import { AppContext } from "../../Context/Global_Context";

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

export const formatDate = (value) => {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};

export const isPaid = (item) =>
  ["paid", "success", "captured"].includes(
    String(item?.status || "").toLowerCase(),
  );

export const statusClasses = (status) => {
  const styles = {
    active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    overdue: "bg-red-50 text-red-700 border-red-200",
    suspended: "bg-red-50 text-red-700 border-red-200",
    expired: "bg-slate-100 text-slate-600 border-slate-200",
    failed: "bg-red-50 text-red-700 border-red-200",
    cancelled: "bg-slate-100 text-slate-600 border-slate-200",
  };

  return (
    styles[String(status || "").toLowerCase()] ||
    "bg-slate-100 text-slate-600 border-slate-200"
  );
};

export const useCurrentSubscription = () => {
  const { backendUrl } = useContext(AppContext);

  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSubscription = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await axios.get(
        `${backendUrl}/api/subscription/current`,
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      if (!data?.success || !data?.subscription) {
        throw new Error(data?.message || "Subscription details not found.");
      }

      setSubscription(data.subscription);
    } catch (err) {
      console.error("Subscription fetch error:", err);

      setSubscription(null);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load subscription details.",
      );
    } finally {
      setLoading(false);
    }
  }, [backendUrl]);

  useEffect(() => {
    fetchSubscription();
  }, [fetchSubscription]);

  return {
    subscription,
    loading,
    error,
    refreshSubscription: fetchSubscription,
  };
};
