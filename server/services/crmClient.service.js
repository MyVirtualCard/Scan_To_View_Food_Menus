import axios from "axios";

const crmApi = axios.create({
  baseURL: process.env.CRM_API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    "x-integration-secret": process.env.CRM_API_SECRET,
  },
});

export const syncShopWithCRM = async ({ user, shop }) => {
  const response = await crmApi.post("/api/integrations/shop/sync-client", {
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
  });

  return response.data;
};
