// import fs from "fs";
// import path from "path";
// import PDFDocument from "pdfkit";
// import nodemailer from "nodemailer";

// export const generateInvoice = async (subscription, user) => {
//   const doc = new PDFDocument({ margin: 50 });

//   // File path
//   const filePath = `invoices/${subscription.invoiceNumber}.pdf`;
//   doc.pipe(fs.createWriteStream(filePath));

//   // ---------------- HEADER ----------------
//   doc
//     .fontSize(22)
//     .fillColor("#1f2937") // dark gray
//     .text("INVOICE", { align: "center" })
//     .moveDown(0.5);

//   doc
//     .moveTo(50, doc.y)
//     .lineTo(550, doc.y)
//     .strokeColor("#4f46e5")
//     .stroke();

//   doc.moveDown();

//   // ---------------- CUSTOMER INFO ----------------
//   doc.fontSize(12).fillColor("#111827");
//   doc.text(`Invoice No   : ${subscription.invoiceNumber}`);
//   doc.text(`Customer     : ${user.firstname}`);
//   doc.text(`Email        : ${user.email}`);
//   doc.text(`Plan         : ${subscription.planName}`);
//   doc.text(`Duration     : ${subscription.duration}`);
//   doc.text(`Join Date    : ${subscription.startDate}`);
//   doc.text(`Expire Date  : ${subscription.endDate}`);
//   doc.moveDown(1.5);

//   // ---------------- PRICE DETAILS ----------------
//   doc
//     .fontSize(14)
//     .fillColor("#1f2937")
//     .text("Price Breakdown", { underline: true })
//     .moveDown(0.8);

//   // Table-like alignment
//   const priceX = 400; // right column
//   doc.fontSize(12).fillColor("#374151");
//   doc.text("Base Price", 60, doc.y);
//   doc.text(`${subscription.basePrice || 0}`, priceX, doc.y - 15, {
//     align: "right",
//   });

//   doc.text("GST (18%)", 60, doc.y + 10);
//   doc.text(`${subscription.gst || 0}`, priceX, doc.y - 5, {
//     align: "right",
//   });

//   doc.moveDown(1);

//   doc
//     .font("Helvetica-Bold")
//     .fontSize(13)
//     .fillColor("#111827")
//     .text("TOTAL", 60, doc.y);
//   doc.text(`${subscription.amount}`, priceX, doc.y - 15, {
//     align: "right",
//   });
//   doc.font("Helvetica").moveDown(2);

//   // ---------------- FOOTER ----------------
//   doc
//     .fontSize(10)
//     .fillColor("#6b7280")
//     .text("Thank you for your purchase!", { align: "center" })
//     .moveDown(0.5);

//   doc
//     .fontSize(9)
//     .fillColor("#9ca3af")
//     .text("www.onlineshop4u.in", { align: "center" });

//   doc.end();

//   return filePath;
// };
// import fs from "fs";
// import path from "path";
// import PDFDocument from "pdfkit";
// import nodemailer from "nodemailer";
// import { fileURLToPath } from "url";
// // === Path setup ===
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// export const generateInvoice = async (subscription, user) => {
//   const doc = new PDFDocument({ margin: 50 });

//   // File path
//   const filePath = `invoices/${subscription.invoiceNumber}.pdf`;
//   doc.pipe(fs.createWriteStream(filePath));

//   // ---------------- WATERMARK ----------------
//   const logoPath = path.join(__dirname, "..", "client", "public", "shop4ufav.png"); // Place your logo here
//   console.log(logoPath)
//   if (fs.existsSync(logoPath)) {
//     doc.opacity(0.08); // light transparency
//     doc.image(
//       logoPath,
//       doc.page.width / 2 - 150, // center X
//       doc.page.height / 2 - 150, // center Y
//       { width: 300 }
//     );
//     doc.opacity(1); // reset opacity for rest
//   } else {
//     // fallback text watermark
//     doc.opacity(0.05).fontSize(80).fillColor("#4f46e5").text("ONLINESHOP4U", 100, 300, {
//       angle: 45,
//       align: "center",
//     });
//     doc.opacity(1);
//   }

