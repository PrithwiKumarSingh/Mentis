import { AppError } from "../utils/AppError";
import { User } from "../models/user";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { JWT_PASSWORD } from "../config/config";
import { sendSignupOtp } from "./email.service";
import { PendingSignup } from "../models/pendingSignup";
import { createOtp, verifyOtp } from "./otp.service";


type AuthInput = {
    email: unknown;
    password: unknown;
}
export function normalizeEmail(email: unknown): string {
  if (typeof email !== "string") {
    throw new AppError("Email is required", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();

  if ( !normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new AppError("Enter a valid email address", 400);
  }

  if (normalizedEmail.length > 254) {
    throw new AppError("Email is too long", 400);
  }

  return normalizedEmail;
}

export function validatePassword(password: unknown): string {
  if (typeof password !== "string" || !password) {
    throw new AppError("Password is required", 400);
  }

  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new AppError(
      "Password exceeds the supported length",
      400
    );
  }

  return password;
}

export async function signin(input:AuthInput) {
          const email = normalizeEmail(input.email);
          const password = validatePassword(input.password);
        

            const user = await User.findOne({
              email: email.toLowerCase().trim(),
            }).select("+password");
        
            if (!user || !user.password) {
                throw new AppError("Invalid email or passwrod", 401)
            }
        
            const isPasswordValid = await bcrypt.compare(password, user.password);
        
            if (!isPasswordValid) {
                throw new AppError( "Invalid email or password", 401)
            }
        
            const token = jwt.sign(
              {
                id: user._id,
              },
              JWT_PASSWORD,
              {
                expiresIn: "7d"
              }
            );

        
            return {
                token,
                email: user.email
            }
}

export async function requestSignupOtp(emailInput: unknown,passwordInput: unknown) {
  if (typeof emailInput !== "string" ||typeof passwordInput !== "string") {
      throw new AppError("Email and password are required",400);
  }

  const email = emailInput.trim().toLowerCase();
  const password = passwordInput;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new AppError(
      "Enter a valid email address",
      400
    );
  }

  if (password.length < 8) {
    throw new AppError(
      "Password must contain at least 8 characters",
      400
    );
  }

  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new AppError(
      "Password is too long",
      400
    );
  }

  const existingUser = await User.findOne({
    email,
  }).select("+password googleId");

  const isGoogleOnlyUser = Boolean(existingUser?.googleId) && !existingUser?.password;

  // Password account already exists
  if (existingUser?.password) {
    throw new AppError(
      "Email already in use. Please sign in.",
      409
    );
  }

  // A user exists but is neither a valid Google-only
  // account nor a password account
  if (existingUser && !isGoogleOnlyUser) {
    throw new AppError(
      "An account already exists with this email.",
      409
    );
  }

  const existingPendingSignup = await PendingSignup.findOne({ email });

  if (existingPendingSignup?.lastSentAt) {
    const secondsSinceLastOtp =
      (Date.now() -
        existingPendingSignup.lastSentAt.getTime()) /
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

  const passwordHash = await bcrypt.hash(
    password,
    12
  );

  const { otp, otpHash } = await createOtp();

  await PendingSignup.findOneAndUpdate(
    { email },
    {
      email,

      // null for a new user
      // existing Google user's ID for account linking
      userId: existingUser?._id ?? null,

      passwordHash,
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

  await sendSignupOtp(email, otp);

  return {
    email,
    message: "OTP sent successfully",
  };
}

export async function verifySignupOtp(emailInput: unknown,otpInput: unknown ) {
  if (typeof emailInput !== "string" ||typeof otpInput !== "string") {
    throw new AppError("Email and OTP are required",400);
  }

  const email = emailInput.trim().toLowerCase();
  const otp = otpInput.trim();

  if (!/^\d{6}$/.test(otp)) {
    throw new AppError("Invalid OTP format", 400);
  }

  const pendingSignup = await PendingSignup.findOne({ email });

  if (!pendingSignup) {
    throw new AppError(
      "OTP expired or signup request not found",
      400
    );
  }

  if (pendingSignup.expiresAt < new Date()) {
    await PendingSignup.deleteOne({ email });

    throw new AppError(
      "OTP has expired",
      400
    );
  }

  if (pendingSignup.attempts >= 5) {
    await PendingSignup.deleteOne({ email });

    throw new AppError(
      "Too many incorrect attempts",
      429
    );
  }

  const isValid = await verifyOtp( otp, pendingSignup.otpHash );

  if (!isValid) {
    await PendingSignup.updateOne(
      { email },
      { $inc: { attempts: 1 } }
    );

    throw new AppError(
      "Invalid OTP",
      400
    );
  }

  const name = email
      .replace(/@.*$/, "")
      .replace(/\d/g, "") || "User";

      const user = pendingSignup.userId 
        ? await User.findByIdAndUpdate(pendingSignup.userId,
                {
                  $Set: {
                    password: pendingSignup.passwordHash,
                    isEmailVerified: true,
                    emailVerifiedAt: new Date(),
                  }
                },
                {
                  returnDocument: "after"
                }
            )
        : await User.create({
              name,
              email,
              password: pendingSignup.passwordHash,
              isEmailVerified: true,
              emailVerifiedAt: new Date(),
            });
      
if (!user) {
    throw new AppError(
      "Unable to create or update account",
      500
    );
  }

  await PendingSignup.deleteOne({ 
      _id: pendingSignup._id
   });

  const token = jwt.sign(
    {
      id: user._id.toString(),
    },
    JWT_PASSWORD,
    {
      expiresIn: "7d",
    }
  );

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  };
}

export async function resendSignupOtp(
  emailInput: unknown
) {
  if (typeof emailInput !== "string") {
    throw new AppError("Email is required", 400);
  }

  const email = emailInput.trim().toLowerCase();

  const pendingSignup = await PendingSignup.findOne({
    email,
  });

  if (!pendingSignup) {
    throw new AppError(
      "Signup request not found. Please enter your details again.",
      400
    );
  }

  const secondsSinceLastOtp =
    (Date.now() -
      pendingSignup.lastSentAt.getTime()) /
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

  const { otp, otpHash } = await createOtp();

  await PendingSignup.updateOne(
    { email },
    {
      $set: {
        otpHash,
        attempts: 0,
        lastSentAt: new Date(),
        expiresAt: new Date(
          Date.now() + 10 * 60 * 1000
        ),
      },
    }
  );

  await sendSignupOtp(email, otp);

  return {
    message: "OTP resent successfully",
  };
}