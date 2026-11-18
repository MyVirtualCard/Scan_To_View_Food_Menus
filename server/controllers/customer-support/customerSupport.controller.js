// import mongoose from "mongoose";

// import SupportTicket from "../../models/Support/SupportTicket.model.js";
// import TicketActivity from "../../models/Support/TicketActivity.model.js";

// import { generateTicketCaseId } from "../../services/ticketCaseId.service.js";
// import User from "../../models/UserAuth.model.js";

// // ======================================================
// // CONFIGURATION
// // ======================================================

// const CATEGORIES = [
//   "technical",
//   "renewal",
//   "payment",
//   "domain_mapping",
//   "hosting",
//   "ssl",
//   "website_change",
//   "account",
//   "other",
// ];

// const PRIORITIES = ["low", "medium", "high", "urgent"];

// const STATUSES = [
//   "open",
//   "assigned",
//   "in_progress",
//   "waiting_customer",
//   "resolved",
//   "closed",
// ];

// const asyncHandler = (fn) => (req, res, next) =>
//   Promise.resolve(fn(req, res, next)).catch(next);

// // ======================================================
// // RESPONSE HELPERS
// // ======================================================

// const success = (res, message, data = null, status = 200) => {
//   return res.status(status).json({
//     success: true,
//     message,
//     data,
//   });
// };

// const failure = (res, message, status = 400) => {
//   return res.status(status).json({
//     success: false,
//     message,
//   });
// };

// // ======================================================
// // VALIDATION HELPERS
// // ======================================================

// const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// const isString = (value) => typeof value === "string";

// const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// const customerContext = (req) => req.supportCustomer;

// const validateCustomerContext = (req, res) => {
//   const customer = customerContext(req);
//   console.log(req.user);
//   if (
//     !customer?.userId ||
//     !customer?.clientId ||
//     !customer?.companyOwner ||
//     !customer?.name ||
//     !customer?.email
//   ) {
//     failure(res, "Verified store-owner support context unavailable.", 401);

//     return null;
//   }

//   if (
//     !isValidObjectId(customer.userId) ||
//     !isValidObjectId(customer.clientId) ||
//     !isValidObjectId(customer.companyOwner)
//   ) {
//     failure(res, "Invalid customer authentication context.", 401);
//     return null;
//   }

//   return customer;
// };

// // ======================================================
// // CUSTOMER OWNERSHIP FILTER
// // ======================================================

// const customerFilter = (customer) => ({
//   companyOwner: customer.companyOwner,
//   client: customer.clientId,
//   isDeleted: false,
// });

// // ======================================================
// // CUSTOMER-SAFE TICKET RESPONSE
// // ======================================================

// const customerTicketResponse = (ticket) => ({
//   _id: ticket._id,
//   caseId: ticket.caseId,

//   subject: ticket.subject,
//   description: ticket.description,

//   category: ticket.category,
//   priority: ticket.priority,
//   status: ticket.status,

//   relatedService: ticket.relatedService,

//   customer: {
//     name: ticket.customer?.name,
//     email: ticket.customer?.email,
//     phone: ticket.customer?.phone,
//   },

//   resolution: ticket.resolution || null,

//   createdAt: ticket.createdAt,
//   updatedAt: ticket.updatedAt,

//   lastActivityAt: ticket.lastActivityAt,
//   lastCustomerReplyAt: ticket.lastCustomerReplyAt,
// });

// // ======================================================
// // CUSTOMER-SAFE ACTIVITY RESPONSE
// // ======================================================

// const customerActivityResponse = (activity) => ({
//   _id: activity._id,

//   actorName: activity.actorName,
//   actorRole: activity.actorRole,

//   type: activity.type,
//   message: activity.message,

//   createdAt: activity.createdAt,
// });

// // ======================================================
// // CREATE CUSTOMER ACTIVITY
// // ======================================================

// const addCustomerActivity = async (ticket, customer, type, message) => {
//   const activity = await TicketActivity.create({
//     companyOwner: customer.companyOwner,

//     ticket: ticket._id,
//     caseId: ticket.caseId,

//     actor: customer.userId,
//     actorName: customer.name || "Store owner",
//     actorRole: "customer",

//     type,
//     message,

//     visibility: "customer",
//   });

//   await SupportTicket.updateOne(
//     {
//       _id: ticket._id,
//       ...customerFilter(customer),
//     },
//     {
//       $set: {
//         lastActivityAt: new Date(),
//       },
//     },
//   );

//   return activity;
// };