//   // ---------------- HEADER STRIP ----------------
//   doc.rect(0, 0, doc.page.width, 100).fill("#4f46e5");

//   if (fs.existsSync(logoPath)) {
//     doc.image(logoPath, 60, 25, { width: 60 });
//   }

//   doc
//     .fillColor("#ffffff")
//     .fontSize(24)
//     .font("Helvetica-Bold")
//     .text("INVOICE", 0, 40, { align: "right" });

//   doc.moveDown(3);

//   // ---------------- CUSTOMER INFO ----------------
//   doc
//     .roundedRect(50, 120, 500, 120, 8)
//     .stroke("#e5e7eb");

//   doc
//     .fillColor("#111827")
//     .fontSize(12)
//     .text(
//       `Invoice No : ${subscription.invoiceNumber}\n` +
//         `Customer   : ${user.firstname}\n` +
//         `Email      : ${user.email}\n` +
//         `Plan       : ${subscription.planName}\n` +
//         `Duration   : ${subscription.duration}\n` +
//         `Join Date  : ${new Date(subscription.startDate).toLocaleDateString("en-IN")}\n` +
//         `Expire Date: ${new Date(subscription.endDate).toLocaleDateString("en-IN")}`,
//       60,
//       130
//     );

//   doc.moveDown(8);

//   // ---------------- PRICE TABLE ----------------
//   doc.font("Helvetica-Bold").fontSize(14).fillColor("#1f2937").text("Price Breakdown").moveDown(0.5);

//   let tableTop = doc.y;
//   const itemX = 60;
//   const priceX = 500;

//   // Table Header
//   doc
//     .fontSize(12)
//     .fillColor("#ffffff")
//     .rect(itemX, tableTop, 490, 25)
//     .fill("#4f46e5");

//   doc.fillColor("#ffffff").text("Description", itemX + 5, tableTop + 7);
//   doc.text("Amount", priceX, tableTop + 7, { align: "right" });

//   // Table Rows
//   doc.fillColor("#374151").font("Helvetica").fontSize(12);
//   let y = tableTop + 35;

//   doc.text("Base Price", itemX + 5, y);
//   doc.text(`₹ ${subscription.basePrice || 0}`, priceX, y, { align: "right" });

//   y += 20;
//   doc.text("GST (18%)", itemX + 5, y);
//   doc.text(`₹ ${subscription.gst || 0}`, priceX, y, { align: "right" });

//   // TOTAL Row Highlight
//   y += 30;
//   doc.rect(itemX, y, 490, 25).fill("#f3f4f6");

//   doc.fillColor("#111827").font("Helvetica-Bold");
//   doc.text("TOTAL", itemX + 5, y + 7);
//   doc.text(`₹ ${subscription.amount}`, priceX, y + 7, { align: "right" });

//   doc.moveDown(6);

//   // ---------------- FOOTER ----------------
//   doc
//     .fontSize(10)
//     .fillColor("#6b7280")
//     .text("Thank you for your purchase!", { align: "center" })
//     .moveDown(0.3);

//   doc
//     .fontSize(9)
//     .fillColor("#9ca3af")
//     .text("www.onlineshop4u.in | support@onlineshop4u.in", { align: "center" })
//     .moveDown(0.5);

//   doc
//     .fontSize(9)
//     .fillColor("#6b7280")
//     .text("Powered by Aristostech India Private Limited", { align: "center" });

//   doc.end();

//   return filePath;
// };

// export const sendEmailWithInvoice = async (user, invoicePath) => {
//   const transporter = nodemailer.createTransport({
//     host: process.env.MAIL_HOST,
//     port: process.env.MAIL_PORT,
//     auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS }
//   });

