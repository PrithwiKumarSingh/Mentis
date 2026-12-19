import nodemailer from "nodemailer";
import { otpTemplate } from "../utils/otpTemplate";

const transpoter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD
    }
})

export async function sendSignupOtp(email:string, otp: string ) {
    const info = await transpoter.sendMail({
        from: `"Mentis Security" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Mentis — Verify your email address",
        text: `Your Mentis verification code is ${otp}. It expires in 10 minutes.`,
        html: otpTemplate(otp)

    })
}