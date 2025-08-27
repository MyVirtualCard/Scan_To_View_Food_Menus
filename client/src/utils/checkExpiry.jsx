// utils/checkExpiry.js
export const checkPlanStatus = (plan) => {
  if (!plan?.subscription) {
    return { expired: true, remaining: 0, noPlan: true };
  }

  const today = new Date();
  const end = new Date(plan?.subscription?.endDate);

  const expired = today > end;
  const remaining = Math.max(
    Math.ceil((end - today) / (1000 * 60 * 60 * 24)),
    0
  );

  return {
    expired,
    remaining,
    noPlan: false,
    planName: plan?.subscription?.planName,
  };
};