//   await transporter.sendMail({
//     from: process.env.MAIL_FROM,
//     to: user.email,
//     subject: "Your Subscription Invoice",
//     text: "Thanks for your purchase. Invoice attached.",
//     attachments: [{ filename: invoicePath.split("/").pop(), path: invoicePath }]
//   });
// };
import fs from "fs";
import path from "path";
import PDFDocument from "pdfkit";
import nodemailer from "nodemailer";
import { fileURLToPath } from "url";

// === Path setup ===
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// export const generateInvoice = async (subscription, user) => {
//   const doc = new PDFDocument({ margin: 50, size: "A4" });

//   const filePath = `Invoice-${subscription.username}.pdf`;
//   doc.pipe(fs.createWriteStream(filePath));

//   // ---------------- WATERMARK ----------------
//   const watermarkPath = path.join(__dirname, "../public/Shop4u.png");
//   const wmWidth = 300;
//   const wmX = (doc.page.width - wmWidth) / 2;
//   const wmY = (doc.page.height - wmWidth) / 2;

//   doc.opacity(0.08).image(watermarkPath, wmX, wmY, { width: wmWidth });
//   doc.opacity(1);

//   // ---------------- OUTER BORDER BOX ----------------
//   const borderMargin = 30;
//   const borderWidth = doc.page.width - borderMargin * 2;
//   const borderHeight = doc.page.height - borderMargin * 2;

//   doc
//     .rect(borderMargin, borderMargin, borderWidth, borderHeight)
//     .strokeColor("#d1d5db")
//     .lineWidth(1)
//     .stroke();

//   // ---------------- HEADER WITH LOGO ----------------
//   const logoPath = path.join(__dirname, "../public/Shop4u.png");

//   // const logoSize = 'auto';

//   // Logo left
//   // doc.image(logoPath, 'auto', 50, { width: logoSize, height: logoSize });
//   // Logo (keep aspect ratio)
//   doc.image(logoPath, 60, 50, { width: 180});
//   // Title right
//   doc.fontSize(15).fillColor("#4c4c4c").text("Subscription Invoice", -60, 50, {
//     align: "right",
//   });

//   doc.moveDown(3);

//   // ---------------- CUSTOMER INFO ----------------
//   // Dates
//   const joiningDate = new Date(subscription.startate || Date.now());
//   const expiryDate = new Date(subscription.endDate);
//   expiryDate.setMonth(
//     expiryDate.getMonth() + (subscription.durationMonths || 1)
//   );

//   doc
//     .fontSize(12)
//     .fillColor("#374151")
//     .text(`Invoice No  : ${subscription.invoiceNumber}`, 60, 130)
//     .text(`Joining Date:  ${joiningDate.toLocaleDateString("en-IN")}`)
//     .text(`Expire Date:  ${expiryDate.toLocaleDateString("en-IN")}`)
//     .moveDown();

//   doc.text(`Billed To: ${user.firstname}`);
//   doc.text(`Email: ${user.email}`);
//   doc.moveDown(2);
//   // ---------------- PLAN DETAILS ----------------
//   doc
//     .fontSize(14)
//     .fillColor("#111827")
//     .text("Plan Summary", { underline: true })
//     .moveDown();

//   doc
//     .fontSize(12)
//     .fillColor("#374151")
//     .text(`Plan: ${subscription.planName}`)
//     .text(`Duration: ${subscription.duration}`)
//     .text(`Amount: Rs${subscription.amount}`)
//     .moveDown(1);

//   // ---------------- FOOTER ----------------
//   const footerY = doc.page.height - 120;

//   doc.rect(borderMargin, footerY - 20, borderWidth, 100).fill("#f9fafb");

//   doc
//     .moveTo(60, footerY - 25)
//     .lineTo(doc.page.width - 60, footerY - 25)
//     .strokeColor("#d1d5db")
//     .lineWidth(0.5)
//     .stroke();

//   doc.fillColor("#374151").fontSize(10);
//   doc.text("Thank you for your purchase!", 0, footerY, { align: "center" });

//   doc
//     .fontSize(9)
//     .fillColor("#6b7280")
//     .text("www.onlineshop4u.in | support@onlineshop4u.in", 0, footerY + 15, {
//       align: "center",
//     });

