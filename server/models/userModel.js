import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // Basic User Information
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false, // hide password by default
    },


    // Account Verification
    isVerified: {
      type: Boolean,
      default: false,
    },

    emailVerificationOTP: {
      type: String,
      select: false,
    },

    emailVerificationOTPExpire: {
      type: Date,
      select: false,
    },


    // Password Reset
    passwordResetOTP: {
      type: String,
      select: false,
    },

    passwordResetOTPExpire: {
      type: Date,
      select: false,
    },


    // Refresh Token Management
    refreshToken: {
      type: String,
      select: false,
    },


    // Account Status
    isActive: {
      type: Boolean,
      default: true,
    },


    // Login Tracking
    lastLogin: {
      type: Date,
    },


    // Profile Information (Expense Tracker)
    profileImage: {
      type: String,
      default: "",
    },

    currency: {
      type: String,
      default: "INR",
    },

    timezone: {
      type: String,
      default: "Asia/Kolkata",
    },
  },
  {
    timestamps: true,
  }
);


module.exports = mongoose.model("User", userSchema);