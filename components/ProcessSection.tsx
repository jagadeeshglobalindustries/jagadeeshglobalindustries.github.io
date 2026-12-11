'use client';

import { motion } from 'framer-motion';
import { deliverySteps } from '@/lib/siteData';

export function ProcessSection() {
  return (
    <section id="process" className="bg-slate-950 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <span className="badge-luxury">How we work</span>
          <h2 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl">
            A clear path from <span className="gradient-text">enquiry to delivery.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Each project begins with a conversation. Scope, timeline and quotation are agreed before development starts.
          </p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deliverySteps.map((step, index) => (
            <motion.li
              key={step.title}
              className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: (index % 3) * 0.05 }}
              viewport={{ once: true }}
            >
              <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-amber-300/30 text-sm font-semibold text-amber-200">
                {index + 1}
              </span>
              <h3 className="mb-2 text-lg font-semibold text-white">{step.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
