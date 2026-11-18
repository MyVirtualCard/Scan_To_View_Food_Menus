import mongoose from "mongoose";
const { Schema } = mongoose;
const schema = new Schema(
  {
    companyOwner: { type: Schema.Types.ObjectId, required: true, index: true },
    ticket: {
      type: Schema.Types.ObjectId,
      ref: "SupportTicket",
      required: true,
      index: true,
    },
    caseId: { type: String, required: true, index: true },
    actor: { type: Schema.Types.ObjectId, default: null },
    actorName: { type: String, trim: true, maxlength: 160 },
    actorRole: { type: String, trim: true, maxlength: 80 },
    type: {
      type: String,
      required: true,
      enum: [
        "created",
        "assigned",
        "status_changed",
        "priority_changed",
        "updated",
        "internal_note",
        "customer_reply",
        "resolved",
        "closed",
        "reopened",
        "email_sent",
        "email_failed",
      ],
    },
    message: { type: String, required: true, trim: true, maxlength: 10000 },
    visibility: {
      type: String,
      enum: ["internal", "customer"],
      default: "internal",
    },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);
schema.index({ ticket: 1, createdAt: 1 });
export default mongoose.models.TicketActivity ||
  mongoose.model("TicketActivity", schema);
