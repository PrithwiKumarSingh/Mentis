import mongoose, { Schema } from "mongoose";

const pendingSignupSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    passwordHash: {
      type: String,
      required: true,
    },

    otpHash: {
      type: String,
      required: true,
    },

    attempts: {
      type: Number,
      default: 0,
    },

    lastSentAt: {
      type: Date,
      required: true,
    },

    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// MongoDB automatically removes expired documents
pendingSignupSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

export const PendingSignup = mongoose.model(
  "PendingSignup",
  pendingSignupSchema
);