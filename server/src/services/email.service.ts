import nodemailer from "nodemailer";
import { otpTemplate } from "../utils/otpTemplate";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD
    }
})

export async function sendSignupOtp(
  email: string,
  otp: string
) {
  await transporter.sendMail({
    from: `"Mentis" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Verify your Mentis account",
    html: otpTemplate(otp, "signup"),
  });
}

export async function sendPasswordResetOtp(
  email: string,
  otp: string
) {
  await transporter.sendMail({
    from: `"Mentis" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Reset your Mentis password",
    html: otpTemplate(otp, "password-reset"),
  });
}