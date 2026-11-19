// import {
//   getCrmSupportTickets,
//   getCrmSupportTicketById,
//   updateCrmSupportTicket,
//   sendCrmSupportReply,
// } from "../../services/crmSupport.service.js";

// const ALLOWED_STATUSES = [
//   "open",
//   "assigned",
//   "in_progress",
//   "waiting_customer",
//   "resolved",
//   "closed",
// ];

// const ALLOWED_PRIORITIES = ["low", "medium", "high", "urgent"];

// const sendError = (res, error) => {
//   console.error("Super Admin Support Controller:", error.message);

//   return res.status(error.statusCode || 500).json({
//     success: false,
//     message: error.message || "Something went wrong.",
//   });
// };

// // Validate MongoDB ObjectId format
// const isValidId = (id) => /^[a-f\d]{24}$/i.test(String(id || ""));

// // =====================================================
// // GET ALL SUPPORT TICKETS
// // GET /api/super-admin/support/tickets
// // =====================================================

// export const getAllSupportTickets = async (req, res) => {
//   try {
//     const { status, search, page = 1, limit = 20, priority } = req.query;
//     console.log(req.query);
//     if (status && !ALLOWED_STATUSES.includes(status)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid ticket status.",
//       });
//     }

//     if (priority && !ALLOWED_PRIORITIES.includes(priority)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid ticket priority.",
//       });
//     }

//     const currentPage = Math.max(1, Number(page) || 1);
//     const pageSize = Math.min(100, Math.max(1, Number(limit) || 20));

//     const params = {
//       page: currentPage,
//       limit: pageSize,
//     };

//     if (status) params.status = status;
//     if (priority) params.priority = priority;

//     if (search && String(search).trim()) {
//       params.search = String(search).trim().slice(0, 120);
//     }

//     const result = await getCrmSupportTickets(params);

//     return res.status(200).json({
//       success: true,
//       message: "Support tickets fetched successfully.",
//       data: result?.data ?? result,
//     });
//   } catch (error) {
//     return sendError(res, error);
//   }
// };

// // =====================================================
// // GET SINGLE TICKET
// // GET /api/super-admin/support/tickets/:ticketId
// // =====================================================

// export const getSupportTicketDetails = async (req, res) => {
//   try {
//     const { ticketId } = req.params;

//     if (!isValidId(ticketId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid ticket ID.",
//       });
//     }

//     const result = await getCrmSupportTicketById(ticketId);

//     return res.status(200).json({
//       success: true,
//       message: "Ticket details fetched successfully.",
//       data: result?.data ?? result,
//     });
//   } catch (error) {
//     return sendError(res, error);
//   }
// };

// // =====================================================
// // UPDATE TICKET STATUS / PRIORITY
// // PATCH /api/super-admin/support/tickets/:ticketId
// // =====================================================

// export const updateSupportTicket = async (req, res) => {
//   try {
//     const { ticketId } = req.params;
//     const { status, priority } = req.body;

//     if (!isValidId(ticketId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid ticket ID.",
//       });
//     }

//     const payload = {};

//     if (status !== undefined) {
//       if (!ALLOWED_STATUSES.includes(status)) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid ticket status.",
//         });
//       }

//       payload.status = status;
//     }

//     if (priority !== undefined) {
//       if (!ALLOWED_PRIORITIES.includes(priority)) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid ticket priority.",
//         });
//       }

//       payload.priority = priority;
//     }

//     if (Object.keys(payload).length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Provide a status or priority to update.",
//       });
//     }

//     const result = await updateCrmSupportTicket(ticketId, payload);

//     return res.status(200).json({
//       success: true,
//       message: "Ticket updated successfully.",
//       data: result?.data ?? result,
//     });
//   } catch (error) {
//     return sendError(res, error);
//   }
// };

// // =====================================================
// // SEND CUSTOMER-VISIBLE REPLY
// // POST /api/super-admin/support/tickets/:ticketId/reply
// // =====================================================

// export const replyToSupportTicket = async (req, res) => {
//   try {
//     const { ticketId } = req.params;
//     const message = String(req.body?.message || "").trim();

//     if (!isValidId(ticketId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid ticket ID.",
//       });
//     }

//     if (!message) {
//       return res.status(400).json({
//         success: false,
//         message: "Reply message is required.",
//       });
//     }

//     if (message.length > 10000) {
//       return res.status(400).json({
//         success: false,
//         message: "Reply cannot exceed 10,000 characters.",
//       });
//     }

//     const result = await sendCrmSupportReply(ticketId, message);