// // ======================================================
// // 1. CREATE CUSTOMER SUPPORT TICKET
// // POST /api/support/customer/tickets
// // ======================================================

// export const createCustomerTicket = asyncHandler(async (req, res) => {
//   const userId = req.user?.id;

//   if (!userId) {
//     return failure(res, "Authentication required.", 401);
//   }

//   // 1. Fetch authenticated OnlineShop4U user
//   const user = await User.findById(userId).lean();

//   if (!user || !user.isVerified) {
//     return failure(res, "Verified customer not found.", 401);
//   }

//   // 2. Resolve the customer's store and CRM client relationship
//   // This must use your actual Shop and Client schema relationships.
//   const customer = await resolveCRMCustomer(user);

//   if (!customer) {
//     return failure(res, "Customer store mapping not found.", 404);
//   }

//   // 3. Validate submitted ticket
//   const {
//     category,
//     priority = "medium",
//     subject,
//     description,
//     relatedService = "",
//   } = req.body;

//   // 4. Generate Case ID
//   const caseId = await generateTicketCaseId(customer.companyOwner);

//   // 5. Save in CRM support collection
//   const ticket = await SupportTicket.create({
//     companyOwner: customer.companyOwner,
//     client: customer.clientId,
//     createdBy: user._id,

//     caseId,

//     customer: {
//       name: user.firstname,
//       email: user.email,
//       phone: user.mobilenumber || "",
//     },

//     category,
//     priority,
//     status: "open",

//     subject: subject.trim(),
//     description: description.trim(),
//     relatedService,
//     lastActivityAt: new Date(),
//   });

//   // 6. Create activity
//   await TicketActivity.create({
//     companyOwner: customer.companyOwner,
//     ticket: ticket._id,
//     caseId,

//     actor: user._id,
//     actorName: user.firstname,
//     actorRole: "customer",

//     type: "created",
//     message: `New support ticket ${caseId} created.`,
//     visibility: "customer",
//   });

//   return success(
//     res,
//     "Support ticket submitted successfully.",
//     {
//       caseId: ticket.caseId,
//       ticketId: ticket._id,
//       status: ticket.status,
//     },
//     201,
//   );
// });
// // ======================================================
// // 2. GET CUSTOMER TICKETS
// // GET /api/support/customer/tickets
// // ======================================================

// export const getCustomerTickets = asyncHandler(async (req, res) => {
//   const customer = validateCustomerContext(req, res);

//   if (!customer) return;

//   const page = Math.max(1, parseInt(req.query.page, 10) || 1);

//   const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 20));

//   const filter = customerFilter(customer);

//   // Status filter

//   if (req.query.status) {
//     if (!STATUSES.includes(req.query.status)) {
//       return failure(res, "Invalid ticket status.");
//     }

//     filter.status = req.query.status;
//   }

//   // Category filter

//   if (req.query.category) {
//     if (!CATEGORIES.includes(req.query.category)) {
//       return failure(res, "Invalid ticket category.");
//     }

//     filter.category = req.query.category;
//   }

//   // Search filter

//   if (req.query.search?.trim()) {
//     const search = escapeRegex(req.query.search.trim().slice(0, 100));

//     filter.$or = [
//       {
//         caseId: {
//           $regex: search,
//           $options: "i",
//         },
//       },
//       {
//         subject: {
//           $regex: search,
//           $options: "i",
//         },
//       },
//     ];
//   }

//   const [tickets, total] = await Promise.all([
//     SupportTicket.find(filter)
//       .sort({
//         lastActivityAt: -1,
//         createdAt: -1,
//       })
//       .skip((page - 1) * limit)
//       .limit(limit)
//       .lean(),

//     SupportTicket.countDocuments(filter),
//   ]);

//   return success(res, "Your support tickets fetched successfully.", {
//     tickets: tickets.map(customerTicketResponse),

//     pagination: {
//       total,
//       page,
//       limit,

//       totalPages: Math.ceil(total / limit),

//       hasNextPage: page * limit < total,
//       hasPreviousPage: page > 1,
//     },
//   });
// });

// // ======================================================
// // 3. GET SINGLE CUSTOMER TICKET
// // GET /api/support/customer/tickets/:id
// // ======================================================

// export const getCustomerTicketById = asyncHandler(async (req, res) => {
//   const customer = validateCustomerContext(req, res);

//   if (!customer) return;

//   const { id } = req.params;

//   if (!isValidObjectId(id)) {
//     return failure(res, "Invalid support ticket ID.");
//   }

//   const ticket = await SupportTicket.findOne({
//     ...customerFilter(customer),
//     _id: id,
//   }).lean();

