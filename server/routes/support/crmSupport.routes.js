// import express from "express";

// import {
//   getCRMSupportDashboard,
//   getCRMSupportTickets,
//   getCRMSupportTicketById,
//   updateCRMSupportTicket,
//   replyToCRMSupportTicket,
//   resolveCRMSupportTicket,
//   addCRMSupportInternalNote,
// } from "../../controllers/support/crmSupportTicket.controller.js";

// import { protect } from "../../middleware/authMiddleware.js";

// const router = express.Router();

// // Read existing customer tickets
// router.get("/dashboard", protect, getCRMSupportDashboard);
// router.get("/tickets", protect, getCRMSupportTickets);
// router.get("/tickets/:ticketId", protect, getCRMSupportTicketById);

// // CRM actions
// router.patch("/tickets/:ticketId", protect, updateCRMSupportTicket);

// router.post("/tickets/:ticketId/reply", protect, replyToCRMSupportTicket);

// router.post("/tickets/:ticketId/resolve", protect, resolveCRMSupportTicket);

// router.post(
//   "/tickets/:ticketId/internal-note",
//   protect,
//   addCRMSupportInternalNote,
// );

// export default router;

import express from "express";

import {
  getCRMSupportDashboard,
  getCRMSupportTickets,
  getCRMSupportTicketById,
  updateCRMSupportTicket,
  replyToCRMSupportTicket,
  resolveCRMSupportTicket,
  addCRMSupportInternalNote,
} from "../../controllers/support/crmSupportTicket.controller.js";

const router = express.Router();

// CRM Support - no token required
router.get("/dashboard", getCRMSupportDashboard);
router.get("/tickets", getCRMSupportTickets);
router.get("/tickets/:ticketId", getCRMSupportTicketById);

router.patch("/tickets/:ticketId", updateCRMSupportTicket);
router.post("/tickets/:ticketId/reply", replyToCRMSupportTicket);
router.post("/tickets/:ticketId/resolve", resolveCRMSupportTicket);
router.post("/tickets/:ticketId/internal-note", addCRMSupportInternalNote);

export default router;
