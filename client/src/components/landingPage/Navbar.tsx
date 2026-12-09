import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { TbBrain } from "react-icons/tb";
import { ThemeToggle } from "../ui/ThemeToggle";

const navigation = [
  ["Features", "#features"],
  ["How it works", "#how-it-works"],
  ["Pricing", "#pricing"],
  ["FAQ", "#faq"],
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 -mx-4 border-b border-slate-200/70 bg-white/85 px-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#080b1c]/85 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 sm:min-h-[4.5rem]">
        <Link to="/" aria-label="Mentis home" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-[#5046E4] dark:bg-violet-500/15 dark:text-violet-300">
            <TbBrain size={26} />
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Mentis</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium text-slate-600 transition hover:text-[#5046E4] dark:text-slate-300 dark:hover:text-violet-300">
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <Link to="/signin" className="inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10">
            Log in
          </Link>
          <Link to="/auth/google" className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#5046E4] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338ca]">
            Get started
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:text-white dark:hover:bg-white/10"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="mx-auto grid max-w-7xl gap-1 border-t border-slate-200/70 py-3 dark:border-white/10 lg:hidden">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10">
              {label}
            </a>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-200/70 pt-3 dark:border-white/10">
            <Link to="/signin" onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center justify-center rounded-lg border border-slate-200 px-3 text-sm font-semibold dark:border-white/15">
              Log in
            </Link>
            <Link to="/auth/google" onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center justify-center rounded-lg bg-[#5046E4] px-3 text-sm font-semibold text-white">
              Get started
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
