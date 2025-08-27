// components/PlanGuard.jsx
import { Link } from "react-router-dom";
import { checkPlanStatus } from "../utils/checkExpiry";

const PlanGuard = ({ plan, children }) => {
  const { expired, noPlan } = checkPlanStatus(plan);

  if (noPlan) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-center">
        <h2 className="text-2xl font-bold text-yellow-600">
          ⚠️ No Active Subscription
        </h2>
        <p className="text-gray-600 mt-2">
          Subscribe to a plan to unlock this feature.
        </p>
        <Link
          to="/admin/My-Shop"
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Subscribe Now
        </Link>
      </div>
    );
  }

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
