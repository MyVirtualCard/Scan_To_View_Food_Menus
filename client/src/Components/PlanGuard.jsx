// components/PlanGuard.jsx
// import { Link } from "react-router-dom";
// import { checkPlanStatus } from "../utils/checkExpiry";
// import { FaHandPointRight } from "react-icons/fa6";


// const PlanGuard = ({ plan, children }) => {
//   // plan object example: { planType: "Free" | "Online" | "Offline", endDate, status }
//   const noPlan = !plan || plan.subscription?.status !== "active";
//   const expired =
//     plan &&
//     plan?.paymentMethod !== "free" && // Free plan never expires
//     new Date(plan?.endDate) < new Date();

//   if (noPlan) {
//     return (
//       <div className="flex flex-col items-center justify-center h-screen overflow-hidden bg-gray-50 text-center">
//         <h2 className="text-2xl font-bold text-yellow-600">
//           ⚠️ No Active Subscription
//         </h2>
//         <p className="text-gray-600 mt-2">
//           Subscribe a plan to unlock this feature.
//         </p>
//         <Link
//           to="/client/My-Shop"
//           className="mt-4 px-6 py-2 bg-green-600 text-white rounded-sm hover:bg-green-700 flex place-items-center justify-center gap-3"
//         >
//           Subscribe Now <FaHandPointRight />
//         </Link>
//       </div>
//     );
//   }

//   if (expired) {
//     return (
//       <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-center">
//         <h2 className="text-2xl font-bold text-red-600">
//           🚫 Subscription Expired
//         </h2>
//         <p className="text-gray-600 mt-2">
//           Please renew your plan to access this feature.
//         </p>
//         <Link
//           to="/client/My-Shop"
//           className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-sm hover:bg-purple-700 flex place-items-center justify-center gap-3"
//         >
//           Renew Now <FaHandPointRight />
//         </Link>
//       </div>
//     );
//   }

//   return children;
// };

// export default PlanGuard;


// components/PlanGuard.jsx
import { Link } from "react-router-dom";
import { FaHandPointRight } from "react-icons/fa6";

const PlanGuard = ({ plan, children }) => {
  // plan object has: { hasActivePlan, subscription }
  const subscription = plan?.subscription;

  console.log("Subscription data:", subscription);

  const noPlan = !subscription || subscription.status !== "active";

  const expired =
    subscription &&
    subscription.planName !== "Free Plan" &&
    subscription.endDate &&
    new Date(subscription.endDate) < new Date();

  if (noPlan) {
    return (
      <div className="flex flex-col items-center justify-center h-screen overflow-hidden bg-gray-50 text-center">
        <h2 className="text-2xl font-bold text-yellow-600">
          ⚠️ No Active Subscription
        </h2>
        <p className="text-gray-600 mt-2">
          Subscribe a plan to unlock this feature.
        </p>
        <Link
          to="/client/My-Shop"
          className="mt-4 px-6 py-2 bg-green-600 text-white rounded-sm hover:bg-green-700 flex place-items-center justify-center gap-3"
        >
          Subscribe Now <FaHandPointRight />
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
          to="/client/My-Shop"
          className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-sm hover:bg-purple-700 flex place-items-center justify-center gap-3"
        >
          Renew Now <FaHandPointRight />
        </Link>
      </div>
    );
  }

  return children;
};

export default PlanGuard;
