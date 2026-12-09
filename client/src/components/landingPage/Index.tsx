import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Features } from "./Features";
import { HowItWorks } from "./HowItWorks";
import { Pricing } from "./Pricing";
import { FAQ } from "./FAQ";
import { Contact } from "./Contact";
import { CTA } from "./CTA";
import { Footer } from "./Footer";

export function Index() {
  return (
    <div className="relative isolate min-h-screen w-full overflow-x-clip bg-[#fbfaff] text-slate-900 dark:bg-[#080b1c] dark:text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[42rem] bg-[radial-gradient(ellipse_at_top,rgba(119,92,255,0.14),transparent_64%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(119,92,255,0.19),transparent_64%)]" />
      <div className="mx-auto w-full max-w-[90rem] px-4 pb-10 sm:px-6 lg:px-10">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <HowItWorks />
          <Pricing />
          <FAQ />
          <Contact />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}
