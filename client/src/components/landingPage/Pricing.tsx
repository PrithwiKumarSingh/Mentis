import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Slide, toast } from "react-toastify";

const plans = [
  { plan: "Plan 1", name: "Free", price: "₹0", period: "/ forever", features: ["100 saved items", "No AI summaries", "Basic content management"], action: "Get started free", featured: false },
  { plan: "Plan 2", name: "Premium", price: "₹199", period: "/ month · proposed", features: ["500 saved items", "AI summaries included", "Basic content management"], action: "Unlock Premium", featured: true },
  { plan: "Plan 3", name: "Unlimited", price: "₹399", period: "/ month · proposed", features: ["Unlimited saved items", "AI summaries included", "All premium features"], action: "Unlock Unlimited", featured: false },
];

function showSoon() {
  toast.info("Pricing and checkout will be unlocked soon.", { position: "bottom-right", theme: "colored", transition: Slide, autoClose: 3000 });
}

export function Pricing() {
  return <section id="pricing" className="scroll-mt-24 py-14 sm:py-20">
    <div className="mx-auto max-w-2xl text-center"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300">Simple plans</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Start free. Grow when you need to.</h2><p className="mt-4 text-slate-600 dark:text-slate-300">Choose a plan that fits your workflow. Paid plans are previews while checkout is being built.</p></div>
    <div className="mt-10 grid items-stretch gap-4 lg:mt-12 lg:grid-cols-3 lg:gap-5">
      {plans.map((plan, index) => <article key={plan.name} className={`relative flex min-w-0 flex-col overflow-hidden rounded-2xl border p-5 sm:p-6 ${plan.featured ? "border-violet-400 bg-white shadow-xl shadow-violet-900/10 ring-1 ring-violet-400/30 dark:border-violet-400/40 dark:bg-[#11142c] dark:shadow-black/20" : "border-slate-200/80 bg-white/75 dark:border-white/10 dark:bg-white/[0.035]"}`}>
        <span className={`inline-flex w-fit rounded-full px-2.5 py-1 text-xs font-medium ${index === 0 ? "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200" : index === 1 ? "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"}`}>{plan.plan}</span>
        <div className="mt-3 flex items-center justify-between"><h3 className="text-lg font-semibold">{plan.name}</h3>{plan.featured && <Sparkles size={16} className="text-violet-600 dark:text-violet-300" aria-label="Featured plan" />}</div>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-1.5"><span className="text-3xl font-bold tracking-tight sm:text-4xl">{plan.price}</span><span className="text-xs text-slate-500 dark:text-slate-400">{plan.period}</span></div>
        <ul className="mt-5 flex-1 space-y-2.5">{plan.features.map((feature) => <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"><span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500 dark:bg-slate-400" />{feature}</li>)}</ul>
        {plan.name === "Free" ? <Link to="/auth/google" className="mt-7 inline-flex min-h-11 items-center justify-center rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white transition hover:bg-violet-700">{plan.action}</Link> : <button type="button" onClick={showSoon} className={`mt-7 min-h-11 rounded-xl px-4 text-sm font-semibold transition ${plan.featured ? "bg-violet-600 text-white hover:bg-violet-700" : "border border-slate-200 text-slate-700 hover:border-violet-300 hover:text-violet-700 dark:border-white/15 dark:text-slate-200 dark:hover:border-violet-400/40"}`}>{plan.action}</button>}
      </article>)}
    </div>
    <p className="mt-5 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">Premium pricing is proposed. Paid plans and checkout are not active yet.</p>
  </section>;
}
