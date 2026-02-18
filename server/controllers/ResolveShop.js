import ShopModel from "../models/Shop.model.js";

// export async function resolveShop(req) {
//   const host = req.headers.host?.replace(/^www\./, "").toLowerCase();
//   const { shopUsername } = req.params;

//   const MAIN_DOMAIN = "onlineshop4u.in";

//   if (shopUsername) {
//     return ShopModel.findOne({ shopUsername });
//   }

//   if (host && host !== MAIN_DOMAIN && !host.includes("localhost")) {
//     return ShopModel.findOne({ customDomain: host });
//   }

//   return null;
// }

export const resolveShop = async (req) => {
  const hostname = req.hostname.replace(/^www\./, "").toLowerCase();
  const { shopUsername } = req.params;

  const MAIN_DOMAIN = "onlineshop4u.in";

  if (hostname !== MAIN_DOMAIN && hostname !== "localhost") {
    // Custom domain
    return await ShopModel.findOne({ customDomain: hostname });
  }

  if (shopUsername) {
    return await ShopModel.findOne({ shopUsername });
  }

  return null;
};
