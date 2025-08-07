import crypto from 'crypto';

const WORKING_KEY = process.env.CCAVENUE_WORKING_KEY;

export let encrypt = (plainText) => {
    const cipher = crypto.createCipheriv('aes-128-cbc', WORKING_KEY, WORKING_KEY);
    let encrypted = cipher.update(plainText, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return encrypted;
};

export let decrypt = (encryptedText) => {
    const decipher = crypto.createDecipheriv('aes-128-cbc', WORKING_KEY, WORKING_KEY);
    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
};