//   if (!ticket) {
//     return failure(res, "Support ticket not found.", 404);
//   }

//   // Only customer-visible activities

//   const activities = await TicketActivity.find({
//     companyOwner: customer.companyOwner,

//     ticket: ticket._id,

//     visibility: "customer",
//   })
//     .sort({
//       createdAt: 1,
//       _id: 1,
//     })
//     .lean();

//   return success(res, "Support ticket fetched successfully.", {
//     ticket: customerTicketResponse(ticket),

//     activities: activities.map(customerActivityResponse),
//   });
// });

// // ======================================================
// // 4. CUSTOMER REPLY TO TICKET
// // POST /api/support/customer/tickets/:id/replies
// // ======================================================

// export const replyToCustomerTicket = asyncHandler(async (req, res) => {
//   const customer = validateCustomerContext(req, res);

//   if (!customer) return;

//   const { id } = req.params;

//   if (!isValidObjectId(id)) {
//     return failure(res, "Invalid support ticket ID.");
//   }

//   const message = req.body?.message;

//   if (!isString(message) || !message.trim()) {
//     return failure(res, "Reply message is required.");
//   }

//   const cleanMessage = message.trim();

//   if (cleanMessage.length > 5000) {
//     return failure(res, "Reply must be under 5000 characters.");
//   }

//   // Atomically prevent replies to closed tickets.

//   const ticket = await SupportTicket.findOneAndUpdate(
//     {
//       ...customerFilter(customer),

//       _id: id,

//       status: {
//         $ne: "closed",
//       },
//     },
//     {
//       $set: {
//         lastCustomerReplyAt: new Date(),

//         lastActivityAt: new Date(),
//       },

//       $setOnInsert: {},
//     },
//     {
//       new: true,
//     },
//   );

//   if (!ticket) {
//     const existingTicket = await SupportTicket.exists({
//       ...customerFilter(customer),
//       _id: id,
//     });

//     if (!existingTicket) {
//       return failure(res, "Support ticket not found.", 404);
//     }

//     return failure(
//       res,
//       "This ticket is closed. Create a new ticket if you still need assistance.",
//       409,
//     );
//   }

//   // Reopen waiting-for-customer tickets when
//   // the customer replies.

//   if (ticket.status === "waiting_customer") {
//     ticket.status = "in_progress";
//     await ticket.save();
//   }

//   await addCustomerActivity(ticket, customer, "customer_reply", cleanMessage);

//   return success(
//     res,
//     "Your reply has been added successfully.",
//     {
//       caseId: ticket.caseId,
//     },
//     201,
//   );
// });

import mongoose from "mongoose";

import SupportTicket from "../../models/Support/SupportTicket.model.js";
import TicketActivity from "../../models/Support/TicketActivity.model.js";

import { generateTicketCaseId } from "../../services/ticketCaseId.service.js";

// ======================================================
// CONFIGURATION
// ======================================================

const CATEGORIES = [
  "technical",
  "renewal",
  "payment",
  "domain_mapping",
  "hosting",
  "ssl",
  "website_change",
  "account",
  "other",
];

const PRIORITIES = ["low", "medium", "high", "urgent"];

const STATUSES = [
  "open",
  "assigned",
  "in_progress",
  "waiting_customer",
  "resolved",
  "closed",
];

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// ======================================================
// RESPONSE HELPERS
// ======================================================

const success = (res, message, data = null, status = 200) => {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
};

const failure = (res, message, status = 400) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

// ======================================================
// VALIDATION HELPERS
// ======================================================

const isString = (value) => typeof value === "string";

const isValidObjectId = (value) => mongoose.Types.ObjectId.isValid(value);

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const customerContext = (req) => req.supportCustomer;

const validateCustomerContext = (req, res) => {
  const customer = customerContext(req);

  if (
    !customer?.userId ||
    !customer?.clientId ||
    !customer?.companyOwner ||
    !customer?.name ||
    !customer?.email
  ) {
    failure(res, "Verified store-owner support context unavailable.", 401);

    return null;
  }

  if (
    !isValidObjectId(customer.userId) ||
    !isValidObjectId(customer.clientId) ||
    !isValidObjectId(customer.companyOwner)
  ) {
    failure(res, "Invalid customer authentication context.", 401);

    return null;
  }

  if (
    !isString(customer.name) ||
    !isString(customer.email) ||
    !customer.email.trim()
  ) {
    failure(res, "Invalid customer profile.", 401);
    return null;
  }

  return customer;
};

