import { Check, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Slide, toast } from "react-toastify";

const plans = [
  { name: "Free", price: "$0", period: "forever", description: "A personal space to start collecting what matters.", features: ["Save links and supported content", "Organize with tags", "Search your library", "Google sign-in"], action: "Get started free", featured: false },
  { name: "Plus", price: "$4", period: "/ month · preview", description: "For people who want more help making sense of what they save.", features: ["Everything in Free", "AI summaries and key ideas", "Shareable collections", "More room to build your library"], action: "Unlock Plus", featured: true },
  { name: "Team", price: "$9", period: "/ member / month · preview", description: "A planned shared space for teams learning together.", features: ["Everything in Plus", "Shared team knowledge space", "Team organization tools", "Planned collaboration features"], action: "Explore Team", featured: false },
];

function showSoon() {
  toast.info("Pricing and checkout will be unlocked soon.", { position: "bottom-right", theme: "colored", transition: Slide, autoClose: 3000 });
}

export function Pricing() {
  return <section id="pricing" className="scroll-mt-24 py-14 sm:py-20">
    <div className="mx-auto max-w-2xl text-center"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300">Simple plans</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Start free. Grow when you need to.</h2><p className="mt-4 text-slate-600 dark:text-slate-300">Choose a plan that fits your workflow. Paid plans are previews while checkout is being built.</p></div>
    <div className="mt-10 grid items-stretch gap-4 lg:mt-12 lg:grid-cols-3 lg:gap-5">
      {plans.map((plan) => <article key={plan.name} className={`relative flex min-w-0 flex-col rounded-2xl border p-5 sm:p-6 ${plan.featured ? "border-violet-400 bg-white shadow-xl shadow-violet-900/10 ring-1 ring-violet-400/30 dark:border-violet-400/40 dark:bg-[#11142c] dark:shadow-black/20" : "border-slate-200/80 bg-white/75 dark:border-white/10 dark:bg-white/[0.035]"}`}>
        {plan.featured && <span className="absolute -top-3 left-5 inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white"><Sparkles size={13} /> Popular preview</span>}
        <div className="mt-1 flex items-center justify-between"><h3 className="text-lg font-semibold">{plan.name}</h3>{plan.name === "Team" && <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">Planned</span>}</div>
        <p className="mt-2 min-h-[3rem] text-sm leading-6 text-slate-600 dark:text-slate-400">{plan.description}</p>
        <div className="mt-5 flex flex-wrap items-baseline gap-x-1.5"><span className="text-4xl font-bold tracking-tight">{plan.price}</span><span className="text-xs text-slate-500 dark:text-slate-400">{plan.period}</span></div>
        <ul className="mt-6 flex-1 space-y-3 border-t border-slate-100 pt-5 dark:border-white/10">{plan.features.map((feature) => <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"><Check size={17} className="mt-0.5 shrink-0 text-violet-600 dark:text-violet-300" />{feature}</li>)}</ul>
        {plan.name === "Free" ? <Link to="/auth/google" className="mt-7 inline-flex min-h-11 items-center justify-center rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white transition hover:bg-violet-700">{plan.action}</Link> : <button type="button" onClick={showSoon} className={`mt-7 min-h-11 rounded-xl px-4 text-sm font-semibold transition ${plan.featured ? "bg-violet-600 text-white hover:bg-violet-700" : "border border-slate-200 text-slate-700 hover:border-violet-300 hover:text-violet-700 dark:border-white/15 dark:text-slate-200 dark:hover:border-violet-400/40"}`}>{plan.action}</button>}
      </article>)}
    </div>
    <p className="mt-5 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">Preview pricing and plan limits are illustrative. Paid features and checkout are not active yet.</p>
  </section>;
}
