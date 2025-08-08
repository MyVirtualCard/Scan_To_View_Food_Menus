import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import PaymentModel from '../models/Payment.model.js';
import UserModel from '../models/UserAuth.model.js';

/**
 * Generate an invoice PDF for a payment
 * @param {object} user - User document
 * @param {object} payment - Payment document
 * @returns {Promise<Buffer>} - PDF buffer
 */
export const createInvoicePDF = async (user, payment) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const buffers = [];
      
      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', reject);

      // Add invoice header
      generateHeader(doc);
      
      // Add customer information
      generateCustomerInformation(doc, user, payment);
      
      // Add invoice content
      generateInvoiceTable(doc, payment);
      
      // Add footer
      generateFooter(doc);
      
      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};

// Helper functions for PDF generation
function generateHeader(doc) {
  doc
    .image(path.join(process.cwd(), 'public', 'logo.png'), 50, 45, { width: 50 })
    .fillColor('#444444')
    .fontSize(20)
    .text('Online4U Shop', 110, 57)
    .fontSize(10)
    .text('123 Business Street', 200, 65, { align: 'right' })
    .text('Mumbai, MH 400001', 200, 80, { align: 'right' })
    .moveDown();
}

function generateCustomerInformation(doc, user, payment) {
  doc
    .fillColor('#444444')
    .fontSize(20)
    .text('Invoice', 50, 160);

  generateHr(doc, 185);

  const customerInformationTop = 200;

  doc
    .fontSize(10)
    .text('Invoice Number:', 50, customerInformationTop)
    .font('Helvetica-Bold')
    .text(payment.orderId, 150, customerInformationTop)
    .font('Helvetica')
    .text('Invoice Date:', 50, customerInformationTop + 15)
    .text(formatDate(payment.createdAt), 150, customerInformationTop + 15)
    .text('Balance Due:', 50, customerInformationTop + 30)
    .text(formatCurrency(payment.amount), 150, customerInformationTop + 30)

    .font('Helvetica-Bold')
    .text(user.name, 300, customerInformationTop)
    .font('Helvetica')
    .text(user.email, 300, customerInformationTop + 15)
    .text(user.phone || 'N/A', 300, customerInformationTop + 30)
    .moveDown();

  generateHr(doc, 252);
}

function generateInvoiceTable(doc, payment) {
  const invoiceTableTop = 330;

  doc.font('Helvetica-Bold');
  generateTableRow(
    doc,
    invoiceTableTop,
    'Item',
    'Description',
    'Amount'
  );
  generateHr(doc, invoiceTableTop + 20);
  doc.font('Helvetica');

  const position = invoiceTableTop + 30;
  
  generateTableRow(
    doc,
    position,
    'Subscription',
    `${payment.plan} Plan (1 Year)`,
    formatCurrency(payment.amount)
  );

  generateHr(doc, position + 20);
  
  doc.font('Helvetica-Bold');
  generateTableRow(
    doc,
    position + 40,
    '',
    'Total Due',
    formatCurrency(payment.amount)
  );
  doc.font('Helvetica');
}

function generateFooter(doc) {
  doc
    .fontSize(10)
    .text('Thank you for your business. Please submit payment within 15 days.', 50, 700, {
      align: 'center',
      width: 500
    })
    .text('If you have any questions, contact us at support@onlineshop4u.in', 50, 730, {
      align: 'center',
      width: 500
    });
}

function generateTableRow(doc, y, item, description, amount) {
  doc
    .fontSize(10)
    .text(item, 50, y)
    .text(description, 150, y)
    .text(amount, 400, y, { width: 100, align: 'right' });
}

function generateHr(doc, y) {
  doc
    .strokeColor('#aaaaaa')
    .lineWidth(1)
    .moveTo(50, y)
    .lineTo(550, y)
    .stroke();
}

function formatCurrency(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

function formatDate(date) {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Optional: Save PDF to file (for debugging)
export const saveInvoiceToFile = async (user, payment, filePath) => {
  const pdfBuffer = await createInvoicePDF(user, payment);
  return new Promise((resolve, reject) => {
    fs.writeFile(filePath, pdfBuffer, (err) => {
      if (err) reject(err);
      else resolve(filePath);
    });
  });
};