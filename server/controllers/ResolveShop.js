import ShopModel from "../models/Shop.model.js";
export const resolveShop = async (req) => {
  const MAIN_DOMAIN = "onlineshop4u.in";

  const hostname = req.headers["x-tenant-host"];
  const shopUsername = req.headers["x-tenant-path"];

  if (!hostname) return null;

  const isLocalhost =
    hostname === "localhost" ||
    hostname.startsWith("127.0.0.1");

  const isMainDomain = hostname === MAIN_DOMAIN;

  // Custom domain
  if (!isLocalhost && !isMainDomain) {
    return await ShopModel.findOne({ customDomain: hostname });
  }

  // Path-based
  if (shopUsername) {
    return await ShopModel.findOne({ shopUsername });
  }

  return null;
};
