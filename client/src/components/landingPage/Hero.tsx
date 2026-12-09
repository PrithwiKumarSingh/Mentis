import { Link } from "react-router-dom";
import { ArrowRight, Bookmark, Check, FileText, Link2, Search, Sparkles, Tag, Video } from "lucide-react";

const sources = [
  { label: "Articles", icon: Link2 },
  { label: "Videos", icon: Video },
  { label: "Notes", icon: FileText },
];

export function Hero() {
  return (
    <section className="mx-auto grid min-w-0 items-center gap-12 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:pb-28 lg:pt-24">
      <div className="min-w-0">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-violet-700 shadow-sm dark:border-violet-400/20 dark:bg-white/5 dark:text-violet-200 sm:text-sm">
          <Sparkles size={15} /> A calmer way to keep what you learn
        </div>
        <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.4rem]">
          Your ideas deserve <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">one home.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
          Save articles, videos, posts, and documents in a searchable second brain. Add tags, get an AI summary, and return to the useful parts when you need them.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/auth/google" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#080b1c]">
            Start your free space <ArrowRight size={17} />
          </Link>
          <a href="#features" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-200 bg-white/70 px-5 text-sm font-semibold text-slate-700 transition hover:border-violet-300 hover:text-violet-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-violet-400/40 dark:hover:text-violet-200">
            Explore Mentis
          </a>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-2"><Check size={16} className="text-emerald-500" /> Free to get started</span>
          <span className="inline-flex items-center gap-2"><Check size={16} className="text-emerald-500" /> Sign in with Google</span>
        </div>
      </div>

      <div className="relative mx-auto w-full min-w-0 max-w-2xl">
        <div aria-hidden="true" className="absolute -inset-5 -z-10 rounded-[2rem] bg-gradient-to-br from-violet-400/20 via-indigo-300/10 to-fuchsia-300/20 blur-2xl sm:-inset-8" />
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_28px_80px_-38px_rgba(47,35,111,0.36)] dark:border-white/10 dark:bg-[#10142a] dark:shadow-[0_28px_80px_-38px_rgba(0,0,0,0.8)]">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5 dark:border-white/10 sm:px-5">
            <div className="flex items-center gap-2.5"><span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><Bookmark size={17} /></span><div><p className="text-sm font-semibold">My knowledge space</p><p className="text-xs text-slate-500 dark:text-slate-400">A small product preview</p></div></div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">Organized</span>
          </div>
          <div className="grid gap-4 p-4 sm:grid-cols-[minmax(0,1fr)_minmax(10rem,0.72fr)] sm:gap-5 sm:p-5">
            <div className="min-w-0">
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-400 dark:border-white/10 dark:bg-white/[0.03]"><Search size={15} /> Search saved knowledge… <span className="ml-auto hidden rounded border border-slate-200 px-1.5 py-0.5 text-[10px] dark:border-white/10 sm:inline">⌘ K</span></div>
              <div className="mt-4 space-y-3">
                {[
                  { title: "Designing better systems", detail: "Article · 6 min read", tone: "bg-indigo-100 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-200", icon: Link2 },
                  { title: "How search really works", detail: "Video · 18 min", tone: "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-200", icon: Video },
                ].map(({ title, detail, tone, icon: Icon }) => <div key={title} className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-white/[0.07]"><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${tone}`}><Icon size={17} /></span><div className="min-w-0"><p className="truncate text-sm font-semibold">{title}</p><p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{detail}</p></div></div>)}
              </div>
            </div>
            <div className="rounded-xl border border-violet-100 bg-gradient-to-br from-violet-50 to-indigo-50/70 p-4 dark:border-violet-300/10 dark:from-violet-400/[0.08] dark:to-indigo-400/[0.04]">
              <div className="flex items-center gap-2 text-xs font-semibold text-violet-700 dark:text-violet-200"><Sparkles size={15} /> AI summary</div>
              <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-200">A concise overview brings the main idea back into focus.</p>
              <div className="mt-4 flex flex-wrap gap-1.5"><span className="rounded-full bg-white px-2 py-1 text-[10px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">Key ideas</span><span className="rounded-full bg-white px-2 py-1 text-[10px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">Takeaways</span></div>
              <div className="mt-5 flex items-center gap-2 border-t border-violet-200/70 pt-3 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400"><Tag size={14} /> Learning · Research</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 px-4 py-3 dark:border-white/10 sm:px-5"><span className="mr-1 text-xs text-slate-500 dark:text-slate-400">Keep it all together</span>{sources.map(({ label, icon: Icon }) => <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-2.5 py-1 text-[11px] text-slate-600 dark:border-white/10 dark:text-slate-300"><Icon size={12} />{label}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
