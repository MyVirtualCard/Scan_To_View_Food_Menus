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

// export const getCrmSupportTickets = async (payload) => {
//   const { data } = await crmSupportApi.post("/tickets/list", payload);
//   return data;
// };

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

const CRM_SUPPORT_PATH = "/api/integrations/support/admin/tickets";

const crmClient = axios.create({
  baseURL: CRM_API_URL,
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Validate integration configuration
const validateConfig = () => {
  if (!CRM_API_URL) {
    throw new Error("CRM_API_URL is missing in environment variables.");
  }

  if (!CRM_API_SECRET) {
    throw new Error("CRM_API_SECRET is missing in environment variables.");
  }
};

// Common CRM request
const crmRequest = async ({ method, url, params, data }) => {
  validateConfig();

  try {
    const response = await crmClient.request({
      method,
      url,
      params,
      data,
      headers: {
        "x-integration-secret": CRM_API_SECRET,
      },
    });

    return response.data;
  } catch (error) {
    const status = error.response?.status;

    const message =
      error.response?.data?.message ||
      error.message ||
      "CRM service request failed.";

    console.error("CRM Support API Error:", {
      status,
      message,
      path: url,
      method,
    });

    const serviceError = new Error(message);
    serviceError.statusCode =
      status === 400 || status === 404 || status === 409
        ? status
        : status === 401 || status === 403
          ? 502
          : status === 429
            ? 503
            : 502;

    throw serviceError;
  }
};

// GET all tickets
export const getCrmSupportTickets = async (params = {}) => {
  return crmRequest({
    method: "GET",
    url: CRM_SUPPORT_PATH,
    params,
  });
};

// GET ticket details
export const getCrmSupportTicketById = async (ticketId) => {
  return crmRequest({
    method: "GET",
    url: `${CRM_SUPPORT_PATH}/${encodeURIComponent(ticketId)}`,
  });
};

// UPDATE ticket
export const updateCrmSupportTicket = async (ticketId, payload) => {
  return crmRequest({
    method: "PATCH",
    url: `${CRM_SUPPORT_PATH}/${encodeURIComponent(ticketId)}`,
    data: payload,
  });
};

// SEND customer-visible reply
export const sendCrmSupportReply = async (ticketId, message) => {
  return crmRequest({
    method: "POST",
    url: `${CRM_SUPPORT_PATH}/${encodeURIComponent(ticketId)}/reply`,
    data: { message },
  });
};
