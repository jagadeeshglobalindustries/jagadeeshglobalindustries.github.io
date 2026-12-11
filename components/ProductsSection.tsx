'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Boxes } from 'lucide-react';
import { productDirections } from '@/lib/siteData';

export function ProductsSection() {
  return (
    <section id="products" className="relative overflow-hidden bg-slate-950 py-24 sm:py-28">
      <div className="absolute inset-0 luxury-glow-gradient pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <span className="badge-luxury">Products &amp; Ventures</span>
            <h2 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Building our own <span className="gradient-text">technology, too.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Client services are our first priority. Alongside that work, JGIX aims to create useful digital
              products that can grow into independent ventures over time.
            </p>
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-slate-600 bg-slate-900 px-4 py-2 text-sm text-slate-200">
              <span className="h-2 w-2 rounded-full bg-amber-300" />
              Planned directions — no products launched yet
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {productDirections.map((direction, index) => (
              <motion.div
                key={direction}
                className="flex items-start gap-4 rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: (index % 2) * 0.05 }}
                viewport={{ once: true }}
              >
                <Boxes aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                <div>
                  <h3 className="font-semibold text-white">{direction}</h3>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                    Planned
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
