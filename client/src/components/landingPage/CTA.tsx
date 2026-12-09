import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export function CTA() {
  return <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-violet-600 to-indigo-600 px-5 py-9 text-white shadow-xl shadow-violet-900/15 sm:px-9 sm:py-12 lg:px-12">
    <div aria-hidden="true" className="absolute -right-10 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div className="max-w-2xl"><p className="inline-flex items-center gap-2 text-sm font-medium text-violet-100"><Sparkles size={15} /> Your second brain starts here</p><h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Keep the good ideas close.</h2><p className="mt-2 text-sm leading-6 text-violet-100 sm:text-base">Create your free Mentis space and start building a library you can return to.</p></div><Link to="/auth/google" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-violet-700 shadow-sm transition hover:bg-violet-50">Get started free <ArrowRight size={17} /></Link></div>
  </section>;
}
