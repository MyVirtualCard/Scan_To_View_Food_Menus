// components/PlanGuard.jsx
import { Link, Navigate } from "react-router-dom";
import { checkPlanStatus } from "../utils/checkExpiry";

const PlanGuard = ({ plan, children }) => {
  const { expired } = checkPlanStatus(plan);

  if (expired) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-center">
        <h2 className="text-2xl font-bold text-red-600">
          🚫 Subscription Expired
        </h2>
        <p className="text-gray-600 mt-2">
          Please renew your plan to access this feature.
        </p>
        <Link
          to="/admin/My-Shop"
          className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Renew Now
        </Link>
      </div>
    );
  }

  return children;
};

export default PlanGuard;
