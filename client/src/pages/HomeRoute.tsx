import { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";
import { Index } from "../components/landingPage/Index";
import { BACKEND_URL } from "../config";

export default function HomeRoute() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    axios.get(`${BACKEND_URL}/api/v1/users/me`, { withCredentials: true })
      .then(() => { if (active) setAuthenticated(true); })
      .catch(() => { if (active) setAuthenticated(false); });

    return () => { active = false; };
  }, []);

  if (authenticated === null) {
    return (
      <main className="grid min-h-dvh place-items-center bg-[#fbfaff] text-slate-700 dark:bg-[#080b1c] dark:text-slate-200" aria-label="Checking your session">
        <div className="flex items-center gap-3 text-sm font-medium">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
          Opening Mentis…
        </div>
      </main>
    );
  }

  return authenticated ? <Navigate to="/dashboard" replace /> : <Index />;
}
