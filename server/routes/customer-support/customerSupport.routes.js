import express from "express";

import {
  createCustomerTicket,
  getCustomerTickets,
  getCustomerTicketById,
  replyToCustomerTicket,
} from "../../controllers/customer-support/customerSupport.controller.js";

import { attachSupportCustomer } from "../../middleware/clientSupport.middleware.js";

export default function createCustomerSupportRouter(clientAuthMiddleware) {
  if (typeof clientAuthMiddleware !== "function") {
    throw new Error("Client authentication middleware required.");
  }

  const router = express.Router();

  // Authenticate OnlineShop4U user
  router.use(clientAuthMiddleware);

  // Resolve authenticated user to CRM customer
  router.use(attachSupportCustomer);

  router.post("/tickets", createCustomerTicket);
  router.get("/tickets", getCustomerTickets);
  router.get("/tickets/:id", getCustomerTicketById);
  router.post("/tickets/:id/replies", replyToCustomerTicket);

  return router;
}
