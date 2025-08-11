import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

// Validate credentials on startup
const validateCredentials = () => {
  const requiredVars = [
    'CCAVENUE_MERCHANT_ID',
    'CCAVENUE_ACCESS_CODE',
    'CCAVENUE_WORKING_KEY'
  ];

  requiredVars.forEach(varName => {
    if (!process.env[varName]) {
      throw new Error(`Missing ${varName} in environment variables`);
    }
  });

  if (!/^[0-9A-F]{32}$/i.test(process.env.CCAVENUE_WORKING_KEY)) {
    throw new Error('CCAVENUE_WORKING_KEY must be 32-character hexadecimal');
  }
};

validateCredentials();

export const CCAVENUE_CONFIG = {
  merchantId: process.env.CCAVENUE_MERCHANT_ID.trim(),
  accessCode: process.env.CCAVENUE_ACCESS_CODE.trim(),
  workingKey: process.env.CCAVENUE_WORKING_KEY.trim(),
  apiUrl: process.env.NODE_ENV === 'production'
    ? 'https://secure.ccavenue.com'
    : 'https://test.ccavenue.com',
  redirectUrl: process.env.CCAVENUE_REDIRECT_URL
};

// Encryption Utilities
export const encryptCCAvenueData = (plainText) => {
  try {
    // 1. Validate input
    if (!plainText || typeof plainText !== 'string') {
      throw new Error('Invalid plaintext for encryption');
    }

    // 2. Initialize crypto
    const key = Buffer.from(CCAVENUE_CONFIG.workingKey, 'hex');
    const iv = Buffer.alloc(16, 0);

    // 3. AES-128-CBC Encryption
    const cipher = crypto.createCipheriv('aes-128-cbc', key, iv);
    let encrypted = cipher.update(plainText, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    // 4. Double URL Encoding (Critical for CCAvenue)
    const doubleEncoded = encodeURIComponent(encodeURIComponent(encrypted));

    // Debug log (remove in production)
    console.log('Encryption Debug:', {
      inputLength: plainText.length,
      encryptedLength: encrypted.length,
      finalLength: doubleEncoded.length,
      startsWith: doubleEncoded.substring(0, 3) // Should be "%25"
    });

    return doubleEncoded;
  } catch (error) {
    console.error('Encryption Error:', {
      error: error.message,
      workingKey: CCAVENUE_CONFIG.workingKey?.substring(0, 3) + '...'
    });
    throw new Error('Payment encryption failed');
  }
};