//   doc
//     .fontSize(9)
//     .fillColor("#374151")
//     .text("Powered by Aristostech India Private Limited", 0, footerY + 30, {
//       align: "center",
//     });

//   // ---------------- END ----------------
//   doc.end();

//   return filePath;
// };

// ---------------- EMAIL SENDER ----------------


export const generateInvoice = async (subscription, user) => {
  const doc = new PDFDocument({ margin: 40, size: "A4" });

  const filePath = path.join(
    "invoices",
    `invoice_${subscription.username}.pdf`
  );
  doc.pipe(fs.createWriteStream(filePath));

  // === COLORS ===
  const brandColor = "#6b21a8"; // purple
  const headerBg = "#f3f4f6"; // light gray
  const borderColor = "#d1d5db"; // gray-300

  // === HEADER ===
  const logoPath = path.join(__dirname, "../public/Shop4u.png");
  if (fs.existsSync(logoPath)) {
    doc.image(logoPath, 40, 20, { width: 80 });
  }

  doc
    .fillColor(brandColor)
    .fontSize(15)
    .text("Subscription Invoice", 0, 100, { align: "right" });

  doc.moveDown(0);

  // === INVOICE DETAILS ===
  const invoiceDetails = [
    ["Invoice No", subscription.invoiceNumber],
    ["Joining Date", new Date(subscription.startDate).toLocaleDateString()],
    ["Expire Date", new Date(subscription.endDate).toLocaleDateString()],
    ["Billed To", user?.firstname || "N/A"],
    ["Email", user?.email || "N/A"],
  ];

  let startY = 120;
  doc.fontSize(13).fillColor("black").text("Invoice Details", 40, startY);
  startY += 20;

  // Table
  invoiceDetails.forEach((row, i) => {
    doc
      .rect(40, startY, 150, 25)
      .strokeColor(borderColor)
      .lineWidth(0.5)
      .stroke()
      .fill(headerBg)
      .fillColor("black")
      .text(row[0], 50, startY + 7);

    doc
      .rect(190, startY, 350, 25)
      .strokeColor(borderColor)
      .lineWidth(0.5)
      .stroke()
      .fill("white")
      .fillColor("black")
      .text(row[1], 200, startY + 7);

    startY += 25;
  });

  startY += 40;

  // === PLAN SUMMARY TABLE ===
  doc.fontSize(13).fillColor("black").text("Plan Summary", 40, startY);
  startY += 20;

  const planTableHeader = ["Plan", "Duration", "Amount"];
  const planTableData = [
    [
      subscription.planName || "N/A",
      subscription.duration || "N/A",
      `₹${subscription.amount}`,
    ],
  ];

  let colX = [40, 240, 400];
  let colW = [200, 160, 140];

  // Header row
  planTableHeader.forEach((header, i) => {
    doc
      .rect(colX[i], startY, colW[i], 25)
      .strokeColor(borderColor)
      .lineWidth(0.5)
      .stroke()
      .fill(headerBg)
      .fillColor("black")
      .text(header, colX[i] + 10, startY + 7);
  });

  startY += 25;

  // Data row
  planTableData[0].forEach((val, i) => {
    doc
      .rect(colX[i], startY, colW[i], 25)
      .strokeColor(borderColor)
      .lineWidth(0.5)
      .stroke()
      .fill("white")
      .fillColor("black")
      .text(val, colX[i] + 10, startY + 7);
  });

  // === FOOTER ===
  doc.fontSize(10).fillColor("gray");
  doc.text(
    "Powered by Aristostech India Private Limited",
    0,
    doc.page.height - 50,
    { align: "center" }
  );

  doc.end();
  return filePath;
};



export const sendEmailWithInvoice = async (user, invoicePath) => {
  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: process.env.MAIL_PORT,
    auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS },
  });

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: user.email,
    subject: "Your Subscription Invoice",
    text: "Thanks for your purchase. Invoice attached.",
    attachments: [{ filename: path.basename(invoicePath), path: invoicePath }],
  });
};
