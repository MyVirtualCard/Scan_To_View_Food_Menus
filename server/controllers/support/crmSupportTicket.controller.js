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
  res.status(status).json({ success: true, message, data });

const failure = (res, message, status = 400) =>
  res.status(status).json({ success: false, message });

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Update this helper if your auth middleware uses different fields.
// const getCompanyOwnerId = (user) => {
//   const ownerId = user?.companyOwner || user?.companyOwnerId;

//   if (ownerId && isValidId(ownerId)) {
//     return ownerId;
//   }

//   const role = String(user?.role || "").toLowerCase();
//   const userId = user?._id || user?.id;

//   if (
//     ["owner", "company-owner", "company_owner"].includes(role) &&
//     isValidId(userId)
//   ) {
//     return userId;
//   }

//   return null;
// };

const getCompanyOwnerId = (user) => {
  const companyOwnerId = user?.companyOwner || user?.companyOwnerId;

  if (companyOwnerId && mongoose.Types.ObjectId.isValid(companyOwnerId)) {
    return companyOwnerId;
  }

  // Only use the user's own ID if this account
  // is actually the company-owner account.
  const role = String(user?.role || "").toLowerCase();

  if (
    ["owner", "company-owner", "company_owner"].includes(role) &&
    mongoose.Types.ObjectId.isValid(user?._id)
  ) {
    return user._id;
  }

  return null;
};

const escapeRegex = (value = "") =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const getCRMCompanyOwnerId = (user) => {
  const role = String(user?.role || "")
    .toLowerCase()
    .replace(/[_\s]/g, "-");

  const ownerId =
    user?.companyOwner ||
    user?.companyOwnerId ||
    (["owner", "company-owner"].includes(role) ? user?._id : null) ||
    process.env.CRM_COMPANY_OWNER_ID;

  if (!ownerId || !mongoose.Types.ObjectId.isValid(ownerId)) {
    return null;
  }

  return new mongoose.Types.ObjectId(ownerId);
};

// GET /api/crm/support/tickets
export const getCRMSupportTickets = asyncHandler(async (req, res) => {
  const companyOwnerId = getCRMCompanyOwnerId(req.user);

  if (!companyOwnerId) {
    return failure(res, "Company owner information is missing.", 403);
  }
  const {
    page: pageQuery = 1,
    limit: limitQuery = 10,
    search = "",
    status = "",
    priority = "",
  } = req.query;

  const page = Math.max(1, Number.parseInt(pageQuery, 10) || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number.parseInt(limitQuery, 10) || 10),
  );

  const filter = {
    companyOwner: companyOwnerId,
    isDeleted: false,
  };

  // Validate status filter
  if (status) {
    if (!STATUSES.includes(status)) {
      return failure(res, "Invalid ticket status.");
    }

    filter.status = status;
  }

  // Validate priority filter
  if (priority) {
    if (!PRIORITIES.includes(priority)) {
      return failure(res, "Invalid ticket priority.");
    }

    filter.priority = priority;
  }

  // Search case ID, subject, customer name/email/phone and description
  const cleanSearch = String(search).trim().slice(0, 100);

  if (cleanSearch) {
    const searchRegex = new RegExp(escapeRegex(cleanSearch), "i");

    filter.$or = [
      { caseId: searchRegex },
      { subject: searchRegex },
      { "customer.name": searchRegex },
      { "customer.email": searchRegex },
      { "customer.phone": searchRegex },
      { description: searchRegex },
    ];
  }

  const skip = (page - 1) * limit;

  const [tickets, total] = await Promise.all([
    SupportTicket.find(filter)
      .sort({
        lastActivityAt: -1,
        createdAt: -1,
      })
      .skip(skip)
      .limit(limit)
      .populate("client", "name email phone companyName")
      .populate("assignedTo", "name email")
      .lean(),

    SupportTicket.countDocuments(filter),
  ]);

  return success(res, "Support tickets fetched successfully.", {
    tickets,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  });
});

const getActor = (user) => {
  const userId = user?._id || user?.id;

  return {
    actor: isValidId(userId) ? userId : null,
    actorName: user?.name || user?.fullName || user?.email || "CRM Support",
    actorRole: String(user?.role || "support"),
  };
};

const createActivity = (
  ticket,
  req,
  { type, message, visibility = "internal", metadata = {} },
) => ({
  companyOwner: ticket.companyOwner,
  ticket: ticket._id,
  caseId: ticket.caseId,
  ...getActor(req.user),
  type,
  message,
  visibility,
  metadata,
});

const findTicket = async (ticketId, companyOwnerId) => {
  if (!isValidId(ticketId)) {
    return { invalidId: true, ticket: null };
  }

  const ticket = await SupportTicket.findOne({
    _id: ticketId,
    companyOwner: companyOwnerId,
    isDeleted: false,
  });

  return { invalidId: false, ticket };
};

