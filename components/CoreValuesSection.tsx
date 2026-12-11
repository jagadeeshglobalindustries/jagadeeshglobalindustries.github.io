'use client';

import { motion } from 'framer-motion';
import { workPrinciples } from '@/lib/siteData';

export function CoreValuesSection() {
  return (
    <section className="bg-slate-950 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="badge-luxury">How we approach the work</span>
          <h2 className="mt-6 text-3xl font-semibold text-white sm:text-4xl">
            Thoughtful work, <span className="gradient-text">without the guesswork.</span>
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {workPrinciples.map((principle, index) => (
            <motion.article
              key={principle.title}
              className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <h3 className="mb-3 text-lg font-semibold text-amber-200">{principle.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{principle.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
