import fs from "fs";
import path from "path";
import PDFDocument from "pdfkit";
import nodemailer from "nodemailer";

export const generateInvoice = async (subscription, user) => {
  const doc = new PDFDocument({ margin: 50 });

  // File path
  const filePath = `invoices/${subscription.invoiceNumber}.pdf`;
  doc.pipe(fs.createWriteStream(filePath));

  // ---------------- HEADER ----------------
  doc
    .fontSize(22)
    .fillColor("#1f2937") // dark gray
    .text("INVOICE", { align: "center" })
    .moveDown(0.5);

  doc
    .moveTo(50, doc.y)
    .lineTo(550, doc.y)
    .strokeColor("#4f46e5")
    .stroke();

  doc.moveDown();

  // ---------------- CUSTOMER INFO ----------------
  doc.fontSize(12).fillColor("#111827");
  doc.text(`Invoice No   : ${subscription.invoiceNumber}`);
  doc.text(`Customer     : ${user.firstname} ${user.lastname}`);
  doc.text(`Email        : ${user.email}`);
  doc.text(`Plan         : ${subscription.planName}`);
  doc.text(`Duration     : ${subscription.duration}`);
  doc.text(`Join Date    : ${subscription.startDate}`);
  doc.text(`Expire Date  : ${subscription.endDate}`);
  doc.moveDown(1.5);

  // ---------------- PRICE DETAILS ----------------
  doc
    .fontSize(14)
    .fillColor("#1f2937")
    .text("Price Breakdown", { underline: true })
    .moveDown(0.8);

  // Table-like alignment
  const priceX = 400; // right column
  doc.fontSize(12).fillColor("#374151");
  doc.text("Base Price", 60, doc.y);
  doc.text(`${subscription.basePrice || 0}`, priceX, doc.y - 15, {
    align: "right",
  });

  doc.text("GST (18%)", 60, doc.y + 10);
  doc.text(`${subscription.gst || 0}`, priceX, doc.y - 5, {
    align: "right",
  });

  doc.moveDown(1);

  doc
    .font("Helvetica-Bold")
    .fontSize(13)
    .fillColor("#111827")
    .text("TOTAL", 60, doc.y);
  doc.text(`${subscription.amount}`, priceX, doc.y - 15, {
    align: "right",
  });
  doc.font("Helvetica").moveDown(2);

  // ---------------- FOOTER ----------------
  doc
    .fontSize(10)
    .fillColor("#6b7280")
    .text("Thank you for your purchase!", { align: "center" })
    .moveDown(0.5);

  doc
    .fontSize(9)
    .fillColor("#9ca3af")
    .text("www.onlineshop4u.in", { align: "center" });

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
