import SupportSequence from "../models/Support/SupportSequence.model.js";
/**
 * Company-scoped monthly case IDs, e.g. OS4U-202611-000001.
 * The atomic increment handles normal concurrent requests. The duplicate-key
 * retry handles the rare race when two requests create a company's first
 * sequence document for a new month at exactly the same time.
 */
export const generateTicketCaseId = async (companyOwner, now = new Date()) => {
  if (!companyOwner) throw new Error("companyOwner is required.");
  const period = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`;

  let doc;
  try {
    doc = await SupportSequence.findOneAndUpdate(
      { companyOwner, period },
      { $inc: { sequence: 1 }, $setOnInsert: { companyOwner, period } },
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );
  } catch (error) {
    if (error?.code !== 11000) throw error;
    doc = await SupportSequence.findOneAndUpdate(
      { companyOwner, period },
      { $inc: { sequence: 1 } },
      { new: true },
    );
  }

  return `OS4U-${period}-${String(doc.sequence).padStart(6, "0")}`;
};