// GET /api/crm/support/dashboard
export const getCRMSupportDashboard = async (req, res) => {
  try {
    const companyOwner = req.user?.companyOwner;

    if (!companyOwner) {
      return res.status(400).json({
        success: false,
        message: "Company owner information is missing.",
      });
    }

    const baseFilter = {
      companyOwner,
      isDeleted: false,
    };

    const [
      totalTickets,
      openTickets,
      inProgressTickets,
      resolvedTickets,
      closedTickets,
      waitingCustomerTickets,
    ] = await Promise.all([
      SupportTicket.countDocuments(baseFilter),

      SupportTicket.countDocuments({
        ...baseFilter,
        status: "open",
      }),

      SupportTicket.countDocuments({
        ...baseFilter,
        status: "in_progress",
      }),

      SupportTicket.countDocuments({
        ...baseFilter,
        status: "resolved",
      }),

      SupportTicket.countDocuments({
        ...baseFilter,
        status: "closed",
      }),

      SupportTicket.countDocuments({
        ...baseFilter,
        status: "waiting_customer",
      }),
    ]);

    const dashboard = {
      total: totalTickets,

      // Include assigned tickets in the Open Tickets card.
      open: openTickets,

      inProgress: inProgressTickets,

      // Resolved card includes resolved and closed tickets.
      resolved: resolvedTickets + closedTickets,

      closed: closedTickets,
      waitingCustomer: waitingCustomerTickets,
    };

    return res.status(200).json({
      success: true,
      message: "Support dashboard fetched successfully.",
      data: {
        dashboard,
      },
    });
  } catch (error) {
    console.error("CRM support dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch support dashboard.",
    });
  }
};

// GET /api/crm/support/tickets/:ticketId
export const getCRMSupportTicketById = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const companyOwner = req.user?.companyOwner;

    if (!companyOwner) {
      return res.status(400).json({
        success: false,
        message: "Company owner information is missing.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(ticketId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid support ticket ID.",
      });
    }

    const ticket = await SupportTicket.findOne({
      _id: ticketId,
      companyOwner,
      isDeleted: false,
    })
      .populate("client", "name email phone")
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email")
      .lean();

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Support ticket not found.",
      });
    }

    const activities = await TicketActivity.find({
      ticket: ticket._id,
      companyOwner,
    })
      .sort({ createdAt: 1 })
      .populate("actor", "name email")
      .lean();

    return res.status(200).json({
      success: true,
      message: "Support ticket fetched successfully.",
      data: {
        ticket,
        activities,
      },
    });
  } catch (error) {
    console.error("Get CRM support ticket error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch support ticket.",
    });
  }
};

// PATCH /api/crm/support/tickets/:ticketId
export const updateCRMSupportTicket = asyncHandler(async (req, res) => {
  const companyOwnerId = getCompanyOwnerId(req.user);

  if (!companyOwnerId) {
    return failure(res, "CRM company could not be identified.", 403);
  }

  const { ticketId } = req.params;
  const { status, priority } = req.body || {};

  if (status === undefined && priority === undefined) {
    return failure(res, "Provide status or priority to update.");
  }

  if (status !== undefined && !STATUSES.includes(status)) {
    return failure(res, "Invalid ticket status.");
  }

  if (status === "resolved") {
    return failure(res, "Use the resolve endpoint with a resolution summary.");
  }

  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    return failure(res, "Invalid ticket priority.");
  }

  const { invalidId, ticket } = await findTicket(ticketId, companyOwnerId);

  if (invalidId) {
    return failure(res, "Invalid ticket ID.");
  }

  if (!ticket) {
    return failure(res, "Ticket not found.", 404);
  }

  const previousStatus = ticket.status;
  const previousPriority = ticket.priority;
  const activities = [];
  const now = new Date();

  if (
    ticket.status === "closed" &&
    status !== undefined &&
    status !== "closed" &&
    status !== "in_progress"
  ) {
    return failure(
      res,
      "Closed ticket can only be reopened as in_progress.",
      409,
    );
  }

  if (status !== undefined && status !== previousStatus) {
    ticket.status = status;

    // const type =
    //   status === "closed"
    //     ? "closed"
    //     : status === "open" && previousStatus !== "open"
    //       ? "reopened"
    //       : "status_changed";

    const isReopened =
      previousStatus === "closed" || previousStatus === "resolved";

    const type =
      status === "closed"
        ? "closed"
        : isReopened && ["open", "in_progress", "assigned"].includes(status)
          ? "reopened"
          : "status_changed";

    activities.push(
      createActivity(ticket, req, {
        type,
        message: `Status changed from ${previousStatus} to ${status}.`,
        metadata: { previousStatus, status },
      }),
    );

    if (
      ["open", "assigned", "in_progress", "waiting_customer"].includes(status)
    ) {
      ticket.resolution = {
        ...(ticket.resolution?.toObject?.() || ticket.resolution || {}),
        closedAt: null,
      };
    }

    if (status === "closed") {
      ticket.resolution = {
        ...(ticket.resolution?.toObject?.() || ticket.resolution || {}),
        closedAt: now,
      };
    }
  }

  if (priority !== undefined && priority !== previousPriority) {
    ticket.priority = priority;

    activities.push(
      createActivity(ticket, req, {
        type: "priority_changed",
        message: `Priority changed from ${previousPriority} to ${priority}.`,
        metadata: { previousPriority, priority },
      }),
    );
  }

  if (!activities.length) {
    return success(res, "No changes required.", { ticket });
  }

  ticket.lastActivityAt = now;

  await ticket.save();
  await TicketActivity.insertMany(activities);

  return success(res, "Support ticket updated successfully.", { ticket });
});

