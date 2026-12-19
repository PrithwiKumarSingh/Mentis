// src/templates/otp.template.ts

type OtpPurpose = "signup" | "password-reset";

export const otpTemplate = (
  otp: string,
  purpose: OtpPurpose = "signup"
) => {
  const code = String(otp);

  if (!/^\d{6}$/.test(code)) {
    throw new Error("Invalid OTP");
  }

  const isPasswordReset = purpose === "password-reset";

  const heading = isPasswordReset
    ? "Reset your password"
    : "Verify your email";

  const description = isPasswordReset
    ? "Use the code below to reset your Mentis password."
    : "Use the verification code below to complete your Mentis account setup.";

  const codeLabel = isPasswordReset
    ? "PASSWORD RESET CODE"
    : "VERIFICATION CODE";

  const bottomMessage = isPasswordReset
    ? "If you didn't request a password reset, you can safely ignore this email."
    : "Do not share this code with anyone. If you didn't request it, simply ignore this email.";

  return `
    <div style="background:#0b0e1c;padding:24px 12px;
                font-family:Arial,sans-serif;">

        <div style="max-width:440px;margin:auto;
                    background:#121629;padding:28px;
                    border:1px solid #2b3046;
                    border-top:4px solid #5042dc;
                    border-radius:12px;color:#f8fafc;">

            <h1 style="text-align:center;margin:0;">
                Ment<span style="color:#a99aff;">is</span>
            </h1>

            <p style="text-align:center;color:#949db5;
                      font-size:13px;">
                Save. Organize. Remember.
            </p>

            <hr style="border:0;border-top:1px solid #2b3046;
                       margin:24px 0;">

            <h2 style="text-align:center;font-size:22px;">
                ${heading}
            </h2>

            <p style="color:#a3adc2;line-height:1.6;
                      text-align:center;font-size:14px;">
                ${description}
            </p>

            <div style="background:#242044;
                        border:1px solid #494079;
                        border-radius:10px;padding:20px;
                        text-align:center;margin:24px 0;">

                <p style="color:#b5a7ff;font-size:12px;
                          letter-spacing:1px;margin:0;">
                    ${codeLabel}
                </p>

                <h1 style="color:#c4b5fd;font-size:36px;
                           letter-spacing:8px;margin:12px 0;">
                    ${code}
                </h1>

                <p style="color:#a99aff;font-size:12px;margin:0;">
                    Expires in 10 minutes
                </p>
            </div>

            <p style="color:#949db5;font-size:13px;
                      line-height:1.6;">
                ${bottomMessage}
            </p>

            <hr style="border:0;border-top:1px solid #2b3046;
                       margin:24px 0;">

            <p style="text-align:center;color:#949db5;
                      font-size:11px;margin:0;">
                &copy; ${new Date().getFullYear()} Mentis.
                Built for curious minds.
            </p>

        </div>
    </div>
  `;
};