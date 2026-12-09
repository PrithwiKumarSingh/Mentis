import { ArrowDownToLine, FolderOpen, Search, Share2 } from "lucide-react";

const steps = [
  { icon: ArrowDownToLine, title: "Save", copy: "Add a link, video, post, or document you want to keep." },
  { icon: FolderOpen, title: "Organize", copy: "Give it a home with tags that make sense to you." },
  { icon: Search, title: "Rediscover", copy: "Search your library when an idea or resource comes back to mind." },
  { icon: Share2, title: "Share", copy: "Share a collection with a simple public link when you choose." },
];

export function HowItWorks() {
  return <section id="how-it-works" className="scroll-mt-24 py-14 sm:py-20">
    <div className="rounded-3xl border border-slate-200/80 bg-white/70 px-5 py-9 dark:border-white/10 dark:bg-white/[0.025] sm:px-8 sm:py-12 lg:px-12">
      <div className="mx-auto max-w-2xl text-center"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300">A simple workflow</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">From “I should save this” to found again</h2><p className="mt-4 text-slate-600 dark:text-slate-300">A few small steps turn scattered discoveries into a useful personal library.</p></div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ icon: Icon, title, copy }, index) => <article key={title} className="relative rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-white/10 dark:bg-[#10142a] sm:p-6"><div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200"><Icon size={21} /></span><span className="text-sm font-semibold text-slate-400 dark:text-slate-500">0{index + 1}</span></div><h3 className="mt-5 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{copy}</p></article>)}
      </div>
    </div>
  </section>;
}
