export function generateReferralCode(userId) {
  // example: AFF-<shorthash>
  const base = (userId?.toString?.() || Date.now().toString()).slice(-6);
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `AFF-${base}-${random}`;
}
