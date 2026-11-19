import axios from "axios";

const CRM_API_URL = process.env.CRM_API_URL;
const CRM_API_SECRET = process.env.CRM_API_SECRET;

const crmSupportApi = axios.create({
  baseURL: `${CRM_API_URL}/api/integrations/support`,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    "x-integration-secret": CRM_API_SECRET,
  },
});

export const createCrmSupportTicket = async (payload) => {
  const { data } = await crmSupportApi.post("/tickets", payload);
  return data;
};

export const getCrmSupportTickets = async (payload) => {
  const { data } = await crmSupportApi.post("/tickets/list", payload);
  return data;
};

export const getCrmSupportTicket = async (payload) => {
  const { data } = await crmSupportApi.post("/tickets/details", payload);
  return data;
};

export const replyCrmSupportTicket = async (payload) => {
  const { data } = await crmSupportApi.post("/tickets/reply", payload);
  return data;
};

const crmApi = axios.create({
  baseURL: process.env.CRM_API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    "x-integration-secret": process.env.CRM_API_SECRET,
  },
});

export const getCrmSupportCustomer = async ({
  externalUserId,
  externalShopId,
}) => {
  const { data } = await crmApi.post(
    "/api/integrations/support/resolve-customer",
    {
      externalUserId: String(externalUserId),
      externalShopId: String(externalShopId),
    },
  );

  return data.customer;
};
