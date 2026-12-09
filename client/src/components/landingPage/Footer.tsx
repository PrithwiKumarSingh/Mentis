import { Link } from "react-router-dom";
import { TbBrain } from "react-icons/tb";

const links = [["Features", "#features"], ["Pricing", "#pricing"], ["FAQ", "#faq"], ["Contact", "#contact"]];

export function Footer() {
  return <footer className="mt-10 border-t border-slate-200/80 py-6 dark:border-white/10 sm:mt-12"><div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><Link to="/" className="inline-flex items-center gap-2 font-bold"><TbBrain size={25} className="text-violet-600 dark:text-violet-300"/>Mentis</Link><nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">{links.map(([label, href]) => <a key={href} href={href} className="text-sm text-slate-500 transition hover:text-violet-700 dark:text-slate-400 dark:hover:text-violet-200">{label}</a>)}</nav><p className="text-xs text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} Mentis</p></div></footer>;
}
