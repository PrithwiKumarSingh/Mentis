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

const resend = new Resend(RESEND_API_KEY);

export async function sendSignupOtp(email: string, otp: string) {
  const { data, error } = await resend.emails.send({
    from: EMAIL_FROM!,
    to: [email],
    subject: "Your Mentis verification code",
    html: otpTemplate(otp),
  });

  if (error) {
    console.error("Resend email error:", error);
    throw new Error("Unable to send OTP email");
  }

  return data;
}