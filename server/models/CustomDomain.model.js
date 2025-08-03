
import mongoose from "mongoose";

const CustomDomainSchema = new mongoose.Schema({
  shopId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Shop", 
    required: true 
  },
  customDomain: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    trim: true
  },
  shopUsername: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "dns-validated", "active", "failed"],
    default: "pending",
  },
  sslStatus: {
    type: String,
    enum: ["pending", "active", "failed"],
    default: "pending",
  },
  dnsRecords: [{
    type: { type: String }, // 'CNAME' or 'A'
    name: String,
    value: String,
    verified: Boolean
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});
// Update the updatedAt field before saving
CustomDomainSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model("CustomDomain", CustomDomainSchema);