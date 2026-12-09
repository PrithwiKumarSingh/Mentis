const questions = [
  ["What is Mentis?", "Mentis is a personal knowledge space for saving useful links and supported content, organizing them with tags, and finding them again later."],
  ["What can I save?", "Mentis supports links and content such as videos, posts, articles, and documents. Available details depend on the source."],
  ["Can I use Mentis for free?", "Yes. You can create a space with Google sign-in and use the free plan. The paid plan cards are previews; checkout is not active yet."],
  ["How does sharing work?", "You can create a shareable public view of a collection. Review what is included before sharing its link."],
];

export function FAQ() {
  return <section id="faq" className="scroll-mt-24 py-14 sm:py-20">
    <div className="mx-auto max-w-3xl"><div className="text-center"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300">Questions, answered</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">A little more about Mentis</h2></div>
      <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white/70 px-5 dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.025] sm:px-6">
        {questions.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden [&::-webkit-details-marker]:hidden">{question}<span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-45 dark:bg-white/10 dark:text-slate-300">+</span></summary><p className="max-w-2xl pr-8 pt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{answer}</p></details>)}
      </div>
    </div>
  </section>;
}