// ======================================================
// CUSTOMER OWNERSHIP
// ======================================================

const customerFilter = (customer) => ({
  companyOwner: customer.companyOwner,
  client: customer.clientId,
  isDeleted: false,
});

// ======================================================
// CUSTOMER-SAFE TICKET RESPONSE
// Never return the complete MongoDB document.
// ======================================================

const customerTicketResponse = (ticket) => ({
  _id: ticket._id,
  caseId: ticket.caseId,

  subject: ticket.subject,
  description: ticket.description,

  category: ticket.category,
  priority: ticket.priority,
  status: ticket.status,

  relatedService: ticket.relatedService || "",

  customer: {
    name: ticket.customer?.name || "",
    email: ticket.customer?.email || "",
    phone: ticket.customer?.phone || "",
  },

  resolution: ticket.resolution || null,

  createdAt: ticket.createdAt,
  updatedAt: ticket.updatedAt,
  lastActivityAt: ticket.lastActivityAt,
  lastCustomerReplyAt: ticket.lastCustomerReplyAt,
});

// ======================================================
// CUSTOMER-SAFE ACTIVITY RESPONSE
// ======================================================

const customerActivityResponse = (activity) => ({
  _id: activity._id,

  actorName: activity.actorName,
  actorRole: activity.actorRole,

  type: activity.type,
  message: activity.message,

  createdAt: activity.createdAt,
});

// ======================================================
// CREATE CUSTOMER ACTIVITY
// ======================================================

const addCustomerActivity = async (ticket, customer, type, message) => {
  const activity = await TicketActivity.create({
    companyOwner: customer.companyOwner,

    ticket: ticket._id,
    caseId: ticket.caseId,

    actor: customer.userId,
    actorName: customer.name || "Store owner",
    actorRole: "customer",

    type,
    message,

    visibility: "customer",
  });

  await SupportTicket.updateOne(
    {
      _id: ticket._id,
      ...customerFilter(customer),
    },
    {
      $set: {
        lastActivityAt: new Date(),
      },
    },
  );

  return activity;
};

// ======================================================
// 1. CREATE CUSTOMER SUPPORT TICKET
// POST /api/support/customer/tickets
// ======================================================

export const createCustomerTicket = asyncHandler(async (req, res) => {
  const customer = validateCustomerContext(req, res);

  if (!customer) return;

  const {
    category,
    priority = "medium",
    subject,
    description,
    relatedService = "",
  } = req.body || {};

  // Required field validation

  if (
    !isString(category) ||
    !isString(subject) ||
    !isString(description) ||
    !isString(relatedService)
  ) {
    return failure(res, "Invalid support request fields.");
  }

  const cleanCategory = category.trim();
  const cleanPriority = priority;
  const cleanSubject = subject.trim();
  const cleanDescription = description.trim();
  const cleanService = relatedService.trim();

  if (!cleanSubject || !cleanDescription) {
    return failure(res, "Subject and description are required.");
  }

  if (!CATEGORIES.includes(cleanCategory)) {
    return failure(res, "Invalid support category.");
  }

  if (!PRIORITIES.includes(cleanPriority)) {
    return failure(res, "Invalid ticket priority.");
  }

  if (
    cleanSubject.length > 180 ||
    cleanDescription.length < 10 ||
    cleanDescription.length > 10000 ||
    cleanService.length > 120
  ) {
    return failure(res, "One or more fields exceed the allowed length.");
  }

  // Generate unique Case ID

  const caseId = await generateTicketCaseId(customer.companyOwner);

  // Create ticket in shared CRM collection

  const ticket = await SupportTicket.create({
    companyOwner: customer.companyOwner,

    createdBy: customer.userId,
    client: customer.clientId,

    caseId,

    customer: {
      name: customer.name,
      email: customer.email.toLowerCase(),
      phone: customer.phone || "",
    },

    category: cleanCategory,
    priority: cleanPriority,

    status: "open",

    subject: cleanSubject,
    description: cleanDescription,

    relatedService: cleanService,

    lastActivityAt: new Date(),
  });

  // Initial customer-visible activity

  try {
    await addCustomerActivity(
      ticket,
      customer,
      "created",
      `Support case ${caseId} submitted by store owner.`,
    );
  } catch (error) {
    // Best-effort cleanup if activity creation fails.
    await SupportTicket.deleteOne({
      _id: ticket._id,
      ...customerFilter(customer),
    });

    throw error;
  }

  return success(
    res,
    "Your support ticket has been created successfully.",
    {
      ticket: customerTicketResponse(ticket),
    },
    201,
  );
});

