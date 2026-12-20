// import nodemailer from "nodemailer";
// import { otpTemplate } from "../utils/otpTemplate";

// const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_APP_PASSWORD
//     }
// })

// export async function sendSignupOtp(
//   email: string,
//   otp: string
// ) {
//   await transporter.sendMail({
//     from: `"Mentis" <${process.env.EMAIL_USER}>`,
//     to: email,
//     subject: "Verify your Mentis account",
//     html: otpTemplate(otp, "signup"),
//   });
// }

// export async function sendPasswordResetOtp(
//   email: string,
//   otp: string
// ) {
//   await transporter.sendMail({
//     from: `"Mentis" <${process.env.EMAIL_USER}>`,
//     to: email,
//     subject: "Reset your Mentis password",
//     html: otpTemplate(otp, "password-reset"),
//   });
// }





import { Resend } from "resend";
import { otpTemplate } from "../utils/otpTemplate";
import { RESEND_API_KEY, EMAIL_FROM } from "../config/config";
import { AppError } from "../utils/AppError";

const resend = new Resend(RESEND_API_KEY);

async function sendOtpEmail(
  email: string,
  otp: string,
  subject: string,
  type: "signup" | "password-reset"
) {
  try {
    const { data, error } = await resend.emails.send({
      from: EMAIL_FROM!,
      to: [email],
      subject,
      html: otpTemplate(otp, type),
    });

    if (error) {
      console.error("Resend error:", error);

      throw new AppError(
        error.message || "Unable to send OTP email",
        502
      );
    }

    return data;
  } catch (error: any) {
    console.error("Email sending failed:", error);

    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError("Unable to send OTP email", 502);
  }
}

export function sendSignupOtp(email: string, otp: string) {
  return sendOtpEmail(
    email,
    otp,
    "Verify your Mentis account",
    "signup"
  );
}

export function sendPasswordResetOtp(email: string, otp: string) {
  return sendOtpEmail(
    email,
    otp,
    "Reset your Mentis password",
    "password-reset"
  );
}