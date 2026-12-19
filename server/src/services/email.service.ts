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



const resendApiKey = RESEND_API_KEY;
const emailFrom = EMAIL_FROM;

if (!resendApiKey) {
  throw new Error("RESEND_API_KEY is missing");
}

if (!emailFrom) {
  throw new Error("EMAIL_FROM is missing");
}

const resend = new Resend(resendApiKey);

async function sendOtpEmail(
  email: string,
  otp: string,
  subject: string,
  type: "signup" | "password-reset"
) {
  const { data, error } = await resend.emails.send({
    from: emailFrom,
    to: [email],
    subject,
    html: otpTemplate(otp, type),
  });

  if (error) {
    console.error("Resend email error:", error);
    throw new Error("Unable to send OTP email");
  }

  return data;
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