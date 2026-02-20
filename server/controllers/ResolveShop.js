import ShopModel from "../models/Shop.model.js";

// export const resolveShop = async (req) => {
//   const MAIN_DOMAIN = "onlineshop4u.in";

//   const hostname = req.headers["x-tenant-host"];
//   const shopUsername = req.headers["x-tenant-path"];

//   console.log(shopUsername,hostname)

//   if (!hostname) return null;

//   const isLocalhost =
//     hostname === "localhost" ||
//     hostname.startsWith("127.0.0.1");

//   const isMainDomain = hostname === MAIN_DOMAIN;

//   // Custom domain
//   if (!isLocalhost && !isMainDomain) {
//     return await ShopModel.findOne({ customDomain: hostname });
//   }

//   // Path-based
//   if (shopUsername) {
//     return await ShopModel.findOne({ shopUsername });
//   }

//   return null;
// };
export const resolveShop = async (req) => {
  const MAIN_DOMAIN = "onlineshop4u.in";

  // 🔥 fallback to real host if header missing
  let hostname =
    req.headers["x-tenant-host"] ||
    req.hostname ||
    "";

  let shopUsername = req.headers["x-tenant-path"];

  // 🔥 normalize hostname
  hostname = hostname
    .toLowerCase()
    .replace(/^www\./, "")
    .split(":")[0]; // remove port

  const isLocalhost =
    hostname === "localhost" ||
    hostname.startsWith("127.0.0.1");

  const isMainDomain =
    hostname === MAIN_DOMAIN;

  console.log("Resolved:", { hostname, shopUsername });

  /* ------------ CUSTOM DOMAIN ------------ */
  if (!isLocalhost && !isMainDomain) {
    const shop = await ShopModel.findOne({
      customDomain: hostname,
    });

    if (shop) return shop;
  }

  /* ------------ PATH-BASED ------------ */
  if (shopUsername) {
    const shop = await ShopModel.findOne({
      shopUsername,
    });

    if (shop) return shop;
  }

  /* ------------ FAIL SAFE ------------ */
  return null;
};
