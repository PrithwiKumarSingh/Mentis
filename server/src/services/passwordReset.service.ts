// src/services/passwordReset.service.ts

import bcrypt from "bcrypt";
import { User } from "../models/user";
import { PasswordReset } from "../models/passwordReset";
import { AppError } from "../utils/AppError";
import {
  createOtp,
  verifyOtp,
} from "./otp.service";
import { sendPasswordResetOtp } from "./email.service";
import { normalizeEmail, validatePassword } from "./auth.service";

const GENERIC_MESSAGE =
  "If an account exists with this email, an OTP has been sent.";


export async function requestPasswordResetOtp(
  emailInput: unknown
) {
  const email = normalizeEmail(emailInput);

  const user = await User.findOne({ email });

  if (!user) {
    return {
      message: GENERIC_MESSAGE,
    };
  }

  const existingReset = await PasswordReset.findOne({
    email,
  });

  if (existingReset?.lastSentAt) {
    const secondsSinceLastOtp =
      (Date.now() -
        existingReset.lastSentAt.getTime()) /
      1000;

    if (secondsSinceLastOtp < 60) {
      const remainingSeconds = Math.ceil(
        60 - secondsSinceLastOtp
      );

      throw new AppError(
        `Please wait ${remainingSeconds} seconds before requesting another OTP`,
        429
      );
    }
  }

  const { otp, otpHash } = await createOtp();

  await PasswordReset.findOneAndUpdate(
    { email },
    {
      userId: user._id,
      email,
      otpHash,
      attempts: 0,
      lastSentAt: new Date(),
      expiresAt: new Date(
        Date.now() + 10 * 60 * 1000
      ),
    },
    {
      upsert: true,
      returnDocument: "after",
    }
  );

  await sendPasswordResetOtp(email, otp);

  return {
    message: GENERIC_MESSAGE,
  };
}

export async function resetPassword(
  emailInput: unknown,
  otpInput: unknown,
  newPasswordInput: unknown
) {
  const email = normalizeEmail(emailInput);

  if (typeof otpInput !== "string") {
    throw new AppError("OTP is required", 400);
  }

  const otp = otpInput.trim();

  if (!/^\d{6}$/.test(otp)) {
    throw new AppError(
      "Invalid OTP format",
      400
    );
  }

  const newPassword:string = validatePassword(newPasswordInput);

  const resetRequest = await PasswordReset.findOne({
    email,
  });

  if (!resetRequest) {
    throw new AppError(
      "OTP expired or reset request not found",
      400
    );
  }

  if (resetRequest.expiresAt < new Date()) {
    await PasswordReset.deleteOne({
      _id: resetRequest._id,
    });

    throw new AppError(
      "OTP has expired",
      400
    );
  }

  if (resetRequest.attempts >= 5) {
    await PasswordReset.deleteOne({
      _id: resetRequest._id,
    });

    throw new AppError(
      "Too many incorrect attempts",
      429
    );
  }

  const isValidOtp = await verifyOtp(
    otp,
    resetRequest.otpHash
  );

  if (!isValidOtp) {
    await PasswordReset.updateOne(
      { _id: resetRequest._id },
      {
        $inc: {
          attempts: 1,
        },
      }
    );

    throw new AppError(
      "Invalid OTP",
      400
    );
  }

  const passwordHash = await bcrypt.hash(
    newPassword,
    12
  );

  const user = await User.findOneAndUpdate(
    {
      _id: resetRequest.userId,
      email,
    },
    {
      $set: {
        password: passwordHash,
        isEmailVerified: true,
        emailVerifiedAt: new Date(),
      },
    },
    {
      returnDocument: "after",
    }
  );

  if (!user) {
    throw new AppError(
      "Unable to update password",
      500
    );
  }

  await PasswordReset.deleteOne({
    _id: resetRequest._id,
  });

  return {
    message:
      "Password reset successfully. Please sign in again.",
  };
}
