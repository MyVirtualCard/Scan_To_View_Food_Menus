import fs from "fs";
import path from "path";
import PDFDocument from "pdfkit";
import nodemailer from "nodemailer";

export const generateInvoice = async (subscription, user) => {
  const dir = path.join(process.cwd(), "invoices");
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
  const filename = `invoice_${subscription._id}.pdf`;
  const filePath = path.join(dir, filename);

  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(filePath));
  doc.fontSize(18).text("Invoice", { underline:true });
  doc.moveDown();
  doc.text(`User: ${user.firstname} (${user.email})`);
  doc.text(`Plan: ${subscription.planName} (${subscription.duration})`);
  doc.text(`Amount: ₹${subscription.amount}`);
  doc.text(`Payment Method: ${subscription.paymentMethod}`);
  doc.text(`Start: ${new Date(subscription.startDate).toDateString()}`);
  doc.text(`End: ${new Date(subscription.endDate).toDateString()}`);
  doc.end();

  return filePath;
};

export const sendEmailWithInvoice = async (user, invoicePath) => {
  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: process.env.MAIL_PORT,
    auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS }
  });

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: user.email,
    subject: "Your Subscription Invoice",
    text: "Thanks for your purchase. Invoice attached.",
    attachments: [{ filename: invoicePath.split("/").pop(), path: invoicePath }]
  });
};
