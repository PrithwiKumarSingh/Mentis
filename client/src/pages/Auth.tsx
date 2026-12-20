import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ClipboardEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { LuBrain } from "react-icons/lu";
import { toast } from "../utils/toast";
import { BACKEND_URL } from "../config";

type AuthMode = "login" | "signup";
type SignupStep = "details" | "otp";
type ForgotStep = "email" | "otp" | "password";
const SIGNUP_OTP_STEP_KEY = "mentis.signup.otp-step";
const SIGNUP_OTP_EMAIL_KEY = "mentis.signup.otp-email";

export default function Auth() {
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);
  const navigate = useNavigate();
  const location = useLocation();
  const mode: AuthMode = location.pathname === "/signup" ? "signup" : "login";
  const previousMode = useRef(mode);
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [signupStep, setSignupStep] = useState<SignupStep>(() =>
    location.pathname === "/signup" && sessionStorage.getItem(SIGNUP_OTP_STEP_KEY) === "otp" ? "otp" : "details",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [signupEmail, setSignupEmail] = useState(() =>
    location.pathname === "/signup" ? sessionStorage.getItem(SIGNUP_OTP_EMAIL_KEY) ?? "" : "",
  );
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [resendSeconds, setResendSeconds] = useState(60);
  const [forgotStep, setForgotStep] = useState<ForgotStep | null>(null);
  const [forgotEmail, setForgotEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  async function verifyUser() {
    try {
      await axios.get(`${BACKEND_URL}/api/v1/users/me`, { withCredentials: true });
      setAuthenticated(true);
    } catch {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      setAuthenticated(false);
    }
  }

  useEffect(() => {
    verifyUser();
  }, []);

  useEffect(() => {
    if (previousMode.current !== mode) {
      previousMode.current = mode;
      setSignupStep("details");
      setSignupEmail("");
      setOtp(["", "", "", "", "", ""]);
      setForgotStep(null);
      sessionStorage.removeItem(SIGNUP_OTP_STEP_KEY);
      sessionStorage.removeItem(SIGNUP_OTP_EMAIL_KEY);
    }
  }, [mode]);

  function returnToSignupDetails() {
    setSignupStep("details");
    setOtp(["", "", "", "", "", ""]);
    sessionStorage.removeItem(SIGNUP_OTP_STEP_KEY);
    sessionStorage.removeItem(SIGNUP_OTP_EMAIL_KEY);
  }

  useEffect(() => {
    if (!((mode === "signup" && signupStep === "otp") || forgotStep === "otp")) return;

    const timer = window.setInterval(() => {
      setResendSeconds((seconds) => Math.max(seconds - 1, 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [mode, signupStep, forgotStep]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      setLoading(true);
      const response = await axios.post(
        `${BACKEND_URL}/api/v1/auth/signin`,
        { email: email.trim(), password: password.trim() },
        { withCredentials: true },
      );

      localStorage.setItem("username", response.data.email);
      localStorage.setItem("token", response.data.token);
      localStorage.removeItem("mentis.signed-out");
      navigate("/dashboard");
      toast("Login Successfully", {
        position: "bottom-right",
        theme: "colored",
        type: "success",
        autoClose: 3000,
      });
    } catch {
      toast("Invalid username or password", {
        position: "bottom-right",
        theme: "colored",
        type: "error",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleSignup(
  event: FormEvent<HTMLFormElement>
) {
  event.preventDefault();

  try {
    setLoading(true);

    // Step 1: Request OTP
    if (signupStep === "details") {
      const signupEmailValue = email.trim().toLowerCase();
      const signupPasswordValue = password;

      const response = await axios.post(
        `${BACKEND_URL}/api/v1/auth/signup/request-otp`,
        {
          email: signupEmailValue,
          password: signupPasswordValue,
        },
        {
          withCredentials: true,
        }
      );

      setSignupEmail(signupEmailValue);
      setOtp(["", "", "", "", "", ""]);
      setResendSeconds(60);
      sessionStorage.setItem(SIGNUP_OTP_STEP_KEY, "otp");
      sessionStorage.setItem(SIGNUP_OTP_EMAIL_KEY, signupEmailValue);
      setSignupStep("otp");

      toast(
        response.data.message ||
          "OTP sent to your email",
        {
          position: "bottom-right",
          theme: "colored",
          type: "success",
          autoClose: 3000,
        }
      );

      return;
    }

    // Step 2: Verify OTP
    const otpValue = otp.join("");

    if (!/^\d{6}$/.test(otpValue)) {
      toast("Please enter the complete 6-digit OTP", {
        position: "bottom-right",
        theme: "colored",
        type: "error",
        autoClose: 3000,
      });

      return;
    }

    const response = await axios.post(
      `${BACKEND_URL}/api/v1/auth/signup/verify-otp`,
      {
        email: signupEmail,
        otp: otpValue,
      },
      {
        withCredentials: true,
      }
    );

    // Backend creates the user and sets the HTTP-only cookie
    localStorage.setItem(
      "username",
      response.data.user.email
    );
    localStorage.removeItem("mentis.signed-out");
    sessionStorage.removeItem(SIGNUP_OTP_STEP_KEY);
    sessionStorage.removeItem(SIGNUP_OTP_EMAIL_KEY);

    navigate("/dashboard");

    toast("Account created successfully", {
      position: "bottom-right",
      theme: "colored",
      type: "success",
      autoClose: 3000,
    });
  } catch (error: any) {
    const message =
      error.response?.data?.message ||
      "Something went worng!";

    toast(message, {
      position: "bottom-right",
      theme:"dark",
      type: "warning",
      autoClose: 3000,
    });
  } finally {
    setLoading(false);
  }
}

  async function requestPasswordOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    try {
      setLoading(true);
      await axios.post(`${BACKEND_URL}/api/v1/auth/forgot-password/request-otp`, {
        email: normalizedEmail,
      }, {
        withCredentials: true,
      });
      setForgotEmail(normalizedEmail);
      setOtp(["", "", "", "", "", ""]);
      setResendSeconds(60);
      setForgotStep("otp");
      toast.success("If the account exists, a verification code has been sent.", {
        position: "bottom-right",
        theme: "colored",
        autoClose: 3000,
      });
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Could not request a verification code. Try again.", {
        position: "bottom-right",
        theme: "colored",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  }

  function continuePasswordReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (otp.some((digit) => !digit)) return;
    setForgotStep("password");
  }

  async function resetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("The passwords do not match.", {
        position: "bottom-right",
        theme: "colored",
        autoClose: 3000,
      });
      return;
    }

    try {
      setLoading(true);
      await axios.post(`${BACKEND_URL}/api/v1/auth/forgot-password/reset`, {
        email: forgotEmail,
        otp: otp.join(""),
        newPassword,
      }, {
        withCredentials: true,
      });
      setForgotStep(null);
      setEmail(forgotEmail);
      setPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setOtp(["", "", "", "", "", ""]);
      toast.success("Password reset successfully. You can now log in.", {
        position: "bottom-right",
        theme: "colored",
        autoClose: 3000,
      });
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Could not reset your password. Check the code and try again.", {
        position: "bottom-right",
        theme: "colored",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  }

  function handleOtpChange(index: number, value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 6);
    setOtp((current) => {
      const next = [...current];
      if (!digits) {
        next[index] = "";
        return next;
      }
      digits.split("").forEach((digit, offset) => {
        if (index + offset < 6) next[index + offset] = digit;
      });
      return next;
    });

    if (digits) otpRefs.current[Math.min(index + digits.length, 5)]?.focus();
  }

  function handleOtpPaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const digits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    setOtp(Array.from({ length: 6 }, (_, index) => digits[index] ?? ""));
    otpRefs.current[Math.min(digits.length, 5)]?.focus();
  }

  function handleOtpKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      otpRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  }

  async function handleResendOtp() {
  if (resendSeconds > 0) {
    return;
  }

  if (forgotStep === "otp") {
    try {
      setLoading(true);
      const response = await axios.post(
        `${BACKEND_URL}/api/v1/auth/forgot-password/request-otp`,
        { email: forgotEmail },
        {withCredentials: true}
      );
      setResendSeconds(60);
      toast(response.data.message || "A new verification code has been sent.", {
        position: "bottom-right",
        theme: "colored",
        type: "success",
        autoClose: 3000,
      });
    } catch (error: any) {
      toast(error.response?.data?.message || "Could not resend the verification code.", {
        position: "bottom-right",
        theme: "colored",
        type: "error",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
    return;
  }

  if (!signupEmail) return;

  try {
    setLoading(true);

    const response = await axios.post(
      `${BACKEND_URL}/api/v1/auth/signup/resend-otp`,
      {
        email: signupEmail,
      },
      {
        withCredentials: true,
      }
    );

    setResendSeconds(60);

    toast(
      response.data.message ||
        "OTP sent again",
      {
        position: "bottom-right",
        theme: "colored",
        type: "success",
        autoClose: 3000,
      }
    );
  } catch (error: any) {
    const message =
      error.response?.data?.message ||
      "Unable to resend OTP";

    toast(message, {
      position: "bottom-right",
      theme: "colored",
      type: "error",
      autoClose: 3000,
    });
  } finally {
    setLoading(false);
  }
}

  function startForgotPassword() {
    setForgotEmail(email.trim().toLowerCase());
    setOtp(["", "", "", "", "", ""]);
    setForgotStep("email");
  }

  function goBackFromForgotPassword() {
    if (forgotStep === "password") {
      setForgotStep("otp");
      return;
    }
    if (forgotStep === "otp") {
      setForgotStep("email");
      return;
    }
    setForgotStep(null);
  }

  function renderOtpInputs() {
    return (
      <div className="flex justify-center gap-2.5 py-3 sm:gap-3" aria-label="Six digit verification code">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(element) => { otpRefs.current[index] = element; }}
            aria-label={`Verification digit ${index + 1}`}
            autoComplete={index === 0 ? "one-time-code" : "off"}
            inputMode="numeric"
            pattern="[0-9]"
            maxLength={6}
            required
            value={digit}
            onChange={(event) => handleOtpChange(index, event.target.value)}
            onKeyDown={(event) => handleOtpKeyDown(index, event)}
            onPaste={index === 0 ? handleOtpPaste : undefined}
            className="h-12 min-w-0 w-10 rounded-xl border border-slate-300 bg-white text-center text-xl font-semibold text-slate-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white sm:h-14 sm:w-12"
          />
        ))}
      </div>
    );
  }

  function continueWithGoogle() {
    setLoading(true);
    window.location.href = `${BACKEND_URL}/api/auth/google`;
  }

  if (authenticated === true) {
    return <Navigate to="/dashboard" replace />;
  }

  const isSignup = mode === "signup";
  const isSignupOtpStep = isSignup && signupStep === "otp";
  const isForgot = forgotStep !== null;
  const isForgotOtpStep = forgotStep === "otp";
  const isOtpStep = isSignupOtpStep || isForgotOtpStep;
  const formSubmit = isForgot
    ? forgotStep === "email"
      ? requestPasswordOtp
      : forgotStep === "otp"
        ? continuePasswordReset
        : resetPassword
    : isSignup
      ? handleSignup
      : handleLogin;

  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-slate-50 px-4 py-8 transition-colors dark:bg-[#080b1c] sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-40 h-80 w-80 rounded-full bg-violet-300/30 blur-3xl dark:bg-violet-700/20" />
        <div className="absolute -bottom-48 -right-24 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl dark:bg-indigo-700/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.08),transparent_55%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.14),transparent_55%)]" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-[0_24px_80px_-36px_rgba(49,46,129,0.4)] backdrop-blur-xl dark:border-white/10 dark:bg-[#10152b]/95 dark:shadow-[0_24px_80px_-36px_rgba(0,0,0,0.9)] sm:p-8"
      >
        <header className="mb-7 text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-100 text-[#5046E4] dark:bg-violet-500/15 dark:text-violet-300"><LuBrain size={25} /></span>
            <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Mentis</span>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Your ideas, ready when you are.</p>
        </header>

        <nav aria-label="Authentication mode" className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-white/5">
          <Link to="/signin" onClick={() => setForgotStep(null)} aria-current={!isSignup ? "page" : undefined} className={`flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-semibold transition ${!isSignup ? "bg-white text-[#5046E4] shadow-sm dark:bg-[#202744] dark:text-violet-200" : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"}`}>
            Log in
          </Link>
          <Link to="/signup" onClick={() => setForgotStep(null)} aria-current={isSignup ? "page" : undefined} className={`flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-semibold transition ${isSignup ? "bg-white text-[#5046E4] shadow-sm dark:bg-[#202744] dark:text-violet-200" : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"}`}>
            Sign up
          </Link>
        </nav>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${mode}-${signupStep}-${forgotStep}`}
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -28 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="min-h-104"
          >
            <div className="mb-5">
              {(isSignupOtpStep || isForgot) && (
                <button type="button" onClick={isForgot ? goBackFromForgotPassword : returnToSignupDetails} className="mb-4 inline-flex min-h-9 items-center gap-1.5 rounded-lg pr-2 text-sm font-medium text-slate-500 transition hover:text-violet-700 dark:text-slate-400 dark:hover:text-violet-200">
                  <ArrowLeft size={16} /> {isForgot ? "Back" : "Edit your details"}
                </button>
              )}
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-violet-600 dark:text-violet-300">
                {isForgotOtpStep || isOtpStep ? <Mail size={14} /> : isForgot ? <ShieldCheck size={14} /> : isSignup ? <ShieldCheck size={14} /> : <LockKeyhole size={14} />}
                {isForgot ? forgotStep === "email" ? "Account recovery" : forgotStep === "otp" ? "Verify your email" : "Secure your account" : isOtpStep ? "Email verification" : isSignup ? "Create your space" : "Welcome back"}
              </div>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {isForgot ? forgotStep === "email" ? "Forgot password?" : forgotStep === "otp" ? "Check your inbox" : "Create a new password" : isOtpStep ? "Check your inbox" : isSignup ? "Create your account" : "Log in to Mentis"}
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                {isForgot
                  ? forgotStep === "email"
                    ? "Enter the email address linked to your account."
                    : forgotStep === "otp"
                      ? <>Enter the six digit code sent to <span className="font-medium text-slate-700 dark:text-slate-200">{forgotEmail}</span>.</>
                      : "Choose and confirm your new password."
                  : isOtpStep
                    ? <>Enter the six digit code for <span className="font-medium text-slate-700 dark:text-slate-200">{signupEmail}</span>.</>
                    : isSignup
                      ? "Start saving and organizing the things you learn."
                      : "Continue to your personal knowledge space."}
              </p>
            </div>

            <form onSubmit={formSubmit} className="space-y-4">
              {isForgot ? (
                forgotStep === "email" ? (
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="forgot-email">
                    Email address
                    <input id="forgot-email" value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" required placeholder="you@example.com" className="mt-1.5 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5046E4] focus:ring-2 focus:ring-[#5046E4]/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500" />
                  </label>
                ) : forgotStep === "otp" ? (
                  <>
                    {renderOtpInputs()}
                    <div className="flex flex-col items-center gap-1 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
                      <p>Didn’t get the email? Check your spam folder.</p>
                      <button type="button" onClick={handleResendOtp} disabled={resendSeconds > 0 || loading} className="min-h-8 rounded-md px-2 font-semibold text-violet-600 transition hover:text-violet-700 disabled:cursor-default disabled:font-medium disabled:text-slate-400 dark:text-violet-300 dark:hover:text-violet-200 dark:disabled:text-slate-500">
                        {resendSeconds > 0 ? `Resend code in ${String(Math.floor(resendSeconds / 60)).padStart(2, "0")}:${String(resendSeconds % 60).padStart(2, "0")}` : "Resend code"}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="new-password">
                      New password
                      <div className="relative mt-1.5">
                        <input id="new-password" type={showNewPassword ? "text" : "password"} autoComplete="new-password" required value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="Enter a new password" className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 pr-11 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5046E4] focus:ring-2 focus:ring-[#5046E4]/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500" />
                        <button type="button" onClick={() => setShowNewPassword((visible) => !visible)} aria-label={showNewPassword ? "Hide new password" : "Show new password"} className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-xl text-slate-400 transition hover:text-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-500 dark:hover:text-violet-300">
                          {showNewPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                        </button>
                      </div>
                    </label>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="confirm-password">
                      Confirm new password
                      <div className="relative mt-1.5">
                        <input id="confirm-password" type={showConfirmPassword ? "text" : "password"} autoComplete="new-password" required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Re-enter your new password" className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 pr-11 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5046E4] focus:ring-2 focus:ring-[#5046E4]/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500" />
                        <button type="button" onClick={() => setShowConfirmPassword((visible) => !visible)} aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"} className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-xl text-slate-400 transition hover:text-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-500 dark:hover:text-violet-300">
                          {showConfirmPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                        </button>
                      </div>
                    </label>
                  </>
                )
              ) : !isSignupOtpStep ? (
                <>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="auth-email">
                    Email address
                    <input id="auth-email" value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" required placeholder="you@example.com" className="mt-1.5 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5046E4] focus:ring-2 focus:ring-[#5046E4]/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500" />
                  </label>

                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="auth-password">
                    Password
                    <div className="relative mt-1.5">
                      <input id="auth-password" value={password} onChange={(event) => setPassword(event.target.value)} type={showPassword ? "text" : "password"} autoComplete={isSignup ? "new-password" : "current-password"} required placeholder={isSignup ? "Create a password" : "Enter your password"} className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 pr-11 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5046E4] focus:ring-2 focus:ring-[#5046E4]/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500" />
                      <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-xl text-slate-400 transition hover:text-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-500 dark:hover:text-violet-300 cursor-pointer">
                        {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                      </button>
                    </div>
                  </label>
                  {!isSignup && (
                    <div className="-mt-1 flex justify-end">
                      <button type="button" onClick={startForgotPassword} className="min-h-8 rounded-md text-sm font-semibold text-violet-600 transition hover:text-violet-700 dark:text-violet-300 dark:hover:text-violet-200 cursor-pointer">Forgot password?</button>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {renderOtpInputs()}
                  <div className="flex flex-col items-center gap-1 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
                    <p>Didn’t get the email? Check your spam folder.</p>
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={resendSeconds > 0}
                      className="min-h-8 rounded-md px-2 font-semibold text-violet-600 transition hover:text-violet-700 disabled:cursor-default disabled:font-medium disabled:text-slate-400 dark:text-violet-300 dark:hover:text-violet-200 dark:disabled:text-slate-500"
                    >
                      {resendSeconds > 0
                        ? `Resend code in ${String(Math.floor(resendSeconds / 60)).padStart(2, "0")}:${String(resendSeconds % 60).padStart(2, "0")}`
                        : "Resend code"}
                    </button>
                  </div>
                </>
              )}

              <button type="submit" disabled={loading} className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#5046E4] px-4 text-sm font-semibold text-white shadow-lg shadow-violet-600/15 transition hover:bg-[#4338ca] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus-visible:ring-offset-[#10152b] cursor-pointer">
                {loading ? "Please wait…" : isForgot ? forgotStep === "email" ? "Send code" : forgotStep === "otp" ? "Continue" : "Reset password" : isSignupOtpStep ? "Create account" : isSignup ? "Continue" : "Log in"}
                {!loading && <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />}
              </button>
            </form>

            {!isOtpStep && !isForgot && (
              <>
                <div className="my-5 flex items-center gap-3"><span className="h-px flex-1 bg-slate-200 dark:bg-white/10" /><span className="text-xs font-medium text-slate-400">OR CONTINUE WITH</span><span className="h-px flex-1 bg-slate-200 dark:bg-white/10" /></div>
                <button type="button" disabled={loading} onClick={continueWithGoogle} className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-violet-300 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-violet-400/50 dark:hover:bg-white/10 cursor-pointer">
                  <FcGoogle size={21} /> Continue with Google
                </button>
                <p className="mt-5 text-center text-xs leading-5 text-slate-500 dark:text-slate-400"><span className="mr-1" aria-hidden="true">🔒</span>Secure sign-in for your Mentis workspace.</p>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.section>
    </main>
  );
}
