import nodemailer from "nodemailer";
import { buildTicketClosedEmail } from "../templates/ticketClosedEmail.js";
let transporter;
const getTransporter = () => {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } =
    process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS)
    throw new Error("SMTP configuration is incomplete.");
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: String(SMTP_SECURE).toLowerCase() === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
};
export const sendTicketClosedEmail = (ticket) => {
  if (!ticket.customer?.email) throw new Error("Ticket has no customer email.");
  const mail = buildTicketClosedEmail(ticket);
  return getTransporter().sendMail({
    from: `\"${process.env.SUPPORT_FROM_NAME || "OnlineShop4U Support"}\" <${process.env.SUPPORT_FROM_EMAIL || process.env.SMTP_USER}>`,
    to: ticket.customer.email,
    replyTo:
      process.env.SUPPORT_REPLY_TO ||
      process.env.SUPPORT_FROM_EMAIL ||
      process.env.SMTP_USER,
    ...mail,
  });
};
export const verifySupportEmailConnection = () => getTransporter().verify();