// ======================================================
// 2. GET CUSTOMER TICKETS
// GET /api/support/customer/tickets
// ======================================================

export const getCustomerTickets = asyncHandler(async (req, res) => {
  const customer = validateCustomerContext(req, res);

  if (!customer) return;

  const page = Math.max(1, parseInt(req.query.page, 10) || 1);

  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 20));

  const filter = customerFilter(customer);

  // Status filter

  if (req.query.status) {
    if (!isString(req.query.status) || !STATUSES.includes(req.query.status)) {
      return failure(res, "Invalid ticket status.");
    }

    filter.status = req.query.status;
  }

  // Category filter

  if (req.query.category) {
    if (
      !isString(req.query.category) ||
      !CATEGORIES.includes(req.query.category)
    ) {
      return failure(res, "Invalid ticket category.");
    }

    filter.category = req.query.category;
  }

  // Search filter

  if (req.query.search) {
    if (!isString(req.query.search)) {
      return failure(res, "Invalid search value.");
    }

    const searchValue = req.query.search.trim().slice(0, 100);

    if (searchValue) {
      const search = escapeRegex(searchValue);

      filter.$or = [
        {
          caseId: {
            $regex: search,
            $options: "i",
          },
        },
        {
          subject: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }
  }

  const [tickets, total] = await Promise.all([
    SupportTicket.find(filter)
      .sort({
        lastActivityAt: -1,
        createdAt: -1,
      })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),

    SupportTicket.countDocuments(filter),
  ]);

  return success(res, "Your support tickets fetched successfully.", {
    tickets: tickets.map(customerTicketResponse),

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
// 3. GET SINGLE CUSTOMER TICKET
// GET /api/support/customer/tickets/:id
// ======================================================

export const getCustomerTicketById = asyncHandler(async (req, res) => {
  const customer = validateCustomerContext(req, res);

  if (!customer) return;

  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return failure(res, "Invalid support ticket ID.");
  }

  const ticket = await SupportTicket.findOne({
    ...customerFilter(customer),
    _id: id,
  }).lean();

  if (!ticket) {
    return failure(res, "Support ticket not found.", 404);
  }

  // Only customer-visible activities

  const activities = await TicketActivity.find({
    companyOwner: customer.companyOwner,
    ticket: ticket._id,
    visibility: "customer",
  })
    .sort({
      createdAt: 1,
      _id: 1,
    })
    .lean();

  return success(res, "Support ticket fetched successfully.", {
    ticket: customerTicketResponse(ticket),

    activities: activities.map(customerActivityResponse),
  });
});

// ======================================================
// 4. CUSTOMER REPLY
// POST /api/support/customer/tickets/:id/replies
// ======================================================

export const replyToCustomerTicket = asyncHandler(async (req, res) => {
  const customer = validateCustomerContext(req, res);

  if (!customer) return;

  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return failure(res, "Invalid support ticket ID.");
  }

  const message = req.body?.message;

  if (!isString(message) || !message.trim()) {
    return failure(res, "Reply message is required.");
  }

  const cleanMessage = message.trim();

  if (cleanMessage.length > 5000) {
    return failure(res, "Reply must be under 5000 characters.");
  }

  // Atomic ownership and closed-status check

  const ticket = await SupportTicket.findOneAndUpdate(
    {
      ...customerFilter(customer),
      _id: id,
      status: { $ne: "closed" },
    },
    {
      $set: {
        lastCustomerReplyAt: new Date(),
        lastActivityAt: new Date(),
      },
    },
    {
      new: true,
    },
  );

  if (!ticket) {
    const exists = await SupportTicket.exists({
      ...customerFilter(customer),
      _id: id,
    });

    if (!exists) {
      return failure(res, "Support ticket not found.", 404);
    }

    return failure(
      res,
      "This ticket is closed. Please create a new ticket if you need further assistance.",
      409,
    );
  }

  // Customer response reopens waiting tickets

  if (ticket.status === "waiting_customer") {
    await SupportTicket.updateOne(
      {
        _id: ticket._id,
        ...customerFilter(customer),
        status: "waiting_customer",
      },
      {
        $set: {
          status: "in_progress",
        },
      },
    );
  }

  // Save customer reply in activity history

  await addCustomerActivity(ticket, customer, "customer_reply", cleanMessage);

  return success(
    res,
    "Your reply has been added successfully.",
    {
      caseId: ticket.caseId,
      status:
        ticket.status === "waiting_customer" ? "in_progress" : ticket.status,
    },
    201,
  );
});
