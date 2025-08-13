
import mongoose from "mongoose";

const CustomDomainSchema = new mongoose.Schema({
    shopId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Shop",
        required: true
    },
      shopUsername: { type: String, required: true },
    customDomain: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    sslStatus: {
        type: String,
        enum: ["pending", "active", "failed"],
        default: "pending"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model("CustomDomain", CustomDomainSchema);
