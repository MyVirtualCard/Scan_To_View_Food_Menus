import crypto from 'crypto';
import { ccavenueConfig } from '../config/ccavenue.config.js';

// Validate and normalize the working key
const normalizeKey = (key) => {
    if (!key) throw new Error('Working key is required');
    
    // CCAvenue requires 16-byte (128-bit) key
    if (key.length < 16) {
        // Pad with zeros if key is too short
        return key.padEnd(16, '0').slice(0, 16);
    } else if (key.length > 16) {
        // Truncate if key is too long
        return key.slice(0, 16);
    }
    return key;
};

export const encrypt = (plainText, workingKey = ccavenueConfig.working_key) => {
    try {
        const normalizedKey = normalizeKey(workingKey);
        const iv = crypto.randomBytes(16);
        const cipher = crypto.createCipheriv('aes-128-cbc', Buffer.from(normalizedKey), iv);
        let encrypted = cipher.update(plainText, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        return `${iv.toString('hex')}:${encrypted}`;
    } catch (error) {
        console.error('Encryption error:', error);
        throw new Error('Failed to encrypt data');
    }
};

export const decrypt = (encryptedText, workingKey = ccavenueConfig.working_key) => {
    try {
        const normalizedKey = normalizeKey(workingKey);
        const [ivHex, encryptedHex] = encryptedText.split(':');
        const iv = Buffer.from(ivHex, 'hex');
        const decipher = crypto.createDecipheriv('aes-128-cbc', Buffer.from(normalizedKey), iv);
        let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        return decrypted;
    } catch (error) {
        console.error('Decryption error:', error);
        throw new Error('Failed to decrypt data');
    }
};