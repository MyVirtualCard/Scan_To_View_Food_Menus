import pkg from "whatsapp-web.js";
import qrcode from "qrcode-terminal";

const { Client, LocalAuth } = pkg;

let client;
let ready = false;

export const initWhatsApp = () => {
  client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
      headless: true,
      args: ["--no-sandbox"],
    },
  });

  client.on("qr", (qr) => {
    console.log("Scan this QR in WhatsApp:");
    qrcode.generate(qr, { small: true });
  });

  client.on("ready", () => {
    console.log("WhatsApp ready ✅");
    ready = true;
  });

  client.initialize();
};

export const sendWhatsAppOtp = async (phone, otp) => {
  try {
    if (!ready) {
      console.log("WhatsApp client not ready yet");
      return;
    }

    const cleanPhone = phone.replace(/\D/g, "");
    const number = cleanPhone.startsWith("91") ? cleanPhone : `91${cleanPhone}`;

    const chatId = `${number}@c.us`;

    const message = `🚚 Delivery OTP

Your order delivery verification code is: *${otp}*

Do not share this code.

- OnlineShop4u`;

    await client.sendMessage(chatId, message);

    console.log("OTP sent to:", number);

  } catch (error) {
    console.error("WhatsApp send error:", error.message);
  }
};