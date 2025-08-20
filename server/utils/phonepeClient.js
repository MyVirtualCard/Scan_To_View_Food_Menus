// utils/phonepeClient.js
import { StandardCheckoutClient, Env } from "pg-sdk-node";
import dotenv from "dotenv";

dotenv.config();

const env = process.env.PHONEPE_ENV === "PRODUCTION" ? Env.PRODUCTION : Env.SANDBOX;

const phonePeClient = StandardCheckoutClient.getInstance(
  process.env.PHONEPE_CLIENT_ID,
  process.env.PHONEPE_CLIENT_SECRET,
  Number(process.env.PHONEPE_CLIENT_VERSION),
  env
);

export default phonePeClient;
