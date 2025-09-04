// utils/commission.js
import CommissionRule from "../models/Referel/CommissionRule.model.js";

export const computeCommission = async ({ planName, amount, appliesOn }) => {
  const byPlan = await CommissionRule.findOne({
    scope: "plan",
    planName,
    appliesOn,
    isActive: true,
  }).sort({ createdAt: -1 });

  const global = await CommissionRule.findOne({
    scope: "global",
    appliesOn,
    isActive: true,
  }).sort({ createdAt: -1 });

  const rule = byPlan || global;
  if (!rule) return 0;

  if (rule.type === "percent") return Math.round((amount * rule.value) / 100);
  return Math.min(rule.value, amount); // flat, safety cap
};
