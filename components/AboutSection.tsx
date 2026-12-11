'use client';

import { motion } from 'framer-motion';

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-slate-950 py-24 sm:py-28">
      <div className="absolute inset-0 luxury-glow-gradient pointer-events-none" />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="badge-luxury">About JGIX</span>
          <h2 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Technology services with a <span className="gradient-text">builder&apos;s mindset.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            JGIX (Jagadeesh Global Industries) is a technology services brand and product-building initiative.
            We help businesses, startups and teams turn practical needs into useful digital solutions.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Our focus is client services first: understand the problem, agree on a clear scope, then build and
            review the solution together. Alongside client work, we plan to develop our own software and
            digital products. JGIX is founder-led and remote, with a long-term ambition to grow into a global
            technology business group.
          </p>
        </motion.div>

        <motion.div
          className="premium-panel p-7 sm:p-9"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">Who we help</p>
          <ul className="mt-6 space-y-5">
            <li className="border-b border-slate-700/70 pb-5">
              <h3 className="font-semibold text-white">Businesses with manual processes</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Reduce repetitive work and make everyday operations easier to manage.
              </p>
            </li>
            <li className="border-b border-slate-700/70 pb-5">
              <h3 className="font-semibold text-white">Startups shaping an idea</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Scope and build an initial digital product around a real user need.
              </p>
            </li>
            <li>
              <h3 className="font-semibold text-white">Teams improving existing technology</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Fix issues, connect tools or make an existing website or application more useful.
              </p>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
