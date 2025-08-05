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
    trim: true,
    validate: {
      validator: function(v) {
        // Basic domain format validation
        return /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/.test(v);
      },
      message: props => `${props.value} is not a valid domain!`
    }
  },
  shopUsername: {
    type: String,
    required: true,
    index: true
  },
  status: {
    type: String,
    enum: ["pending", "verified", "active", "failed", "suspended"],
    default: "pending",
  },
  sslStatus: {
    type: String,
    enum: ["pending", "active", "failed", "processing"],
    default: "pending",
  },
  verificationMethod: {
    type: String,
    enum: ["dns", "file", "email"],
    default: "dns"
  },
  verificationData: {
    token: String,
    expiresAt: Date,
    verifiedAt: Date
  },
  dnsRecords: [{
    type: { type: String, enum: ["CNAME", "A", "TXT", "NS"] },
    name: String,
    value: String,
    required: Boolean,
    verified: Boolean,
    verificationError: String
  }],
  sslCertificate: {
    issuedAt: Date,
    expiresAt: Date,
    renewAt: Date,
    certificatePath: String,
    keyPath: String
  },
  isPrimary: {
    type: Boolean,
    default: false
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for faster queries
CustomDomainSchema.index({ shopId: 1, status: 1 });
CustomDomainSchema.index({ customDomain: 1, status: 1 });

// Update timestamps
CustomDomainSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Virtual for domain status
CustomDomainSchema.virtual('isActive').get(function() {
  return this.status === 'active' && this.sslStatus === 'active';
});

// Pre-remove hook to clean up SSL certificates
CustomDomainSchema.pre('remove', async function(next) {
  try {
    await cleanupSSLCertificate(this.customDomain);
    next();
  } catch (err) {
    next(err);
  }
});

export default mongoose.model("CustomDomain", CustomDomainSchema);