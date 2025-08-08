import nodemailer from 'nodemailer';
import UserModel from '../models/UserAuth.model.js';
import PaymentModel from '../models/Payment.model.js';
import { createInvoicePDF } from './pdfService.js'; // Optional for invoice attachment

// Email configuration - using environment variables
const EMAIL_PROVIDER = process.env.EMAIL_PROVIDER || 'smtp';
const FROM_EMAIL = process.env.FROM_EMAIL || 'no-reply@onlineshop4u.in';
const FROM_NAME = process.env.FROM_NAME || 'Online4U Shop';

// Create transporter based on provider
let transporter;
if (EMAIL_PROVIDER === 'sendgrid') {
  transporter = nodemailer.createTransport({
    host: 'smtp.sendgrid.net',
    port: 587,
    secure: false,
    auth: {
      user: 'apikey',
      pass: process.env.SENDGRID_API_KEY,
    },
  });
} else if (EMAIL_PROVIDER === 'mailgun') {
  transporter = nodemailer.createTransport({
    host: process.env.MAILGUN_SMTP_SERVER,
    port: process.env.MAILGUN_SMTP_PORT,
    secure: false,
    auth: {
      user: process.env.MAILGUN_SMTP_LOGIN,
      pass: process.env.MAILGUN_SMTP_PASSWORD,
    },
  });
} else {
  // Default SMTP configuration
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

/**
 * Send payment confirmation email
 * @param {string} userId - User ID
 * @param {object} payment - Payment document
 */
export const sendPaymentConfirmationEmail = async (userId, payment) => {
  try {
    const user = await UserModel.findById(userId);
    if (!user) {
      console.error('User not found for email:', userId);
      return false;
    }

    // Generate invoice (optional)
    const invoiceBuffer = await createInvoicePDF(user, payment);

    // Email content
    const mailOptions = {
      from: `"${FROM_NAME}" <${FROM_EMAIL}>`,
      to: user.email,
      subject: 'Payment Confirmation - Online4U Shop Subscription',
      html: buildPaymentConfirmationEmail(user, payment),
      attachments: [
        {
          filename: `invoice_${payment.orderId}.pdf`,
          content: invoiceBuffer,
          contentType: 'application/pdf',
        },
      ],
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('Payment confirmation email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending payment confirmation email:', error);
    return false;
  }
};

/**
 * Build HTML email template for payment confirmation
 */
const buildPaymentConfirmationEmail = (user, payment) => {
  const planDetails = {
    'Welcome': 'Welcome Plan (₹14,999/year)',
    'Starter': 'Starter Plan (₹7,999/year)',
    'Business': 'Business Plan (₹14,999/year)',
    'Premium': 'Premium Plan (₹24,999/year)',
  };

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Payment Confirmation</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #4CAF50; color: white; padding: 10px; text-align: center; }
        .content { padding: 20px; }
        .footer { margin-top: 20px; font-size: 0.8em; text-align: center; color: #777; }
        .button {
          display: inline-block; padding: 10px 20px; background-color: #4CAF50; 
          color: white; text-decoration: none; border-radius: 5px; margin: 10px 0;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Payment Successful!</h1>
        </div>
        <div class="content">
          <p>Dear ${user.name},</p>
          <p>Thank you for subscribing to Online4U Shop. Your payment has been processed successfully.</p>
          
          <h3>Order Details</h3>
          <p><strong>Order ID:</strong> ${payment.orderId}</p>
          <p><strong>Plan:</strong> ${planDetails[payment.plan]}</p>
          <p><strong>Amount Paid:</strong> ₹${payment.amount.toLocaleString('en-IN')}</p>
          <p><strong>Transaction ID:</strong> ${payment.transactionId}</p>
          <p><strong>Date:</strong> ${new Date(payment.createdAt).toLocaleString()}</p>
          
          <p>You can now access your dashboard and start setting up your online store.</p>
          
          <a href="${process.env.FRONTEND_URL}/dashboard" class="button">Go to Dashboard</a>
          
          <p>If you have any questions, please contact our support team.</p>
        </div>
        <div class="footer">
          <p>© ${new Date().getFullYear()} Online4U Shop. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

/**
 * Send password reset email
 */
export const sendPasswordResetEmail = async (user, resetToken) => {
  try {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    
    const mailOptions = {
      from: `"${FROM_NAME}" <${FROM_EMAIL}>`,
      to: user.email,
      subject: 'Password Reset Request - Online4U Shop',
      html: `
        <p>Hello ${user.name},</p>
        <p>You requested to reset your password. Click the link below to proceed:</p>
        <a href="${resetUrl}">Reset Password</a>
        <p>This link will expire in 1 hour.</p>
        <p>If you didn't request this, please ignore this email.</p>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Password reset email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending password reset email:', error);
    return false;
  }
};

/**
 * Send welcome email (after registration)
 */
export const sendWelcomeEmail = async (user) => {
  try {
    const mailOptions = {
      from: `"${FROM_NAME}" <${FROM_EMAIL}>`,
      to: user.email,
      subject: 'Welcome to Online4U Shop!',
      html: `
        <p>Hello ${user.name},</p>
        <p>Thank you for registering with Online4U Shop.</p>
        <p>To get started, please complete your subscription to access the shop creation features.</p>
        <a href="${process.env.FRONTEND_URL}/plans" class="button">View Subscription Plans</a>
        <p>If you have any questions, feel free to contact our support team.</p>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Welcome email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending welcome email:', error);
    return false;
  }
};

export default {
  sendPaymentConfirmationEmail,
  sendPasswordResetEmail,
  sendWelcomeEmail,
};