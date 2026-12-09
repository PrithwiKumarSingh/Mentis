import { Link2, Search, Share2, Sparkles, Tag, Video } from "lucide-react";

const features = [
  { icon: Link2, title: "Save from anywhere", copy: "Keep links, articles, video, posts, and documents in one personal library.", color: "text-indigo-600 bg-indigo-50 dark:text-indigo-300 dark:bg-indigo-400/10" },
  { icon: Tag, title: "Organize your way", copy: "Add tags to group related resources and build a structure that feels natural.", color: "text-amber-600 bg-amber-50 dark:text-amber-300 dark:bg-amber-400/10" },
  { icon: Search, title: "Find it when it matters", copy: "Search your saved knowledge instead of retracing your browser history.", color: "text-sky-600 bg-sky-50 dark:text-sky-300 dark:bg-sky-400/10" },
  { icon: Sparkles, title: "Get the key ideas", copy: "Use AI summaries to quickly revisit the important points in saved content.", color: "text-violet-600 bg-violet-50 dark:text-violet-300 dark:bg-violet-400/10" },
  { icon: Share2, title: "Share a collection", copy: "Create a shareable view of your knowledge when you want others to explore it.", color: "text-emerald-600 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-400/10" },
  { icon: Video, title: "One space for your inputs", copy: "Keep useful reading, watching, and reference material connected in one place.", color: "text-rose-600 bg-rose-50 dark:text-rose-300 dark:bg-rose-400/10" },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-14 sm:py-20">
      <div className="mx-auto max-w-2xl text-center"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300">Made for curious minds</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">A home for the things worth remembering</h2><p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">Mentis keeps the useful things you find easy to organize, revisit, and share.</p></div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
        {features.map(({ icon: Icon, title, copy, color }) => <article key={title} className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-violet-300/20 sm:p-6"><span className={`grid h-11 w-11 place-items-center rounded-xl ${color}`}><Icon size={21} /></span><h3 className="mt-5 text-base font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{copy}</p></article>)}
      </div>
    </section>
  );
}
