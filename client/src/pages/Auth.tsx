import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "motion/react";
import { FcGoogle } from "react-icons/fc";
import { LuBrain } from "react-icons/lu";
import { Slide, toast } from "react-toastify";
import { BACKEND_URL } from "../config";

type AuthMode = "login" | "signup";

export default function Auth() {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const mode: AuthMode = location.pathname === "/signup" ? "signup" : "login";
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);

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

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      setLoading(true);
      const email = emailRef.current?.value.trim();
      const password = passwordRef.current?.value.trim();
      const response = await axios.post(
        `${BACKEND_URL}/api/v1/auth/signin`,
        { email, password },
        { withCredentials: true },
      );

      localStorage.setItem("username", response.data.email);
      localStorage.setItem("token", response.data.token);
      navigate("/dashboard");
      toast("Login Successfully", {
        position: "bottom-right",
        theme: "colored",
        type: "success",
        transition: Slide,
        autoClose: 3000,
      });
    } catch {
      toast("Invalid username or password", {
        position: "bottom-right",
        theme: "colored",
        type: "error",
        transition: Slide,
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      setLoading(true);
      const email = emailRef.current?.value.trim();
      const password = passwordRef.current?.value.trim();
      await axios.post(`${BACKEND_URL}/api/v1/auth/signup`, { email, password });

      navigate("/signin");
      toast("Sign up Successfully", {
        position: "bottom-right",
        theme: "colored",
        type: "success",
        transition: Slide,
        autoClose: 3000,
      });
    } catch {
      toast("Unable to create account. Please check your details and try again.", {
        position: "bottom-right",
        theme: "colored",
        type: "error",
        transition: Slide,
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  }

  function continueWithGoogle() {
    setLoading(true);
    window.location.href = `${BACKEND_URL}/api/auth/google`;
  }

  if (authenticated === true) {
    return <Navigate to="/dashboard" replace />;
  }

  const isSignup = mode === "signup";

  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-slate-50 px-4 py-8 transition-colors dark:bg-[#080b1c] sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-40 h-80 w-80 rounded-full bg-violet-300/30 blur-3xl dark:bg-violet-700/20" />
        <div className="absolute -bottom-48 -right-24 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl dark:bg-indigo-700/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.08),transparent_55%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.14),transparent_55%)]" />
      </div>

      {/* <motion.button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        whileTap={{ scale: 0.94 }}
        className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white/80 text-slate-600 shadow-sm backdrop-blur transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10 sm:right-6 sm:top-6"
      >
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -35, scale: 0.75 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ duration: 0.18 }}
        >
          {theme === "dark" ? <Moon size={19} /> : <Sun size={19} />}
        </motion.span>
      </motion.button> */}

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-[0_24px_80px_-36px_rgba(49,46,129,0.4)] backdrop-blur-xl dark:border-white/10 dark:bg-[#10152b]/95 dark:shadow-[0_24px_80px_-36px_rgba(0,0,0,0.9)] sm:p-8"
      >
        <header className="mb-7 text-center">
          <div className="flex items-center justify-center gap-2">
          <div className=" grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-[#5046E4] dark:bg-violet-500/15 dark:text-violet-300">
            <LuBrain size={27} />
          </div>
          <h1 className=" text-3xl md:text-4xl lg:text-4xl text-start font-bold  text-slate-900 dark:text-white sm:text-3xl">
            Mentis
          </h1>
          </div>
        </header>

        <nav aria-label="Authentication mode" className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-white/5">
          <Link
            to="/signin"
            aria-current={!isSignup ? "page" : undefined}
            className={`flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-semibold transition ${!isSignup ? "bg-white text-[#5046E4] shadow-sm dark:bg-[#202744] dark:text-violet-200" : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"}`}
          >
            Log in
          </Link>
          <Link
            to="/signup"
            aria-current={isSignup ? "page" : undefined}
            className={`flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-semibold transition ${isSignup ? "bg-white text-[#5046E4] shadow-sm dark:bg-[#202744] dark:text-violet-200" : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"}`}
          >
            Sign up
          </Link>
        </nav>

        <div className="mb-5">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            {isSignup ? "Create your account" : "Welcome back"}
          </h2>
          <p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">
            {isSignup
              ? "Start saving and organizing what you learn."
              : "Log in to continue to your Mentis workspace."}
          </p>
        </div>

        <form onSubmit={isSignup ? handleSignup : handleLogin} className="space-y-4">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="auth-username">
            Email
            <input
              id="auth-username"
              ref={emailRef}
              type="text"
              autoComplete="username"
              required
              placeholder="Your email"
              className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5046E4] focus:ring-2 focus:ring-[#5046E4]/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="auth-password">
            Password
            <input
              id="auth-password"
              ref={passwordRef}
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              required
              placeholder="Enter your password"
              className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5046E4] focus:ring-2 focus:ring-[#5046E4]/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#5046E4] px-4 text-sm font-semibold text-white shadow-lg shadow-violet-600/15 transition hover:bg-[#4338ca] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus-visible:ring-offset-[#10152b]"
          >
            {loading ? "Please wait…" : isSignup ? "Create account" : "Log in"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
          <span className="text-xs font-medium text-slate-400">OR CONTINUE WITH</span>
          <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={continueWithGoogle}
          className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-violet-300 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-violet-400/50 dark:hover:bg-white/10"
        >
          <FcGoogle size={21} />
          Continue with Google
        </button>

        <p className="mt-5 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
          <span className="mr-1" aria-hidden="true">🔒</span>
          Secure authentication powered by Google. We never post without your permission.
        </p>
      </motion.section>
    </main>
  );
}