// POST /api/crm/support/tickets/:ticketId/reply
export const replyToCRMSupportTicket = asyncHandler(async (req, res) => {
  const companyOwnerId = getCompanyOwnerId(req.user);

  if (!companyOwnerId) {
    return failure(res, "CRM company could not be identified.", 403);
  }

  const { ticketId } = req.params;
  const message = req.body?.message;

  if (typeof message !== "string" || !message.trim()) {
    return failure(res, "Reply message is required.");
  }

  const cleanMessage = message.trim();

  if (cleanMessage.length > 5000) {
    return failure(res, "Reply must be 5000 characters or less.");
  }

  const { invalidId, ticket } = await findTicket(ticketId, companyOwnerId);

  if (invalidId) {
    return failure(res, "Invalid ticket ID.");
  }

  if (!ticket) {
    return failure(res, "Ticket not found.", 404);
  }

  if (ticket.status === "closed") {
    return failure(res, "Ticket is closed. Reopen it before replying.", 409);
  }

  const now = new Date();
  const activities = [];

  if (ticket.status === "resolved") {
    ticket.status = "in_progress";

    ticket.resolution = {
      ...(ticket.resolution?.toObject?.() || ticket.resolution || {}),
      closedAt: null,
    };

    activities.push(
      createActivity(ticket, req, {
        type: "reopened",
        message: "Ticket reopened for further support.",
      }),
    );
  }

  activities.push(
    createActivity(ticket, req, {
      type: "customer_reply",
      message: cleanMessage,
      visibility: "customer",
    }),
  );

  ticket.lastActivityAt = now;

  await ticket.save();

  const createdActivities = await TicketActivity.insertMany(activities);

  return success(
    res,
    "Customer reply sent successfully.",
    {
      ticket,
      activities: createdActivities,
    },
    201,
  );
});

// POST /api/crm/support/tickets/:ticketId/resolve
export const resolveCRMSupportTicket = asyncHandler(async (req, res) => {
  const companyOwnerId = getCompanyOwnerId(req.user);

  if (!companyOwnerId) {
    return failure(res, "CRM company could not be identified.", 403);
  }

  const { ticketId } = req.params;
  const { resolutionSummary } = req.body || {};

  if (
    typeof resolutionSummary !== "string" ||
    !resolutionSummary.trim() ||
    resolutionSummary.trim().length > 5000
  ) {
    return failure(
      res,
      "Resolution summary is required (max 5000 characters).",
    );
  }

  const { invalidId, ticket } = await findTicket(ticketId, companyOwnerId);

  if (invalidId) {
    return failure(res, "Invalid ticket ID.");
  }

  if (!ticket) {
    return failure(res, "Ticket not found.", 404);
  }

  if (ticket.status === "closed") {
    return failure(res, "Closed ticket cannot be resolved again.", 409);
  }

  if (ticket.status === "resolved") {
    return success(res, "Ticket is already resolved.", { ticket });
  }

  const now = new Date();
  const previousStatus = ticket.status;

  ticket.status = "resolved";
  ticket.resolution = {
    ...(ticket.resolution?.toObject?.() || ticket.resolution || {}),
    summary: resolutionSummary.trim(),
    resolvedBy: getActor(req.user).actor,
    resolvedAt: now,
    closedAt: null,
  };

  ticket.lastActivityAt = now;

  await ticket.save();

  const activity = await TicketActivity.create(
    createActivity(ticket, req, {
      type: "resolved",
      message: `Ticket resolved. ${resolutionSummary.trim()}`,
      visibility: "customer",
      metadata: { previousStatus },
    }),
  );

  return success(res, "Support ticket resolved successfully.", {
    ticket,
    activity,
  });
});

// POST /api/crm/support/tickets/:ticketId/internal-note
export const addCRMSupportInternalNote = asyncHandler(async (req, res) => {
  const companyOwnerId = getCompanyOwnerId(req.user);

  if (!companyOwnerId) {
    return failure(res, "CRM company could not be identified.", 403);
  }

  const { ticketId } = req.params;
  const message = req.body?.message;

  if (typeof message !== "string" || !message.trim()) {
    return failure(res, "Internal note is required.");
  }

  if (message.trim().length > 5000) {
    return failure(res, "Internal note must be 5000 characters or less.");
  }

  const { invalidId, ticket } = await findTicket(ticketId, companyOwnerId);

  if (invalidId) {
    return failure(res, "Invalid ticket ID.");
  }

  if (!ticket) {
    return failure(res, "Ticket not found.", 404);
  }

  ticket.lastActivityAt = new Date();
  await ticket.save();

  const activity = await TicketActivity.create(
    createActivity(ticket, req, {
      type: "internal_note",
      message: message.trim(),
      visibility: "internal",
    }),
  );

  return success(res, "Internal note added successfully.", { activity }, 201);
});
