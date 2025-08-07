
import PaymentModel from '../models/Payment.model.js';
import { encrypt,decrypt } from '../utils/ccavenue.js';


const ACCESS_CODE = process.env.CCAVENUE_ACCESS_CODE;
const MERCHANT_ID = process.env.CCAVENUE_MERCHANT_ID;
const REDIRECT_URL = process.env.CCAVENUE_REDIRECT_URL;
const PAYMENT_URL = 'https://secure.ccavenue.com/transaction/transaction.do?command=initiateTransaction';

// Initiate Payment Request
export let initiatePayment = async (req, res) => {
    try {
        const { plan, amount, user } = req.body;
        const orderId = `ORD_${Date.now()}`;

        // Save in DB as Pending
        await PaymentModel.create({
            userId: user.id,
            plan,
            amount,
            orderId,
            status: 'Pending'
        });

        const data = {
            merchant_id: MERCHANT_ID,
            order_id: orderId,
            currency: 'INR',
            amount: amount,
            redirect_url: REDIRECT_URL,
            cancel_url: REDIRECT_URL,
            language: 'EN',
            billing_name: user.name,
            billing_email: user.email,
            billing_tel: user.phone,
        };

        const encRequest = encrypt(new URLSearchParams(data).toString());

        res.json({ encRequest, access_code: ACCESS_CODE, payment_url: PAYMENT_URL });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error initiating payment' });
    }
};

// Payment Callback Handler
export let paymentCallback = async (req, res) => {
    try {
        const encryptedResponse = req.body.encResp;
        const decryptedResponse = decrypt(encryptedResponse);

        const responseParams = new URLSearchParams(decryptedResponse);
        const orderId = responseParams.get('order_id');
        const orderStatus = responseParams.get('order_status');
        const trackingId = responseParams.get('tracking_id');

        const payment = await PaymentModel.findOne({ orderId });

        if (!payment) return res.status(404).send('Payment not found');

        payment.status = orderStatus === 'Success' ? 'Success' : 'Failed';
        payment.transactionId = trackingId;
        payment.paymentData = Object.fromEntries(responseParams.entries());

        await payment.save();

        // Redirect to success/failure page
        return res.redirect(`/payment-status?status=${orderStatus}`);

    } catch (err) {
        console.error(err);
        res.status(500).send('Payment callback error');
    }
};
