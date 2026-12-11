'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { services } from '@/lib/siteData';

export function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden bg-slate-900 py-24 sm:py-28">
      <div className="absolute inset-0 luxury-glow-gradient pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <span className="badge-luxury">Technology Services</span>
          <h2 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Practical help from <span className="gradient-text">idea to improvement.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Start with the problem you need to solve. We will clarify requirements and agree on a suitable scope,
            deliverable, timeline and quotation before development begins.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                className="premium-panel flex h-full flex-col p-6 sm:p-7"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: (index % 3) * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-300/15 bg-amber-300/10">
                    <Icon aria-hidden="true" className="h-5 w-5 text-amber-300" />
                  </span>
                  <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                </div>
                <p className="mb-5 text-sm leading-relaxed text-slate-300">{service.description}</p>
                <dl className="mb-6 space-y-4">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-amber-300">Problem we address</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-slate-400">{service.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-amber-300">Typical deliverable</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-slate-400">{service.deliverable}</dd>
                  </div>
                </dl>
                <a
                  href="#contact"
                  className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200"
                >
                  Discuss this service
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
