// import express from "express";

// import verifySuperAdmin from "../../middleware/verifySuperAdmin.js";
// import {
//   getAllSupportTickets,
//   getSupportTicketDetails,
//   updateSupportTicket,
//   replyToSupportTicket,
// } from "../../controllers/support/superAdminSupport.controller.js";

// const router = express.Router();

// // All routes require super-admin authorization.
// // Authentication middleware must run before this router.

// router.use(verifySuperAdmin);

// // GET all tickets
// router.get("/tickets", getAllSupportTickets);

// // GET ticket details
// router.get("/tickets/:ticketId", getSupportTicketDetails);

// // UPDATE status and priority
// router.patch("/tickets/:ticketId", updateSupportTicket);

// // SEND customer-visible reply
// router.post("/tickets/:ticketId/reply", replyToSupportTicket);

// export default router;

import express from "express";

import {
  getAdminSupportTickets,
  getAdminSupportTicketById,
  updateAdminSupportTicket,
  replyAdminSupportTicket,
} from "../../controllers/support/superAdminSupport.controller.js";

import verifySuperAdmin from "../../middleware/verifySuperAdmin.js";

const router = express.Router();

// All routes are protected by the server-to-server secret.
router.use(verifySuperAdmin);

router.get("/tickets", getAdminSupportTickets);

router.get("/tickets/:ticketId", getAdminSupportTicketById);

router.patch("/tickets/:ticketId", updateAdminSupportTicket);

router.post("/tickets/:ticketId/reply", replyAdminSupportTicket);

export default router;
