const esc = (v = "") =>
  String(v).replace(
    /[&<>\\"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '\\"': "&quot;",
        "'": "&#39;",
      })[c],
  );
export const buildTicketClosedEmail = (ticket) => {
  const name = esc(ticket.customer?.name || "Customer");
  const id = esc(ticket.caseId);
  const subject = esc(ticket.subject);
  const category = esc(ticket.category?.replaceAll("_", " ") || "Support");
  const resolution = esc(
    ticket.resolution?.summary || "Your support request has been closed.",
  );
  const app = esc(process.env.APP_NAME || "OnlineShop4U");
  const email = esc(
    process.env.SUPPORT_FROM_EMAIL ||
      process.env.SMTP_USER ||
      "support@onlineshop4u.in",
  );
  return {
    subject: `[${ticket.caseId}] Your OnlineShop4U support case is closed`,
    text: `Dear ${ticket.customer?.name || "Customer"},\n\nYour case ${ticket.caseId} is closed.\nSubject: ${ticket.subject}\nCategory: ${ticket.category}\nResolution: ${ticket.resolution?.summary || "Your support request has been closed."}\n\nFor further help, contact ${email} and mention ${ticket.caseId}.\n\nRegards,\n${process.env.APP_NAME || "OnlineShop4U"} Support Team`,
    html: `<!doctype html><html><body style="margin:0;padding:24px;background:#f4f7f1;font-family:Arial,sans-serif;color:#1f2937"><div style="max-width:620px;margin:auto;background:#fff;border:1px solid #e5eadf;border-radius:16px;overflow:hidden"><header style="padding:24px;background:#477d08;color:#fff"><small>${app} SUPPORT</small><h2>Your support case is closed</h2></header><main style="padding:26px"><p>Dear ${name},</p><p>Your support request has been marked as closed by our support team.</p><div style="padding:18px;background:#f7faf3;border:1px solid #e5eadf;border-radius:12px"><small>CASE ID</small><h2 style="color:#477d08">${id}</h2><small>SUBJECT</small><p><b>${subject}</b></p><small>CATEGORY</small><p style="text-transform:capitalize">${category}</p><small>RESOLUTION</small><p>${resolution}</p></div><p>If you still need assistance, reply to this email or contact <a href="mailto:${email}">${email}</a>. Mention your case ID.</p><p>Regards,<br><b>${app} Support Team</b></p></main></div></body></html>`,
  };
};
