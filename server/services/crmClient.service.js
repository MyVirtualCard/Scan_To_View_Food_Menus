// import axios from "axios";

// const crmApi = axios.create({
//   baseURL: process.env.CRM_API_URL?.replace(/\/+$/, ""),
//   timeout: 15000,
//   headers: {
//     "Content-Type": "application/json",
//     "x-integration-secret": process.env.CRM_API_SECRET,
//   },
// });

// export const syncShopWithCRM = async ({ user, shop }) => {
//   const payload = {
//     externalUserId: String(user?._id || user?.id),
//     externalShopId: String(shop._id),
//     shopName: shop.shopName,
//     email: user?.email,
//     phone: shop.phone || user?.mobilenumber,
//     address: [shop.addressLine1, shop.addressLine2].filter(Boolean).join(", "),
//     city: shop.city,
//     state: shop.state,
//     country: shop.country,
//     zipCode: shop.pincode,
//     website: shop.customDomain || shop.shopUsername,
//   };

//   try {
//     const response = await crmApi.post(
//       "/api/integrations/shop/sync-client",
//       payload,
//     );

//     return response.data;
//   } catch (error) {
//     console.error("CRM shop sync error:", {
//       url: error.config?.baseURL + error.config?.url,
//       status: error.response?.status,
//       response: error.response?.data,
//       message: error.message,
//     });

//     throw error;
//   }
// };

import axios from "axios";

const CRM_API_URL = (process.env.CRM_API_URL || "").replace(/\/+$/, "");
const CRM_API_SECRET = process.env.CRM_API_SECRET;

const crmApi = axios.create({
  baseURL: CRM_API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    "x-integration-secret": CRM_API_SECRET,
  },
});

export const syncShopWithCRM = async ({ user, shop }) => {
  if (!CRM_API_URL) {
    throw new Error("CRM_API_URL is missing in OnlineShop4U backend .env");
  }

  if (!CRM_API_SECRET) {
    throw new Error("CRM_API_SECRET is missing in OnlineShop4U backend .env");
  }

  if (!user?.id && !user?._id) {
    throw new Error("OnlineShop4U user ID is missing");
  }

  if (!shop?._id) {
    throw new Error("Shop ID is missing");
  }

  const payload = {
    externalUserId: String(user._id || user.id),
    externalShopId: String(shop._id),
    shopName: shop.shopName,
    email: user.email,
    phone: shop.phone || user.mobilenumber,
    address: [shop.addressLine1, shop.addressLine2].filter(Boolean).join(", "),
    city: shop.city,
    state: shop.state,
    country: shop.country,
    zipCode: shop.pincode,
    website: shop.customDomain || shop.shopUsername,
  };

  try {
    console.log("Sending shop data to CRM:", {
      externalUserId: payload.externalUserId,
      externalShopId: payload.externalShopId,
      crmUrl: CRM_API_URL,
    });

    const response = await crmApi.post(
      "/api/integrations/shop/sync-client",
      payload,
    );

    console.log("CRM shop sync successful:", response.data);

    return response.data;
  } catch (error) {
    console.error("CRM shop sync failed:", {
      url: `${CRM_API_URL}/api/integrations/shop/sync-client`,
      status: error.response?.status,
      response: error.response?.data,
      message: error.message,
    });

    throw error;
  }
};
