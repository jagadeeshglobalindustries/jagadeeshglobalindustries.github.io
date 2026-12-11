'use client';

import { motion } from 'framer-motion';
import { operatingModel } from '@/lib/siteData';

export function StatsGrid() {
  return (
    <section aria-label="JGIX operating model" className="relative z-10 mx-auto -mt-2 max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {operatingModel.map((item, index) => (
          <motion.div
            key={item.title}
            className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-5"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
          >
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-amber-300">{item.title}</h2>
            <p className="text-sm leading-relaxed text-slate-300">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
