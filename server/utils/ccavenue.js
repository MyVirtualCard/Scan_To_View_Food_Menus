import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const WORKING_KEY = process.env.CCAVENUE_WORKING_KEY;
const IV = Buffer.alloc(16, 0); // 16-byte zero-filled IV

if (!WORKING_KEY || WORKING_KEY.length !== 32) {
  throw new Error('Invalid WORKING_KEY: Must be exactly 32 characters');
}

export function encrypt(plainText) {
  try {
    if (!plainText) throw new Error('Plain text cannot be empty');

    const cipher = crypto.createCipheriv('aes-256-cbc', WORKING_KEY, IV);
    let encrypted = cipher.update(plainText, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return encrypted;
  } catch (error) {
    console.error('Encryption failed:', error);
    throw new Error('Payment processing failed - encryption error');
  }
}

export function decrypt(encryptedText) {
  try {
    const decipher = crypto.createDecipheriv('aes-256-cbc', WORKING_KEY, IV);
    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  } catch (error) {
    console.error('Decryption failed:', error);
    throw new Error('Payment processing failed - decryption error');
  }
}

export function verifyChecksum(responseData, workingKey) {
  const { order_id, tracking_id, bank_ref_no, order_status, checksum } = responseData;
  const verificationString = [order_id, tracking_id, bank_ref_no, order_status, workingKey].join('|');
  
  const generatedChecksum = crypto
    .createHash('sha256')
    .update(verificationString)
    .digest('hex');
    
  return generatedChecksum === checksum;
}