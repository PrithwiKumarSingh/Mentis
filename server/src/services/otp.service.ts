import bcrypt from "bcrypt";
import { generateOtp } from "../utils/otp";

export async function createOtp() {
  const otp = generateOtp();
  const otpHash = await bcrypt.hash(otp, 10);

  return {
    otp,
    otpHash,
  };
}

export async function verifyOtp(
  otp: string,
  otpHash: string
) {
  return bcrypt.compare(otp, otpHash);
}