//     return res.status(200).json({
//       success: true,
//       message: "Reply sent successfully.",
//       data: result?.data ?? result,
//     });
//   } catch (error) {
//     return sendError(res, error);
//   }
// };

import mongoose from "mongoose";

import SupportTicket from "../../models/Support/SupportTicket.model.js";
import TicketActivity from "../../models/Support/TicketActivity.model.js";

const STATUSES = [
  "open",
  "assigned",
  "in_progress",
  "waiting_customer",
  "resolved",
  "closed",
];

const PRIORITIES = ["low", "medium", "high", "urgent"];

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const success = (res, message, data = null, status = 200) =>
  res.status(status).json({
    success: true,
    message,
    data,
  });

const failure = (res, message, status = 400) =>
  res.status(status).json({
    success: false,
    message,
  });

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const ADMIN_NAME = "OnlineShop4U Super Admin";

// This integration has no CRM user ID.
// TicketActivity.actor is optional, so actor is intentionally null.
const adminActivity = ({ ticket, type, message, visibility = "internal" }) => ({
  companyOwner: ticket.companyOwner,
  ticket: ticket._id,
  caseId: ticket.caseId,
  actor: null,
  actorName: ADMIN_NAME,
  actorRole: "super-admin",
  type,
  message,
  visibility,
});

// ======================================================
// 1. GET ALL PLATFORM SUPPORT TICKETS
// GET /api/integrations/support/admin/tickets
// ======================================================

export const getAdminSupportTickets = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number.parseInt(req.query.limit, 10) || 20),
  );

  const filter = {
    isDeleted: false,
  };

  const { status, priority, search } = req.query;

  if (status) {
    if (!STATUSES.includes(status)) {
      return failure(res, "Invalid ticket status.");
    }

    filter.status = status;
  }

  if (priority) {
    if (!PRIORITIES.includes(priority)) {
      return failure(res, "Invalid ticket priority.");
    }

    filter.priority = priority;
  }

  if (search) {
    const cleanSearch = String(search).trim().slice(0, 120);

    if (cleanSearch) {
      const regex = new RegExp(escapeRegex(cleanSearch), "i");

      filter.$or = [
        { caseId: regex },
        { subject: regex },
        { "customer.name": regex },
        { "customer.email": regex },
        { "customer.phone": regex },
      ];
    }
  }

  const skip = (page - 1) * limit;

  const [tickets, total, statistics] = await Promise.all([
    SupportTicket.find(filter)
      .sort({
        lastActivityAt: -1,
        createdAt: -1,
      })
      .skip(skip)
      .limit(limit)
      .lean(),

    SupportTicket.countDocuments(filter),

    SupportTicket.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          open: {
            $sum: {
              $cond: [{ $in: ["$status", ["open", "assigned"]] }, 1, 0],
            },
          },
          inProgress: {
            $sum: {
              $cond: [{ $eq: ["$status", "in_progress"] }, 1, 0],
            },
          },
          waitingCustomer: {
            $sum: {
              $cond: [{ $eq: ["$status", "waiting_customer"] }, 1, 0],
            },
          },
          resolved: {
            $sum: {
              $cond: [{ $in: ["$status", ["resolved", "closed"]] }, 1, 0],
            },
          },
        },
      },
    ]),
  ]);

  return success(res, "Platform support tickets fetched successfully.", {
    tickets,
    statistics: statistics[0] || {
      total: 0,
      open: 0,
      inProgress: 0,
      waitingCustomer: 0,
      resolved: 0,
    },
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPreviousPage: page > 1,
    },
  });
});

// ======================================================
// 2. GET COMPLETE TICKET + CUSTOMER CONVERSATION
// GET /api/integrations/support/admin/tickets/:ticketId
// ======================================================

export const getAdminSupportTicketById = asyncHandler(async (req, res) => {
  const { ticketId } = req.params;

  if (!isValidId(ticketId)) {
    return failure(res, "Invalid ticket ID.");
  }

  const ticket = await SupportTicket.findOne({
    _id: ticketId,
    isDeleted: false,
  }).lean();

  if (!ticket) {
    return failure(res, "Support ticket not found.", 404);
  }

  // Super Admin can see internal and customer-visible activities.
  const activities = await TicketActivity.find({
    companyOwner: ticket.companyOwner,
    ticket: ticket._id,
  })
    .sort({ createdAt: 1, _id: 1 })
    .lean();

  return success(res, "Support ticket details fetched successfully.", {
    ticket,
    activities,
  });
});

// ======================================================
// 3. UPDATE STATUS / PRIORITY / RESOLUTION
// PATCH /api/integrations/support/admin/tickets/:ticketId
// ======================================================

