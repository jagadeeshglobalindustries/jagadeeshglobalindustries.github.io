import { ArrowRight } from 'lucide-react';

export function WorkSection() {
  return (
    <section id="work" className="bg-slate-900 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="premium-panel mx-auto max-w-4xl p-8 text-center sm:p-12">
          <span className="badge-luxury">Portfolio</span>
          <h2 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">
            A portfolio built on <span className="gradient-text">real work.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            No completed client projects are being presented here yet. We will add work only when it is
            complete and approved for public sharing. Planned JGIX product directions are shown separately
            and are not represented as launched products.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-amber-300 hover:text-amber-200"
          >
            Talk to us about your project
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
