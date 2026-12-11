import { ArrowRight } from 'lucide-react';

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">
      <div className="absolute inset-0 luxury-glow-gradient pointer-events-none" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">Have a project in mind?</p>
        <h2 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl">
          Let&apos;s make the next step <span className="gradient-text">clear.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
          Tell us what is slowing your business down or what you want to build. We&apos;ll start by understanding
          the requirements and agreeing on a practical scope.
        </p>
        <a href="#contact" className="btn-luxury mt-8 inline-flex items-center gap-2">
          Start a Project
          <ArrowRight aria-hidden="true" className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
