// utils/ccavenue.js
import crypto from 'crypto';

const WORKING_KEY = process.env.CCAVENUE_WORKING_KEY;
if (!WORKING_KEY || WORKING_KEY.length !== 32) {
  throw new Error(`Invalid WORKING_KEY: Must be exactly 32 characters`);
}

const iv = Buffer.from('0000000000000000'); // 16 bytes IV (fixed)

export function encrypt(plainText) {

  const cipher = crypto.createCipheriv('aes-256-cbc', WORKING_KEY, iv);
  let encrypted = cipher.update(plainText, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
}

export function decrypt(encryptedText) {
  const decipher = crypto.createDecipheriv('aes-256-cbc', WORKING_KEY, iv);
  let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}
