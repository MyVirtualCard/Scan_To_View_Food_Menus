import mongoose from "mongoose";
const { Schema } = mongoose;
const attachment = new Schema({
  fileName: { type: String, trim: true, maxlength: 255 },
  url: { type: String, trim: true, maxlength: 2048 },
  publicId: String,
  mimeType: String,
  size: { type: Number, min: 0 },
});
const notification = new Schema(
  {
    status: {
      type: String,
      enum: ["pending", "sending", "sent", "failed"],
      default: "pending",
    },
    sentAt: Date,
    attempts: { type: Number, default: 0 },
    lastError: { type: String, maxlength: 1000 },
  },
  { _id: false },
);
const schema = new Schema(
  {
    companyOwner: { type: Schema.Types.ObjectId, required: true, index: true },
    createdBy: { type: Schema.Types.ObjectId, required: true },
    client: { type: Schema.Types.ObjectId, default: null, index: true },
    assignedTo: { type: Schema.Types.ObjectId, default: null, index: true },
    caseId: {
      type: String,
      required: true,
      immutable: true,
      uppercase: true,
      trim: true,
    },
    customer: {
      name: { type: String, required: true, trim: true, maxlength: 160 },
      email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        maxlength: 254,
      },
      phone: { type: String, trim: true, maxlength: 40 },
    },
    category: {
      type: String,
      required: true,
      enum: [
        "technical",
        "renewal",
        "payment",
        "domain_mapping",
        "hosting",
        "ssl",
        "website_change",
        "account",
        "other",
      ],
      index: true,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
      index: true,
    },
    status: {
      type: String,
      enum: [
        "open",
        "assigned",
        "in_progress",
        "waiting_customer",
        "resolved",
        "closed",
      ],
      default: "open",
      index: true,
    },
    subject: { type: String, required: true, trim: true, maxlength: 180 },
    description: { type: String, required: true, trim: true, maxlength: 10000 },
    // ObjectId references; connect/populate your actual CRM models after verifying their model names.
    relatedContract: {
      type: Schema.Types.ObjectId,
      default: null,
      index: true,
    },
    relatedDomain: { type: Schema.Types.ObjectId, default: null, index: true },
    relatedService: { type: String, trim: true, maxlength: 120 },
    attachments: { type: [attachment], default: [] },
    resolution: {
      summary: { type: String, trim: true, maxlength: 5000 },
      resolvedBy: { type: Schema.Types.ObjectId, default: null },
      resolvedAt: Date,
      closedAt: Date,
    },
    emailNotifications: {
      closed: { type: notification, default: () => ({ status: "pending" }) },
    },
    lastCustomerReplyAt: Date,
    lastActivityAt: { type: Date, default: Date.now, index: true },
    isDeleted: { type: Boolean, default: false, index: true },
  },
  { timestamps: true },
);
schema.index({ companyOwner: 1, caseId: 1 }, { unique: true });
schema.index({ companyOwner: 1, status: 1, createdAt: -1 });
schema.index({ companyOwner: 1, assignedTo: 1, status: 1 });
schema.index({ companyOwner: 1, client: 1, createdAt: -1 });
export default mongoose.models.SupportTicket ||
  mongoose.model("SupportTicket", schema);