export const updateAdminSupportTicket = asyncHandler(async (req, res) => {
  const { ticketId } = req.params;
  const { status, priority, resolutionSummary } = req.body || {};

  if (!isValidId(ticketId)) {
    return failure(res, "Invalid ticket ID.");
  }

  if (status === undefined && priority === undefined) {
    return failure(res, "Provide a status or priority to update.");
  }

  if (status !== undefined && !STATUSES.includes(status)) {
    return failure(res, "Invalid ticket status.");
  }

  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    return failure(res, "Invalid ticket priority.");
  }

  if (
    resolutionSummary !== undefined &&
    (typeof resolutionSummary !== "string" ||
      resolutionSummary.trim().length > 5000)
  ) {
    return failure(res, "Invalid resolution summary.");
  }

  const ticket = await SupportTicket.findOne({
    _id: ticketId,
    isDeleted: false,
  });

  if (!ticket) {
    return failure(res, "Support ticket not found.", 404);
  }

  const now = new Date();
  const activities = [];
  const previousStatus = ticket.status;
  const previousPriority = ticket.priority;

  // Prevent silently changing a closed ticket.
  if (
    previousStatus === "closed" &&
    status !== undefined &&
    status !== "closed" &&
    status !== "in_progress"
  ) {
    return failure(
      res,
      "A closed ticket can only be reopened as in progress.",
      409,
    );
  }

  if (status !== undefined && status !== previousStatus) {
    ticket.status = status;

    activities.push(
      adminActivity({
        ticket,
        type:
          status === "resolved"
            ? "resolved"
            : status === "closed"
              ? "closed"
              : status === "open" && previousStatus !== "open"
                ? "reopened"
                : "status_changed",
        message: `Ticket status changed from ${previousStatus} to ${status} by ${ADMIN_NAME}.`,
      }),
    );

    if (status === "resolved") {
      const summary = String(resolutionSummary || "").trim();

      ticket.resolution = {
        ...(ticket.resolution?.toObject?.() || ticket.resolution || {}),
        summary: summary || "Resolved by OnlineShop4U Super Admin.",
        resolvedAt: now,
        resolvedBy: null,
      };

      ticket.closedAt = null;
    }

    if (status === "closed") {
      ticket.closedAt = now;
    }

    if (status === "in_progress" || status === "open") {
      ticket.closedAt = null;
    }
  }

  if (priority !== undefined && priority !== previousPriority) {
    ticket.priority = priority;

    activities.push(
      adminActivity({
        ticket,
        type: "priority_changed",
        message: `Ticket priority changed from ${previousPriority} to ${priority} by ${ADMIN_NAME}.`,
      }),
    );
  }

  ticket.lastActivityAt = now;

  await ticket.save();

  if (activities.length) {
    await TicketActivity.insertMany(activities);
  }

  return success(res, "Support ticket updated successfully.", {
    ticket: ticket.toObject(),
  });
});

// ======================================================
// 4. SUPER ADMIN REPLY TO STORE OWNER
// POST /api/integrations/support/admin/tickets/:ticketId/reply
// ======================================================

export const replyAdminSupportTicket = asyncHandler(async (req, res) => {
  const { ticketId } = req.params;
  const message = req.body?.message;

  if (!isValidId(ticketId)) {
    return failure(res, "Invalid ticket ID.");
  }

  if (typeof message !== "string" || !message.trim()) {
    return failure(res, "Reply message is required.");
  }

  const cleanMessage = message.trim();

  if (cleanMessage.length > 5000) {
    return failure(res, "Reply must be under 5000 characters.");
  }

  const ticket = await SupportTicket.findOne({
    _id: ticketId,
    isDeleted: false,
  });

  if (!ticket) {
    return failure(res, "Support ticket not found.", 404);
  }

  if (ticket.status === "closed") {
    return failure(
      res,
      "This ticket is closed. Reopen it before replying.",
      409,
    );
  }

  const previousStatus = ticket.status;
  const now = new Date();

  // A resolved ticket is reopened when the admin replies.
  if (ticket.status === "resolved") {
    ticket.status = "in_progress";
    ticket.closedAt = null;

    await TicketActivity.create(
      adminActivity({
        ticket,
        type: "reopened",
        message: "Ticket reopened by Super Admin to continue support.",
      }),
    );
  }

  const activity = await TicketActivity.create(
    adminActivity({
      ticket,
      type: "customer_reply",
      message: cleanMessage,
      visibility: "customer",
    }),
  );

  ticket.lastActivityAt = now;

  await ticket.save();

  return success(
    res,
    "Customer reply sent successfully.",
    {
      ticket: ticket.toObject(),
      activity,
      previousStatus,
    },
    201,
  );
});
