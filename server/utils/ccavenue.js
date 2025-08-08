// // utils/ccavenue.js
// import crypto from 'crypto';

// const WORKING_KEY = process.env.CCAVENUE_WORKING_KEY;
// if (!WORKING_KEY || WORKING_KEY.length !== 32) {
//   throw new Error(`Invalid WORKING_KEY: Must be exactly 32 characters`);
// }

// const iv = Buffer.from('0000000000000000'); // 16 bytes IV (fixed)

// export function encrypt(plainText) {

//   const cipher = crypto.createCipheriv('aes-256-cbc', WORKING_KEY, iv);
//   let encrypted = cipher.update(plainText, 'utf8', 'hex');
//   encrypted += cipher.final('hex');
//   return encrypted;
// }

// export function decrypt(encryptedText) {
//   const decipher = crypto.createDecipheriv('aes-256-cbc', WORKING_KEY, iv);
//   let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
//   decrypted += decipher.final('utf8');
//   return decrypted;
// }
// utils/ccavenue.js
import crypto from 'crypto';

const WORKING_KEY = process.env.CCAVENUE_WORKING_KEY;

if (!WORKING_KEY || WORKING_KEY.length !== 32) {
  throw new Error('CCAvenue WORKING_KEY must be 32 characters long.');
}

// CCAvenue requires a 16-byte IV filled with zeros
const IV = Buffer.alloc(16, 0); 

export function encrypt(plainText) {
  try {
    if (!plainText) throw new Error('Plain text cannot be empty.');

    const cipher = crypto.createCipheriv('aes-256-cbc', WORKING_KEY, IV);
    let encrypted = cipher.update(plainText, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return encrypted;
  } catch (error) {
    console.error('Encryption failed:', error);
    throw new Error('Failed to encrypt data for CCAvenue.');
  }
}

/**
 * Decrypt CCAvenue payment response
 * @param {string} encryptedText - The encrypted response from CCAvenue
 * @returns {string} Decrypted string
 */
export function decrypt(encryptedText) {
  try {
    if (!encryptedText || typeof encryptedText !== 'string') {
      throw new Error('Encrypted text must be a non-empty string');
    }

    const decipher = crypto.createDecipheriv('aes-256-cbc', WORKING_KEY, IV);
    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  } catch (error) {
    console.error('Decryption error:', error);
    throw new Error('Failed to decrypt data. Possible invalid key or corrupted data.');
  }
}

/**
 * Verify the checksum from CCAvenue response
 * @param {Object} responseData - The decrypted response data
 * @returns {boolean} True if checksum is valid
 */
export function verifyChecksum(responseData) {
  try {
    if (!responseData || typeof responseData !== 'object') {
      return false;
    }

    const { order_id, tracking_id, bank_ref_no, order_status, checksum } = responseData;
    const verificationString = [
      order_id,
      tracking_id,
      bank_ref_no,
      order_status,
      WORKING_KEY
    ].join('|');

    const generatedChecksum = crypto
      .createHash('sha256')
      .update(verificationString)
      .digest('hex');

    return generatedChecksum === checksum;
  } catch (error) {
    console.error('Checksum verification error:', error);
    return false;
  }
}

export default {
  encrypt,
  decrypt,
  verifyChecksum
};