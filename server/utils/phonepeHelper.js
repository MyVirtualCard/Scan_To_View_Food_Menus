import crypto from "crypto";

const SALT_KEY = process.env.PHONEPE_SALT_KEY || "NzNmNGQzM2UtOGYyMC00NTkwLWJmMGMtYzQ3ZGFjMzU4YTQw";
const SALT_INDEX = 1;

export function generateChecksum(payload) {
  const base64Payload = Buffer.from(JSON.stringify(payload)).toString("base64");
  const stringToHash = base64Payload + "/pg/v1/pay" + SALT_KEY;
  const checksum = crypto.createHash("sha256").update(stringToHash).digest("hex") + "###" + SALT_INDEX;
  return { base64Payload, checksum };
}
