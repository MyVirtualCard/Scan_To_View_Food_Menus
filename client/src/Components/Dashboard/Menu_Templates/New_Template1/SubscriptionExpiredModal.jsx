import { Crown, Lock } from "lucide-react";

export default function SubscriptionExpiredModal({plan}) {

    const planName = plan?.planName || "Subscription";
const isFreeDemo = planName.toLowerCase() === "free demo";
const daysLeft = Math.max(
  0,
  Math.ceil((new Date(plan.endDate) - new Date()) / (1000 * 60 * 60 * 24))
);
  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/40 backdrop-blur-sm">

      <div className="w-[95%] max-w-lg rounded-sm bg-white p-8 shadow-2xl">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
          <Lock className="text-red-600" size={38} />
        </div>
<h2 className="mt-6 text-3xl font-bold text-gray-900 text-center">
  {isFreeDemo
    ? "Store Temporarily Unavailable"
    : "Service Temporarily Unavailable"}
</h2>

<p className="mt-4 text-center text-gray-600 leading-7">
  {isFreeDemo ? (
    <>
      This store is currently unavailable because its free trial period has
      ended.
      <p className="mt-2 flex items-center justify-center gap-2 text-sm text-gray-500">
  <span>Please check back later</span>

  <span className="flex gap-1">
    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.3s]" />
    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.15s]" />
    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-bounce" />
  </span>
</p>
    </>
  ) : (
    <>
      This store is temporarily unavailable due to an inactive subscription.
      <br />
     <p className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
  <span>Please visit again</span>

  <span className="flex gap-1">
    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.3s]" />
    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.15s]" />
    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-bounce" />
  </span>
</p>
    </>
  )}
</p>



      </div>

    </div>
  );
};