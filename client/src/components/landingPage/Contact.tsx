import { Code2, Lightbulb, Mail, MessageSquareText } from "lucide-react";

export function Contact() {
  return <section id="contact" className="scroll-mt-24 py-14 sm:py-20">
    <div className="grid gap-8 rounded-3xl border border-slate-200/80 bg-white/75 p-5 dark:border-white/10 dark:bg-white/[0.025] sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-10">
      <div className="flex flex-col justify-center"><p className="inline-flex w-fit items-center gap-2 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:bg-violet-400/10 dark:text-violet-200"><MessageSquareText size={14} /> Get in touch</p><h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">Help shape what Mentis becomes.</h2><p className="mt-4 max-w-lg leading-7 text-slate-600 dark:text-slate-300">Have an idea, a question, or feedback about your workflow? The contact experience is shown here as a UI preview.</p>
        <div className="mt-7 space-y-4"><div className="flex items-start gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200"><Lightbulb size={18} /></span><div><p className="text-sm font-semibold">Share an idea</p><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Tell us what would make your knowledge workflow better.</p></div></div><div className="flex items-start gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200"><Code2 size={18} /></span><div><p className="text-sm font-semibold">Explore the project</p><a href="https://github.com/PrithwiKumarSingh/Mentis" target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm text-violet-700 hover:underline dark:text-violet-300">Mentis on GitHub <span aria-hidden="true">↗</span></a></div></div></div>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-[#10142a] sm:p-6">
        <div className="flex items-center gap-2"><Mail size={17} className="text-violet-600 dark:text-violet-300"/><h3 className="font-semibold">Contact preview</h3></div>
        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">This form is visual only. Messages are not submitted or stored.</p>
        <form className="mt-5 space-y-4" onSubmit={(event) => event.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2"><label className="min-w-0 text-xs font-medium text-slate-600 dark:text-slate-300">Name<input disabled placeholder="Your name" className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-500 outline-none disabled:cursor-not-allowed dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400" /></label><label className="min-w-0 text-xs font-medium text-slate-600 dark:text-slate-300">Email<input disabled type="email" placeholder="you@example.com" className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-500 outline-none disabled:cursor-not-allowed dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400" /></label></div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">Message<textarea disabled rows={4} placeholder="What would you like to share?" className="mt-1.5 w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-500 outline-none disabled:cursor-not-allowed dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400" /></label>
          {/* To make this functional, connect a server-side contact endpoint, validate and rate-limit submissions, then deliver through an email provider; keep credentials on the server. */}
          <button disabled type="button" className="min-h-11 w-full cursor-not-allowed rounded-lg bg-violet-600/70 px-4 text-sm font-semibold text-white">Contact form coming soon</button>
          <p className="text-center text-xs text-slate-500 dark:text-slate-400">Contact UI preview · submission is not connected</p>
        </form>
      </div>
    </div>
  </section>;
}
